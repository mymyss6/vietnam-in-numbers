# vietnam-in-numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mymyss6/vietnam-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mymyss6/vietnam-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Vietnam in Numbers is a static, offline national statistics site for Vietnam (2024, GSO / World Bank WDI): population, GDP, trade and prices, with a working year switcher, VND/USD toggle, sortable trade table and hand-drawn SVG charts.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=bzmks2cy&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>

## Sources

- Primary source: General Statistics Office of Viet Nam (GSO), 2024 full-year release (January 2025) and the 2025 average-population estimate.
- The GDP growth series 2019–2024 and the 1.60% unemployment figure come from the World Bank, World Development Indicators; the unemployment figure is the World Bank's ILO-modeled estimate, not a GSO figure.
- Where sources differ (nominal GDP: GSO $476.3B vs WDI $467.9B), the site shows the GSO figure as primary and notes the other.
- To view the site in a browser, serve `app/` with any static server and open `index.html`; the site makes no network requests.
