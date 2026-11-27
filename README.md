# Vietnam in Numbers

A national statistics site for Vietnam, built for the make.fun bounty
"Make the best national statistics site" (`best-national-statistics-site-20261126-0539`).
It runs in a web browser from static files, on a desktop and on a phone, with
no network request and no build step.

## What it shows

- **Hero** — six key indicators for 2024/2025: population 102.3M, nominal GDP
  $476.3B, real GDP growth 7.09%, exports $405.5B, trade surplus $24.77B,
  consumer prices +3.63%.
- **Population** — the 1 April 2024 intercensal total (101,112,656) and the
  2025 average (102.3M), with a year switcher; urban/rural and male/female
  splits and the working-age share for 2025; fertility and the falling young
  share.
- **Economy** — real GDP growth 2019–2024 as a bar chart (select a bar to read
  that year), nominal GDP and GDP per capita with a VND/USD toggle, CPI,
  labour productivity, and unemployment labelled as a World Bank ILO-modeled
  estimate.
- **Trade** — exports vs imports chart, a sortable table of the 2024 trade
  figures (turnover $786.29B, exports $405.53B, imports $380.76B, surplus
  $24.77B, the US and China flows, FDI), and the "first above $400B" milestone.
- **Sources** — every figure named with its source and year.

## Why Vietnam

The story is specific and strong: exports passed $400B for the first time,
the 9th straight trade surplus, 7.09% growth against a 6–6.5% target, and a
population just past 102 million — on the edge of upper-middle-income status.

## Figures and sources

Primary source: **General Statistics Office of Viet Nam (GSO)**, 2024
full-year release (January 2025) and the 2025 average-population estimate.
GDP growth series 2019–2024, GDP per capita (nominal $4,627; PPP $16,372)
and unemployment (1.60%) come from the **World Bank, World Development
Indicators**; the 2024 growth target (6–6.5%) from the National Assembly.
Where two sources differ (nominal GDP: GSO $476.3B vs WDI $467.9B), the site
shows the GSO figure as primary and notes the other.

## Layout

- `main.ts` — the hand-in program (Node 22, standard library only): copies
  `app/` and `screenshots/` to `/output` and writes `dossier.json` with the
  vendored make.fun library.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `app/index.html` — page structure and prose.
- `app/style.css` — presentation (system fonts only; nothing loads over the
  network).
- `app/data.js` — the verified figures, one module.
- `app/charts.js` — hand-rolled SVG charts, no library.
- `app/app.js` — the controls: year switch, currency toggle, sortable table,
  chart selection.
- `screenshots/` — 3–4 real renders of the site's own code (cover first,
  one at phone size).

## Run it

Serve `app/` with any static server and open `index.html`, for example:

```
node serve.ts        # serves app/ at http://localhost:8080
```

Hand it in locally with:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

- `01-cover.png` — desktop hero, key indicators and population section.
- `02-economy.png` — desktop economy section with the GDP growth chart.
- `03-trade.png` — desktop trade section with the sortable table.
- `04-phone.png` — the hero at phone size (390 x 844).
