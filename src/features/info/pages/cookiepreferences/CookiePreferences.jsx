import { useContext, useEffect, useState } from 'react'
import { UserContext } from '../../../../shared/context/UserContext'
import { api } from '../../../../shared/services/api'
import { cookies } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Switch from '../../../../shared/components/switch/Switch'
import Button from '../../../../shared/components/button/Button'
import ItemTile from '../../components/itemtile/ItemTile'
import styles from './CookiePreferences.module.css'


/** Original UI component connected to live data and actions. */


function CookiePreferences() {

  const { user } = useContext(UserContext)
  const [preferences, setPreferences] = useState(() => { if(user)return {necessary:true,analytics:false,marketing:false};try{const saved=JSON.parse(localStorage.getItem('ww:guest-cookies')||'{}');return {necessary:true,analytics:saved.analytics===true,marketing:saved.marketing===true}}catch{return {necessary:true,analytics:false,marketing:false}} })
  const [busy,setBusy] = useState(false)
  const [message,setMessage] = useState('')
  const [error,setError] = useState('')
  useEffect(() => { let active=true; if (user) api('/privacy/cookies').then(d => { if(active) setPreferences({ necessary:true, analytics:d.analytics, marketing:d.marketing }) }).catch(e=>{if(active)setError(e.message)}); return()=>{active=false} },[user])
  const save = async () => { if (busy) return; setBusy(true); setError(''); setMessage(''); try { if(!user){localStorage.setItem('ww:guest-cookies',JSON.stringify({analytics:preferences.analytics,marketing:preferences.marketing}));setMessage('Preferenze salvate su questo dispositivo.');return} const d=await api('/privacy/cookies','PUT',{analytics:preferences.analytics,marketing:preferences.marketing}); setPreferences({necessary:true,analytics:d.analytics,marketing:d.marketing}); setMessage('Preferenze salvate.') } catch(e){setError(e.message)} finally{setBusy(false)} }

  const togglePreference = (id) => {
    if (id === 'necessary') return
    setPreferences((current) => ({ ...current, [id]: !current[id] }))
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
                      handleChange={() => togglePreference(cookie.id)}
                    />
                  }
                />
              </li>
            ))}
          </ul>

          {error && <p role='alert' className='text-body-big'>{error}</p>}
          {message && <p role='status' className='text-body-big'>{message}</p>}
          <Button title='Salva preferenze' className={styles.button} disabled={busy} handleClick={save} />

        </Section>
      </div>
    </>
  )
}

export default CookiePreferences
