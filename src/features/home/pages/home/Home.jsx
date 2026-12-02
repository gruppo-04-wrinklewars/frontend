import { useContext, useState } from 'react'
import { UserContext } from '../../../../shared/context/UserContext'
import { packs } from '../../../../shared/data/packs'
import { battleHistory } from '../../../../shared/data/battles'
import { tradeHistory } from '../../../../shared/data/trades'
import { packsToOpen, week, dailyStats } from '../../data/home'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Icon from '../../../../shared/components/icon/Icon'
import ResumeBattle from '../../../../shared/components/resumes/resumebattle/ResumeBattle'
import ResumeTrade from '../../../../shared/components/resumes/resumetrade/ResumeTrade'
import PackToOpen from '../../components/packtoopen/PackToOpen'
import Day from '../../components/day/Day'
import OpenPackModal from '../../components/openpackmodal/OpenPackModal'
import styles from './Home.module.css'


/**
 * Home: pacchetti da aprire, accessi giornalieri, ultime battaglie e ultimi scambi.
 */
function Home() {

  const { user } = useContext(UserContext)
  const [openedPack, setOpenedPack] = useState(null)

  return (
    <>
      <title>Home · Wrinkle Wars</title>

      <HeadingPage title={`Bentornato, ${user.firstName}`} />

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
                  handleOpen={() => setOpenedPack(pack)}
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

export default Home
