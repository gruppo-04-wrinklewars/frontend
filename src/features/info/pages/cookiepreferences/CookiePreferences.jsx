import { useState } from 'react'
import { cookies } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Switch from '../../../../shared/components/switch/Switch'
import Button from '../../../../shared/components/button/Button'
import ItemTile from '../../components/itemtile/ItemTile'
import styles from './CookiePreferences.module.css'


/**
 * Preferenze cookie: categorie con interruttore e salvataggio delle scelte.
 * Il salvataggio del consenso verrà collegato in seguito.
 */


function CookiePreferences() {

  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: true,
    marketing: true,
  })

  const togglePreference = (id) => {
    setPreferences((current) => ({ ...current, [id]: !current[id] }))
  }

  return (
    <>
      <title>Preferenze cookie · Wrinkle Wars</title>
      <meta name='description' content='Scegli quali cookie accettare su Wrinkle Wars.' />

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

          <Button title='Salva preferenze' className={styles.button} />

        </Section>
      </div>
    </>
  )
}

export default CookiePreferences
