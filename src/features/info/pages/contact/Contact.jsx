import { useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { infoService } from '../../services/infoService'
import { getAsset } from '../../../../shared/utils/getAsset'
import { contactReasons } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Dropdown from '../../../../shared/components/inputs/dropdown/Dropdown'
import styles from './Contact.module.css'


function Contact() {
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    setLoading(true)
    try {
      await infoService.sendSupport({
        type: 'CONTACT',
        name: form.get('name'),
        email: form.get('email'),
        subject: form.get('reason'),
        message: form.get('message'),
      })
      setMessage('Messaggio inviato. Il team prenderà in carico la richiesta.')
      formElement.reset()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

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
            {error && <FeedbackNotice message={error} />}
            {message && <p role='status'>{message}</p>}
            <Button title='Invia messaggio' icon='aeroplanino' type='submit' disabled={loading} className={styles.button} />
          </form>
        </Section>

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
