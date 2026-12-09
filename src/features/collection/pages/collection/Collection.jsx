import { useContext, useEffect, useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { UserContext } from '../../../../shared/context/Context'
import { cardService } from '../../../../shared/services/cardService'
import { cardView, factionNames, rarityNames } from '../../../../shared/utils/cardView'
import { filters } from '../../data/collection'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import Dropdown from '../../../../shared/components/inputs/dropdown/Dropdown'
import FilterChip from '../../../../shared/components/filterchip/FilterChip'
import Card from '../../../../shared/components/cards/card/Card'
import CardDetailModal from '../../components/carddetailmodal/CardDetailModal'
import styles from './Collection.module.css'


function Collection() {

  const { user } = useContext(UserContext)
  const storageKey = 'wrinklewars:favorites:' + user.id
  const [cards, setCards] = useState([])
  const [error, setError] = useState('')
  const [query, setQuery] = useState({ search: '', type: 'tutte', faction: 'tutte', rarity: 'tutte', sort: 'rarita' })
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [openedCard, setOpenedCard] = useState(null)

  useEffect(() => {
    Promise.all([cardService.cards(), cardService.collection()])
      .then(([catalog, owned]) => {
        const models = new Map(catalog.map((card) => [card.id, card]))
        setCards(owned.filter((item) => models.has(item.cardId)).map((item) => {
          const card = cardView(models.get(item.cardId))
          return { ...card, faction: factionNames[card.faction], rarity: rarityNames[card.rarity], copies: item.quantity }
        }))
      })
      .catch((failure) => setError(failure.message))
  }, [])

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(favorites)) } catch { /* Il filtro resta attivo nella pagina. */ }
  }, [storageKey, favorites])

  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id)
      ? current.filter((favoriteId) => favoriteId !== id)
      : [...current, id])
  }

  const order = { porcellana: 0, argento: 1, oro: 2, diamante: 3 }
  const stat = { atk: 'atk', hp: 'hp', peso: 'weight' }[query.sort]
  const visible = cards.filter((card) => {
    const name = (card.name + ' ' + card.nickname).toLowerCase()
    return name.includes(query.search.toLowerCase().trim())
      && (query.type === 'tutte' || card.type === (query.type === 'anziani' ? 'ELDER' : 'CONSUMABLE'))
      && (query.faction === 'tutte' || query.faction === card.faction)
      && (query.rarity === 'tutte' || query.rarity === card.rarity)
      && (!onlyFavorites || favorites.includes(card.id))
  }).sort((a, b) => {
    if (stat) return (b[stat] ?? -1) - (a[stat] ?? -1)
    if (query.sort === 'rarita') return (order[b.rarity] ?? -1) - (order[a.rarity] ?? -1)
    return a.name.localeCompare(b.name, 'it')
  })

  return (
    <>
      <title>Collezione · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='La tua collezione' />

      <div className={styles.content}>

        <form className={styles.filters} onSubmit={(event) => event.preventDefault()} onChange={(event) => setQuery({ ...query, [event.target.name]: event.target.value })} aria-label='Filtri della collezione'>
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
          {visible.map((card) => {
            return (
              <li key={card.id}>
                <Card
                  card={card}
                  copies={card.copies}
                  favorite={favorites.includes(card.id)}
                  className={styles.card}
                  handleClick={() => setOpenedCard(card)}
                  handleFavorite={() => toggleFavorite(card.id)}
                />
              </li>
            )
          })}
        </ul>

      </div>

      {error && <FeedbackNotice message={error} floating onDismiss={() => setError('')} />}
      {openedCard &&
        <CardDetailModal
          card={openedCard}
          copies={openedCard.copies}
          favorite={favorites.includes(openedCard.id)}
          handleFavorite={() => toggleFavorite(openedCard.id)}
          onClose={() => setOpenedCard(null)}
        />}
    </>
  )
}

export default Collection
