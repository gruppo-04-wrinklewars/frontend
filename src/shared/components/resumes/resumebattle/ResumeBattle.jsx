import { Link } from 'react-router-dom'
import Icon from '../../icon/Icon'
import UserInfo from '../../userinfo/UserInfo'
import ResultBadge from '../../badges/resultbadge/ResultBadge'
import styles from './ResumeBattle.module.css'


/** Original UI component connected to live data and actions. */


function ResumeBattle({ battle }) {

  return (
    <li className={`${styles['resume-battle']} ${styles[battle.result]}`}>
      <UserInfo player={battle.player} date={battle.date} />
      <div className={styles.result}>
        <ResultBadge result={battle.result} />
        <span className='text-body-bold-uppercase'>{battle.score}</span>
        <Link to={'/partita/'+battle.id} aria-label='Visualizza partita'><Icon name='naviga' size='sm' /></Link>
      </div>
    </li>
  )
}

export default ResumeBattle
