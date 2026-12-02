import UserInfo from '../../../../shared/components/userinfo/UserInfo'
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
function TradeTile({ trade, direction, handleDetail }) {

  return (
    <li className={styles['trade-tile']}>
      <UserInfo player={trade.player} date={trade.date} />
      <DetailBadge
        ariaLabel={`Mostra lo scambio con ${trade.player.nickname}`}
        handleClick={handleDetail}
      />
      {direction === 'sent'
        ? <StatusBadge status={trade.status} title={titles[trade.status]} />
        : <span />}
    </li>
  )
}

export default TradeTile
