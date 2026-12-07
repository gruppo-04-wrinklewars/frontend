import { getAsset } from '../../../../shared/utils/getAsset'
import { useState } from 'react'
import { decks } from '../../../../shared/data/decks'
import { sentBattles, receivedBattles, battleHistory } from '../../../../shared/data/battles'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import HeadingSection from '../../../../shared/components/headingsection/HeadingSection'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import ResumeBattle from '../../../../shared/components/resumes/resumebattle/ResumeBattle'
import DeckCarousel from '../../components/deckcarousel/DeckCarousel'
import BattleTile from '../../components/battletile/BattleTile'
import AcceptChallengeModal from '../../components/acceptchallengemodal/AcceptChallengeModal'
import styles from './Battle.module.css'


/**
 * Battaglia: lancio di una sfida (modalità, mazzo, avversario),
 * sfide in corso inviate e ricevute, ultime battaglie.
 * L'invio e l'accettazione delle sfide verranno collegati alle API.
 */


function Battle() {

  const [mode, setMode] = useState('rissa')
  const [selectedDeck, setSelectedDeck] = useState(null)
  const [list, setList] = useState('sent')
  const [openedBattle, setOpenedBattle] = useState(null)

  return (
    <>
      <title>Battaglia · Wrinkle Wars</title>
      <meta name='robots' content='noindex, nofollow' />

      <HeadingPage title='Sfida i tuoi amici' />

      <div className={styles.content}>

        <Section className={styles.launcher}>

          <div className={styles.block}>
            <HeadingSection title='Scegli modalità' icon='battaglia' />
            <div className={styles.tabs}>
              <Button
                title='Rissa'
                icon='guanto'
                variant={mode === 'rissa' ? 'gold' : 'grey'}
                className={styles.tab}
                handleClick={() => setMode('rissa')}
              />
              <div className={styles.soon}>
                <Button
                  title='Acciacchi'
                  icon='cerotto'
                  variant={mode === 'acciacchi' ? 'gold' : 'grey'}
                  className={styles.tab}
                  handleClick={() => setMode('acciacchi')}
                />
                <span className={`text-h5 ${styles.label}`}>In arrivo</span>
              </div>
            </div>
            <img
              className={styles.banner}
              src={getAsset(`banners/${mode}.png`)}
              alt={mode === 'rissa' ? 'Modalità Rissa' : 'Modalità Acciacchi, in arrivo'}
            />
          </div>

          <div className={styles.block}>
            <HeadingSection title='Scegli il mazzo' icon='mazzi' />
            <DeckCarousel decks={decks} selectedId={selectedDeck} handleSelect={setSelectedDeck} />
          </div>

          <form className={styles.block} onSubmit={(e) => e.preventDefault()}>
            <HeadingSection title='Nickname sfidante' icon='nickname' />
            <div className={styles.search}>
              <TextInput
                id='opponent'
                name='opponent'
                placeholder='Inserisci nome utente ...'
                ariaLabel='Nickname dello sfidante'
              />
              <Button title='Invia' size='medium' type='submit' />
            </div>
          </form>

        </Section>

        <Section title='Battaglie in corso' icon='orologio'>
          <div className={styles.tabs}>
            <Button
              title='Inviate'
              icon='aeroplanino'
              size='medium'
              variant={list === 'sent' ? 'gold' : 'grey'}
              className={styles.tab}
              handleClick={() => setList('sent')}
            />
            <Button
              title='Ricevute'
              icon='lettera'
              size='medium'
              variant={list === 'received' ? 'gold' : 'grey'}
              className={styles.tab}
              handleClick={() => setList('received')}
            />
          </div>
          <ul className={styles.list}>
            {list === 'sent' && sentBattles.map((battle) => (
              <BattleTile key={battle.id} battle={battle} direction='sent' />
            ))}
            {list === 'received' && receivedBattles.map((battle) => (
              <BattleTile
                key={battle.id}
                battle={battle}
                direction='received'
                handleClick={() => setOpenedBattle(battle)}
              />
            ))}
          </ul>
        </Section>

        <Section title='Ultime battaglie' icon='libro'>
          <ul className={styles.list}>
            {battleHistory.map((battle) => (
              <ResumeBattle key={battle.id} battle={battle} />
            ))}
          </ul>
        </Section>

      </div>

      {openedBattle &&
        <AcceptChallengeModal
          battle={openedBattle}
          onClose={() => setOpenedBattle(null)}
          onAccept={() => setOpenedBattle(null)}
        />}
    </>
  )
}

export default Battle
