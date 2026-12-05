import { getAsset } from '../../../../shared/utils/getAsset'
import { useNavigate } from 'react-router-dom'
import { faqs } from '../../data/info'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Button from '../../../../shared/components/button/Button'
import FaqItem from '../../components/faqitem/FaqItem'
import styles from './Faq.module.css'


/**
 * Domande frequenti a fisarmonica e invito a contattare il supporto.
 */


function Faq() {

  const navigate = useNavigate()

  return (
    <>
      <title>Domande frequenti · Wrinkle Wars</title>
      <meta name='description' content='Le risposte alle domande più comuni su Wrinkle Wars: pacchetti, rarità, mazzi, scambi e sfide.' />

      <HeadingPage title='Domande frequenti' />

      <div className={styles.content}>

        <Section title='Le domande più comuni' icon='domanda' className={styles.questions}>
          <p className='text-body-big'>
            Qui trovi le risposte alle domande più comuni su Wrinkle Wars. Abbiamo elencato
            le domande che fanno quotidianamente gli utenti ma se non trovi quello che cerchi
            puoi procedere a contattarci.
          </p>
          <ul className={styles.faqs}>
            {faqs.map((faq, index) => (
              <FaqItem key={faq.question} question={faq.question} answer={faq.answer} defaultOpen={index === 0} />
            ))}
          </ul>
        </Section>

        <Section title='Ancora dubbi ?' icon='lettera' className={styles.help}>
          <img className={styles.illustration} src={getAsset('illustrations/informazioni.png')} alt='' />
          <Button title='Contattaci' className={styles.button} handleClick={() => navigate('/informazioni/contatti')} />
        </Section>

      </div>
    </>
  )
}

export default Faq
