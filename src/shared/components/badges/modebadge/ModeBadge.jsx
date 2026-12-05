import Icon from '../../icon/Icon'
import styles from './ModeBadge.module.css'


const modes = 
{
  rissa: { title: 'Rissa', icon: 'guanto' },
  acciacchi: { title: 'Acciacchi', icon: 'cerotto' },
}


/**
 * Badge della modalità di gioco (componente Figma "mode-badge").
 * @param {object} props
 * @param {'rissa'|'acciacchi'} props.mode
 * @param {boolean} [props.highlight=false] sfondo giallo usato dentro le tile
 */


function ModeBadge({ mode, highlight = false }) {

  return (
    <span className={`${styles['mode-badge']} ${highlight ? styles.highlight : ''}`}>
      <Icon name={modes[mode].icon} size='xs' />
      <span className='text-label'>{modes[mode].title}</span>
    </span>
  )
}

export default ModeBadge
