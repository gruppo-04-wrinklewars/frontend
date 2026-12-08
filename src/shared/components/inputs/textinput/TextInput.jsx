import styles from './TextInput.module.css'


/**
 * Campo di testo (componente Figma "text-input").
 * Con type='textarea' diventa un'area di testo (variante type=textarea).
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.name
 * @param {string} [props.type='text'] tipo HTML ('text', 'email', 'textarea', ...)
 * @param {string} [props.placeholder]
 * @param {string} [props.defaultValue] valore iniziale (variante state=filled)
 * @param {string} [props.ariaLabel] da usare quando non c'è una <label> visibile
 * @param {string} [props.className]
 */


function TextInput({ id, name, type = 'text', placeholder, defaultValue, value, onChange, readOnly, ariaLabel, className = '' }) {

  if (type === 'textarea') {
    return (
      <textarea
        className={`text-body-big ${styles['text-input']} ${styles.textarea} ${className}`}
        id={id}
        name={name}
        placeholder={placeholder}
        defaultValue={defaultValue}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        aria-label={ariaLabel}
      />
    )
  }

  return (
    <input
      className={`text-body-big ${styles['text-input']} ${className}`}
      type={type}
      id={id}
      name={name}
      placeholder={placeholder}
      defaultValue={defaultValue}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
      aria-label={ariaLabel}
    />
  )
}

export default TextInput
