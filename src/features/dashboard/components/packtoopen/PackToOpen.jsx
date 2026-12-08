import Counter from '../../../../shared/components/counter/Counter'
import Button from '../../../../shared/components/button/Button'
import styles from './PackToOpen.module.css'


/**
 * Pacchetto da aprire con quantità e bottone Apri (frame Figma "pacchetto").
 * @param {object} props
 * @param {{ name: string, image: string }} props.pack
 * @param {number} props.count pacchetti posseduti
 * @param {Function} props.handleOpen
 */


function PackToOpen({ pack, count, handleOpen, disabled = false }) {

  return (
    <li className={styles.pack}>
      <button className={styles.art} onClick={handleOpen} disabled={disabled} aria-label={`Apri un pacchetto ${pack.name}`}>
        <img className={styles.image} src={pack.image} alt='' />
        <Counter count={count} available={count > 0} className={styles.counter} />
      </button>
      <Button disabled={disabled} title='Apri' size='small' className={styles.button} handleClick={handleOpen} />
    </li>
  )
}

export default PackToOpen
