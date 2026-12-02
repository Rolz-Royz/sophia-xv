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
  bat: '<svg viewBox="0 0 100 40" fill="currentColor"><path d="M50 14c-3-6-6-8-6-8l2 7c-6-4-16-6-26-2 4 2 6 6 6 10-6-2-14-1-20 4 8 0 14 4 17 9 6-6 15-8 23-6 3 3 4 5 4 8 0-3 1-5 4-8 8-2 17 0 23 6 3-5 9-9 17-9-6-5-14-6-20-4 0-4 2-8 6-10-10-4-20-2-26 2l2-7s-3 2-6 8z"/></svg>',
  corner: '<svg class="corner {p}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M3 61V22C3 11 11 3 22 3h39"/><path d="M3 42c11 0 17-6 17-17"/><path d="M25 3c0 11-6 17-17 17"/><circle cx="11" cy="11" r="3"/><path d="M32 7c6 4 11 4 17 0M7 32c4 6 4 11 0 17"/><path d="M14 22c4-2 6-4 8-8"/></svg>',
  rose: '<svg viewBox="0 0 120 300" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path pathLength="1" d="M60 300C58 250 66 200 60 120"/><path pathLength="1" d="M61 230c-14-6-26-2-34 8 12 4 24 2 34-8zM60 190c14-8 28-6 36 4-12 6-26 4-36-4z"/><path pathLength="1" d="M60 250l-6-5M61 210l6-4M60 160l-6-4"/><path pathLength="1" d="M60 120c-16-2-26-14-24-30 6-14 22-18 30-12 10-8 26-2 28 12 2 16-10 28-26 30z"/><path pathLength="1" d="M60 118c-8-8-8-20 2-26 8 4 10 16 2 24M50 96c4-8 14-10 20-4"/></svg>',
  bow: '<svg viewBox="0 0 100 60" fill="currentColor"><path d="M50 30C38 14 16 6 8 14s4 28 20 30c10 1 18-6 22-14zM50 30c12-16 34-24 42-16s-4 28-20 30c-10 1-18-6-22-14z"/><path d="M44 34l-12 26 10-4 6 6 4-24zM56 34l12 26-10-4-6 6-4-24z"/><circle cx="50" cy="31" r="8"/></svg>',
  roseWindow: (() => { let p = ''; for (let i = 0; i < 12; i++) p += `<ellipse cx="0" cy="-58" rx="13" ry="30" transform="rotate(${i * 30})"/><line x1="0" y1="-30" x2="0" y2="-95" transform="rotate(${i * 30 + 15})"/>`; return `<svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width="1" color="#E2B260"><circle r="96"/><circle r="90"/><circle r="30"/><circle r="22"/>${p}<circle r="8"/></svg>`; })(),
  tracery: '<svg viewBox="0 0 100 40" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".8"><path d="M2 40Q2 10 50 2Q98 10 98 40"/><path d="M10 40Q10 16 50 9Q90 16 90 40"/><circle cx="50" cy="22" r="6"/><circle cx="40" cy="28" r="4"/><circle cx="60" cy="28" r="4"/></svg>',
  web: '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width=".8"><path d="M0 0L200 60M0 0L170 130M0 0L110 190M0 0L40 200M0 0L200 10"/><path d="M40 12Q30 28 34 38Q20 34 8 40"/><path d="M90 28Q70 60 76 84Q46 74 20 90"/><path d="M140 44Q112 92 120 128Q76 114 34 138"/><path d="M190 58Q150 120 160 170Q104 150 50 186"/></svg>',
  skull: '<svg viewBox="0 0 60 70" fill="currentColor" fill-rule="evenodd"><path d="M30 2C14 2 4 14 4 29c0 9 4 15 10 19v10c0 3 2 5 5 5h22c3 0 5-2 5-5V48c6-4 10-10 10-19C56 14 46 2 30 2zM19 26a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm22 0a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM30 42l4 8h-8z"/></svg>',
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
const papelPicado = () => {
  const cols = ['#C8102E', '#1a0a0c', '#E2B260', '#7A0A1C', '#C8102E', '#1a0a0c', '#E2B260'];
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
const dividerSVG = '<svg viewBox="0 0 560 60" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path class="stem" pathLength="1" d="M240 30H20M320 30h220"/><path class="stem" pathLength="1" d="M200 30l-6-8M160 30l-6 8M120 30l-6-8M80 30l-6 8M360 30l6-8M400 30l6 8M440 30l6-8M480 30l6 8"/><path class="stem" pathLength="1" d="M250 30c-6-10-2-20 8-22M310 30c6-10 2-20-8-22"/><circle cx="280" cy="30" r="15" fill="rgba(200,16,46,.6)"/><path d="M280 18c-7 3-9 11-4 16 6 4 13 0 13-7s-5-10-9-9" stroke="#F03A52"/></svg>';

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
    const d = el(`<div class="dec drips" style="top:0;bottom:auto;color:var(--blood);z-index:2">${drips()}</div>`); s.prepend(d);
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
  const h1 = $('h1', inner); const name = h1.textContent.trim();
  h1.innerHTML = name.split('').map(c => `<span class="ltr">${c}</span>`).join('') + `<span class="echo" aria-hidden="true">${name}</span>`;
  h1.setAttribute('aria-label', name);
  // dripping bar under the name, with drops that fall from it
  const dw = el('<div class="drip-wrap" id="dripWrap"></div>');
  dw.append(el(`<svg class="hero-drip" viewBox="0 0 1200 70" preserveAspectRatio="none" fill="currentColor">${drips().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`));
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
  dc.prepend(el(`<div class="dec web tl" style="z-index:3">${SVG.web}</div>`), el(`<div class="dec web tr" style="z-index:3">${SVG.web}</div>`), el('<div class="dec" style="inset:0;z-index:3"><i class="spider"></i></div>'));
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
  $$('.face.back').forEach(b => b.prepend(el(`<div class="back-art">${SVG.cardArt}</div>`)));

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
  sp.prepend(el('<div class="dec thriller-moon"></div>'), el('<div class="dec horizon"></div>'), el(`<div class="dec graveyard">${SVG.graveyard}</div>`));
  const hands = el('<div class="dec dec-fill" style="z-index:0" id="hands"></div>');
  [6, 18, 31, 64, 78, 91].forEach((x, i) => hands.append(el(`<div class="hand" style="left:${x}%;transform:translateY(100%) rotate(${i % 2 ? 8 : -8}deg)">${SVG.hand}</div>`)));
  sp.prepend(hands);
  const thr = $('.thriller'); if (thr) thr.after(el(`<svg class="drip-title" viewBox="0 0 1200 70" preserveAspectRatio="none" fill="currentColor">${drips().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`));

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
  if (!reduce) embers();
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
  const strike = () => {
    if (heroOn && !reduce) gsap.timeline().to('#heroFlash', { opacity: 1, duration: .05 }).to('#heroFlash', { opacity: .2, duration: .08 }).to('#heroFlash', { opacity: .8, duration: .05 }).to('#heroFlash', { opacity: 0, duration: .9 });
    setTimeout(strike, R(5000, 10000));
  };
  setTimeout(strike, 4200);

  /* bats: fly across the hero, the Thriller and the finale */
  ['#heroStage', '#surprise', '#finale'].forEach(sel => {
    const host = document.querySelector(sel); if (!host || reduce) return;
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
  document.querySelectorAll('#hands .hand').forEach((h, i) => gsap.to(h, { y: () => -h.offsetHeight * R(.35, .75), duration: 1.4, ease: 'back.out(1.6)', delay: i * .12, scrollTrigger: { trigger: '#surprise', start: 'top 40%' } }));
  gsap.fromTo('.thriller-moon', { yPercent: 40 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '#surprise', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* family portraits swing on their nails, then settle */
  document.querySelectorAll('.gport').forEach((g, i) => {
    gsap.set(g, { rotate: i % 2 ? 9 : -9, opacity: 0, y: -40 });
    gsap.to(g, { rotate: 0, opacity: 1, y: 0, duration: 2.4, delay: (i % 3) * .15, ease: 'elastic.out(1,.3)', scrollTrigger: { trigger: g, start: 'top 88%' } });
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
  gsap.set('#heroBg', { scale: 1.3, filter: 'brightness(.35) saturate(.6)' });
  gsap.set('#heroTint', { opacity: .9 });
  gsap.set(ltrs, { yPercent: -160, opacity: 0, rotate: () => R(-25, 25), filter: 'blur(14px)' });
  gsap.set(extras, { opacity: 0, y: 30 });
  gsap.set('#portraits .echo', { opacity: 0, scale: 1.6 });
  gsap.set('#dripWrap .hero-drip', { scaleY: 0, transformOrigin: '50% 0' });

  const flash = (tl, at, peak = 1) => tl.to('#heroFlash', { opacity: peak, duration: .04 }, at).to('#heroFlash', { opacity: .15, duration: .07 }).to('#heroFlash', { opacity: peak * .8, duration: .04 }).to('#heroFlash', { opacity: 0, duration: .7 });

  document.addEventListener('sophia:open', () => {
    if (reduce) { gsap.set(ltrs, { yPercent: 0, opacity: 1, rotate: 0, filter: 'none' }); gsap.set(extras, { opacity: 1, y: 0 }); gsap.set(['#heroBg'], { scale: 1, filter: 'none' }); gsap.set('#heroTint', { opacity: .3 }); gsap.set('#dripWrap .hero-drip', { scaleY: 1 }); gsap.set('#portraits .echo', { opacity: .3, scale: 1 }); return; }
    // the broken seal spills its wax across the screen from where it was
    const s = document.getElementById('seal'), r = s ? s.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const iris = el('<div class="iris"></div>'); document.body.append(iris);
    const tl = gsap.timeline();
    tl.fromTo(iris, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${cx}px ${cy}px)`, duration: 1.1, ease: 'power3.in' }, .45)
      // lightning tears the red open onto the castle
      .add(() => { const f = document.getElementById('heroFlash'); if (f) gsap.fromTo(f, { opacity: 1 }, { opacity: 0, duration: .5 }); }, 2.3)
      .to(iris, { opacity: 0, duration: .55, ease: 'power2.out', onComplete: () => iris.remove() }, 2.3)
      .to('#heroBg', { scale: 1, filter: 'brightness(.72) saturate(1.08) contrast(1.12)', duration: 3.4, ease: 'expo.out' }, 2.3)
      .to('#heroTint', { opacity: .5, duration: 2.6, ease: 'power2.out' }, 2.4)
      .add(batSwarm, 2.5)
      // the name drops in, letter by letter
      .to(ltrs, { yPercent: 0, opacity: 1, rotate: 0, filter: 'blur(0px)', duration: 1.1, stagger: .09, ease: 'back.out(1.6)' }, 2.7);
    flash(tl, 3.55, 1);
    tl.to('#portraits .echo', { opacity: .35, scale: 1, duration: 1.6, ease: 'expo.out' }, 3.55)
      .to('#dripWrap .hero-drip', { scaleY: 1, duration: 1.6, ease: 'power2.out' }, 3.6)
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
    for (let i = 0; i < 16; i++) {
      const b = el(`<div class="bat" style="--w:${R(18, 34)}px">${SVG.bat}</div>`); st.append(b);
      const a = R(-Math.PI, 0), d = R(.6, 1.1) * Math.max(W, H);
      gsap.set(b, { x: W * .5, y: H * .55, scale: .4, opacity: 0 });
      gsap.to(b, { x: W * .5 + Math.cos(a) * d, y: H * .55 + Math.sin(a) * d * .7, scale: R(1.6, 3.2), opacity: 1, duration: R(1.6, 2.6), ease: 'power1.in', delay: i * .04, onComplete: () => b.remove() });
    }
  }

  // scrolling carries the camera through the castle door, then into darkness
  gsap.timeline({ scrollTrigger: { trigger: '#portraits', start: 'top top', end: 'bottom bottom', scrub: true } })
    .to('#heroZoom', { scale: 3.4, ease: 'power2.in', duration: 1 }, 0)
    .to('#portraits .hero-in', { yPercent: -35, scale: 1.25, opacity: 0, filter: 'blur(8px)', ease: 'power1.in', duration: .5 }, 0)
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

/* ---------- embers rising through the whole page ---------- */
function embers() {
  const c = document.createElement('canvas'); c.id = 'embers'; document.body.append(c);
  const x = c.getContext('2d'); let W, H;
  const size = () => { W = c.width = innerWidth * devicePixelRatio; H = c.height = innerHeight * devicePixelRatio; }; size(); addEventListener('resize', size);
  const n = innerWidth < 900 ? 18 : 36;
  const ps = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: R(.6, 2.2), s: R(.0004, .0012), w: R(0, 6.28), h: Math.random() < .7 ? '240,58,82' : '226,178,96' }));
  (function tick() {
    if (!document.hidden) {
      x.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.y -= p.s; p.w += .02; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
        const a = (Math.sin(p.w * 2) * .5 + .5) * .55, px = (p.x + Math.sin(p.w) * .01) * W, py = p.y * H, r = p.r * devicePixelRatio;
        const g = x.createRadialGradient(px, py, 0, px, py, r * 4); g.addColorStop(0, `rgba(${p.h},${a})`); g.addColorStop(1, `rgba(${p.h},0)`);
        x.fillStyle = g; x.beginPath(); x.arc(px, py, r * 4, 0, 6.28); x.fill();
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
