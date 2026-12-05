import Icon from '../icon/Icon'
import styles from './HeadingSection.module.css'


/**
 * Titolo di una sezione con icona (componente Figma "heading-section").
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.icon nome dell'icona
 * @param {string} [props.id] id del titolo, per aria-labelledby
 */


function HeadingSection({ title, icon, id }) {

  return (
    <div className={styles['heading-section']}>
      <Icon name={icon} size='xxl' />
      <h2 id={id} className={`text-title ${styles.text}`}>
        {title}
      </h2>
    </div>
  )
}

export default HeadingSection
