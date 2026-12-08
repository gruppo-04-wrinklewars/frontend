import { useState } from 'react'
import { Link } from 'react-router-dom'
import LoginInput from '../../components/logininput/LoginInput'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import { authService } from '../../../../shared/services/api'
import styles from './RecoverPassword.module.css'

function RecoverPassword() {
  const [isSent, setIsSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    const form = new FormData(event.currentTarget)
    try {
      await authService.forgotPassword(form.get('email'))
      setIsSent(true)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <title>Password dimenticata · Wrinkle Wars</title>
      <meta name='description' content='Recupera la password del tuo account Wrinkle Wars.' />
      <meta name='robots' content='noindex, nofollow' />
      {!isSent ? (
        <div className={styles.header}>
          <Icon name='lettera' className={styles.letter} />
          <div className={styles.text}>
            <h1 className={`text-h1 ${styles.title}`}>Password Dimenticata ?</h1>
            <p className={`text-stat ${styles.subtitle}`}>Inserisci la tua mail e ti invieremo un link per reimpostare la password.</p>
          </div>
        </div>
      ) : (
        <div className={styles.header} role='status'>
          <Icon name='corretto' className={styles.check} />
          <div className={styles.text}>
            <h1 className={`text-h1 ${styles.title}`}>Richiesta inviata</h1>
            <p className={`text-stat ${styles.subtitle}`}>Se l'indirizzo è associato a un account, riceverai un link per reimpostare la password.</p>
          </div>
        </div>
      )}
      <form className={styles.form} onSubmit={handleSubmit}>
        {!isSent && <LoginInput type='mail' id='email' name='email' placeholder='Email' autoComplete='email' />}
        {error && <p role='alert'>{error}</p>}
        {!isSent && <Button title={loading ? 'Invio...' : 'Invia Email'} variant='bordeaux' type='submit' className={styles.button} />}
        <Link to='/accesso' className={styles.back}><span className='text-stat'>Torna all’accesso</span></Link>
      </form>
    </>
  )
}
export default RecoverPassword
