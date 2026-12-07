import { getAsset } from '../../../../shared/utils/getAsset'
import { useState } from 'react'
import { getCardById } from '../../../../shared/data/cards'
import { openedCards } from '../../data/dashboard'
import Modal from '../../../../shared/components/modal/Modal'
import Button from '../../../../shared/components/button/Button'
import styles from './OpenPackModal.module.css'


/**
 * Apertura di un pacchetto: le carte sono coperte e si girano una a una,
 * oppure tutte insieme con "Scopri tutte".
 * Per ora mostra carte di esempio: l'estrazione verrà fatta dal backend.
 * Le animazioni sono da definire.
 * @param {object} props
 * @param {{ name: string }} props.pack
 * @param {Function} props.onClose
 */


function OpenPackModal({ pack, onClose }) {

  const cards = openedCards.map(getCardById)
  const [revealed, setRevealed] = useState([0])

  const revealCard = (index) => {
    setRevealed((current) => current.includes(index) ? current : [...current, index])
  }

  const revealAll = () => {
    setRevealed(cards.map((card, index) => index))
  }

  return (
    <Modal title={`Pacchetto ${pack.name}`} onClose={onClose} className={styles.modal}>
      <div className={styles.content}>
        <ul className={styles.cards}>
          {cards.map((card, index) => (
            <li key={card.id}>
              {revealed.includes(index)
                ? <img className={styles.card} src={card.image} alt={`${card.name} «${card.nickname}»`} />
                : <button className={styles.cover} onClick={() => revealCard(index)} aria-label={`Gira la carta ${index + 1}`}>
                    <img className={styles.card} src={getAsset('cards/retro.png')} alt='' />
                  </button>}
            </li>
          ))}
        </ul>

        <Button title='Scopri tutte' className={styles.button} handleClick={revealAll} />
      </div>
    </Modal>
  )
}

export default OpenPackModal
