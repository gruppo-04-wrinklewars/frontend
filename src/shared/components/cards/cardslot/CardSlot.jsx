import Icon from '../../icon/Icon'
import Stepper from '../../stepper/Stepper'
import styles from './CardSlot.module.css'


/**
 * Carta selezionabile con selettore di quantità (componente Figma "card-slot"),
 * usata nella composizione dei mazzi e nelle proposte di scambio.
 * @param {object} props
 * @param {object} props.card carta del catalogo
 * @param {string|number} props.value valore dello stepper, es. "2/2" oppure 1
 * @param {boolean} [props.selected=false]
 * @param {Function} [props.handleMinus]
 * @param {Function} [props.handlePlus]
 * @param {string} [props.className] larghezza della carta
 */


function CardSlot({ card, value, selected = false, handleMinus, handlePlus, className = '' }) {

  return (
    <article className={`${styles['card-slot']} ${selected ? styles.selected : ''} ${className}`}>

      <div className={styles.art}>
        <img className={styles.image} src={card.image} alt={`${card.name} «${card.nickname}»`} />
        {selected && <Icon name='corretto' size='md' alt='Selezionata' className={styles.check} />}
      </div>

      <Stepper
        value={value}
        label={card.name}
        handleMinus={handleMinus}
        handlePlus={handlePlus}
      />

    </article>
  )
}

export default CardSlot
