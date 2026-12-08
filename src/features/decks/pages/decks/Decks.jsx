import { useCallback, useEffect, useMemo, useState } from 'react'
import { cardService } from '../../../../shared/services/cardService'
import { cardView } from '../../../../shared/utils/cardView'
import { deckService } from '../../services/deckService'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import CardSlot from '../../../../shared/components/cards/cardslot/CardSlot'
import ValidationItem from '../../components/validationitem/ValidationItem'
import ValidationCounter from '../../components/validationcounter/ValidationCounter'
import CheckLine from '../../components/checkline/CheckLine'
import DeckListItem from '../../components/decklistitem/DeckListItem'
import styles from './Decks.module.css'


function Decks() {
  const [cards, setCards] = useState([])
  const [decks, setDecks] = useState([])
  const [rules, setRules] = useState(null)
  const [selected, setSelected] = useState({})
  const [name, setName] = useState('')
  const [search, setSearch] = useState('')
  const [openMenu, setOpenMenu] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const loadData = useCallback(async () => {
    const [catalog, collection, deckList, gameRules] = await Promise.all([
      cardService.cards(),
      cardService.collection(),
      deckService.decks(),
      cardService.rules(),
    ])
    const owned = new Map(collection.map((item) => [item.cardId, item]))
    setCards(catalog.filter((card) => card.type === 'ELDER').map((card) => ({
      ...cardView(card),
      quantity: card.availableForDeck ? Math.min(owned.get(card.id)?.availableQuantityForDeck || 0, gameRules.copyLimits[card.rarity] ?? 0) : 0,
    })))
    setDecks(deckList)
    setRules(gameRules)
  }, [])

  useEffect(() => {
    loadData()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [loadData])

  const cardIds = useMemo(() => Object.entries(selected)
    .flatMap(([id, quantity]) => Array.from({ length: quantity }, () => Number(id))), [selected])

  const filteredCards = cards.filter((card) => (card.quantity > 0 || selected[card.id])
    && (card.name + ' ' + card.nickname).toLowerCase().includes(search.trim().toLowerCase()))

  const changeQuantity = (card, amount) => {
    setSelected((current) => {
      const count = current[card.id] || 0
      if (amount > 0 && (count >= card.quantity || cardIds.length >= (rules?.maxDeckSize ?? 20))) return current
      const quantity = Math.max(0, count + amount)
      const next = { ...current }
      if (quantity === 0) delete next[card.id]
      else next[card.id] = quantity
      return next
    })
  }

  const validate = async () => {
    setError('')
    try {
      const result = await deckService.validateDeck(cardIds, 'BASE')
        if (!result.valid) setError(result.errors?.join(' ') || 'Il mazzo non rispetta i vincoli.')
      return result.valid
    } catch (requestError) {
      setError(requestError.message)
      return false
    }
  }

  const save = async () => {
    if (saving) return
    if (!name.trim()) {
      setError('Inserisci un nome per il mazzo.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const valid = await validate()
      if (!valid) return
      await deckService.saveDeck(name.trim(), cardIds, 'BASE', editingId)
      setSelected({})
      setName('')
      setEditingId(null)
       await loadData()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  const edit = (deck) => {
    setOpenMenu(null)
    setEditingId(deck?.id ?? null)
    setName(deck?.name || '')
    setError('')
    const counts = {}
    for (const id of deck?.cardIds || []) counts[id] = (counts[id] || 0) + 1
    setSelected(counts)
  }

  const remove = async (id) => {
    if (!window.confirm('Vuoi eliminare questo mazzo?')) return
    try {
      setOpenMenu(null)
      await deckService.deleteDeck(id)
      await loadData()
      if (editingId === id) {
        setEditingId(null)
        setName('')
        setSelected({})
      }
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const rename = async (deck) => {
    const newName = window.prompt('Nuovo nome del mazzo', deck.name)
    if (!newName?.trim()) return
    try {
      setOpenMenu(null)
      await deckService.renameDeck(deck.id, newName.trim())
      if (editingId === deck.id) setName(newName.trim())
      await loadData()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const totalWeight = cards.reduce((sum, card) => sum + card.weight * (selected[card.id] || 0), 0)

  const models = new Map(cards.map((card) => [card.id, card]))
  const maxSize = rules?.maxDeckSize ?? 20
  const maxWeight = rules ? rules.baseWeight + rules.weightPerCard * cardIds.length : 0
  const maxFaction = rules ? Math.floor(cardIds.length * rules.maxFactionNumerator / rules.maxFactionDenominator) : 0
  const validSize = !!rules && cardIds.length >= rules.minDeckSize && cardIds.length <= maxSize
  const state = (ok) => ok ? 'success' : 'danger'
  const counts = (field, entries) => entries.map(([value, icon, label]) => ({
    value, icon, label, count: cardIds.filter((id) => models.get(id)?.[field] === value).length,
  }))
  const factions = counts('faction', [
    ['WISE', 'albero', 'Saggi'], ['GRUMBLERS', 'nuvola', 'Brontoloni'],
    ['NOSTALGIC', 'ancora', 'Nostalgici'], ['FORGETFUL', 'punto-int', 'Smemorati'],
  ])
  const rarities = counts('rarity', [
    ['PORCELAIN', 'porcellana', 'Porcellana'], ['SILVER', 'argento', 'Argento'],
    ['GOLD', 'oro', 'Oro'], ['DIAMOND', 'diamante', 'Diamante'],
  ])
  const validation = {
    cards: { value: cardIds.length + ' / ' + maxSize, progress: Math.min(100, 100 * cardIds.length / maxSize), state: state(validSize) },
    weight: { value: totalWeight + ' / ' + maxWeight, progress: maxWeight ? Math.min(100, 100 * totalWeight / maxWeight) : 0, state: state(totalWeight <= maxWeight) },
    factions,
    rarities,
    checks: [
      { title: 'Peso entro il limite (≤ ' + maxWeight + ')', state: state(totalWeight <= maxWeight) },
      { title: 'Copie per carta valide', state: state(Object.entries(selected).every(([id, count]) => count <= (models.get(Number(id))?.quantity || 0))) },
      { title: 'Max ' + maxFaction + ' carte per fazione', state: state(factions.every((item) => item.count <= maxFaction)) },
      { title: 'Rarità entro i limiti', state: state(rarities.every((item) => rules?.rarityLimits[item.value] == null || item.count <= rules.rarityLimits[item.value])) },
    ],
  }

  return (
    <>
      <title>Mazzi · Wrinkle Wars</title>

      <HeadingPage title='Crea il tuo mazzo' />
      <meta name='robots' content='noindex, nofollow' />

      <div className={styles.content}>

        <Section className={styles.editor}>
          <h2 className='visually-hidden'>Editor del mazzo</h2>
          <div className={styles.settings}>
            <label htmlFor='deck-name' className={`text-body-semi-bold ${styles.label}`}>Nome mazzo</label>
            <TextInput id='deck-name' name='deckName' placeholder='Nonni in Azione' className={styles.name} value={name} onChange={(event) => setName(event.target.value)} />
            <Searchbar placeholder='Cerca carta ...' className={styles.search} value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
          <ul className={styles.cards}>
            {filteredCards.map((card) => (
              <li key={card.id}>
                <CardSlot
                  card={card}
                  handlePlus={() => changeQuantity(card, 1)}
                  handleMinus={() => changeQuantity(card, -1)}
                  value={`${selected[card.id] || 0}/${card.quantity}`}
                  selected={!!selected[card.id]}
                  className={styles.slot}
                />
              </li>
            ))}
          </ul>
        </Section>

        <Section title='Validazione' icon='checkbox-attiva' className={styles.validation}>
          <ValidationItem
            icon='mazzi'
            label='Numero carte'
            value={validation.cards.value}
            progress={validation.cards.progress}
            state={validation.cards.state}
          />
          <ValidationItem
            icon='bilancia'
            label='Peso del mazzo'
            value={validation.weight.value}
            progress={validation.weight.progress}
            state={validation.weight.state}
          />
          <div className={styles.group}>
            <h3 className={`text-h5 ${styles.title}`}>Fazioni (carte)</h3>
            <ul className={styles.counters}>
              {validation.factions.map((item) => (
                <ValidationCounter key={item.icon} icon={item.icon} label={item.label} count={item.count} />
              ))}
            </ul>
          </div>
          <div className={styles.group}>
            <h3 className={`text-h5 ${styles.title}`}>Rarità (carte)</h3>
            <ul className={styles.counters}>
              {validation.rarities.map((item) => (
                <ValidationCounter key={item.icon} icon={item.icon} label={item.label} count={item.count} />
              ))}
            </ul>
          </div>
          <ul className={styles.checks}>
            {validation.checks.map((check) => (
              <CheckLine key={check.title} title={check.title} state={check.state} />
            ))}
          </ul>
          <Button title='Salva mazzo' size='medium' className={styles.button} disabled={saving || loading} handleClick={save} />
        </Section>

        <Section title='I tuoi mazzi' icon='mazzi' className={styles.list}>
          <Button title='+ Nuovo mazzo' size='medium' className={styles.button} handleClick={() => edit(null)} />
          <ul className={styles.decks}>
            {decks.map((deck) => (
              <DeckListItem
                key={deck.id}
                deck={{ ...deck, cards: deck.cardIds.length, weight: deck.cardIds.reduce((sum, id) => sum + (models.get(id)?.weight || 0), 0) }}
                active={editingId === deck.id}
                handleEdit={() => edit(deck)}
                handleRename={() => rename(deck)}
                handleDelete={() => remove(deck.id)}
                isMenuOpen={openMenu === deck.id}
                handleMenu={() => setOpenMenu((current) => current === deck.id ? null : deck.id)}
              />
            ))}
          </ul>
        </Section>

        {error && <p role='alert'>{error}</p>}
      </div>
    </>
  )
}

export default Decks
