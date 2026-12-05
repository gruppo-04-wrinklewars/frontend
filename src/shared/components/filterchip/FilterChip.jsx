import Icon from '../icon/Icon'
import styles from './FilterChip.module.css'


/**
 * Chip attivabile con icona (componente Figma "filter-chip").
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.icon='cuore']
 * @param {boolean} [props.active=false]
 * @param {Function} [props.handleClick]
 */


function FilterChip({ title, icon = 'cuore', active = false, handleClick }) {

  return (
    <button
      className={`${styles['filter-chip']} ${active ? styles.active : ''}`}
      onClick={handleClick}
      aria-pressed={active}>
      <Icon name={icon} size='sm' />
      <span className='text-body-semi-bold'>{title}</span>
    </button>
  )
}

export default FilterChip
