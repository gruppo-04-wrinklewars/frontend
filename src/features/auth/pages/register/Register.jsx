import { useNavigate } from 'react-router-dom'
import Tab from '../../components/tab/Tab'
import LoginInput from '../../components/logininput/LoginInput'
import Checkbox from '../../components/checkbox/Checkbox'
import Button from '../../../../shared/components/button/Button'
import styles from './Register.module.css'


/**
 * Pagina di registrazione.
 * La registrazione non è ancora collegata: l'invio porta all'accesso, come nel prototipo.
 */


function Register() {

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/accesso')
  }

  return (
    <>
      <title>Registrati · Wrinkle Wars</title>
      <meta name='description' content='Crea il tuo account Wrinkle Wars e ricevi cinque bustine di Ricordi in regalo.' />
      <meta name='robots' content='noindex, nofollow' />

      <Tab />

      <form className={styles.form} onSubmit={handleSubmit}>

        <div className={styles.row}>
          <LoginInput type='nickname' id='first-name' name='firstName' placeholder='Nome' autoComplete='given-name' />
          <LoginInput type='nickname' id='last-name' name='lastName' placeholder='Cognome' autoComplete='family-name' />
        </div>
        <LoginInput type='nickname' id='nickname' name='nickname' placeholder='Nickname' autoComplete='username' />
        <LoginInput type='mail' id='email' name='email' placeholder='Email' autoComplete='email' />
        <LoginInput type='password' id='password' name='password' placeholder='Password' autoComplete='new-password' />

        <Checkbox title='Ricordami' name='remember' />

        <Button title='Registrati' variant='bordeaux' type='submit' className={styles.button} />

      </form>
    </>
  )
}

export default Register
