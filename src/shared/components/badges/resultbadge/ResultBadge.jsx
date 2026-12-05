import styles from './ResultBadge.module.css'


const titles = 
{
  win: 'VITTORIA',
  draw: 'PAREGGIO',
  loss: 'SCONFITTA',
}


/**
 * Esito di una partita (componente Figma "result-badge").
 * @param {object} props
 * @param {'win'|'draw'|'loss'} props.result
 */


function ResultBadge({ result }) {

  return (
    <span className={`text-label ${styles['result-badge']} ${styles[result]}`}>
      {titles[result]}
    </span>
  )
}

export default ResultBadge
