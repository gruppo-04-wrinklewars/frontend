import Icon from '../icon/Icon'
import styles from './Button.module.css'


/**
 * Bottone del design system (componente Figma "button").
 * @param {object} props
 * @param {string} props.title testo del bottone
 * @param {'gold'|'green'|'red'|'bordeaux'|'grey'} [props.variant='gold']
 * @param {'large'|'medium'|'small'} [props.size='large']
 * @param {string} [props.icon] nome dell'icona a sinistra del testo
 * @param {'button'|'submit'} [props.type='button']
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.className] classe aggiuntiva (es. larghezza piena)
 * @param {Function} [props.handleClick]
 */


function Button({ title, variant = 'gold', size = 'large', icon, type = 'button', disabled = false, className = '', handleClick }) {

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`
        ${styles.button}
        ${styles[variant]}
        ${styles[size]}
        ${icon ? styles['with-icon'] : ''}
        ${className}`}>
      {icon && <Icon name={icon} size={size === 'small' ? 'xs' : 'md'} />}
      <span className={size === 'small' ? 'text-button' : 'text-h3'}>
        {title}
      </span>
    </button>
  )
}

export default Button
