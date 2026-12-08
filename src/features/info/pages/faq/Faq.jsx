import { getAsset } from '../../../../shared/utils/getAsset'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api } from '../../../../shared/services/api'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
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
  const [faqs,setFaqs] = useState([])
  const [announcements,setAnnouncements] = useState([])
  const [query,setQuery] = useState('')
  const [error,setError] = useState('')
  useEffect(() => { let active = true; api('/public/publications').then(items => { if (active) {setFaqs(items.filter(i => i.kind === 'faq').map(i => ({ question: i.title, answer: i.content, id: i.id })));setAnnouncements(items.filter(i=>i.kind==='annuncio'))} }).catch(e => { if (active) setError(e.message) }); return () => { active = false } }, [])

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
          {error && <p role='alert' className='text-body-big'>{error}</p>}
          <Searchbar placeholder='Cerca nelle FAQ...' value={query} onChange={e=>setQuery(e.target.value)} />
          <ul className={styles.faqs}>
            {faqs.filter(faq=>(faq.question+' '+faq.answer).toLocaleLowerCase('it-IT').includes(query.toLocaleLowerCase('it-IT'))).map((faq, index) => (
              <FaqItem key={faq.id} question={faq.question} answer={faq.answer} defaultOpen={index === 0} />
            ))}
          </ul>
        </Section>

        {announcements.length>0&&<Section title='Annunci' icon='info'>{announcements.map(item=><FaqItem key={item.id} question={item.title} answer={item.content}/>)}</Section>}
        <Section title='Ancora dubbi ?' icon='lettera' className={styles.help}>
          <img className={styles.illustration} src={getAsset('illustrations/informazioni.png')} alt='' />
          <Button title='Contattaci' className={styles.button} handleClick={() => navigate('/informazioni/contatti')} />
        </Section>

      </div>
    </>
  )
}

export default Faq
