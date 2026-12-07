import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { getAsset } from '../../../../shared/utils/getAsset'
import { factions } from '../../../../shared/data/factions'
import { packs } from '../../../../shared/data/packs'
import styles from './Landing.module.css'


const chapters = [
  {
    number: '01',
    title: 'Le Terre Canute',
    text: 'Tra la collina e il fiume, la vita scorre lenta tra il Bar Sport, le panchine del Parco dei Tigli e le partite a briscola. Da generazioni, la pace e minestra tiene unite le compagnie.',
    note: 'Un equilibrio fragile, custodito da una teca.',
    image: 'banners/panorama.png',
    imageAlt: 'Panorama delle Terre Canute',
  },
  {
    number: '02',
    title: 'La Teca del Circolo',
    text: 'Nel salone del Circolo del Tramonto riposavano le Cinque Dentiere di Diamante. Finché brillavano insieme, le Terre Canute restavano in pace.',
    note: 'Cinque reliquie. Una sola teca.',
    image: 'banners/heading.png',
    imageAlt: 'Illustrazione del mondo di Wrinkle Wars',
  },
  {
    number: '03',
    title: 'La Notte della Tombola',
    text: 'Durante una serata al Circolo salta la luce. Quando torna, la teca è aperta e i cinque cuscini di velluto sono vuoti. Sul posto restano una briciola, un bottone, un fazzoletto e un sacchetto del pane.',
    note: 'Gli indizi portano a tutti. O a nessuno.',
    image: 'banners/banner.png',
    imageAlt: 'Scena illustrata di Wrinkle Wars',
  },
  {
    number: '04',
    title: 'Il Grande Interrogatorio',
    text: 'Le quattro compagnie si accusano a vicenda. I Saggi puntano il dito contro i Brontoloni, i Brontoloni contro i Nostalgici, i Nostalgici contro gli Smemorati e gli Smemorati contro i Saggi.',
    note: 'Un cerchio di accuse. Nessuna confessione.',
    image: 'banners/market.png',
    imageAlt: 'Illustrazione delle Terre Canute',
  },
  {
    number: '05',
    title: 'Le Guerre delle Rughe',
    text: 'La ricerca delle dentiere diventa un’indagine, poi una discussione e infine una guerra. Ogni compagnia si fortifica nella propria Casa di Riposo.',
    note: 'Ora sei tu a dirigere una Casa.',
    image: 'banners/rissa.png',
    imageAlt: 'Illustrazione della modalità Rissa',
  },
]

const factionDetails = [
  { id: 'saggi', icon: '🦉', description: 'Parlano piano e hanno un proverbio per ogni occasione.', motto: 'Piano piano si va lontano.' },
  { id: 'brontoloni', icon: '😤', description: 'Brontolano sul pane, sul tempo e sulle mezze stagioni.', motto: 'Non ci sono più le mezze stagioni!' },
  { id: 'nostalgici', icon: '📼', description: 'Custodiscono fotografie, dischi e ricordi di un tempo.', motto: 'Ai miei tempi...' },
  { id: 'smemorati', icon: '💭', description: 'Entrano al Bar Sport ogni mattina come fosse la prima volta.', motto: 'Scusi, ci conosciamo?' },
]

const features = [
  { number: '01', title: 'Componi i tuoi mazzi', text: 'Scegli da 15 a 20 anziani, rispetta i limiti di copie, fazioni e rarità e trova il giusto equilibrio tra attacco e difesa.', icon: '🃏' },
  { number: '02', title: 'Affronta una sfida', text: 'Lancia una sfida o accettane una ricevuta. Il sistema simula gli scontri e rende consultabile il risultato turno per turno.', icon: '⚔️' },
  { number: '03', title: 'Scambia con gli altri', text: 'Proponi scambi di sole carte, scegliendo cosa offrire e cosa chiedere. Lo scambio si conclude solo con l’accettazione.', icon: '🔁' },
  { number: '04', title: 'Segui la tua collezione', text: 'Consulta le carte possedute, cercale, filtrale, ordinalele e aggiungi le preferite.', icon: '📚' },
]

const rarities = [
  { name: 'Porcellana', count: '30 carte', symbol: '⚪', className: 'porcelain' },
  { name: 'Argento', count: '20 carte', symbol: '🥈', className: 'silver' },
  { name: 'Oro', count: '10 carte', symbol: '🥇', className: 'gold' },
  { name: 'Diamante', count: '5 carte', symbol: '💎', className: 'diamond' },
]


function Landing() {
  const storyTrack = useRef(null)

  const scrollStory = (direction) => {
    if (!storyTrack.current) return
    storyTrack.current.scrollBy({
      left: direction * storyTrack.current.clientWidth * 0.78,
      behavior: 'smooth',
    })
  }

  return (
    <div className={styles.page}>
      <title>Wrinkle Wars | Le Guerre delle Rughe</title>
      <meta name='description' content='Entra nelle Terre Canute: colleziona anziani, componi i tuoi mazzi, affronta sfide e indaga sul mistero delle Cinque Dentiere.' />
      <meta name='robots' content='index, follow' />

      <main>
        <section className={styles.hero} aria-labelledby='landing-title'>
          <img className={styles.heroImage} src={getAsset('banners/panorama.png')} alt='' fetchPriority='high' />
          <div className={styles.heroShade} />
          <div className={styles.heroContent}>
            <img className={styles.logo} src={getAsset('logos/logo.png')} alt='Wrinkle Wars' />
            <p className={styles.heroEyebrow}>The Elders · Gioco di carte collezionabili</p>
            <h1 id='landing-title'>La guerra delle rughe<br /><span>è appena iniziata.</span></h1>
            <p className={styles.heroText}>Cinque dentiere scomparse. Quattro compagnie in guerra. Una Casa di Riposo da difendere. Le Terre Canute aspettano il loro prossimo Direttore.</p>
            <Link to='/accesso' className={styles.cta}>Accedi o registrati <span aria-hidden='true'>↗</span></Link>
            <div className={styles.heroFootnote}><span /> Nessuna dentiera è stata maltrattata. Probabilmente.</div>
          </div>
          <div className={styles.heroStamp} aria-hidden='true'><span>LE TERRE</span><strong>CANUTE</strong><small>DAL CIRCOLO DEL TRAMONTO</small></div>
          <a className={styles.scrollCue} href='#mondo' aria-label='Scopri il mondo di Wrinkle Wars'>SCOPRI IL MONDO <span>↓</span></a>
        </section>

        <section className={styles.intro} id='mondo' aria-labelledby='intro-title'>
          <div className={styles.sectionKicker}><span>Benvenuto alle</span><i /></div>
          <h2 id='intro-title'>Terre Canute</h2>
          <p className={styles.introLead}>Un gioco di carte collezionabili digitale, ambientato in un mondo dove l’età è un grado, la memoria è facoltativa e una partita a briscola può diventare una questione di Stato.</p>
          <div className={styles.introStats}>
            <div><strong>65</strong><span>anziani da collezionare</span></div>
            <i />
            <div><strong>4</strong><span>compagnie rivali</span></div>
            <i />
            <div><strong>15</strong><span>carte consumabili</span></div>
          </div>
        </section>

        <section className={styles.lore} aria-labelledby='lore-title'>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>Un caso ancora aperto</p>
              <h2 id='lore-title'>Il Mistero delle<br /><em>Cinque Dentiere</em></h2>
            </div>
            <p className={styles.headingAside}>Le cronache sono state raccolte da Ernesto, 89 anni. Testimone chiave, per sua stessa ammissione poco affidabile.</p>
          </div>

          <div className={styles.quote}><span>“</span><p>Io c’ero. Cioè, ero lì vicino. Cioè, mi hanno detto che c’ero.</p><small>ERNESTO · TESTIMONE CHIAVE</small></div>

          <div className={styles.storyControls}>
            <span>LE CRONACHE <b>·</b> SCORRI PER ESPLORARE</span>
            <div>
              <button type='button' onClick={() => scrollStory(-1)} aria-label='Capitolo precedente'>←</button>
              <button type='button' onClick={() => scrollStory(1)} aria-label='Capitolo successivo'>→</button>
            </div>
          </div>
          <div className={styles.storyTrack} ref={storyTrack} tabIndex='0' aria-label='Capitoli della storia di Wrinkle Wars'>
            {chapters.map((chapter) => (
              <article className={styles.storyCard} key={chapter.number}>
                <div className={styles.storyImageWrap}>
                  <img src={getAsset(chapter.image)} alt={chapter.imageAlt} loading='lazy' />
                  <span className={styles.chapterNumber}>CAP. {chapter.number}</span>
                </div>
                <div className={styles.storyBody}>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>
                  <strong>{chapter.note}</strong>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.storyEndnote}>Epilogo ancora da scrivere. Ernesto, naturalmente, ha già una versione dei fatti.</div>
        </section>

        <section className={styles.factions} aria-labelledby='factions-title'>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>Quattro compagnie · Un solo equilibrio</p>
              <h2 id='factions-title'>Da che parte<br /><em>stai?</em></h2>
            </div>
            <p className={styles.headingAside}>Ogni anziano appartiene a una fazione. Il vantaggio giusto può cambiare le sorti dello scontro.</p>
          </div>
          <div className={styles.factionGrid}>
            {factionDetails.map((faction) => {
              const data = factions[faction.id]
              return (
                <article className={styles.factionCard} key={faction.id}>
                  <span className={styles.factionIcon} aria-hidden='true'>{faction.icon}</span>
                  <h3>{data.name}</h3>
                  <p>{faction.description}</p>
                  <blockquote>“{faction.motto}”</blockquote>
                  <div className={styles.factionAdvantage}>
                    <span>FORTE CONTRO</span>
                    <strong>{factions[data.strongAgainst].name}</strong>
                  </div>
                </article>
              )
            })}
          </div>
          <p className={styles.factionRule}>Il vantaggio di fazione assegna <strong>+1 ATK</strong> quando affronti la fazione contro cui sei forte. Il ciclo continua: Saggi → Brontoloni → Nostalgici → Smemorati → Saggi.</p>
        </section>

        <section className={styles.battle} aria-labelledby='battle-title'>
          <div className={styles.battleImage}>
            <img src={getAsset('banners/rissa.png')} alt='Illustrazione della modalità Rissa' loading='lazy' />
            <span className={styles.imageLabel}>MODALITÀ BASE · RISSA</span>
          </div>
          <div className={styles.battleContent}>
            <p className={styles.kicker}>La strategia si decide prima</p>
            <h2 id='battle-title'>Tu prepara il mazzo.<br /><em>Al resto pensano loro.</em></h2>
            <p>Componi la tua squadra e scegli con cura chi mandare in campo. Quando la sfida viene accettata, il sistema mescola i mazzi e simula gli scontri: gli anziani attaccano contemporaneamente e i danni non si cancellano.</p>
            <div className={styles.battleSteps}>
              <div><b>01</b><span><strong>Componi</strong> un mazzo da 15 a 20 anziani.</span></div>
              <div><b>02</b><span><strong>Sfida</strong> un altro Direttore o accetta la sua richiesta.</span></div>
              <div><b>03</b><span><strong>Segui</strong> ogni round e scopri il risultato finale.</span></div>
            </div>
            <div className={styles.battleModes}>
              <span className={styles.modeActive}>⚔ Rissa · Modalità base</span>
              <span className={styles.modeSoon}>💊 Acciacchi · Variante</span>
            </div>
            <small>La modalità Acciacchi è una variante separata con rimedi, imprevisti e cimeli.</small>
          </div>
        </section>

        <section className={styles.collection} aria-labelledby='collection-title'>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.kicker}>Ogni carta ha una storia</p>
              <h2 id='collection-title'>Una collezione<br /><em>da mettere in mostra.</em></h2>
            </div>
            <p className={styles.headingAside}>65 anziani, 4 fazioni e quattro livelli di rarità. Trova i tuoi preferiti e completa la raccolta.</p>
          </div>
          <div className={styles.cardShowcase}>
            {['Gustavo.png', 'Pia.png', 'Osvaldo.png', 'Berta.png', 'Fiorenzo.png'].map((name, index) => (
              <div className={styles.collectible} key={name} style={{ '--card-index': index }}>
                <img src={getAsset(`cards/${name}`)} alt={name.replace('.png', '')} loading='lazy' />
              </div>
            ))}
          </div>
          <div className={styles.rarityList}>
            {rarities.map((rarity) => (
              <div className={styles.rarityItem} key={rarity.name}>
                <span className={styles[rarity.className]}>{rarity.symbol}</span>
                <strong>{rarity.name}</strong>
                <small>{rarity.count}</small>
              </div>
            ))}
          </div>
          <p className={styles.collectionNote}>Cerca per nome, filtra per fazione e rarità, ordina le carte e salva quelle che preferisci.</p>
        </section>

        <section className={styles.market} aria-labelledby='market-title'>
          <div className={styles.marketIntro}>
            <p className={styles.kicker}>Gettoni, bustine e pazienza</p>
            <h2 id='market-title'>La prossima carta<br /><em>potrebbe essere quella giusta.</em></h2>
            <p>Apri pacchetti, amplia la collezione e proponi scambi agli altri Direttori. I crediti si ottengono giocando e mantenendo la serie di accessi giornalieri.</p>
          </div>
          <div className={styles.packGrid}>
            {packs.filter((pack) => pack.id !== 'cassetto').map((pack) => (
              <article className={styles.packCard} key={pack.id}>
                <img src={pack.image} alt={`Pacchetto ${pack.name}`} loading='lazy' />
                <div><h3>{pack.name}</h3><span>{pack.price.toLocaleString('it-IT')} crediti</span></div>
              </article>
            ))}
          </div>
          <div className={styles.marketFoot}>
            <span>APRIRE · COLLEZIONARE · SCAMBIARE</span>
            <span>Le probabilità di estrazione sono consultabili nel negozio.</span>
          </div>
        </section>

        <section className={styles.finalCta}>
          <img src={getAsset('logos/logo.png')} alt='' loading='lazy' />
          <p className={styles.kicker}>Le Terre Canute ti aspettano</p>
          <h2>La prossima leggenda<br /><em>potresti essere tu.</em></h2>
          <p>Prendi le chiavi della tua Casa di Riposo. Il caso delle Cinque Dentiere è ancora aperto.</p>
          <Link to='/accesso' className={styles.cta}>Accedi o registrati <span aria-hidden='true'>↗</span></Link>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <img src={getAsset('logos/logo.png')} alt='Wrinkle Wars' loading='lazy' />
          <span>THE ELDERS · ITS ICT PIEMONTE</span>
        </div>
        <nav aria-label='Informazioni e assistenza'>
          <Link to='/informazioni'>Informazioni</Link>
          <Link to='/informazioni/faq'>FAQ</Link>
          <Link to='/informazioni/contatti'>Contatti</Link>
          <Link to='/informazioni/privacy-policy'>Privacy</Link>
          <Link to='/informazioni/cookie'>Cookie</Link>
        </nav>
        <small>© {new Date().getFullYear()} Wrinkle Wars</small>
      </footer>
    </div>
  )
}

export default Landing
