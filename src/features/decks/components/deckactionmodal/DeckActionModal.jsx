import { useEffect, useRef, useState } from 'react'
import Modal from '../../../../shared/components/modal/Modal'
import Button from '../../../../shared/components/button/Button'
import Icon from '../../../../shared/components/icon/Icon'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import FeedbackNotice from '../../../../shared/components/feedbacknotice/FeedbackNotice'
import styles from './DeckActionModal.module.css'

function DeckActionModal({ type, deck, busy, error, onClose, onConfirm }) {
  const deleting = type === 'delete'
  const [name, setName] = useState(deck.name)
  const formRef = useRef(null)
  useEffect(() => {
    const form = formRef.current
    const previous = document.activeElement
    const dialog = form.closest('[role="dialog"]')
    const focusables = () => [...dialog.querySelectorAll('button:not(:disabled), input:not(:disabled)')]
    const initial = form.querySelector(deleting ? 'button' : 'input')
    initial?.focus()
    const trap = event => {
      if (event.key !== 'Tab') return
      const items = focusables()
      const first = items[0], last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    dialog.addEventListener('keydown', trap)
    return () => { dialog.removeEventListener('keydown', trap); if (previous?.isConnected) previous.focus() }
  }, [deleting])

  return (
    <Modal title={deleting ? 'Elimina mazzo' : 'Rinomina mazzo'} onClose={() => { if (!busy) onClose() }} className={styles.modal}>
      <form ref={formRef} className={styles.form} aria-busy={busy} onSubmit={event => { event.preventDefault(); if (!busy) onConfirm(name) }}>
        <Icon name={deleting ? 'pericolo' : 'mazzi'} size='huge' />
        {deleting ? <p className='text-body-big'>Vuoi eliminare il mazzo <strong>{deck.name}</strong>? L’operazione non può essere annullata.</p>
          : <label className={styles.field} htmlFor='rename-deck-name'>
              <span className='text-body-semi-bold'>Nuovo nome del mazzo</span>
              <TextInput id='rename-deck-name' name='newDeckName' value={name} onChange={event => setName(event.target.value)} readOnly={busy} />
            </label>}
        {error && <FeedbackNotice message={error} />}
        <div className={styles.actions}>
          <Button title='Annulla' size='medium' variant='bordeaux' disabled={busy} handleClick={onClose} />
          <Button title={busy ? 'Attendi…' : deleting ? 'Elimina' : 'Rinomina'} type='submit' size='medium' variant={deleting ? 'red' : 'gold'} disabled={busy} />
        </div>
      </form>
    </Modal>
  )
}

export default DeckActionModal
