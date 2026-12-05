import Counter from '../../counter/Counter'
import Favorite from '../../favorite/Favorite'
import styles from './Card.module.css'


/**
 * Carta della collezione con copie e preferito (componente Figma "card").
 * L'immagine contiene già nome, statistiche e cornice della carta.
 * @param {object} props
 * @param {object} props.card carta del catalogo (shared/data/cards.js)
 * @param {number} props.copies copie possedute
 * @param {boolean} [props.favorite=false]
 * @param {Function} [props.handleClick] apre il dettaglio
 * @param {Function} [props.handleFavorite]
 * @param {string} [props.className] larghezza della carta
 */


function Card({ card, copies, favorite = false, handleClick, handleFavorite, className = '' }) {

  return (
    <article className={`${styles.card} ${className}`}>

      <button className={styles.art} onClick={handleClick} aria-label={`Dettaglio di ${card.name}`}>
        <img className={styles.image} src={card.image} alt={`${card.name} «${card.nickname}»`} />
      </button>

      <div className={styles.data}>
        <Counter count={copies} />
        <Favorite favorite={favorite} handleClick={handleFavorite} />
      </div>

    </article>
  )
}

export default Card
