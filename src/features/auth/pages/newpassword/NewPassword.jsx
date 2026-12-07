import { useNavigate } from 'react-router-dom'
import LoginInput from '../../components/logininput/LoginInput'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import styles from './NewPassword.module.css'


/**
 * Pagina per impostare una nuova password (si apre dal link ricevuto via mail).
 * Il salvataggio non è ancora collegato: la conferma porta all'accesso.
 */


function NewPassword() {

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/accesso')
  }

  return (
    <>
      <title>Nuova password · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <div className={styles.header}>
        <Icon name='lucchetto' className={styles.lock} />
        <div className={styles.text}>
          <h1 className={`text-h1 ${styles.title}`}>Ripristina Password</h1>
          <p className={`text-stat ${styles.subtitle}`}>Inserisci una nuova password e conferma</p>
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <LoginInput type='password' id='password' name='password' placeholder='Password' autoComplete='new-password' />
        <LoginInput type='password' id='confirm-password' name='confirmPassword' placeholder='Conferma Password' autoComplete='new-password' />
        <Button title='Conferma' variant='bordeaux' type='submit' className={styles.button} />
      </form>
    </>
  )
}

export default NewPassword
