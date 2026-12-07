import { getAsset } from '../../utils/getAsset' 
import styles from './Icon.module.css'


/**
 * Icona del set Figma "icon": immagini PNG in src/assets/icons/<name>.png.
 * @param {object} props
 * @param {string} props.name nome della variante Figma (es. 'dashboard', 'corretto')
 * @param {'xxs'|'xs'|'sm'|'md'|'lg'|'xl'|'xxl'|'huge'} [props.size='xxl'] token icon-*
 * @param {string} [props.alt=''] testo alternativo; vuoto se l'icona è decorativa
 * @param {string} [props.className] classe aggiuntiva (es. dimensioni fuori scala)
 */


function Icon({ name, size = 'xxl', alt = '', className = '' }) {

  return (
    <img
      className={`${styles.icon} ${styles[size]} ${className}`}
      src={getAsset(`icons/${name}.svg`)}
      alt={alt}
    />
  )
}

export default Icon
