import { getAsset } from '../../../../shared/utils/getAsset'
import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../../../../shared/context/UserContext'
import { api } from '../../../../shared/services/api'
import { battleView } from '../../../../shared/services/viewModels'
import { challengeView, deckView, findPlayer } from '../../../../shared/services/social'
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


/** Original UI component connected to live data and actions. */


function Battle() {

  const [mode, setMode] = useState('rissa')
  const [selectedDeck, setSelectedDeck] = useState(null)
  const [list, setList] = useState('sent')
  const [openedBattle, setOpenedBattle] = useState(null)
  const {user}=useContext(UserContext)
  const navigate=useNavigate()
  const [decks,setDecks]=useState([])
  const [challenges,setChallenges]=useState([])
  const [battleHistory,setBattleHistory]=useState([])
  const [page,setPage]=useState(0)
  const [error,setError]=useState('')
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  const lock=useRef(false)
  const requestId=useRef(0)
  const load=useCallback(async()=>{const id=++requestId.current;const [d,c,h]=await Promise.all([api('/decks'),api('/challenges'),api('/matches?page='+page+'&limit=20')]);if(id===requestId.current){setDecks(d.map(deckView));setChallenges(c);setBattleHistory(h.map(battleView))}},[page])
  useEffect(()=>{let active=true;const run=()=>load().catch(e=>{if(active)setError(e.message)});Promise.resolve().then(()=>{if(active)run()});const timer=setInterval(run,10000);return()=>{active=false;requestId.current++;clearInterval(timer)}},[load])
  const sentBattles=challenges.filter(c=>c.challengerId===user.id&&['PENDING','IN_PROGRESS'].includes(c.status)).map(c=>challengeView(c,user.id))
  const receivedBattles=challenges.filter(c=>c.challengedId===user.id&&['PENDING','IN_PROGRESS'].includes(c.status)).map(c=>challengeView(c,user.id))
  const perform=async(action,success)=>{if(lock.current)return;lock.current=true;setBusy(true);setError('');setMessage('');try{await action();await load();setMessage(success)}catch(e){setError(e.message)}finally{lock.current=false;setBusy(false)}}
  const send=e=>{e.preventDefault();const f=new FormData(e.currentTarget);return perform(async()=>{const player=await findPlayer(f.get('opponent'));await api('/challenges','POST',{recipientId:player.id,deckId:selectedDeck,mode:'BASE'})},'Sfida inviata.')}
  const open=b=>b.originalStatus==='IN_PROGRESS'?navigate('/partita/'+b.id):setOpenedBattle(b)
  const respond=(action,deckId)=>perform(async()=>{const result=await api('/challenges/'+openedBattle.id+'/'+action,'POST',action==='accept'?{deckId}:undefined);setOpenedBattle(null);if(action==='accept')navigate('/partita/'+result.id)},action==='accept'?'Sfida accettata.':'Sfida rifiutata.')

  return (
    <>
      <title>Battaglia · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='Sfida i tuoi amici' />

      {error && <p role='alert' className='text-body-big'>{error}</p>}
      {message && <p role='status' className='text-body-big'>{message}</p>}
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

          <form className={styles.block} onSubmit={send}>
            <HeadingSection title='Nickname sfidante' icon='nickname' />
            <div className={styles.search}>
              <TextInput
                id='opponent'
                name='opponent'
                placeholder='Inserisci nome utente ...'
                ariaLabel='Nickname dello sfidante'
              />
              <Button title='Invia' size='medium' type='submit' disabled={busy||!selectedDeck||mode!=='rissa'} />
            </div>
            <Button title='Sfida automatica' size='medium' disabled={busy||!selectedDeck||mode!=='rissa'} handleClick={()=>perform(()=>api('/challenges/automatic','POST',{deckId:selectedDeck,mode:'BASE'}),'Sfida automatica inviata.')} />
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
              <BattleTile key={battle.id} battle={battle} direction='sent' busy={busy} handleClick={()=>open(battle)} handleCancel={()=>perform(()=>api('/challenges/'+battle.id+'/cancel','POST'),'Sfida annullata.')} />
            ))}
            {list === 'received' && receivedBattles.map((battle) => (
              <BattleTile
                key={battle.id}
                battle={battle}
                direction='received'
                handleClick={() => open(battle)}
              />
            ))}
          </ul>
        </Section>

        <Section title='Ultime battaglie' icon='libro'>
          <div className={styles.tabs}><Button title='Precedente' size='small' disabled={page===0} handleClick={()=>setPage(p=>p-1)} /><Button title='Successiva' size='small' disabled={battleHistory.length<20} handleClick={()=>setPage(p=>p+1)} /></div>
          <ul className={styles.list}>
            {battleHistory.map((battle) => (
              <ResumeBattle key={battle.id} battle={battle} />
            ))}
          </ul>
        </Section>

      </div>

      {openedBattle &&
        <AcceptChallengeModal
          battle={openedBattle}
          decks={decks}
          busy={busy}
          error={error}
          onReject={()=>respond('reject')}
          onClose={() => setOpenedBattle(null)}
          onAccept={id => respond('accept',id)}
        />}
    </>
  )
}

export default Battle
