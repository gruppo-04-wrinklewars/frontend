import { useState } from 'react'
import { getCardById } from '../../../../shared/data/cards'
import { sentTrades, receivedTrades, tradeHistory } from '../../../../shared/data/trades'
import { players } from '../../../../shared/data/users'
import { duplicates } from '../../data/duplicates'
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
  const [showNewTrade, setShowNewTrade] = useState(false)

  return (
    <>
      <title>Scambi · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='Scambi' />

      <div className={styles.content}>

        <Section title='Le tue carte doppie' icon='collezione' className={styles.duplicates}>
          <ul className={styles.cards}>
            {duplicates.map((item) => (
              <li key={item.id}>
                <Card card={getCardById(item.id)} copies={item.copies} favorite className={styles.card} />
              </li>
            ))}
          </ul>
          <form className={styles.trade} onSubmit={(e) => { e.preventDefault(); setShowNewTrade(true) }}>
            <TextInput
              id='trade-nickname'
              name='nickname'
              placeholder='Inserisci nome utente ...'
              ariaLabel='Nickname del giocatore'
            />
            <Button title='Scambio' icon='scambi' size='medium' type='submit' />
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
                handleDetail={() => setShowTrade({ trade, direction: list })}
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

      {showTrade &&
        <TradeDetailModal
          trade={showTrade.trade}
          direction={showTrade.direction}
          onClose={() => setShowTrade(null)}
        />}

      {showNewTrade &&
        <NewTradeModal
          opponent={players.ziogino.nickname}
          onClose={() => setShowNewTrade(false)}
        />}
    </>
  )
}

export default Trades
