import { getAsset } from '../../utils/getAsset'
import styles from './HeadingPage.module.css'


/**
 * Titolo della pagina con sottolineatura e banner (componente Figma "heading-page").
 * È l'unico h1 della pagina.
 * @param {object} props
 * @param {string} props.title
 * @param {boolean} [props.banner=true] mostra l'immagine a destra
 */


function HeadingPage({ title, banner = true }) {

  return (
    <header className={`${styles['heading-page']} ${banner ? styles['with-banner'] : ''}`}>

      <div className={styles.title}>
        <h1 className={`text-display ${styles.text}`}>
          {title}
        </h1>
        <img
          className={styles.underline}
          src={getAsset('decorations/underline.svg')}
          alt=''
        />
      </div>

      {banner &&
        <img
          className={styles.photo}
          src={getAsset('banners/heading.png')}
          alt=''
        />}

    </header>
  )
}

export default HeadingPage
