import { useContext, useEffect, useState } from 'react'
import { getAsset } from '../../../../shared/utils/getAsset'
import { UserContext } from '../../../../shared/context/UserContext'
import { shopService, profileService, getApiUrl } from '../../../../shared/services/api'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import PackCard from '../../components/packcard/PackCard'
import styles from './Shop.module.css'

const packAssets = {
  MEMORIES: 'packs/ricordi.png',
  MEDALS: 'packs/medaglie.png',
  RELICS: 'packs/reliquie.png',
  DRAWER: 'packs/cassetto.png',
}
const rarityIcons = {
  PORCELAIN: 'porcellana',
  SILVER: 'argento',
  GOLD: 'oro',
  DIAMOND: 'diamante',
}

function Shop() {
  const { user, setUser } = useContext(UserContext)
  const [packs, setPacks] = useState([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    shopService.packs()
      .then((items) => setPacks(items.map((pack) => ({
        ...pack,
        name: pack.displayName || ({ MEMORIES: 'Ricordi', MEDALS: 'Medaglie', RELICS: 'Reliquie', DRAWER: 'Cassetto' }[pack.code] || pack.code),
        image: pack.imageUrl ? getApiUrl(pack.imageUrl) : getAsset(packAssets[pack.code] || 'packs/ricordi.png'),
        content: (pack.content || []).map((item) => ({
          icon: rarityIcons[item.kind] || 'pillola',
          label: `${item.count} ${item.kind}`,
        })),
        soon: !pack.enabled,
      }))))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  const buy = async (pack) => {
    setError('')
    setMessage('')
    try {
      await shopService.buy(pack.id)
      const current = await profileService.get()
      setUser(current)
      setMessage(`Pacchetto ${pack.name} acquistato. Lo trovi nella Dashboard.`)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const getState = (pack) => {
    if (pack.soon) return 'soon'
    return (user?.credits || 0) >= pack.price ? 'available' : 'unavailable'
  }

  return (
    <>
      <title>Negozio · Wrinkle Wars</title>
      <meta name='description' content='Acquista le bustine di Wrinkle Wars: Ricordi, Medaglie e Reliquie.' />
      <meta name='robots' content='noindex, nofollow' />
      <HeadingPage title='Negozio' />
      <div className={styles.content}>
        <img className={styles.banner} src={getAsset('banners/market.png')} alt='Offerta stagionale del Negozio' />
        <section aria-labelledby='packs-title'>
          <h2 id='packs-title' className='visually-hidden'>Pacchetti</h2>
          {loading ? <p>Caricamento pacchetti...</p> : (
            <ul className={styles.packs}>
              {packs.map((pack) => (
                <PackCard key={pack.id} pack={pack} state={getState(pack)} handleBuy={() => buy(pack)} />
              ))}
            </ul>
          )}
        </section>
      </div>
      {error && <p role='alert'>{error}</p>}
      {message && <p role='status'>{message}</p>}
    </>
  )
}
export default Shop
