<div align="center">

# 🦷 WRINKLE WARS

### A trading card game where experience really matters.

**Frontend · React + Vite**

[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

[Frontend Repository](https://github.com/gruppo-04-wrinklewars/frontend) · [Backend Repository](https://github.com/gruppo-04-wrinklewars/backend)

</div>

---

## 📖 Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Frontend Architecture](#-frontend-architecture)
- [Project Structure](#-project-structure)
- [Pages and Routing](#-pages-and-routing)
- [API Integration](#-api-integration)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Styling and Assets](#-styling-and-assets)
- [SEO](#-seo)
- [Related Resources](#-related-resources)
- [Team](#-team)

---

## 🎮 About the Project

**Wrinkle Wars** is a digital collectible card game set in the *Terre Canute* — an ironic universe where four factions of elderly characters compete for dominance and seek to uncover the mystery of the Five Diamond Dentures.

This repository contains the **frontend application**: the web interface players use to manage their accounts, collect cards, build decks, purchase packs, trade cards and take part in battles.

The application is built with **React** and follows a feature-based structure. Each major game area is organised in its own feature, while reusable UI elements, layouts and utilities are kept in shared modules.

## ✨ Features

| Area | Description |
|---|---|
| **Landing Page** | Introduces the game, its world and its main features. |
| **Authentication** | Login, registration, password recovery and password reset. |
| **Dashboard** | Overview of the player's account, daily check-ins, credits, unopened packs, recent battles and trades. |
| **Battles** | Send and manage challenges, find opponents, accept or decline challenges and view battle history. |
| **Match View** | Visual presentation of a match, including battle progression and turn history. |
| **Decks** | Create, edit, rename and delete decks, with deck composition validation. |
| **Collection** | Browse the cards owned by the player. |
| **Trades** | Create, review, accept, decline and cancel trade offers. |
| **Shop** | Browse and purchase card packs using in-game credits. |
| **Profile** | Manage personal details, statistics, password and profile image. |
| **Information** | FAQ, contact information, Privacy Policy, cookie preferences and glossary. |
| **Backoffice** | Staff area with overview, archive, support tickets, activity log and maintenance tools. |

> **Game modes:** the mode currently handled by challenge requests and deck validation is **Rissa / BASE**. **Acciacchi** is displayed in the interface as an upcoming feature and is not currently sent to the API as an active game mode.

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | Component-based user interface. |
| **React DOM 19** | Rendering React components in the browser. |
| **React Router DOM 7** | Client-side routing and navigation. |
| **Vite 8** | Development server and production build tooling. |
| **JavaScript (ES Modules)** | Application language and module system. |
| **CSS Modules** | Component- and page-scoped styles. |
| **CSS** | Global styles, resets and design tokens. |
| **ESLint 10** | Static analysis and code quality checks. |

Dependencies and their versions are declared in `package.json` and locked in `package-lock.json`.

## 🏗️ Frontend Architecture

The source code is organised into three main areas:

- **app/** contains application setup, global providers and routing configuration.
- **features/** contains the individual game areas. Each feature groups the pages, components and services related to its responsibility.
- **shared/** contains reusable elements used across multiple features, such as UI components, layouts, context, shared services, data and utilities.

Global styles and design tokens are stored in **style/**, while visual resources are organised in **assets/**.

### Application Entry Point

The entry point is `src/main.jsx`. It imports the global styles and mounts the `App` component into the HTML element with the `#root` ID.

The `App` component combines the application providers with React Router's `RouterProvider`. The currently configured global provider is `UserProvider`, which makes the user session context available throughout the application.

### User Session

`src/shared/context/Context.jsx` defines `UserContext` and `UserProvider`. The context exposes:

- `user`: authenticated user data;
- `setUser`: updates the current user data;
- `loading`: indicates whether the initial session check is in progress;
- `refreshUser`: retrieves the latest user data;
- `logout`: ends the current session.

When the application starts, the session is checked through `authService.me()`. Session persistence is handled through HTTP-only cookies.

## 📂 Project Structure

~~~text
frontend/
│
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
│
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── providers.jsx
│   │   └── router.jsx
│   │
│   ├── assets/
│   │   ├── avatars/
│   │   ├── backgrounds/
│   │   ├── banners/
│   │   ├── cards/
│   │   └── ...
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── backoffice/
│   │   ├── battle/
│   │   ├── collection/
│   │   ├── dashboard/
│   │   ├── decks/
│   │   ├── info/
│   │   ├── landing/
│   │   ├── profile/
│   │   ├── shop/
│   │   └── trades/
│   │
│   ├── shared/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── style/
│   │   ├── tokens/
│   │   ├── base.css
│   │   ├── index.css
│   │   ├── reset.css
│   │   ├── scrollbar.css
│   │   └── text.css
│   │
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── eslint.config.js
~~~

### Main Directories

| Path | Responsibility |
|---|---|
| `features/auth` | Authentication pages and services. |
| `features/backoffice` | Staff interface and administration tools. |
| `features/battle` | Challenges, match views and battle components. |
| `features/collection` | Player card collection. |
| `features/dashboard` | Account overview and recent activity. |
| `features/decks` | Deck editor and deck management. |
| `features/info` | Informational and legal pages. |
| `features/landing` | Public landing page. |
| `features/profile` | User profile and account settings. |
| `features/shop` | Pack catalogue, purchases and pack opening. |
| `features/trades` | Card trading workflow. |
| `shared/components` | Reusable UI components such as buttons, modals, sidebars, navigation and notifications. |
| `shared/layouts` | Shared application and authentication layouts. |
| `shared/services` | Shared API client and services. |
| `shared/data` | Data shared across application features. |
| `shared/utils` | Helper functions and data utilities. |
| `style/tokens` | CSS variables for colours, typography, spacing, sizing, borders and shadows. |

Depending on the feature, additional folders such as `components`, `pages`, `services`, `data`, `hooks` and `utils` may be present.

## 🧭 Pages and Routing

Navigation is configured in `src/app/router.jsx` using React Router's `createBrowserRouter`.

| Route | Page | Layout |
|---|---|---|
| `/` | Landing Page | Public |
| `/accesso` | Login | AuthLayout |
| `/registrazione` | Registration | AuthLayout |
| `/recupero-password` | Password Recovery | AuthLayout |
| `/nuova-password` | Set New Password | AuthLayout |
| `/dashboard` | Dashboard | AppLayout |
| `/battaglia` | Battles | AppLayout |
| `/partita/:id` | Match Details and Playback | AppLayout |
| `/mazzi` | Deck Management | AppLayout |
| `/collezione` | Card Collection | AppLayout |
| `/scambi` | Trades | AppLayout |
| `/negozio` | Shop | AppLayout |
| `/profilo` | Profile | AppLayout |
| `/informazioni` | Information | AppLayout |
| `/informazioni/faq` | FAQ | AppLayout |
| `/informazioni/contatti` | Contact | AppLayout |
| `/informazioni/privacy-policy` | Privacy Policy | AppLayout |
| `/informazioni/cookie` | Cookie Preferences | AppLayout |
| `/informazioni/glossario` | Glossary | AppLayout |
| `/backoffice` | Backoffice | Dedicated Layout |
| `*` | Not Found | NotFound |

`AppLayout` provides the main game interface, while `AuthLayout` groups the login and registration pages. Information pages share the `/informazioni` route prefix.

## 🔌 API Integration

The frontend communicates with the backend through a shared HTTP client located at `src/shared/services/api.js`.

Feature-specific service modules keep API calls separate from page and component code. The shared client uses `fetch`, includes session cookies, handles JSON responses and centralises HTTP errors. For requests that modify data, it also handles the CSRF token required by the server.

The Vite development configuration provides a proxy for API requests. The backend URL can be configured through `VITE_BACKEND_URL`; by default, the development proxy targets `http://localhost:8080`.

For backend endpoints and API contracts, see the [backend repository](https://github.com/gruppo-04-wrinklewars/backend).

## 🚀 Getting Started

### Requirements

- Node.js;
- npm;
- The Wrinkle Wars backend running and reachable.

### Installation

Clone the repository and move into the project directory:

~~~bash
git clone https://github.com/gruppo-04-wrinklewars/frontend.git
cd frontend
~~~

Install the dependencies:

~~~bash
npm ci
~~~

### Environment Configuration

To use a backend running at a different address, create a `.env.local` file in the frontend root directory:

~~~env
VITE_BACKEND_URL=http://localhost:8080
~~~

The API client also supports `VITE_API_URL`. If it is not set, requests use relative URLs and are forwarded through the Vite development proxy.

> Variables prefixed with `VITE_` are exposed to the client-side application. Do not store passwords, private tokens or other secrets in them.

### Start the Development Server

Make sure the backend is running, then execute:

~~~bash
npm run dev
~~~

Vite will start the development server and print the local URL in the terminal.

## ⚙️ Available Scripts

| Command | Description |
|---|---|
| `npm ci` | Install dependencies from the lockfile. |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create an optimised production build. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint checks across the project. |

There is currently no dedicated automated frontend test script defined in `package.json`.

## 🎨 Styling and Assets

The project uses **CSS Modules** to scope styles to individual components and pages, helping prevent class name collisions.

Global styles are imported through `src/style/index.css`, which brings together:

- CSS reset and base rules;
- typography;
- scrollbar styles;
- design tokens.

The tokens in `src/style/tokens/` define shared design values, including brand colours, backgrounds, status colours, gradients, typography, spacing, border radii, shadows and dimensions.

Visual resources are stored in `src/assets/` and organised by type, including avatars, backgrounds, banners and card artwork. The shared `getAsset` utility helps resolve asset paths.

## 🔎 SEO

The frontend includes basic SEO configuration:

- Italian language declaration in `index.html`;
- page title and meta description;
- Open Graph metadata;
- canonical URL;
- `public/robots.txt`;
- `public/sitemap.xml`.

Some application pages also define page-specific metadata. Private, authenticated areas use `noindex, nofollow` to prevent private content from being indexed.

**Before deployment**, replace the placeholder `https://TUO-DOMINIO.it/` references in `index.html` with the production domain and update the canonical URL, Open Graph metadata and preview image.

## 📚 Related Resources

- [Frontend Repository](https://github.com/gruppo-04-wrinklewars/frontend)
- [Backend Repository](https://github.com/gruppo-04-wrinklewars/backend)
- [Swagger UI](http://localhost:8080/swagger-ui.html) — available when the backend is running locally.

## 👥 Team

Contributors identified in the frontend commit history:

- [@mirkomentoITS](https://github.com/mirkomentoITS) — Mirko Mento
- [@danysalamone](https://github.com/danysalamone) — Daniel Salamone
- [@ivanlimbarinu](https://github.com/ivanlimbarinu) — Ivan Limbarinu

---

<div align="center">

**WRINKLE WARS** · *The Elders*

*Integrated Project · ITS Academy ICT Piemonte*

</div>
