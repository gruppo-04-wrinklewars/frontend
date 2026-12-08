import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { dashboardService, shopService, getApiUrl } from '../../../../shared/services/api'
import { getAsset } from '../../../../shared/utils/getAsset'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import Modal from '../../../../shared/components/modal/Modal'
import styles from './Dashboard.module.css'

function Dashboard() {
  const [dashboard, setDashboard] = useState(null)
  const [inventory, setInventory] = useState([])
  const [openedCards, setOpenedCards] = useState(null)
  const [revealed, setRevealed] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const loadData = useCallback(async () => {
    const [data, packs] = await Promise.all([dashboardService.get(), shopService.inventory()])
    setDashboard(data)
    setInventory(packs)
  }, [])

  useEffect(() => {
    loadData()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [loadData])

  const openPack = async (pack) => {
    setError('')
    try {
      const cards = await shopService.open(pack.id)
      setOpenedCards(cards)
      setRevealed([])
      await loadData()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const reveal = (index) => setRevealed((current) => current.includes(index) ? current : [...current, index])

  const packNames = { MEMORIES: 'Ricordi', MEDALS: 'Medaglie', RELICS: 'Reliquie', DRAWER: 'Cassetto' }
  const packImages = { MEMORIES: 'packs/ricordi.png', MEDALS: 'packs/medaglie.png', RELICS: 'packs/reliquie.png', DRAWER: 'packs/cassetto.png' }

  return (
    <>
      <title>Dashboard · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />
      <HeadingPage title={dashboard?.user?.displayName ? `Bentornato, ${dashboard.user.displayName}` : 'Dashboard'} />
      {loading ? <p>Caricamento dashboard...</p> : dashboard && (
        <div className={styles.content}>
          <Section title='Pacchetti da aprire' icon='mazzi'>
            <ul className={styles.packs}>
              {inventory.map((pack) => (
                <li key={pack.id}>
                  <img src={pack.imageUrl ? getApiUrl(pack.imageUrl) : getAsset(packImages[pack.pack] || 'packs/ricordi.png')} alt='' width='100' />
                  <span>{pack.displayName || packNames[pack.pack] || pack.pack}</span>
                  <Button title='Apri pacchetto' size='medium' handleClick={() => openPack(pack)} />
                </li>
              ))}
              {!inventory.length && <li>Non hai pacchetti da aprire.</li>}
            </ul>
          </Section>

          <Section title='Accessi giornalieri' icon='calendario'>
            <ol className={styles.streak} aria-label='Accessi della settimana'>
              {(dashboard.weeklyAccess?.days || []).map((day) => (
                <li key={day.date} className={day.accessed ? 'text-h4' : ''}>
                  <span>{new Date(`${day.date}T12:00:00`).toLocaleDateString('it-IT', { weekday: 'short' })}</span>
                  <strong>{day.accessed ? '✓' : '·'}</strong>
                </li>
              ))}
            </ol>
            <div className={styles.data}>
              <div className={styles.box}>
                <Icon name='trofeo' size='xl' />
                <p className={styles.info}>
                  <span className={`text-h6 ${styles.label}`}>Migliore streak:</span>
                  <span className={`text-h4 ${styles.value}`}>{dashboard.bestStreak} giorni</span>
                </p>
              </div>
              <div className={`${styles.box} ${styles.reward}`}>
                <div className={styles.item}>
                  <Icon name='crediti' size='xl' />
                  <p className={styles.column}>
                    <span className={`text-h6 ${styles.label}`}>Crediti guadagnati oggi:</span>
                    <span className={`text-h4 ${styles.value}`}>+{dashboard.dailyCredits}</span>
                  </p>
                </div>
                <span className={styles.separator} />
                <div className={styles.item}>
                  <Icon name='battaglia' size='xl' />
                  <p className={styles.column}>
                    <span className={`text-h6 ${styles.label}`}>Partite premiate:</span>
                    <span className={`text-h4 ${styles.value}`}>{dashboard.rewardedMatchesToday} su {dashboard.maxRewardedMatches}</span>
                  </p>
                </div>
              </div>
            </div>
          </Section>

          <Section title='Ultime battaglie' icon='battaglia'>
            <ul className={styles.list}>
              {(dashboard.latestBattles || []).map((battle) => (
                <li key={battle.id}>
                  <Link to={`/partita/${battle.id}`}>
                    {battle.opponentName} · {battle.outcome} · {battle.playerHousePoints} - {battle.opponentHousePoints}
                  </Link>
                </li>
              ))}
              {!dashboard.latestBattles?.length && <li>Nessuna partita disputata.</li>}
            </ul>
          </Section>

          <Section title='Ultimi scambi' icon='scambi'>
            <ul className={styles.list}>
              {(dashboard.latestTrades || []).map((trade) => (
                <li key={trade.id}>
                  <Link to='/scambi'>{(trade.senderId === dashboard.user.id ? trade.recipientName : trade.senderName)} · {trade.status}</Link>
                </li>
              ))}
              {!dashboard.latestTrades?.length && <li>Nessuno scambio recente.</li>}
            </ul>
          </Section>
        </div>
      )}
      {error && <p role='alert'>{error}</p>}
      {openedCards && (
        <Modal title='Le carte del pacchetto' onClose={() => setOpenedCards(null)}>
          <div className={styles.packs}>
            {openedCards.map((card, index) => (
              <button key={card.id + '-' + index} onClick={() => reveal(index)} aria-label={`Mostra ${card.name}`}>
                <img
                  src={revealed.includes(index) ? (card.imageUrl ? getApiUrl(card.imageUrl) : getAsset('cards/retro.png')) : getAsset('cards/retro.png')}
                  alt={revealed.includes(index) ? card.name : 'Carta coperta'}
                  width='140'
                />
                {revealed.includes(index) && <strong>{card.name}</strong>}
              </button>
            ))}
          </div>
          <Button title='Scopri tutte' handleClick={() => setRevealed(openedCards.map((card, index) => index))} />
        </Modal>
      )}
    </>
  )
}
export default Dashboard
