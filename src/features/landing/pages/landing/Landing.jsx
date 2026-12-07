import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { factions } from '../../../../shared/data/factions'
import { packs } from '../../../../shared/data/packs'
import { getAsset } from '../../../../shared/utils/getAsset'
import styles from './Landing.module.css'


const chapters = [
  {
    number: '01',
    title: 'Le Terre Canute',
    description: 'Tra la collina e il fiume, la vita scorre lenta tra il Bar Sport, le panchine del Parco dei Tigli e le partite a briscola. Da generazioni, la pace e minestra tiene unite le compagnie.',
    note: 'Un equilibrio fragile, custodito da una teca.',
    image: 'banners/panorama.png',
    imageAlt: 'Panorama delle Terre Canute',
  },
  {
    number: '02',
    title: 'La Teca del Circolo',
    description: 'Nel salone del Circolo del Tramonto riposavano le Cinque Dentiere di Diamante. Finché brillavano insieme, le Terre Canute restavano in pace.',
    note: 'Cinque reliquie. Una sola teca.',
    image: 'banners/heading.png',
    imageAlt: 'Le Cinque Dentiere di Diamante',
  },
  {
    number: '03',
    title: 'La Notte della Tombola',
    description: 'Durante una serata al Circolo salta la luce. Quando torna, la teca è aperta e i cinque cuscini di velluto sono vuoti. Sul posto restano una briciola, un bottone, un fazzoletto e un sacchetto del pane.',
    note: 'Gli indizi portano a tutti. O a nessuno.',
    image: 'banners/banner.png',
    imageAlt: 'La scena del furto delle Dentiere di Diamante',
  },
  {
    number: '04',
    title: 'Il Grande Interrogatorio',
    description: 'Le quattro compagnie si accusano a vicenda. I Saggi puntano il dito contro i Brontoloni, i Brontoloni contro i Nostalgici, i Nostalgici contro gli Smemorati e gli Smemorati contro i Saggi.',
    note: 'Un cerchio di accuse. Nessuna confessione.',
    image: 'banners/market.png',
    imageAlt: 'Le quattro fazioni delle Terre Canute',
  },
  {
    number: '05',
    title: 'Le Guerre delle Rughe',
    description: 'La ricerca delle dentiere diventa un’indagine, poi una discussione e infine una guerra. Ogni compagnia si fortifica nella propria Casa di Riposo.',
    note: 'Ora sei tu a dirigere una Casa.',
    image: 'banners/rissa.png',
    imageAlt: 'Una battaglia tra le Case di Riposo',
  },
]


const factionDetails = [
  {
    id: 'saggi',
    symbol: '🦉',
    description: 'Parlano piano e hanno un proverbio per ogni occasione.',
    motto: 'Piano piano si va lontano.',
  },
  {
    id: 'brontoloni',
    symbol: '😤',
    description: 'Brontolano sul pane, sul tempo e sulle mezze stagioni.',
    motto: 'Non ci sono più le mezze stagioni!',
  },
  {
    id: 'nostalgici',
    symbol: '📼',
    description: 'Custodiscono fotografie, dischi e ricordi di un tempo.',
    motto: 'Ai miei tempi...',
  },
  {
    id: 'smemorati',
    symbol: '💭',
    description: 'Entrano al Bar Sport ogni mattina come fosse la prima volta.',
    motto: 'Scusi, ci conosciamo?',
  },
]


const features = [
  {
    number: '01',
    title: 'Componi i tuoi mazzi',
    description: 'Scegli da 15 a 20 anziani, rispetta i limiti di copie, fazioni, rarità e peso. La strategia comincia dalla selezione della squadra.',
    symbol: '🃏',
  },
  {
    number: '02',
    title: 'Affronta una sfida',
    description: 'Lancia una sfida o accettane una ricevuta. Il sistema simula gli scontri e rende consultabile il risultato turno per turno.',
    symbol: '⚔️',
  },
  {
    number: '03',
    title: 'Scambia con gli altri',
    description: 'Proponi scambi di sole carte, scegliendo cosa offrire e cosa chiedere. Lo scambio si conclude solo con l’accettazione.',
    symbol: '🔁',
  },
  {
    number: '04',
    title: 'Segui la tua collezione',
    description: 'Consulta le carte possedute, cercale, filtrale, ordinalele e aggiungi le tue preferite.',
    symbol: '📚',
  },
]


const rarities = [
  { id: 'porcellana', name: 'Porcellana', count: '30 carte', symbol: '⚪' },
  { id: 'argento', name: 'Argento', count: '20 carte', symbol: '🥈' },
  { id: 'oro', name: 'Oro', count: '10 carte', symbol: '🥇' },
  { id: 'diamante', name: 'Diamante', count: '5 carte', symbol: '💎' },
]


const featuredCards = ['Gustavo.png', 'Pia.png', 'Osvaldo.png', 'Berta.png', 'Fiorenzo.png']


function Landing() {
  const storyTrackRef = useRef(null)

  const scrollStory = (direction) => {
    if (!storyTrackRef.current) return

    storyTrackRef.current.scrollBy({
      left: direction * storyTrackRef.current.clientWidth * 0.8,
      behavior: 'smooth',
    })
  }

  const availablePacks = packs.filter((pack) => pack.id !== 'cassetto')

  return (
    <div className={styles.page}>
      <title>Wrinkle Wars | Gioco di carte collezionabili</title>
      <meta
        name='description'
        content='Entra nelle Terre Canute: colleziona 65 anziani, componi i tuoi mazzi, affronta sfide e indaga sul mistero delle Cinque Dentiere.'
      />
      <meta name='robots' content='index, follow' />

      <header className={styles.header}>
        <Link to='/' className={styles.brand} aria-label='Wrinkle Wars, pagina iniziale'>
          <img src={getAsset('logos/logo.png')} alt='Wrinkle Wars' />
        </Link>

        <nav className={styles.navigation} aria-label='Navigazione principale'>
          <a href='#gioco' className={styles.navigationLink}>Il gioco</a>
          <a href='#storia' className={styles.navigationLink}>La storia</a>
          <a href='#fazioni' className={styles.navigationLink}>Le fazioni</a>
          <Link to='/accesso' className={styles.loginLink}>Accedi</Link>
          <Link to='/registrazione' className={styles.headerCta}>Gioca ora</Link>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby='landing-title'>
          <img
            className={styles.heroImage}
            src={getAsset('banners/panorama.png')}
            alt=''
            fetchPriority='high'
          />
          <div className={styles.heroOverlay} />

          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>The Elders · Il gioco di carte collezionabili</p>
            <img className={styles.heroLogo} src={getAsset('logos/logo.png')} alt='Wrinkle Wars' />
            <h1 id='landing-title'>
              La guerra delle rughe
              <span> è iniziata.</span>
            </h1>
            <p className={styles.heroDescription}>
              Cinque dentiere scomparse. Quattro fazioni in guerra. Una Casa di Riposo da difendere.
              Le Terre Canute ti aspettano: diventa il loro prossimo Direttore e combatti.
            </p>
            <div className={styles.heroActions}>
              <Link to='/registrazione' className={styles.primaryButton}>
                Entra nelle Terre Canute <span aria-hidden='true'>↗</span>
              </Link>
              <a href='#gioco' className={styles.secondaryButton}>Scopri il gioco</a>
            </div>
          </div>

          <div className={styles.heroStamp} aria-hidden='true'>
            <span>LE TERRE</span>
            <strong>CANUTE</strong>
            <small>DAL CIRCOLO DEL TRAMONTO</small>
          </div>

          <a className={styles.scrollCue} href='#gioco'>
            Scopri il mondo <span aria-hidden='true'>↓</span>
          </a>
        </section>

        <section className={styles.intro} id='gioco' aria-labelledby='intro-title'>
          <p className={styles.sectionEyebrow}>Benvenuto alle</p>
          <h2 id='intro-title'>Terre Canute</h2>
          <p className={styles.introDescription}>
            Un gioco di carte collezionabili digitale, ambientato in un mondo dove l’età è un grado,
            la memoria è facoltativa e una partita a briscola può diventare una questione di Stato.
          </p>

          <div className={styles.stats} aria-label='Wrinkle Wars in numeri'>
            <div className={styles.stat}>
              <strong>65</strong>
              <span>anziani da collezionare</span>
            </div>
            <span className={styles.statDivider} aria-hidden='true' />
            <div className={styles.stat}>
              <strong>4</strong>
              <span>fazioni rivali</span>
            </div>
            <span className={styles.statDivider} aria-hidden='true' />
            <div className={styles.stat}>
              <strong>15</strong>
              <span>carte consumabili</span>
            </div>
          </div>
        </section>

        <section className={styles.story} id='storia' aria-labelledby='story-title'>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionEyebrow}>Un caso ancora aperto</p>
              <h2 id='story-title'>Il Mistero delle <em>Cinque Dentiere</em></h2>
            </div>
            <p className={styles.headingAside}>
              Le cronache sono state raccolte da Ernesto, 89 anni. Testimone chiave, per sua stessa
              ammissione poco affidabile.
            </p>
          </div>

          <blockquote className={styles.quote}>
            <span aria-hidden='true'>“</span>
            <p>Io c’ero. Cioè, ero lì vicino. Cioè, mi hanno detto che c’ero.</p>
            <cite>Ernesto · Testimone chiave</cite>
          </blockquote>

          <div className={styles.storyControls}>
            <p>Le cronache <span aria-hidden='true'>·</span> scorri per esplorare</p>
            <div className={styles.storyButtons}>
              <button type='button' onClick={() => scrollStory(-1)} aria-label='Capitolo precedente'>
                ←
              </button>
              <button type='button' onClick={() => scrollStory(1)} aria-label='Capitolo successivo'>
                →
              </button>
            </div>
          </div>

          <div
            className={styles.storyTrack}
            ref={storyTrackRef}
            tabIndex={0}
            aria-label='Capitoli della storia di Wrinkle Wars'
          >
            {chapters.map((chapter) => (
              <article className={styles.storyCard} key={chapter.number}>
                <div className={styles.storyImageWrap}>
                  <img
                    src={getAsset(chapter.image)}
                    alt={chapter.imageAlt}
                    loading='lazy'
                  />
                  <span className={styles.chapterNumber}>Cap. {chapter.number}</span>
                </div>
                <div className={styles.storyBody}>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.description}</p>
                  <strong>{chapter.note}</strong>
                </div>
              </article>
            ))}
          </div>

          <p className={styles.storyEndnote}>
            Epilogo ancora da scrivere. Ernesto, naturalmente, ha già una versione dei fatti.
          </p>
        </section>

        <section className={styles.factions} id='fazioni' aria-labelledby='factions-title'>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionEyebrow}>Quattro fazioni · Un solo equilibrio</p>
              <h2 id='factions-title'>Da che parte <em>stai?</em></h2>
            </div>
            <p className={styles.headingAside}>
              Ogni anziano appartiene a una fazione. Il vantaggio giusto può cambiare le sorti dello
              scontro.
            </p>
          </div>

          <div className={styles.factionGrid}>
            {factionDetails.map((faction) => {
              const factionData = factions[faction.id]

              return (
                <article className={styles.factionCard} key={faction.id}>
                  <span className={styles.factionSymbol} aria-hidden='true'>{faction.symbol}</span>
                  <h3>{factionData.name}</h3>
                  <p>{faction.description}</p>
                  <blockquote>“{faction.motto}”</blockquote>
                  <div className={styles.factionAdvantage}>
                    <span>Forte contro</span>
                    <strong>{factions[factionData.strongAgainst].name}</strong>
                  </div>
                </article>
              )
            })}
          </div>

          <p className={styles.factionRule}>
            Il vantaggio di fazione assegna <strong>+1 ATK</strong> quando affronti la fazione contro
            cui sei forte. Il ciclo continua: Saggi → Brontoloni → Nostalgici → Smemorati → Saggi.
          </p>
        </section>

        <section className={styles.features} aria-labelledby='features-title'>
          <div className={styles.featuresIntro}>
            <p className={styles.sectionEyebrow}>La strategia si decide prima</p>
            <h2 id='features-title'>Prepara il mazzo. <em>Il resto è battaglia.</em></h2>
            <p>
              Scegli con cura chi mandare in campo. Quando una sfida viene accettata, il sistema
              mescola i mazzi e simula gli scontri: gli anziani attaccano contemporaneamente e i
              danni non si cancellano.
            </p>
            <div className={styles.battleSteps}>
              <div><strong>01</strong><span>Componi un mazzo da 15 a 20 anziani.</span></div>
              <div><strong>02</strong><span>Sfida un altro Direttore o accetta la sua richiesta.</span></div>
              <div><strong>03</strong><span>Segui ogni turno e scopri il risultato finale.</span></div>
            </div>
            <div className={styles.modeLabels}>
              <span className={styles.modeActive}>⚔ Rissa · Modalità base</span>
              <span className={styles.modeSoon}>💊 Acciacchi · Variante</span>
            </div>
            <small>
              Acciacchi è una modalità separata, con rimedi, imprevisti e cimeli. La modalità base
              resta sempre giocabile.
            </small>
          </div>
          <div className={styles.featuresImage}>
            <img src={getAsset('banners/rissa.png')} alt='Illustrazione della modalità Rissa' loading='lazy' />
            <span>Modalità base · Rissa</span>
          </div>
        </section>

        <section className={styles.collection} aria-labelledby='collection-title'>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionEyebrow}>Ogni carta ha una storia</p>
              <h2 id='collection-title'>Una collezione <em>da mettere in mostra.</em></h2>
            </div>
            <p className={styles.headingAside}>
              65 anziani, 4 fazioni e quattro livelli di rarità. Trova i tuoi preferiti e completa
              la raccolta.
            </p>
          </div>

          <div className={styles.cardShowcase}>
            {featuredCards.map((cardName) => {
              const cardNameLabel = cardName.replace('.png', '')

              return (
                <div className={styles.collectible} key={cardName}>
                  <img
                    src={getAsset(`cards/${cardName}`)}
                    alt={`Carta di ${cardNameLabel}`}
                    loading='lazy'
                  />
                </div>
              )
            })}
          </div>

          <div className={styles.rarityList}>
            {rarities.map((rarity) => (
              <div className={styles.rarityItem} key={rarity.id}>
                <span className={styles[rarity.id]} aria-hidden='true'>{rarity.symbol}</span>
                <strong>{rarity.name}</strong>
                <small>{rarity.count}</small>
              </div>
            ))}
          </div>

          <p className={styles.collectionNote}>
            Cerca per nome, filtra per fazione e rarità, ordina le carte e salva quelle che
            preferisci.
          </p>
        </section>

        <section className={styles.market} aria-labelledby='market-title'>
          <div className={styles.marketIntro}>
            <p className={styles.sectionEyebrow}>Gettoni, bustine e pazienza</p>
            <h2 id='market-title'>La prossima carta <em>potrebbe essere quella giusta.</em></h2>
            <p>
              Apri pacchetti, amplia la collezione e proponi scambi agli altri Direttori. I crediti
              si ottengono giocando e mantenendo la serie di accessi giornalieri.
            </p>
          </div>

          <div className={styles.packGrid}>
            {availablePacks.map((pack) => (
              <article className={styles.packCard} key={pack.id}>
                <img src={pack.image} alt={`Pacchetto ${pack.name}`} loading='lazy' />
                <div className={styles.packBody}>
                  <h3>{pack.name}</h3>
                  <strong>{pack.price.toLocaleString('it-IT')} crediti</strong>
                  <ul>
                    {pack.content.map((item) => (
                      <li key={item.label}>{item.label}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.marketFoot}>
            <span>Aprire · Collezionare · Scambiare</span>
            <span>Le probabilità di estrazione sono consultabili nel negozio.</span>
          </div>
        </section>

        <section className={styles.finalCta} aria-labelledby='final-cta-title'>
          <img src={getAsset('logos/logo.png')} alt='' loading='lazy' />
          <p className={styles.sectionEyebrow}>Le Terre Canute ti aspettano</p>
          <h2 id='final-cta-title'>La prossima leggenda <em>potresti essere tu.</em></h2>
          <p>
            Prendi le chiavi della tua Casa di Riposo. Il caso delle Cinque Dentiere è ancora aperto.
          </p>
          <Link to='/registrazione' className={styles.primaryButton}>
            Accedi o registrati <span aria-hidden='true'>↗</span>
          </Link>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <img src={getAsset('logos/logo.png')} alt='Wrinkle Wars' loading='lazy' />
          <span>The Elders · ITS ICT Piemonte</span>
        </div>

        <nav aria-label='Informazioni e assistenza'>
          <Link to='/informazioni'>Informazioni</Link>
          <Link to='/informazioni/faq'>FAQ</Link>
          <Link to='/informazioni/contatti'>Contatti</Link>
          <Link to='/informazioni/privacy-policy'>Privacy</Link>
          <Link to='/informazioni/cookie'>Cookie</Link>
          <Link to='/informazioni/glossario'>Glossario</Link>
        </nav>

        <small>© {new Date().getFullYear()} Wrinkle Wars</small>
      </footer>
    </div>
  )
}

export default Landing
