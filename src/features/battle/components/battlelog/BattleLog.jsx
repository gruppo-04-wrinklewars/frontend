import Section from '../../../../shared/components/section/Section'
import styles from './BattleLog.module.css'

const reasons = {
  HOUSE_POINTS_ZERO: 'Punti Casa esauriti',
  DECK_EXHAUSTED: 'Mazzo esaurito',
  TURN_LIMIT: 'Limite di turni raggiunto',
}

// The replay is canonical challenger/opponent (A/B), not viewer-relative.
function orient(challenger, opponent, isChallenger) {
  return isChallenger === false ? [opponent, challenger] : [challenger, opponent]
}

function fighter(name, attack, hp) {
  const values = [attack != null ? `ATK ${attack}` : null, hp != null ? `HP ${hp}` : null].filter(Boolean)
  return [name || '—', ...values].join(' · ')
}

function BattleLog({ progress, playerName, opponentName }) {
  if (!progress) return null
  const turns = Array.isArray(progress.turns) ? progress.turns : []
  return (
    <Section title='Log battaglia' icon='libro'>
      <details className={styles.log}>
        <summary className='text-h5'>Visualizza log battaglia ({turns.length} turni)</summary>
        {!turns.length && <p>Nessun turno disponibile.</p>}
        <ol className={styles.turns} aria-label='Turni della battaglia'>
          {turns.map((turn, index) => {
            const [myHouse, otherHouse] = orient(turn.playerHousePoints, turn.opponentHousePoints, progress.isChallenger)
            const [myDamage, otherDamage] = orient(turn.damageToPlayerHouse, turn.damageToOpponentHouse, progress.isChallenger)
            return (
              <li key={index} className={styles.turn}>
                <h3 className='text-h5'>Turno {turn.turn ?? index + 1}</h3>
                {!!turn.rounds?.length && <ol className={styles.rounds}>
                  {turn.rounds.map((round, roundIndex) => {
                    const [mine, theirs] = orient(
                      fighter(round.playerCard, round.playerAttack, round.playerHp),
                      fighter(round.opponentCard, round.opponentAttack, round.opponentHp),
                      progress.isChallenger,
                    )
                    return <li key={roundIndex} className={styles.round}>
                      <strong>Round {roundIndex + 1}</strong>
                      <span>{playerName}: {mine}</span>
                      <span>{opponentName}: {theirs}</span>
                    </li>
                  })}
                </ol>}
                {(myHouse != null || otherHouse != null) && <p>Punti Casa: {playerName} {myHouse ?? '—'} · {opponentName} {otherHouse ?? '—'}</p>}
                {(myDamage != null || otherDamage != null) && <p>Danni alla Casa: {playerName} {myDamage ?? '—'} · {opponentName} {otherDamage ?? '—'}</p>}
              </li>
            )
          })}
        </ol>
        {progress.status === 'COMPLETED' && progress.reason && <p>Conclusione: {reasons[progress.reason] || progress.reason}</p>}
      </details>
    </Section>
  )
}

export default BattleLog
