import { createBrowserRouter, Navigate, useLocation, useParams } from 'react-router-dom'

import AppLayout from '../shared/layouts/applayout/AppLayout'
import AuthLayout from '../shared/layouts/authlayout/AuthLayout'

import Landing from '../features/landing/pages/landing/Landing'
import Login from '../features/auth/pages/login/Login'
import Register from '../features/auth/pages/register/Register'
import RecoverPassword from '../features/auth/pages/recoverpassword/RecoverPassword'
import NewPassword from '../features/auth/pages/newpassword/NewPassword'
import Dashboard from '../features/dashboard/pages/dashboard/Dashboard'
import Battle from '../features/battle/pages/battle/Battle'
import Partita from '../features/battle/pages/partita/Partita'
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
import NotFound from '../shared/pages/notfound/NotFound'
import Backoffice from '../features/backoffice/pages/backoffice/Backoffice'


function ArenaRoute() {
  const { id } = useParams()
  return <Partita key={id} id={id} />
}

function LegacyPartitaRoute() {
  const { id } = useParams()
  const { search, hash } = useLocation()
  return <Navigate to={`/arena/${encodeURIComponent(id)}${search}${hash}`} replace />
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />
  },
  {
    path: '/backoffice',
    element: <Backoffice />
  },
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
    element: <AppLayout/>,
    children: [
      {
        path: 'dashboard',
        element: <Dashboard/>
      },
      {
        path: 'battaglia',
        element: <Battle/>
      },
      {
        path: 'arena/:id',
        element: <ArenaRoute />
      },
      {
        path: 'partita/:id',
        element: <LegacyPartitaRoute />
      },
      {
        path: 'mazzi',
        element: <Decks/>
      },
      {
        path: 'collezione',
        element: <Collection/>
      },
      {
        path: 'scambi',
        element: <Trades/>
      },
      {
        path: 'negozio',
        element: <Shop/>
      },
      {
        path: 'profilo',
        element: <Profile/>
      },
      {
        path: 'informazioni',
        children: [
          {
            index: true,
            element: <Info/>
          },
          {
            path: 'faq',
            element: <Faq/>
          },
          {
            path: 'contatti',
            element: <Contact/>
          },
          {
            path: 'privacy-policy',
            element: <PrivacyPolicy/>
          },
          {
            path: 'cookie',
            element: <CookiePreferences/>
          },
          {
            path: 'glossario',
            element: <Glossary/>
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
