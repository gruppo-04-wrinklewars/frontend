import { useNavigate } from 'react-router-dom'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { useContext, useEffect, useState } from 'react'
import { UserContext } from '../../../../shared/context/Context'
import { profileService } from '../../services/profileService'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Avatar from '../../../../shared/components/avatar/Avatar'
import Tile from '../../../../shared/components/tile/Tile'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import ProgressBar from '../../../../shared/components/progressbar/ProgressBar'
import DeleteAccountModal from '../../components/deleteaccountmodal/DeleteAccountModal'
import styles from './Profile.module.css'


function Profile() {
  const { user, setUser } = useContext(UserContext)
  const navigate = useNavigate()
  const [stats, setStats] = useState({ matches: 0, wins: 0, uniqueCards: 0, catalogSize: 0 })
  const [showDelete, setShowDelete] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    profileService.stats()
      .then(setStats)
      .catch((requestError) => setError(requestError.message))
  }, [])

  const completion = stats.catalogSize ? Math.round((stats.uniqueCards / stats.catalogSize) * 100) : 0

  const saveProfile = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    const form = new FormData(event.currentTarget)
    setLoading(true)
    try {
      const updated = await profileService.update({
        name: form.get('firstName'),
        surname: form.get('lastName'),
        displayName: form.get('nickname'),
        email: form.get('email'),
      })
      setUser(updated)
      setMessage('Dati account aggiornati.')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  const uploadAvatar = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      await profileService.uploadAvatar(file)
      await profileService.get().then(setUser)
      setMessage('Immagine profilo aggiornata.')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const deleteAccount = async () => {
    try {
      await profileService.delete()
      setUser(null)
      setShowDelete(false)
      navigate('/accesso')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const fields = [
    { id: 'first-name', name: 'firstName', label: 'Nome', value: user.firstName },
    { id: 'last-name', name: 'lastName', label: 'Cognome', value: user.lastName },
    { id: 'nickname', name: 'nickname', label: 'Nickname', value: user.nickname },
    { id: 'email', name: 'email', label: 'Email', value: user.email, type: 'email' },
  ]

  return (
    <>
      <title>Profilo · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='Il tuo profilo' />

      <div className={styles.content}>

        <div className={styles.banner}>
          <label>
            <Avatar src={user.avatar} size={130} />
            <input className='visually-hidden' type='file' accept='image/png,image/jpeg' onChange={uploadAvatar} aria-label='Cambia immagine profilo' />
          </label>
          <p className={`text-h3 ${styles.nickname}`}>{user.nickname}</p>
        </div>

        <div className={styles.sections}>

          <Section title='Dati account' icon='nickname' className={styles.account}>
            <form className={styles.data} onSubmit={saveProfile}>
              {fields.map((field) => (
                <div key={field.id} className={styles.field}>
                  <label htmlFor={field.id} className={`text-h5 ${styles.label}`}>{field.label}</label>
                  <TextInput id={field.id} name={field.name} type={field.type} defaultValue={field.value} />
                </div>
              ))}
              <Button title='Salva modifiche' type='submit' disabled={loading} className={styles.button} />
            </form>

            <div className={styles.delete}>
              <div className={styles.text}>
                <p className={`text-body-bold-uppercase ${styles.title}`}>Elimina account</p>
                <p className='text-body-big'>Perderai carte, mazzi e progressi</p>
              </div>
              <Button title='Elimina account' variant='red' size='small' handleClick={() => setShowDelete(true)} />
            </div>
          </Section>

          <Section title='Statistiche' icon='trofeo'>
            <ul className={styles.stats}>
              <li>
                <Tile className={styles.tile}>
                  <Icon name='battaglia' size='xl' />
                  <span className={`text-body-big ${styles.stat}`}>Partite giocate</span>
                  <span className={`text-h2 ${styles.value}`}>{stats.matches}</span>
                </Tile>
              </li>
              <li>
                <Tile className={styles.tile}>
                  <Icon name='trofeo' size='xl' />
                  <span className={`text-body-big ${styles.stat}`}>Vittorie</span>
                  <span className={`text-h2 ${styles.value}`}>{stats.wins}</span>
                </Tile>
              </li>
              <li>
                <Tile className={styles.tile}>
                  <Icon name='collezione' size='xl' />
                  <span className={`text-body-big ${styles.stat}`}>Completamento collezione</span>
                  <span className={`text-h2 ${styles.value}`}>{completion}%</span>
                </Tile>
              </li>
              <li>
                <Tile className={`${styles.tile} ${styles.progress}`}>
                  <span className='text-body-big'>{stats.uniqueCards}/{stats.catalogSize} carte uniche scoperte</span>
                  <ProgressBar value={completion} label='Completamento della collezione' className={styles.bar} />
                </Tile>
              </li>
            </ul>
          </Section>

        </div>

      </div>

      {error && <FeedbackNotice message={error} floating onDismiss={() => setError('')} />}
      {message && <p role='status'>{message}</p>}
      {showDelete && <DeleteAccountModal onClose={() => setShowDelete(false)} onDelete={deleteAccount} />}
    </>
  )
}

export default Profile
