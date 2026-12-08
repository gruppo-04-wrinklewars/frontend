import { useEffect, useMemo, useState } from 'react'
import { gameService, getApiUrl } from '../../../../shared/services/api'
import { getAsset } from '../../../../shared/utils/getAsset'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Card from '../../../../shared/components/cards/card/Card'
import CardDetailModal from '../../components/carddetailmodal/CardDetailModal'
import styles from './Collection.module.css'

const factionNames = { WISE: 'saggi', GRUMBLERS: 'brontoloni', NOSTALGIC: 'nostalgici', FORGETFUL: 'smemorati' }
const rarityNames = { PORCELAIN: 'porcellana', SILVER: 'argento', GOLD: 'oro', DIAMOND: 'diamante' }

function Collection() {
  const [cards, setCards] = useState([])
  const [search, setSearch] = useState('')
  const [faction, setFaction] = useState('')
  const [rarity, setRarity] = useState('')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [openedCard, setOpenedCard] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([gameService.cards(), gameService.collection()])
      .then(([catalog, collection]) => {
        const cardMap = new Map(catalog.map((card) => [card.id, card]))
        const owned = collection.map((item) => {
          const card = cardMap.get(item.cardId)
          if (!card || card.type !== 'ELDER') return null
          return {
            ...card,
            id: card.id,
            nickname: card.nickname || card.description || '',
            faction: factionNames[card.faction] || card.faction,
            rarity: rarityNames[card.rarity] || card.rarity,
            image: card.imageUrl ? getApiUrl(card.imageUrl) : getAsset('cards/retro.png'),
            copies: item.quantity,
          }
        }).filter(Boolean)
        setCards(owned)
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  const visibleCards = useMemo(() => cards
    .filter((card) => card.name.toLowerCase().includes(search.toLowerCase())
      || card.nickname.toLowerCase().includes(search.toLowerCase()))
    .filter((card) => !faction || card.faction === faction)
    .filter((card) => !rarity || card.rarity === rarity)
    .filter((card) => !onlyFavorites || favorites.includes(card.id)), [cards, search, faction, rarity, onlyFavorites, favorites])

  const toggleFavorite = (id) => setFavorites((current) => current.includes(id)
    ? current.filter((value) => value !== id)
    : [...current, id])

  return (
    <>
      <title>Collezione · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />
      <HeadingPage title='La tua collezione' />
      <div className={styles.content}>
        <div className={styles.filters}>
          <input type='search' placeholder='Cerca carta...' className={styles.search} value={search} onChange={(event) => setSearch(event.target.value)} aria-label='Cerca carta' />
          <select value={faction} onChange={(event) => setFaction(event.target.value)} aria-label='Filtra per fazione'>
            <option value=''>Tutte le fazioni</option>
            {[['saggi', 'Saggi'], ['brontoloni', 'Brontoloni'], ['nostalgici', 'Nostalgici'], ['smemorati', 'Smemorati']].map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <select value={rarity} onChange={(event) => setRarity(event.target.value)} aria-label='Filtra per rarità'>
            <option value=''>Tutte le rarità</option>
            {['porcellana', 'argento', 'oro', 'diamante'].map((value) => <option key={value}>{value}</option>)}
          </select>
          <button type='button' onClick={() => setOnlyFavorites((value) => !value)} aria-pressed={onlyFavorites}>
            {onlyFavorites ? 'Mostra tutte' : 'Preferiti'}
          </button>
          <span>{cards.length} carte possedute · {visibleCards.length} visualizzate</span>
        </div>
        {loading ? <p>Caricamento collezione...</p> : (
          <ul className={styles.cards} aria-label='Carte possedute'>
            {visibleCards.map((card) => (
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
            ))}
            {!visibleCards.length && <li>Nessuna carta corrisponde ai filtri selezionati.</li>}
          </ul>
        )}
      </div>
      {openedCard && (
        <CardDetailModal
          card={openedCard}
          copies={openedCard.copies}
          favorite={favorites.includes(openedCard.id)}
          handleFavorite={() => toggleFavorite(openedCard.id)}
          onClose={() => setOpenedCard(null)}
        />
      )}
      {error && <p role='alert'>{error}</p>}
    </>
  )
}
export default Collection
