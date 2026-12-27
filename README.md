# Il guardiano del faro

![Icona del gioco](icone/icona-192.png)

Gioco horror 3D in prima persona, in stile PS1. Sei il guardiano di un faro durante una tempesta: tieni accesa la lampada fino alle 06:00 mentre un sosia rifà i tuoi passi. Una notte dura 5 minuti.

Contiene lampi e spaventi improvvisi.

## Installare il gioco

Apri la pagina del gioco (il link di GitHub Pages), poi:

- **PC (Chrome o Edge):** premi "Installa l'app" nel menu del gioco, oppure l'icona di installazione nella barra degli indirizzi.
- **Android (Chrome):** premi "Installa l'app", oppure menu ⋮ e poi "Aggiungi a schermata Home".
- **iPhone e iPad (Safari):** Condividi, poi "Aggiungi alla schermata Home".

Dopo la prima apertura funziona anche senza internet.

## Comandi

| | PC | Telefono (in orizzontale) |
|---|---|---|
| Muoversi | WASD | joystick a sinistra |
| Guardare | mouse o frecce ← → | trascina a destra |
| Agire | tieni premuto E | tieni premuto Usa |
| Correre | Shift | tocca Corri |
| Pausa | Esc o P | II |

## Mettere il gioco online

1. Crea un repository **pubblico** su GitHub.
2. Carica tutti i file di questa cartella, compresa `icone`, nella pagina principale del repository.
3. Vai in **Settings > Pages**, scegli **Deploy from a branch**, ramo `main`, cartella `/ (root)`, e salva.
4. Dopo qualche minuto il gioco è su `https://TUO-NOME.github.io/NOME-REPOSITORY/`.

## File

- `index.html`: tutto il gioco. La difficoltà si regola nei blocchi `CFG` e `LEVELS`.
- `manifest.webmanifest`: nome, icona e orientamento dell'app.
- `sw.js`: fa funzionare il gioco offline.
- `three.min.js`: libreria Three.js 0.160.0, con licenza MIT (`LICENZA-three.txt`).
