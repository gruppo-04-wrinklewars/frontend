import { useContext, useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { UserContext } from '../../../../shared/context/Context'
import { authService } from '../../services/authService'
import { useNavigate } from 'react-router-dom'
import Tab from '../../components/tab/Tab'
import LoginInput from '../../components/logininput/LoginInput'
import Checkbox from '../../components/checkbox/Checkbox'
import Button from '../../../../shared/components/button/Button'
import styles from './Register.module.css'


function Register() {
  const navigate = useNavigate()
  const { setUser } = useContext(UserContext)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (loading) return
    setError('')
    setLoading(true)
    const form = new FormData(event.currentTarget)
    const password = form.get('password')
    try {
      const user = await authService.register({
        email: form.get('email'),
        displayName: form.get('nickname'),
        name: form.get('firstName') || null,
        surname: form.get('lastName') || null,
        password,
      })
      setUser(user)
      if (form.get('remember') === 'on') {
        const remembered = await authService.login({ email: form.get('email'), password, rememberMe: true })
          .catch(() => user)
        setUser(remembered)
      }
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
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

        {error && <FeedbackNotice message={error} />}
        <Button title='Registrati' variant='bordeaux' type='submit' disabled={loading} className={styles.button} />

      </form>
    </>
  )
}

export default Register
