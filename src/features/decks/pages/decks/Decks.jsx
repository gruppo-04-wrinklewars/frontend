import { useState } from 'react'
import { getCardById } from '../../../../shared/data/cards'
import { decks } from '../../../../shared/data/decks'
import { slots, validation } from '../../data/editor'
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


/**
 * Mazzi: editor del mazzo, pannello dei vincoli e elenco dei mazzi salvati.
 * Composizione, ricerca, validazione e salvataggio verranno collegati in seguito
 * (vincoli nel regolamento, paragrafo 2).
 */


function Decks() {

  const [openMenu, setOpenMenu] = useState(null)

  const toggleMenu = (id) => {
    setOpenMenu((current) => current === id ? null : id)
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
            <TextInput id='deck-name' name='deckName' placeholder='Nonni in Azione' className={styles.name} />
            <Searchbar placeholder='Cerca carta ...' className={styles.search} />
          </div>
          <ul className={styles.cards}>
            {slots.map((slot) => (
              <li key={slot.id}>
                <CardSlot
                  card={getCardById(slot.id)}
                  value={`${slot.count}/${slot.max}`}
                  selected={slot.count > 0}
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
          <Button title='Salva mazzo' size='medium' className={styles.button} />
        </Section>

        <Section title='I tuoi mazzi' icon='mazzi' className={styles.list}>
          <Button title='+ Nuovo mazzo' size='medium' className={styles.button} />
          <ul className={styles.decks}>
            {decks.map((deck, index) => (
              <DeckListItem
                key={deck.id}
                deck={deck}
                active={index === 0}
                isMenuOpen={openMenu === deck.id}
                handleMenu={() => toggleMenu(deck.id)}
              />
            ))}
          </ul>
        </Section>

      </div>
    </>
  )
}

export default Decks
