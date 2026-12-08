import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { api } from '../../../../shared/services/api'
import { packView, cardView, battleView, tradeView, weekView } from '../../../../shared/services/viewModels'
import { UserContext } from '../../../../shared/context/UserContext'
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

  const { user, refreshUser } = useContext(UserContext)
  const [openedPack, setOpenedPack] = useState(null)
  const [data, setData] = useState(null)
  const [inventory, setInventory] = useState([])
  const [packs, setPacks] = useState([])
  const [error, setError] = useState('')
  const lock = useRef(false)
  const [busy, setBusy] = useState(false)
  const fetchData = useCallback(() => Promise.all([api('/dashboard'), api('/inventory/packs'), api('/packs')]), [])
  const apply = useCallback(([dashboard, owned, catalog]) => { setData(dashboard); setInventory(owned.filter(p => p.status === 'UNOPENED')); setPacks(catalog.map(packView)) }, [])
  useEffect(() => { let active = true; fetchData().then(result => { if (active) apply(result) }).catch(e => { if (active) setError(e.message) }); return () => { active = false } }, [fetchData, apply])
  const open = async pack => {
    const purchase = inventory.find(p => p.packId === pack.id)
    if (!purchase || lock.current) return
    lock.current = true; setBusy(true); setError('')
    try { const cards = await api('/inventory/packs/' + purchase.id + '/open', 'POST'); setOpenedPack({ ...pack, cards: cards.map(cardView) }); setInventory(current => current.filter(p => p.id !== purchase.id)); apply(await fetchData()); await refreshUser() }
    catch (error) { setError(error.message) } finally { lock.current = false; setBusy(false) }
  }
  const packsToOpen = packs.map(p => ({ id: p.id, count: inventory.filter(i => i.packId === p.id).length }))
  const week = weekView(data?.weeklyAccess)
  const dailyStats = { bestStreak: data?.bestStreak ?? '—', dailyCredits: data?.dailyCredits ?? '—', rewardedGames: data?.rewardedMatchesToday ?? '—', maxRewardedGames: data?.maxRewardedMatches ?? '—' }
  const battleHistory = (data?.latestBattles || []).map(battleView)
  const tradeHistory = (data?.latestTrades || []).filter(t => !['PENDING','COUNTER_OFFERED'].includes(t.status)).map(t => tradeView(t, user.id))

  return (
    <>
      <title>Dashboard · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title={`Bentornato, ${user.firstName}`} />

      {error && <p role='alert' className='text-body-big'>{error}</p>}
      <div className={styles.content}>

        <Section title='Pacchetti da aprire' icon='mazzi'>
          <ul className={styles.packs}>
            {packsToOpen.map((item) => {
              const pack = packs.find((p) => p.id === item.id)
              return (
                <PackToOpen
                  key={pack.id}
                  pack={pack}
                  count={item.count}
                  disabled={busy || item.count === 0}
                  handleOpen={() => open(pack)}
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
          <ul className={styles.list}>
            {tradeHistory.map((trade) => (
              <ResumeTrade key={trade.id} trade={trade} />
            ))}
          </ul>
        </Section>

      </div>

      {openedPack && <OpenPackModal pack={openedPack} onClose={() => setOpenedPack(null)} />}
    </>
  )
}

export default Dashboard
