import styles from './Tile.module.css'


/**
 * Riquadro generico con tono di colore (componente Figma "tile").
 * @param {object} props
 * @param {'neutral'|'success'|'danger'} [props.tone='neutral']
 * @param {string} [props.className] layout del contenuto
 * @param {React.ReactNode} props.children contenuto (slot "content" di Figma)
 */


function Tile({ tone = 'neutral', className = '', children }) {

  return (
    <div className={`${styles.tile} ${styles[tone]} ${className}`}>
      {children}
    </div>
  )
}

export default Tile
