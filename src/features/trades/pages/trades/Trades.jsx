import { useCallback, useContext, useEffect, useState } from 'react'
import { UserContext } from '../../../../shared/context/UserContext'
import { battleService, gameService, tradeService } from '../../../../shared/services/api'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Button from '../../../../shared/components/button/Button'
import styles from './Trades.module.css'

function Trades() {
  const { user } = useContext(UserContext)
  const [trades, setTrades] = useState([])
  const [cards, setCards] = useState([])
  const [nickname, setNickname] = useState('')
  const [opponent, setOpponent] = useState(null)
  const [ownCards, setOwnCards] = useState([])
  const [requestedCards, setRequestedCards] = useState([])
  const [offeredCardId, setOfferedCardId] = useState('')
  const [requestedCardId, setRequestedCardId] = useState('')
  const [list, setList] = useState('sent')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)

  const loadData = useCallback(async () => {
    const [tradeList, catalog] = await Promise.all([tradeService.list(0, 100), gameService.cards()])
    setTrades(tradeList)
    setCards(catalog)
  }, [])

  useEffect(() => {
    loadData()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [loadData])

  const searchOpponent = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setOpponent(null)
    setSearching(true)
    try {
      const players = await battleService.players(nickname.trim())
      const found = players.find((player) => player.displayName?.toLowerCase() === nickname.trim().toLowerCase())
      if (!found) throw new Error('Giocatore non trovato.')
      const [mine, theirs] = await Promise.all([
        tradeService.tradableCards(user.id),
        tradeService.tradableCards(found.id),
      ])
      setOpponent(found)
      setOwnCards(mine.filter((card) => card.instanceId))
      setRequestedCards(theirs.filter((card) => card.quantity > 0))
      setOfferedCardId(String(mine.find((card) => card.instanceId)?.instanceId || ''))
      setRequestedCardId(String(theirs.find((card) => card.quantity > 0)?.cardId || ''))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSearching(false)
    }
  }

  const sendTrade = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      await tradeService.send(opponent.id, Number(offeredCardId), Number(requestedCardId))
      setMessage('Proposta di scambio inviata.')
      setOpponent(null)
      setNickname('')
      await loadData()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const act = async (trade, action) => {
    setError('')
    try {
      if (action === 'accept') await tradeService.accept(trade.id)
      if (action === 'reject') await tradeService.reject(trade.id)
      if (action === 'cancel') await tradeService.cancel(trade.id)
      await loadData()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const sent = trades.filter((trade) => trade.senderId === user.id)
  const received = trades.filter((trade) => trade.recipientId === user.id)
  const visible = (list === 'sent' ? sent : received).filter((trade) => trade.status === 'PENDING')
  const history = trades.filter((trade) => trade.status !== 'PENDING')

  const cardName = (id) => cards.find((card) => card.id === id)?.name || `Carta #${id}`

  return (
    <>
      <title>Scambi · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />
      <HeadingPage title='Scambi' />
      <div className={styles.content}>
        <Section title='Nuovo scambio' icon='scambi' className={styles.duplicates}>
          <form className={styles.trade} onSubmit={searchOpponent}>
            <input value={nickname} onChange={(event) => setNickname(event.target.value)} placeholder='Nickname del giocatore' aria-label='Nickname del giocatore' required />
            <Button title={searching ? 'Ricerca...' : 'Cerca giocatore'} size='medium' type='submit' />
          </form>
          {opponent && (
            <form className={styles.trade} onSubmit={sendTrade}>
              <p>Scambio con <strong>{opponent.displayName}</strong></p>
              <label>
                Carta che offri
                <select value={offeredCardId} onChange={(event) => setOfferedCardId(event.target.value)} required>
                  {ownCards.map((card) => <option key={card.instanceId} value={card.instanceId}>{cardName(card.cardId)} · copia disponibile</option>)}
                </select>
              </label>
              <label>
                Carta che chiedi
                <select value={requestedCardId} onChange={(event) => setRequestedCardId(event.target.value)} required>
                  {requestedCards.map((card) => <option key={card.cardId} value={card.cardId}>{cardName(card.cardId)} · {card.quantity} disponibili</option>)}
                </select>
              </label>
              <Button title='Invia proposta' type='submit' disabled={!ownCards.length || !requestedCards.length} />
            </form>
          )}
          {!opponent && <p>Gli scambi sono uno contro uno: scegli una tua copia e una carta disponibile dell'altro giocatore.</p>}
        </Section>

        <Section title='Scambi attivi' icon='scambi'>
          <div className={styles.tabs}>
            <Button title={`Inviati (${sent.length})`} size='medium' variant={list === 'sent' ? 'gold' : 'grey'} className={styles.tab} handleClick={() => setList('sent')} />
            <Button title={`Ricevuti (${received.length})`} size='medium' variant={list === 'received' ? 'gold' : 'grey'} className={styles.tab} handleClick={() => setList('received')} />
          </div>
          {loading ? <p>Caricamento scambi...</p> : (
            <ul className={styles.list}>
              {visible.map((trade) => (
                <li key={trade.id}>
                  <strong>{list === 'sent' ? trade.recipientName : trade.senderName}</strong>
                  <span>Offri: {cardName(trade.offeredModelId)} · Richiedi: {cardName(trade.requestedCardId)}</span>
                  <span>Scadenza: {trade.expiresAt ? new Date(trade.expiresAt).toLocaleString('it-IT') : '—'}</span>
                  {list === 'received'
                    ? <div className={styles.tabs}><Button title='Accetta' size='small' handleClick={() => act(trade, 'accept')} /><Button title='Rifiuta' size='small' variant='bordeaux' handleClick={() => act(trade, 'reject')} /></div>
                    : <Button title='Annulla' size='small' variant='bordeaux' handleClick={() => act(trade, 'cancel')} />}
                </li>
              ))}
              {!visible.length && <li>Nessuno scambio in attesa.</li>}
            </ul>
          )}
        </Section>

        <Section title='Storico scambi' icon='orologio'>
          <ul className={styles.list}>
            {history.map((trade) => (
              <li key={trade.id}>
                {trade.senderName} → {trade.recipientName} · {trade.status}
              </li>
            ))}
            {!history.length && <li>Nessuno scambio concluso.</li>}
          </ul>
        </Section>
      </div>
      {error && <p role='alert'>{error}</p>}
      {message && <p role='status'>{message}</p>}
    </>
  )
}
export default Trades
