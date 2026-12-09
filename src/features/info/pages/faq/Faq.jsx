import { getAsset } from '../../../../shared/utils/getAsset'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { infoService } from '../../services/infoService'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Button from '../../../../shared/components/button/Button'
import FaqItem from '../../components/faqitem/FaqItem'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import { faqLevels, faqOptions, filterFaqs } from '../../utils/faqFilters'
import styles from './Faq.module.css'


/**
 * Domande frequenti a fisarmonica e invito a contattare il supporto.
 */


function Faq() {

  const navigate = useNavigate()
  const [faqs, setFaqs] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState(['', '', ''])
  const faqList = useRef(null)

  useEffect(() => {
    infoService.publications()
      .then((items) => setFaqs(items.filter((item) => item.kind === 'faq')))
      .catch((failure) => setError(failure.message))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (faqList.current) faqList.current.scrollTop = 0
  }, [query, filters])

  const visible = filterFaqs(faqs, query, filters)
  const changeFilter = (level, value) => setFilters(current => current.map((item, index) => index < level ? item : index === level ? value : ''))

  return (
    <>
      <title>Domande frequenti · Wrinkle Wars</title>
      <meta
        name='description'
        content='Trova le risposte alle domande più frequenti su Wrinkle Wars: pacchetti, rarità delle carte, mazzi, scambi e sfide.'
      />

      <link
        rel='canonical'
        href='https://DOMINIO-DA-DEFINIRE.it/informazioni/faq'
      />

      <meta property='og:type' content='website' />
      <meta property='og:locale' content='it_IT' />
      <meta property='og:site_name' content='Wrinkle Wars' />
      <meta property='og:title' content='Domande frequenti · Wrinkle Wars' />
      <meta property='og:description' content='Consulta le FAQ di Wrinkle Wars e scopri come funzionano pacchetti, carte, mazzi, scambi e sfide.'/>
      <meta
        property='og:url'
        content='https://DOMINIO-DA-DEFINIRE.it/informazioni/faq'
      />
      <meta
        property='og:image'
        content='https://DOMINIO-DA-DEFINIRE.it/PERCORSO-IMMAGINE-ANTEPRIMA'
      />
      <HeadingPage title='Domande frequenti' />

      <div className={styles.content}>

        <Section title='Le domande più comuni' icon='domanda' className={styles.questions}>
          <p className='text-body-big'>
            Qui trovi le risposte alle domande più comuni su Wrinkle Wars. Abbiamo elencato
            le domande che fanno quotidianamente gli utenti ma se non trovi quello che cerchi
            puoi procedere a contattarci.
          </p>
          {error && <FeedbackNotice message={error} />}
          <div className={styles.filters} aria-label='Filtri FAQ'>
            <Searchbar placeholder='Cerca nelle FAQ ...' value={query} onChange={(event) => setQuery(event.target.value)} />
            <div className={styles.categories}>
              {faqLevels.map((label, level) => (
                <label key={label} className={styles.filter}>
                  <span className='text-body-semi-bold'>{label}</span>
                  <select value={filters[level]} onChange={(event) => changeFilter(level, event.target.value)}>
                    <option value=''>Tutte</option>
                    {faqOptions(faqs, filters, level).map(option => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
              ))}
            </div>
            <div className={styles.filterFooter}>
              <p role='status' className='text-body-big'>{loading ? 'Caricamento FAQ…' : `${visible.length} di ${faqs.length} domande`}</p>
              <Button title='Azzera filtri' size='small' variant='bordeaux' disabled={!query && filters.every(value => !value)} handleClick={() => { setQuery(''); setFilters(['', '', '']) }} />
            </div>
          </div>
          {!loading && !error && !visible.length && <p className='text-body-big'>Nessuna domanda corrisponde ai filtri selezionati.</p>}
          <ul className={styles.faqs} ref={faqList} tabIndex={visible.length ? 0 : undefined}
            aria-label='Domande frequenti filtrate'>
            {visible.map((faq, index) => (
              <FaqItem key={faq.id} question={faq.title} answer={faq.content} defaultOpen={index === 0} />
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
