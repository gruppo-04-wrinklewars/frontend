import Icon from '../../../../shared/components/icon/Icon'
import { getAsset } from '../../../../shared/utils/getAsset'
import styles from './DeckCarouselItem.module.css'


/**
 * Mazzo selezionabile nel carosello (componente Figma "deck-carousel-item").
 * @param {object} props
 * @param {{ name: string, cards: number }} props.deck
 * @param {boolean} [props.selected=false]
 * @param {Function} [props.handleClick]
 */


function DeckCarouselItem({ deck, selected = true, handleClick }) {

  return (
    <li>
      <button
        type='button'
        className={`${styles['deck-carousel-item']} ${selected ? styles.selected : ''}`}
        onClick={handleClick}
        aria-pressed={selected}>
        <img className={styles.art} src={getAsset('cards/retro.png')} alt='' />
        {selected && <Icon name='corretto' size='md' alt='Selezionata' className={styles.check} />}
        <span className={styles.content}>
          <span className={`text-h6 ${styles.name}`}>{deck.name}</span>
          <span className='text-body-small'>{deck.cards} / 20</span>
        </span>
      </button>
    </li>
  )
}

export default DeckCarouselItem
