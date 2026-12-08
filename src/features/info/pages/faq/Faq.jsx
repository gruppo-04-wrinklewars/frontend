import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { infoService } from '../../../../shared/services/api'
import { getAsset } from '../../../../shared/utils/getAsset'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Button from '../../../../shared/components/button/Button'
import FaqItem from '../../components/faqitem/FaqItem'
import styles from './Faq.module.css'

function Faq() {
  const navigate = useNavigate()
  const [faqs, setFaqs] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    infoService.publications()
      .then((items) => setFaqs(items.filter((item) => item.kind === 'faq')))
      .catch((requestError) => setError(requestError.message))
  }, [])

  return (
    <>
      <title>Domande frequenti · Wrinkle Wars</title>
      <meta name='description' content='Trova le risposte alle domande più frequenti su Wrinkle Wars.' />
      <HeadingPage title='Domande frequenti' />
      <div className={styles.content}>
        <Section title='Le domande più comuni' icon='domanda' className={styles.questions}>
          <p className='text-body-big'>Qui trovi le risposte alle domande più comuni su Wrinkle Wars. Se non trovi quello che cerchi puoi contattarci.</p>
          <ul className={styles.faqs}>
            {faqs.map((faq) => <FaqItem key={faq.id} question={faq.title} answer={faq.content} />)}
            {!faqs.length && !error && <li>Caricamento FAQ...</li>}
          </ul>
        </Section>
        <Section title='Ancora dubbi?' icon='lettera' className={styles.help}>
          <img className={styles.illustration} src={getAsset('illustrations/informazioni.png')} alt='' />
          <Button title='Contattaci' className={styles.button} handleClick={() => navigate('/informazioni/contatti')} />
        </Section>
      </div>
      {error && <p role='alert'>{error}</p>}
    </>
  )
}
export default Faq
