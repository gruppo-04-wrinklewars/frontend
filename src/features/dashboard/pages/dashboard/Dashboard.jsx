import { useContext, useEffect, useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import { UserContext } from '../../../../shared/context/Context'
import { cardView } from '../../../../shared/utils/cardView'
import { matchView, tradeView } from '../../../../shared/utils/activityView'
import { dashboardService } from '../../services/dashboardService'
import { shopService } from '../../../shop/services/shopService'
import { packView } from '../../../shop/services/packView'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Icon from '../../../../shared/components/icon/Icon'
import ResumeBattle from '../../../../shared/components/resumes/resumebattle/ResumeBattle'
import ResumeTrade from '../../../../shared/components/resumes/resumetrade/ResumeTrade'
import PackToOpen from '../../components/packtoopen/PackToOpen'
import Day from '../../components/day/Day'
import OpenPackModal from '../../components/openpackmodal/OpenPackModal'
import styles from './Dashboard.module.css'


function Dashboard() {

  const { user, setUser } = useContext(UserContext)
  const [data, setData] = useState(null)
  const [packs, setPacks] = useState([])
  const [inventory, setInventory] = useState([])
  const [openedPack, setOpenedPack] = useState(null)
  const [opening, setOpening] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([dashboardService.get(), shopService.inventory(), shopService.packs()])
      .then(([dashboard, purchases, catalog]) => {
        if (!active) return
        setData(dashboard)
        setUser(dashboard.user)
        setInventory(purchases)
        setPacks(catalog.map(packView))
      })
      .catch((failure) => { if (active) setError(failure.message) })
    return () => { active = false }
  }, [setUser])

  const openPack = async (pack, purchase) => {
    if (opening || !purchase) return
    setOpening(true)
    setError('')
    try {
      const cards = await shopService.open(purchase.id)
      setInventory((current) => current.filter((item) => item.id !== purchase.id))
      setOpenedPack({ ...pack, cards: cards.map(cardView) })
    } catch (failure) {
      setError(failure.message)
    } finally {
      setOpening(false)
    }
  }

  const days = data?.weeklyAccess?.days || []
  const week = days.map((item, index) => {
    const day = new Date(item.date + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'short' })
    const state = item.accessed ? (days[index + 1]?.accessed ? 'done' : 'streak') : 'todo'
    return { day, state, line: state === 'done' ? 'full' : state === 'streak' ? 'half' : 'empty' }
  })
  const dailyStats = {
    bestStreak: data?.bestStreak ?? 0,
    dailyCredits: data?.dailyCredits ?? 0,
    rewardedGames: data?.rewardedMatchesToday ?? 0,
    maxRewardedGames: data?.maxRewardedMatches ?? 3,
  }
  const battleHistory = (data?.latestBattles || []).map(matchView)
  const tradeHistory = (data?.latestTrades || []).map((trade) => tradeView(trade, user.id))

  return (
    <>
      <title>Dashboard · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title={`Bentornato, ${user.firstName || user.nickname}`} />

      <div className={styles.content}>

        <Section title='Pacchetti da aprire' icon='mazzi'>
          <ul className={styles.packs}>
            {packs.map((pack) => {
              const purchases = inventory.filter((item) => item.packId === pack.id || item.pack === pack.code)
              return (
                <PackToOpen
                  key={pack.id}
                  pack={pack}
                  count={purchases.length}
                  disabled={opening || !purchases.length}
                  handleOpen={() => openPack(pack, purchases[0])}
                />
              )
            })}
          </ul>
        </Section>

        <Section title='Accessi giornalieri' icon='calendario'>
          <ol className={styles.streak} aria-label='Accessi di questa settimana'>
            {week.map((item) => (
              <Day key={item.day} day={item.day} state={item.state} line={item.line} />
            ))}
          </ol>
          <div className={styles.data}>
            <div className={styles.box}>
              <Icon name='trofeo' size='xl' />
              <p className={styles.info}>
                <span className={`text-h6 ${styles.label}`}>Migliore streak : </span>
                <span className={`text-h4 ${styles.value}`}>{dailyStats.bestStreak} giorni</span>
              </p>
            </div>
            <div className={`${styles.box} ${styles.reward}`}>
              <div className={styles.item}>
                <Icon name='crediti' size='xl' />
                <p className={styles.column}>
                  <span className={`text-h6 ${styles.label}`}>Ricompensa giornaliera :</span>
                  <span className={`text-h4 ${styles.value}`}>+{dailyStats.dailyCredits} Crediti</span>
                </p>
              </div>
              <span className={styles.separator} />
              <div className={styles.item}>
                <Icon name='battaglia' size='xl' />
                <p className={styles.column}>
                  <span className={`text-h6 ${styles.label}`}>Partite premiate :</span>
                  <span className={`text-h4 ${styles.value}`}>{dailyStats.rewardedGames} su {dailyStats.maxRewardedGames}</span>
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section title='Ultime battaglie' icon='battaglia'>
          <ul className={styles.list}>
            {battleHistory.map((battle) => (
              <ResumeBattle key={battle.id} battle={battle} />
            ))}
          </ul>
        </Section>

        <Section title='Ultimi scambi' icon='scambi'>
          <ul className={`${styles.list} ${styles.trades}`}>
            {tradeHistory.map((trade) => (
              <ResumeTrade key={trade.id} trade={trade} />
            ))}
          </ul>
        </Section>

      </div>

      {error && <FeedbackNotice message={error} floating onDismiss={() => setError('')} />}
      {openedPack && <OpenPackModal pack={openedPack} onClose={() => setOpenedPack(null)} />}
    </>
  )
}

export default Dashboard
