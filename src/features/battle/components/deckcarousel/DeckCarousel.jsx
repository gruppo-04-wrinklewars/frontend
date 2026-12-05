import Icon from '../../../../shared/components/icon/Icon'
import DeckCarouselItem from '../deckcarouselitem/DeckCarouselItem'
import styles from './DeckCarousel.module.css'


/**
 * Carosello per scegliere il mazzo (frame Figma "carousel").
 * Lo scorrimento con le frecce non è ancora definito: per ora le frecce sono solo grafiche.
 * @param {object} props
 * @param {object[]} props.decks
 * @param {number|null} props.selectedId mazzo selezionato
 * @param {Function} props.handleSelect riceve l'id del mazzo
 */


function DeckCarousel({ decks, selectedId, handleSelect }) {

  return (
    <div className={styles.carousel}>
      <button className={styles.arrow} aria-label='Mazzi precedenti'>
        <Icon name='naviga' size='lg' className={styles.previous} />
      </button>
      <ul className={styles.decks}>
        {decks.map((deck) => (
          <DeckCarouselItem
            key={deck.id}
            deck={deck}
            selected={deck.id === selectedId}
            handleClick={() => handleSelect(deck.id)}
          />
        ))}
      </ul>
      <button className={styles.arrow} aria-label='Mazzi successivi'>
        <Icon name='naviga' size='lg' />
      </button>
    </div>
  )
}

export default DeckCarousel
