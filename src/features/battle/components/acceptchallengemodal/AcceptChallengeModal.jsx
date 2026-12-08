import { useState } from 'react'
import Modal from '../../../../shared/components/modal/Modal'
import Avatar from '../../../../shared/components/avatar/Avatar'
import ModeBadge from '../../../../shared/components/badges/modebadge/ModeBadge'
import HeadingSection from '../../../../shared/components/headingsection/HeadingSection'
import Button from '../../../../shared/components/button/Button'
import DeckCarousel from '../deckcarousel/DeckCarousel'
import styles from './AcceptChallengeModal.module.css'


/** Original UI component connected to live data and actions. */


function AcceptChallengeModal({ battle, decks, onClose, onAccept, onReject, busy, error }) {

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

        {error && <p role='alert' className='text-body-big'>{error}</p>}
        <div className={styles.actions}>
          <Button title='Annulla' variant='bordeaux' className={styles.button} handleClick={onClose} />
          <Button title='Rifiuta' variant='red' disabled={busy} className={styles.button} handleClick={onReject} />
          <Button title='Accetta' disabled={busy||!selectedDeck} className={styles.button} handleClick={() => onAccept(selectedDeck)} />
        </div>

      </div>
    </Modal>
  )
}

export default AcceptChallengeModal
