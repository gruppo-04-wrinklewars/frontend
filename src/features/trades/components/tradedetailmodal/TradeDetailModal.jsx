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
  expired: 'SCADUTO',
  cancelled: 'ANNULLATO',
}


/** Original UI component connected to live data and actions. */


function TradeDetailModal({ trade, direction, onClose, onAction, busy, error }) {

  const renderCards = (cards) => (
    <ul className={styles.cards}>
      {cards.map((card) => (
        <li key={card.id}>
          <Card card={card} copies={1} className={styles.card} />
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
          <Section title='Carte che offri' icon='collezione' className={styles.side}>
            {renderCards(trade.offered)}
          </Section>
          <Icon name='scambi' size='xxl' />
          <Section title='Carte che ricevi' icon='collezione' className={styles.side}>
            {renderCards(trade.requested)}
          </Section>
        </div>

        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <div className={styles.actions}>
          <Button title='Chiudi' variant='bordeaux' className={styles.button} handleClick={onClose} />
          {trade.status==='waiting' && direction==='sent' && <Button title='Annulla proposta' variant='red' disabled={busy} className={styles.button} handleClick={()=>onAction('cancel')} />}
          {trade.status==='waiting' && direction==='received' && <><Button title='Rifiuta' variant='red' disabled={busy} className={styles.button} handleClick={()=>onAction('reject')} /><Button title='Accetta' disabled={busy} className={styles.button} handleClick={()=>onAction('accept')} /></>}
        </div>

      </div>
    </Modal>
  )
}

export default TradeDetailModal
