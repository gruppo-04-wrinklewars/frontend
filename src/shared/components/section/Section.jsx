import { getAsset } from '../../utils/getAsset'
import { useId } from 'react'
import HeadingSection from '../headingsection/HeadingSection'
import styles from './Section.module.css'


const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right']


/**
 * Blocco di contenuto con cornice e decorazioni d'angolo (componente Figma "section").
 * Se riceve un titolo mostra l'intestazione (variante title=true).
 * @param {object} props
 * @param {string} [props.title]
 * @param {string} [props.icon] icona dell'intestazione
 * @param {string} [props.className] layout del contenuto (gap, griglie, dimensioni)
 * @param {React.ReactNode} props.children contenuto (slot "content" di Figma)
 */


function Section({ title, icon, className = '', children }) {

  const titleId = useId()

  return (
    <section
      className={`${styles.section} ${className}`}
      aria-labelledby={title ? titleId : undefined}>

      {title && <HeadingSection id={titleId} title={title} icon={icon} />}

      {children}

      {corners.map((corner) => (
        <img
          key={corner}
          className={`${styles.decoration} ${styles[corner]}`}
          src={getAsset('decorations/decoration.svg')}
          alt=''
        />
      ))}

    </section>
  )
}

export default Section
