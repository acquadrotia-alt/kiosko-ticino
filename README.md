# Chiosco Ticino — Sito web

Sito vetrina, ricostruito da zero, per il **Chiosco Ticino**, il chiosco di cucina
di pesce direttamente sul fiume Ticino a Oleggio (NO).

Sito statico, senza dipendenze da build: HTML, CSS e un file JavaScript.
Si apre con un doppio clic o si pubblica su qualsiasi hosting statico
(GitHub Pages, Netlify, Vercel, un semplice server web…).

## Struttura

```
.
├── index.html          # pagina unica (hero, chi siamo, menu, galleria, recensioni, contatti)
├── css/style.css       # tema "chiosco sul fiume": acqua/teal, verde bosco, sabbia
├── js/main.js          # menu mobile, schede menu, galleria lightbox, animazioni, orari
├── assets/
│   ├── favicon.svg
│   └── img/            # fotografie (fiume, piatti, terrazza…)
└── README.md
```

## Caratteristiche

- Design moderno e responsive (mobile, tablet, desktop)
- Tema visivo ispirato al fiume: colori dell'acqua, del verde e della sabbia
- Menu a schede per categoria (Antipasti, Fritti, Primi, Secondi, Dolci)
- Galleria fotografica con lightbox
- Orari con evidenziazione automatica del giorno corrente e stato "aperto/chiuso"
- Recensioni reali degli ospiti e valutazione Google
- Mappa integrata e collegamenti a telefono, indicazioni e Google Maps
- Accessibile (navigazione da tastiera, `skip link`, testi alternativi)
- SEO: meta tag, Open Graph e dati strutturati Schema.org

## Dati dell'attività

- **Indirizzo:** Via Gallarate, 148 — 28047 Oleggio (NO)
- **Telefono:** +39 0321 936850
- **Orari:** 08:30 – 19:00 · chiuso il martedì
- **Cucina:** pesce, frittura, primi di mare · prezzi indicativi

## Pubblicazione su Cloudflare Pages

Trattandosi di un sito statico, **non serve alcun comando di build**.

### Metodo consigliato — collegando il repository Git

1. Vai su **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**
2. Seleziona il repository `acquadrotia-alt/kiosko-ticino`
3. Impostazioni di build:
   - **Framework preset:** `None`
   - **Build command:** *(lascia vuoto)*
   - **Build output directory:** `/`
4. **Save and Deploy** — il sito sarà online su `https://<progetto>.pages.dev`
5. (Opzionale) *Custom domains* → aggiungi `chioscoticino.com`

Ogni push sul branch aggiorna automaticamente il sito.

### Metodo alternativo — da riga di comando (Wrangler)

```bash
# richiede un CLOUDFLARE_API_TOKEN con permesso "Cloudflare Pages: Edit"
npx wrangler pages deploy . --project-name=chiosco-ticino
```

Il file `_headers` configura cache e intestazioni di sicurezza ed è letto
automaticamente da Cloudflare Pages.

## Pubblicazione con GitHub Pages (alternativa)

1. Impostazioni del repository → *Pages*
2. *Source*: branch desiderato, cartella `/root`
3. Il sito sarà online all'indirizzo indicato da GitHub

## Note

Le fotografie sono immagini di repertorio a tema (fiume e cucina di pesce),
pronte per essere sostituite con foto reali del locale. Il menu e i prezzi sono
indicativi e vanno confermati con l'attività.
