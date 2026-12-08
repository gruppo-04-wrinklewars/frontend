import { useRef } from 'react'
import Icon from '../../../../shared/components/icon/Icon'
import DeckCarouselItem from '../deckcarouselitem/DeckCarouselItem'
import styles from './DeckCarousel.module.css'


function DeckCarousel({ decks, selectedId, handleSelect }) {

  const list = useRef(null)

  const scroll = (direction) => {
    const element = list.current
    if (element) element.scrollBy({ left: direction * element.clientWidth, behavior: 'smooth' })
  }

  return (
    <div className={styles.carousel}>
      <button type='button' className={styles.arrow} aria-label='Mazzi precedenti' onClick={() => scroll(-1)}>
        <Icon name='naviga' size='lg' className={styles.previous} />
      </button>
      <ul className={styles.decks} ref={list}>
        {decks.map((deck) => (
          <DeckCarouselItem
            key={deck.id}
            deck={deck}
            selected={deck.id === selectedId}
            handleClick={() => handleSelect(deck.id)}
          />
        ))}
      </ul>
      <button type='button' className={styles.arrow} aria-label='Mazzi successivi' onClick={() => scroll(1)}>
        <Icon name='naviga' size='lg' />
      </button>
    </div>
  )
}

export default DeckCarousel
