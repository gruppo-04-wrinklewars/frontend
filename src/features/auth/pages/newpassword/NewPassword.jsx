import { useEffect, useState } from 'react'
import { api, validatePassword } from '../../../../shared/services/api'
import { useNavigate } from 'react-router-dom'
import LoginInput from '../../components/logininput/LoginInput'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import styles from './NewPassword.module.css'


/** Original UI component connected to live data and actions. */


function NewPassword() {

  const navigate = useNavigate()

  const [token] = useState(() => new URLSearchParams(window.location.hash.slice(1)).get('token'))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { if (window.location.hash) window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search) }, [])
  const handleSubmit = async (e) => {
    e.preventDefault(); if (busy) return
    const form = new FormData(e.currentTarget); const password = form.get('password')
    if (!token || !validatePassword(password) || password !== form.get('confirmPassword')) { setError(!token ? 'Link non valido o scaduto.' : 'Controlla le due password (minimo 8 caratteri, massimo 72 byte).'); return }
    setBusy(true); setError('')
    try { await api('/auth/reset-password', 'POST', { token, newPassword: password }); navigate('/accesso', { replace: true }) }
    catch (error) { setError(error.message) } finally { setBusy(false) }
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
        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <Button disabled={busy} title='Conferma' variant='bordeaux' type='submit' className={styles.button} />
      </form>
    </>
  )
}

export default NewPassword
