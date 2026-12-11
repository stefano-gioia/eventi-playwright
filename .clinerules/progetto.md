# Progetto Eventi ITS

## Stack
- Angular 22 con componenti standalone, signals e controllo di flusso `@if` / `@for`.
- Applicazione zoneless, senza backend: le iscrizioni sono salvate in localStorage.
- Stili in CSS semplice, un file `.css` per componente. Niente librerie UI.

## Struttura
- `src/app/eventi.data.ts`: elenco degli eventi.
- `src/app/eventi.service.ts`: stato dell'app (eventi e iscrizioni).
- `src/app/evento-card/`: card di un evento nell'elenco.
- `src/app/dettaglio-evento/`: finestra di dettaglio con il form di iscrizione.
- `src/app/pagine/`: pagine dell'app (elenco, iscrizioni, informazioni).

## Regole
- Modifiche piccole: un problema alla volta.
- Nomi di variabili, componenti e testi dell'interfaccia in italiano, come nel resto del progetto.
- Non aggiungere dipendenze npm.
- L'app deve funzionare da 360px di larghezza in su e deve essere usabile da tastiera.
- Dopo ogni modifica l'app deve compilare senza errori (`npm run build`).
