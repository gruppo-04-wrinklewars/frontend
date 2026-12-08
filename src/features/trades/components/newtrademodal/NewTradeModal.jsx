import { useState } from 'react'
import Modal from '../../../../shared/components/modal/Modal'
import Tile from '../../../../shared/components/tile/Tile'
import Icon from '../../../../shared/components/icon/Icon'
import Section from '../../../../shared/components/section/Section'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import CardSlot from '../../../../shared/components/cards/cardslot/CardSlot'
import Button from '../../../../shared/components/button/Button'
import styles from './NewTradeModal.module.css'


/** Original UI component connected to live data and actions. */


function NewTradeModal({ opponent, offerSlots, requestSlots, onClose, onSend, busy, error }) {
  const [offered,setOffered]=useState(null)
  const [requested,setRequested]=useState(null)
  const [offerSearch,setOfferSearch]=useState('')
  const [requestSearch,setRequestSearch]=useState('')

  const renderSlots = (slots, selection, select, search) => (
    <ul className={styles.cards}>
      {slots.filter(slot => (slot.card.name+' '+slot.card.nickname).toLowerCase().includes(search.toLowerCase())).map((slot) => (
        <li key={slot.id}>
          <CardSlot
            card={slot.card}
            value={selection===slot.id?1:0}
            selected={selection===slot.id}
            handlePlus={()=>select(slot.id)}
            handleMinus={()=>{if(selection===slot.id)select(null)}}
            className={styles.slot}
          />
        </li>
      ))}
    </ul>
  )

  return (
    <Modal title='Nuovo scambio' onClose={onClose} className={styles.modal}>
      <form className={styles.content} onSubmit={e=>{e.preventDefault();if(!busy&&offered!==null&&requested!==null)onSend(offered,requested)}}>

        <div className={styles.user}>
          <label htmlFor='trade-opponent' className={`text-h4 ${styles.label}`}>Avversario:</label>
          <TextInput id='trade-opponent' name='opponent' value={opponent.nickname} readOnly className={styles.input} />
          <Tile tone='success' className={styles.found}>
            <Icon name='corretto' size='sm' />
            <span className='text-body-semi-bold' role='status'>Giocatore trovato</span>
          </Tile>
        </div>

        <div className={styles.trade}>
          <Section title='Offri' icon='collezione' className={styles.side}>
            <Searchbar placeholder='Cerca tra le tue carte...' value={offerSearch} onChange={e=>setOfferSearch(e.target.value)} />
            {renderSlots(offerSlots,offered,setOffered,offerSearch)}
          </Section>
          <Icon name='scambi' size='xxl' />
          <Section title='Chiedi' icon='collezione' className={styles.side}>
            <Searchbar placeholder={`Cerca tra le carte di ${opponent.nickname}...`} value={requestSearch} onChange={e=>setRequestSearch(e.target.value)} />
            {renderSlots(requestSlots,requested,setRequested,requestSearch)}
          </Section>
        </div>

        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <p className='text-body-big'>Seleziona una carta da offrire e una da ricevere.</p>
        <div className={styles.actions}>
          <Button title='Annulla' variant='bordeaux' size='medium' className={styles.button} handleClick={onClose} />
          <Button disabled={busy||offered===null||requested===null} title='Invia proposta' size='medium' type='submit' className={styles.button} />
        </div>

      </form>
    </Modal>
  )
}

export default NewTradeModal
