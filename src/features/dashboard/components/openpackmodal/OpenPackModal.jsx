import Modal from '../../../../shared/components/modal/Modal'
import BoosterOpening from '../boosteropening/BoosterOpening'
import styles from './OpenPackModal.module.css'


function OpenPackModal({ pack, onClose }) {

  return (
    <Modal title={`Pacchetto ${pack.name}`} onClose={onClose} className={styles.modal}>
      <BoosterOpening pack={pack} onClose={onClose} />
    </Modal>
  )
}

export default OpenPackModal
