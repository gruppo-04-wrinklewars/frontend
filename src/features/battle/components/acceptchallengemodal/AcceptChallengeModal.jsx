import { useState } from 'react'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import Modal from '../../../../shared/components/modal/Modal'
import Avatar from '../../../../shared/components/avatar/Avatar'
import ModeBadge from '../../../../shared/components/badges/modebadge/ModeBadge'
import HeadingSection from '../../../../shared/components/headingsection/HeadingSection'
import Button from '../../../../shared/components/button/Button'
import DeckCarousel from '../deckcarousel/DeckCarousel'
import styles from './AcceptChallengeModal.module.css'


function AcceptChallengeModal({ battle, decks, working, error, onClose, onAccept, onReject }) {

  const [selectedDeck, setSelectedDeck] = useState(decks[0]?.id ?? null)

  return (
    <Modal title='Accetta sfida' onClose={onClose} className={styles.modal}>
      <div className={styles.content}>

        <div className={styles.opponent}>
          <div className={styles.user}>
            <Avatar src={battle.player.avatar} size={60} />
            <p className={styles.info}>
              <span className={`text-h6 ${styles.label}`}>Sfida da</span>
              <span className='text-h3'>{battle.player.nickname}</span>
            </p>
          </div>
          <span className={styles.separation} />
          <div className={styles.mode}>
            <span className={`text-h6 ${styles.label}`}>Modalità di gioco</span>
            <ModeBadge mode={battle.mode} />
          </div>
        </div>

        <div className={styles.deck}>
          <HeadingSection title='Scegli il mazzo' icon='mazzi' />
          <DeckCarousel decks={decks} selectedId={selectedDeck} handleSelect={setSelectedDeck} />
        </div>

        {error && <FeedbackNotice message={error} />}
        <div className={styles.actions}>
          <Button title='Rifiuta' variant='bordeaux' className={styles.button} disabled={working} handleClick={onReject} />
          <Button title='Accetta' className={styles.button} disabled={working || !selectedDeck} handleClick={() => onAccept(selectedDeck)} />
        </div>

      </div>
    </Modal>
  )
}

export default AcceptChallengeModal
