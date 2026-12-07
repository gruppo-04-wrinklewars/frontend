import { getAsset } from '../../../../shared/utils/getAsset'
import { useContext } from 'react'
import { UserContext } from '../../../../shared/context/UserContext'
import { packs } from '../../../../shared/data/packs'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import PackCard from '../../components/packcard/PackCard'
import styles from './Shop.module.css'


/**
 * Negozio: banner dell'offerta stagionale e pacchetti acquistabili con i crediti.
 * Il bottone è disattivato se i crediti non bastano; l'acquisto verrà collegato alle API.
 */


function Shop() {

  const { user } = useContext(UserContext)

  const getState = (pack) => {
    if (pack.soon) return 'soon'
    return user.credits >= pack.price ? 'available' : 'unavailable'
  }

  return (
    <>
      <title>Negozio · Wrinkle Wars</title>
      <meta name='description' content='Acquista le bustine di Wrinkle Wars: Ricordi, Medaglie e Reliquie.' />
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='Negozio' />

      <div className={styles.content}>

        <img
          className={styles.banner}
          src={getAsset('banners/market.png')}
          alt='Offerta stagionale del Negozio'
        />

        <section aria-labelledby='packs-title'>
          <h2 id='packs-title' className='visually-hidden'>Pacchetti</h2>
          <ul className={styles.packs}>
            {packs.map((pack) => (
              <PackCard key={pack.id} pack={pack} state={getState(pack)} />
            ))}
          </ul>
        </section>

      </div>
    </>
  )
}

export default Shop
