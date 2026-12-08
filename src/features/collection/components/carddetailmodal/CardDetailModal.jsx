import { factions } from '../../../../shared/data/factions'
import { rarities } from '../../../../shared/data/rarities'
import Modal from '../../../../shared/components/modal/Modal'
import Tile from '../../../../shared/components/tile/Tile'
import Stat from '../../../../shared/components/stat/Stat'
import Icon from '../../../../shared/components/icon/Icon'
import FilterChip from '../../../../shared/components/filterchip/FilterChip'
import styles from './CardDetailModal.module.css'


/**
 * Dettaglio di una carta: statistiche, copie possedute e relazioni di fazione.
 * @param {object} props
 * @param {object} props.card carta del catalogo
 * @param {number} props.copies
 * @param {boolean} props.favorite
 * @param {Function} props.handleFavorite
 * @param {Function} props.onClose
 */


function CardDetailModal({ card, copies, favorite, handleFavorite, onClose }) {

  const faction = factions[card.faction]
  const rarity = rarities[card.rarity]
  const strong = factions[faction?.strongAgainst]
  const weak = factions[faction?.weakAgainst]

  return (
    <Modal title='Dettaglio carta' onClose={onClose} className={styles.modal}>
      <div className={styles.card}>

        <img className={styles.art} src={card.image} alt={`${card.name} «${card.nickname}»`} />

        <div className={styles.info}>

          <div className={styles.name}>
            <h3 className={`text-h1 ${styles.firstname}`}>{card.name}</h3>
            <p className='text-h4'>«{card.nickname}»</p>
          </div>

          {faction && rarity && <Tile className={styles.tile}>
            <Stat icon={faction.icon} label='Fazione:' value={faction.name} />
            <span className={styles.separation} />
            <Stat icon={rarity.icon} label='Rarità:' value={rarity.name} />
          </Tile>}

          {card.type === 'ELDER' && <Tile className={styles.tile}>
            <Stat icon='dentiera' label='ATK:' value={card.atk} />
            <span className={styles.separation} />
            <Stat icon='pillola' label='HP:' value={card.hp} />
            <span className={styles.separation} />
            <Stat icon='bilancia' label='Peso:' value={card.weight} />
          </Tile>}
          {card.type === 'CONSUMABLE' && <p className='text-body-big'>{card.effect || card.description || card.category}</p>}

          <div className={styles.duplicate}>
            <p className={styles.copies}>
              <span className='text-body-big'>Copie possedute:</span>
              <span className={`text-stat ${styles.count}`}>{copies}</span>
            </p>
            <FilterChip title='Preferiti' active={favorite} handleClick={handleFavorite} />
          </div>

          {strong && <Tile tone='success' className={styles.tile}>
            <span className={`text-h5 ${styles.success}`}>Forte contro:</span>
            <Icon name={strong.icon} size='lg' />
            <span className='text-stat'>{strong.name}</span>
            <span className={styles.separation} />
            <span className={`text-stat ${styles.success}`}>+1 ATK inflitto</span>
          </Tile>}

          {weak && <Tile tone='danger' className={styles.tile}>
            <span className={`text-h5 ${styles.danger}`}>Subisce da:</span>
            <Icon name={weak.icon} size='lg' />
            <span className='text-stat'>{weak.name}</span>
            <span className={styles.separation} />
            <span className={`text-stat ${styles.danger}`}>+1 ATK avversario</span>
          </Tile>}

        </div>

      </div>
    </Modal>
  )
}

export default CardDetailModal
