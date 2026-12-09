import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { Link } from 'react-router-dom'
import { UserContext } from '../../../../shared/context/Context'
import { getApiUrl } from '../../../../shared/services/api'
import { getAsset } from '../../../../shared/utils/getAsset'
import { cards } from '../../../../shared/data/cards'
import { battleService } from '../../services/battleService'
import BattleLog from '../../components/battlelog/BattleLog'
import Avatar from '../../../../shared/components/avatar/Avatar'
import Button from '../../../../shared/components/button/Button'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import styles from './Partita.module.css'

const HOUSE_HP = 20
const WIDTH = 1295
const CARD_WIDTH = 260
const CARD_HEIGHT = 355
const slots = [
  [[354, 385], [807, 385], [805, 755], [180, 755]],
  [[862, 385], [1310, 385], [1492, 755], [866, 755]],
].map((slot) => slot.map(([x, y]) => [x * WIDTH / 1670, y * 725 / 941]))
const outcomes = { VITTORIA: 'Vittoria!', SCONFITTA: 'Sconfitta', PAREGGIO: 'Pareggio' }
const art = new Map(cards.map((card) => [card.name.toLowerCase(), card]))

function plane([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const a = x1 - x2, b = x3 - x2, c = x0 - x1 + x2 - x3
  const d = y1 - y2, e = y3 - y2, f = y0 - y1 + y2 - y3
  const g = (c * e - b * f) / (a * e - b * d)
  const h = (a * f - c * d) / (a * e - b * d)
  return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h]
}

const placement = slots.map((slot) => {
  const [a, b, c, d, e, f, g, h] = plane(slot)
  const corners = [[.20, .06], [.80, .06], [.80, .94], [.20, .94]].map(([u, v]) => {
    const z = 1 + g * u + h * v
    return [(a * u + b * v + c) / z, (d * u + e * v + f) / z]
  })
  const [x, y, tx, u, v, ty, s, t] = plane(corners)
  return `matrix3d(${x / CARD_WIDTH},${u / CARD_WIDTH},0,${s / CARD_WIDTH},${y / CARD_HEIGHT},${v / CARD_HEIGHT},0,${t / CARD_HEIGHT},0,0,1,0,${tx},${ty},0,1)`
})

function makeFrames(turns, isChallenger) {
  let houses = [HOUSE_HP, HOUSE_HP]
  let previous = [null, null]
  return turns.flatMap((turn) => {
    const totals = [turn.playerHousePoints, turn.opponentHousePoints]
    if (!isChallenger) totals.reverse()
    const before = houses
    houses = totals.map((hp, index) => hp ?? houses[index])
    const rounds = turn.rounds?.length ? turn.rounds : [null]

    return rounds.map((round, index) => {
      const pair = round ? [
        { id: round.playerId, name: round.playerCard, attack: round.playerAttack, hp: round.playerHp },
        { id: round.opponentId, name: round.opponentCard, attack: round.opponentAttack, hp: round.opponentHp },
      ] : [null, null]
      if (!isChallenger) pair.reverse()
      const currentHouses = index === rounds.length - 1 ? houses : before
      const damages = pair.map((card, side) => {
        if (typeof card?.hp !== 'number') return 0
        const prior = previous[side]
        const base = art.get(card.name?.toLowerCase())?.hp
        const start = index > 0 && prior?.name === card.name ? prior.hp : base
        return typeof start === 'number' ? Math.max(0, start - card.hp) : 0
      })
      previous = pair
      return {
        turn: turn.turn,
        pair,
        houses: currentHouses,
        damages,
        houseDamages: currentHouses.map((hp, side) => Math.max(0, before[side] - hp)),
      }
    })
  })
}

function Fighter({ card, side, hit }) {
  const back = getAsset('cards/retro.png')
  const image = art.get(card?.name?.toLowerCase())?.image
    || (card?.id ? getApiUrl('/api/images/cards/' + card.id) : back)

  return (
    <div className={styles.placement} style={{ transform: placement[side] }}>
      <div className={`${styles.fighter} ${card ? styles.clash : ''} ${hit ? styles.hit : ''}`}
        style={{ '--direction': side === 0 ? 1 : -1 }}>
        <img src={image} alt={card?.name || 'Carta coperta'} onError={(event) => {
          if (back && event.currentTarget.getAttribute('src') !== back) event.currentTarget.src = back
        }} />
        {card?.name && <div className={styles.stats}>
          <span>{card.name}</span>
          <span>ATK {card.attack ?? '—'} · HP {card.hp ?? '—'}</span>
        </div>}
      </div>
    </div>
  )
}

function House({ name, avatar, hp }) {
  return (
    <div className={styles.house}>
      <span className={styles.avatar}><Avatar src={avatar} /></span>
      <div className={styles.identity}>
        <strong className='text-h4'>{name}</strong>
        <span>Casa {hp} / {HOUSE_HP}</span>
        <meter aria-label={`Vita della Casa di ${name}`} min={0} max={HOUSE_HP} value={hp} />
      </div>
    </div>
  )
}

function Partita({ id }) {
  const { user, refreshUser } = useContext(UserContext)
  const [progress, setProgress] = useState(null)
  const [challenge, setChallenge] = useState(null)
  const [error, setError] = useState('')
  const [played, setPlayed] = useState(0)
  const [skip, setSkip] = useState(false)
  const [scale, setScale] = useState(1)
  const arena = useRef(null)

  useEffect(() => {
    if (!arena.current) return
    const resize = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / WIDTH))
    resize.observe(arena.current)
    return () => resize.disconnect()
  }, [])

  useEffect(() => {
    let active = true
    let timer

    battleService.challenge(id)
      .then((details) => { if (active) setChallenge(details) })
      .catch(() => {})

    const loadProgress = async () => {
      try {
        let current
        try {
          current = await battleService.progress(id)
        } catch (requestError) {
          if (requestError.status !== 404) throw requestError
          const match = await battleService.match(id)
          current = {
            status: 'COMPLETED',
            turns: match.replay?.turns || [],
            isChallenger: match.isChallenger,
            myHouse: match.playerHousePoints,
            otherHouse: match.opponentHousePoints,
            opponentName: match.opponentName,
            outcome: match.outcome,
            reason: match.reason,
          }
        }
        if (!active) return
        setProgress(current)
        setError('')
        if (current.status === 'COMPLETED') {
          refreshUser().catch(() => {})
          return
        }
        timer = window.setTimeout(loadProgress, 500)
      } catch (requestError) {
        if (!active) return
        setError(requestError.message)
        if (requestError.status === 0 || requestError.status >= 500) {
          timer = window.setTimeout(loadProgress, 2000)
        }
      }
    }

    loadProgress()
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [id, refreshUser])

  const frames = useMemo(() => makeFrames(progress?.turns || [], progress?.isChallenger), [progress])
  const playing = !skip && played < frames.length
  useEffect(() => {
    if (!playing) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setPlayed(played + 1), reduced ? 170 : 760)
    return () => window.clearTimeout(timer)
  }, [played, playing])

  const completed = progress?.status === 'COMPLETED'
  const result = completed && (skip || !playing) ? outcomes[progress.outcome] : null
  const frame = frames[Math.min(played, frames.length - 1)]
  const houses = skip || result
    ? [progress?.myHouse ?? HOUSE_HP, progress?.otherHouse ?? HOUSE_HP]
    : (frame?.houses || [HOUSE_HP, HOUSE_HP])
  const isChallenger = progress?.isChallenger ?? challenge?.challengerId === user.id
  const opponentName = progress?.opponentName || (isChallenger ? challenge?.opponentName : challenge?.challengerName) || 'Avversario'
  const opponentId = isChallenger ? challenge?.challengedId : challenge?.challengerId
  const defaultAvatar = getAsset('avatars/fausto.png')
  const opponentAvatar = opponentId ? getApiUrl('/api/users/' + opponentId + '/avatar') : defaultAvatar

  return (
    <>
      <title>Partita · Wrinkle Wars</title>
      <HeadingPage title='Arena Rissa' />
      <div className={styles.content}>
        <div className={styles.arena} ref={arena}>
          <img className={styles.background} src={getAsset('backgrounds/arena-rissa.png')} alt='' />
          {!skip && <div className={styles.world} style={{ transform: `scale(${scale})` }} key={Math.min(played, Math.max(0, frames.length - 1))}>
            <Fighter card={frame?.pair[0]} side={0} hit={!!frame?.damages[0]} />
            <Fighter card={frame?.pair[1]} side={1} hit={!!frame?.damages[1]} />
            {playing && frame?.pair.some((card) => card?.attack > 0) && <span className={styles.impact} aria-hidden='true' />}
            {playing && frame?.damages.map((damage, side) => (damage > 0 || frame.houseDamages[side] > 0) && (
              <span className={`${styles.damage} ${side ? styles.rightDamage : styles.leftDamage}`} key={side}
                aria-hidden='true'>{frame.houseDamages[side] ? `−${frame.houseDamages[side]} Casa` : `−${damage}`}</span>
            ))}
          </div>}
          <div className={styles.hud}>
            <House name={user.nickname || user.displayName || 'Tu'} avatar={user.avatar || defaultAvatar} hp={houses[0]} />
            <House name={opponentName} avatar={opponentAvatar} hp={houses[1]} />
          </div>
          {frame && !skip && !result && <span className={styles.turn}>Turno {frame.turn ?? '—'}</span>}
          {result && <div className={styles.result} role='status'>
            <strong>{result}</strong><span>{houses[0]} – {houses[1]}</span>
          </div>}
        </div>
        {error && <FeedbackNotice message={error} />}
        {!error && !progress && <p role='status'>Caricamento partita…</p>}
        {!error && skip && !completed && <p role='status'>In attesa del risultato ufficiale…</p>}
        <div className={styles.actions}>
          <Link to='/battaglia'>Torna a Battaglia</Link>
          {!skip && !result && <Button title='Salta animazioni' size='medium' handleClick={() => setSkip(true)} />}
        </div>
        <BattleLog progress={progress} playerName={user.nickname || user.displayName || 'Tu'} opponentName={opponentName} />
      </div>
    </>
  )
}

export default Partita
