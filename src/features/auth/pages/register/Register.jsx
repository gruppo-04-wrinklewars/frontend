import { useContext, useState } from 'react'
import { UserContext } from '../../../../shared/context/UserContext'
import { api, validatePassword } from '../../../../shared/services/api'
import { useNavigate } from 'react-router-dom'
import Tab from '../../components/tab/Tab'
import LoginInput from '../../components/logininput/LoginInput'
import Checkbox from '../../components/checkbox/Checkbox'
import Button from '../../../../shared/components/button/Button'
import styles from './Register.module.css'


/** Original UI component connected to live data and actions. */


function Register() {

  const navigate = useNavigate()

  const { setUser } = useContext(UserContext)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault(); if (busy) return
    const form = new FormData(e.currentTarget)
    const password = form.get('password')
    if (!validatePassword(password)) { setError('Password: almeno 8 caratteri e massimo 72 byte.'); return }
    setBusy(true); setError('')
    try { let user = await api('/auth/register', 'POST', { email: form.get('email'), displayName: form.get('nickname'), name: form.get('firstName'), surname: form.get('lastName'), password }); if (form.get('remember') === 'on') { try { user = await api('/auth/login', 'POST', { email: form.get('email'), password, rememberMe: true }) } catch { /* Registration succeeded; keep the ordinary session. */ } } setUser(user); navigate('/dashboard', { replace: true }) }
    catch (error) { setError(error.message) } finally { setBusy(false) }
  }

  return (
    <>
      <title>Registrati · Wrinkle Wars</title>
      <meta name='description' content='Crea il tuo account Wrinkle Wars e ricevi tre bustine di Ricordi in regalo.' />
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

        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <Button disabled={busy} title='Registrati' variant='bordeaux' type='submit' className={styles.button} />

      </form>
    </>
  )
}

export default Register
