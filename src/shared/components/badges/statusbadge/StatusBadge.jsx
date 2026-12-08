import Icon from '../../icon/Icon'
import styles from './StatusBadge.module.css'


const icons = 
{
  accepted: 'corretto',
  waiting: 'sospeso',
  denied: 'errato',
  expired: 'orologio',
  cancelled: 'errato',
}


/**
 * Stato di una sfida o di uno scambio (componente Figma "status-badge").
 * Il testo cambia con il contesto (ACCETTATA, ACCETTATO, CONCLUSO...).
 * @param {object} props
 * @param {'accepted'|'waiting'|'denied'|'expired'} props.status
 * @param {string} props.title
 */


function StatusBadge({ status, title }) {

  return (
    <span className={`${styles['status-badge']} ${styles[status==='cancelled'?'denied':status]}`}>
      <Icon name={icons[status]} size='xxs' />
      <span className='text-label'>{title}</span>
    </span>
  )
}

export default StatusBadge
