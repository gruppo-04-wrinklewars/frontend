import { getAsset } from '../../../../shared/utils/getAsset'
import { Link } from 'react-router-dom'
import { infoPages } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import ItemTile from '../../components/itemtile/ItemTile'
import styles from './Info.module.css'


function Info() {

  return (
    <>
      <title>Informazioni · Wrinkle Wars</title>
      <meta
        name='description'
        content='Scopri tutte le informazioni su Wrinkle Wars: contatti, FAQ, privacy policy, cookie policy e glossario del gioco.'
      />

      <link
        rel='canonical'
        href='https://DOMINIO-DA-DEFINIRE.it/informazioni'
      />

      <meta property='og:type' content='website' />
      <meta property='og:locale' content='it_IT' />
      <meta property='og:site_name' content='Wrinkle Wars' />
      <meta property='og:title' content='Informazioni · Wrinkle Wars' />
      <meta property='og:description' content='Trova informazioni, assistenza e risposte alle domande più frequenti su Wrinkle Wars.'/>
      <meta
        property='og:url'
        content='https://DOMINIO-DA-DEFINIRE.it/informazioni'
      />
      <meta
        property='og:image'
        content='https://DOMINIO-DA-DEFINIRE.it/PERCORSO-IMMAGINE-ANTEPRIMA'
      />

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
