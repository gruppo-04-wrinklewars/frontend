import styles from './Counter.module.css'


/**
 * Contatore "x N" (componente Figma "counter").
 * @param {object} props
 * @param {number} props.count
 * @param {boolean} [props.available=true] false = velato (es. nessun pacchetto)
 * @param {string} [props.className]
 */


function Counter({ count, available = true, className = '' }) {

  return (
    <span className={`${styles.counter} ${available ? '' : styles.unavailable} ${className}`}>
      <span className='text-button-small'>x </span>
      <span className='text-button'>{count}</span>
    </span>
  )
}

export default Counter
