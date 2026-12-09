import { infoService } from '../../services/infoService'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { useEffect, useState } from 'react'
import { cookies } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Switch from '../../../../shared/components/switch/Switch'
import Button from '../../../../shared/components/button/Button'
import ItemTile from '../../components/itemtile/ItemTile'
import styles from './CookiePreferences.module.css'


function CookiePreferences() {
  const [preferences, setPreferences] = useState({ necessary: true, analytics: false, marketing: false })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    infoService.cookies()
      .then((data) => setPreferences({
        necessary: true,
        analytics: data.analytics,
        marketing: data.marketing,
      }))
      .catch((requestError) => setError(requestError.message))
  }, [])

  const togglePreference = (id) => {
    if (id === 'necessary') return
    setPreferences((current) => ({ ...current, [id]: !current[id] }))
  }

  const save = async () => {
    setError('')
    setMessage('')
    setLoading(true)
    try {
      const saved = await infoService.saveCookies(preferences.analytics, preferences.marketing)
      setPreferences({ necessary: true, analytics: saved.analytics, marketing: saved.marketing })
      setMessage('Preferenze cookie salvate.')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <title>Preferenze cookie · Wrinkle Wars</title>
      <meta
        name='description'
        content='Gestisci le tue preferenze sui cookie di Wrinkle Wars e scegli quali categorie di cookie accettare.'
      />

      <meta name='robots' content='noindex, nofollow' />

      <link
        rel='canonical'
        href='https://DOMINIO-DA-DEFINIRE.it/informazioni/cookie'
      />

      <meta property='og:type' content='website' />
      <meta property='og:locale' content='it_IT' />
      <meta property='og:site_name' content='Wrinkle Wars' />
      <meta property='og:title' content='Preferenze cookie · Wrinkle Wars' />
      <meta
        property='og:description'
        content='Gestisci le preferenze relative ai cookie di Wrinkle Wars.'
      />
      <meta
        property='og:url'
        content='https://DOMINIO-DA-DEFINIRE.it/informazioni/cookie'
      />
      <meta
        property='og:image'
        content='https://DOMINIO-DA-DEFINIRE.it/PERCORSO-IMMAGINE-ANTEPRIMA'
      />

      <HeadingPage title='Preferenze cookie' />

      <div className={styles.content}>
        <Section title='Preferenze cookie' icon='cookie' className={styles.section}>

          <p className='text-body-big'>
            Usiamo i cookie per far funzionare il gioco e migliorare la tua esperienza.
            Puoi scegliere quali accettare.
          </p>

          <ul className={styles.preferences}>
            {cookies.map((cookie) => (
              <li key={cookie.id}>
                <ItemTile
                  icon={cookie.icon}
                  title={cookie.title}
                  description={cookie.description}
                  trailing={
                    <Switch
                      checked={preferences[cookie.id]}
                      label={cookie.title}
                      disabled={cookie.id === 'necessary' || loading} handleChange={() => togglePreference(cookie.id)}
                    />
                  }
                />
              </li>
            ))}
          </ul>

          {error && <FeedbackNotice message={error} />}
          {message && <p role='status'>{message}</p>}
          <Button title='Salva preferenze' className={styles.button} disabled={loading} handleClick={save} />

        </Section>
      </div>
    </>
  )
}

export default CookiePreferences
