import Icon from '../../../../shared/components/icon/Icon'
import styles from './Day.module.css'


const descriptions = {
  todo: 'da fare',
  done: 'accesso fatto',
  streak: 'oggi',
}


/**
 * Giorno della streak di accesso (componente Figma "day").
 * @param {object} props
 * @param {string} props.day es. "Lun"
 * @param {'todo'|'done'|'streak'} props.state
 * @param {'empty'|'half'|'full'} props.line linee di collegamento con i giorni vicini
 */


function Day({ day, state, line }) {

  return (
    <li className={`${styles.day} ${styles[line]}`}>
      <span className={styles.ball}>
        {state === 'todo' && <span className={styles.circle} />}
        {state === 'done' && <Icon name='giorno' size='xxl' />}
        {state === 'streak' && <Icon name='streak' size='huge' />}
      </span>
      <span className={`text-h5 ${styles.label}`}>
        {day}
        <span className='visually-hidden'>, {descriptions[state]}</span>
      </span>
    </li>
  )
}

export default Day
