import styles from './Stepper.module.css'


/** Original UI component connected to live data and actions. */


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
