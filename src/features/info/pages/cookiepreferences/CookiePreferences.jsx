import { useEffect, useState } from 'react'
import { cookies } from '../../data/info'
import { infoService } from '../../../../shared/services/api'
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
      <meta name='description' content='Gestisci le tue preferenze sui cookie di Wrinkle Wars.' />
      <meta name='robots' content='noindex, nofollow' />
      <HeadingPage title='Preferenze cookie' />
      <div className={styles.content}>
        <Section title='Preferenze cookie' icon='cookie' className={styles.section}>
          <p className='text-body-big'>Usiamo i cookie necessari per far funzionare il gioco. Puoi scegliere se accettare i cookie analitici e marketing.</p>
          <ul className={styles.preferences}>
            {cookies.map((cookie) => (
              <li key={cookie.id}>
                <ItemTile
                  icon={cookie.icon}
                  title={cookie.title}
                  description={cookie.description}
                  trailing={<Switch checked={preferences[cookie.id]} label={cookie.title} handleChange={() => togglePreference(cookie.id)} />}
                />
              </li>
            ))}
          </ul>
          {error && <p role='alert'>{error}</p>}
          {message && <p role='status'>{message}</p>}
          <Button title={loading ? 'Salvataggio...' : 'Salva preferenze'} className={styles.button} disabled={loading} handleClick={save} />
        </Section>
      </div>
    </>
  )
}
export default CookiePreferences
