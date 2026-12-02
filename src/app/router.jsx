import { createBrowserRouter } from 'react-router-dom'

import AppLayout from '../shared/layouts/applayout/AppLayout'
import AuthLayout from '../shared/layouts/authlayout/AuthLayout'
import NotFound from '../shared/pages/notfound/NotFound'

import Login from '../features/auth/pages/login/Login'
import Register from '../features/auth/pages/register/Register'
import RecoverPassword from '../features/auth/pages/recoverpassword/RecoverPassword'
import NewPassword from '../features/auth/pages/newpassword/NewPassword'
import Home from '../features/home/pages/home/Home'
import Battle from '../features/battle/pages/battle/Battle'
import Decks from '../features/decks/pages/decks/Decks'
import Collection from '../features/collection/pages/collection/Collection'
import Trades from '../features/trades/pages/trades/Trades'
import Shop from '../features/shop/pages/shop/Shop'
import Profile from '../features/profile/pages/profile/Profile'
import Info from '../features/info/pages/info/Info'
import Faq from '../features/info/pages/faq/Faq'
import Contact from '../features/info/pages/contact/Contact'
import PrivacyPolicy from '../features/info/pages/privacypolicy/PrivacyPolicy'
import CookiePreferences from '../features/info/pages/cookiepreferences/CookiePreferences'
import Glossary from '../features/info/pages/glossary/Glossary'


/**
 * Rotte dell'app.
 * AuthLayout: pagine di accesso, senza sidebar e navbar.
 * AppLayout: tutte le altre pagine; le pagine informative sono annidate in /informazioni.
 */
export const router = createBrowserRouter([
  {
  element: <AuthLayout />,
    children: [
      {
        path: '/accesso',
        element: <Login />
      },
      {
        path: '/registrazione',
        element: <Register />
      },
      {
        path: '/recupero-password',
        element: <RecoverPassword />
      },
      {
        path: '/nuova-password',
        element: <NewPassword />
      }
    ]
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'battaglia',
        element: <Battle />
      },
      {
        path: 'mazzi',
        element: <Decks />
      },
      {
        path: 'collezione',
        element: <Collection />
      },
      {
        path: 'scambi',
        element: <Trades />
      },
      {
        path: 'negozio',
        element: <Shop />
      },
      {
        path: 'profilo',
        element: <Profile />
      },
      {
        path: 'informazioni',
        children: [
          {
            index: true,
            element: <Info />
          },
          {
            path: 'faq',
            element: <Faq />
          },
          {
            path: 'contatti',
            element: <Contact />
          },
          {
            path: 'privacy-policy',
            element: <PrivacyPolicy />
          },
          {
            path: 'cookie',
            element: <CookiePreferences />
          },
          {
            path: 'glossario',
            element: <Glossary />
          }
        ]
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
])
