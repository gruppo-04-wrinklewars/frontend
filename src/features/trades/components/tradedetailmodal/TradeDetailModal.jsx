import { getCardById } from '../../../../shared/data/cards'
import Modal from '../../../../shared/components/modal/Modal'
import Avatar from '../../../../shared/components/avatar/Avatar'
import Icon from '../../../../shared/components/icon/Icon'
import Section from '../../../../shared/components/section/Section'
import Card from '../../../../shared/components/cards/card/Card'
import StatusBadge from '../../../../shared/components/badges/statusbadge/StatusBadge'
import Button from '../../../../shared/components/button/Button'
import styles from './TradeDetailModal.module.css'


const titles = 
{
  waiting: 'IN ATTESA',
  accepted: 'ACCETTATO',
  denied: 'RIFIUTATO',
}


/**
 * Dettaglio di uno scambio: giocatore, stato, scadenza, carte offerte e richieste.
 * Accetta verrà collegato alle API (lo scambio è atomico, regolamento paragrafo 8).
 * @param {object} props
 * @param {{ player: object, status: string, time?: string, offered: number[], requested: number[] }} props.trade
 * @param {'sent'|'received'} props.direction
 * @param {Function} props.onClose
 */


function TradeDetailModal({ trade, direction, onClose }) {

  const renderCards = (ids) => (
    <ul className={styles.cards}>
      {ids.map((id) => (
        <li key={id}>
          <Card card={getCardById(id)} copies={1} className={styles.card} />
        </li>
      ))}
    </ul>
  )

  return (
    <Modal title='Dettaglio scambio' onClose={onClose} className={styles.modal}>
      <div className={styles.content}>

        <div className={styles.info}>
          <div className={styles.user}>
            <Avatar src={trade.player.avatar} size={60} />
            <p className={styles.data}>
              <span className={`text-h6 ${styles.label}`}>
                {direction === 'received' ? 'Scambio ricevuto da' : 'Scambio inviato a'}
              </span>
              <span className='text-h3'>{trade.player.nickname}</span>
            </p>
          </div>
          <span className={styles.separation} />
          <div className={styles.data}>
            <span className={`text-h6 ${styles.label}`}>Stato</span>
            <StatusBadge status={trade.status} title={titles[trade.status]} />
          </div>
          {trade.time &&
            <>
              <span className={styles.separation} />
              <div className={styles.data}>
                <span className={`text-h6 ${styles.label}`}>Tempo rimasto</span>
                <span className={styles.time}>
                  <Icon name='orologio' size='sm' />
                  <span className='text-stat'>{trade.time}</span>
                </span>
              </div>
            </>}
        </div>

        <div className={styles.trade}>
          <Section title='Carte offerte' icon='collezione' className={styles.side}>
            {renderCards(trade.offered)}
          </Section>
          <Icon name='scambi' size='xxl' />
          <Section title='Carte richieste' icon='collezione' className={styles.side}>
            {renderCards(trade.requested)}
          </Section>
        </div>

        <div className={styles.actions}>
          <Button title='Annulla' variant='bordeaux' className={styles.button} handleClick={onClose} />
          {direction === 'received' &&
            <Button title='Accetta' className={styles.button} handleClick={onClose} />}
        </div>

      </div>
    </Modal>
  )
}

export default TradeDetailModal
