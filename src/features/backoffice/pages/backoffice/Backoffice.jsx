import { useCallback, useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { UserContext } from '../../../../shared/context/UserContext'
import Button from '../../../../shared/components/button/Button'
import Icon from '../../../../shared/components/icon/Icon'
import Navbar from '../../../../shared/components/navbar/Navbar'
import Section from '../../../../shared/components/section/Section'
import { get, read, send } from '../../api/backoffice'
import { field, text } from '../../data/fields'
import BackofficeForm from '../../components/BackofficeForm'
import { Result } from '../../components/BackofficeControls'
import Archive from '../../components/Archive'
import { Audit, Dashboard, Maintenance, Tickets } from '../../components/BackofficePanels'
import useBackofficeData from '../../hooks/useBackofficeData'
import styles from './Backoffice.module.css'

const tabs = [
  ['dashboard', 'Panoramica', Dashboard, 'home'],
  ['archive', 'Archivio', Archive, 'libro'],
  ['tickets', 'Ticket', Tickets, 'assistenza'],
  ['audit', 'Registro attività', Audit, 'orologio'],
  ['maintenance', 'Manutenzione', Maintenance, 'pericolo']
]

const credentials = [
  field('email', 'Email', { type: 'email', autoComplete: 'username', required: true }),
  field('password', 'Password', { type: 'password', autoComplete: 'current-password', required: true })
]

const setup = [
  { ...text('name', 'Nome', 80), minLength: 2 },
  { ...text('surname', 'Cognome', 80), minLength: 2 },
  credentials[0],
  { ...credentials[1], name: 'currentPassword', label: 'Password attuale' },
  { ...credentials[1], name: 'newPassword', label: 'Nuova password', autoComplete: 'new-password', minLength: 12, maxLength: 72 }
]

async function loadSession(signal) {
  try {
    return { staff: await read('/me', {}, signal) }
  } catch (error) {
    if (error.status === 401) return {}
    if (error.status !== 403) throw error
    const account = await get('/api/auth/me', { signal }).catch(error => {
      if (error.status === 401 || error.status === 403) return null
      throw error
    })
    return { account, denied: !account?.staffSetupRequired, message: error.message }
  }
}

function StaffSession({ session, reload }) {
  const { setUser } = useContext(UserContext)
  const [tab, setTab] = useState('dashboard')
  const [showLogout, setShowLogout] = useState(false)
  const { staff, account, denied, message } = session

  if (denied && account) {
    return (
      <Section title='Accesso non autorizzato' icon='lucchetto'>
        <p role='alert'>Il Back Office è riservato allo staff.</p>
        <Link to='/dashboard' className='text-body-big'>Torna alla Dashboard</Link>
        <Button size='small' variant='bordeaux' title='Esci' handleClick={() => setShowLogout(value => !value)} />
        {showLogout && <BackofficeForm fields={[]} title='Conferma uscita' onCancel={() => setShowLogout(false)} submit={async () => {
          await send('/api/auth/logout', 'POST')
          setUser(null)
          reload()
        }} />}
      </Section>
    )
  }

  if (!staff && !account?.staffSetupRequired) {
    return (
      <Section title='Accesso staff' icon='lucchetto'>
        {denied && <p role='status'>{message}</p>}
        <BackofficeForm fields={credentials} title='Accedi' submit={async body => {
          setUser(await send('/api/auth/login', 'POST', { ...body, rememberMe: false }))
          reload()
        }} />
        <Link to='/accesso' className='text-body-big'>Torna all’accesso giocatori</Link>
      </Section>
    )
  }

  const Panel = tabs.find(([id]) => id === tab)[2]

  return (
    <>
      {!staff && <div className={styles.actions}>
        <Button size='small' variant='gold' title='Aggiorna sessione' handleClick={reload} />
        <Button size='small' variant='bordeaux' title='Esci' handleClick={() => setShowLogout(value => !value)} />
      </div>}
      {showLogout && (
        <BackofficeForm fields={[]} title='Conferma uscita' onCancel={() => setShowLogout(false)} submit={async () => {
          await send('/api/auth/logout', 'POST')
          setUser(null)
          reload()
        }} />
      )}
      {staff ? (
        <>
          <nav className={styles.navigation} aria-label='Sezioni Back Office'>
            {tabs.map(([id, label, , icon]) => (
              <button
                key={id}
                type='button'
                aria-current={tab === id ? 'page' : undefined}
                className={styles.tab}
                onClick={() => setTab(id)}>
                <Icon name={icon} size='sm' />{label}
              </button>
            ))}
            <Link to='/dashboard' className={styles.tab}>Vai al gioco</Link>
          </nav>
          <Panel staff={staff} />
        </>
      ) : (
        <Section title='Configurazione iniziale staff' icon='nickname'>
          <p>Imposta le credenziali personali prima di utilizzare il Back Office.</p>
          <BackofficeForm fields={setup} initial={{ name: account.name, surname: account.surname, email: account.email }} title='Completa configurazione' submit={async body => {
            setUser(await send('/api/auth/staff/activate', 'POST', body))
            reload()
          }} />
        </Section>
      )}
    </>
  )
}

export default function Backoffice() {
  const load = useCallback(signal => loadSession(signal), [])
  const state = useBackofficeData(load)

  return (
    <>
      <title>Back Office · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />
      <div className={styles.gameHeader}>
        <h1 className={`text-h3 ${styles.gameHeaderTitle}`}>Backoffice</h1>
        <Navbar isMenuOpen={false} />
      </div>
      <div className={styles.content}>
        <Result state={state}>{session => <StaffSession session={session} reload={state.reload} />}</Result>
      </div>
    </>
  )
}
