import { useId, useState } from 'react'
import Icon from '../../../../shared/components/icon/Icon'
import styles from './FaqItem.module.css'


/**
 * Domanda a fisarmonica (componente Figma "faq"): ogni voce si apre e chiude da sola.
 * @param {object} props
 * @param {string} props.question
 * @param {string} props.answer
 * @param {boolean} [props.defaultOpen=false]
 */


function FaqItem({ question, answer, defaultOpen = false }) {

  const [isOpen, setIsOpen] = useState(defaultOpen)
  const answerId = useId()

  return (
    <li className={styles.faq}>
      <h3>
        <button
          className={styles.question}
          onClick={() => setIsOpen(prev => !prev)}
          aria-expanded={isOpen}
          aria-controls={answerId}>
          <span className={`text-h4 ${styles.text}`}>{question}</span>
          <Icon name='chevron-rossa' size='sm' />
        </button>
      </h3>
      <div id={answerId} className={styles.answer} hidden={!isOpen}>
        <p className='text-body-big'>{answer}</p>
      </div>
    </li>
  )
}

export default FaqItem
