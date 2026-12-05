import UserInfo from '../../../../shared/components/userinfo/UserInfo'
import Icon from '../../../../shared/components/icon/Icon'
import DetailBadge from '../../../../shared/components/badges/detailbadge/DetailBadge'
import StatusBadge from '../../../../shared/components/badges/statusbadge/StatusBadge'
import styles from './TradeTile.module.css'


const titles = {
  waiting: 'IN ATTESA',
  accepted: 'ACCETTATO',
  denied: 'RIFIUTATO',
}


/**
 * Scambio attivo, inviato o ricevuto (componente Figma "trade-tile").
 * "Mostra" apre il dettaglio dello scambio.
 * @param {object} props
 * @param {{ player: object, date: string, status: string }} props.trade
 * @param {'sent'|'received'} props.direction
 * @param {Function} props.handleDetail
 */


function TradeTile({ trade, direction, handleDetail, handleAccept, handleDeny }) {

  return (
    <li className={styles['trade-tile']}>
      <UserInfo player={trade.player} date={trade.date}/>
      <DetailBadge
        ariaLabel={`Mostra lo scambio con ${trade.player.nickname}`}
        handleClick={handleDetail}
      />
      {direction === 'sent' ? (
        <StatusBadge status={trade.status} title={titles[trade.status]} />
      ) : (
        <span className={styles.actions}>
          <button
            type='button'
            onClick={handleAccept}
            aria-label={`Accetta lo scambio con ${trade.player.nickname}`}>
            <Icon name='corretto' size='lg' />
          </button>
          <button
            type='button'
            onClick={handleDeny}
            aria-label={`Rifiuta lo scambio con ${trade.player.nickname}`}>
            <Icon name='errato' size='lg' />
          </button>
        </span>
      )}
    </li>
  )
}

export default TradeTile
