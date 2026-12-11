# Eventi ITS · missioni con Playwright MCP

Una piccola app Angular per iscriversi agli eventi della scuola. Su un monitor grande sembra finita e fatta bene,
ma è stata scritta "a occhio", senza mai provarla davvero nel browser con dimensioni e modi d'uso diversi.

Il vostro compito: farla provare a Cline con **Playwright MCP**, trovare i problemi, correggerli e
**farli verificare all'agente stesso**, invece di scoprire voi gli errori dopo che l'agente vi ha detto "ho finito".

## 1. Preparazione

```bash
git clone <indirizzo-del-repo>
cd eventi-playwright
npm install
npm start
```

L'app si apre su http://localhost:4200. Lasciate il terminale aperto: `npm start` deve restare attivo durante le missioni.

## 2. Collegare Playwright a Cline

1. Nella barra in basso della chat di Cline cliccate l'icona **Manage MCP Servers**, poi l'ingranaggio.
2. Nel pannello **Customize**, scheda **MCP**, sottoscheda **Installed**, cliccate **Edit Configuration**.
3. Incollate questa configurazione e salvate:

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "cmd",
      "args": ["/c", "npx", "-y", "@playwright/mcp@latest", "--browser=msedge"],
      "timeout": 60,
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

4. Dopo qualche secondo accanto a **Playwright** deve comparire il pallino verde. Se è rosso, cliccate **Retry Connection**.

Note:
- `cmd /c` serve su Windows. Su macOS e Linux usate `"command": "npx"` e togliete `"/c"` e `"npx"` dagli argomenti.
- `--browser=msedge` usa Microsoft Edge. Se preferite Chrome, togliete questa opzione.
- Il banner di Edge "unsupported command-line flag" è normale: indica che il browser è pilotato da Playwright.

**Chi usa Claude Code** può collegare lo stesso server dal terminale, nella cartella del progetto:

```bash
claude mcp add playwright -- npx -y @playwright/mcp@latest --browser=msedge
```

e controllarne lo stato con `/mcp`.

## 3. Le missioni

Consigli prima di iniziare:
- **Una missione per task.** Quando passate alla missione successiva, aprite un task nuovo (`/newtask` o il pulsante +).
- Scrivete richieste corte e precise.
- Leggete sempre quale strumento Cline vuole usare prima di approvarlo.

### Missione 1 · Primo sguardo
Chiedete a Cline di aprire http://localhost:4200 con Playwright e di descrivervi cosa vede: quali pagine ci sono,
quanti eventi, cosa succede cliccando su un evento.

### Missione 2 · Desktop e smartphone
Fate provare l'app a **1280x800** e a **360x740** (uno smartphone piccolo).
Chiedete a Cline di elencare in un file `bug-report.md` tutto quello che non funziona o si vede male,
indicando per ogni problema: pagina, dimensione dello schermo, cosa succede, cosa ci si aspetterebbe.

### Missione 3 · Solo tastiera
Fate usare l'app **solo con la tastiera** (Tab, Invio, Esc): si riesce ad aprire un evento? A chiuderlo? A iscriversi?
Aggiungete i problemi trovati a `bug-report.md`.

### Missione 4 · Iscrizioni strane
Fate provare il form di iscrizione con dati "cattivi": campi vuoti, email sbagliate, numeri di persone assurdi,
più persone dei posti disponibili. Controllate anche la pagina "Le mie iscrizioni" e il numero di posti
sulle card dopo un'iscrizione. Aggiungete tutto a `bug-report.md`.

### Missione 5 · Correggi e verifica
Scegliete un problema dal `bug-report.md` e chiedete a Cline di correggerlo.
La richiesta deve finire così:

> Poi verifica con Playwright a 360px e a 1280px che il problema sia risolto e che non ci siano nuovi problemi.
> Se qualcosa non va, correggi e verifica di nuovo.

Ripetete per altri problemi, uno alla volta. Fate un commit dopo ogni correzione riuscita.

### Missione 6 · Rendilo una regola
Aggiungete in `.clinerules/` una regola che chieda a Cline di verificare con Playwright ogni modifica
all'interfaccia, senza che dobbiate ricordarglielo ogni volta. Provatela su una nuova correzione:
la verifica parte da sola?

### Missione extra · Migliorie
Quando i problemi sono sistemati: chiedete a Cline una piccola miglioria a scelta
(filtro per categoria, ricerca per titolo, tema scuro...) e fatela verificare con Playwright prima di accettarla.

## Comandi utili

| Comando | A cosa serve |
|---|---|
| `npm start` | Avvia l'app su http://localhost:4200 |
| `npm run build` | Controlla che l'app compili |
