import { getAsset } from '../../../../shared/utils/getAsset'
import { useContext, useEffect, useRef, useState } from 'react'
import { api } from '../../../../shared/services/api'
import { packView } from '../../../../shared/services/viewModels'
import { UserContext } from '../../../../shared/context/UserContext'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import PackCard from '../../components/packcard/PackCard'
import styles from './Shop.module.css'


/** Original UI component connected to live data and actions. */


function Shop() {

  const { user, refreshUser } = useContext(UserContext)
  const [packs, setPacks] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  useEffect(() => { let active = true; api('/packs').then(items => { if (active) setPacks(items.map(packView)) }).catch(e => { if (active) setError(e.message) }); return () => { active = false } }, [])
  const buy = async pack => {
    if (lock.current || pack.soon || user.credits < pack.price) return
    lock.current = true; setBusy(true); setError('')
    try { await api('/packs/' + pack.id + '/buy', 'POST'); await refreshUser() }
    catch (error) { setError(error.message) } finally { lock.current = false; setBusy(false) }
  }

  const getState = (pack) => {
    if (pack.soon) return 'soon'
    if (busy) return 'unavailable'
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

        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <section aria-labelledby='packs-title'>
          <h2 id='packs-title' className='visually-hidden'>Pacchetti</h2>
          <ul className={styles.packs}>
            {packs.map((pack) => (
              <PackCard key={pack.id} pack={pack} state={getState(pack)} handleBuy={() => buy(pack)} />
            ))}
          </ul>
        </section>

      </div>
    </>
  )
}

export default Shop
