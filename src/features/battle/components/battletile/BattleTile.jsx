import UserInfo from '../../../../shared/components/userinfo/UserInfo'
import Icon from '../../../../shared/components/icon/Icon'
import ModeBadge from '../../../../shared/components/badges/modebadge/ModeBadge'
import StatusBadge from '../../../../shared/components/badges/statusbadge/StatusBadge'
import styles from './BattleTile.module.css'


const titles = 
{
  waiting: 'IN ATTESA',
  accepted: 'ACCETTATA',
  denied: 'RIFIUTATA',
  expired: 'SCADUTA',
}


/**
 * Sfida in corso, inviata o ricevuta (componente Figma "battle-tile").
 * Le sfide ricevute sono cliccabili e mostrano i semafori accetta / rifiuta.
 * @param {object} props
 * @param {{ player: object, date: string, mode: string, status: string }} props.battle
 * @param {'sent'|'received'} props.direction
 * @param {Function} [props.handleClick] apre il modale per accettare (solo ricevute)
 */


function BattleTile({ battle, direction, handleClick }) {

  if (direction === 'received' && battle.apiStatus === 'PENDING') {
    return (
      <li>
        <button
          className={styles['battle-tile']}
          type='button'
          onClick={handleClick}
          aria-label={`Sfida di ${battle.player.nickname}, modalità ${battle.mode}: rispondi`}>
          <UserInfo player={battle.player} date={battle.date} />
          <ModeBadge mode={battle.mode} highlight />
          <span className={styles.actions}>
            <Icon name='corretto' size='lg' />
            <Icon name='errato' size='lg' />
          </span>
        </button>
      </li>
    )
  }

  const status = (
    <>
      <UserInfo player={battle.player} date={battle.date} />
      <ModeBadge mode={battle.mode} highlight />
      <StatusBadge status={battle.status} title={titles[battle.status]} />
    </>
  )

  return handleClick ? (
    <li>
      <button type='button' className={styles['battle-tile']} onClick={handleClick}
        aria-label={battle.apiStatus === 'PENDING' ? 'Annulla la sfida' : 'Visualizza partita'}>
        {status}
      </button>
    </li>
  ) : (
    <li className={styles['battle-tile']}>{status}</li>
  )
}

export default BattleTile
