import { useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import Modal from '../../../../shared/components/modal/Modal'
import Tile from '../../../../shared/components/tile/Tile'
import Icon from '../../../../shared/components/icon/Icon'
import Section from '../../../../shared/components/section/Section'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import CardSlot from '../../../../shared/components/cards/cardslot/CardSlot'
import Button from '../../../../shared/components/button/Button'
import styles from './NewTradeModal.module.css'


function NewTradeModal({ opponent, offerSlots, requestSlots, busy, error, onSend, onClose }) {
  const [offer, setOffer] = useState(null)
  const [request, setRequest] = useState(null)
  const [offerSearch, setOfferSearch] = useState('')
  const [requestSearch, setRequestSearch] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (offer && request && !busy) onSend(offer, request)
  }


  const renderSlots = (slots, query, selectedId, select) => (
    <ul className={styles.cards}>
      {slots.filter((slot) => slot.card.name.toLowerCase().includes(query.trim().toLowerCase())).map((slot) => (
        <li key={slot.id}>
          <CardSlot
            card={slot.card}
            value={(selectedId === slot.id ? 1 : 0) + '/' + slot.count}
            selected={selectedId === slot.id}
            handlePlus={() => select(slot.id)}
            handleMinus={() => { if (selectedId === slot.id) select(null) }}
            className={styles.slot}
          />
        </li>
      ))}
    </ul>
  )

  return (
    <Modal title='Nuovo scambio' onClose={onClose} className={styles.modal}>
      <form className={styles.content} onSubmit={submit}>

        <div className={styles.user}>
          <label htmlFor='trade-opponent' className={`text-h4 ${styles.label}`}>Avversario:</label>
          <TextInput id='trade-opponent' name='opponent' defaultValue={opponent} readOnly className={styles.input} />
          <Tile tone='success' className={styles.found}>
            <Icon name='corretto' size='sm' />
            <span className='text-body-semi-bold' role='status'>Giocatore trovato</span>
          </Tile>
        </div>

        <div className={styles.trade}>
          <Section title='Offri' icon='collezione' className={styles.side}>
            <Searchbar placeholder='Cerca tra le tue carte...' value={offerSearch} onChange={(event) => setOfferSearch(event.target.value)} />
            {renderSlots(offerSlots, offerSearch, offer, setOffer)}
          </Section>
          <Icon name='scambi' size='xxl' />
          <Section title='Chiedi' icon='collezione' className={styles.side}>
            <Searchbar placeholder={`Cerca tra le carte di ${opponent}...`} value={requestSearch} onChange={(event) => setRequestSearch(event.target.value)} />
            {renderSlots(requestSlots, requestSearch, request, setRequest)}
          </Section>
        </div>

        {error && <FeedbackNotice message={error} />}
        <div className={styles.actions}>
          <Button title='Annulla' variant='bordeaux' size='medium' className={styles.button} handleClick={onClose} />
          <Button title='Invia proposta' size='medium' type='submit' disabled={busy || !offer || !request} className={styles.button} />
        </div>

      </form>
    </Modal>
  )
}

export default NewTradeModal
