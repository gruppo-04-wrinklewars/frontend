import { useState } from 'react'
import { getCardById } from '../../../../shared/data/cards'
import { ownedCards, filters } from '../../data/collection'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import Dropdown from '../../../../shared/components/inputs/dropdown/Dropdown'
import FilterChip from '../../../../shared/components/filterchip/FilterChip'
import Card from '../../../../shared/components/cards/card/Card'
import CardDetailModal from '../../components/carddetailmodal/CardDetailModal'
import styles from './Collection.module.css'


/**
 * Collezione: carte possedute in griglia, con filtri e dettaglio della carta.
 * Ricerca, filtri e ordinamento verranno collegati in seguito.
 */


function Collection() {

  const [favorites, setFavorites] = useState(
    ownedCards.filter((item) => item.favorite).map((item) => item.id)
  )
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [openedCard, setOpenedCard] = useState(null)

  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id)
      ? current.filter((favoriteId) => favoriteId !== id)
      : [...current, id])
  }

  return (
    <>
      <title>Collezione · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='La tua collezione' />

      <div className={styles.content}>

        <form className={styles.filters} onSubmit={(e) => e.preventDefault()} aria-label='Filtri della collezione'>
          <Searchbar placeholder='Cerca carta...' className={styles.search} />
          <Dropdown label='Tipo carta:' name='type' options={filters.type} />
          <Dropdown label='Fazione :' name='faction' options={filters.faction} />
          <Dropdown label='Rarità:' name='rarity' options={filters.rarity} />
          <Dropdown label='Ordina per:' name='sort' options={filters.sort} />
          <FilterChip
            title='Preferiti'
            active={onlyFavorites}
            handleClick={() => setOnlyFavorites(prev => !prev)}
          />
        </form>

        <ul className={styles.cards} aria-label='Carte possedute'>
          {ownedCards.map((item) => {
            const card = getCardById(item.id)
            return (
              <li key={card.id}>
                <Card
                  card={card}
                  copies={item.copies}
                  favorite={favorites.includes(card.id)}
                  className={styles.card}
                  handleClick={() => setOpenedCard(item)}
                  handleFavorite={() => toggleFavorite(card.id)}
                />
              </li>
            )
          })}
        </ul>

      </div>

      {openedCard &&
        <CardDetailModal
          card={getCardById(openedCard.id)}
          copies={openedCard.copies}
          favorite={favorites.includes(openedCard.id)}
          handleFavorite={() => toggleFavorite(openedCard.id)}
          onClose={() => setOpenedCard(null)}
        />}
    </>
  )
}

export default Collection
