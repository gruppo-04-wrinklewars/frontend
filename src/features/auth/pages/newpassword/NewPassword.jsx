import { useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { authService } from '../../services/authService'
import { useNavigate } from 'react-router-dom'
import LoginInput from '../../components/logininput/LoginInput'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import styles from './NewPassword.module.css'


function NewPassword() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (loading) return
    setError('')
    const form = new FormData(event.currentTarget)
    const password = form.get('password')
    if (password !== form.get('confirmPassword')) {
      setError('Le password non coincidono.')
      return
    }
    const token = new URLSearchParams(window.location.hash.slice(1)).get('token')
    if (!token) {
      setError('Il link di recupero non è valido o è scaduto.')
      return
    }
    setLoading(true)
    try {
      await authService.resetPassword(token, password)
      navigate('/accesso', { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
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
        {error && <FeedbackNotice message={error} />}
        <Button title='Conferma' variant='bordeaux' type='submit' disabled={loading} className={styles.button} />
      </form>
    </>
  )
}

export default NewPassword
