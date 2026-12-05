import Icon from '../icon/Icon'
import styles from './Stat.module.css'


/**
 * Statistica con icona, etichetta e valore (componente Figma "stat").
 * @param {object} props
 * @param {string} props.icon
 * @param {string} props.label es. "ATK:"
 * @param {string|number} props.value
 */


function Stat({ icon, label, value }) {

  return (
    <div className={styles.stat}>
      <Icon name={icon} size='lg' />
      <span className='text-body-big'>{label}</span>
      <span className='text-stat'>{value}</span>
    </div>
  )
}

export default Stat
