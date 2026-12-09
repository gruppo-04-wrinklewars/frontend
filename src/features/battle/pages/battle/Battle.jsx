import { getAsset } from '../../../../shared/utils/getAsset'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../../../../shared/context/Context'
import { challengeView, matchView } from '../../../../shared/utils/activityView'
import { battleService } from '../../services/battleService'
import { deckService } from '../../../decks/services/deckService'
import { playerService } from '../../../../shared/services/playerService'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import HeadingSection from '../../../../shared/components/headingsection/HeadingSection'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import ResumeBattle from '../../../../shared/components/resumes/resumebattle/ResumeBattle'
import DeckCarousel from '../../components/deckcarousel/DeckCarousel'
import BattleTile from '../../components/battletile/BattleTile'
import AcceptChallengeModal from '../../components/acceptchallengemodal/AcceptChallengeModal'
import styles from './Battle.module.css'


function Battle() {

  const { user } = useContext(UserContext)
  const navigate = useNavigate()
  const [mode, setMode] = useState('rissa')
  const [selectedDeck, setSelectedDeck] = useState(null)
  const [list, setList] = useState('sent')
  const [openedBattle, setOpenedBattle] = useState(null)
  const [decks, setDecks] = useState([])
  const [challenges, setChallenges] = useState([])
  const [battleHistory, setBattleHistory] = useState([])
  const [working, setWorking] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let active = true
    let timer
    const loadBattles = async () => {
      try {
        const [items, history] = await Promise.all([battleService.challenges(), battleService.matches(0, 5)])
        if (!active) return
        setChallenges(items)
        setBattleHistory(history.map(matchView))
      } catch (failure) {
        if (active) setError(failure.message)
      } finally {
        if (active) timer = window.setTimeout(loadBattles, 5000)
      }
    }
    loadBattles()
    deckService.decks()
      .then((items) => {
        if (!active) return
        setDecks(items.map((deck) => ({ ...deck, cards: deck.cardIds.length })))
        setSelectedDeck(items[0]?.id ?? null)
      })
      .catch((failure) => { if (active) setError(failure.message) })
    return () => { active = false; window.clearTimeout(timer) }
  }, [])

  const sentBattles = challenges.filter((item) => item.challengerId === user.id).map((item) => challengeView(item, user.id))
  const receivedBattles = challenges.filter((item) => item.challengedId === user.id).map((item) => challengeView(item, user.id))
  const busy = working || mode !== 'rissa' || !selectedDeck

  const submit = async (event) => {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const nickname = String(new FormData(form).get('opponent') || '').trim()
    if (!nickname) {
      setError('Inserisci il nickname del giocatore.')
      return
    }

    setWorking(true)
    setError('')
    setMessage('')
    try {
      const players = await playerService.players(nickname)
      const opponent = players.find((player) => player.displayName.toLowerCase() === nickname.toLowerCase())
      if (!opponent) throw new Error('Giocatore non trovato.')
      const challenge = await battleService.send(opponent.id, selectedDeck)
      setChallenges((items) => [challenge, ...items.filter((item) => item.id !== challenge.id)])
      setMessage('Sfida inviata.')
      setList('sent')
      form.reset()
    } catch (failure) {
      setError(failure.message)
    } finally {
      setWorking(false)
    }
  }

  const findOpponent = async () => {
    if (busy) return
    setWorking(true)
    setError('')
    setMessage('')
    try {
      const challenge = await battleService.automatic(selectedDeck)
      setChallenges((items) => [challenge, ...items.filter((item) => item.id !== challenge.id)])
      setMessage(challenge.opponentName
        ? `Sfida automatica inviata a ${challenge.opponentName}. In attesa di accettazione.`
        : 'Sfida automatica inviata. In attesa di accettazione.')
      setList('sent')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setWorking(false)
    }
  }

  const act = async (battle, action, deckId) => {
    if (working) return
    setWorking(true)
    setError('')
    setMessage('')
    try {
      const updated = await battleService[action](battle.id, deckId)
      setChallenges((items) => items.map((item) => item.id === updated.id ? updated : item))
      setOpenedBattle(null)
      if (action === 'accept') navigate('/partita/' + updated.id)
    } catch (failure) {
      setError(failure.message)
    } finally {
      setWorking(false)
    }
  }

  const openBattle = (battle, direction) => {
    if (['IN_PROGRESS', 'ACCEPTED'].includes(battle.apiStatus)) {
      navigate('/partita/' + battle.id)
    } else if (battle.apiStatus === 'PENDING' && direction === 'received') {
      setError('')
      setOpenedBattle(battle)
    } else if (battle.apiStatus === 'PENDING' && window.confirm('Vuoi annullare questa sfida?')) {
      act(battle, 'cancel')
    }
  }

  const actionable = (battle) => ['PENDING', 'IN_PROGRESS', 'ACCEPTED'].includes(battle.apiStatus)

  return (
    <>
      <title>Battaglia · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='Sfida i tuoi amici' />

      <div className={styles.content}>

        <Section className={styles.launcher}>

          <div className={styles.block}>
            <HeadingSection title='Scegli modalità' icon='battaglia' />
            <div className={styles.tabs}>
              <Button
                title='Rissa'
                icon='guanto'
                variant={mode === 'rissa' ? 'gold' : 'grey'}
                className={styles.tab}
                handleClick={() => setMode('rissa')}
              />
              <div className={styles.soon}>
                <Button
                  title='Acciacchi'
                  icon='cerotto'
                  variant={mode === 'acciacchi' ? 'gold' : 'grey'}
                  className={styles.tab}
                  handleClick={() => setMode('acciacchi')}
                />
                <span className={`text-h5 ${styles.label}`}>In arrivo</span>
              </div>
            </div>
            <img
              className={styles.banner}
              src={getAsset(`banners/${mode}.png`)}
              alt={mode === 'rissa' ? 'Modalità Rissa' : 'Modalità Acciacchi, in arrivo'}
            />
          </div>

          <div className={styles.block}>
            <HeadingSection title='Scegli il mazzo' icon='mazzi' />
            <DeckCarousel decks={decks} selectedId={selectedDeck} handleSelect={setSelectedDeck} />
          </div>

          <form className={styles.block} onSubmit={submit}>
            <HeadingSection title='Nickname sfidante' icon='nickname' />
            <div className={styles.search}>
              <TextInput
                id='opponent'
                name='opponent'
                placeholder='Inserisci nome utente ...'
                ariaLabel='Nickname dello sfidante'
              />
              <Button title='Invia' size='medium' type='submit' disabled={busy} />
            </div>
            <Button title='Trova avversario automatico' icon='ricerca' size='medium' disabled={busy} handleClick={findOpponent} />
          </form>

        </Section>

        <Section title='Battaglie in corso' icon='orologio'>
          <div className={styles.tabs}>
            <Button
              title='Inviate'
              icon='aeroplanino'
              size='medium'
              variant={list === 'sent' ? 'gold' : 'grey'}
              className={styles.tab}
              handleClick={() => setList('sent')}
            />
            <Button
              title='Ricevute'
              icon='lettera'
              size='medium'
              variant={list === 'received' ? 'gold' : 'grey'}
              className={styles.tab}
              handleClick={() => setList('received')}
            />
          </div>
          <ul className={styles.list}>
            {list === 'sent' && sentBattles.map((battle) => (
              <BattleTile key={battle.id} battle={battle} direction='sent' handleClick={actionable(battle) ? () => openBattle(battle, 'sent') : undefined} />
            ))}
            {list === 'received' && receivedBattles.map((battle) => (
              <BattleTile
                key={battle.id}
                battle={battle}
                direction='received'
                handleClick={actionable(battle) ? () => openBattle(battle, 'received') : undefined}
              />
            ))}
          </ul>
        </Section>

        <Section title='Ultime battaglie' icon='libro'>
          <ul className={styles.list}>
            {battleHistory.map((battle) => (
              <ResumeBattle key={battle.id} battle={battle} />
            ))}
          </ul>
        </Section>

      </div>

      {error && !openedBattle && <FeedbackNotice message={error} floating onDismiss={() => setError('')} />}
      {!error && message && <FeedbackNotice message={message} type='success' floating onDismiss={() => setMessage('')} />}
      {openedBattle &&
        <AcceptChallengeModal
          battle={openedBattle}
          onClose={() => setOpenedBattle(null)}
          decks={decks}
          working={working}
          error={error}
          onAccept={(id) => act(openedBattle, 'accept', id)}
          onReject={() => act(openedBattle, 'reject')}
        />}
    </>
  )
}

export default Battle
