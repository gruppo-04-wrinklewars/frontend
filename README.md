# Wrinkle Wars — Frontend

L'interfaccia segue i componenti originali del branch `main`.

## Avvio

Dalla cartella principale esegui `docker compose up -d --build --wait --wait-timeout 240`. Per lo sviluppo, con il backend già avviato, esegui `npm.cmd ci` e `npm.cmd run dev` nella cartella `frontend`.

Le feature chiamano i propri servizi. Il client HTTP e le funzioni usate da più feature sono in `src/shared`. La sessione è in `src/shared/context/Context.jsx`. I cookie sono gestiti dal backend e le scritture inviano il token CSRF.

Il contratto è in `../backend/wrinkle-wars-backend/docs/API_CONTRACTS.md`. A stack avviato, Swagger è disponibile su [localhost:8080](http://localhost:8080/swagger-ui.html).
