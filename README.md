# European Camp Bruxelles – Guida

Web app (PWA) per gli studenti dell’European Camp Bruxelles di United Network (simulazione del Parlamento Europeo):
video sui luoghi di Bruxelles con schede e quiz, visite guidate a piedi di Bruges e Gand con audioguida, sezione Svago. Italiano e inglese.
Nata come copia della MUNER NY App (stessa base tecnica).

## Dove si modificano i contenuti
- `src/data/videos.ts` e `src/data/videoFiles.ts` – i video di Bruxelles (schede, quiz, file in `public/video/`)
- `src/data/tours/bruges.ts`, `src/data/tours/gand.ts` – le visite a piedi (tappe, audioguide, giochi, mappa)
- `src/data/svago.ts`, `src/data/crosswords.ts`, `src/data/europeMap.ts` – i giochi
- `src/i18n.tsx` – i testi dell’interfaccia

## Pubblicazione (Cloudflare Pages)
- Framework preset: Vite · Build command: `npm run build` · Output: `dist`
- Ogni caricamento su GitHub (branch `main`) viene pubblicato automaticamente; gli altri rami diventano anteprime.

## Sviluppo locale (facoltativo)
```
npm install
npm run dev
```
