import { useEffect, useRef, useState } from 'react'
import { getAsset } from '../../../../shared/utils/getAsset'
import Button from '../../../../shared/components/button/Button'
import styles from './BoosterOpening.module.css'

function BoosterOpening({ pack, onClose }) {
  const { cards, image, name } = pack
  const [phase, setPhase] = useState('sealed')
  const [revealed, setRevealed] = useState(0)
  const pile = useRef(null)
  const done = revealed === cards.length
  const current = cards[revealed]
  const back = getAsset('cards/retro.png')
  const layers = Math.min(4, cards.length - revealed - 1)

  useEffect(() => {
    if (phase === 'ready' && !done) pile.current?.focus({ preventScroll: true })
  }, [phase, done])

  useEffect(() => {
    if (phase !== 'tearing' && phase !== 'flipping') return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = phase === 'tearing' ? 650 : 1150
    const timer = window.setTimeout(() => {
      if (phase === 'flipping') setRevealed((count) => count + 1)
      setPhase('ready')
    }, reducedMotion ? 0 : duration)

    return () => window.clearTimeout(timer)
  }, [phase])

  const revealAll = () => {
    if (phase !== 'ready') return
    setRevealed(cards.length)
  }

  const opening = phase === 'sealed' || phase === 'tearing'
  const flipping = phase === 'flipping'

  return (
    <div className={styles.opening}>
      {!done && (
        <div className={styles.stage}>
          {opening ? (
            <button type='button' disabled={phase === 'tearing'} className={styles.pack}
              onClick={() => setPhase('tearing')} aria-label={`Scarta il pacchetto ${name}`}>
              <img src={image} alt='' className={styles.wrapper} />
              <img src={image} alt='' className={styles.strip} />
            </button>
          ) : (
            <button type='button' ref={pile} className={styles.pile} aria-disabled={flipping}
              aria-label={`Gira la carta ${revealed + 1} di ${cards.length}`}
              onClick={() => { if (!flipping) setPhase('flipping') }}>
              {Array.from({ length: layers }, (_, index) => layers - index).map((depth) => (
                <img key={depth} className={styles.layer} src={back} alt=''
                  style={{ '--depth': depth }} />
              ))}
              <span key={revealed} className={`${styles.flip} ${flipping ? styles.flipped : ''}`}>
                <img className={styles.face} src={back} alt='' />
                <img className={`${styles.face} ${styles.front}`} src={current.image || back} alt='' />
              </span>
            </button>
          )}
        </div>
      )}

      <p className={`text-body-big ${styles.status}`} role='status'>
        {cards.length === 0 ? 'Il pacchetto non contiene carte da mostrare.'
          : done ? `Carte scoperte: ${revealed} su ${cards.length}.`
          : phase === 'sealed' ? 'Clicca sulla bustina per aprirla.'
          : phase === 'tearing' ? 'Apertura del pacchetto…'
          : flipping ? current.name
          : `Gira la carta ${revealed + 1} di ${cards.length}.`}
      </p>

      {revealed > 0 && (
        <ul className={styles.revealed} aria-label='Carte scoperte'>
          {cards.slice(0, revealed).map((card, index) => (
            <li key={`${card.id}-${index}`}>
              <img src={card.image || back} alt={card.name} />
            </li>
          ))}
        </ul>
      )}

      {done && <Button title='Chiudi' size='medium' handleClick={onClose} />}
      {!done && !opening && <Button title='Scopri tutte' size='medium' disabled={flipping} handleClick={revealAll} />}
    </div>
  )
}

export default BoosterOpening
