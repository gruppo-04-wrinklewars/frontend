import { useNavigate } from 'react-router-dom'
import Modal from '../../../../shared/components/modal/Modal'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import styles from './DeleteAccountModal.module.css'


/**
 * Conferma dell'eliminazione dell'account.
 * L'eliminazione verrà collegata alle API: per ora porta all'accesso, come nel prototipo.
 * @param {object} props
 * @param {Function} props.onClose
 */


function DeleteAccountModal({ onClose }) {

  const navigate = useNavigate()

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
        <div className={styles.actions}>
          <Button title='Annulla' variant='bordeaux' className={styles.button} handleClick={onClose} />
          <Button title='Elimina account' variant='red' className={styles.button} handleClick={() => navigate('/accesso')} />
        </div>
      </div>
    </Modal>
  )
}

export default DeleteAccountModal
