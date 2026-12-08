import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, validatePassword } from '../../../../shared/services/api'
import { UserContext } from '../../../../shared/context/UserContext'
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


/** Original UI component connected to live data and actions. */


function Profile() {

  const { user, setUser, refreshUser } = useContext(UserContext)
  const navigate = useNavigate()
  const [stats, setStats] = useState({ games: '—', wins: '—', uniqueCards: 0, totalCards: 0 })
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { let active = true; api('/profile/stats').then(d => { if (active) setStats({ games: d.matches, wins: d.wins, uniqueCards: d.uniqueCards, totalCards: d.catalogSize }) }).catch(e => { if (active) setError(e.message) }); return () => { active = false } }, [user.id])
  const perform = async (action, success) => { if (busy) return; setBusy(true); setError(''); setMessage(''); try { await action(); setMessage(success) } catch (e) { setError(e.message) } finally { setBusy(false) } }
  const save = e => { e.preventDefault(); const f = new FormData(e.currentTarget); return perform(async () => setUser(await api('/profile','PATCH',{ name: f.get('firstName'), surname: f.get('lastName'), displayName: f.get('nickname'), email: f.get('email') })), 'Dati salvati.') }
  const changePassword = e => { e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); if (!validatePassword(f.get('newPassword')) || f.get('newPassword') !== f.get('confirmPassword')) { setError('Controlla le nuove password.'); return } return perform(async () => { await api('/profile/password','PUT',{ currentPassword: f.get('currentPassword'), newPassword: f.get('newPassword') }); form.reset(); await refreshUser() }, 'Password aggiornata.') }
  const remove = confirmation => perform(async () => { await api('/profile','DELETE',{ confirmation }); setUser(null); navigate('/accesso', { replace: true }) }, 'Account eliminato.')
  const avatar = e => { const file = e.target.files?.[0]; if (!file) return; if (!['image/png','image/jpeg'].includes(file.type) || file.size > 2*1024*1024) { setError('Usa un PNG o JPEG di massimo 2 MiB.'); return } const f = new FormData(); f.append('avatar',file); return perform(async () => { await api('/profile/avatar','POST',f); await refreshUser() }, 'Avatar aggiornato.') }
  const [showDelete, setShowDelete] = useState(false)

  const completion = stats.totalCards ? Math.round((stats.uniqueCards / stats.totalCards) * 100) : 0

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

      {error && <p role='alert' className='text-body-big'>{error}</p>}
      {message && <p role='status' className='text-body-big'>{message}</p>}
      <div className={styles.content}>

        <div className={styles.banner}>
          <Avatar src={user.avatar} size={130} />
          <p className={`text-h3 ${styles.nickname}`}>{user.nickname}</p>
        </div>

        <div className={styles.sections}>

          <Section title='Dati account' icon='nickname' className={styles.account}>
            <form className={styles.data} onSubmit={save}>
              {fields.map((field) => (
                <div key={field.id} className={styles.field}>
                  <label htmlFor={field.id} className={`text-h5 ${styles.label}`}>{field.label}</label>
                  <TextInput id={field.id} name={field.name} type={field.type} defaultValue={field.value} />
                </div>
              ))}
              <Button disabled={busy} title='Salva modifiche' type='submit' className={styles.button} />
            </form>

            <form className={styles.data} onSubmit={changePassword}>
              {[["currentPassword","Password attuale"],["newPassword","Nuova password"],["confirmPassword","Conferma password"]].map(([name,label]) => <div key={name} className={styles.field}><label htmlFor={name} className={`text-h5 ${styles.label}`}>{label}</label><TextInput id={name} name={name} type='password' /></div>)}
              <Button title='Aggiorna password' type='submit' disabled={busy} className={styles.button} />
            </form>
            <div className={styles.field}><label htmlFor='avatar-upload' className={`text-h5 ${styles.label}`}>Immagine profilo</label><input id='avatar-upload' type='file' accept='image/png,image/jpeg' onChange={avatar} disabled={busy} /><Button title='Rimuovi avatar' size='small' disabled={busy} handleClick={() => perform(async () => { await api('/profile/avatar','DELETE'); await refreshUser() }, 'Avatar rimosso.')} /></div>
            <Button title='Disattiva account' variant='bordeaux' size='small' disabled={busy} handleClick={() => { if (window.confirm('Vuoi disattivare il tuo account?')) perform(async () => { await api('/profile/deactivate','POST'); setUser(null); navigate('/accesso',{replace:true}) }, 'Account disattivato.') }} />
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
                  <span className={`text-h2 ${styles.value}`}>{stats.games}</span>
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
                  <span className='text-body-big'>{stats.uniqueCards}/{stats.totalCards} carte uniche scoperte</span>
                  <ProgressBar value={completion} label='Completamento della collezione' className={styles.bar} />
                </Tile>
              </li>
            </ul>
          </Section>

        </div>

      </div>

      {showDelete && <DeleteAccountModal onClose={() => setShowDelete(false)} onDelete={remove} busy={busy} error={error} />}
    </>
  )
}

export default Profile
