import Button from '../../../../shared/components/button/Button'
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
}


/**
 * Sfida in corso, inviata o ricevuta (componente Figma "battle-tile").
 * Le sfide ricevute sono cliccabili e mostrano i semafori accetta / rifiuta.
 * @param {object} props
 * @param {{ player: object, date: string, mode: string, status: string }} props.battle
 * @param {'sent'|'received'} props.direction
 * @param {Function} [props.handleClick] apre il modale per accettare (solo ricevute)
 */


function BattleTile({ battle, direction, handleClick, handleCancel, busy }) {

  if (direction === 'received' || battle.originalStatus === 'IN_PROGRESS') {
    return (
      <li>
        <button
          className={styles['battle-tile']}
          onClick={handleClick}
          aria-label={battle.originalStatus==='IN_PROGRESS'?`Visualizza partita con ${battle.player.nickname}`:`Sfida di ${battle.player.nickname}, modalità ${battle.mode}: rispondi`}>
          <UserInfo player={battle.player} date={battle.date} />
          <ModeBadge mode={battle.mode} highlight />
          <span className={styles.actions}>{battle.originalStatus==='IN_PROGRESS'?<Icon name='naviga' size='lg' />:<><Icon name='corretto' size='lg' /><Icon name='errato' size='lg' /></>}</span>
        </button>
      </li>
    )
  }

  return (
    <li className={styles['battle-tile']}>
      <UserInfo player={battle.player} date={battle.date} />
      <ModeBadge mode={battle.mode} highlight />
      <StatusBadge status={battle.status} title={titles[battle.status]} />
      {battle.originalStatus==='PENDING' && <Button title='Annulla' variant='bordeaux' size='small' disabled={busy} handleClick={handleCancel} />}
    </li>
  )
}

export default BattleTile
