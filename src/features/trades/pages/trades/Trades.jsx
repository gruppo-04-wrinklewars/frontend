import { useCallback, useContext, useEffect, useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { UserContext } from '../../../../shared/context/Context'
import { cardService } from '../../../../shared/services/cardService'
import { playerService } from '../../../../shared/services/playerService'
import { cardView } from '../../../../shared/utils/cardView'
import { tradeView } from '../../../../shared/utils/activityView'
import { tradeService } from '../../services/tradeService'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Card from '../../../../shared/components/cards/card/Card'
import ResumeTrade from '../../../../shared/components/resumes/resumetrade/ResumeTrade'
import TradeTile from '../../components/tradetile/TradeTile'
import TradeDetailModal from '../../components/tradedetailmodal/TradeDetailModal'
import NewTradeModal from '../../components/newtrademodal/NewTradeModal'
import styles from './Trades.module.css'


/**
 * Scambi: carte doppie e avvio di un nuovo scambio, scambi attivi inviati e ricevuti,
 * storico degli scambi conclusi.
 */


function Trades() {

  const [list, setList] = useState('sent')
  const [showTrade, setShowTrade] = useState(null)
  const [showNewTrade, setShowNewTrade] = useState(null)
  const { user } = useContext(UserContext)
  const [catalog, setCatalog] = useState([])
  const [owned, setOwned] = useState([])
  const [trades, setTrades] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    const [cards, collection, items] = await Promise.all([cardService.cards(), cardService.collection(), tradeService.list(0, 100)])
    setCatalog(cards.map(cardView))
    setOwned(collection)
    setTrades(items)
  }, [])

  useEffect(() => {
    refresh().catch((failure) => setError(failure.message))
  }, [refresh])

  const models = new Map(catalog.map((card) => [card.id, card]))
  const duplicates = owned.filter((item) => item.quantity > 1 && models.has(item.cardId))
  const pending = trades.filter((trade) => trade.status === 'PENDING')
  const sentTrades = pending.filter((trade) => trade.senderId === user.id).map((trade) => tradeView(trade, user.id))
  const receivedTrades = pending.filter((trade) => trade.recipientId === user.id).map((trade) => tradeView(trade, user.id))
  const tradeHistory = trades.filter((trade) => trade.status !== 'PENDING').map((trade) => tradeView(trade, user.id))

  const searchOpponent = async (event) => {
    event.preventDefault()
    if (busy) return
    const nickname = String(new FormData(event.currentTarget).get('nickname') || '').trim()
    if (!nickname) {
      setError('Inserisci il nickname del giocatore.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const players = await playerService.players(nickname)
      const player = players.find((item) => item.displayName.toLowerCase() === nickname.toLowerCase())
      if (!player) throw new Error('Giocatore non trovato.')
      const [offer, request, cards] = await Promise.all([
        tradeService.tradableCards(user.id), tradeService.tradableCards(player.id), cardService.cards(),
      ])
      const items = new Map(cards.map((card) => [card.id, cardView(card)]))
      setCatalog([...items.values()])
      const slots = (rows, own) => rows.filter((item) => items.has(item.cardId) && (!own || item.instanceId))
        .map((item) => ({ id: own ? item.instanceId : item.cardId, card: items.get(item.cardId), count: item.quantity }))
      setShowNewTrade({ player, offer: slots(offer, true), request: slots(request, false) })
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  const send = async (offeredId, requestedId) => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const trade = await tradeService.send(showNewTrade.player.id, offeredId, requestedId)
      setTrades((items) => [trade, ...items.filter((item) => item.id !== trade.id)])
      setShowNewTrade(null)
      setList('sent')
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  const act = async (trade, action) => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const updated = await tradeService[action](trade.id)
      setTrades((items) => items.map((item) => item.id === trade.id ? updated : item))
      setShowTrade(null)
      const collection = await cardService.collection()
      setOwned(collection)
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <title>Scambi · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='Scambi' />

      <div className={styles.content}>

        <Section title='Le tue carte doppie' icon='collezione' className={styles.duplicates}>
          <ul className={styles.cards}>
            {duplicates.map((item) => (
              <li key={item.cardId}>
                <Card card={models.get(item.cardId)} copies={item.quantity} favorite className={styles.card} />
              </li>
            ))}
          </ul>
          <form className={styles.trade} onSubmit={searchOpponent}>
            <TextInput
              id='trade-nickname'
              name='nickname'
              placeholder='Inserisci nome utente ...'
              ariaLabel='Nickname del giocatore'
            />
            <Button title='Scambio' icon='scambi' size='medium' type='submit' disabled={busy} />
          </form>
        </Section>

        <Section title='Scambi attivi' icon='scambi'>
          <div className={styles.tabs}>
            <Button
              title='Inviati'
              icon='aeroplanino'
              size='medium'
              variant={list === 'sent' ? 'gold' : 'grey'}
              className={styles.tab}
              handleClick={() => setList('sent')}
            />
            <Button
              title='Ricevuti'
              icon='lettera'
              size='medium'
              variant={list === 'received' ? 'gold' : 'grey'}
              className={styles.tab}
              handleClick={() => setList('received')}
            />
          </div>
          <ul className={styles.list}>
            {(list === 'sent' ? sentTrades : receivedTrades).map((trade) => (
              <TradeTile
                key={trade.id}
                trade={trade}
                direction={list}
                handleDetail={() => { setError(''); setShowTrade({ trade, direction: list }) }}
                handleAccept={() => act(trade, 'accept')}
                handleDeny={() => act(trade, 'reject')}
              />
            ))}
          </ul>
        </Section>

        <Section title='Storico scambi' icon='orologio'>
          <ul className={styles.list}>
            {tradeHistory.map((trade) => (
              <ResumeTrade key={trade.id} trade={trade} />
            ))}
          </ul>
        </Section>

      </div>

      {error && !showTrade && !showNewTrade && <FeedbackNotice message={error} floating onDismiss={() => setError('')} />}
      {showTrade &&
        <TradeDetailModal
          trade={showTrade.trade}
          direction={showTrade.direction}
          models={models}
          busy={busy}
          error={error}
          onAccept={() => act(showTrade.trade, 'accept')}
          onDecline={() => act(showTrade.trade, showTrade.direction === 'sent' ? 'cancel' : 'reject')}
          onClose={() => setShowTrade(null)}
        />}

      {showNewTrade &&
        <NewTradeModal
          opponent={showNewTrade.player.displayName}
          offerSlots={showNewTrade.offer}
          requestSlots={showNewTrade.request}
          busy={busy}
          error={error}
          onSend={send}
          onClose={() => setShowNewTrade(null)}
        />}
    </>
  )
}

export default Trades
