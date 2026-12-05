import { Link, Outlet } from 'react-router-dom'
import Icon from '../../components/icon/Icon'
import styles from './AuthLayout.module.css'


const links = 
[
  { to: '/informazioni/privacy-policy', title: 'Privacy Policy' },
  { to: '/informazioni/cookie', title: 'Cookie' },
  { to: '/informazioni/contatti', title: 'Contatti' },
  { to: '/informazioni/faq', title: 'FAQ' },
  { to: '/informazioni/glossario', title: 'Glossario' },
]


/**
 * Struttura delle pagine di accesso: card orizzontale con illustrazione a sinistra,
 * modulo a destra (Outlet) e link alle pagine informative in fondo.
 */


function AuthLayout() {

  return (
    <div className={styles.layout}>

      <main className={styles.card}>

        <div className={styles.banner} role='img' aria-label='I protagonisti di Wrinkle Wars' />

        <div className={styles.column}>

          <Outlet />

          <div className={styles.separation}>
            <span className={styles.line} />
            <Icon name='bastoni' size='xl' />
            <span className={styles.line} />
          </div>

          <nav aria-label='Informazioni'>
            <ul className={styles.links}>
              {links.map((link) => (
                <li key={link.to} className='text-body-semi-bold'>
                  <Link to={link.to} className={styles.link}>
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>

      </main>

    </div>
  )
}

export default AuthLayout
