import Icon from '../../../../shared/components/icon/Icon'
import styles from './CheckLine.module.css'


/**
 * Riga di controllo con semaforo (componente Figma "check-line").
 * @param {object} props
 * @param {string} props.title
 * @param {'success'|'danger'} props.state
 */


function CheckLine({ title, state }) {

  return (
    <li className={`${styles['check-line']} ${styles[state]}`}>
      <Icon
        name={state === 'success' ? 'corretto' : 'errato'}
        size='xs'
        alt={state === 'success' ? 'Rispettato:' : 'Non rispettato:'}
      />
      <span className='text-body'>{title}</span>
    </li>
  )
}

export default CheckLine
