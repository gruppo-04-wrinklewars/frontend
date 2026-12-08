import styles from './LandingHeading.module.css'


/**
 * Intestazione di una sezione della landing.
 * @param {object} props
 * @param {string} props.id id del titolo, per aria-labelledby
 * @param {string} props.kicker riga sopra il titolo
 * @param {string} props.title
 * @param {string} props.accent seconda riga del titolo, colorata
 * @param {string} props.aside testo a destra
 */


function LandingHeading({ id, kicker, title, accent, aside }) {

  return (
    <header className={styles.heading}>
      <div>
        <p className={`text-body-bold-uppercase ${styles.kicker}`}>{kicker}</p>
        <h2 id={id} className={`text-display ${styles.title}`}>
          {title} <span className={styles.accent}>{accent}</span>
        </h2>
      </div>
      <p className={`text-body-big ${styles.aside}`}>{aside}</p>
    </header>
  )
}

export default LandingHeading
