import Icon from '../../../../shared/components/icon/Icon'
import styles from './ValidationCounter.module.css'


/**
 * Conteggio di carte per fazione o rarità (componente Figma "validation-counter").
 * @param {object} props
 * @param {string} props.icon
 * @param {string} props.label nome della fazione o rarità, per i lettori di schermo
 * @param {number} props.count
 */


function ValidationCounter({ icon, label, count }) {

  return (
    <li className={styles['validation-counter']}>
      <Icon name={icon} size='xl' alt={label} />
      <span className='text-stat'>{count}</span>
    </li>
  )
}

export default ValidationCounter
