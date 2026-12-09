<div align="center">

# 🦷 WRINKLE WARS

### Il gioco di carte collezionabili dove l'esperienza conta davvero.

**Frontend · React + Vite**

[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

[Repository](https://github.com/gruppo-04-wrinklewars/frontend) · [Backend](https://github.com/gruppo-04-wrinklewars/backend)

</div>

---

## 📖 Indice

- [Il progetto](#-il-progetto)
- [Funzionalità](#-funzionalità)
- [Tecnologie](#-tecnologie)
- [Architettura](#-architettura-del-frontend)
- [Struttura delle cartelle](#-struttura-delle-cartelle)
- [Pagine e navigazione](#-pagine-e-navigazione)
- [Comunicazione con il backend](#-comunicazione-con-il-backend)
- [Configurazione e avvio](#-configurazione-e-avvio)
- [Comandi disponibili](#-comandi-disponibili)
- [Stile e risorse](#-stile-e-risorse)
- [SEO](#-seo)
- [Documentazione collegata](#-documentazione-collegata)
- [Team](#-team)

---

## 🎮 Il progetto

**Wrinkle Wars** è un gioco digitale di carte collezionabili ambientato nelle *Terre Canute*, un universo ironico in cui quattro fazioni di anziani si contendono il predominio e cercano di risolvere il mistero delle Cinque Dentiere di Diamante.

Il frontend è l'interfaccia web attraverso cui i giocatori possono gestire il proprio account, collezionare carte, comporre mazzi, acquistare pacchetti, scambiare carte e partecipare alle sfide.

L'applicazione è sviluppata con **React** e comunica con il backend attraverso API HTTP. Il codice è organizzato per funzionalità (*feature-based*), affiancando alle sezioni specifiche del gioco un insieme di componenti e servizi condivisi.

## ✨ Funzionalità

| Sezione | Descrizione |
|---|---|
| **Landing** | Presentazione del gioco e del suo universo. |
| **Autenticazione** | Accesso, registrazione, recupero e reimpostazione della password. |
| **Dashboard** | Riepilogo dell'account, accessi giornalieri, crediti, pacchetti da aprire, ultime battaglie e scambi. |
| **Battaglia** | Invio e gestione delle sfide, ricerca automatica di un avversario, accettazione o rifiuto e storico. |
| **Partita** | Riproduzione visuale della battaglia, avanzamento degli scontri e registro dei turni. |
| **Mazzi** | Creazione, modifica, rinomina ed eliminazione dei mazzi, con verifica dei vincoli di composizione. |
| **Collezione** | Consultazione delle carte possedute. |
| **Scambi** | Invio, consultazione, accettazione, rifiuto e annullamento delle proposte di scambio. |
| **Negozio** | Consultazione e acquisto dei pacchetti tramite crediti. |
| **Profilo** | Gestione dei dati personali, statistiche, password e immagine profilo. |
| **Informazioni** | FAQ, contatti, Privacy Policy, preferenze cookie e glossario. |
| **Backoffice** | Area riservata allo staff per panoramica, archivio, ticket, registro attività e manutenzione. |

> **Nota sulle modalità:** la modalità attualmente gestita dalle richieste di sfida e dalla validazione dei mazzi è **Rissa / BASE**. La modalità **Acciacchi** è presente nell'interfaccia come funzionalità in arrivo e non viene inviata come modalità operativa alle API.

## 🧰 Tecnologie

| Tecnologia | Utilizzo |
|---|---|
| **React 19** | Creazione dell'interfaccia tramite componenti. |
| **React DOM 19** | Rendering dell'applicazione nel DOM. |
| **React Router DOM 7** | Routing e navigazione tra le pagine. |
| **Vite 8** | Server di sviluppo e build per la produzione. |
| **JavaScript (ES Modules)** | Linguaggio e organizzazione dei moduli. |
| **CSS Modules** | Stili locali ai singoli componenti e alle pagine. |
| **CSS** | Stili globali, reset e design tokens. |
| **ESLint 10** | Analisi statica e controllo del codice. |

Le dipendenze e le relative versioni sono definite in <code>package.json</code> e <code>package-lock.json</code>.

## 🏗️ Architettura del frontend

Il codice è suddiviso in tre aree principali:

- **app/** contiene la configurazione dell'applicazione, i provider globali e il router.
- **features/** raccoglie le funzionalità del gioco. Ogni feature mantiene al proprio interno pagine, componenti e servizi specifici.
- **shared/** contiene gli elementi riutilizzabili da più funzionalità: componenti UI, layout, context, servizi API, dati e utility.

Gli stili globali e i token grafici sono raccolti in **style/**, mentre le risorse visive sono organizzate in **assets/**.

### Avvio dell'applicazione

Il punto di ingresso è <code>src/main.jsx</code>, che importa gli stili globali e monta il componente <code>App</code> nel nodo HTML <code>#root</code>.

Il componente <code>App</code> compone i provider e il <code>RouterProvider</code>. Il provider attualmente configurato è <code>UserProvider</code>, che rende disponibile il contesto della sessione utente.

### Gestione della sessione

<code>src/shared/context/Context.jsx</code> definisce <code>UserContext</code> e <code>UserProvider</code>. Il context espone:

- <code>user</code>: dati dell'utente autenticato;
- <code>setUser</code>: aggiornamento dei dati utente;
- <code>loading</code>: stato del caricamento iniziale della sessione;
- <code>refreshUser</code>: recupero dei dati aggiornati dell'utente;
- <code>logout</code>: chiusura della sessione.

All'avvio viene verificata la sessione tramite <code>authService.me()</code>. La sessione HTTP è gestita dal backend tramite cookie **HttpOnly**.

## 📂 Struttura delle cartelle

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

### Responsabilità delle aree principali

| Percorso | Responsabilità |
|---|---|
| <code>features/auth</code> | Autenticazione e relativi servizi. |
| <code>features/backoffice</code> | Interfaccia e strumenti amministrativi. |
| <code>features/battle</code> | Sfide, visualizzazione della partita e componenti di battaglia. |
| <code>features/collection</code> | Consultazione della collezione. |
| <code>features/dashboard</code> | Panoramica dell'account e attività recenti. |
| <code>features/decks</code> | Editor e gestione dei mazzi. |
| <code>features/info</code> | Pagine informative e legali. |
| <code>features/landing</code> | Pagina pubblica di presentazione. |
| <code>features/profile</code> | Dati e impostazioni del profilo. |
| <code>features/shop</code> | Catalogo, acquisto e apertura dei pacchetti. |
| <code>features/trades</code> | Gestione degli scambi. |
| <code>shared/components</code> | Componenti UI riutilizzabili: pulsanti, modali, sidebar, navbar e notifiche. |
| <code>shared/layouts</code> | Layout dell'area applicativa e dell'autenticazione. |
| <code>shared/services</code> | Client HTTP e servizi condivisi. |
| <code>shared/data</code> | Dati condivisi utilizzati dall'interfaccia. |
| <code>shared/utils</code> | Funzioni di supporto e trasformazione dei dati. |
| <code>style/tokens</code> | Variabili CSS per colori, tipografia, spaziature, dimensioni, bordi e ombre. |

Le feature possono avere cartelle aggiuntive, ad esempio <code>components</code>, <code>pages</code>, <code>services</code>, <code>data</code>, <code>hooks</code> o <code>utils</code>, in base alle necessità della singola funzionalità.

## 🧭 Pagine e navigazione

La navigazione è configurata in <code>src/app/router.jsx</code> tramite <code>createBrowserRouter</code> di React Router.

| Percorso | Pagina | Layout |
|---|---|---|
| <code>/</code> | Landing | Pubblico |
| <code>/accesso</code> | Login | AuthLayout |
| <code>/registrazione</code> | Registrazione | AuthLayout |
| <code>/recupero-password</code> | Recupero password | AuthLayout |
| <code>/nuova-password</code> | Nuova password | AuthLayout |
| <code>/dashboard</code> | Dashboard | AppLayout |
| <code>/battaglia</code> | Battaglia | AppLayout |
| <code>/partita/:id</code> | Dettaglio e riproduzione partita | AppLayout |
| <code>/mazzi</code> | Gestione mazzi | AppLayout |
| <code>/collezione</code> | Collezione | AppLayout |
| <code>/scambi</code> | Scambi | AppLayout |
| <code>/negozio</code> | Negozio | AppLayout |
| <code>/profilo</code> | Profilo | AppLayout |
| <code>/informazioni</code> | Informazioni | AppLayout |
| <code>/informazioni/faq</code> | FAQ | AppLayout |
| <code>/informazioni/contatti</code> | Contatti | AppLayout |
| <code>/informazioni/privacy-policy</code> | Privacy Policy | AppLayout |
| <code>/informazioni/cookie</code> | Preferenze cookie | AppLayout |
| <code>/informazioni/glossario</code> | Glossario | AppLayout |
| <code>/backoffice</code> | Backoffice | Layout dedicato |
| <code>*</code> | Pagina non trovata | NotFound |

<code>AppLayout</code> è il layout dell'area di gioco, mentre <code>AuthLayout</code> raccoglie le pagine relative all'accesso e alla registrazione. Le rotte informative sono organizzate sotto il percorso comune <code>/informazioni</code>.

## 🔌 Comunicazione con il backend

Le richieste HTTP delle funzionalità passano principalmente da:

<code>src/shared/services/api.js</code>

Il modulo espone:

- <code>apiRequest(path, options)</code>: esegue le richieste HTTP;
- <code>getApiUrl(path)</code>: costruisce l'URL del backend;
- <code>ApiError</code>: errore applicativo che conserva messaggio, status HTTP e dati della risposta;
- <code>body(value)</code>: prepara il body JSON delle richieste.

### Gestione delle richieste

Il client:

1. utilizza <code>fetch</code> per comunicare con il backend;
2. invia le credenziali tramite <code>credentials: 'include'</code>, così da includere i cookie di sessione;
3. interpreta le risposte JSON e gestisce le risposte senza contenuto (<code>204</code>);
4. converte gli errori HTTP in <code>ApiError</code>;
5. per le richieste che modificano i dati, recupera il token CSRF da <code>/api/auth/csrf</code> e lo invia nell'header <code>X-CSRF-TOKEN</code>;
6. imposta <code>Content-Type: application/json</code> per i body JSON, lasciando a <code>FormData</code> la gestione del multipart.

Le richieste di lettura non richiedono il token CSRF. Il recupero del token in corso viene condiviso tra le richieste concorrenti.

### Servizi per funzionalità

Le chiamate specifiche sono separate in moduli di servizio:

| Servizio | Percorso | Ambito |
|---|---|---|
| <code>authService</code> | <code>features/auth/services</code> | Accesso, registrazione, sessione e password. |
| <code>battleService</code> | <code>features/battle/services</code> | Sfide, stato e storico delle partite. |
| <code>deckService</code> | <code>features/decks/services</code> | Recupero, validazione e salvataggio dei mazzi. |
| <code>shopService</code> | <code>features/shop/services</code> | Pacchetti, inventario, acquisto e apertura. |
| <code>tradeService</code> | <code>features/trades/services</code> | Proposte e gestione degli scambi. |
| <code>profileService</code> | <code>features/profile/services</code> | Profilo, statistiche, password e avatar. |
| <code>dashboardService</code> | <code>features/dashboard/services</code> | Dashboard, crediti e accessi giornalieri. |
| <code>notificationService</code> | <code>shared/services</code> | Notifiche e stato di lettura. |
| <code>cardService</code> | <code>shared/services</code> | Regole, catalogo carte e collezione. |

Il Backoffice dispone di un modulo HTTP dedicato in <code>features/backoffice/api/backoffice.js</code>, che gestisce le proprie richieste, le operazioni di scrittura e l'esportazione CSV.

### Proxy di sviluppo

In modalità sviluppo, <code>vite.config.js</code> configura il proxy per inoltrare al backend le richieste dirette a:

- <code>/api</code>
- <code>/v3/api-docs</code>
- <code>/swagger-ui.html</code>

L'indirizzo del backend è configurabile tramite <code>VITE_BACKEND_URL</code>; se non viene impostato, viene utilizzato <code>http://localhost:8080</code>.

## 🚀 Configurazione e avvio

### Requisiti

- Node.js e npm;
- backend Wrinkle Wars avviato e raggiungibile;
- accesso al repository frontend.

### Installazione

Clona il repository e accedi alla cartella:

~~~bash
git clone https://github.com/gruppo-04-wrinklewars/frontend.git
cd frontend
~~~

Installa le dipendenze:

~~~bash
npm ci
~~~

### Configurazione delle variabili

Per puntare a un backend diverso da quello predefinito, crea un file <code>.env.local</code> nella cartella frontend:

~~~env
VITE_BACKEND_URL=http://localhost:8080
~~~

Il client API supporta anche <code>VITE_API_URL</code>. Se non viene valorizzata, le richieste utilizzano URL relativi e, durante lo sviluppo, passano attraverso il proxy di Vite.

> Le variabili con prefisso <code>VITE_</code> sono esposte al codice client: non inserire password, token privati o altri segreti.

### Avvio in sviluppo

Con il backend già avviato:

~~~bash
npm run dev
~~~

Vite avvierà il server di sviluppo e mostrerà nel terminale l'indirizzo locale da aprire nel browser.

### Avvio dell'intero progetto con Docker

Se si utilizza la configurazione Docker Compose dalla cartella principale del progetto, l'avvio previsto dal setup corrente è:

~~~bash
docker compose up -d --build --wait --wait-timeout 240
~~~

## ⚙️ Comandi disponibili

| Comando | Descrizione |
|---|---|
| <code>npm ci</code> | Installa le dipendenze definite nel lockfile. |
| <code>npm run dev</code> | Avvia il server Vite in sviluppo. |
| <code>npm run build</code> | Genera la build ottimizzata per la produzione. |
| <code>npm run preview</code> | Avvia un server locale per visualizzare la build. |
| <code>npm run lint</code> | Esegue ESLint sul progetto. |

Al momento <code>package.json</code> non definisce uno script dedicato ai test automatici del frontend.

## 🎨 Stile e risorse

Il progetto utilizza **CSS Modules** per mantenere gli stili delle singole pagine e dei componenti isolati, evitando collisioni tra classi.

Gli stili globali vengono importati da <code>src/style/index.css</code>, che raccoglie:

- reset e regole di base;
- tipografia;
- scrollbar;
- design tokens.

I token CSS sono organizzati in <code>src/style/tokens/</code> e definiscono i valori condivisi del design system, tra cui colori del brand, sfondi, stati, gradienti, tipografia, spaziature, raggi, ombre e dimensioni.

Le risorse grafiche sono in <code>src/assets/</code>, suddivise per tipologia: avatar, sfondi, banner e illustrazioni delle carte. La funzione condivisa <code>getAsset</code> aiuta a recuperare i percorsi delle risorse.

## 🔎 SEO

La configurazione SEO di base comprende:

- lingua italiana dichiarata in <code>index.html</code>;
- title e meta description;
- metadati Open Graph;
- canonical URL;
- <code>public/robots.txt</code>;
- <code>public/sitemap.xml</code>.

Le pagine dell'applicazione impostano inoltre metadati specifici quando necessario. Le pagine riservate agli utenti autenticati utilizzano <code>noindex, nofollow</code>, per evitare che contenuti privati vengano indicizzati.

**Prima della pubblicazione**, sostituire in <code>index.html</code> i riferimenti segnaposto <code>https://TUO-DOMINIO.it/</code> con il dominio definitivo e aggiornare canonical, Open Graph e immagine di anteprima.

## 📚 Documentazione collegata

- [Repository frontend](https://github.com/gruppo-04-wrinklewars/frontend)
- [Repository backend](https://github.com/gruppo-04-wrinklewars/backend)
- [Contratti API del backend](../backend/wrinkle-wars-backend/docs/API_CONTRACTS.md)
- [Swagger UI](http://localhost:8080/swagger-ui.html) — disponibile quando il backend è avviato.

## 👥 Team

Contributori individuati nello storico dei commit del frontend:

- [@mirkomentoITS](https://github.com/mirkomentoITS) — Mirko Mento
- [@danysalamone](https://github.com/danysalamone) — Daniel Salamone
- [@ivanlimbarinu](https://github.com/ivanlimbarinu) — Ivan Limbarinu

---

<div align="center">

**WRINKLE WARS** · *The Elders*

*Laboratorio Integrato · ITS Academy ICT Piemonte*

</div>
