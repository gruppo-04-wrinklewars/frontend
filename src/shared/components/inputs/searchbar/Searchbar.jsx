import Icon from '../../icon/Icon'
import styles from './Searchbar.module.css'


/**
 * Barra di ricerca con lente (componente Figma "searchbar").
 * La ricerca verrà collegata in seguito: per ora il campo è solo grafico.
 * @param {object} props
 * @param {string} props.placeholder
 * @param {string} [props.name='search']
 * @param {string} [props.className]
 */


function Searchbar({ placeholder, name = 'search', className = '', value, onChange }) {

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
