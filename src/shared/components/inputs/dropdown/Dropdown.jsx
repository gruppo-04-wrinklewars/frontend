import Icon from '../../icon/Icon'
import styles from './Dropdown.module.css'


/**
 * Menu a tendina con etichetta (componente Figma "dropdown").
 * Usa una <select> nativa: in Figma il menu aperto non è disegnato.
 * @param {object} props
 * @param {string} props.label testo a sinistra, es. "Fazione :"
 * @param {string} props.name
 * @param {{ value: string, label: string }[]} props.options
 * @param {string} [props.defaultValue]
 * @param {string} [props.id]
 * @param {string} [props.className]
 */


function Dropdown({ label, name, options, defaultValue, id, className = '' }) {
  
  return (
    <label className={`${styles.dropdown} ${className}`}>
      <span className={`text-body-big ${styles.label}`}>{label}</span>
      <select
        className={`text-body-semi-bold ${styles.value}`}
        id={id}
        name={name}
        defaultValue={defaultValue}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Icon name='chevron-rossa' size='xs' />
    </label>
  )
}

export default Dropdown
