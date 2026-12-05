import Icon from '../../../../shared/components/icon/Icon'
import ProgressBar from '../../../../shared/components/progressbar/ProgressBar'
import styles from './ValidationItem.module.css'


/**
 * Vincolo del mazzo con valore e barra (componente Figma "validation-item").
 * @param {object} props
 * @param {string} props.icon
 * @param {string} props.label es. "Numero carte"
 * @param {string} props.value es. "14 / 20"
 * @param {number} props.progress percentuale della barra
 * @param {'success'|'danger'} props.state
 */


function ValidationItem({ icon, label, value, progress, state }) {

  return (
    <div className={styles['validation-item']}>
      <div className={styles.validation}>
        <Icon name={icon} size='lg' />
        <p className={styles.data}>
          <span className={`text-body-small ${styles.label}`}>{label}</span>
          <span className='text-stat'>{value}</span>
        </p>
        <Icon
          name={state === 'success' ? 'corretto' : 'errato'}
          size='sm'
          alt={state === 'success' ? 'Rispettato' : 'Non rispettato'}
        />
      </div>
      <ProgressBar value={progress} state={state} label={label} />
    </div>
  )
}

export default ValidationItem
