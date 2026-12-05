import { getAsset } from '../../utils/getAsset'
import { useEffect, useId } from 'react'
import Icon from '../icon/Icon'
import styles from './Modal.module.css'


const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right']


/**
 * Finestra modale con scrim, nastro del titolo e decorazioni (componente Figma "modal").
 * Si chiude con la X, con un click sullo scrim o con il tasto Esc.
 * @param {object} props
 * @param {string} props.title testo del nastro
 * @param {Function} props.onClose
 * @param {string} [props.className] larghezza e layout del contenuto
 * @param {React.ReactNode} props.children contenuto (slot "content" di Figma)
 */


function Modal({ title, onClose, className = '', children }) {

  const titleId = useId()

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className={styles.scrim} onClick={onClose}>

      <div
        className={`${styles.modal} ${className}`}
        role='dialog'
        aria-modal='true'
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}>

        <div className={styles.header}>
          <h2 id={titleId} className={`text-display ${styles.title}`}>
            {title}
          </h2>
        </div>

        <button className={styles.close} onClick={onClose} aria-label='Chiudi'>
          <Icon name='chiudi' size='xxl' />
        </button>

        <div className={styles.content}>
          {children}
        </div>

        {corners.map((corner) => (
          <img
            key={corner}
            className={`${styles.decoration} ${styles[corner]}`}
            src={getAsset('decorations/decoration.svg')}
            alt=''
          />
        ))}

      </div>

    </div>
  )
}

export default Modal
