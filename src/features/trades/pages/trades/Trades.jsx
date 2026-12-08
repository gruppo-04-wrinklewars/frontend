import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { UserContext } from '../../../../shared/context/UserContext'
import { api } from '../../../../shared/services/api'
import { cardView,tradeView } from '../../../../shared/services/viewModels'
import { allTrades,findPlayer } from '../../../../shared/services/social'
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
  const {user}=useContext(UserContext)
  const [params,setParams]=useSearchParams()
  const [catalog,setCatalog]=useState([])
  const [records,setRecords]=useState([])
  const [own,setOwn]=useState([])
  const [page,setPage]=useState(0)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const [message,setMessage]=useState('')
  const lock=useRef(false)
  const version=useRef(0)
  const load=useCallback(async()=>{const id=++version.current;const [c,t,o]=await Promise.all([api('/cards'),allTrades(),api('/users/'+user.id+'/tradable-cards')]);if(id===version.current){setCatalog(c.map(cardView));setRecords(t);setOwn(o)}},[user.id])
  useEffect(()=>{let active=true;const refresh=()=>load().catch(e=>{if(active)setError(e.message)});Promise.resolve().then(()=>{if(active)refresh()});window.addEventListener('focus',refresh);return()=>{active=false;version.current++;window.removeEventListener('focus',refresh)}},[load])
  const models=new Map(catalog.map(c=>[c.id,c]))
  const duplicates=own.filter(c=>models.has(c.cardId)).map(c=>({...c,id:c.cardId,card:models.get(c.cardId),copies:c.quantity}))
  const active=t=>['PENDING','COUNTER_OFFERED'].includes(t.status)
  const view=t=>{const sent=t.senderId===user.id;const ownId=sent?t.offeredModelId:t.requestedCardId;const otherId=sent?t.requestedCardId:t.offeredModelId;const info=tradeView(t,user.id);return {...info,status:info.status,offered:[models.get(ownId)].filter(Boolean),requested:[models.get(otherId)].filter(Boolean),time:active(t)&&t.expiresAt?'Fino al '+new Date(t.expiresAt).toLocaleString('it-IT',{timeZone:'Europe/Rome'}):undefined}}
  const linked=records.find(t=>String(t.id)===params.get('scambio'))
  const opened=showTrade||(linked?{trade:view(linked),direction:linked.senderId===user.id?'sent':'received'}:null)
  const closeDetail=()=>{setShowTrade(null);if(params.has('scambio'))setParams({}, {replace:true})}
  const sentTrades=records.filter(t=>active(t)&&t.senderId===user.id).map(view)
  const receivedTrades=records.filter(t=>active(t)&&t.recipientId===user.id).map(view)
  const closed=records.filter(t=>!active(t));const tradeHistory=closed.slice(page*20,(page+1)*20).map(view)
  const perform=async(action,success)=>{if(lock.current)return;lock.current=true;setBusy(true);setError('');setMessage('');try{await action();if(success){await load();setMessage(success)}}catch(e){setError(e.message)}finally{lock.current=false;setBusy(false)}}
  const start=e=>{e.preventDefault();const f=new FormData(e.currentTarget);return perform(async()=>{const p=await findPlayer(f.get('nickname'));const [offers,requests,raw]=await Promise.all([api('/users/'+user.id+'/tradable-cards'),api('/users/'+p.id+'/tradable-cards'),api('/cards')]);const cards=new Map(raw.map(c=>[c.id,cardView(c)]));setShowNewTrade({opponent:{...p,nickname:p.displayName},offerSlots:offers.filter(c=>c.instanceId&&cards.has(c.cardId)).map(c=>({id:c.instanceId,card:cards.get(c.cardId)})),requestSlots:requests.filter(c=>cards.has(c.cardId)).map(c=>({id:c.cardId,card:cards.get(c.cardId)}))})})}
  const send=(offered,requested)=>perform(async()=>{await api('/trades','POST',{recipientId:showNewTrade.opponent.id,offeredCardId:offered,requestedCardId:requested});setShowNewTrade(null)},'Proposta inviata.')
  const act=(trade,action)=>perform(async()=>{await api('/trades/'+trade.id+'/'+action,'POST');closeDetail()},'Scambio aggiornato.')

  return (
    <>
      <title>Scambi · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='Scambi' />

      {error && <p role='alert' className='text-body-big'>{error}</p>}
      {message && <p role='status' className='text-body-big'>{message}</p>}
      <div className={styles.content}>

        <Section title='Le tue carte doppie' icon='collezione' className={styles.duplicates}>
          <ul className={styles.cards}>
            {duplicates.map((item) => (
              <li key={item.id}>
                <Card card={item.card} copies={item.copies} className={styles.card} />
              </li>
            ))}
          </ul>
          <form className={styles.trade} onSubmit={start}>
            <TextInput
              id='trade-nickname'
              name='nickname'
              placeholder='Inserisci nome utente ...'
              ariaLabel='Nickname del giocatore'
            />
            <Button disabled={busy} title='Scambio' icon='scambi' size='medium' type='submit' />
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
                handleAccept={()=>act(trade,'accept')}
                handleDeny={()=>act(trade,'reject')}
              />
            ))}
          </ul>
        </Section>

        <Section title='Storico scambi' icon='orologio'>
          <div className={styles.tabs}><Button title='Precedente' size='small' disabled={page===0} handleClick={()=>setPage(p=>p-1)} /><Button title='Successiva' size='small' disabled={(page+1)*20>=closed.length} handleClick={()=>setPage(p=>p+1)} /></div>
          <ul className={styles.list}>
            {tradeHistory.map((trade) => (
              <ResumeTrade key={trade.id} trade={trade} handleDetail={()=>setShowTrade({trade,direction:trade.senderId===user.id?'sent':'received'})} />
            ))}
          </ul>
        </Section>

      </div>

      {opened &&
        <TradeDetailModal
          trade={opened.trade}
          direction={opened.direction}
          onAction={action=>act(opened.trade,action)}
          busy={busy}
          error={error}
          onClose={closeDetail}
        />}

      {showNewTrade &&
        <NewTradeModal
          opponent={showNewTrade.opponent}
          offerSlots={showNewTrade.offerSlots}
          requestSlots={showNewTrade.requestSlots}
          onSend={send}
          busy={busy}
          error={error}
          onClose={() => setShowNewTrade(null)}
        />}
    </>
  )
}

export default Trades
