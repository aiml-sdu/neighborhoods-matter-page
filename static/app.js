{
const D = window.DATA, $ = id => document.getElementById(id);

// What each change does to an entity: '' untouched, 'gone' removed, 'hid' text hidden, 'hid blank' text and metadata hidden.
const state = (cond, i) => {
  const k = D.nodes[i][2];
  switch (cond) {
    case 'cited': return k === 'c' ? 'gone' : '';
    case 'random': return D.random.includes(i) ? 'gone' : '';
    case 'iso': return k === 'c' ? '' : 'gone';
    case 'text': return k === 'c' ? '' : 'hid';
    case 'rem': return k === 'v' ? 'gone' : '';
    case 'mask': return k === 'v' ? 'hid blank' : '';
    default: return '';
  }
};
const graph = cond => {
  const st = D.nodes.map((_, i) => state(cond, i));
  const edge = c => ([a, b]) => `<line class="${c}${st[a] === 'gone' || st[b] === 'gone' ? ' gone' : ''}" x1="${D.nodes[a][0]}" y1="${D.nodes[a][1]}" x2="${D.nodes[b][0]}" y2="${D.nodes[b][1]}"/>`;
  return D.links.map(edge('e')).join('') + D.path.map(edge('p')).join('') + D.nodes.map(([x, y, k], i) => {
    const r = { c: 15, v: 12, n: 9 }[k];
    return `<g class="N ${st[i]}">${k === 'c' ? `<circle class="ring" cx="${x}" cy="${y}" r="21"/>` : ''}<circle class="n${k}" cx="${x}" cy="${y}" r="${r}"/>${st[i].includes('blank') ? `<text x="${x}" y="${y + 5}" text-anchor="middle">?</text>` : ''}</g>`;
  }).join('');
};
const pct = v => (Number.isInteger(v) ? v : v.toFixed(1)) + '%';

$('g-hero').innerHTML = graph('base');
$('menu').innerHTML = D.conditions.map(c => (c.group ? `<p>${c.group}</p>` : '') + `<button id="c-${c.id}" data-c="${c.id}">${c.name}</button>`).join('');
$('bars').innerHTML = D.systems.map((s, i) => `<div class="b"><span>${s}</span><b></b><div><i></i><u style="--b:${D.base[i]}%"></u></div></div>`).join('');

const show = id => {
  const c = D.conditions.find(x => x.id === id);
  document.querySelectorAll('#menu button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === id));
  $('g-lab').innerHTML = graph(id);
  $('g-name').textContent = c.name;
  $('g-text').textContent = c.text;
  [...$('bars').children].forEach((el, i) => {
    el.querySelector('i').style.setProperty('--w', c.acc[i] + '%');
    el.querySelector('b').textContent = id === 'base' ? pct(c.acc[i]) : `${pct(D.base[i])} → ${pct(c.acc[i])}`;
  });
};
$('menu').onclick = e => { if (e.target.dataset.c) show(e.target.dataset.c); };
show('cited');

$('table').innerHTML = `<table><thead><tr><th scope="col">Change to the graph</th>${D.systems.map(s => `<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${D.conditions.map(c => `<tr><th scope="row">${c.name}</th>${c.acc.map((v, i) => `<td><b>${pct(v)}</b>${c.chg ? `<small>${pct(c.chg[i])} changed</small>` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('bib').textContent); $('copy').textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('bib')); $('copy').textContent = 'Selected, press Ctrl+C'; }
  setTimeout(() => { $('copy').textContent = 'Copy BibTeX'; }, 2000);
};
}
