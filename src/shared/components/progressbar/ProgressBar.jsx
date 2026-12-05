import styles from './ProgressBar.module.css'


/**
 * Barra di avanzamento (componente Figma "progress-bar").
 * @param {object} props
 * @param {number} props.value percentuale da 0 a 100
 * @param {'success'|'warning'|'danger'} [props.state='success']
 * @param {string} props.label descrizione per i lettori di schermo
 * @param {string} [props.className]
 */


function ProgressBar({ value, state = 'success', label, className = '' }) {

  return (
    <div
      className={`${styles['progress-bar']} ${className}`}
      role='progressbar'
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}>
      <span className={`${styles.line} ${styles[state]}`} style={{ width: `${value}%` }} />
    </div>
  )
}

export default ProgressBar
