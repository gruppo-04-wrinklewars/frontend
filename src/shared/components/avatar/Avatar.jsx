import { getAsset } from '../../utils/getAsset' 
import styles from './Avatar.module.css'


/**
 * Avatar rotondo con cornice dorata (icona Figma "cornice" + stile avatar/*).
 * @param {object} props
 * @param {string} [props.src] foto dell'utente; senza foto resta la sola cornice
 * @param {string} [props.alt='']
 * @param {number} [props.size=48] lato in px (48, 60, 130 nel mockup)
 */


function Avatar({ src, alt = '', size = 48 }) {

  return (
    <span className={styles.avatar} style={{ width: size, height: size }}>
      {src && <img className={styles.photo} src={src} alt={alt} onError={(event) => {
        const fallback = getAsset('avatars/fausto.png')
        const image = event.currentTarget
        if (image.getAttribute('src') !== fallback) image.src = fallback
      }} />}
      <img className={styles.frame} src={getAsset('icons/cornice.svg')} alt='' />
    </span>
  )
}

export default Avatar
