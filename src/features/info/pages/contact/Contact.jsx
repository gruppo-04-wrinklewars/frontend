import { useContext,useEffect,useState } from 'react'
import { UserContext } from '../../../../shared/context/UserContext'
import { api } from '../../../../shared/services/api'
import { getAsset } from '../../../../shared/utils/getAsset'
import { contactReasons } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Dropdown from '../../../../shared/components/inputs/dropdown/Dropdown'
import styles from './Contact.module.css'


/** Original UI component connected to live data and actions. */


function Contact() {
  const {user}=useContext(UserContext)
  const [tickets,setTickets]=useState([])
  const [replies,setReplies]=useState({})
  const [busy,setBusy] = useState(false)
  const [message,setMessage] = useState('')
  const [error,setError] = useState('')
  useEffect(()=>{let active=true;if(user?.id)api('/support/messages').then(items=>{if(active)setTickets(items)}).catch(e=>{if(active)setError(e.message)});return()=>{active=false}},[user?.id])
  const send = async e => { e.preventDefault(); if (busy) return; const form=e.currentTarget; const f=new FormData(form); setBusy(true); setError(''); setMessage(''); try { await api('/support/messages','POST',{type:'CONTACT',name:f.get('name'),email:f.get('email'),subject:f.get('reason'),message:f.get('message')}); setMessage('Messaggio inviato.'); form.reset();if(user) setTickets(await api('/support/messages')) } catch(e) { setError(e.message) } finally {setBusy(false)} }

  return (
    <>
      <title>Contatti · Wrinkle Wars</title>
      <meta
        name='description'
        content='Contatta il team di Wrinkle Wars per ricevere supporto, segnalare problemi, fare domande o inviare suggerimenti.'
      />

      <link
        rel='canonical'
        href='https://DOMINIO-DA-DEFINIRE.it/informazioni/contatti'
      />

      <meta property='og:type' content='website' />
      <meta property='og:locale' content='it_IT' />
      <meta property='og:site_name' content='Wrinkle Wars' />
      <meta property='og:title' content='Contatti · Wrinkle Wars' />
      <meta
        property='og:description'
        content='Hai bisogno di aiuto? Contatta il team di Wrinkle Wars per domande, problemi o suggerimenti.'
      />
      <meta
        property='og:url'
        content='https://DOMINIO-DA-DEFINIRE.it/informazioni/contatti'
      />
      <meta
        property='og:image'
        content='https://DOMINIO-DA-DEFINIRE.it/PERCORSO-IMMAGINE-ANTEPRIMA'
      />

      <HeadingPage title='Contattaci' />

      <div className={styles.content}>

        <Section title='Contattaci' icon='lettera' className={styles.section}>
          <p className='text-body-big'>
            Hai una domanda, un problema o un suggerimento su Wrinkle Wars? Compila il modulo
            qui sotto e il nostro team ti risponderà al più presto.
          </p>
          <form className={styles.form} onSubmit={send}>
            <div className={styles.field}>
              <label htmlFor='contact-name' className={`text-h5 ${styles.label}`}>Nome</label>
              <TextInput id='contact-name' name='name' placeholder='Il tuo nome' />
            </div>
            <div className={styles.field}>
              <label htmlFor='contact-email' className={`text-h5 ${styles.label}`}>Email</label>
              <TextInput id='contact-email' name='email' type='email' placeholder='La tua email' />
            </div>
            <div className={styles.field}>
              <label htmlFor='contact-reason' className={`text-h5 ${styles.label}`}>Motivo</label>
              <Dropdown id='contact-reason' label='Seleziona un motivo:' name='reason' options={contactReasons} />
            </div>
            <div className={styles.field}>
              <label htmlFor='contact-message' className={`text-h5 ${styles.label}`}>Messaggio</label>
              <TextInput id='contact-message' name='message' type='textarea' placeholder='Scrivi qui il tuo messaggio' />
            </div>
            {error && <p role='alert' className='text-body-big'>{error}</p>}
            {message && <p role='status' className='text-body-big'>{message}</p>}
            <Button disabled={busy} title='Invia messaggio' icon='aeroplanino' type='submit' className={styles.button} />
          </form>
        </Section>

        {user&&<Section title='Le tue richieste' icon='lettera' className={styles.section}>{tickets.map(t=><article key={t.id}><h3 className='text-h4'>{t.subject}</h3><p className='text-body-big'>{t.message}</p><p className='text-stat'>{t.status}</p><Button title='Mostra risposte' size='small' handleClick={async()=>{try{const result=await api('/support/messages/'+t.id+'/replies');setReplies(current=>({...current,[t.id]:result}))}catch(e){setError(e.message)}}}/>{replies[t.id]&&<ul>{replies[t.id].map(r=><li key={r.id} className='text-body-big'>{r.text}</li>)}{!replies[t.id].length&&<li>Nessuna risposta.</li>}</ul>}</article>)}</Section>}
        <Section title='Supporto di gioco' icon='telefono' className={styles.section}>
          <p className='text-body-big'>
            Problemi con una partita, uno scambio o il tuo account? Il nostro team di supporto
            è a tua disposizione. Contattaci via mail e parlaci del tuo problema.
          </p>
          <a href='mailto:supporto@wrinklewars.it' className={styles.email}>
            <Icon name='mail' size='md' />
            <span className='text-h4'>supporto@wrinklewars.it</span>
          </a>
          <img className={styles.illustration} src={getAsset('illustrations/contatti.png')} alt='' />
        </Section>

      </div>
    </>
  )
}

export default Contact
