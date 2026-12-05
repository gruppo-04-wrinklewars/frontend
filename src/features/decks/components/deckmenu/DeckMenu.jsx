import styles from './DeckMenu.module.css'


/**
 * Menu delle azioni di un mazzo (componente Figma "menu").
 * Le azioni verranno collegate con la gestione dei mazzi.
 * @param {object} props
 * @param {Function} [props.handleEdit]
 * @param {Function} [props.handleRename]
 * @param {Function} [props.handleDelete]
 */


function DeckMenu({ handleEdit, handleRename, handleDelete }) {

  return (
    <ul className={styles.menu}>
      <li><button className={`text-body-big ${styles.item}`} onClick={handleEdit}>Modifica</button></li>
      <li><button className={`text-body-big ${styles.item}`} onClick={handleRename}>Rinomina</button></li>
      <li><button className={`text-body-big ${styles.item} ${styles.delete}`} onClick={handleDelete}>Elimina</button></li>
    </ul>
  )
}

export default DeckMenu
