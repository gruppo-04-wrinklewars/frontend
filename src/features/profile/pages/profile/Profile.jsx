import { useContext, useState } from 'react'
import { UserContext } from '../../../../shared/context/UserContext'
import { stats } from '../../data/stats'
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


/**
 * Profilo: dati dell'account, statistiche ed eliminazione dell'account.
 * Il salvataggio dei dati verrà collegato alle API.
 */


function Profile() {

  const { user } = useContext(UserContext)
  const [showDelete, setShowDelete] = useState(false)

  const completion = Math.round((stats.uniqueCards / stats.totalCards) * 100)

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
          <Avatar src={user.avatar} size={130} />
          <p className={`text-h3 ${styles.nickname}`}>{user.nickname}</p>
        </div>

        <div className={styles.sections}>

          <Section title='Dati account' icon='nickname' className={styles.account}>
            <form className={styles.data} onSubmit={(e) => e.preventDefault()}>
              {fields.map((field) => (
                <div key={field.id} className={styles.field}>
                  <label htmlFor={field.id} className={`text-h5 ${styles.label}`}>{field.label}</label>
                  <TextInput id={field.id} name={field.name} type={field.type} defaultValue={field.value} />
                </div>
              ))}
              <Button title='Salva modifiche' type='submit' className={styles.button} />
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

      {showDelete && <DeleteAccountModal onClose={() => setShowDelete(false)} />}
    </>
  )
}

export default Profile
