/* =========================================================
   Sophia XV — atmosphere layer.
   Runs when index.html has rendered the sections ('sophia:render'),
   before the page's own scroll animations are created, so every
   ScrollTrigger measures the page with these additions in place.
   ========================================================= */
(() => {
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (min-width:900px)').matches;
const R = (a, b) => a + Math.random() * (b - a);

/* ---------- SVG library ---------- */
const SVG = {
  /* monarch butterfly — on Día de Muertos, the souls returning home */
  bat: '<svg viewBox="0 0 100 64"><g stroke="#1a0a06" stroke-width="2.4" stroke-linejoin="round"><path fill="#F28C28" d="M48 30C40 8 18 0 6 6 0 10 4 26 14 32c8 4 22 2 34-2z"/><path fill="#E8761A" d="M48 33c-10 3-26 7-30 17-2 8 8 12 16 8 8-4 12-14 14-25z"/><path fill="#F28C28" d="M52 30C60 8 82 0 94 6c6 4 2 20-8 26-8 4-22 2-34-2z"/><path fill="#E8761A" d="M52 33c10 3 26 7 30 17 2 8-8 12-16 8-8-4-12-14-14-25z"/><path fill="none" stroke-width="1.4" d="M48 30L20 13M48 30L11 25M52 30L80 13M52 30L89 25M48 35L27 49M52 35L73 49"/></g><rect x="47" y="20" width="6" height="28" rx="3" fill="#1a0a06"/><g fill="#fff"><circle cx="9" cy="9" r="1.7"/><circle cx="91" cy="9" r="1.7"/><circle cx="6" cy="17" r="1.2"/><circle cx="94" cy="17" r="1.2"/><circle cx="20" cy="55" r="1.2"/><circle cx="80" cy="55" r="1.2"/></g></svg>',
  corner: '<svg class="corner {p}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M3 61V22C3 11 11 3 22 3h39"/><path d="M3 42c11 0 17-6 17-17"/><path d="M25 3c0 11-6 17-17 17"/><circle cx="11" cy="11" r="3"/><path d="M32 7c6 4 11 4 17 0M7 32c4 6 4 11 0 17"/><path d="M14 22c4-2 6-4 8-8"/></svg>',
  rose: '<svg viewBox="0 0 120 300" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path pathLength="1" d="M60 300C58 250 66 200 60 120"/><path pathLength="1" d="M61 230c-14-6-26-2-34 8 12 4 24 2 34-8zM60 190c14-8 28-6 36 4-12 6-26 4-36-4z"/><path pathLength="1" d="M60 250l-6-5M61 210l6-4M60 160l-6-4"/><path pathLength="1" d="M60 120c-16-2-26-14-24-30 6-14 22-18 30-12 10-8 26-2 28 12 2 16-10 28-26 30z"/><path pathLength="1" d="M60 118c-8-8-8-20 2-26 8 4 10 16 2 24M50 96c4-8 14-10 20-4"/></svg>',
  bow: '<svg viewBox="0 0 100 60" fill="currentColor"><path d="M50 30C38 14 16 6 8 14s4 28 20 30c10 1 18-6 22-14zM50 30c12-16 34-24 42-16s-4 28-20 30c-10 1-18-6-22-14z"/><path d="M44 34l-12 26 10-4 6 6 4-24zM56 34l12 26-10-4-6 6-4-24z"/><circle cx="50" cy="31" r="8"/></svg>',
  roseWindow: (() => { let p = ''; for (let i = 0; i < 12; i++) p += `<ellipse cx="0" cy="-58" rx="13" ry="30" transform="rotate(${i * 30})"/><line x1="0" y1="-30" x2="0" y2="-95" transform="rotate(${i * 30 + 15})"/>`; return `<svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width="1" color="#E2B260"><circle r="96"/><circle r="90"/><circle r="30"/><circle r="22"/>${p}<circle r="8"/></svg>`; })(),
  tracery: '<svg viewBox="0 0 100 40" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".8"><path d="M2 40Q2 10 50 2Q98 10 98 40"/><path d="M10 40Q10 16 50 9Q90 16 90 40"/><circle cx="50" cy="22" r="6"/><circle cx="40" cy="28" r="4"/><circle cx="60" cy="28" r="4"/></svg>',
  web: '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width=".8"><path d="M0 0L200 60M0 0L170 130M0 0L110 190M0 0L40 200M0 0L200 10"/><path d="M40 12Q30 28 34 38Q20 34 8 40"/><path d="M90 28Q70 60 76 84Q46 74 20 90"/><path d="M140 44Q112 92 120 128Q76 114 34 138"/><path d="M190 58Q150 120 160 170Q104 150 50 186"/></svg>',
  /* calavera de azúcar */
  skull: '<svg viewBox="0 0 60 70"><path fill="#F4EDE4" d="M30 2C14 2 4 14 4 29c0 9 4 15 10 19v10c0 3 2 5 5 5h22c3 0 5-2 5-5V48c6-4 10-10 10-19C56 14 46 2 30 2z"/><circle cx="19" cy="31" r="8" fill="#E5197A"/><circle cx="41" cy="31" r="8" fill="#1FB5A8"/><circle cx="19" cy="31" r="3.4" fill="#FFB238"/><circle cx="41" cy="31" r="3.4" fill="#FFB238"/><path d="M30 39l-4 7h8z" fill="#C8102E"/><path d="M20 54h20M24 50v8M30 50v8M36 50v8" stroke="#3a2416" stroke-width="1.4"/><g fill="#FFB238"><circle cx="30" cy="11" r="3"/><circle cx="25" cy="14.5" r="2.5"/><circle cx="35" cy="14.5" r="2.5"/><circle cx="30" cy="18" r="2.5"/></g><circle cx="30" cy="14.5" r="1.8" fill="#E5197A"/><path d="M8 22c3-2 5-2 7 0M45 22c2-2 4-2 7 0" stroke="#7B2CBF" stroke-width="1.6" fill="none"/></svg>',
  heart: '<svg viewBox="0 0 100 100"><path fill="#C8102E" stroke="#5e0715" stroke-width="2" d="M50 88C20 66 8 48 8 32 8 18 19 8 32 8c8 0 14 4 18 10 4-6 10-10 18-10 13 0 24 10 24 24 0 16-12 34-42 56z"/><path d="M28 24c-6 2-9 8-8 14" stroke="#ff9aa8" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
  star: '<svg viewBox="0 0 100 100"><path fill="#FFB238" stroke="#7a4a00" stroke-width="2.5" stroke-linejoin="round" d="M50 6l12 30h32L68 56l10 32-28-19-28 19 10-32L6 36h32z"/></svg>',
  boot: '<svg viewBox="0 0 80 90"><path fill="#7A2410" stroke="#2a0d05" stroke-width="2" stroke-linejoin="round" d="M16 2h28l3 44c1 7 6 11 15 14 9 3 15 9 15 16v6H40l-5-7h-9v7H14l2-36z"/><path d="M20 12h20M22 24c5 5 11 5 16 0M20 37c7 4 15 4 22 0" stroke="#FFB238" stroke-width="2" fill="none"/><path fill="#2a0d05" d="M14 80h12v8H14zM40 82h37v6H40z"/><circle cx="72" cy="76" r="2" fill="#FFB238"/></svg>',
  crown: '<svg viewBox="0 0 120 60" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 52L20 16 40 36 60 6 80 36 100 16 108 52Z"/><path d="M12 52h96" stroke-width="5"/><circle cx="20" cy="13" r="4" fill="currentColor"/><circle cx="60" cy="4" r="4" fill="currentColor"/><circle cx="100" cy="13" r="4" fill="currentColor"/><circle cx="60" cy="38" r="5" fill="#C8102E" stroke="none"/></svg>',
  cardArt: '<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M50 118V50"/><path d="M50 92c-12-6-22-2-28 6 10 3 20 1 28-6zM50 74c12-6 22-2 28 6-10 3-20 1-28-6z"/><path d="M50 50c-14-2-22-12-20-26 5-12 19-15 26-10 8-7 22-2 24 10 2 14-8 24-22 26z" fill="rgba(200,16,46,.55)"/><path d="M50 48c-7-7-7-17 2-22 7 4 8 14 2 21"/><path d="M50 100l-5-4M50 84l5-3M50 64l-5-3"/><circle cx="50" cy="8" r="2"/><path d="M30 10c6 4 14 4 20-2 6 6 14 6 20 2"/></svg>',
  hand: '<svg viewBox="0 0 60 130" fill="currentColor"><path d="M20 130V70c-4-6-8-14-8-22l-2-26c0-3 4-3 5 0l3 22 2-34c0-4 5-4 5 0l1 32 3-38c0-4 6-4 6 0l-1 38 5-32c1-4 6-3 5 1l-4 34 6-16c2-3 6-1 5 2l-8 30c-2 8-6 14-9 18v51z"/></svg>',
  graveyard: '<svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" fill="currentColor"><path d="M0 300V230Q150 200 300 222T600 214T900 226T1200 210V300Z"/><path d="M90 230v-70q0-30 30-30t30 30v70z"/><path d="M240 226v-46q0-22 22-22t22 22v46z"/><path d="M420 222v-80h-26v-18h26v-24h18v24h26v18h-26v80z"/><path d="M700 220v-60q0-26 26-26t26 26v60z"/><path d="M880 228v-44h-20v-14h20v-18h14v18h20v14h-20v44z"/><path d="M1040 222v-70q0-32 32-32t32 32v70z"/><path d="M560 218V120l-30-40 6-4 26 34V60l-40-36 6-6 38 34V20h10v52l30-30 6 6-36 38v40l26-18 4 6-30 24v80z"/><path d="M0 250h1200v4H0zM20 250v-30h4v30zM60 250v-30h4v30zM980 246v-30h4v30zM1140 246v-30h4v30z"/></svg>',
  crossbones: ''
};

/* blood drips hanging from a line */
function drips(n = 1200) {
  let d = 'M0 0H' + n + 'V6', x = n;
  while (x > 0) {
    const w = R(8, 18), gap = R(30, 110), L = Math.random() < .55 ? R(14, 60) : 0;
    x -= gap; if (x - w < 0) break;
    if (L) d += `L${x} 6L${x} ${6 + L - 6}Q${x} ${6 + L} ${x - w / 2} ${6 + L}Q${x - w} ${6 + L} ${x - w} ${6 + L - 6}L${x - w} 6`;
    x -= w;
  }
  return `<svg viewBox="0 0 ${n} 70" preserveAspectRatio="none" fill="currentColor"><path d="${d}L0 6Z"/></svg>`;
}
/* cempasúchil garland: a string of marigolds */
function garland(n = 1200) {
  let g = `<path d="M0 12Q${n / 2} 52 ${n} 12" fill="none" stroke="#6b3d0a" stroke-width="2"/>`;
  for (let x = 24; x < n - 10; x += R(46, 66)) {
    const tt = x / n, y = 12 + 80 * tt * (1 - tt) + R(-2, 2), r = R(10, 15);
    const c = ['#FFB238', '#FF8C1A', '#F59E0B', '#FFC53D'][Math.random() * 4 | 0];
    if (Math.random() < .35) g += `<path d="M${x - 6} ${y + 2}q-14 6-18 0 6-8 18 0z" fill="#2D7A3A"/>`;
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283; g += `<circle cx="${(x + Math.cos(a) * r * .62).toFixed(1)}" cy="${(y + Math.sin(a) * r * .62).toFixed(1)}" r="${(r * .48).toFixed(1)}" fill="${c}"/>`; }
    g += `<circle cx="${x}" cy="${y}" r="${(r * .42).toFixed(1)}" fill="${Math.random() < .5 ? '#C8102E' : '#8a4a00'}"/>`;
  }
  return `<svg viewBox="0 0 ${n} 80" preserveAspectRatio="none">${g}</svg>`;
}
/* a thin strip of papel picado flags along the top of a section */
function picadoStrip(n = 1200) {
  const cols = ['#E5197A', '#FF8C1A', '#7B2CBF', '#1FB5A8', '#FFB238', '#2D9C3C', '#C8102E'];
  let g = `<path d="M0 4Q${n / 2} 16 ${n} 4" fill="none" stroke="rgba(244,237,228,.5)" stroke-width="1.2"/>`;
  for (let i = 0, x = 6; x < n - 50; i++, x += 58) {
    const tt = (x + 26) / n, y = 4 + 48 * tt * (1 - tt), c = cols[i % cols.length];
    let zig = ''; for (let k = 0; k <= 6; k++) zig += `L${x + 52 - k * 52 / 6} ${y + 44 + (k % 2 ? -6 : 0)}`;
    g += `<path fill-rule="evenodd" fill="${c}" opacity=".92" d="M${x} ${y}H${x + 52}V${y + 44}${zig}L${x} ${y + 44}Z M${x + 26} ${y + 14}a7 7 0 1 0 .1 0z M${x + 10} ${y + 28}h32v3h-32z"/>`;
  }
  return `<svg viewBox="0 0 ${n} 70" preserveAspectRatio="none">${g}</svg>`;
}
const papelPicado = () => {
  const cols = ['#E5197A', '#FF8C1A', '#7B2CBF', '#1FB5A8', '#FFB238', '#C8102E', '#2D9C3C'];
  let g = '<path d="M0 6Q500 30 1000 6" fill="none" stroke="rgba(239,230,218,.4)" stroke-width="1.5"/>';
  cols.forEach((c, i) => {
    const x = 30 + i * 140, y = 8 + Math.sin((i + .5) / 7 * Math.PI) * 14;
    let zig = ''; for (let k = 0; k <= 8; k++) zig += `L${x + 100 - k * 12.5} ${y + 110 + (k % 2 ? -10 : 0)}`;
    g += `<g class="flag" style="animation-delay:${-i * .4}s;transform-origin:${x + 50}px ${y}px"><path fill-rule="evenodd" fill="${c}" d="M${x} ${y}H${x + 100}V${y + 110}${zig}L${x} ${y + 110}Z
      M${x + 50} ${y + 26}a20 18 0 1 0 .1 0zM${x + 42} ${y + 40}a5 5 0 1 0 .1 0zM${x + 58} ${y + 40}a5 5 0 1 0 .1 0z
      M${x + 14} ${y + 80}h72v6h-72zM${x + 20} ${y + 92}l6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6v4l-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6z" opacity=".95"/></g>`;
  });
  return `<svg viewBox="0 0 1000 150" preserveAspectRatio="xMidYMin slice">${g}</svg>`;
};
/* divider: a vine of marigolds with a sugar skull at its heart */
const dividerSVG = (() => {
  const fl = (x, r, c) => { let s = ''; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; s += `<circle cx="${(x + Math.cos(a) * r * .6).toFixed(1)}" cy="${(30 + Math.sin(a) * r * .6).toFixed(1)}" r="${(r * .48).toFixed(1)}" fill="${c}"/>`; } return s + `<circle cx="${x}" cy="30" r="${(r * .4).toFixed(1)}" fill="#C8102E"/>`; };
  let f = ''; [[70, 8, '#FF8C1A'], [140, 10, '#FFB238'], [205, 7, '#E5197A'], [355, 7, '#E5197A'], [420, 10, '#FFB238'], [490, 8, '#FF8C1A']].forEach(a => f += fl(...a));
  const skull = SVG.skull.replace('<svg viewBox="0 0 60 70">', '').replace('</svg>', '');
  return `<svg viewBox="0 0 560 60"><circle cx="-20" cy="-20" r="1" fill="none"/><path class="stem" pathLength="1" d="M250 30H20M310 30h230" fill="none" stroke="#2D7A3A" stroke-width="1.6"/><path class="stem" pathLength="1" d="M100 30q8-10 18-6M175 30q8 10 18 6M385 30q-8 10-18 6M460 30q-8-10-18-6" fill="none" stroke="#2D7A3A" stroke-width="1.4"/>${f}<g transform="translate(262 4) scale(.6)">${skull}</g></svg>`;
})();

const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const addCorners = node => { node.classList.add('orn-frame'); ['tl', 'tr', 'bl', 'br'].forEach(p => node.appendChild(el(SVG.corner.replace('{p}', p)))); };
const sealSVG = () => { const s = document.getElementById('sealL'); return s ? s.innerHTML : ''; };

document.addEventListener('sophia:render', e => {
  const { ROMAN, idx, t, sizes = {} } = e.detail;

  /* ----- whole photos: every frame takes its photo's real proportions (--ar) ----- */
  const ratio = im => { const k = ((im.getAttribute('src') || '').match(/draft\/([^/.]+)\.jpg/) || [])[1]; const s = sizes[k]; return s ? (s[0] / s[1]).toFixed(4) : null; };
  $$('#main .ph').forEach(ph => { const im = $('img', ph); const r = im && ratio(im); if (r) ph.style.setProperty('--ar', r); });
  $$('.flip-in').forEach(f => { const im = $('.face.front img', f); const r = im && ratio(im); if (r) f.style.setProperty('--ar', r); });
  // the entrance photo fills the screen; on tall phones it sits whole over a blurred copy of itself
  const ent = $('.door-stage > .ph'); if (ent) ent.style.setProperty('--src', `url(${$('img', ent).getAttribute('src')})`);
  const sec = id => document.getElementById(id);
  const mood = (id, m) => { const s = sec(id); if (s) s.classList.add('mood-' + m); };

  /* ----- global: section moods, damask, giant numerals ----- */
  [['letter', 'crypt'], ['details', 'velvet'], ['glam', 'crypt'], ['dressed', 'blood'], ['family-home', 'church'], ['chambelanes', 'velvet'], ['leaving', 'night'],
   ['mass', 'church'], ['church-portraits', 'church'], ['mariachi', 'night'], ['staircase', 'crypt'], ['throne', 'velvet'],
   ['guests', 'crypt'], ['traditions', 'blood'], ['waltz', 'night'], ['family-dances', 'velvet'], ['court', 'crypt']].forEach(([id, m]) => mood(id, m));
  ['details', 'family-home', 'chambelanes', 'throne', 'family-dances', 'letter'].forEach(id => sec(id) && sec(id).prepend(el('<div class="dec damask"></div>')));
  $$('#main > section').forEach(s => {
    if (!$('.head', s) || ['waltz', 'mariachi'].includes(s.id)) return;
    const i = idx(s.id); if (i < 0) return;
    s.prepend(el(`<div class="dec numeral" aria-hidden="true">${ROMAN[i]}</div>`));
  });

  /* ----- thorn-and-rose dividers between chapters of the day ----- */
  ['letter', 'leaving', 'mariachi', 'traditions', 'court'].forEach(id => {
    const s = sec(id); if (s) s.after(el(`<div class="divider" aria-hidden="true">${dividerSVG}</div>`));
  });

  /* ----- blood drips at the top of a few sections ----- */
  ['letter', 'decor', 'horaloca', 'finale'].forEach(id => {
    const s = sec(id); if (!s) return;
    const d = el(`<div class="dec drips" style="top:0;bottom:auto;z-index:2">${picadoStrip()}</div>`); s.prepend(d);
  });

  /* ----- I. hero: moon, lightning, bats, dripping name, scroll cue ----- */
  /* The hero becomes a tall section with a sticky stage, so scrolling can
     carry the camera into the castle before the letter appears. */
  const hero = sec('portraits');
  const stage = el('<div class="hero-stage" id="heroStage"></div>');
  const zoom = el('<div class="hero-zoom" id="heroZoom"></div>');
  zoom.append($('#heroBg', hero));
  stage.append(zoom, el('<div class="hero-tint" id="heroTint"></div>'), el('<div class="moon" id="heroMoon"></div>'));
  ['a', 'b', 'c'].forEach(k => stage.append(el(`<div class="fogL fog-${k}"></div>`)));
  stage.append(el('<div class="heartbeat" id="heartbeat"></div>'));
  const mist = $('.mist-layer', hero); if (mist) stage.append(mist);
  const inner = $('.hero-in', hero); stage.append(inner);
  stage.append(el('<div class="vignette"></div>'), el('<div class="flash" id="heroFlash"></div>'),
    el(`<div class="scroll-cue" id="scrollCue"><span>${t('Scroll to enter', 'Desliza para entrar')}</span><i></i></div>`), el('<div class="hero-black" id="heroBlack"></div>'));
  hero.append(stage);
  // split the name into letters, with an outlined echo behind
  stage.append(el(`<div class="hero-picado">${papelPicado()}</div>`));
  zoom.after(el('<canvas class="hero-fw" id="heroFw"></canvas>'));
  const h1 = $('h1', inner); const name = h1.textContent.trim();
  h1.before(el(`<div class="hero-crown" id="heroCrown">${SVG.crown}</div>`));
  h1.innerHTML = name.split('').map(c => `<span class="ltr">${c}</span>`).join('') + `<span class="echo" aria-hidden="true">${name}</span>`;
  h1.setAttribute('aria-label', name);
  // dripping bar under the name, with drops that fall from it
  const dw = el('<div class="drip-wrap" id="dripWrap"></div>');
  dw.append(el(`<div class="hero-drip">${garland()}</div>`));
  for (let i = 0; i < 5; i++) dw.append(el(`<i class="drop" style="left:${R(8, 92)}%"></i>`));
  h1.after(dw);

  /* ----- letter: card, corners, wax seal, drawn rose ----- */
  const letter = $('#letter .letter');
  if (letter) { letter.classList.add('letter-card'); addCorners(letter); const sig = $('.sig', letter); if (sig) sig.insertAdjacentHTML('beforeend', `<span class="wax">${sealSVG()}</span>`); }
  sec('letter').append(el(`<div class="dec rose-draw" style="z-index:0">${SVG.rose}</div>`));

  /* ----- details: a row of candles under the grid ----- */
  const cg = $('.candle-grid');
  if (cg) {
    const row = el('<div class="candles" aria-hidden="true"></div>');
    [70, 110, 90, 130, 80, 100].forEach(h => { const c = el(`<div class="candle" style="height:${h}px"></div>`); c.append(el(`<i class="drip-wax" style="left:${R(2, 14)}px;height:${R(10, 30)}px"></i>`)); row.append(c); });
    cg.after(row);
  }

  /* ----- glam: Hollywood vanity mirror ----- */
  const gl = $('.focus .lead');
  if (gl) {
    const wrap = el('<div class="vanity"></div>'); gl.parentNode.insertBefore(wrap, gl); wrap.append(gl);
    const bulbs = el('<div class="dec bulbs" style="z-index:2"></div>'); wrap.append(bulbs);
    const n = 9, m = 6;
    for (let i = 0; i < n; i++) bulbs.append(el(`<i class="bulb" style="left:${(i + .5) / n * 100}%;top:11px"></i>`), el(`<i class="bulb" style="left:${(i + .5) / n * 100}%;top:calc(100% - 11px)"></i>`));
    for (let i = 1; i < m; i++) bulbs.append(el(`<i class="bulb" style="left:11px;top:${i / m * 100}%"></i>`), el(`<i class="bulb" style="left:calc(100% - 11px);top:${i / m * 100}%"></i>`));
  }

  /* ----- dressed: stage beams ----- */
  sec('dressed').prepend(el('<div class="dec beams"></div>'));

  /* ----- chambelanes: ribbons + bows ----- */
  sec('chambelanes').prepend(el('<div class="dec ribbons"></div>'));
  $$('.gift .lid').forEach(l => l.append(el(`<div class="bow">${SVG.bow}</div>`)));

  /* ----- leaving: film strip ----- */
  const strip = $('.strip');
  if (strip) { const f = el('<div class="film"></div>'); strip.parentNode.insertBefore(f, strip); f.append(strip); f.after(el(`<div class="swipe-hint"><i></i>${t('Swipe the reel', 'Desliza el rollo')}</div>`)); }

  /* ----- mass: rose window, rays, stained-glass sweep, gilded corners ----- */
  sec('mass').prepend(el(`<div class="dec rose-window">${SVG.roseWindow}</div>`), el('<div class="dec rays"></div>'));
  const ml = $('.glass .lead'); if (ml) { ml.append(el('<div class="sweep"></div>')); const w = el('<div></div>'); ml.parentNode.insertBefore(w, ml); w.append(ml); addCorners(w); }

  /* ----- altar: tracery over arches, candles ----- */
  $$('.arches .ph').forEach(p => p.append(el(`<div class="tracery">${SVG.tracery}</div>`)));

  /* ----- mariachi: papel picado ----- */
  sec('mariachi').prepend(el(`<div class="dec picado" style="z-index:0">${papelPicado()}</div>`));
  sec('mariachi').style.paddingTop = 'calc(16vh + 60px)';

  /* ----- staircase: outlined XV ----- */
  sec('staircase').prepend(el('<div class="dec big-xv" aria-hidden="true">XV</div>'));

  /* ----- decor: cobwebs, spider, drifting skulls ----- */
  const dc = sec('decor');
  dc.prepend(el(`<div class="dec picado" style="z-index:3">${papelPicado()}</div>`));
  const sk = el('<div class="dec dec-fill" style="z-index:1"></div>');
  for (let i = 0; i < 6; i++) sk.append(el(`<div class="skull" style="left:${R(4, 90)}%;top:${R(10, 85)}%;--s:${R(40, 90)}px;--d:${R(10, 18)}s;--x:${R(-60, 60)}px">${SVG.skull}</div>`));
  dc.prepend(sk);

  /* ----- entrance: carved doors with rings, light spill ----- */
  $$('.door').forEach(d => d.append(el('<i class="panel a"></i>'), el('<i class="panel b"></i>'), el('<i class="ring"></i>')));
  const ds = $('.door-stage'); if (ds) ds.append(el('<div class="spill" id="spill"></div>'));

  /* ----- throne: curtains + crown ----- */
  const th = sec('throne');
  th.prepend(el('<div class="dec curtain l" style="z-index:0"></div>'), el('<div class="dec curtain r" style="z-index:0"></div>'));
  const spot = $('#spot'); if (spot) spot.before(el(`<div class="crown">${SVG.crown}</div>`));

  /* ----- guests: marquee 15 behind the polaroids ----- */
  sec('guests').prepend(el('<div class="dec marquee15" aria-hidden="true">15</div>'), el('<div class="dec bulb-dots"></div>'));

  /* ----- traditions: ornate card backs ----- */
  const LOT = [['La Corona', 'The Crown', SVG.crown], ['La Rosa', 'The Rose', SVG.cardArt], ['El Corazón', 'The Heart', SVG.heart], ['La Estrella', 'The Star', SVG.star]];
  $$('.face.back').forEach((b, i) => { const [es, en, art] = LOT[i % 4]; b.prepend(el(`<div class="back-art loteria"><b class="lnum">${i + 1}</b><div class="lart">${art}</div><div class="lname">${t(en, es)}</div></div>`)); });

  /* ----- waltz: LED dance floor ----- */
  const ss = $('.stack-stage');
  if (ss) { const fl = el('<div class="dec floor"></div>'); for (let i = 0; i < 14; i++) fl.append(el(`<i style="left:${Math.floor(R(0, 24)) * 70}px;top:${Math.floor(R(0, 6)) * 70}px;animation-delay:${R(0, 3)}s;animation-duration:${R(2.4, 4)}s"></i>`)); ss.style.isolation = 'isolate'; ss.prepend(fl); }

  /* ----- family dances: framed slideshow + line ----- */
  const fd = $('#fade'); if (fd) { addCorners(fd);$('#dots').after(el(`<div class="quote-script">${t('Every dance, a promise kept.', 'Cada baile, una promesa cumplida.')}</div>`)); }

  /* ----- toast: bubbles + ¡Salud! ----- */
  const pan = $('.pan');
  if (pan) {
    pan.style.position = 'relative';
    const b = el('<div class="dec bubbles" style="z-index:2"></div>');
    for (let i = 0; i < 26; i++) b.append(el(`<i style="left:${R(0, 100)}%;--s:${R(4, 14)}px;--d:${R(5, 10)}s;--delay:${-R(0, 10)}s;--x:${R(-40, 40)}px"></i>`));
    pan.append(b); pan.before(el(`<div style="position:relative"><div class="salud">${t('Cheers!', '¡Salud!')}</div></div>`));
  }

  /* ----- thriller: red moon, graveyard, hands, dripping title ----- */
  const sp = sec('surprise');
  sp.prepend(el('<div class="dec thriller-moon"></div>'), el('<div class="dec horizon"></div>'));
  const boots = el('<div class="dec boots" id="boots"></div>');
  [4, 17, 30, 43, 56, 69, 82].forEach((x, i) => boots.append(el(`<div class="boot" style="left:${x}%;${i % 2 ? 'transform:scaleX(-1)' : ''}"><div class="boot-in">${SVG.boot}</div></div>`)));
  sp.prepend(boots);
  const thr = $('.thriller'); if (thr) thr.after(el(`<div class="drip-title">${garland()}</div>`));

  /* ----- hora loca: lasers ----- */
  const lz = el('<div class="dec lasers"></div>'), lc = ['#FF4DA6', '#4DF0FF', '#B6FF4D', '#B44DFF', '#FF4DA6', '#4DF0FF'];
  lc.forEach((c, i) => lz.append(el(`<i style="--c:${c};left:${10 + i * 16}%;--a1:${R(-40, -5)}deg;--a2:${R(5, 40)}deg;--d:${R(2.5, 5)}s"></i>`)));
  sec('horaloca').prepend(lz);

  /* ----- finale: moon glow, candles, seal, FIN ----- */
  const fin = sec('finale');
  fin.prepend(el('<div class="dec finale-moon"></div>'));
  const fsig = $('.sig', fin);
  if (fsig) {
    fsig.insertAdjacentHTML('beforeend', `<span class="wax">${sealSVG()}</span>`);
    const row = el('<div class="end-candles" aria-hidden="true"></div>');
    [90, 130, 70, 150, 70, 130, 90].forEach(h => row.append(el(`<div class="candle" style="height:${h}px"></div>`)));
    fsig.after(row); row.after(el(`<div class="fin">— ${t('The end', 'Fin')} —</div>`));
  }

  /* ----- embers + lantern (page-wide) ----- */
  if (!reduce && fine) embers();

  /* pause every looping animation in sections that are off screen */
  const vis = new IntersectionObserver(es => es.forEach(x => x.target.classList.toggle('inview', x.isIntersecting)), { rootMargin: '15% 0px' });
  $$('#main > section, .divider').forEach(n => vis.observe(n));
  if (fine && !reduce) lantern();

  if (window.gsap && window.ScrollTrigger) animate();
});

/* ---------- motion for the new layers ---------- */
function animate() {
  gsap.registerPlugin(ScrollTrigger);
  heroCinema();

  /* hero: lightning every few seconds while the hero is on screen */
  let heroOn = true;
  ScrollTrigger.create({ trigger: '#portraits', start: 'top bottom', end: 'bottom top', onToggle: s => heroOn = s.isActive });
  const fw = fireworks();
  const strike = () => {
    if (heroOn && !reduce && !document.hidden) fw.burst();
    setTimeout(strike, R(fine ? 1600 : 2600, fine ? 3400 : 5200));
  };
  document.addEventListener('sophia:open', () => { setTimeout(() => { fw.burst(); fw.burst(); }, 3600); setTimeout(strike, 5200); });

  /* bats: fly across the hero, the Thriller and the finale */
  ['#heroStage', '#surprise', '#finale'].forEach(sel => {
    const host = document.querySelector(sel); if (!host || reduce || !fine) return;
    let on = false;
    ScrollTrigger.create({ trigger: host, start: 'top 80%', end: 'bottom 20%', onToggle: s => on = s.isActive });
    const fly = () => {
      if (on && !document.hidden) for (let k = 0; k < (Math.random() < .4 ? 3 : 1); k++) {
        const b = el(`<div class="bat" style="--w:${R(26, 60)}px">${SVG.bat}</div>`); host.append(b);
        const y0 = R(8, 55), dir = Math.random() < .5 ? 1 : -1, W = host.offsetWidth;
        gsap.set(b, { x: dir > 0 ? -80 : W + 80, y: host.offsetHeight * y0 / 100, rotate: dir * -8 });
        gsap.to(b, { x: dir > 0 ? W + 80 : -80, duration: R(4, 7), ease: 'none', delay: k * .25, onComplete: () => b.remove() });
        gsap.to(b, { y: `+=${R(-120, 120)}`, duration: R(.8, 1.4), ease: 'sine.inOut', yoyo: true, repeat: 6 });
      }
      setTimeout(fly, R(2500, 5000));
    };
    setTimeout(fly, 1500);
  });

  /* drawn lines: the letter's rose and the dividers */
  gsap.fromTo('.rose-draw path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 3, stagger: .2, ease: 'power2.inOut', scrollTrigger: { trigger: '#letter', start: 'top 60%' } });
  document.querySelectorAll('.divider').forEach(d => {
    gsap.fromTo(d.querySelectorAll('.stem'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: d, start: 'top 90%' } });
    gsap.from(d.querySelector('circle'), { scale: 0, transformOrigin: '50% 50%', duration: .9, ease: 'back.out(2)', scrollTrigger: { trigger: d, start: 'top 90%' } });
  });

  /* giant numerals drift */
  document.querySelectorAll('.numeral').forEach(n => gsap.fromTo(n, { yPercent: 20 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: n.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));

  /* vanity bulbs switch on around the mirror */
  ScrollTrigger.create({ trigger: '.vanity', start: 'top 75%', once: true, onEnter: () => document.querySelectorAll('.bulb').forEach((b, i) => setTimeout(() => b.classList.add('on'), i * 45)) });

  /* entrance: light spills out as the doors part */
  gsap.timeline({ scrollTrigger: { trigger: '#entrance', start: 'top top', end: 'bottom bottom', scrub: true } })
    .to('#spill', { opacity: 1, duration: .15 }, 0).to('#spill', { width: '100%', marginLeft: '-50%', opacity: 0, duration: .85 }, .15);

  /* thriller: hands rise out of the graveyard */
  gsap.from('#boots .boot', { yPercent: 120, duration: 1, stagger: .08, ease: 'back.out(1.8)', scrollTrigger: { trigger: '#surprise', start: 'top 45%' } });
  const stomp = gsap.timeline({ repeat: -1, paused: true });
  document.querySelectorAll('#boots .boot-in').forEach((b, i) => stomp.to(b, { y: -16, rotate: -6, duration: .12, ease: 'power2.out' }, i * .14).to(b, { y: 0, rotate: 0, duration: .1, ease: 'power3.in' }, i * .14 + .12));
  stomp.to({}, { duration: .4 });
  if (!reduce) ScrollTrigger.create({ trigger: '#surprise', start: 'top 60%', end: 'bottom top', onToggle: st => st.isActive ? stomp.play() : stomp.pause() });
  gsap.fromTo('.thriller-moon', { yPercent: 40 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '#surprise', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* all the chambelanes together: the frame unwraps like the gifts above it */
  gsap.fromTo('.cham-group', { clipPath: 'inset(0 50% 0 50%)', y: 40 }, { clipPath: 'inset(0 0% 0 0%)', y: 0, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.cham-group', start: 'top 85%' } });

  /* family portraits swing on their nails, then settle */
  document.querySelectorAll('.gport').forEach((g, i) => {
    gsap.set(g, { rotate: fine ? (i % 2 ? 9 : -9) : 0, opacity: 0, y: -40 });
    gsap.to(g, { rotate: 0, opacity: 1, y: 0, duration: fine ? 2.4 : .9, delay: (i % 3) * .15, ease: fine ? 'elastic.out(1,.3)' : 'power3.out', scrollTrigger: { trigger: g, start: 'top 88%' } });
  });

  /* staircase XV and the toast */
  gsap.fromTo('.big-xv', { scale: .8, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '#staircase', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.salud', { scale: 0, rotate: -30, duration: 1, ease: 'back.out(2.2)', scrollTrigger: { trigger: '.pan', start: 'top 75%' } });

  /* candles light at the end */
  gsap.from('.end-candles .candle', { y: 60, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.end-candles', start: 'top 95%' } });
}

/* ---------- the opening: wax spill → lightning → bats → the name falls ---------- */
function heroCinema() {
  const ltrs = [...document.querySelectorAll('#portraits .ltr')];
  const extras = ['#portraits .xv', '#portraits .hero-in p', '#scrollCue'];
  gsap.set('#heroBg', fine ? { scale: 1.3, filter: 'brightness(.35) saturate(.6)' } : { scale: 1.3, filter: 'brightness(.72) saturate(1.08)' });
  gsap.set('#heroTint', { opacity: .9 });
  gsap.set(ltrs, { yPercent: -160, opacity: 0, rotate: () => R(-25, 25), filter: fine ? 'blur(14px)' : 'none' });
  gsap.set(extras, { opacity: 0, y: 30 });
  gsap.set('#portraits .echo', { opacity: 0, scale: 1.6 });
  gsap.set('#dripWrap .hero-drip', { clipPath: 'inset(0 100% 0 0)' });

  const flash = (tl, at, peak = 1) => tl.to('#heroFlash', { opacity: peak, duration: .04 }, at).to('#heroFlash', { opacity: .15, duration: .07 }).to('#heroFlash', { opacity: peak * .8, duration: .04 }).to('#heroFlash', { opacity: 0, duration: .7 });

  document.addEventListener('sophia:open', () => {
    if (reduce) { gsap.set(ltrs, { yPercent: 0, opacity: 1, rotate: 0, filter: 'none' }); gsap.set(extras, { opacity: 1, y: 0 }); gsap.set(['#heroBg'], { scale: 1, filter: 'none' }); gsap.set('#heroTint', { opacity: .3 }); gsap.set('#dripWrap .hero-drip', { clipPath: 'inset(0 0% 0 0)' }); gsap.set('#portraits .echo', { opacity: .3, scale: 1 }); return; }
    // the broken seal spills its wax across the screen from where it was
    const s = document.getElementById('seal'), r = s ? s.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const iris = el('<div class="iris"></div>'); document.body.append(iris);
    const tl = gsap.timeline();
    tl.fromTo(iris, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${cx}px ${cy}px)`, duration: 1.1, ease: 'power3.in' }, .45)
      // lightning tears the red open onto the castle
      .add(() => { const f = document.getElementById('heroFlash'); if (f) gsap.fromTo(f, { opacity: 1 }, { opacity: 0, duration: .5 }); }, 2.3)
      .to(iris, { opacity: 0, duration: .55, ease: 'power2.out', onComplete: () => iris.remove() }, 2.3)
      .to('#heroBg', fine ? { scale: 1, filter: 'brightness(.72) saturate(1.08) contrast(1.12)', duration: 3.4, ease: 'expo.out' } : { scale: 1, duration: 3.4, ease: 'expo.out' }, 2.3)
      .to('#heroTint', { opacity: .5, duration: 2.6, ease: 'power2.out' }, 2.4)
      .add(batSwarm, 2.5)
      // the name drops in, letter by letter
      .to(ltrs, { yPercent: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', duration: 1.1, stagger: .09, ease: 'back.out(1.6)' }, 2.7);
    flash(tl, 3.55, 1);
    tl.to('#portraits .echo', { opacity: .35, scale: 1, duration: 1.6, ease: 'expo.out' }, 3.55)
      .to('#dripWrap .hero-drip', { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'power2.inOut' }, 3.6)
      .from('#heroCrown', { y: -60, opacity: 0, rotate: -12, duration: 1.2, ease: 'bounce.out' }, 3.4)
      .to(extras, { opacity: 1, y: 0, duration: 1.2, stagger: .15, ease: 'expo.out' }, 3.9)
      .add(() => { document.getElementById('portraits').classList.add('alive'); dropLoop(); }, 4.4);
  });

  // falling drops from the drip bar
  function dropLoop() {
    document.querySelectorAll('#dripWrap .drop').forEach((d, i) => {
      const go = () => gsap.fromTo(d, { y: 0, opacity: 1, scaleY: 1 }, { y: R(90, 200), opacity: 0, scaleY: 1.8, duration: R(1.1, 1.8), ease: 'power2.in', delay: R(1, 5), onComplete: go });
      setTimeout(go, i * 700);
    });
  }

  // a swarm of bats bursts out of the castle toward the viewer
  function batSwarm() {
    const st = document.getElementById('heroStage'); if (!st) return;
    const W = st.offsetWidth, H = st.offsetHeight;
    for (let i = 0; i < (fine ? 18 : 9); i++) {
      const b = el(`<div class="bat" style="--w:${R(18, 34)}px">${SVG.bat}</div>`); st.append(b);
      const a = R(-Math.PI, 0), d = R(.6, 1.1) * Math.max(W, H);
      gsap.set(b, { x: W * .5, y: H * .55, scale: .4, opacity: 0 });
      gsap.to(b, { x: W * .5 + Math.cos(a) * d, y: H * .55 + Math.sin(a) * d * .7, scale: R(1.6, 3.2), opacity: 1, duration: R(1.6, 2.6), ease: 'power1.in', delay: i * .04, onComplete: () => b.remove() });
    }
  }

  // scrolling carries the camera through the castle door, then into darkness
  gsap.timeline({ scrollTrigger: { trigger: '#portraits', start: 'top top', end: 'bottom bottom', scrub: true } })
    .to('#heroZoom', { scale: 3.4, ease: 'power2.in', duration: 1 }, 0)
    .to('#portraits .hero-in', fine ? { yPercent: -35, scale: 1.25, opacity: 0, filter: 'blur(8px)', ease: 'power1.in', duration: .5 } : { yPercent: -35, scale: 1.15, opacity: 0, ease: 'power1.in', duration: .5 }, 0)
    .to('#scrollCue', { opacity: 0, duration: .1 }, 0)
    .to('#heroMoon', { yPercent: -60, opacity: 0, duration: .6 }, 0)
    .to('.fogL', { yPercent: -35, opacity: 1, duration: 1 }, 0)
    .to('#heroBlack', { opacity: 1, duration: .25 }, .75);

  // depth: layers drift against the pointer (desktop only)
  if (fine && !reduce) {
    const st = document.getElementById('heroStage');
    const layers = [['#heroZoom .hero-bg', -18], ['#heroMoon', -30], ['.fog-a', 26], ['.fog-b', 40], ['.fog-c', 60], ['#portraits .hero-in', 14]];
    const qs = layers.map(([s, k]) => { const n = document.querySelector(s); return n && [gsap.quickTo(n, 'x', { duration: 1.2, ease: 'power3' }), gsap.quickTo(n, 'y', { duration: 1.2, ease: 'power3' }), k]; }).filter(Boolean);
    st.addEventListener('pointermove', e => { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; qs.forEach(([qx, qy, k]) => { qx(-nx * k); qy(-ny * k); }); });
  }
}

/* ---------- fireworks over the castle ---------- */
function fireworks() {
  const c = document.getElementById('heroFw'); if (!c) return { burst() {} };
  const x = c.getContext('2d'); let sparks = [], run = false;
  const cols = ['#FFB238', '#FF8C1A', '#E5197A', '#1FB5A8', '#FFE08A', '#ffffff', '#7B2CBF'];
  const size = () => { const d = Math.min(devicePixelRatio, 2); c.width = c.offsetWidth * d; c.height = c.offsetHeight * d; }; size(); addEventListener('resize', size);
  function step() {
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = 'lighter';
    for (const p of sparks) { p.vy += .035 * p.k; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.l -= .012; x.globalAlpha = Math.max(p.l, 0); x.fillStyle = p.c; x.fillRect(p.x, p.y, 2.2 * p.k, 2.2 * p.k); }
    x.globalAlpha = 1; sparks = sparks.filter(p => p.l > 0);
    if (sparks.length) requestAnimationFrame(step); else { run = false; x.clearRect(0, 0, c.width, c.height); }
  }
  return { burst() {
    const k = c.width / c.offsetWidth || 1, cx = c.width * R(.15, .85), cy = c.height * R(.08, .38), col = cols[Math.random() * cols.length | 0], n = fine ? 80 : 46;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, v = R(1.6, 3.6) * k; sparks.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: Math.random() < .2 ? '#ffffff' : col, k }); }
    if (!run) { run = true; requestAnimationFrame(step); }
  } };
}

/* ---------- petals drifting through the whole page ---------- */
function embers() {
  const c = document.createElement('canvas'); c.id = 'embers'; document.body.append(c);
  const x = c.getContext('2d'); let W, H;
  const size = () => { W = c.width = innerWidth * devicePixelRatio; H = c.height = innerHeight * devicePixelRatio; }; size(); addEventListener('resize', size);
  const n = innerWidth < 900 ? 18 : 36;
  const ps = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: R(2.5, 5), s: R(.0005, .0012), w: R(0, 6.28), h: ['255,166,43', '245,158,11', '229,25,122', '200,16,46'][Math.random() * 4 | 0] }));
  (function tick() {
    if (!document.hidden) {
      x.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.y += p.s; p.w += .02; if (p.y > 1.02) { p.y = -.02; p.x = Math.random(); }
        const px = (p.x + Math.sin(p.w) * .02) * W, py = p.y * H, r = p.r * devicePixelRatio;
        x.save(); x.translate(px, py); x.rotate(p.w); x.fillStyle = `rgba(${p.h},.55)`; x.beginPath(); x.ellipse(0, 0, r, r * .55, 0, 0, 6.283); x.fill(); x.restore();
      }
    }
    requestAnimationFrame(tick);
  })();
}

/* ---------- lantern glow following the pointer ---------- */
function lantern() {
  const l = document.createElement('div'); l.className = 'lantern'; document.body.append(l);
  const qx = gsap.quickTo(l, 'x', { duration: .6, ease: 'power3' }), qy = gsap.quickTo(l, 'y', { duration: .6, ease: 'power3' });
  addEventListener('pointermove', e => { qx(e.clientX); qy(e.clientY); l.classList.add('on'); });
  document.addEventListener('pointerleave', () => l.classList.remove('on'));
}

})();
