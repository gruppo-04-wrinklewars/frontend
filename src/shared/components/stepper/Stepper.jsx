import styles from './Stepper.module.css'


/**
 * Selettore di quantità − valore + (componente Figma "stepper").
 * La logica delle quantità verrà collegata con la composizione dei mazzi e degli scambi.
 * @param {object} props
 * @param {string|number} props.value es. "2/2" oppure 1
 * @param {string} [props.label] nome dell'elemento, per i lettori di schermo
 * @param {Function} [props.handleMinus]
 * @param {Function} [props.handlePlus]
 */


function Stepper({ value, label = '', handleMinus, handlePlus }) {

  return (
    <div className={styles.stepper}>
      <button
        type='button'
        className={`text-body-bold-uppercase ${styles.minus}`}
        onClick={handleMinus}
        aria-label={`Togli ${label}`}>
        −
      </button>
      <span className='text-stat' aria-live='polite'>{value}</span>
      <button
        type='button'
        className={`text-body-bold-uppercase ${styles.plus}`}
        onClick={handlePlus}
        aria-label={`Aggiungi ${label}`}>
        +
      </button>
    </div>
  )
}

export default Stepper
