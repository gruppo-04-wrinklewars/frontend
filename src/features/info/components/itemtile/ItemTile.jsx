import Icon from '../../../../shared/components/icon/Icon'
import styles from './ItemTile.module.css'


/**
 * Voce con icona, titolo e descrizione (componente Figma "item-tile").
 * A destra mostra la freccia (trailing=arrow) o un elemento passato in "trailing" (es. Switch).
 * @param {object} props
 * @param {string} props.icon
 * @param {string} props.title
 * @param {string} props.description
 * @param {React.ReactNode} [props.trailing] elemento a destra; se assente mostra la freccia
 */


function ItemTile({ icon, title, description, trailing }) {

  return (
    <div className={styles['item-tile']}>
      <Icon name={icon} size='huge' />
      <span className={styles.separation} />
      <div className={styles.text}>
        <span className={`text-h2 ${styles.title}`}>{title}</span>
        <span className='text-body-big'>{description}</span>
      </div>
      {trailing ?? <Icon name='naviga' size='xl' />}
    </div>
  )
}

export default ItemTile
