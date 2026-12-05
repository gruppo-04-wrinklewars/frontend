import { getCardById } from '../../../../shared/data/cards'
import { offerSlots, requestSlots } from '../../data/duplicates'
import Modal from '../../../../shared/components/modal/Modal'
import Tile from '../../../../shared/components/tile/Tile'
import Icon from '../../../../shared/components/icon/Icon'
import Section from '../../../../shared/components/section/Section'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import CardSlot from '../../../../shared/components/cards/cardslot/CardSlot'
import Button from '../../../../shared/components/button/Button'
import styles from './NewTradeModal.module.css'


/**
 * Nuova proposta di scambio: avversario (con verifica del nickname),
 * carte da offrire e da chiedere.
 * Verifica, ricerca, quantità e invio verranno collegati in seguito.
 * @param {object} props
 * @param {string} props.opponent nickname dell'avversario
 * @param {Function} props.onClose
 */


function NewTradeModal({ opponent, onClose }) {

  const renderSlots = (slots) => (
    <ul className={styles.cards}>
      {slots.map((slot) => (
        <li key={slot.id}>
          <CardSlot
            card={getCardById(slot.id)}
            value={slot.count}
            selected={slot.count > 0}
            className={styles.slot}
          />
        </li>
      ))}
    </ul>
  )

  return (
    <Modal title='Nuovo scambio' onClose={onClose} className={styles.modal}>
      <form className={styles.content} onSubmit={(e) => { e.preventDefault(); onClose() }}>

        <div className={styles.user}>
          <label htmlFor='trade-opponent' className={`text-h4 ${styles.label}`}>Avversario:</label>
          <TextInput id='trade-opponent' name='opponent' defaultValue={opponent} className={styles.input} />
          <Tile tone='success' className={styles.found}>
            <Icon name='corretto' size='sm' />
            <span className='text-body-semi-bold' role='status'>Giocatore trovato</span>
          </Tile>
        </div>

        <div className={styles.trade}>
          <Section title='Offri' icon='collezione' className={styles.side}>
            <Searchbar placeholder='Cerca tra le tue carte...' />
            {renderSlots(offerSlots)}
          </Section>
          <Icon name='scambi' size='xxl' />
          <Section title='Chiedi' icon='collezione' className={styles.side}>
            <Searchbar placeholder={`Cerca tra le carte di ${opponent}...`} />
            {renderSlots(requestSlots)}
          </Section>
        </div>

        <div className={styles.actions}>
          <Button title='Annulla' variant='bordeaux' size='medium' className={styles.button} handleClick={onClose} />
          <Button title='Invia proposta' size='medium' type='submit' className={styles.button} />
        </div>

      </form>
    </Modal>
  )
}

export default NewTradeModal
