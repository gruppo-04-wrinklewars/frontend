import { api } from '../../../../shared/services/api'
import { getAsset } from '../../../../shared/utils/getAsset'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import LoginInput from '../../components/logininput/LoginInput'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import styles from './RecoverPassword.module.css'


/** Original UI component connected to live data and actions. */


function RecoverPassword() {

  const [isSent, setIsSent] = useState(false)

  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault(); if (busy) return
    const form = new FormData(e.currentTarget)
    setBusy(true); setError('')
    try { await api('/auth/forgot-password', 'POST', { email: form.get('email') }); setIsSent(true) }
    catch (error) { setError(error.message) } finally { setBusy(false) }
  }

  return (
    <>
      <title>Password dimenticata · Wrinkle Wars</title>
      <meta name='description' content='Recupera la password del tuo account Wrinkle Wars.' />
      <meta name='robots' content='noindex, nofollow' />

      {!isSent &&
        <div className={styles.header}>
          <Icon name='lettera' className={styles.letter} />
          <div className={styles.text}>
            <h1 className={`text-h1 ${styles.title}`}>Password Dimenticata ?</h1>
            <p className={`text-stat ${styles.subtitle}`}>
              Inserisci la tua mail e ti invieremo un link per reimpostare la password.
            </p>
          </div>
        </div>}

      {isSent &&
        <div className={styles.header} role='status'>
          <Icon name='corretto' className={styles.check} />
          <div className={styles.text}>
            <h1 className={`text-h1 ${styles.title}`}>Mail Inviata !</h1>
            <p className={`text-stat ${styles.subtitle}`}>
              Se l’account è idoneo, riceverai un link nella tua casella di posta elettronica.
            </p>
          </div>
        </div>}

      <form className={styles.form} onSubmit={handleSubmit}>
        <LoginInput type='mail' id='email' name='email' placeholder='Email' autoComplete='email' />
        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <Button disabled={busy} title='Invia Email' variant='bordeaux' type='submit' className={styles.button} />
        <Link to='/accesso' className={styles.back}>
          <img src={getAsset('decorations/arrow-back.svg')} alt='' />
          <span className='text-stat'>Torna all’accesso</span>
        </Link>
      </form>
    </>
  )
}

export default RecoverPassword
