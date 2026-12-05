import { useState } from 'react'
import Icon from '../../../../shared/components/icon/Icon'
import styles from './LoginInput.module.css'


const icons = 
{
  nickname: 'nickname',
  mail: 'mail',
  password: 'password',
}

const inputTypes = 
{
  nickname: 'text',
  mail: 'email',
  password: 'password',
}


/**
 * Campo dei moduli di accesso con icona (componente Figma "login-input").
 * Il tipo password ha l'occhio per mostrare o nascondere il testo.
 * @param {object} props
 * @param {'nickname'|'mail'|'password'} props.type
 * @param {string} props.id
 * @param {string} props.name
 * @param {string} props.placeholder fa anche da etichetta per i lettori di schermo
 * @param {string} [props.autoComplete]
 * @param {boolean} [props.error=false] variante state=error
 * @param {string} [props.className]
 */


function LoginInput({ type, id, name, placeholder, autoComplete, error = false, className = '' }) {

  const [showPassword, setShowPassword] = useState(false)

  const inputType = type === 'password' && showPassword ? 'text' : inputTypes[type]

  return (
    <div className={`${styles['login-input']} ${error ? styles.error : ''} ${className}`}>
      <label htmlFor={id} className='visually-hidden'>{placeholder}</label>
      <Icon name={icons[type]} size='md' />
      <input
        className={`text-body-big ${styles.input}`}
        type={inputType}
        id={id}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error}
      />
      {type === 'password' &&
        <button
          type='button'
          onClick={() => setShowPassword(prev => !prev)}
          aria-label={showPassword ? 'Nascondi password' : 'Mostra password'}
          aria-pressed={showPassword}>
          <Icon name='mostra' size='md' />
        </button>}
    </div>
  )
}

export default LoginInput
