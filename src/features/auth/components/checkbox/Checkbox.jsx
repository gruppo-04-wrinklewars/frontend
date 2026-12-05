import { useState } from 'react'
import Icon from '../../../../shared/components/icon/Icon'
import styles from './Checkbox.module.css'


/**
 * Casella di spunta con le icone del set Figma (checkbox-disattivata / checkbox-attiva).
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.name
 */


function Checkbox({ title, name }) {

  const [checked, setChecked] = useState(false)

  return (
    <label className={styles.checkbox}>
      <input
        className='visually-hidden'
        type='checkbox'
        name={name}
        checked={checked}
        onChange={() => setChecked(prev => !prev)}
      />
      <Icon name={checked ? 'checkbox-attiva' : 'checkbox-disattivata'} size='sm' />
      <span className={`text-body-big ${styles.text}`}>{title}</span>
    </label>
  )
}

export default Checkbox
