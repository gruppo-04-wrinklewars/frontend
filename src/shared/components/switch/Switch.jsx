import styles from './Switch.module.css'


/**
 * Interruttore on/off (componente Figma "switch").
 * @param {object} props
 * @param {boolean} props.checked
 * @param {string} props.label testo per i lettori di schermo
 * @param {Function} [props.handleChange]
 */


function Switch({ checked, label, handleChange }) {

  return (
    <button
      className={`${styles.switch} ${checked ? styles.on : ''}`}
      role='switch'
      aria-checked={checked}
      aria-label={label}
      onClick={handleChange}>
      <span className={styles.knob} />
    </button>
  )
}

export default Switch
