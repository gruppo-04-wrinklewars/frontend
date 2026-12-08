import { privacy } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Icon from '../../../../shared/components/icon/Icon'
import styles from './PrivacyPolicy.module.css'


/**
 * Privacy Policy: informativa sul trattamento dei dati, divisa in clausole numerate.
 */


function PrivacyPolicy() {

  return (
    <>
      <title>Privacy Policy · Wrinkle Wars</title>
      <meta
        name='description'
        content='Consulta la Privacy Policy di Wrinkle Wars e scopri come vengono raccolti, utilizzati e conservati i dati personali degli utenti.'
      />

      <link
        rel='canonical'
        href='https://DOMINIO-DA-DEFINIRE.it/informazioni/privacy-policy'
      />

      <meta property='og:type' content='website' />
      <meta property='og:locale' content='it_IT' />
      <meta property='og:site_name' content='Wrinkle Wars' />
      <meta property='og:title' content='Privacy Policy · Wrinkle Wars' />
      <meta
        property='og:description'
        content='Scopri come Wrinkle Wars gestisce i dati personali degli utenti.'
      />
      <meta
        property='og:url'
        content='https://DOMINIO-DA-DEFINIRE.it/informazioni/privacy-policy'
      />
      <meta
        property='og:image'
        content='https://DOMINIO-DA-DEFINIRE.it/PERCORSO-IMMAGINE-ANTEPRIMA'
      />

      <HeadingPage title='Privacy Policy' />

      <div className={styles.content}>
        <Section className={styles.section}>

          <p className={styles.date}>
            <Icon name='calendario' size='xl' />
            <span className={`text-title ${styles.updated}`}>
              Ultimo aggiornamento : <time dateTime='2026-01-18'>{privacy.updated}</time>
            </span>
          </p>

          <p className='text-body-big'>{privacy.intro}</p>

          <ol className={styles.clauses}>
            {privacy.clauses.map((clause, index) => (
              <li key={clause.title} className={styles.clause}>
                <span className={`text-h5 ${styles.number}`}>{index + 1}</span>
                <div className={styles.text}>
                  <h2 className={`text-h3 ${styles.title}`}>{clause.title}</h2>
                  <p className='text-body-big'>{clause.text}</p>
                </div>
              </li>
            ))}
          </ol>

        </Section>
      </div>
    </>
  )
}

export default PrivacyPolicy
