import Icon from '../../icon/Icon'
import styles from './Searchbar.module.css'


/** Original UI component connected to live data and actions. */


function Searchbar({ placeholder, name = 'search', value, onChange, className = '' }) {

  return (
    <label className={`${styles.searchbar} ${className}`}>
      <Icon name='ricerca' size='xs' />
      <input
        className={`text-body-big ${styles.input}`}
        type='search'
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </label>
  )
}

export default Searchbar
