import Icon from '../../../../shared/components/icon/Icon'
import styles from './PackTooltip.module.css'


/**
 * Contenuto del pacchetto, mostrato al passaggio del mouse (componente Figma "pack-tooltip").
 * @param {object} props
 * @param {string} props.id id dell'elemento, per aria-describedby
 * @param {{ icon: string, label: string }[]} props.content
 */


function PackTooltip({ id, content }) {

  return (
    <div id={id} className={styles['pack-tooltip']} role='tooltip'>
      <p className={`text-body-semi-bold ${styles.title}`}>Contenuto del pacchetto:</p>
      <ul className={styles.rows}>
        {content.map((row) => (
          <li key={row.label} className={styles.row}>
            <Icon name={row.icon} size='xs' />
            <span className='text-body'>{row.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PackTooltip
