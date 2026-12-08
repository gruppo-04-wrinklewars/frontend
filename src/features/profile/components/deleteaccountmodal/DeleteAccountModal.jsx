import { useState } from 'react'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Modal from '../../../../shared/components/modal/Modal'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import styles from './DeleteAccountModal.module.css'


/** Original UI component connected to live data and actions. */


function DeleteAccountModal({ onClose, onDelete, busy, error }) {

  const [confirmation, setConfirmation] = useState('')

  return (
    <Modal title='Elimina account' onClose={onClose} className={styles.modal}>
      <div className={styles.content}>
        <Icon name='pericolo' className={styles.icon} />
        <h3 className={`text-h2 ${styles.title}`}>Eliminare l’account ?</h3>
        <p className='text-body-big'>
          Perderai tutte le tue carte e i progressi dell’account.
          <br />
          Gli scambi attivi e le sfide in corso saranno annullati o influenzati.
        </p>
        <div onChange={e => setConfirmation(e.target.value)}><label htmlFor='delete-confirmation' className='text-body-big'>Scrivi ELIMINA per confermare</label><TextInput id='delete-confirmation' name='confirmation' /></div>
        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <div className={styles.actions}>
          <Button title='Annulla' variant='bordeaux' className={styles.button} handleClick={onClose} />
          <Button title='Elimina account' variant='red' className={styles.button} disabled={busy || confirmation !== 'ELIMINA'} handleClick={() => onDelete(confirmation)} />
        </div>
      </div>
    </Modal>
  )
}

export default DeleteAccountModal
