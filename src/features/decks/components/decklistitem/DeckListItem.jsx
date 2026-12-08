import { getAsset } from '../../../../shared/utils/getAsset'
import Icon from '../../../../shared/components/icon/Icon'
import DeckMenu from '../deckmenu/DeckMenu'
import styles from './DeckListItem.module.css'


/**
 * Mazzo salvato nell'elenco, con menu "···" (componente Figma "deck-list-item").
 * @param {object} props
 * @param {{ id: number, name: string, cards: number, weight: number }} props.deck
 * @param {boolean} [props.active=false] mazzo aperto nell'editor
 * @param {boolean} [props.isMenuOpen=false]
 * @param {Function} props.handleMenu apre o chiude il menu
 */


function DeckListItem({ deck, active = false, isMenuOpen = false, handleMenu, handleEdit, handleRename, handleDelete }) {

  return (
    <li className={`${styles['deck-list-item']} ${active ? styles.active : ''}`}>

      <img className={styles.art} src={getAsset('cards/retro.png')} alt='' />

      <div className={styles.info}>
        <h3 className={`text-h4 ${styles.name}`}>{deck.name}</h3>
        <p className={styles.row}>
          <Icon name='mazzi' size='sm' />
          <span className='text-body-small'>{deck.cards} / 20 carte</span>
        </p>
        <p className={styles.row}>
          <Icon name='bilancia' size='sm' alt='Peso' />
          <span className='text-body-small'>{deck.weight}</span>
        </p>
      </div>

      <button
        className={`text-body-bold-uppercase ${styles.more}`}
        onClick={handleMenu}
        aria-label={`Azioni per ${deck.name}`}
        aria-expanded={isMenuOpen}>
        ···
      </button>

      {isMenuOpen &&
        <div className={styles.menu}>
          <DeckMenu handleEdit={handleEdit} handleRename={handleRename} handleDelete={handleDelete} />
        </div>}

    </li>
  )
}

export default DeckListItem
