import { useCallback, useEffect, useMemo, useState } from 'react'
import { gameService, getApiUrl } from '../../../../shared/services/api'
import { getAsset } from '../../../../shared/utils/getAsset'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import styles from './Decks.module.css'

const factionNames = {
  WISE: 'Saggi',
  GRUMBLERS: 'Brontoloni',
  NOSTALGIC: 'Nostalgici',
  FORGETFUL: 'Smemorati',
}
const rarityNames = {
  PORCELAIN: 'Porcellana',
  SILVER: 'Argento',
  GOLD: 'Oro',
  DIAMOND: 'Diamante',
}

function Decks() {
  const [cards, setCards] = useState([])
  const [decks, setDecks] = useState([])
  const [rules, setRules] = useState(null)
  const [selected, setSelected] = useState({})
  const [name, setName] = useState('')
  const [search, setSearch] = useState('')
  const [validation, setValidation] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const loadData = useCallback(async () => {
    const [catalog, collection, deckList, gameRules] = await Promise.all([
      gameService.cards(true),
      gameService.collection(),
      gameService.decks(),
      gameService.rules(),
    ])
    const owned = new Map(collection.map((item) => [item.cardId, item]))
    const availableCards = catalog
      .filter((card) => card.type === 'ELDER' && card.availableForDeck && (owned.get(card.id)?.availableQuantityForDeck || 0) > 0)
      .map((card) => ({
        ...card,
        factionLabel: factionNames[card.faction] || card.faction,
        rarityLabel: rarityNames[card.rarity] || card.rarity,
        image: card.imageUrl ? getApiUrl(card.imageUrl) : getAsset('cards/retro.png'),
        quantity: owned.get(card.id).availableQuantityForDeck,
      }))
    setCards(availableCards)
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

  const filteredCards = cards.filter((card) => card.name.toLowerCase().includes(search.toLowerCase())
    || card.nickname?.toLowerCase().includes(search.toLowerCase()))

  const changeQuantity = (card, amount) => {
    setSelected((current) => {
      const quantity = Math.max(0, Math.min(card.quantity, (current[card.id] || 0) + amount))
      const next = { ...current }
      if (quantity === 0) delete next[card.id]
      else next[card.id] = quantity
      return next
    })
    setValidation(null)
  }

  const validate = async () => {
    setError('')
    try {
      const result = await gameService.validateDeck(cardIds, 'BASE')
      setValidation(result)
      if (!result.valid) setError(result.errors?.join(' ') || 'Il mazzo non rispetta i vincoli.')
      return result.valid
    } catch (requestError) {
      setError(requestError.message)
      return false
    }
  }

  const save = async () => {
    if (!name.trim()) {
      setError('Inserisci un nome per il mazzo.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const valid = await validate()
      if (!valid) return
      await gameService.saveDeck(name.trim(), cardIds, 'BASE', editingId)
      setSelected({})
      setName('')
      setEditingId(null)
      setValidation(null)
      await loadData()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  const edit = async (deck) => {
    setEditingId(deck.id)
    setName(deck.name)
    const counts = {}
    deck.cardIds.forEach((id) => { counts[id] = (counts[id] || 0) + 1 })
    setSelected(counts)
    setValidation(null)
  }

  const remove = async (id) => {
    if (!window.confirm('Vuoi eliminare questo mazzo?')) return
    try {
      await gameService.deleteDeck(id)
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
      await gameService.renameDeck(deck.id, newName.trim())
      await loadData()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const totalWeight = cards.reduce((sum, card) => sum + card.weight * (selected[card.id] || 0), 0)

  return (
    <>
      <title>Mazzi · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />
      <HeadingPage title='Crea il tuo mazzo' />
      <div className={styles.content}>
        <Section className={styles.editor}>
          <div className={styles.settings}>
            <label htmlFor='deck-name' className={`text-body-semi-bold ${styles.label}`}>Nome mazzo</label>
            <input id='deck-name' value={name} onChange={(event) => setName(event.target.value)} placeholder='Nonni in Azione' maxLength={rules?.maxDeckNameLength || 100} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder='Cerca carta...' aria-label='Cerca carta' />
          </div>
          {loading ? <p>Caricamento carte...</p> : (
            <ul className={styles.cards}>
              {filteredCards.map((card) => (
                <li key={card.id} className={styles.slot}>
                  <img src={card.image} alt={card.name} />
                  <strong>{card.name}</strong>
                  <span>{card.factionLabel} · {card.rarityLabel}</span>
                  <span>ATK {card.atk} · HP {card.hp} · Peso {card.weight}</span>
                  <span>{selected[card.id] || 0} / {card.quantity}</span>
                  <div className={styles.tabs}>
                    <Button title='−' size='small' variant='grey' disabled={!selected[card.id]} handleClick={() => changeQuantity(card, -1)} />
                    <Button title='+' size='small' disabled={(selected[card.id] || 0) >= card.quantity} handleClick={() => changeQuantity(card, 1)} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section title='Validazione' icon='checkbox-attiva' className={styles.validation}>
          <p>Carte: {cardIds.length} / {rules?.maxDeckSize ?? 20}</p>
          <p>Peso totale: {totalWeight}</p>
          {validation && <p>{validation.valid ? 'Mazzo valido' : validation.errors?.join(' ')}</p>}
          <Button title='Verifica vincoli' size='medium' className={styles.button} handleClick={validate} />
          <Button title={saving ? 'Salvataggio...' : editingId ? 'Aggiorna mazzo' : 'Salva mazzo'} size='medium' className={styles.button} disabled={saving} handleClick={save} />
          {editingId && <Button title='Annulla modifica' size='medium' variant='bordeaux' className={styles.button} handleClick={() => { setEditingId(null); setName(''); setSelected({}); setValidation(null) }} />}
        </Section>

        <Section title='I tuoi mazzi' icon='mazzi' className={styles.list}>
          <ul className={styles.decks}>
            {decks.map((deck) => (
              <li key={deck.id}>
                <strong>{deck.name}</strong>
                <span>{deck.cardIds.length} carte · {deck.mode}</span>
                <div className={styles.tabs}>
                  <Button title='Modifica' size='small' handleClick={() => edit(deck)} />
                  <Button title='Rinomina' size='small' variant='grey' handleClick={() => rename(deck)} />
                  <Button title='Elimina' size='small' variant='red' handleClick={() => remove(deck.id)} />
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>
      {error && <p role='alert'>{error}</p>}
    </>
  )
}
export default Decks
