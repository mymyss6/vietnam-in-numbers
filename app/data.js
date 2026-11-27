// Vietnam in Numbers — verified figures.
// Primary source: General Statistics Office of Viet Nam (GSO), 2024 full-year
// release (published January 2025) and the 2025 average-population estimate.
// World Bank World Development Indicators (WDI) where a figure is labelled WDI.
// Every number below is a published figure; nothing here is estimated by us.

export const COUNTRY = {
  name: 'Vietnam',
  localName: 'Việt Nam',
  region: 'Southeast Asia',
  dataYear: 2024,
};

// Hero key indicators. Each card shows a value, a label, and its year + source.
export const KPI_CARDS = [
  {
    id: 'population',
    value: '102.3M',
    label: 'Average population',
    context: '2025 estimate · GSO',
  },
  {
    id: 'gdp',
    value: '$476.3B',
    label: 'Nominal GDP',
    context: '2024 · GSO',
  },
  {
    id: 'growth',
    value: '7.09%',
    label: 'Real GDP growth',
    context: '2024 · GSO',
  },
  {
    id: 'exports',
    value: '$405.5B',
    label: 'Exports',
    context: '2024 · first above $400B',
  },
  {
    id: 'surplus',
    value: '$24.77B',
    label: 'Trade surplus',
    context: '2024 · 9th straight year',
  },
  {
    id: 'cpi',
    value: '+3.63%',
    label: 'Consumer prices',
    context: '2024 · target below 4%',
  },
];

// Population snapshots. The 2024 figure is the intercensal survey total
// (1 April 2024); the 2025 splits are the published 2025 averages.
export const POPULATION = {
  2024: {
    yearLabel: '1 April 2024',
    yearNote: 'Intercensal survey total',
    total: '101,112,656',
    totalNote: '3rd in Southeast Asia, 16th in the world',
    fertility: '1.91',
    youngShare: '23.5%',
    splits: null,
  },
  2025: {
    yearLabel: '2025 average',
    yearNote: 'GSO estimate',
    total: '102.3M',
    totalNote: '+1.0M (+0.99%) vs 2024',
    fertility: '1.93',
    youngShare: '22.8%',
    splits: {
      urban: { value: 39.4, share: 38.6, label: 'Urban' },
      rural: { value: 62.9, share: 61.4, label: 'Rural' },
      male: { value: 51.0, share: 49.9, label: 'Male' },
      female: { value: 51.3, share: 50.1, label: 'Female' },
      workingAge: { value: 63, label: 'Working age (15–59)' },
    },
  },
};

// Real GDP growth, % per year (World Bank WDI).
export const GDP_GROWTH = [
  { year: 2019, value: 7.36, note: 'Pre-pandemic' },
  { year: 2020, value: 2.87, note: 'COVID-19 year' },
  { year: 2021, value: 2.55, note: 'Delta wave' },
  { year: 2022, value: 8.54, note: 'Rebound year' },
  { year: 2023, value: 4.98, note: 'Slower global demand' },
  { year: 2024, value: 7.09, note: 'Above the 6–6.5% target' },
];

// Economy figures with both currencies where both are published.
export const ECONOMY = {
  gdpVnd: '11.51 quadrillion VND',
  gdpUsd: '$476.3B',
  gdpPerCapitaVnd: '114M VND',
  gdpPerCapitaUsd: '$4,700',
  gdpPerCapitaPpp: '$16,372',
  cpi: '+3.63%',
  cpiQ4: '+2.87%',
  productivityVnd: '221.9M VND / worker',
  // World Bank, ILO-modeled estimate — labelled as such wherever shown.
  unemployment: '1.60%',
  unemploymentSource: 'World Bank, ILO-modeled estimate, 2024',
};

// Trade, 2024 (GSO). The table rows are sortable by indicator or by value.
export const TRADE = {
  turnover: 786.29,
  exports: 405.53,
  imports: 380.76,
  surplus: 24.77,
};

export const TRADE_ROWS = [
  { indicator: 'Total trade turnover', value: 786.29, change: '+15.4%', note: 'All-time high' },
  { indicator: 'Exports', value: 405.53, change: '+14.3%', note: 'First time above $400B' },
  { indicator: 'Imports', value: 380.76, change: '+16.7%', note: '' },
  { indicator: 'Trade surplus', value: 24.77, change: '—', note: '9th consecutive year' },
  { indicator: 'Exports to the United States', value: 119.6, change: '—', note: 'Surplus with the US: $104.6B' },
  { indicator: 'Imports from China', value: 144.3, change: '—', note: 'Deficit with China: $83.7B' },
  { indicator: 'Domestic-sector exports', value: 114.59, change: '—', note: '28.3% of exports' },
  { indicator: 'Foreign-invested-sector exports', value: 290.94, change: '—', note: '71.7% of exports' },
  { indicator: 'Registered FDI', value: 38.23, change: '−3.0%', note: '' },
  { indicator: 'Realised FDI', value: 25.35, change: '+9.4%', note: 'Highest ever' },
];

export const TRADE_NOTES = [
  '37 export items each passed $1B — together 94.3% of export revenue.',
  'Exports to the US ($119.6B) are the largest single market; China ($144.3B of imports) the largest source.',
];

export const SOURCES = [
  {
    name: 'General Statistics Office of Viet Nam (GSO)',
    what: 'Population, GDP, CPI, trade and FDI — 2024 full-year release',
    when: '2024 full-year release, January 2025; 2025 average population, GSO estimate',
  },
  {
    name: 'World Bank — World Development Indicators',
    what: 'GDP growth series 2019–2024; GDP per capita (nominal $4,627; PPP $16,372); unemployment, ILO-modeled',
    when: '2024',
  },
  {
    name: 'National Assembly of Viet Nam',
    what: '2024 GDP growth target, 6–6.5%',
    when: '2024',
  },
];
