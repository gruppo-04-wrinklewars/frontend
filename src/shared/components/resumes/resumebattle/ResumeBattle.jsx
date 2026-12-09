import { Link } from 'react-router-dom'
import Icon from '../../icon/Icon'
import UserInfo from '../../userinfo/UserInfo'
import ResultBadge from '../../badges/resultbadge/ResultBadge'
import styles from './ResumeBattle.module.css'


/**
 * Riepilogo di una battaglia conclusa (componente Figma "resume-battle").
 * La freccia apre l’arena della battaglia conclusa.
 * @param {object} props
 * @param {{ player: object, date: string, result: 'win'|'draw'|'loss', score: string }} props.battle
 */


function ResumeBattle({ battle }) {

  return (
    <li className={`${styles['resume-battle']} ${styles[battle.result]}`}>
      <UserInfo player={battle.player} date={battle.date} />
      <div className={styles.result}>
        <ResultBadge result={battle.result} />
        <span className='text-body-bold-uppercase'>{battle.score}</span>
        <Link to={`/arena/${battle.id}`} aria-label='Apri l’Arena'>
          <Icon name='naviga' size='sm' />
        </Link>
      </div>
    </li>
  )
}

export default ResumeBattle
