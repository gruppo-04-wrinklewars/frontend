import { Link } from 'react-router-dom'
import Icon from '../../icon/Icon'
import UserInfo from '../../userinfo/UserInfo'
import StatusBadge from '../../badges/statusbadge/StatusBadge'
import styles from './ResumeTrade.module.css'


const titles = 
{
  accepted: 'CONCLUSO',
  denied: 'RIFIUTATO',
  expired: 'SCADUTO',
  cancelled: 'ANNULLATO',
}


/**
 * Riepilogo di uno scambio chiuso (componente Figma "resume-trade").
 * @param {object} props
 * @param {{ player: object, date: string, status: 'accepted'|'denied'|'expired' }} props.trade
 */


function ResumeTrade({ trade, handleDetail }) {

  return (
    <li className={`${styles['resume-trade']} ${styles[trade.status==='cancelled'?'denied':trade.status]}`}>
      <UserInfo player={trade.player} date={trade.date} />
      <div className={styles.result}>
        <StatusBadge status={trade.status} title={titles[trade.status]} />
        {handleDetail ? <button type='button' onClick={handleDetail} aria-label='Visualizza scambio'><Icon name='naviga' size='sm' /></button> : <Link to={'/scambi?scambio='+trade.id} aria-label='Visualizza scambio'><Icon name='naviga' size='sm' /></Link>}
      </div>
    </li>
  )
}

export default ResumeTrade
