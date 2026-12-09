import { useContext, useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { UserContext } from '../../../../shared/context/Context'
import { authService } from '../../services/authService'
import Tab from '../../components/tab/Tab'
import LoginInput from '../../components/logininput/LoginInput'
import Checkbox from '../../components/checkbox/Checkbox'
import Button from '../../../../shared/components/button/Button'
import styles from './Login.module.css'


function Login() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { setUser } = useContext(UserContext)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (loading) return
    setError('')
    setLoading(true)
    const form = new FormData(event.currentTarget)
    try {
      const user = await authService.login({
        email: form.get('email'),
        password: form.get('password'),
        rememberMe: form.get('remember') === 'on',
      })
      setUser(user)
      navigate(state?.from || '/dashboard', { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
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

        {error && <FeedbackNotice message={error} />}
        <Button title='Accedi' variant='bordeaux' type='submit' disabled={loading} className={styles.button} />

      </form>
    </>
  )
}

export default Login
