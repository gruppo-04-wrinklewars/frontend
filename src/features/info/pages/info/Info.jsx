import { getAsset } from '../../../../shared/utils/getAsset'
import { Link } from 'react-router-dom'
import { infoPages } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import ItemTile from '../../components/itemtile/ItemTile'
import styles from './Info.module.css'


/**
 * Informazioni: elenco delle pagine informative e legali.
 */


function Info() {

  return (
    <>
      <title>Informazioni · Wrinkle Wars</title>
      <meta name='description' content='FAQ, contatti, privacy, cookie e glossario di Wrinkle Wars.' />

      <HeadingPage title='Informazioni' />

      <div className={styles.content}>
        <img className={styles.illustration} src={getAsset('illustrations/informazioni.png')} alt='' />
        <ul className={styles.list}>
          {infoPages.map((page) => (
            <li key={page.to}>
              <Link to={page.to} className={styles.link}>
                <ItemTile icon={page.icon} title={page.title} description={page.description} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Info
