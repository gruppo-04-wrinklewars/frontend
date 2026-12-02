import { Link, useNavigate } from 'react-router-dom'
import Tab from '../../components/tab/Tab'
import LoginInput from '../../components/logininput/LoginInput'
import Checkbox from '../../components/checkbox/Checkbox'
import Button from '../../../../shared/components/button/Button'
import styles from './Login.module.css'


/**
 * Pagina di accesso.
 * L'autenticazione non è ancora collegata: l'invio porta alla Home, come nel prototipo.
 */
function Login() {

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/')
  }

  return (
    <>
      <title>Accedi · Wrinkle Wars</title>
      <meta name='description' content='Accedi a Wrinkle Wars, il gioco di carte collezionabili degli anziani più combattivi delle Terre Canute.' />

      <Tab />

      <form className={styles.form} onSubmit={handleSubmit}>

        <LoginInput type='mail' id='email' name='email' placeholder='Email' autoComplete='email' />
        <LoginInput type='password' id='password' name='password' placeholder='Password' autoComplete='current-password' />

        <div className={styles.actions}>
          <Checkbox title='Ricordami' name='remember' />
          <Link to='/recupero-password' className={`text-body-big ${styles.link}`}>
            Password dimenticata?
          </Link>
        </div>

        <Button title='Accedi' variant='bordeaux' type='submit' className={styles.button} />

      </form>
    </>
  )
}

export default Login
