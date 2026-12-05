import Icon from '../icon/Icon'
import styles from './Favorite.module.css'


/**
 * Bottone cuore per i preferiti (componente Figma "favorite").
 * @param {object} props
 * @param {boolean} props.favorite
 * @param {Function} [props.handleClick]
 */


function Favorite({ favorite, handleClick }) {

  return (
    <button
      className={`${styles.favorite} ${favorite ? styles.active : ''}`}
      onClick={handleClick}
      aria-pressed={favorite}
      aria-label={favorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}>
      <Icon name='cuore' size='sm' />
    </button>
  )
}

export default Favorite
