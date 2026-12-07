import { Link } from 'react-router-dom'
import { getAsset } from '../../../../shared/utils/getAsset'
import styles from './Landing.module.css'


const highlights = 
[
  { title: 'Colleziona le carte', description: 'Apri i pacchetti, scopri personaggi irresistibili e amplia la tua collezione di Ricordi.', image: 'banners/acciacchi.png' },
  { title: 'Sfida gli avversari', description: 'Costruisci il tuo mazzo e mettiti alla prova nelle battaglie contro altri giocatori.', image: 'banners/rissa.png' },
  { title: 'Scambia e completa', description: 'Trova le carte che ti mancano e proponi scambi per completare la collezione.', image: 'banners/market.png' }
]


function Landing() {

  return (

    <div className={styles.page}>

      <title>Wrinkle Wars | Gioco di carte collezionabili</title>

      <meta
        name="description"
        content="Entra in Wrinkle Wars, il gioco di carte collezionabili ambientato nelle Terre Canute. Colleziona personaggi, crea mazzi, combatti e scambia carte."
      />

      <link
        rel="canonical"
        href="https://DOMINIO-DA-DEFINIRE.it/"
      />

      <meta property="og:type" content="website"/>
      <meta property="og:locale" content="it_IT" />
      <meta property="og:site_name" content="Wrinkle Wars"/>
      <meta property="og:title" content="Wrinkle Wars | Gioco di carte collezionabili"/>
      <meta property="og:description" content="Entra in Wrinkle Wars, colleziona personaggi, crea mazzi, combatti e scambia carte."/>

      <meta
        property="og:url"
        content="https://DOMINIO-DA-DEFINIRE.it/"
      />

      <meta
        property="og:image"
        content="https://DOMINIO-DA-DEFINIRE.it/PERCORSO-IMMAGINE-ANTEPRIMA"
      />

      <header className={styles.header}>
        <Link to='/' className={styles.brand}><img src={getAsset('logos/logo.png')} alt='Wrinkle Wars' /></Link>
        <nav className={styles.nav} aria-label='Navigazione principale'>
          <a href='#come-funziona' className={styles.navLink}>Come funziona</a>
          <Link to='/accesso' className={styles.login}>Accedi</Link>
          <Link to='/registrazione' className={styles.button}>Gioca ora</Link>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby='landing-title'>
          <img className={styles.heroIllustration} src={getAsset('banners/panorama.png')} alt='' />
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>Il gioco di carte collezionabili più irriverente</span>
            <h1 id='landing-title'>La battaglia degli anziani è appena iniziata.</h1>
            <p>Colleziona personaggi indimenticabili, prepara il tuo mazzo e dimostra chi comanda in Wrinkle Wars.</p>
            <div className={styles.actions}>
              <Link to='/registrazione' className={styles.button}>Inizia a giocare</Link>
              <a href='#come-funziona' className={styles.secondaryButton}>Scopri il gioco</a>
            </div>
          </div>
        </section>
        <section className={styles.intro} id='come-funziona' aria-labelledby='intro-title'>
          <h2 id='intro-title'>Colleziona. Combatti. Scambia.</h2>
          <p>Ogni carta racconta una storia. Scopri i pacchetti, affronta le sfide e costruisci la tua strategia.</p>
          <div className={styles.features}>
            {highlights.map(item => (
              <article className={styles.feature} key={item.title}>
                <img src={getAsset(item.image)} alt='' loading='lazy' />
                <div className={styles.featureBody}><h3>{item.title}</h3><p>{item.description}</p></div>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.packSection} aria-labelledby='pack-title'>
          <img src={getAsset('packs/ricordi.png')} alt='Pacchetto Ricordi' loading='lazy' />
          <div>
            <h2 id='pack-title'>Ogni pacchetto può cambiare tutto.</h2>
            <p>Scopri nuove carte, trova i tuoi preferiti e prepara il mazzo per la prossima battaglia.</p>
            <Link to='/registrazione' className={styles.button}>Crea il tuo account</Link>
          </div>
        </section>
        <section className={styles.finalCta}>
          <h2>Pronto a entrare in battaglia?</h2>
          <p>La prossima leggenda di Wrinkle Wars potresti essere tu.</p>
          <Link to='/registrazione' className={styles.button}>Registrati gratis</Link>
        </section>
      </main>

      <footer className={styles.footer}>
        <Link to='/'>Wrinkle Wars</Link>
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
