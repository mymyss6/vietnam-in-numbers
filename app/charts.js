// Vietnam in Numbers — chart builders.
// Hand-rolled SVG, no library: the whole site stays a few small files and
// the first load stays light. Every chart is built from data.js at run time.

const SVGNS = 'http://www.w3.org/2000/svg';

function svgElement(tag, attrs) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
}

function textElement(x, y, content, attrs) {
  const el = svgElement('text', { x, y, ...attrs });
  el.textContent = content;
  return el;
}

// Vertical bar chart. `points` is [{ year, value, note }].
// Clicking a bar highlights it and reports the point through onSelect.
export function growthBarChart(container, points, onSelect) {
  const width = 640;
  const height = 260;
  const padLeft = 44;
  const padBottom = 30;
  const padTop = 26;
  const plotW = width - padLeft - 8;
  const plotH = height - padTop - padBottom;
  const max = Math.max(...points.map((p) => p.value));
  const slot = plotW / points.length;
  const barW = Math.min(52, slot * 0.62);

  const svg = svgElement('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': 'Real GDP growth by year, percent',
  });
  svg.classList.add('chart-svg');

  const baselineY = padTop + plotH;
  svg.appendChild(svgElement('line', {
    x1: padLeft, y1: baselineY, x2: width - 8, y2: baselineY,
    class: 'chart-axis',
  }));

  let selected = points.length - 1;

  points.forEach((point, i) => {
    const barH = (point.value / max) * plotH;
    const x = padLeft + i * slot + (slot - barW) / 2;
    const y = baselineY - barH;
    const isLast = i === points.length - 1;
    const rect = svgElement('rect', {
      x, y, width: barW, height: barH,
      class: 'chart-bar' + (isLast ? ' chart-bar--latest' : ''),
      tabindex: '0',
      role: 'button',
      'aria-label': `${point.year}: ${point.value.toFixed(2)} percent`,
    });
    rect.addEventListener('click', () => select(i));
    rect.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select(i);
      }
    });
    svg.appendChild(rect);
    svg.appendChild(textElement(x + barW / 2, y - 6,
      `${point.value.toFixed(2)}%`, { class: 'chart-value', 'text-anchor': 'middle' }));
    svg.appendChild(textElement(x + barW / 2, baselineY + 18,
      String(point.year), { class: 'chart-label', 'text-anchor': 'middle' }));
  });

  function select(i) {
    selected = i;
    svg.querySelectorAll('.chart-bar').forEach((bar, j) => {
      bar.classList.toggle('chart-bar--selected', j === i);
    });
    if (onSelect) onSelect(points[i]);
  }

  container.appendChild(svg);
  select(selected);
  return { select };
}

// Two-bar comparison: exports vs imports, with the surplus annotated.
export function tradeBars(container, exportsValue, importsValue, surplus) {
  const width = 640;
  const height = 240;
  const padLeft = 44;
  const padBottom = 30;
  const padTop = 26;
  const plotH = height - padTop - padBottom;
  const max = Math.max(exportsValue, importsValue);
  const bars = [
    { label: 'Exports', value: exportsValue, cls: 'chart-bar--exports' },
    { label: 'Imports', value: importsValue, cls: 'chart-bar--imports' },
  ];
  const svg = svgElement('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `Exports ${exportsValue} billion dollars, imports ${importsValue} billion dollars`,
  });
  svg.classList.add('chart-svg');
  const baselineY = padTop + plotH;
  svg.appendChild(svgElement('line', {
    x1: padLeft, y1: baselineY, x2: width - 8, y2: baselineY,
    class: 'chart-axis',
  }));
  const slot = (width - padLeft - 8) / bars.length;
  const barW = 110;
  bars.forEach((bar, i) => {
    const barH = (bar.value / max) * plotH;
    const x = padLeft + i * slot + (slot - barW) / 2;
    const y = baselineY - barH;
    svg.appendChild(svgElement('rect', {
      x, y, width: barW, height: barH, class: `chart-bar ${bar.cls}`,
    }));
    svg.appendChild(textElement(x + barW / 2, y - 6,
      `$${bar.value.toFixed(2)}B`, { class: 'chart-value', 'text-anchor': 'middle' }));
    svg.appendChild(textElement(x + barW / 2, baselineY + 18,
      bar.label, { class: 'chart-label', 'text-anchor': 'middle' }));
  });
  const note = document.createElement('p');
  note.className = 'chart-note';
  note.textContent = `Trade surplus: $${surplus.toFixed(2)}B — the 9th consecutive surplus year.`;
  container.appendChild(svg);
  container.appendChild(note);
}

// Horizontal stacked split bar (urban/rural, male/female).
// `parts` is [{ label, share, value, cls }] with shares summing to 100.
export function splitBar(container, parts) {
  const bar = document.createElement('div');
  bar.className = 'split-bar';
  bar.setAttribute('role', 'img');
  bar.setAttribute('aria-label', parts.map((p) => `${p.label} ${p.share}%`).join(', '));
  for (const part of parts) {
    const seg = document.createElement('div');
    seg.className = `split-bar__seg ${part.cls}`;
    seg.style.width = `${part.share}%`;
    seg.textContent = `${part.label} ${part.share}%`;
    bar.appendChild(seg);
  }
  container.appendChild(bar);
  const legend = document.createElement('p');
  legend.className = 'chart-note';
  legend.textContent = parts.map((p) => `${p.label}: ${p.value}M`).join(' · ');
  container.appendChild(legend);
}
