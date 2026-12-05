import { useId } from 'react'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import PackTooltip from '../packtooltip/PackTooltip'
import styles from './PackCard.module.css'


/**
 * Pacchetto in vendita con prezzo e bottone Acquista (componente Figma "pack-card").
 * Il nome del pacchetto è già nell'immagine. Il contenuto compare al passaggio del mouse.
 * @param {object} props
 * @param {{ name: string, image: string, price: number, content: object[] }} props.pack
 * @param {'available'|'unavailable'|'soon'} props.state
 * @param {Function} [props.handleBuy]
 */


function PackCard({ pack, state, handleBuy }) {

  const tooltipId = useId()

  return (
    <li className={styles['pack-card']}>

      <div className={styles.art} tabIndex={0} aria-describedby={tooltipId}>
        <img className={styles.image} src={pack.image} alt={`Pacchetto ${pack.name}`} />
        <div className={styles.tooltip}>
          <PackTooltip id={tooltipId} content={pack.content} />
        </div>
      </div>

      <p className={styles.price}>
        <Icon name='crediti' size='lg' />
        <span className='text-stat'>{pack.price.toLocaleString('it-IT', { useGrouping: 'always' })} Crediti</span>
      </p>

      <Button
        title='Acquista'
        variant={state === 'available' ? 'gold' : 'grey'}
        disabled={state !== 'available'}
        className={styles.button}
        handleClick={handleBuy}
      />

      {state === 'soon' && <span className={`text-h5 ${styles.label}`}>In arrivo</span>}

    </li>
  )
}

export default PackCard
