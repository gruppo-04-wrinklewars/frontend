import { useRef } from 'react'
import Icon from '../../../../shared/components/icon/Icon'
import DeckCarouselItem from '../deckcarouselitem/DeckCarouselItem'
import styles from './DeckCarousel.module.css'


/** Original UI component connected to live data and actions. */


function DeckCarousel({ decks, selectedId, handleSelect }) {
  const list=useRef(null)

  return (
    <div className={styles.carousel}>
      <button className={styles.arrow} aria-label='Mazzi precedenti' type='button' onClick={()=>list.current?.scrollBy({left:-list.current.clientWidth,behavior:'smooth'})}>
        <Icon name='naviga' size='lg' className={styles.previous} />
      </button>
      <ul ref={list} className={styles.decks}>
        {decks.map((deck) => (
          <DeckCarouselItem
            key={deck.id}
            deck={deck}
            selected={deck.id === selectedId}
            handleClick={() => handleSelect(deck.id)}
          />
        ))}
      </ul>
      <button className={styles.arrow} aria-label='Mazzi successivi' type='button' onClick={()=>list.current?.scrollBy({left:list.current.clientWidth,behavior:'smooth'})}>
        <Icon name='naviga' size='lg' />
      </button>
    </div>
  )
}

export default DeckCarousel
