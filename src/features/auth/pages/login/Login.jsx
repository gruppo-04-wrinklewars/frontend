import { useContext, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { UserContext } from '../../../../shared/context/UserContext'
import { api, returnPath } from '../../../../shared/services/api'
import { Link, useNavigate } from 'react-router-dom'
import Tab from '../../components/tab/Tab'
import LoginInput from '../../components/logininput/LoginInput'
import Checkbox from '../../components/checkbox/Checkbox'
import Button from '../../../../shared/components/button/Button'
import styles from './Login.module.css'


/** Original UI component connected to live data and actions. */


function Login() {

  const navigate = useNavigate()

  const { setUser } = useContext(UserContext)
  const location = useLocation()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault(); if (busy) return
    const form = new FormData(e.currentTarget)
    setBusy(true); setError('')
    try { const user = await api('/auth/login', 'POST', { email: form.get('email'), password: form.get('password'), rememberMe: form.get('remember') === 'on' }); setUser(user); const destination = user.staffSetupRequired ? '/backoffice' : await api('/backoffice/me').then(() => '/backoffice', () => returnPath(location.state?.from)); navigate(destination, { replace: true }) }
    catch (error) { setError(error.message) } finally { setBusy(false) }
  }

  return (
    <>
      <title>Accedi · Wrinkle Wars</title>
      <meta name='description' content='Accedi a Wrinkle Wars' />
      <meta name='robots' content='noindex, nofollow' />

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

        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <Button disabled={busy} title='Accedi' variant='bordeaux' type='submit' className={styles.button} />

      </form>
    </>
  )
}

export default Login
