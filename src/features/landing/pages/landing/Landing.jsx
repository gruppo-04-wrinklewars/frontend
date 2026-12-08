
import { getAsset } from '../../../../shared/utils/getAsset'
import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { factions } from '../../../../shared/data/factions'
import { rarities } from '../../../../shared/data/rarities'
import { packs } from '../../../../shared/data/packs'
import { cards } from '../../../../shared/data/cards'
import { chapters, factionDetails, steps, rarityCounts, footerLinks } from '../../data/landing'
import Button from '../../../../shared/components/button/Button'
import Icon from '../../../../shared/components/icon/Icon'
import Section from '../../../../shared/components/section/Section'
import Tile from '../../../../shared/components/tile/Tile'
import LandingHeading from '../../components/landingheading/LandingHeading'
import styles from './Landing.module.css'


function Landing() {

  const navigate = useNavigate()
  const storyTrack = useRef(null)

  const scrollStory = (direction) => {
    const track = storyTrack.current
    track.scrollBy({ left: direction * track.clientWidth * 0.78, behavior: 'smooth' })
  }

  return (
    <div className={styles.page}>

      <title>Glossario · Wrinkle Wars</title>
      <meta name='robots' content='index, follow' />

      <meta
        name='description'
        content='Wrinkle Wars, scopri le terre canute e diventa il nuvo direttore'
      />

      <link
        rel='canonical'
        href='https://DOMINIO-DA-DEFINIRE.it/'
      />

      <meta property='og:type' content='website' />
      <meta property='og:locale' content='it_IT' />
      <meta property='og:site_name' content='Wrinkle Wars' />
      <meta property='og:title' content='Wrinkle Wars' />
      <meta
        property='og:description'
        content='Consulta il glossario di Wrinkle Wars e scopri il significato dei termini, delle statistiche e delle meccaniche di gioco.'
      />
      <meta
        property='og:url'
        content='https://DOMINIO-DA-DEFINIRE.it/'
      />
      <meta
        property='og:image'
        content='https://DOMINIO-DA-DEFINIRE.it/PERCORSO-IMMAGINE-ANTEPRIMA'
      />

      <main>
        <section className={styles.hero}>
          <div className={styles['hero-content']}>
            <img className={styles['hero-logo']} src={getAsset('logos/logo.png')} alt='Wrinkle Wars' />

            <h1 id='landing-title' className={`text-display ${styles['hero-title']}`}>
              La guerra delle rughe <span className={styles['hero-accent']}>è iniziata.</span>
            </h1>

            <p className='text-body-big'>
              Cinque dentiere scomparse. Quattro fazioni in guerra. Una Casa di Riposo da difendere.<br/>
              Le Terre Canute ti aspettano, diventa il loro prossimo direttore e combatti.
            </p>

            <Button title='Gioca' icon='battaglia' handleClick={() => navigate('/accesso')} />
          </div>

          <p className={styles['hero-stamp']} aria-hidden='true'>
            <span className='text-label'>LE TERRE</span>
            <strong className='text-h3'>CANUTE</strong>
            <span className='text-body-small'>DAL CIRCOLO DEL TRAMONTO</span>
          </p>
        </section>

        <section className={styles['content-section']} aria-labelledby='lore-title'>
          <LandingHeading
            id='lore-title'
            kicker='Un caso ancora aperto'
            title='Il Mistero delle'
            accent='Cinque Dentiere'
            aside='Le cronache sono state raccolte da Ernesto, 89 anni. Testimone chiave, per sua stessa ammissione poco affidabile.'
          />

          <figure className={styles['centered-content']}>
            <blockquote className='text-title'>“Io c’ero. Cioè, ero lì vicino. Cioè, mi hanno detto che c’ero.”</blockquote>
          </figure>

          <div className={styles['story-controls']}>
            <span className='text-body-semi-bold'>LE CRONACHE · SCORRI PER ESPLORARE</span>

            <div className={styles['story-navigation']}>
              <button
                title='Precedente'
                className={styles['story-navigation-previous']}
                onClick={() => scrollStory(-1)}
              >
                <Icon name='naviga' size='lg' />
              </button>

              <button title='Successivo' onClick={() => scrollStory(1)}>
                <Icon name='naviga' size='lg' />
              </button>
            </div>
          </div>

          <div
            className={styles['story-track']}
            ref={storyTrack}
            tabIndex={0}
            aria-label='Capitoli della storia di Wrinkle Wars'
          >
            {chapters.map((chapter) => (
              <article className={styles['chapter-card']} key={chapter.number}>
                <img
                  className={styles['chapter-cover']}
                  src={getAsset(chapter.image)}
                  alt={chapter.imageAlt}
                  loading='lazy'
                />

                <div className={styles['chapter-content']}>
                  <span className={`text-label ${styles['chapter-num']}`}>CAP. {chapter.number}</span>
                  <h3 className={`text-h3 ${styles['chapter-title']}`}>{chapter.title}</h3>
                  <p className='text-body'>{chapter.text}</p>
                  <strong className={`text-body-semi-bold ${styles['chapter-note']}`}>{chapter.note}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles['content-section']} aria-labelledby='factions-title'>
          <LandingHeading
            id='factions-title'
            kicker='Quattro fazioni · Un solo equilibrio'
            title='Scegli la tua squadra'
            accent='ed entra in azione'
            aside='Ogni anziano appartiene a una fazione. Schierali con attenzione, il vantaggio giusto cambia le sorti dello scontro.'
          />

          <div className={styles['factions-grid']}>
            {factionDetails.map((faction) => {
              const data = factions[faction.id]

              return (
                <Section key={faction.id} className={styles['faction-card']}>
                  <Icon name={data.icon} size='huge' />
                  <h3 className={`text-h3 ${styles['faction-title']}`}>{data.name}</h3>
                  <p className='text-body-big'>{faction.description}</p>
                  <blockquote className={`text-subtitle ${styles['faction-motto']}`}>“{faction.motto}”</blockquote>
                  <p className='text-body-semi-bold'>FORTE CONTRO: {factions[data.strongAgainst].name}</p>
                </Section>
              )
            })}
          </div>
        </section>

        <section className={styles['battle-section']} aria-labelledby='battle-title'>
          <figure className={styles['battle-arena']}>
            <img src={getAsset('banners/rissa.png')} alt='Illustrazione della modalità Rissa' loading='lazy' />
            <figcaption className='text-body-semi-bold'>MODALITÀ BASE · RISSA</figcaption>
          </figure>

          <div className={styles['battle-content']}>
            <p className={`text-body-bold-uppercase ${styles['accent-text']}`}>La strategia si decide prima</p>

            <h2 id='battle-title' className='text-h1'>
              Tu prepara il mazzo. <span className={styles['accent-text']}>Al resto pensano loro.</span>
            </h2>

            <p className='text-body-big'>
              Componi la tua squadra e scegli con cura chi mandare in campo. Quando la sfida viene accettata,
              il sistema mescola i mazzi e simula gli scontri: gli anziani attaccano contemporaneamente
              e i danni non si cancellano.
            </p>

            <ol className={styles['battle-steps']}>
              {steps.map((step, index) => (
                <li key={step.action} className='text-body-big'>
                  <span className={`text-h3 ${styles['accent-text']}`}>0{index + 1}</span>
                  <span><strong>{step.action}</strong> {step.text}</span>
                </li>
              ))}
            </ol>

            <div className={styles['battle-modes']}>
              <Tile className={styles['battle-mode']}><Icon name='guanto' size='sm' />Rissa · Modalità base</Tile>
              <Tile className={styles['battle-mode']}><Icon name='cerotto' size='sm' />Acciacchi · Variante</Tile>
            </div>

            <p className='text-body'>La modalità Acciacchi è una variante separata con rimedi, imprevisti e cimeli.</p>
          </div>
        </section>

        <section className={`${styles['content-section']} ${styles['centered-content']}`} aria-labelledby='collection-title'>
          <LandingHeading
            id='collection-title'
            kicker='Ogni carta ha una storia'
            title='Una collezione'
            accent='da mettere in mostra.'
            aside='65 anziani, 4 fazioni e quattro livelli di rarità. Trova i tuoi preferiti e completa la raccolta.'
          />

          <ul className={styles['collection-list']}>
            {cards.slice(0, 5).map((card) => (
              <li key={card.id} className={styles['collection-card']}>
                <img src={card.image} alt={card.name} loading='lazy' />
              </li>
            ))}
          </ul>

          <ul className={styles['collection-list']}>
            {Object.entries(rarities).map(([id, rarity]) => (
              <li key={id}>
                <Tile>
                  <Icon name={rarity.icon} size='md' />
                  <strong className='text-body-semi-bold'>{rarity.name}</strong>
                  <span className='text-body'>{rarityCounts[id]} carte</span>
                </Tile>
              </li>
            ))}
          </ul>

          <p className='text-body-big'>Cerca per nome, filtra per fazione e rarità, ordina le carte e salva quelle che preferisci.</p>
        </section>

        <section
          className={`${styles['content-section']} ${styles['centered-content']} ${styles['shop-section']}`}
          aria-labelledby='market-title'
        >
          <p className={`text-body-bold-uppercase ${styles['accent-text']}`}>Gettoni, bustine e pazienza</p>

          <h2 id='market-title' className='text-display'>
            La prossima carta <span className={styles['accent-text']}>potrebbe essere quella giusta.</span>
          </h2>

          <p className={`text-body-big ${styles['shop-description']}`}>
            Apri pacchetti, amplia la collezione e proponi scambi agli altri Direttori. I crediti si ottengono
            giocando e mantenendo la serie di accessi giornalieri.
          </p>

          <ul className={styles['shop-packs']}>
            {packs.map((pack) => (
              <li key={pack.id} className={styles['shop-pack']}>
                <img
                  className={styles['shop-pack-image']}
                  src={pack.image}
                  alt={`Pacchetto ${pack.name}`}
                  loading='lazy'
                />

                <p className={styles['shop-pack-price']}>
                  <Icon name='crediti' size='lg' />
                  <span className='text-stat'>{pack.price.toLocaleString('it-IT', { useGrouping: 'always' })} Crediti</span>
                </p>
              </li>
            ))}
          </ul>

          <p className='text-body-semi-bold'>APRIRE · COLLEZIONARE · SCAMBIARE</p>
        </section>
      </main>

      <footer className={styles['site-footer']}>
        <img src={getAsset('logos/logo.png')} alt='Wrinkle Wars' loading='lazy' />

        <span className='text-label'>THE ELDERS · ITS ICT PIEMONTE</span>

        <nav aria-label='Informazioni e assistenza'>
          <ul className={styles['footer-links']}>
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className='text-body'>{link.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <small className='text-body-small'>© {new Date().getFullYear()} Wrinkle Wars</small>
      </footer>
    </div>
  )
}

export default Landing
