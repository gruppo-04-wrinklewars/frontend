import { getAsset } from '../../../../shared/utils/getAsset'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { useContext, useEffect, useState } from 'react'
import { UserContext } from '../../../../shared/context/Context'
import { shopService } from '../../services/shopService'
import { packView } from '../../services/packView'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import PackCard from '../../components/packcard/PackCard'
import styles from './Shop.module.css'


function Shop() {
  const { user, setUser } = useContext(UserContext)
  const [packs, setPacks] = useState([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [buying, setBuying] = useState(false)

  useEffect(() => {
    shopService.packs()
      .then((items) => setPacks(items.map(packView)))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  const buy = async (pack) => {
    if (buying) return
    setError('')
    setMessage('')
    setBuying(true)
    try {
      const purchase = await shopService.buy(pack.id)
      setUser({ ...user, credits: purchase.credits })
      setMessage(`Pacchetto ${pack.name} acquistato. Lo trovi nella Dashboard.`)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setBuying(false)
    }
  }

  const getState = (pack) => {
    if (pack.soon) return 'soon'
    if (buying) return 'unavailable'
    return (user?.credits || 0) >= pack.price ? 'available' : 'unavailable'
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
          {loading && <p role='status'>Caricamento pacchetti…</p>}
          {error && <FeedbackNotice message={error} />}
          {message && <p role='status'>{message}</p>}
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
