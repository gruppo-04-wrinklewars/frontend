import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../../../../shared/context/UserContext'
import { getAsset } from '../../../../shared/utils/getAsset'
import { battleService, gameService } from '../../../../shared/services/api'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import HeadingSection from '../../../../shared/components/headingsection/HeadingSection'
import Button from '../../../../shared/components/button/Button'
import styles from './Battle.module.css'

function Battle() {
  const { user } = useContext(UserContext)
  const navigate = useNavigate()
  const [decks, setDecks] = useState([])
  const [challenges, setChallenges] = useState([])
  const [history, setHistory] = useState([])
  const [selectedDeck, setSelectedDeck] = useState('')
  const [acceptDecks, setAcceptDecks] = useState({})
  const [nickname, setNickname] = useState('')
  const [list, setList] = useState('sent')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadData = async () => {
    const [deckList, challengeList, matches] = await Promise.all([
      gameService.decks(),
      battleService.challenges(),
      gameService.matches(0, 5),
    ])
    setDecks(deckList)
    setChallenges(challengeList)
    setHistory(matches)
    setSelectedDeck((current) => current || String(deckList[0]?.id || ''))
  }

  useEffect(() => {
    let active = true
    Promise.all([gameService.decks(), battleService.challenges(), gameService.matches(0, 5)])
      .then(([deckList, challengeList, matches]) => {
        if (!active) return
        setDecks(deckList)
        setChallenges(challengeList)
        setHistory(matches)
        setSelectedDeck(String(deckList[0]?.id || ''))
      })
      .catch((requestError) => { if (active) setError(requestError.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const refresh = async () => {
    try {
      await loadData()
      setError('')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const sendChallenge = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    if (!selectedDeck) {
      setError('Prima devi creare un mazzo valido.')
      return
    }
    setSending(true)
    try {
      const players = await battleService.players(nickname.trim())
      const opponent = players.find((player) => player.displayName?.toLowerCase() === nickname.trim().toLowerCase())
      if (!opponent) throw new Error('Giocatore non trovato. Controlla il nickname.')
      await battleService.send(opponent.id, Number(selectedDeck))
      setMessage('Sfida inviata.')
      setNickname('')
      await refresh()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSending(false)
    }
  }

  const acceptChallenge = async (challenge) => {
    const deckId = Number(acceptDecks[challenge.id] || selectedDeck)
    if (!deckId) {
      setError('Seleziona un mazzo prima di accettare.')
      return
    }
    try {
      const accepted = await battleService.accept(challenge.id, deckId)
      await refresh()
      navigate(`/partita/${accepted.id}`)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const rejectChallenge = async (challenge) => {
    try {
      await battleService.reject(challenge.id)
      await refresh()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const cancelChallenge = async (challenge) => {
    try {
      await battleService.cancel(challenge.id)
      await refresh()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const sent = challenges.filter((item) => item.challengerId === user?.id)
  const received = challenges.filter((item) => item.challengedId === user?.id)
  const visible = list === 'sent' ? sent : received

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
              <Button title='Rissa' icon='guanto' variant='gold' className={styles.tab} />
              <div className={styles.soon}>
                <Button title='Acciacchi' icon='cerotto' variant='grey' className={styles.tab} disabled />
                <span className={`text-h5 ${styles.label}`}>In arrivo</span>
              </div>
            </div>
            <img className={styles.banner} src={getAsset('banners/rissa.png')} alt='Modalità Rissa' />
          </div>

          <form className={styles.block} onSubmit={sendChallenge}>
            <HeadingSection title='Scegli il mazzo' icon='mazzi' />
            <select value={selectedDeck} onChange={(event) => setSelectedDeck(event.target.value)} aria-label='Mazzo da usare'>
              {decks.map((deck) => <option key={deck.id} value={deck.id}>{deck.name}</option>)}
            </select>
            <HeadingSection title='Nickname sfidante' icon='nickname' />
            <div className={styles.search}>
              <input id='opponent' name='opponent' placeholder='Inserisci nome utente ...' aria-label='Nickname dello sfidante' value={nickname} onChange={(event) => setNickname(event.target.value)} />
              <Button title={sending ? 'Invio...' : 'Invia sfida'} size='medium' type='submit' />
            </div>
          </form>
        </Section>

        <Section title='Battaglie in corso' icon='orologio'>
          <div className={styles.tabs}>
            <Button title={`Inviate (${sent.length})`} icon='aeroplanino' size='medium' variant={list === 'sent' ? 'gold' : 'grey'} className={styles.tab} handleClick={() => setList('sent')} />
            <Button title={`Ricevute (${received.length})`} icon='lettera' size='medium' variant={list === 'received' ? 'gold' : 'grey'} className={styles.tab} handleClick={() => setList('received')} />
          </div>
          {loading ? <p>Caricamento sfide...</p> : (
            <ul className={styles.list}>
              {visible.map((challenge) => (
                <li key={challenge.id} className='tile'>
                  <strong>{list === 'sent' ? challenge.opponentName : challenge.challengerName}</strong>
                  <span>{challenge.mode === 'BASE' ? 'Rissa' : 'Acciacchi'} · {challenge.status}</span>
                  {['IN_PROGRESS', 'ACCEPTED'].includes(challenge.status) && <Link to={`/partita/${challenge.id}`}>Visualizza partita</Link>}
                  {challenge.status === 'PENDING' && list === 'sent' && <Button title='Annulla' variant='bordeaux' size='small' handleClick={() => cancelChallenge(challenge)} />}
                  {challenge.status === 'PENDING' && list === 'received' && (
                    <div className={styles.search}>
                      <select value={acceptDecks[challenge.id] || selectedDeck} onChange={(event) => setAcceptDecks((current) => ({ ...current, [challenge.id]: event.target.value }))} aria-label='Seleziona il mazzo'>
                        {decks.map((deck) => <option key={deck.id} value={deck.id}>{deck.name}</option>)}
                      </select>
                      <Button title='Accetta' size='small' handleClick={() => acceptChallenge(challenge)} />
                      <Button title='Rifiuta' variant='bordeaux' size='small' handleClick={() => rejectChallenge(challenge)} />
                    </div>
                  )}
                </li>
              ))}
              {!visible.length && <li>Nessuna sfida {list === 'sent' ? 'inviata' : 'ricevuta'}.</li>}
            </ul>
          )}
        </Section>

        <Section title='Ultime battaglie' icon='libro'>
          <ul className={styles.list}>
            {history.map((match) => (
              <li key={match.id}>
                <Link to={`/partita/${match.id}`}>
                  {match.opponentName} · {match.outcome} · {match.playerHousePoints} - {match.opponentHousePoints}
                </Link>
              </li>
            ))}
            {!history.length && <li>Nessuna partita disputata.</li>}
          </ul>
        </Section>
      </div>
      {error && <p role='alert'>{error}</p>}
      {message && <p role='status'>{message}</p>}
    </>
  )
}
export default Battle
