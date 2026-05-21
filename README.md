# Ricami & Legami

Mock e-commerce multibrand donna · outlet sale-forward in stile Net-a-Porter.

> Via Italia 61, 103 · 84047 Capaccio-Paestum (SA) · tel. 0828-1995903

## Punti d'ingresso

Apri questi due file per orientarti:

- **`Sitemap.html`** — indice visuale di tutte le pagine con thumbnail live
- **`Design System.html`** — token (colori, tipografia, spacing), componenti, note dev

## Stack

- **HTML statico** — nessun framework, niente build step
- **CSS modulare** — quattro stylesheet caricati a cascata:
  - `hi-fi-b.css` — base: token, type, button, chrome, landing page
  - `shop.css` — PLP, PDP, cart
  - `checkout.css` — checkout + conferma
  - `interactions.css` — drawer, mega menu, toast, banner, quick view, stati
- **JavaScript vanilla** — nessuna dipendenza:
  - `chrome.js` — inietta ribbon + utility + header + nav + footer condivisi via `<div data-chrome="head|foot">`
  - `interactions.js` — auto-monta cookie banner, mini cart drawer, mega menu, quick view, toast (esposto come `window.toast()`), mobile filter drawer
  - `image-slot.js` — web component `<image-slot>` per slot drag&drop persistenti
- **Font** — Cormorant Garamond (display) + Inter Tight (UI) via Google Fonts

## Struttura dei file

```
.
├── Sitemap.html              ← entry point: indice di tutto il progetto
├── Design System.html        ← token + componenti + code snippet
│
├── Ricami & Legami.html      ← landing (versione B)
├── Borse.html                ← PLP categoria con filtri
├── Prodotto.html             ← PDP
├── Carrello.html             ← cart
├── Checkout.html             ← checkout (3 step + validation)
├── Conferma.html             ← thank you
│
├── Carrello-vuoto.html       ← stato cart vuoto
├── Prodotto-esaurito.html    ← stato esaurito
├── 404.html                  ← page not found
│
├── index.html                ← wireframes esplorativi (3 varianti)
│
├── hi-fi-b.css               ← base styles + landing
├── shop.css                  ← PLP/PDP/cart
├── checkout.css              ← checkout + conferma
├── interactions.css          ← components + states
│
├── chrome.js                 ← header/footer condivisi
├── interactions.js           ← interazioni globali
└── image-slot.js             ← drag&drop image placeholder
```

## Design tokens

Tutti definiti in `:root` (vedi `Design System.html` per il blocco completo):

```css
--paper:        #F4F1EA;   /* warm cream */
--paper-2:      #EDE8DD;   /* sand */
--ink:          #1A1714;   /* near-black */
--ink-soft:     #4A453F;
--mid:          #8A8480;
--light:        #D8D2C5;
--line:         #E2DCCE;
--accent:       #9C3D2E;   /* terracotta — usato max 3-4 volte per pagina */
--accent-soft:  #F0E3DE;
--sale:         #B5311E;

--font-display: 'Cormorant Garamond', Georgia, serif;
--font-ui:      'Inter Tight', system-ui, sans-serif;
```

## Interazioni chiave

| Componente | File | Trigger |
|---|---|---|
| Mini cart drawer | `interactions.js` · `.drawer` | Click su "Borsa" in header, o `window.addToCart()` |
| Mega menu | `interactions.js` · `.megamenu` | Hover su link nav (`Abbigliamento`, `Designer`, `Borse`) |
| Quick view modale | `interactions.js` · `.qv-modal` | Hover su `.card` → bottone "Quick view" |
| Toast | `interactions.js` · `window.toast()` | Programmatico — `window.toast({title, body, action})` |
| Cookie banner | `interactions.js` · `.cookie-banner` | Auto-mostrato se `localStorage.getItem('rl.cookies') !== 'ok'` |
| Mobile filter drawer | `interactions.js` + `interactions.css` | < 980px viewport · bottone "Filtri" |
| Form validation | inline in `Checkout.html` | Click su "Conferma e paga" con campi mancanti |

Tutti i comportamenti si auto-attivano al `DOMContentLoaded` — non serve istanziare niente.

## Estendere il sistema

**Aggiungere una voce al mega menu** — modifica il dizionario `MEGA` in `interactions.js`:

```js
const MEGA = {
  'NuovaCategoria': {
    cols: [
      { h: 'Sezione', items: ['Voce 1', 'Voce 2', ...] },
      { promo: true, eyebrow: 'Promo', title: 'Titolo <em>display</em>' },
    ]
  },
};
```

**Aggiungere un'immagine drop-target** — usa il web component `<image-slot>`:

```html
<image-slot id="hero-main" placeholder="Hero campagna"></image-slot>
```

L'utente può trascinarci sopra un file immagine; la scelta persiste in localStorage.

**Mostrare un toast** — chiama da qualunque punto:

```js
window.toast({
  title: 'Aggiunto alla borsa',
  body: 'Lemaire · Croissant medium',
  action: 'Vedi borsa',
  onAction: () => window.openDrawer(),
});
```

## Note implementative

- **Niente Tailwind** di default. Se serve, mappa i token sopra in `tailwind.config.js`.
- **Niente ombre diffuse**. Solo ombre soffuse per drawer e modali.
- **Niente border-radius** tranne dove esplicito (drawer slide-in, swatch tondi, status pills).
- **Transizioni**: 150–240ms con `cubic-bezier(.2,.7,.2,1)` per drawer/modal, `ease` standard per hover.
- **Breakpoint**: `980px` (sotto: layout mobile-first; sopra: desktop).
- **L'`accent` (terracotta)** è una sottolineatura, non un fondo — usato per prezzi scontati, link CTA, e la "&" nel logo. Mai come background di sezione.
- **Italiano è la lingua di default**. Localizzare via attributo `lang` + JSON dei testi se necessario.

## Prossimi step suggeriti (non implementati)

Pronti da costruire sopra questa base:

- **Account flow** — login / registrazione / I miei ordini / Wishlist / Indirizzi salvati
- **Pagine designer** — vetrina dedicata al singolo brand (es. "Tutti i Lemaire")
- **The Edit / Magazine** — sezione editoriale (linkato in nav)
- **Risultati ricerca** + stato "nessun risultato"
- **Pagine servizio** — Aiuto, Spedizioni, Resi, Guida taglie, Chi siamo
- **Loading skeletons** — classe `.sk` già definita in `interactions.css`, da applicare sulle griglie durante fetch reali
- **Mobile polish** su PDP e Checkout (responsive base presente)
