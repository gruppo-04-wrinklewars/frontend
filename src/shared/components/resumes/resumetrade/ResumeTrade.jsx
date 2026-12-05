import Icon from '../../icon/Icon'
import UserInfo from '../../userinfo/UserInfo'
import StatusBadge from '../../badges/statusbadge/StatusBadge'
import styles from './ResumeTrade.module.css'


const titles = 
{
  accepted: 'CONCLUSO',
  denied: 'RIFIUTATO',
  expired: 'SCADUTO',
}


/**
 * Riepilogo di uno scambio chiuso (componente Figma "resume-trade").
 * @param {object} props
 * @param {{ player: object, date: string, status: 'accepted'|'denied'|'expired' }} props.trade
 */


function ResumeTrade({ trade }) {

  return (
    <li className={`${styles['resume-trade']} ${styles[trade.status]}`}>
      <UserInfo player={trade.player} date={trade.date} />
      <div className={styles.result}>
        <StatusBadge status={trade.status} title={titles[trade.status]} />
        <Icon name='naviga' size='sm' />
      </div>
    </li>
  )
}

export default ResumeTrade
