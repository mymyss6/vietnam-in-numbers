// Vietnam in Numbers — page interactions.
// One job: wire the controls the page offers (year switch, currency toggle,
// sortable table, chart selection) to the figures in data.js.

import {
  KPI_CARDS,
  POPULATION,
  GDP_GROWTH,
  ECONOMY,
  TRADE,
  TRADE_ROWS,
  TRADE_NOTES,
  SOURCES,
} from './data.js';
import { growthBarChart, tradeBars, splitBar } from './charts.js';

function el(id) {
  return document.getElementById(id);
}

function renderKpis() {
  const wrap = el('kpi-grid');
  for (const card of KPI_CARDS) {
    const figure = document.createElement('article');
    figure.className = 'kpi';
    const value = document.createElement('p');
    value.className = 'kpi__value';
    value.textContent = card.value;
    const label = document.createElement('h3');
    label.className = 'kpi__label';
    label.textContent = card.label;
    const context = document.createElement('p');
    context.className = 'kpi__context';
    context.textContent = card.context;
    figure.append(value, label, context);
    wrap.appendChild(figure);
  }
}

function renderPopulation(year) {
  const snap = POPULATION[year];
  el('pop-year-label').textContent = snap.yearLabel;
  el('pop-year-note').textContent = snap.yearNote;
  el('pop-total').textContent = snap.total;
  el('pop-total-note').textContent = snap.totalNote;
  el('pop-fertility').textContent = snap.fertility;
  el('pop-young').textContent = snap.youngShare;

  const splits = el('pop-splits');
  splits.replaceChildren();
  if (snap.splits) {
    splitBar(splits, [
      { label: 'Urban', share: snap.splits.urban.share, value: snap.splits.urban.value, cls: 'split-bar__seg--urban' },
      { label: 'Rural', share: snap.splits.rural.share, value: snap.splits.rural.value, cls: 'split-bar__seg--rural' },
    ]);
    splitBar(splits, [
      { label: 'Male', share: snap.splits.male.share, value: snap.splits.male.value, cls: 'split-bar__seg--male' },
      { label: 'Female', share: snap.splits.female.share, value: snap.splits.female.value, cls: 'split-bar__seg--female' },
    ]);
    const working = document.createElement('p');
    working.className = 'chart-note';
    working.textContent = `Working age (15–59): ${snap.splits.workingAge.value}% of the population.`;
    splits.appendChild(working);
  } else {
    const note = document.createElement('p');
    note.className = 'chart-note';
    note.textContent = 'Urban/rural, sex and working-age splits are published for the 2025 average — switch the year to 2025 to see them.';
    splits.appendChild(note);
  }

  document.querySelectorAll('[data-pop-year]').forEach((button) => {
    const active = Number(button.dataset.popYear) === Number(year);
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function renderEconomy() {
  const detail = el('gdp-detail');
  growthBarChart(el('gdp-chart'), GDP_GROWTH, (point) => {
    detail.textContent = `${point.year}: real GDP grew ${point.value.toFixed(2)}% — ${point.note}.`;
  });

  const gdpValue = el('gdp-value');
  const perCapitaValue = el('percapita-value');
  function setCurrency(currency) {
    if (currency === 'usd') {
      gdpValue.textContent = ECONOMY.gdpUsd;
      perCapitaValue.textContent = ECONOMY.gdpPerCapitaUsd;
    } else {
      gdpValue.textContent = ECONOMY.gdpVnd;
      perCapitaValue.textContent = ECONOMY.gdpPerCapitaVnd;
    }
    document.querySelectorAll('[data-currency]').forEach((button) => {
      const active = button.dataset.currency === currency;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }
  document.querySelectorAll('[data-currency]').forEach((button) => {
    button.addEventListener('click', () => setCurrency(button.dataset.currency));
  });
  setCurrency('usd');

  el('cpi-value').textContent = ECONOMY.cpi;
  el('productivity-value').textContent = ECONOMY.productivityVnd;
  el('unemployment-value').textContent = ECONOMY.unemployment;
}

function renderTrade() {
  tradeBars(el('trade-chart'), TRADE.exports, TRADE.imports, TRADE.surplus);

  const body = el('trade-body');
  let rows = [...TRADE_ROWS];
  let sortKey = 'value';
  let sortDir = -1;

  function drawRows() {
    body.replaceChildren();
    for (const row of rows) {
      const tr = document.createElement('tr');
      const name = document.createElement('td');
      name.textContent = row.indicator;
      const value = document.createElement('td');
      value.className = 'num';
      value.textContent = `$${row.value.toFixed(2)}B`;
      const change = document.createElement('td');
      change.className = 'num';
      change.textContent = row.change;
      const note = document.createElement('td');
      note.textContent = row.note;
      tr.append(name, value, change, note);
      body.appendChild(tr);
    }
  }

  function sortBy(key) {
    if (sortKey === key) {
      sortDir = -sortDir;
    } else {
      sortKey = key;
      sortDir = key === 'indicator' ? 1 : -1;
    }
    rows.sort((a, b) => {
      if (key === 'indicator') return sortDir * a.indicator.localeCompare(b.indicator);
      return sortDir * (a.value - b.value);
    });
    document.querySelectorAll('[data-sort]').forEach((th) => {
      const active = th.dataset.sort === key;
      th.setAttribute('aria-sort', active ? (sortDir === 1 ? 'ascending' : 'descending') : 'none');
    });
    drawRows();
  }

  document.querySelectorAll('[data-sort]').forEach((th) => {
    th.addEventListener('click', () => sortBy(th.dataset.sort));
    th.setAttribute('tabindex', '0');
    th.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        sortBy(th.dataset.sort);
      }
    });
  });

  rows.sort((a, b) => b.value - a.value);
  drawRows();

  const notes = el('trade-notes');
  for (const note of TRADE_NOTES) {
    const li = document.createElement('li');
    li.textContent = note;
    notes.appendChild(li);
  }
}

function renderSources() {
  const list = el('source-list');
  for (const source of SOURCES) {
    const item = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = source.name;
    const what = document.createElement('span');
    what.textContent = ` — ${source.what} (${source.when}).`;
    item.append(name, what);
    list.appendChild(item);
  }
}

renderKpis();
renderPopulation(2025);
renderEconomy();
renderTrade();
renderSources();

document.querySelectorAll('[data-pop-year]').forEach((button) => {
  button.addEventListener('click', () => renderPopulation(Number(button.dataset.popYear)));
});
