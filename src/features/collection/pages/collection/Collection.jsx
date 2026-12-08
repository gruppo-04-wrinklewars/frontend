import { useContext, useEffect, useState } from 'react'
import { UserContext } from '../../../../shared/context/UserContext'
import { api } from '../../../../shared/services/api'
import { cardView } from '../../../../shared/services/viewModels'
import { filters } from '../../data/collection'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import Dropdown from '../../../../shared/components/inputs/dropdown/Dropdown'
import FilterChip from '../../../../shared/components/filterchip/FilterChip'
import Card from '../../../../shared/components/cards/card/Card'
import CardDetailModal from '../../components/carddetailmodal/CardDetailModal'
import styles from './Collection.module.css'


/** Original UI component connected to live data and actions. */


function Collection() {

  const { user } = useContext(UserContext)
  const key = 'ww:favorites:' + user.id
  const [favorites, setFavorites] = useState(() => { try { const values = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(values) ? values : [] } catch { return [] } })
  const [ownedCards, setOwnedCards] = useState([])
  const [error, setError] = useState('')
  const [criteria, setCriteria] = useState({ search: '', type: 'tutte', faction: 'tutte', rarity: 'tutte', sort: 'rarita' })
  useEffect(() => { let active = true; Promise.all([api('/cards'), api('/collection')]).then(([catalog, owned]) => { if (active) { const models = new Map(catalog.map(c => [c.id, cardView(c)])); setOwnedCards(owned.filter(c => c.quantity > 0 && models.has(c.cardId)).map(c => ({ id: c.cardId, copies: c.quantity, card: models.get(c.cardId) }))) } }).catch(e => { if (active) setError(e.message) }); return () => { active = false } }, [user.id])
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [openedCard, setOpenedCard] = useState(null)

  const toggleFavorite = (id) => {
    const next = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id]
    try { localStorage.setItem(key, JSON.stringify(next)); setFavorites(next) } catch { setError('Impossibile salvare i preferiti.') }
  }

  const order = ['porcellana','argento','oro','diamante']
  const visible = ownedCards.filter(({ card }) => (!onlyFavorites || favorites.includes(card.id)) && (criteria.type === 'tutte' || card.type === (criteria.type === 'anziani' ? 'ELDER' : 'CONSUMABLE')) && (criteria.faction === 'tutte' || card.faction === criteria.faction) && (criteria.rarity === 'tutte' || card.rarity === criteria.rarity) && (card.name + ' ' + card.nickname).toLocaleLowerCase('it-IT').includes(criteria.search.toLocaleLowerCase('it-IT'))).sort((a,b) => criteria.sort === 'nome' ? a.card.name.localeCompare(b.card.name, 'it') : criteria.sort === 'rarita' ? order.indexOf(a.card.rarity) - order.indexOf(b.card.rarity) : (b.card[criteria.sort === 'peso' ? 'weight' : criteria.sort] || 0) - (a.card[criteria.sort === 'peso' ? 'weight' : criteria.sort] || 0))
  return (
    <>
      <title>Collezione · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='La tua collezione' />

      <div className={styles.content}>

        <form className={styles.filters} onSubmit={(e) => e.preventDefault()} onChange={e => setCriteria(current => ({ ...current, [e.target.name]: e.target.value }))} aria-label='Filtri della collezione'>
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

        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <ul className={styles.cards} aria-label='Carte possedute'>
          {visible.map((item) => {
            const card = item.card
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
          card={openedCard.card}
          copies={openedCard.copies}
          favorite={favorites.includes(openedCard.id)}
          handleFavorite={() => toggleFavorite(openedCard.id)}
          onClose={() => setOpenedCard(null)}
        />}
    </>
  )
}

export default Collection
