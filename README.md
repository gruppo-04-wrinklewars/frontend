# Wrinkle Wars — Frontend

Applicazione React + Vite per il gioco di carte collezionabili Wrinkle Wars.

## Avvio locale

1. Avvia il backend e PostgreSQL seguendo il README del repository [backend](https://github.com/gruppo-04-wrinklewars/backend).
2. Installa le dipendenze:

```bash
npm install
```

3. Avvia il frontend:

```bash
npm run dev
```

Per impostazione predefinita Vite inoltra le richieste `/api`, `/v3/api-docs` e `/swagger-ui.html` a `http://localhost:8080`. Se il backend usa un altro indirizzo, imposta `VITE_BACKEND_URL` prima di avviare Vite.

## Integrazione API

Le chiamate HTTP sono centralizzate in `src/shared/services/api.js`. I servizi sono separati per dominio: autenticazione, dashboard, gioco, sfide, scambi, negozio, profilo, notifiche e informazioni.

Il backend usa una sessione HTTP e un cookie HttpOnly. Le richieste di scrittura recuperano il token da `GET /api/auth/csrf` e lo inviano nell'header `X-CSRF-TOKEN`. Le richieste includono sempre `credentials: 'include'`. Non salvare credenziali, cookie o token di sessione in localStorage.

Il Context condiviso è definito in `src/shared/context/Context.jsx`. All'avvio verifica la sessione con `GET /api/auth/me`; il provider rende disponibili utente, caricamento, aggiornamento sessione e logout.

## Configurazione produzione

In produzione il frontend deve essere servito dietro lo stesso origin del backend oppure attraverso un reverse proxy che inoltri `/api` al backend. Se frontend e backend hanno origin differenti, configurare esplicitamente CORS e cookie sul backend, mantenendo le impostazioni di sicurezza previste.

È possibile impostare `VITE_API_URL` per usare un origin API esplicito durante la build. Non inserire segreti o credenziali in variabili `VITE_*`: vengono incluse nel bundle pubblico.

## Verifiche

```bash
npm run lint
npm run build
```

La modalità Rissa è quella attiva. Acciacchi resta disabilitata dal backend e non deve essere simulata dal frontend. Le cronologie di partita vengono lette dal backend: il client non calcola né modifica l'esito.
