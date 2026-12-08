import { glossary } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Tile from '../../../../shared/components/tile/Tile'
import Icon from '../../../../shared/components/icon/Icon'
import styles from './Glossary.module.css'


/**
 * Glossario: termini e meccaniche del gioco divisi per argomento.
 */


function Glossary() {

  return (
    <>
      <title>Glossario · Wrinkle Wars</title>
      <meta
        name='description'
        content='Scopri il significato dei termini e delle meccaniche di Wrinkle Wars: HP, ATK, Punti Casa, peso, fazioni, rarità e molto altro.'
      />

      <link
        rel='canonical'
        href='https://DOMINIO-DA-DEFINIRE.it/informazioni/glossario'
      />

      <meta property='og:type' content='website' />
      <meta property='og:locale' content='it_IT' />
      <meta property='og:site_name' content='Wrinkle Wars' />
      <meta property='og:title' content='Glossario · Wrinkle Wars' />
      <meta
        property='og:description'
        content='Consulta il glossario di Wrinkle Wars e scopri il significato dei termini, delle statistiche e delle meccaniche di gioco.'
      />
      <meta
        property='og:url'
        content='https://DOMINIO-DA-DEFINIRE.it/informazioni/glossario'
      />
      <meta
        property='og:image'
        content='https://DOMINIO-DA-DEFINIRE.it/PERCORSO-IMMAGINE-ANTEPRIMA'
      />
      <HeadingPage title='Glossario' />

      <div className={styles.content}>
        {glossary.map((group) => (
          <Section key={group.title} title={group.title} icon={group.icon} className={styles.group}>
            <ul className={styles.entries}>
              {group.entries.map((entry) => (
                <li key={entry.term} className={styles.item}>
                  <Tile className={styles.entry}>
                    <Icon name={entry.icon} size='lg' />
                    <span className={styles.separation} />
                    <h3 className={`text-h4 ${styles.term}`}>{entry.term}</h3>
                    <p className='text-body-big'>{entry.description}</p>
                  </Tile>
                </li>
              ))}
            </ul>
          </Section>
        ))}
      </div>
    </>
  )
}

export default Glossary
