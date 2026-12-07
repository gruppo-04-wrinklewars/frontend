import { useNavigate } from 'react-router-dom'
import Section from '../../components/section/Section'
import Button from '../../components/button/Button'
import styles from './NotFound.module.css'


/**
 * Pagina 404 per gli indirizzi inesistenti.
 * Non è disegnata in Figma: usa solo componenti del design system.
 */


function NotFound() {

  const navigate = useNavigate()

  return (
    <div className={styles.wrapper}>
      <title>Pagina non trovata · Wrinkle Wars</title>
      <meta name='robots' content='noindex' />

      <Section className={styles.error}>
        <h1 className={`text-display ${styles.code}`}>404</h1>
        <p className='text-body-big'>
          Questa pagina si è persa, come le dentiere del Circolo. Torna alla dashboard e riprova.
        </p>
        <Button title='Torna alla dashboard' handleClick={() => navigate('/')} />
      </Section>
    </div>
  )
}

export default NotFound
