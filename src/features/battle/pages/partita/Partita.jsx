import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { battleService, gameService } from '../../../../shared/services/api'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import styles from './Partita.module.css'

function Partita() {
  const { id } = useParams()
  const [progress, setProgress] = useState(null)
  const [challenge, setChallenge] = useState(null)
  const [match, setMatch] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    let interval
    let historical = false

    const loadProgress = async () => {
      if (historical) return
      try {
        const [current, details] = await Promise.all([
          battleService.progress(id),
          battleService.challenges().then((items) => items.find((item) => String(item.id) === String(id))),
        ])
        if (!active) return
        setProgress(current)
        setChallenge(details || null)
        if (current.status === 'COMPLETED') {
          const replay = await gameService.match(id)
          if (active) setMatch(replay)
          clearInterval(interval)
        }
      } catch (requestError) {
        if (!active) return
        if (requestError.status === 404) {
          try {
            const replay = await gameService.match(id)
            if (!active) return
            historical = true
            setMatch(replay)
            setProgress({
              status: 'COMPLETED',
              turns: replay.replay?.turns || [],
              visibleTurns: replay.turns,
              totalTurns: replay.turns,
              isChallenger: replay.isChallenger,
              myHouse: replay.playerHousePoints,
              otherHouse: replay.opponentHousePoints,
            })
            clearInterval(interval)
            return
          } catch (matchError) {
            setError(matchError.message)
            return
          }
        }
        setError(requestError.message)
      }
    }

    loadProgress()
    interval = window.setInterval(loadProgress, 500)
    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [id])

  const turns = progress?.turns || []
  const orderedTurns = progress?.isChallenger ? turns : turns.map((turn) => ({
    ...turn,
    rounds: turn.rounds?.map((round) => ({
      ...round,
      playerCard: round.opponentCard,
      opponentCard: round.playerCard,
      playerAttack: round.opponentAttack,
      opponentAttack: round.playerAttack,
      playerHp: round.opponentHp,
      opponentHp: round.playerHp,
    })),
    playerHousePoints: turn.opponentHousePoints,
    opponentHousePoints: turn.playerHousePoints,
    damageToPlayerHouse: turn.damageToOpponentHouse,
    damageToOpponentHouse: turn.damageToPlayerHouse,
  }))

  return (
    <>
      <title>Partita · Wrinkle Wars</title>
      <HeadingPage title='Cronaca della partita' />
      <div className={styles.content}>
        <Section title='Stato della battaglia' icon='battaglia'>
          {error && <p role='alert'>{error}</p>}
          {!progress && !error && <p>Caricamento partita...</p>}
          {progress && (
            <>
              <div className={styles.houses}>
                <div><span>La tua Casa</span><strong>{progress.myHouse} / 20</strong></div>
                <div><span>Casa avversaria</span><strong>{progress.otherHouse} / 20</strong></div>
              </div>
              <p>{progress.status === 'COMPLETED' ? 'Partita conclusa' : 'Partita in corso'} · Turni visibili: {progress.visibleTurns} / {progress.totalTurns}</p>
              {match && <h2>{match.outcome === 'VITTORIA' ? 'Vittoria!' : match.outcome === 'SCONFITTA' ? 'Sconfitta' : 'Pareggio'}</h2>}
            </>
          )}
        </Section>

        <Section title='Cronologia degli scontri' icon='libro'>
          <ol className={styles.turns}>
            {orderedTurns.map((turn, index) => (
              <li key={turn.turn || index} className={styles.turn}>
                <h3>Turno {turn.turn || index + 1}</h3>
                <p>Casa tua: {turn.playerHousePoints ?? '—'} · Casa avversaria: {turn.opponentHousePoints ?? '—'}</p>
                {turn.rounds?.map((round, roundIndex) => (
                  <div className={styles.round} key={roundIndex}>
                    <div>
                      <strong>{round.playerCard || 'Creatura'}</strong>
                      <span>ATK {round.playerAttack ?? '—'} · HP residui {round.playerHp ?? '—'}</span>
                    </div>
                    <span className={styles.vs}>VS</span>
                    <div>
                      <strong>{round.opponentCard || 'Creatura'}</strong>
                      <span>ATK {round.opponentAttack ?? '—'} · HP residui {round.opponentHp ?? '—'}</span>
                    </div>
                  </div>
                ))}
              </li>
            ))}
            {!turns.length && <li>La cronologia sarà disponibile quando il server pubblicherà il primo turno.</li>}
          </ol>
        </Section>
        {challenge && <p>Avversario: {challenge.opponentName || challenge.challengerName}</p>}
        <Link to='/battaglia'>Torna a Battaglia</Link>
      </div>
    </>
  )
}
export default Partita
