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
      <meta name='description' content='Come Wrinkle Wars raccoglie, utilizza e conserva i dati personali degli utenti.' />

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
