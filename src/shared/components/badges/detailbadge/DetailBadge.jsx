import Icon from '../../icon/Icon'
import styles from './DetailBadge.module.css'


/**
 * Badge "Mostra" che apre un dettaglio (componente Figma "detail-badge").
 * @param {object} props
 * @param {string} [props.title='Mostra']
 * @param {string} [props.ariaLabel] descrizione completa per i lettori di schermo
 * @param {Function} [props.handleClick]
 */


function DetailBadge({ title = 'Mostra', ariaLabel, handleClick }) {

  return (
    <button className={styles['detail-badge']} onClick={handleClick} aria-label={ariaLabel}>
      <Icon name='mostra' size='xs' />
      <span className='text-label'>{title}</span>
    </button>
  )
}

export default DetailBadge
