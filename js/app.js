(function () {
  'use strict';
  const S = SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let lang = localStorage.getItem('lang') || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
  let filter = 'all';

  const t = (v) => (v == null ? '' : typeof v === 'string' ? v : (v[lang] ?? v.tr ?? ''));
  const ui = (k) => S.ui[lang][k] ?? k;
  // {{...}} içindeki parça İngilizce sayılır (lang="en"); büyük harfe çevrilince "i" → "I" olur, "İ" değil
  const rich = (str) => esc(str).replace(/\{\{(.+?)\}\}/g, '<span lang="en">$1</span>');

  const ICONS = {
    linkedin: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    web: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.5 2.5 5.5 2.8 5.5 2.8a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.2c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V21"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'
  };

  function contactLinks() {
    const list = [];
    if (S.profile.email) list.push({ icon: 'mail', label: S.profile.email, url: 'mailto:' + S.profile.email });
    return list.concat(S.profile.links);
  }

  /* ---------- static i18n ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => { el.innerHTML = rich(ui(el.dataset.i18n)); });
    $$('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    const cv = $('#cvBtn');
    if (!cv) return;
    cv.href = S.profile.cv[lang];
    // PDF henüz yoksa "CV indir" düğmesini gizle
    fetch(cv.href, { method: 'HEAD' }).then((r) => { cv.hidden = !r.ok; }).catch(() => { cv.hidden = true; });
  }

  /* ---------- hero ---------- */
  function renderHero() {
    $('#socials').innerHTML = contactLinks().map((l) =>
      `<a class="icon-btn" href="${esc(l.url)}" ${l.icon === 'mail' ? '' : 'target="_blank" rel="noopener"'} aria-label="${esc(l.label)}" title="${esc(l.label)}">${ICONS[l.icon] || ICONS.web}</a>`
    ).join('');
    const yrs = new Date().getFullYear() - S.profile.careerStart;
    $('#titleBlock').innerHTML = `
      <tr><th>${ui('tb.location')}</th><td>${ICONS.pin}${esc(t(S.profile.location))}</td></tr>
      <tr><th>${ui('tb.field')}</th><td>${yrs}+ ${lang === 'tr' ? 'yıl' : 'years'} · ${ui('tb.since')}</td></tr>`;
  }

  function setupPhoto() {
    const img = $('#photo');
    img.addEventListener('load', () => { img.classList.add('ok'); $('#photoFallback').hidden = true; });
    img.addEventListener('error', () => { img.remove(); });
    img.src = S.profile.photo;
  }

  /* ---------- dates & durations ---------- */
  const ymIndex = (v) => { const [y, m] = String(v).split('-').map(Number); return y * 12 + ((m || 1) - 1); };
  const nowYM = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1); };
  const months = (p) => (p.start ? ymIndex(p.end || nowYM()) - ymIndex(p.start) + 1 : 0);
  const fmtYM = (v) => { const [y, m] = String(v).split('-'); return m ? m.padStart(2, '0') + '.' + y : y; };
  function fmtDur(m) {
    const y = Math.floor(m / 12), r = m % 12, out = [];
    if (y) out.push(y + ' ' + ui(y > 1 ? 'dur.ys' : 'dur.y'));
    if (r) out.push(r + ' ' + ui(r > 1 ? 'dur.ms' : 'dur.m'));
    return out.join(' ');
  }
  const dms = (v, pos, neg) => { const a = Math.abs(v), d = Math.floor(a), mf = (a - d) * 60, m = Math.floor(mf), sec = ((mf - m) * 60).toFixed(2);
    return `${d}°${String(m).padStart(2, '0')}'${sec.padStart(5, '0')}"${v >= 0 ? pos : neg}`; };
  const period = (p) => `${fmtYM(p.start)} – ${p.end ? fmtYM(p.end) : ui('experience.present')}`;
  // Bir projenin sahaları: locs (birden çok) ya da loc (tek). Her saha kendi tarihini taşır, yoksa projeninkini alır.
  const locsOf = (p) => (p.locs || (p.loc ? [p.loc] : [])).map((l, i) => ({ ...l, i, p, start: l.visit ? null : l.start || p.start, end: l.visit ? null : l.start ? l.end : p.end }));
  const locLabel = (l) => t(l.label || l.p.place);
  // Tarihsiz saha ziyareti ya da fuar (fair: true, date: yıl-ay)
  const visitTxt = (l) => (l.fair ? ui('map.fair') + (l.date ? ' · ' + fmtYM(l.date) : '') : ui('map.visit'));

  /* ---------- map tiles (Leaflet) ---------- */
  const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
  const OSM_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  const TILE = {   // [katman adresleri], atıf, en yakın zoom
    light: [[ESRI + 'Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', ESRI + 'Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}'], 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, ' + OSM_ATTR, 16],
    dark: [[ESRI + 'Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', ESRI + 'Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}'], 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, ' + OSM_ATTR, 16],
    street: [['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], OSM_ATTR, 19],
    sat: [[ESRI + 'World_Imagery/MapServer/tile/{z}/{y}/{x}'], 'Tiles &copy; Esri &mdash; Esri, Maxar, Earthstar Geographics', 19]
  };
  const theme = () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  const tiles = (kind) => L.layerGroup(TILE[kind][0].map((u, i) => L.tileLayer(u, { attribution: i ? '' : TILE[kind][1], maxNativeZoom: TILE[kind][2], maxZoom: 19 })));

  let fitAll = () => {}, bigMap, bigBase, bigKind = 'sat', bigAuto = false, bigLayer, pMap, pBase, pLocs = [], pKind = 'sat';
  // Ana harita: sahaya yakınlaşınca uydu, uzaklaşınca sade harita. Kullanıcı düğmeyle seçerse onun seçimi kalır.
  function setBigKind(k) {
    if (!bigMap || k === bigKind) return;
    bigKind = k; bigBase = setBase(bigMap, bigBase, k === 'sat' ? 'sat' : theme());
    $$('[data-bbase]').forEach((b) => b.classList.toggle('on', b.dataset.bbase === k));
  }
  const SAT_ZOOM = 7;
  function setBase(map, old, kind) { if (old) map.removeLayer(old); return tiles(kind).addTo(map); }

  /* ---------- map section ---------- */
  const isMobile = () => matchMedia('(max-width: 720px)').matches;

  function renderMapSection() {
    const cur = S.current && S.current.loc ? [{ ...S.current.loc, i: 0, p: { id: 'now', place: S.current.place }, end: null }] : [];
    // yeniden eskiye: önce bitiş (devam eden en üstte), sonra başlangıç; tarihsiz ziyaretler projenin tarihlerini alır
    const endK = (l) => (l.end ? ymIndex(l.end) : l.visit ? ymIndex(l.date || l.p.end || nowYM()) : ymIndex(nowYM()) + 1);
    const startK = (l) => ymIndex(l.start || l.p.start || nowYM());
    const list = S.projects.flatMap(locsOf).concat(cur).filter((l) => l.start || l.visit).sort((a, b) => endK(b) - endK(a) || startK(b) - startK(a));
    if (!list.length || !window.L) { $('#map').hidden = true; return; }
    const max = Math.max(...list.map(months));
    $('#locList').innerHTML = list.map((l) => `
      <button type="button" class="loc" data-zoom="${l.lat},${l.lon}"${l.approx ? ' data-approx' : ''} aria-pressed="false">
        <span class="loc-name">${esc(locLabel(l))}</span>
        <span class="loc-meta mono">${l.visit ? visitTxt(l) : `${period(l)} · <b>${fmtDur(months(l))}</b>`}</span>
        <span class="loc-bar"><i style="width:${Math.max(8, months(l) / max * 100)}%"></i></span>
      </button>`).join('');
    if (!bigMap) {
      bigMap = L.map('bigMap', { scrollWheelZoom: false, worldCopyJump: true, minZoom: 1, zoomSnap: 0.25 });
      bigBase = setBase(bigMap, null, bigKind === 'sat' ? 'sat' : theme());
    }
    if (bigLayer) bigMap.removeLayer(bigLayer);
    bigLayer = L.layerGroup().addTo(bigMap);
    const c = accent();
    if (list.length === 1) bigMap.setView([list[0].lat, list[0].lon], 4);
    else { const wide = $('#bigMap').clientWidth > 900;   // dar ekranda sağ boşluğu küçült, tüm sahalar sığsın
      fitAll = (anim) => bigMap.fitBounds(list.map((l) => [l.lat, l.lon]), { paddingTopLeft: [40, 40], paddingBottomRight: [wide ? 220 : 40, 40], maxZoom: 5, animate: !!anim });
      fitAll(); }
    // Aynı koordinattaki sahalar (ör. STAR 2015–17 ve 2024) tek işarette toplanır; süreler toplanır.
    const groups = new Map();
    list.forEach((l) => { const k = l.lat.toFixed(4) + ',' + l.lon.toFixed(4); (groups.get(k) || groups.set(k, []).get(k)).push(l); });
    groups.forEach((g) => {
      const l = g[0], m = g.reduce((a, x) => a + months(x), 0), r = m ? 4 + Math.sqrt(m) * 1.3 : 3.5;   // süreyle büyür: 4 ay ≈ 7 px, 2,5 yıl ≈ 11 px
      const left = bigMap.latLngToContainerPoint([l.lat, l.lon]).x > bigMap.getSize().x * 0.7;   // sağ kenara yakınsa etiket sola açılır
      // Mobilde işarete ya da etiketine dokununca o sahaya yaklaşır (ikinci dokunuşta tüm harita); masaüstünde proje açılır.
      const go = () => {
        if (!isMobile()) { openProject(g.reduce((a, x) => (ymIndex(x.start) > ymIndex(a.start) ? x : a)).p.id); return; }
        const z = l.approx ? 9 : 12, near = bigMap.getZoom() >= z - 0.5 && bigMap.getCenter().distanceTo([l.lat, l.lon]) < 3000;
        if (near && fitAll) fitAll(true); else bigMap.flyTo([l.lat, l.lon], z, { duration: 1.2 });
      };
      const mk = L.circleMarker([l.lat, l.lon], { radius: r, color: c, weight: 2, fillColor: c, fillOpacity: .3 })
        .bindTooltip(`<b>${esc(locLabel(l))}</b><br>${m ? fmtDur(m) : visitTxt(l)}${g.length > 1 ? ` · ${g.length}×` : ''}`, { permanent: true, direction: left ? 'left' : 'right', offset: [left ? -r : r, 0], className: 'map-tip' })
        .on('click', go).addTo(bigLayer);
      const tipEl = mk.getTooltip().getElement();
      if (tipEl) { tipEl.style.pointerEvents = 'auto'; tipEl.style.cursor = 'pointer'; L.DomEvent.on(tipEl, 'click', (e) => { L.DomEvent.stop(e); go(); }); }
    });
    if (!bigMap._declutter) { bigMap._declutter = true; bigMap.on('zoomend moveend', declutter); bigMap.on('zoomend', () => { if (bigAuto) setBigKind(bigMap.getZoom() >= SAT_ZOOM ? 'sat' : 'map'); }); }
    setTimeout(declutter, 0);
  }
  // Çakışan etiketleri gizle: uzun süreli sahalar önce yerleşir, çakışan kısa olanlar gizlenir (yakınlaşınca görünür).
  function declutter() {
    if (!bigLayer) return;
    const tips = []; bigLayer.eachLayer((mk) => { const tp = mk.getTooltip(); if (tp && tp.getElement()) tips.push([mk.options.radius, tp.getElement()]); });
    tips.sort((a, b) => b[0] - a[0]);
    const placed = [];
    tips.forEach(([, el]) => {
      el.style.visibility = '';
      const r = el.getBoundingClientRect();
      const hit = placed.some((q) => r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top);
      if (hit) el.style.visibility = 'hidden'; else placed.push(r);
    });
  }

  /* ---------- world map (hero background) ---------- */
  function renderWorld() {
    const svg = $('#worldArt'); if (!svg || !S.sites) return;
    drawWorld(svg, S.sites, { L0: -10, L1: 112, T0: 62, T1: -12, k: 10 });
  }
  // Izgara + Türkiye'den yaylar + noktalar. B: { L0, L1 boylam; T0, T1 enlem; k: derece başına px }
  function drawWorld(svg, sites, B) {
    const { L0, L1, T0, T1, k } = B;
    const W = (L1 - L0) * k, H = (T0 - T1) * k;
    const X = (lon) => (lon - L0) * k, Y = (lat) => (T0 - lat) * k;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const lonL = (v) => (v ? Math.abs(v) + (v > 0 ? '°E' : '°W') : '0°'), latL = (v) => (v ? Math.abs(v) + (v > 0 ? '°N' : '°S') : '0°');
    let g = '';
    for (let lon = Math.ceil(L0 / 10) * 10; lon <= L1; lon += 10) g += `<path class="gr${lon % 30 ? '' : ' gr-m'}" d="M${X(lon)} 0V${H}"/>`;
    for (let lat = Math.ceil(T1 / 10) * 10; lat <= T0; lat += 10) g += `<path class="gr${lat ? '' : ' gr-eq'}" d="M0 ${Y(lat)}H${W}"/>`;
    for (let lon = Math.ceil(L0 / 30) * 30; lon <= L1 - 10; lon += 30) g += `<text class="gl" x="${X(lon) + 6}" y="${H - 8}">${lonL(lon)}</text>`;
    for (let lat = Math.ceil(T1 / 20) * 20; lat <= T0; lat += 20) g += `<text class="gl" x="6" y="${Y(lat) - 6}">${latL(lat)}</text>`;
    const hub = sites.find((p) => p.hub) || sites[0];
    const hx = X(hub.lon), hy = Y(hub.lat);
    let arcs = '', pts = '';
    sites.forEach((p, i) => {
      const x = X(p.lon), y = Y(p.lat);
      if (p !== hub) {
        const mx = (hx + x) / 2, my = (hy + y) / 2, dx = x - hx, dy = y - hy, d = Math.hypot(dx, dy);
        let nx = dy / d, ny = -dx / d; if (ny > 0) { nx = -nx; ny = -ny; }   // bend upwards
        const cx = mx + nx * d * .22, cy = my + ny * d * .22;
        arcs += `<path class="arc" style="--i:${i}" pathLength="1" d="M${hx} ${hy}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x} ${y}"/>`;
      }
      const left = x > W - 160;
      pts += `<g class="site${p === hub ? ' hub' : ''}" style="--i:${i}">
        <circle class="ring" cx="${x}" cy="${y}" r="${p === hub ? 16 : 10}"/><circle class="pt" cx="${x}" cy="${y}" r="${p === hub ? 6 : 4.5}"/>
        <text x="${left ? x - 14 : x + 14}" y="${y + 5}" text-anchor="${left ? 'end' : 'start'}">${esc(t(p.name))} <tspan>${esc(p.cc)}</tspan></text></g>`;
    });
    svg.innerHTML = `<g class="grid">${g}</g><g class="arcs">${arcs}</g>${pts}`;
  }

  /* ---------- about + stats ---------- */
  function renderAbout() {
    $('#aboutText').innerHTML = S.about[lang].map((p) => `<p>${esc(p)}</p>`).join('');
    $('#stats').innerHTML = S.stats.map((s) => {
      const v = s.value === 'auto-years' ? new Date().getFullYear() - S.profile.careerStart : s.value;
      return `<div class="stat"><span class="num" data-to="${v}">0</span><span class="suf">${esc(s.suffix || '')}</span><span class="stat-l">${esc(t(s.label))}</span></div>`;
    }).join('');
    countUp();
  }

  function countUp() {
    const nums = $$('.stat .num');
    const run = (el) => {
      const to = +el.dataset.to; const t0 = performance.now(); const d = 1100;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = to.toLocaleString(lang); return; }
      const step = (now) => { const p = Math.min(1, (now - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString(lang); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.4 });
    nums.forEach((n) => io.observe(n));
  }

  /* ---------- now (current work) ---------- */
  function renderNow() {
    const c = S.current;
    if (!c) { $('#now').hidden = true; return; }
    const draft = `<span class="badge">${ui('draft')}</span>`;
    const focus = c.focus ? c.focus[lang] : [];
    $('#nowBox').innerHTML = `
      <div class="feat-main">
        <p class="feat-meta mono"><span class="live"></span>${esc(t(c.since))} – ${ui('experience.present')}</p>
        <h2>${ui('now.title')}</h2>
        <p class="feat-sum">${esc(t(c.intro))}</p>
        <h4 class="now-h mono">${ui('now.focus')}</h4>
        ${focus.length ? `<ul class="scope">${focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : `<p>${draft}</p>`}
      </div>
      <dl class="spec mono">
        <div><dt>${ui('now.company')}</dt><dd>${esc(c.company)}</dd></div>
        <div><dt>${ui('now.role')}</dt><dd>${t(c.role) ? esc(t(c.role)) : draft}</dd></div>
        ${c.previous ? `<div><dt>${ui('now.prev')}</dt><dd>${esc(t(c.previous))}</dd></div>` : ''}
        <div><dt>${ui('now.since')}</dt><dd>${esc(t(c.since))}</dd></div>
        <div><dt>${ui('now.place')}</dt><dd>${esc(t(c.place))}</dd></div>
      </dl>`;
  }

  /* ---------- projects ---------- */
  function renderFilters() {
    const used = new Set(S.projects.map((p) => p.cat));
    const chips = [['all', ui('projects.all'), S.projects.length]]
      .concat(Object.keys(S.categories).filter((c) => used.has(c)).map((c) => [c, t(S.categories[c]), S.projects.filter((p) => p.cat === c).length]));
    if (filter.startsWith('tag:')) chips.push([filter, '#' + tagLabel(filter.slice(4)), S.projects.filter((p) => p.tags.includes(filter.slice(4))).length]);
    $('#filters').innerHTML = chips.map(([k, label, n]) =>
      `<button type="button" role="tab" class="chip ${filter === k ? 'on' : ''}" data-filter="${k}">${esc(label)}<span class="n">${n}</span></button>`).join('');
  }

  function tagLabel(tag) {
    for (const g of S.skills) for (const it of g.items) if (it.tag === tag) return it[lang];
    return tag;
  }

  function renderCards() {
    const list = S.projects.filter((p) => filter === 'all' || (filter.startsWith('tag:') ? p.tags.includes(filter.slice(4)) : p.cat === filter));
    $('#cards').innerHTML = list.map((p) => `
      <button type="button" class="card reveal" data-open="${p.id}">
        <span class="card-top mono"><span>${esc(t(p.years))}</span><span class="cc">${esc(p.cc)}</span></span>
        <span class="card-cat mono">${esc(t(S.categories[p.cat]))}</span>
        <span class="card-title">${esc(t(p.name))}</span>
        <span class="card-place">${ICONS.pin}${esc(t(p.place))}</span>
        <span class="card-role">${p.employer ? `<b class="card-emp">${esc(t(p.employer))}</b> · ` : ''}${esc(t(p.role))}</span>
        ${p.cases && p.cases.length ? `<span class="card-cases mono">${p.cases.length} ${ui(p.cases.length > 1 ? 'p.cases' : 'p.case')}</span>` : ''}
      </button>`).join('');
    observeReveal();
  }

  /* ---------- vaka kartı: zorluk / kriz yönetimi ---------- */
  // c: { year, title, result, situation, action, outcome, lesson, visual }
  // visual: { type: 'facts', items: [{ n, l }] } | { type: 'timeline', steps: [{ tr, en }] } | { type: 'image', src, caption }
  function caseVisual(v) {
    if (!v) return '';
    if (v.type === 'facts') return `<div class="cv-facts">${v.items.map((f) => `<div><span class="num">${esc(t(f.n))}</span><span>${esc(t(f.l))}</span></div>`).join('')}</div>`;
    if (v.type === 'timeline') return `<ol class="cv-time">${v.steps.map((s) => `<li>${esc(t(s))}</li>`).join('')}</ol>`;
    if (v.type === 'image') return `<figure class="cv-img"><a href="${esc(v.src)}" data-lbi-src="${esc(v.src)}"><img src="${esc(v.thumb || v.src)}" width="800" height="600" alt="${esc(t(v.caption) || '')}" loading="lazy"></a>${v.caption ? `<figcaption>${esc(t(v.caption))}</figcaption>` : ''}</figure>`;
    return '';
  }
  function casePhotos(c, imgs) {
    if (!c.media || !c.media.length) return '';
    const fig = (md, cls) => `<a class="${cls}" href="${esc(md.src)}" data-lbi="${imgs.indexOf(md)}"><img src="${esc(md.thumb || md.src)}" width="640" height="480" alt="${esc(t(md.caption) || '')}" loading="lazy"></a>`;
    const [first, ...rest] = c.media;
    return `<div class="cv-photos">${fig(first, 'cv-main')}${first.caption ? `<p class="cv-cap">${esc(t(first.caption))}</p>` : ''}${rest.length ? `<div class="cv-thumbs">${rest.map((md) => fig(md, 'cv-th')).join('')}</div>` : ''}</div>`;
  }
  function caseCard(c, open, imgs) {
    const vis = casePhotos(c, imgs) + caseVisual(c.visual);
    const part = (k, v) => (v ? `<p class="cs-p"><span class="ch-k mono">${ui(k)}</span>${esc(t(v))}</p>` : '');
    return `<details class="case"${open ? ' open' : ''}>
      <summary><span class="cs-year mono">${esc(c.year || '')}</span><span class="cs-title">${esc(t(c.title))}</span>${c.result ? `<span class="cs-res mono">${esc(t(c.result))}</span>` : ''}</summary>
      <div class="cs-body${vis ? '' : ' no-vis'}">
        <div>${part('case.situation', c.situation)}${part('case.action', c.action)}${part('case.outcome', c.outcome)}${c.lesson ? `<p class="cs-lesson">${esc(t(c.lesson))}</p>` : ''}</div>
        ${vis ? `<div class="cs-vis">${vis}</div>` : ''}
      </div>
    </details>`;
  }

  function openProject(id) {
    if (id === 'now') { $('#now').scrollIntoView({ behavior: 'smooth' }); return; }   // güncel iş: proje sayfası yok
    const raw = S.projects.find((x) => x.id === id); if (!raw) return;
    // Örnek (lorem ipsum) metinler ve sample: true işaretli örnek görseller sitede gösterilmez
    const chs = (raw.challenges || []).filter((c) => !/^lorem ipsum/i.test(t(c.challenge)));
    const mds = (raw.media || []).filter((m) => !m.sample);
    const p = { ...raw, challenges: chs.length ? chs : undefined, media: mds.length ? mds : undefined };
    const caseImgs = (p.cases || []).flatMap((c) => c.media || []);
    const imgs = caseImgs.concat((p.media || []).filter(isImg));
    const row = (k, v) => (v ? `<div><dt>${ui(k)}</dt><dd>${esc(t(v))}</dd></div>` : '');
    const draft = `<p><span class="badge">${ui('draft')}</span></p>`;
    let n = 0; const head = (k) => `<h4 class="p-h"><span class="mono">${String(++n).padStart(2, '0')}</span>${ui(k)}</h4>`;
    const m = months(p);
    let html = `
      <p class="feat-meta mono">${esc(t(p.years))} · ${esc(t(S.categories[p.cat]))}</p>
      <h3>${esc(t(p.name))}</h3>
      <p class="card-place">${ICONS.pin}${esc(t(p.place))}</p>
      <section class="p-sec">${head('p.summary')}
        ${m ? `<p class="p-dates mono">${period(p)} · <b>${fmtDur(m)}</b></p>` : ''}
        ${p.summary ? `<p class="p-sum">${esc(t(p.summary))}</p>` : ''}
        ${p.facts ? `<div class="feat-facts">${p.facts.map((f) => `<div><span class="num">${esc(f.n)}</span><span>${esc(t(f.l))}</span></div>`).join('')}</div>` : ''}
        <dl class="spec mono">${row('modal.client', p.client)}${row('modal.pmc', p.pmc)}${row('modal.epc', p.epc)}${row('modal.employer', p.employer)}${row('modal.role', p.role)}</dl>
        <ul class="scope">${(p.scope ? p.scope[lang] : []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </section>`;
    const pl = locsOf(p);
    if (pl.length && window.L) html += `
      <section class="p-sec">${head('p.location')}
        <div class="p-map-wrap">
          <div class="p-map" id="pMap"></div>
          <div class="map-toggle mono"><button type="button" data-base="street">${ui('map.street')}</button><button type="button" data-base="sat">${ui('map.sat')}</button></div>
        </div>
        ${pl.map((l) => `<p class="p-note mono">${pl.length > 1 ? `<button type="button" class="p-goto" data-goto="${l.i}">${esc(locLabel(l))}</button>` : esc(locLabel(l))} · ${dms(l.lat, 'N', 'S')} ${dms(l.lon, 'E', 'W')}${pl.length > 1 ? (l.visit ? ` · ${visitTxt(l)}` : l.start ? ` · ${period(l)} · ${fmtDur(months(l))}` : '') : ''}${l.approx ? ` · <span class="badge">${ui('map.approx')}</span>` : ''}</p>`).join('')}
      </section>`;
    if (p.cases && p.cases.length) html += `
      <section class="p-sec">${head('p.challenges')}
        ${p.cases.map((c, i) => caseCard(c, i === 0, imgs)).join('')}
      </section>`;
    else if (p.challenges) html += `
      <section class="p-sec">${head('p.challenges')}
        ${p.challenges.length ? p.challenges.map((c) => `
          <div class="ch">
            <div><span class="ch-k mono">${ui('p.challenge')}</span><p>${esc(t(c.challenge))}</p></div>
            ${c.solution ? `<div><span class="ch-k mono">${ui('p.solution')}</span><p>${esc(t(c.solution))}</p></div>` : ''}
          </div>`).join('') : draft}
      </section>`;
    if (p.media) html += `
      <section class="p-sec">${head('p.gallery')}
        ${p.media.length ? `<div class="gallery">${p.media.map((md, i) => {
          const gh = md.group && (i === 0 || t(p.media[i - 1].group) !== t(md.group)) ? `<p class="g-group mono">${esc(t(md.group))}</p>` : '';
          const cap = md.caption && !(md.group && t(md.caption) === t(md.group)) ? `<figcaption>${esc(t(md.caption))}</figcaption>` : '';
          if (md.type === 'youtube') return `<figure class="wide"><iframe src="https://www.youtube-nocookie.com/embed/${esc(md.id)}" title="${esc(t(md.caption) || 'video')}" loading="lazy" allowfullscreen></iframe>${cap}</figure>`;
          if (md.type === 'video') return `<figure class="wide"><video src="${esc(md.src)}" controls preload="metadata"></video>${cap}</figure>`;
          const no = caseImgs.length + p.media.slice(0, i).filter(isImg).length;
          return gh + `<figure><a href="${esc(md.src)}" data-lbi="${no}"><span class="g-num mono">${String(no + 1).padStart(2, '0')}</span><img src="${esc(md.thumb || md.src)}" width="800" height="600" alt="${esc(t(md.caption) || '')}" loading="lazy"></a>${cap}</figure>`;
        }).join('')}</div>` : draft}
      </section>`;
    $('#modalBody').innerHTML = html; lbList = imgs;
    const dlg = $('#modal'); dlg.classList.toggle('wide', !!(pl.length || p.challenges || p.media));
    dlg.showModal(); dlg.scrollTop = 0;
    if (pl.length && window.L) {
      pMap = L.map('pMap', { scrollWheelZoom: false });
      pLocs = pl;
      if (pl.length === 1) pMap.setView([pl[0].lat, pl[0].lon], pl[0].zoom || (pl[0].approx ? 12 : 14));
      else pMap.fitBounds(pl.map((l) => [l.lat, l.lon]), { padding: [40, 40] });
      pKind = 'sat'; pBase = setBase(pMap, null, 'sat'); pMapTheme();
      pl.forEach((l) => {
        const mk = L.circleMarker([l.lat, l.lon], { radius: 9, color: accent(), weight: 3, fillColor: accent(), fillOpacity: .35 }).addTo(pMap);
        if (pl.length > 1) mk.bindTooltip(esc(locLabel(l)), { permanent: true, direction: 'right', offset: [10, 0], className: 'map-tip' });
      });
      markBase();
      setTimeout(() => pMap && pMap.invalidateSize(), 50);
    }
  }
  function pMapTheme() { const el = $('#pMap'); if (el) el.classList.toggle('dim', pKind === 'street' && theme() === 'dark'); }
  function markBase() { $$('[data-base]').forEach((b) => b.classList.toggle('on', b.dataset.base === pKind)); }
  function closeProjectMap() { if (pMap) { pMap.remove(); pMap = null; pBase = null; } }

  /* ---------- lightbox ---------- */
  let lbList = [], lbAt = 0;
  const isImg = (x) => !x.type || x.type === 'image';
  function lbShow(i) {
    lbAt = (i + lbList.length) % lbList.length; const md = lbList[lbAt];
    $('#lbImg').src = md.src; $('#lbImg').alt = t(md.caption) || '';
    $('#lbCap').textContent = t(md.caption) || ''; $('#lbNum').textContent = `${String(lbAt + 1).padStart(2, '0')} / ${String(lbList.length).padStart(2, '0')}`;
    const d = $('#lightbox'); if (!d.open) d.showModal();
  }

  /* ---------- skills ---------- */
  function renderSkills() {
    const tags = new Set(S.projects.flatMap((p) => p.tags));
    $('#skillGroups').innerHTML = S.skills.map((g) => `
      <div class="skill-group reveal">
        <h3>${esc(t(g.title))}</h3>
        <div class="skill-items">${g.items.map((it) => it.tag && tags.has(it.tag)
          ? `<button type="button" class="skill link" data-tag="${it.tag}">${esc(it[lang])}</button>`
          : `<span class="skill">${esc(it[lang])}</span>`).join('')}</div>
      </div>`).join('');
  }

  /* ---------- experience ---------- */
  function renderTimeline() {
    const item = (o) => `
      <li class="tl-item reveal ${o.draft ? 'draft' : ''}">
        <span class="tl-dot"></span>
        <div class="tl-head">
          <span class="tl-date mono">${o.date}</span>
          <h3>${o.title}</h3>
          ${o.role ? `<p class="tl-role">${o.role}</p>` : ''}
          ${o.place ? `<p class="card-place">${ICONS.pin}${o.place}</p>` : ''}
        </div>
        ${o.notes && o.notes.length ? `<ul class="tl-notes">${o.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
      </li>`;
    const exp = S.experience.map((e) => item({
      draft: e.draft,
      date: e.draft && !e.start ? `<span class="badge">${ui('draft')}</span> – ${ui('experience.present')}`
        : `${esc(e.start)}${e.end === e.start ? '' : ' – ' + (e.end ? esc(e.end) : ui('experience.present'))}`,
      title: esc(t(e.company)),
      role: t(e.role) ? esc(t(e.role)) : (e.draft ? `<span class="badge">${ui('draft')}</span>` : ''),
      place: esc(t(e.place)),
      notes: e.notes ? e.notes[lang] : []
    })).join('');
    const edu = S.education.map((e) => item({
      date: `${esc(e.start)} – ${esc(e.end)}`, title: esc(t(e.school)), role: esc(t(e.degree))
    })).join('');
    $('#timeline').innerHTML = exp + `<li class="tl-sep mono">${ui('experience.education')}</li>` + edu;
  }

  /* ---------- contact ---------- */
  function renderContact() {
    $('#contactLinks').innerHTML = contactLinks().map((l) =>
      `<a class="btn ${l.icon === 'mail' ? 'primary' : ''}" href="${esc(l.url)}" ${l.icon === 'mail' ? '' : 'target="_blank" rel="noopener"'}>${ICONS[l.icon] || ICONS.web}<span>${esc(l.icon === 'mail' ? (lang === 'tr' ? 'E-posta gönder' : 'Send an e-mail') : l.label)}</span></a>`
    ).join('');
  }

  /* ---------- reveal on scroll ---------- */
  let rio;
  function observeReveal() {
    if (!rio) rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: 0.08 });
    $$('.reveal:not(.in)').forEach((el) => rio.observe(el));
  }

  /* ---------- drillship SPS: 3D model (js/drillship.js), steps follow the scroll ---------- */
  let dsStep = -1, dsSub = -1, dsRaf = 0, dsBound = false, dsMounted = false;
  const dsStatic = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // BOP penceresi: ön görünüş, adıma göre durum (iniş, söküm/bakım, kontrol sistemi, test)
  function bopSVG(state) {
    const lift = state === 'strip' ? -14 : 0, open = state === 'strip' ? 7 : 0;
    const hiR = state === 'strip' ? ' hi' : '', hiP = state === 'ctrl' ? ' hi' : '';
    let rams = '';
    for (let i = 0; i < 4; i++) {
      const y = 72 + i * 13;
      rams += `<rect x="38" y="${y}" width="44" height="9" rx="1.5"/><rect class="bn${hiR}" x="${26 - open}" y="${y}" width="12" height="9" rx="1.5"/><rect class="bn${hiR}" x="${82 + open}" y="${y}" width="12" height="9" rx="1.5"/>`;
    }
    const lmrp = `<g transform="translate(0 ${lift})"><rect x="30" y="30" width="60" height="30" rx="2"/><rect x="44" y="36" width="32" height="14" rx="6"/>`
      + `<rect class="pod${hiP}" x="31" y="34" width="10" height="22" rx="1.5"/><rect class="pod${hiP}" x="79" y="34" width="10" height="22" rx="1.5"/><rect x="54" y="20" width="12" height="10"/>`
      + (state === 'strip' ? `<line class="rig" x1="60" y1="-20" x2="60" y2="20"/>` : '') + `</g>`;
    const ctrl = state === 'ctrl' ? `<path class="cable" d="M41,45 C10,45 12,110 4,128"/><path class="cable" d="M79,45 C110,45 108,110 116,128"/>` : '';
    const gauge = state === 'test' ? `<line x1="96" y1="96" x2="104" y2="96"/><circle class="g" cx="108" cy="86" r="9"/><path class="needle" d="M108,86 l5,-4"/>` : '';
    return `<svg viewBox="0 0 120 150" aria-hidden="true"><line class="ground" x1="0" y1="140" x2="120" y2="140"/><rect x="45" y="126" width="30" height="14"/>`
      + `<rect x="34" y="62" width="52" height="64" rx="2"/>${rams}${lmrp}${ctrl}${gauge}</svg>`;
  }
  const BOP_STATE = (k) => (k === 1 ? 'landed' : k >= 2 && k <= 4 ? 'strip' : k >= 5 && k <= 7 ? 'ctrl' : k === 8 ? 'test' : '');

  // thruster overhaul adımı (altı ünite) diğer adımların 5 katı scroll alır, yoksa çok hızlı geçiyor
  const DS_THR = 4, dsW = () => S.ship.steps.map((_, i) => (i === DS_THR ? 5 : 1));

  function renderShip() {
    const D = S.ship, sec = $('#ship');
    if (!sec) return;
    if (!D || !D.steps || !D.steps.length) { sec.hidden = true; return; }
    $('#ds').style.setProperty('--n', dsW().reduce((a, b) => a + b, 0));
    $('#dsChain').innerHTML = D.chain.map((c) => `<span>${esc(t(c))}</span>`).join('<i>·</i>');
    $('#dsSteps').innerHTML = D.steps.map((s, i) => `<li><button type="button" data-ds="${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span><span>${esc(t(s.name))}</span></button><p>${esc(t(s.text))}</p></li>`).join('');
    const k = dsStep; dsStep = -1; dsSub = -1;
    setShipStep(dsStatic() ? D.steps.length - 1 : Math.max(0, k), 0, true);
    if (!dsBound) {
      dsBound = true;
      addEventListener('scroll', onShipScroll, { passive: true }); addEventListener('resize', onShipScroll);
      // three.js yalnız bölüme yaklaşınca yüklenir
      const lio = new IntersectionObserver((es) => {
        if (!es[0].isIntersecting || dsMounted || !window.DS3D) return;
        dsMounted = true; lio.disconnect();
        DS3D.mount($('#dsArt'), { still: dsStatic(), src: 'js/vendor/three.min.js', onReady: () => DS3D.setStep(dsStep, dsSub), onFail: () => $('#ship').classList.add('ds-nogl') });
      }, { rootMargin: '600px 0px' });
      lio.observe($('#ds'));
    }
    onShipScroll();
  }

  function setShipStep(k, s, quiet) {
    const D = S.ship, n = D.steps.length;
    if (k !== dsStep) {
      dsStep = k;
      const st = D.steps[k];
      $('#dsCount').textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
      $('#dsTitle').textContent = t(st.name);
      $('#dsText').textContent = t(st.text);
      if (!quiet && !dsStatic()) [$('#dsTitle'), $('#dsText')].forEach((el) => el.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' }));
      $$('#dsSteps li').forEach((li, i) => { li.classList.toggle('on', i === k); li.classList.toggle('done', i < k); });
      // BOP penceresi
      const bs = BOP_STATE(k), box = $('#dsBop');
      box.classList.toggle('on', !!bs);
      if (bs) { $('#dsBopArt').innerHTML = bopSVG(bs); $('#dsBopState').textContent = t(D.bop[bs]); }
      // thruster zinciri
      $('#dsChain').classList.toggle('on', k === 4);
    }
    // thruster overhaul: adım içindeki ilerlemeye göre o anki değişim vurgulanır
    if (k === 4) { const j = Math.min(5, Math.floor(s * 6)); $$('#dsChain span').forEach((sp, i) => { sp.classList.toggle('on', i === j); sp.classList.toggle('done', i < j); }); }
    dsSub = s;
    if (window.DS3D && dsMounted) DS3D.setStep(k, s);
  }

  function onShipScroll() {
    if (dsRaf) return;
    dsRaf = requestAnimationFrame(() => {
      dsRaf = 0;
      const box = $('#ds'), sticky = box && $('.ds-sticky', box);
      if (!box || !S.ship || dsStatic()) return;
      const W = dsW(), N = W.length, TW = W.reduce((a, b) => a + b, 0), r = box.getBoundingClientRect(), top = parseFloat(getComputedStyle(sticky).top) || 0;
      const range = Math.max(1, r.height - sticky.offsetHeight), p = Math.min(1, Math.max(0, (top - r.top) / range));
      $('#dsBar').style.width = (p * 100).toFixed(1) + '%';
      // adımlar ağırlıklı: thruster overhaul daha uzun scroll alır
      let x = p * TW, k = 0;
      while (k < N - 1 && x >= W[k]) { x -= W[k]; k++; }
      setShipStep(k, Math.min(1, x / W[k]));
    });
  }

  function scrollToShipStep(i) {
    const box = $('#ds'), sticky = $('.ds-sticky'), W = dsW(), TW = W.reduce((a, b) => a + b, 0);
    if (dsStatic()) return;
    const top = box.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(sticky).top) || 0);
    const at = W.slice(0, i).reduce((a, b) => a + b, 0) + W[i] * (i === DS_THR ? 0.02 : 0.5);
    scrollTo({ top: top + (box.offsetHeight - sticky.offsetHeight) * at / TW, behavior: 'smooth' });
  }

  /* ---------- riser recertification: isometric riser joint, steps follow the scroll ---------- */
  // Heater ile aynı izometrik izdüşüm (üç eksen 120°). Joint x ekseni boyunca, sehpaların üstünde yatar.
  let rsStep = -1, rsRaf = 0, rsBound = false;

  function riserSVG(R) {
    const K = 12.5, C = 0.8660254 * K, D = 0.5 * K;
    const P = (x, y, z) => [(x - y) * C, (x + y) * D - z * K];
    const bb = [Infinity, Infinity, -Infinity, -Infinity];
    const grow = (X, Y) => { bb[0] = Math.min(bb[0], X); bb[1] = Math.min(bb[1], Y); bb[2] = Math.max(bb[2], X); bb[3] = Math.max(bb[3], Y); };
    const f = (n) => Math.round(n * 10) / 10;
    const pts = (arr) => arr.map(([X, Y]) => { grow(X, Y); return f(X) + ',' + f(Y); }).join(' ');
    const poly = (arr3, cls) => `<polygon class="${cls}" points="${pts(arr3.map((a) => P(...a)))}"/>`;
    const line = (a, b, cls = '') => { const [x1, y1] = P(...a), [x2, y2] = P(...b); grow(x1, y1); grow(x2, y2); return `<line${cls ? ` class="${cls}"` : ''} x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`; };
    const cube = (x0, x1, y0, y1, z0, z1, k = '') =>
      poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], 'fl' + k) +
      poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], 'fr' + k) +
      poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], 'ft' + k);
    // x eksenine dik daire (ekranda elips), örneklenmiş noktalar
    const circ = (x, cy, cz, r, n = 40, a0 = 0, a1 = 2 * Math.PI) => { const a = []; for (let i = 0; i <= n; i++) { const t = a0 + (a1 - a0) * i / n; a.push(P(x, cy + r * Math.cos(t), cz + r * Math.sin(t))); } return a; };
    const hull = (ps) => {
      const p = ps.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const lo = [], up = [];
      for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
      for (const q of p.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
      return lo.slice(0, -1).concat(up.slice(0, -1));
    };
    // x boyunca silindir: gövde (iki uç elipsinin dış zarfı) ve yakın uç kapağı (x1)
    const body = (x0, x1, cy, cz, r, k) => `<polygon class="pb${k}" points="${pts(hull(circ(x0, cy, cz, r).concat(circ(x1, cy, cz, r))))}"/>`;
    const cap = (x, cy, cz, r, k) => `<polygon class="pc${k}" points="${pts(circ(x, cy, cz, r))}"/>`;
    const cyl = (x0, x1, cy, cz, r, k = '') => body(x0, x1, cy, cz, r, k) + cap(x1, cy, cz, r, k);
    // çevresel bant (kayış, clamp): yalnız görünen ön yarısı
    const band = (x0, x1, cy, cz, r, k) => `<polygon class="bd${k}" points="${pts(circ(x0, cy, cz, r, 24, -Math.PI / 4, 3 * Math.PI / 4).concat(circ(x1, cy, cz, r, 24, -Math.PI / 4, 3 * Math.PI / 4).reverse()))}"/>`;
    // borunun görünen yarısındaki çevresel çizgi (kaynak dikişi)
    const front = (x, cy, cz, r, cls) => `<polyline class="${cls}" points="${pts(circ(x, cy, cz, r, 24, -Math.PI / 4, 3 * Math.PI / 4))}"/>`;
    const G = (s, e, cls, inner, extra = '') => `<g class="${cls}" data-s="${s}"${e ? ` data-e="${e}"` : ''}${extra}>${inner}</g>`;

    const L = 16, CZ = 2.8, RT = 0.9, RF = 1.85, RM = 2.25, RA = 1.38;
    // yardımcı hatlar: choke, kill (büyük), booster, hidrolik; görünüşe göre arkadan öne
    const AUX = [[225, 0.28], [135, 0.22], [315, 0.13], [45, 0.28]].map(([d, r]) => { const a = d * Math.PI / 180; return { y: RA * Math.cos(a), z: CZ + RA * Math.sin(a), r, near: Math.cos(a) + Math.sin(a) }; });
    const MODS = [[1.6, 5.4], [5.9, 10.1], [10.6, 14.4]];
    const onTube = (x, deg = 50) => P(x, RT * Math.cos(deg * Math.PI / 180), CZ + RT * Math.sin(deg * Math.PI / 180));
    let o = '';

    // sehpalar
    const stand = (x) => cube(x - 0.35, x + 0.35, -1.2, 1.2, 0, 0.25) + cube(x - 0.12, x + 0.12, -0.95, -0.7, 0.25, 1.55)
      + cube(x - 0.12, x + 0.12, 0.7, 0.95, 0.25, 1.55) + cube(x - 0.4, x + 0.4, -1.05, 1.05, 1.55, CZ - RT);
    o += `<g>${stand(0.95)}${stand(L - 0.95)}</g>`;

    // joint: uzak flanş, arka hatlar, ana boru, kaynak dikişleri, ön hatlar, clamp'ler
    let j = cyl(0, 0.45, 0, CZ, RF, ' flg');
    j += AUX.filter((a) => a.near < 0.5).map((a) => cyl(0.45, L - 0.45, a.y, a.z, a.r, ' aux')).join('');
    j += cyl(0.45, L - 0.45, 0, CZ, RT, ' pipe');
    j += front(0.75, 0, CZ, RT, 'weld') + front(L - 0.75, 0, CZ, RT, 'weld');
    j += AUX.filter((a) => a.near >= 0.5).map((a) => cyl(0.45, L - 0.45, a.y, a.z, a.r, ' aux')).join('');
    for (const x of [3.6, 8, 12.4]) j += band(x, x + 0.24, 0, CZ, 1.68, ' clamp');
    o += `<g>${j}</g>`;

    // deniz kabuğu ve eski birikinti (söküm adımında; yıkamada gider)
    let gr = cyl(0.45, L - 0.45, 0, CZ, RT, ' grime') + AUX.map((a) => cyl(0.45, L - 0.45, a.y, a.z, a.r, ' grime')).join('');
    o += G(1, 1, 'dirt', gr);

    // buoyancy modülleri (yerinde): montaj adımında vinçle iner
    // modül aralarında görünen boru ve hat parçaları (modülün uç kapağının önünde kalır)
    const seg = (x0, x1) => AUX.filter((a) => a.near < 0.5).map((a) => cyl(x0, x1, a.y, a.z, a.r, ' aux')).join('')
      + cyl(x0, x1, 0, CZ, RT, ' pipe') + AUX.filter((a) => a.near >= 0.5).map((a) => cyl(x0, x1, a.y, a.z, a.r, ' aux')).join('');
    const mods = (lifted) => MODS.map(([a, b], i) => body(a, b, 0, CZ, RM, ' mod')
      + band(a + 0.45, a + 0.8, 0, CZ, RM + 0.04, ' strap') + band(b - 0.8, b - 0.45, 0, CZ, RM + 0.04, ' strap')
      + line([a, 0, CZ + RM], [b, 0, CZ + RM], 'seam') + cap(b, 0, CZ, RM, ' mod')
      + (lifted ? `<polygon class="bore" points="${pts(circ(b + 0.01, 0, CZ, RA + 0.4, 30))}"/>` : seg(b, i < MODS.length - 1 ? MODS[i + 1][0] : L - 0.45))).join('');
    const topY = P(8, 0, CZ + RM)[1];
    o += G(8, 0, 'lift', mods(false));

    // yakın flanş: cıvatalar, boru ağzı, hat uçları
    let nf = cyl(L - 0.45, L, 0, CZ, RF, ' flg') + `<polygon class="bore" points="${pts(circ(L + 0.01, 0, CZ, 0.62, 30))}"/>`;
    for (let i = 0; i < 10; i++) { const t = (i + 0.5) * Math.PI / 5, [X, Y] = P(L + 0.01, 1.62 * Math.cos(t), CZ + 1.62 * Math.sin(t)); grow(X, Y); nf += `<circle class="bolt" cx="${f(X)}" cy="${f(Y)}" r="1.5"/>`; }
    nf += AUX.map((a) => cyl(L - 0.05, L + 0.14, a.y, a.z, a.r, ' aux')).join('');
    o += `<g>${nf}</g>`;

    // vinç kancası
    const hookAt = (x, y) => `<line class="cable" x1="${f(x)}" y1="${f(bb[1])}" x2="${f(x)}" y2="${f(y - 9)}"/><rect class="hk" x="${f(x - 4)}" y="${f(y - 9)}" width="8" height="7" rx="1.5"/><path class="hk-j" d="M${f(x)},${f(y - 2)}v4a3,3 0 1 1 -3,3"/>`;
    const [cx8] = P(8, 0, CZ + RM);

    // 1. söküm: modüller kaldırılmış halde, kanca ile
    const UP = 70;
    grow(bb[0], topY - UP - 46);
    o += G(1, 1, 'lifted', `<g transform="translate(0 ${-UP})">${mods(true)}</g>` + hookAt(cx8, topY - UP - 2)
      + MODS.map(([a, b]) => { const p1 = P(a + 0.3, 0, CZ + RM), p2 = P(b - 0.3, 0, CZ + RM); return `<line class="sling" x1="${f(cx8)}" y1="${f(topY - UP - 2)}" x2="${f(p1[0])}" y2="${f(p1[1] - UP)}"/><line class="sling" x1="${f(cx8)}" y1="${f(topY - UP - 2)}" x2="${f(p2[0])}" y2="${f(p2[1] - UP)}"/>`; }).join(''));
    o += G(8, 8, 'fh-hook-static', hookAt(cx8, topY - 2));

    // püskürtme yardımcıları (yıkama, kumlama, kaplama)
    const nozzle = (N, xs, cls, tool) => {
      const [nx, ny] = P(...N);
      grow(nx + 52, ny + 38);
      let s = `<line class="lance" x1="${f(nx)}" y1="${f(ny)}" x2="${f(nx + 40)}" y2="${f(ny + 34)}"/><rect class="gun ${tool}" x="${f(nx + 32)}" y="${f(ny + 26)}" width="18" height="10" rx="2.5"/>`;
      s += xs.map((x) => { const [tx, ty] = onTube(x); grow(nx, ny); return `<line class="spray ${cls}" x1="${f(nx)}" y1="${f(ny)}" x2="${f(tx)}" y2="${f(ty)}"/>`; }).join('');
      return s;
    };
    o += G(2, 2, 'fx', nozzle([10.6, 6.2, 6.4], [8.2, 8.8, 9.4, 10, 10.6, 11.2], 'water', 'g-w'));
    o += G(3, 3, 'fx', nozzle([5.6, 6.2, 6.4], [3, 3.6, 4.2, 4.8, 5.4, 6], 'grit', 'g-b')
      + [0, 1, 2, 3, 4].map((i) => { const [x, y] = onTube(3.6 + i * 0.5); return `<circle class="dust" cx="${f(x + 4)}" cy="${f(y - 4)}" r="3" style="animation-delay:${-i * 0.3}s"/>`; }).join(''));
    // kaplama: püskürtme bulutu
    { const [nx, ny] = P(9.8, 6.2, 6.4), [ax, ay] = onTube(7.2, 30), [bx, by] = onTube(11.8, 70);
      o += G(7, 7, 'fx', `<polygon class="mist" points="${f(nx)},${f(ny)} ${f(ax)},${f(ay)} ${f(bx)},${f(by)}"/>` + nozzle([9.8, 6.2, 6.4], [7.6, 8.6, 9.6, 10.6, 11.6], 'paint', 'g-p')); }

    // NDT: bulgular ve tarama
    const W1 = onTube(L - 0.75, 40), W2 = onTube(0.75, 40);
    const dia = ([x, y]) => `<path class="ind" d="M${f(x)},${f(y - 5)}l4,5l-4,5l-4,-5z"/>`;
    { const [dx, dy] = P(L + 1.8, 3.2, 5.6);
      o += G(4, 4, 'fx', dia(W1) + dia(W2) + `<circle class="pulse" cx="${f(W1[0])}" cy="${f(W1[1])}" r="6"/><circle class="pulse" cx="${f(W2[0])}" cy="${f(W2[1])}" r="6" style="animation-delay:-.7s"/>`
        + `<path class="probe-c" d="M${f(W1[0])},${f(W1[1])} C${f(W1[0] + 10)},${f(W1[1] - 30)} ${f(dx - 20)},${f(dy + 10)} ${f(dx)},${f(dy)}"/><rect class="ut" x="${f(dx - 2)}" y="${f(dy - 12)}" width="22" height="16" rx="2"/><path class="ut-s" d="M${f(dx + 2)},${f(dy - 3)} l3,-5 l3,7 l3,-9 l3,7 l3,-3"/>`);
      grow(dx + 22, dy - 14); }
    // kaynak onarımı: dikiş, torç, kıvılcım
    { const [tx, ty] = P(L + 0.4, 3.4, 6.2);
      o += G(5, 5, 'fx', front(L - 0.75, 0, CZ, RT + 0.03, 'bead') + `<line class="torch" x1="${f(tx)}" y1="${f(ty)}" x2="${f(W1[0] + 3)}" y2="${f(W1[1] - 3)}"/><circle class="tip" cx="${f(W1[0] + 2)}" cy="${f(W1[1] - 2)}" r="2.6"/>`
        + [0, 1, 2, 3, 4, 5].map((i) => `<circle class="spark" cx="${f(W1[0] + 2 + Math.cos(i) * 9)}" cy="${f(W1[1] - 4 - Math.abs(Math.sin(i * 1.7)) * 9)}" r="1.1" style="animation-delay:${-i * 0.13}s"/>`).join('')); }
    // basınç testi: hat uçlarından manometreye hortum
    { const [gx, gy] = P(L + 3.4, -0.8, 7.2);
      let s = AUX.map((a) => { const [hx, hy] = P(L + 0.14, a.y, a.z); return `<path class="hose" d="M${f(hx)},${f(hy)} C${f(hx + 14)},${f(hy)} ${f(gx - 16)},${f(gy + 14)} ${f(gx)},${f(gy + 9)}"/>`; }).join('');
      s += `<circle class="gface" cx="${f(gx)}" cy="${f(gy)}" r="14"/><path class="needle-r" d="M${f(gx)},${f(gy)}l9.5,-6" style="transform-origin:${f(gx)}px ${f(gy)}px"/><circle class="dot" cx="${f(gx)}" cy="${f(gy)}" r="1.3"/>`;
      grow(gx + 16, gy - 16); o += G(6, 6, 'fx', s); }
    // COC kayıtları: belge ve damga
    { const [px, py] = P(L + 1.2, -3.4, 8.2);
      let s = `<rect class="paper" x="${f(px)}" y="${f(py)}" width="46" height="58" rx="2"/>`;
      for (let i = 0; i < 5; i++) s += `<line class="pl" x1="${f(px + 7)}" y1="${f(py + 10 + i * 7)}" x2="${f(px + (i % 2 ? 30 : 38))}" y2="${f(py + 10 + i * 7)}"/>`;
      s += `<circle class="stamp" cx="${f(px + 32)}" cy="${f(py + 46)}" r="9"/><text class="stamp-t" x="${f(px + 32)}" y="${f(py + 49)}" text-anchor="middle">COC</text>`;
      s += `<path class="check" d="M${f(px + 8)},${f(py + 46)} l4,4 l8,-9"/>`;
      grow(px + 48, py - 2); grow(px, py + 60); o += G(9, 9, 'fx doc', s); }

    // etiketler
    const tag = (s, e, [X, Y], key, d = 28) => { grow(X - d - 96, Y); return G(s, e, 'tag', `<polyline class="lead" points="${f(X - 3)},${f(Y)} ${f(X - d)},${f(Y)}"/><circle class="dot" cx="${f(X - 2)}" cy="${f(Y)}" r="1.6"/><text x="${f(X - d - 4)}" y="${f(Y + 3)}" text-anchor="end">${esc(t(R.parts[key]))}</text>`); };
    const mt = P(MODS[0][0], 0, CZ + RM * 0.6);
    o += tag(1, 1, [mt[0], mt[1] - UP], 'buoyancy') + tag(8, 9, mt, 'buoyancy')
      + tag(4, 5, W2, 'weld', 40) + tag(6, 6, P(1.6, AUX[3].y, AUX[3].z), 'aux', 40) + tag(2, 3, P(0.6, RT * 0.7, CZ - RT * 0.7), 'joint', 46);

    // zemin ızgarası (ölçüye katılmaz)
    const vb = [bb[0] - 8, bb[1] - 8, bb[2] - bb[0] + 16, bb[3] - bb[1] + 16];
    const gl = (a, b) => { const [x1, y1] = P(...a), [x2, y2] = P(...b); return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`; };
    let gd = '';
    for (let i = -4; i <= 20; i += 2) gd += gl([i, -6, 0], [i, 8, 0]);
    for (let k = -6; k <= 8; k += 2) gd += gl([-4, k, 0], [20, k, 0]);
    const [gx, gy] = P(8, 1, 0);
    const defs = `<defs><pattern id="rsGrime" width="6" height="6" patternUnits="userSpaceOnUse"><circle class="g1" cx="1.5" cy="1.5" r="1.1"/><circle class="g2" cx="4.5" cy="4" r="1.4"/></pattern>`
      + `<radialGradient id="rsFade" cx="${f(gx)}" cy="${f(gy)}" r="170" gradientUnits="userSpaceOnUse"><stop offset="0.35" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>`
      + `<mask id="rsMask"><rect x="${f(vb[0])}" y="${f(vb[1])}" width="${f(vb[2])}" height="${f(vb[3])}" fill="url(#rsFade)"/></mask></defs>`;
    return `<svg class="fh-svg rs-svg" viewBox="${vb.map(f).join(' ')}" role="img" aria-label="${esc(ui('riser.title'))}">${defs}<g class="fh-ground" mask="url(#rsMask)">${gd}</g>${o}</svg>`;
  }

  function renderRiser() {
    const R = S.riser, sec = $('#riser');
    if (!sec) return;
    if (!R || !R.steps || !R.steps.length) { sec.hidden = true; return; }
    $('#rs').style.setProperty('--n', R.steps.length);
    $('#rsVision').innerHTML = R.vision ? `<p class="label mono">${esc(t(R.vision.title))}</p><p>${esc(t(R.vision.text))}</p>` : '';
    $('#rsArt').innerHTML = riserSVG(R);
    $('#rsSteps').innerHTML = R.steps.map((s, i) => `<li><button type="button" data-rs="${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span><span>${esc(t(s.name))}</span></button><p>${esc(t(s.text))}</p></li>`).join('');
    const k = rsStep; rsStep = -1;
    setRiserStep(fhStatic() ? R.steps.length - 1 : Math.max(0, k), true);
    if (!rsBound) { rsBound = true; addEventListener('scroll', onRiserScroll, { passive: true }); addEventListener('resize', onRiserScroll); }
    onRiserScroll();
  }

  function setRiserStep(k, quiet) {
    if (k === rsStep) return;
    rsStep = k;
    const R = S.riser, s = R.steps[k], n = R.steps.length, svg = $('#rsArt svg');
    $('#rsCount').textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    $('#rsTitle').textContent = t(s.name);
    $('#rsText').textContent = t(s.text);
    if (!quiet && !fhStatic()) [$('#rsTitle'), $('#rsText')].forEach((el) => el.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' }));
    $$('#rsSteps li').forEach((li, i) => { li.classList.toggle('on', i === k); li.classList.toggle('done', i < k); });
    if (!svg) return;
    const st = k + 1;
    svg.dataset.k = st;
    $$('[data-s]', svg).forEach((g) => { const a = +g.dataset.s, b = g.dataset.e ? +g.dataset.e : 99; g.classList.toggle('on', a <= st && st <= b); g.classList.toggle('cur', a === st); });
  }

  function onRiserScroll() {
    if (rsRaf) return;
    rsRaf = requestAnimationFrame(() => {
      rsRaf = 0;
      const box = $('#rs'), sticky = box && $('.rs-sticky', box);
      if (!box || !S.riser || fhStatic()) return;
      const N = S.riser.steps.length, r = box.getBoundingClientRect(), top = parseFloat(getComputedStyle(sticky).top) || 0;
      const range = Math.max(1, r.height - sticky.offsetHeight), p = Math.min(1, Math.max(0, (top - r.top) / range));
      $('#rsBar').style.width = (p * 100).toFixed(1) + '%';
      setRiserStep(Math.min(N - 1, Math.floor(p * N)));
    });
  }

  function scrollToRiserStep(i) {
    const box = $('#rs'), sticky = $('.rs-sticky'), N = S.riser.steps.length;
    if (fhStatic()) return;
    const top = box.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(sticky).top) || 0);
    scrollTo({ top: top + (box.offsetHeight - sticky.offsetHeight) * (i + 0.5) / N, behavior: 'smooth' });
  }

  /* ---------- fired heater erection: isometric drawing, steps follow the scroll ---------- */
  // İzometrik izdüşüm: x boy, y en, z yükseklik; üç eksen ekranda 120° aralıklı.
  // Her parça data-s="adım" (ve varsa data-e="son adım") taşır; görünürlüğü setHeaterStep yönetir.
  const fhStatic = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let fhStep = -1, fhRaf = 0, fhBound = false;

  function heaterSVG(H) {
    const K = 12, C = 0.8660254 * K, D = 0.5 * K;
    const P = (x, y, z) => [(x - y) * C, (x + y) * D - z * K];
    const box = [Infinity, Infinity, -Infinity, -Infinity];
    const grow = (X, Y) => { box[0] = Math.min(box[0], X); box[1] = Math.min(box[1], Y); box[2] = Math.max(box[2], X); box[3] = Math.max(box[3], Y); };
    const f = (n) => Math.round(n * 10) / 10;
    const pt = (a) => { const [X, Y] = P(...a); grow(X, Y); return f(X) + ',' + f(Y); };
    const poly = (arr, cls) => `<polygon class="${cls}" points="${arr.map(pt).join(' ')}"/>`;
    const pline = (arr, cls) => `<polyline class="${cls}" points="${arr.map(pt).join(' ')}"/>`;
    const line = (a, b, cls = '') => `<line${cls ? ` class="${cls}"` : ''} ${(() => { const [x1, y1] = P(...a), [x2, y2] = P(...b); grow(x1, y1); grow(x2, y2); return `x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"`; })()}/>`;
    // kutu: görünen üç yüz (ön-sol y+, ön-sağ x+, üst z+)
    const cube = (x0, x1, y0, y1, z0, z1, k = '') =>
      poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], 'fl' + k) +
      poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], 'fr' + k) +
      poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], 'ft' + k);
    // düşey silindir (baca, brülör)
    const cyl = (cx, cy, r, z0, z1, k = '') => {
      const [X, Y0] = P(cx, cy, z0), Y1 = P(cx, cy, z1)[1], rx = r * 1.2247 * K, ry = r * 0.7071 * K;
      grow(X - rx, Y0 + ry); grow(X + rx, Y1 - ry);
      return `<path class="fr${k}" d="M${f(X - rx)},${f(Y1)}L${f(X - rx)},${f(Y0)}A${f(rx)},${f(ry)} 0 0 0 ${f(X + rx)},${f(Y0)}L${f(X + rx)},${f(Y1)}Z"/>`
        + `<ellipse class="ft${k}" cx="${f(X)}" cy="${f(Y1)}" rx="${f(rx)}" ry="${f(ry)}"/>`;
    };
    const ring = (cx, cy, r, z, k = 'pn') => { const [X, Y] = P(cx, cy, z), rx = r * 1.2247 * K, ry = r * 0.7071 * K; return `<path class="${k}" d="M${f(X - rx)},${f(Y)}A${f(rx)},${f(ry)} 0 0 0 ${f(X + rx)},${f(Y)}"/>`; };
    // serpantin: x boyunca yatay borular, uçlarda dönüş dirsekleri
    const coil = (y, x0, x1, z0, dz, n) => {
      let d = '';
      for (let i = 0; i < n; i++) {
        const z = z0 + i * dz, a = P(i % 2 ? x1 : x0, y, z), b = P(i % 2 ? x0 : x1, y, z);
        grow(...a); grow(...b);
        d += (i ? `L${f(a[0])},${f(a[1])}` : `M${f(a[0])},${f(a[1])}`) + `L${f(b[0])},${f(b[1])}`;
        if (i < n - 1) { const up = P(i % 2 ? x0 : x1, y, z + dz); d += `A2.6,${f(dz * K / 2)} 0 0 ${i % 2 ? 1 : 0} ${f(up[0])},${f(up[1])}`; }
      }
      return `<path class="coil" d="${d}"/><path class="coil-in" d="${d}"/>`;
    };
    const G = (s, e, cls, inner, extra = '') => `<g class="${cls}" data-s="${s}"${e ? ` data-e="${e}"` : ''}${extra}>${inner}</g>`;

    const L = 12, W = 6, c = W / 2, zf = 3.3, zt = 13, za = 14.6, zc = 18.4, zb = 21.5, zs = 33;
    const T = [6, c, 40], [TX, TY] = P(...T);          // vinç kanca noktası (ısıtıcı ekseninin üstünde)
    const hook = (z) => ` data-hook="${f(P(6, c, z)[1] - TY - 12)}"`;
    const sling = (z, pts) => { const hy = P(6, c, z)[1] - 12; return pts.map((p) => { const [X, Y] = P(...p); return `<line class="sling" x1="${f(TX)}" y1="${f(hy)}" x2="${f(X)}" y2="${f(Y)}"/>`; }).join(''); };
    let o = '';

    // 1. vinç (2–8. adımlar arası sahada)
    const pv = [16.6, -4.7, 3.2];
    let cr = cube(15.5, 19.5, -6, -3.4, 0, 1.1) + cube(15.9, 19.1, -5.7, -3.7, 1.1, 3.4) + cube(19.1, 20.3, -5.5, -3.9, 1.1, 2.7);
    const A0 = [pv[0], pv[1] - 0.55, pv[2]], B0 = [pv[0], pv[1] + 0.55, pv[2]], A1 = [T[0] + 0.25, T[1] - 0.25, T[2]], B1 = [T[0] - 0.25, T[1] + 0.25, T[2]];
    const lerp = (p, q, s) => p.map((v, i) => v + (q[i] - v) * s);
    let lace = [];
    for (let i = 0; i <= 22; i++) lace.push(i % 2 ? lerp(B0, B1, i / 22) : lerp(A0, A1, i / 22));
    cr += line(A0, A1, 'boom') + line(B0, B1, 'boom') + pline(lace, 'lace') + line(T, [19.8, -4.7, 6.4], 'pn') + line([19.8, -4.7, 6.4], [19, -4.7, 3.4], 'pn');
    o += G(2, 8, 'crane', cr);

    // 2. temel kaideleri, kolonlar (arka sıra)
    const col = (x, y) => cube(x - 0.45, x + 0.45, y - 0.45, y + 0.45, 0, 0.5) + cube(x - 0.17, x + 0.17, y - 0.17, y + 0.17, 0.5, 3);
    o += G(1, 0, '', poly([[-0.9, -0.9, 0], [L + 0.9, -0.9, 0], [L + 0.9, W + 0.9, 0], [-0.9, W + 0.9, 0]], 'ft slab') + [0, 4, 8, 12].map((x) => col(x, 0)).join(''));

    // 3. brülörler (taban altında) ve yakıt kolektörü
    o += G(10, 0, '', line([0.6, c + 0.7, 1.5], [L - 0.6, c + 0.7, 1.5], 'pipe') + [2, 4, 6, 8, 10].map((x) => cyl(x, c, 0.36, 1.5, 3)).join(''));

    // 4. kolonlar (ön sıra) ve taban plakası
    o += G(1, 0, '', [0, 4, 8, 12].map((x) => col(x, W)).join('') + cube(0, L, 0, W, 3, zf));

    // 5. arka ve sol duvarların iç yüzü (kesitten görünür)
    let wb = poly([[0, 0, zf], [L, 0, zf], [L, 0, zt], [0, 0, zt]], 'fl') + poly([[0, -0.25, zt], [L, -0.25, zt], [L, 0, zt], [0, 0, zt]], 'ft')
      + poly([[0, 0, zf], [0, W, zf], [0, W, zt], [0, 0, zt]], 'fr') + poly([[-0.25, 0, zt], [0, 0, zt], [0, W, zt], [-0.25, W, zt]], 'ft');
    for (let x = 2; x < L; x += 2) wb += line([x, 0, zf], [x, 0, zt], 'pn');
    for (let y = 2; y < W; y += 2) wb += line([0, y, zf], [0, y, zt], 'pn');
    o += G(2, 0, 'lift', wb, hook(zt));

    // 6. refrakter (duvarlar), taban refrakteri ve brülör tile'ları
    o += G(4, 0, '', poly([[0.3, 0.3, zf], [L, 0.3, zf], [L, 0.3, zt], [0.3, 0.3, zt]], 'ref') + poly([[0.3, 0.3, zf], [0.3, W, zf], [0.3, W, zt], [0.3, 0.3, zt]], 'ref'));
    o += G(10, 0, '', poly([[0.3, 0.3, zf + 0.25], [L, 0.3, zf + 0.25], [L, W, zf + 0.25], [0.3, W, zf + 0.25]], 'ref')
      + [2, 4, 6, 8, 10].map((x) => { const [X, Y] = P(x, c, zf + 0.25); return `<ellipse class="tile" cx="${f(X)}" cy="${f(Y)}" rx="7.5" ry="4.3"/>`; }).join(''));
    o += G(11, 0, 'glow', poly([[0.3, 0.3, zf], [L, 0.3, zf], [L, 0.3, zt], [0.3, 0.3, zt]], 'hot') + poly([[0.3, 0.3, zf], [0.3, W, zf], [0.3, W, zt], [0.3, 0.3, zt]], 'hot'));

    // 7. arka serpantin ve boru destekleri
    let cb = coil(0.8, 1, L - 1, 4.6, 0.82, 10);
    for (const x of [3, 6, 9]) cb += line([x, 0.45, zf + 0.6], [x, 0.45, zt - 0.4], 'sup');
    o += G(5, 0, 'lift', cb, hook(zt));

    // 8. iç iskele (refrakter ve serpantin işleri için; brülörlerden önce sökülür)
    let sc = '';
    for (let x = 0.9; x <= L - 0.8; x += 1.65) sc += line([x, 1.7, zf], [x, 1.7, zt - 0.6]);
    for (let z = zf + 1.5; z < zt; z += 1.6) sc += line([0.9, 1.7, z], [L - 0.9, 1.7, z]);
    for (let x = 0.9; x <= L - 0.8; x += 3.3) for (let z = zf + 1.5; z < zt; z += 3.2) sc += line([x, 1.7, z], [x, 2.6, z]);
    o += G(4, 9, 'scaf', sc);

    // 9. alevler (ilk ateşleme)
    o += G(11, 0, 'fire', [2, 4, 6, 8, 10].map((x, i) => { const [X, Y] = P(x, c, zf + 0.25); return `<g class="flame" style="animation-delay:${-i * 0.23}s"><path d="M${f(X)},${f(Y)}c-8,-9 -7,-26 0,-46c7,19 8,36 0,46z"/><path class="flame-in" d="M${f(X)},${f(Y)}c-4,-6 -3.5,-16 0,-27c3.5,11 4,21 0,27z"/></g>`; }).join(''));

    // 11. ön ve sağ duvar: ön-sağ köşe içi görünsün diye kademeli kesik
    const zs1 = 6.2, zs2 = 9.4, A = [5, 6.6, 8.2], B = [0.6, 1.2, 1.8];
    const bands = [[zf, zs1], [zs1, zs2], [zs2, zt]];
    let wf = poly([[0, W, zf], [A[0], W, zf], [A[0], W, zs1], [A[1], W, zs1], [A[1], W, zs2], [A[2], W, zs2], [A[2], W, zt], [0, W, zt]], 'fl')
      + poly([[L, 0, zf], [L, B[0], zf], [L, B[0], zs1], [L, B[1], zs1], [L, B[1], zs2], [L, B[2], zs2], [L, B[2], zt], [L, 0, zt]], 'fr')
      + poly([[0, W - 0.25, zt], [A[2], W - 0.25, zt], [A[2], W, zt], [0, W, zt]], 'ft')
      + poly([[L - 0.25, 0, zt], [L, 0, zt], [L, B[2], zt], [L - 0.25, B[2], zt]], 'ft');
    bands.forEach(([z0, z1], i) => {
      wf += poly([[A[i], W - 0.25, z0], [A[i], W, z0], [A[i], W, z1], [A[i], W - 0.25, z1]], 'fr');   // kesikte duvar kalınlığı
      wf += poly([[L - 0.25, B[i], z0], [L, B[i], z0], [L, B[i], z1], [L - 0.25, B[i], z1]], 'fl');
    });
    wf += pline([[A[0], W, zf], [A[0], W, zs1], [A[1], W, zs1], [A[1], W, zs2], [A[2], W, zs2], [A[2], W, zt]], 'cut')
      + pline([[L, B[0], zf], [L, B[0], zs1], [L, B[1], zs1], [L, B[1], zs2], [L, B[2], zs2], [L, B[2], zt]], 'cut');
    for (const x of [2, 4]) wf += line([x, W, zf], [x, W, zt], 'pn');
    wf += line([6, W, zs1], [6, W, zt], 'pn') + line([8, W, zs2], [8, W, zt], 'pn');
    bands.slice(1).forEach(([z], i) => { wf += line([0, W, z], [A[i + 1], W, z], 'pn') + line([L, 0, z], [L, B[i + 1], z], 'pn'); });
    wf += line([0, W, 12], [A[2], W, 12], 'pn');
    for (const x of [1.4, 3.4]) wf += poly([[x - 0.35, W, 5.8], [x + 0.35, W, 5.8], [x + 0.35, W, 6.5], [x - 0.35, W, 6.5]], 'door');
    wf += line([A[2], W, zt], [L, W, zt], 'ghost') + line([A[0], W, zf], [L, W, zf], 'ghost') + line([L, W, zf], [L, W, zt], 'ghost')
      + line([L, B[2], zt], [L, W, zt], 'ghost') + line([L, B[0], zf], [L, W, zf], 'ghost');
    o += G(2, 0, 'lift', wf + sling(zt, [[0.5, 0.5, zt], [L - 0.5, 0.5, zt], [L - 0.5, W - 0.5, zt]]), hook(zt));

    // 12. tavan (arch): öndeki eğimli yüz ve sağdaki alın yüzü
    const ar = poly([[0, W, zt], [L, W, zt], [L, c + 1.5, za], [0, c + 1.5, za]], 'ft')
      + poly([[L, 0, zt], [L, W, zt], [L, c + 1.5, za], [L, c - 1.5, za]], 'fr')
      + [3, 6, 9].map((x) => line([x, W, zt], [x, c + 1.5, za], 'pn')).join('');
    o += G(6, 0, 'lift', ar + sling(za, [[0.5, c, za], [L - 0.5, c, za]]), hook(za));

    // 13. konveksiyon modülü, kolektör kutusu, breeching
    let cv = cube(0, L, c - 1.5, c + 1.5, za, zc) + cube(L, L + 0.9, c - 1.6, c + 1.6, za + 0.2, zc - 0.2);
    for (const z of [15.9, 17.1]) cv += line([0, c + 1.5, z], [L, c + 1.5, z], 'pn');
    for (const x of [4, 8]) cv += line([x, c + 1.5, za], [x, c + 1.5, zc], 'pn');
    cv += poly([[0, c - 1.5, zc], [0, c + 1.5, zc], [5, c + 1, zb], [5, c - 1, zb]], 'ft')
      + poly([[0, c + 1.5, zc], [L, c + 1.5, zc], [7, c + 1, zb], [5, c + 1, zb]], 'fl')
      + poly([[L, c - 1.5, zc], [L, c + 1.5, zc], [7, c + 1, zb], [7, c - 1, zb]], 'fr')
      + poly([[5, c - 1, zb], [7, c - 1, zb], [7, c + 1, zb], [5, c + 1, zb]], 'ft');
    o += G(7, 0, 'lift', cv + sling(zb, [[5.2, c - 0.8, zb], [6.8, c + 0.8, zb]]), hook(zb));

    // 14. baca: alt gövde, merdiven, bacayı 360° çevreleyen yürüme platformu (baca ortasından geçer), üst gövde
    const zp = 27.6, rp = 1.9, rs = 0.9;
    const arc = (r, z, back, k) => { const [X, Y] = P(6, c, z), rx = r * 1.2247 * K, ry = r * 0.7071 * K; return `<path class="${k}" d="M${f(X - rx)},${f(Y)}A${f(rx)},${f(ry)} 0 0 ${back ? 1 : 0} ${f(X + rx)},${f(Y)}"/>`; };
    const onRing = (r, a, z) => [6 + r * Math.cos(a), c + r * Math.sin(a), z];
    const posts = (front) => { let q = ''; for (let d = 0; d < 360; d += 30) { const a = d * Math.PI / 180, isFront = Math.cos(a) + Math.sin(a) > 0; if (isFront === front) q += line(onRing(rp - 0.08, a, zp), onRing(rp - 0.08, a, zp + 1.1), 'post'); } return q; };
    let st = cyl(6, c, rs, zb, zp) + ring(6, c, rs, 25.5);
    for (const d of [92, 108]) st += line(onRing(rs + 0.15, d * Math.PI / 180, zb + 0.3), onRing(rs + 0.15, d * Math.PI / 180, zp - 0.25), 'post');
    for (let z = zb + 0.8; z < zp - 0.3; z += 0.6) st += line(onRing(rs + 0.15, 92 * Math.PI / 180, z), onRing(rs + 0.15, 108 * Math.PI / 180, z), 'pn');
    st += cyl(6, c, rp, zp - 0.25, zp, ' plat');                                     // platform: halka döşeme
    st += arc(rp - 0.08, zp + 1.1, true, 'rail') + arc(rp - 0.08, zp + 0.55, true, 'rail') + posts(false);   // arka korkuluk
    st += cyl(6, c, rs, zp, zs) + ring(6, c, rs, 29.5) + ring(6, c, rs + 0.05, zs - 0.3);                    // platformdan geçen üst gövde
    st += arc(rp - 0.08, zp + 1.1, false, 'rail') + arc(rp - 0.08, zp + 0.55, false, 'rail') + posts(true);  // ön korkuluk
    o += G(8, 0, 'lift', st + sling(zs, [[5.4, c, zs], [6.6, c, zs]]), hook(zs));

    // 15. ön duvarda radyant platformları ve dikey merdiven, arka sağ köşede merdiven kulesi
    let pf = '';
    const tx0 = 12.4, tx1 = 14.6, ty0 = -1.8, ty1 = 0.4;
    pf += [[tx0, ty0], [tx1, ty0], [tx0, ty1], [tx1, ty1]].map(([x, y]) => line([x, y, 0], [x, y, zt + 1.1], 'post')).join('');
    for (const z of [5, 9, zt]) pf += poly([[tx0, ty0, z], [tx1, ty0, z], [tx1, ty1, z], [tx0, ty1, z]], 'ft');
    const fl = [[tx0 + 0.2, 0], [tx1 - 0.2, 5], [tx0 + 0.2, 9], [tx1 - 0.2, zt]];
    for (let i = 0; i < 3; i++) { const [xa, z0] = fl[i], [xb, z1] = fl[i + 1]; pf += line([xa, ty1, z0], [xb, ty1, z1], 'stair') + line([xa, ty1, z0 + 1], [xb, ty1, z1 + 1], 'rail'); }
    pf += line([tx1, ty1, zt + 1.1], [tx1, ty0, zt + 1.1], 'rail') + line([tx0, ty1, zt + 1.1], [tx1, ty1, zt + 1.1], 'rail');
    for (const z of [5, 9]) {
      pf += cube(0, A[0] - 0.4, W, W + 1.1, z - 0.2, z)
        + line([0, W + 1.1, z + 1.1], [A[0] - 0.4, W + 1.1, z + 1.1], 'rail') + line([A[0] - 0.4, W, z + 1.1], [A[0] - 0.4, W + 1.1, z + 1.1], 'rail')
        + line([A[0] - 0.4, W + 1.1, z], [A[0] - 0.4, W + 1.1, z + 1.1], 'pn') + line([2.2, W + 1.1, z], [2.2, W + 1.1, z + 1.1], 'pn');
    }
    for (const y of [W + 0.35, W + 0.85]) pf += line([0.5, y, 0], [0.5, y, 9], 'post');
    for (let z = 0.6; z < 9; z += 0.75) pf += line([0.5, W + 0.35, z], [0.5, W + 0.85, z], 'pn');
    o += G(3, 0, '', pf);

    // 16. vinç halatı ve kanca (uzunluk adıma göre --len ile değişir)
    o += G(2, 8, 'fh-hook', `<rect class="fh-cable" x="${f(TX - 0.6)}" y="${f(TY)}" width="1.2" height="1"/>`
      + `<g class="fh-hookhead"><rect class="hk" x="${f(TX - 4)}" y="${f(TY - 9)}" width="8" height="8" rx="1.5"/><path class="hk-j" d="M${f(TX)},${f(TY - 1)}v5a3.2,3.2 0 1 1 -3.2,3.2"/></g>`);

    // 17. hidrostatik test manometresi (serpantin girişinde)
    { const a = P(L, 1.4, 12), b = P(13.3, 1.4, 12), [X, Y] = P(13.3, 1.4, 12.2);
      o += G(9, 9, 'gauge', `<line class="pipe" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/><line class="pn" x1="${f(X)}" y1="${f(Y)}" x2="${f(X)}" y2="${f(Y - 7)}"/><circle class="ft" cx="${f(X)}" cy="${f(Y - 15)}" r="8.5"/><path class="needle" d="M${f(X)},${f(Y - 15)}l5.2,-3.4"/><circle cx="${f(X)}" cy="${f(Y - 15)}" r="1.2" class="dot"/>`); }

    // 18. etiketler
    const tag = (s, a, key, d = 26) => { const [X, Y] = P(...a); grow(X - d - 86, Y); return G(s, 0, 'tag', `<polyline class="lead" points="${f(X - 3)},${f(Y)} ${f(X - d)},${f(Y)}"/><circle class="dot" cx="${f(X - 2)}" cy="${f(Y)}" r="1.6"/><text x="${f(X - d - 4)}" y="${f(Y + 3)}" text-anchor="end">${esc(t(H.parts[key]))}</text>`); };
    o += tag(2, [0, W, 7.4], 'radiant') + tag(7, [0, c + 1.5, 16.6], 'convection') + tag(8, [6 - 0.95, c, 30.6], 'stack') + tag(10, [2, c, 1.6], 'burners', 74);

    // 19. duman
    { const [X, Y] = P(6, c, zs); grow(X - 20, Y - 110); grow(X + 60, Y - 110);
      o += G(11, 0, 'smokes', [0, 1, 2, 3, 4, 5].map((i) => `<circle class="smoke" cx="${f(X)}" cy="${f(Y - 4)}" r="7" style="--i:${i};animation-delay:${-i * 0.8}s"/>`).join(''), ' filter="url(#fhBlur)"'); }

    // zemin ızgarası (sınırları büyütmesin diye en sonda, ölçüye katmadan)
    const vb = [box[0] - 8, box[1] - 8, box[2] - box[0] + 16, box[3] - box[1] + 16];
    let gr = '';
    const gline = (a, b) => { const [x1, y1] = P(...a), [x2, y2] = P(...b); return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`; };
    for (let i = -6; i <= 24; i += 2) gr += gline([i, -10, 0], [i, 12, 0]);
    for (let j = -10; j <= 12; j += 2) gr += gline([-6, j, 0], [24, j, 0]);
    const [gx, gy] = P(9, 1, 0);
    const defs = `<defs><filter id="fhBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.8"/></filter><pattern id="fhHatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="hb" width="4" height="4"/><line class="hl" x1="0" y1="0" x2="0" y2="4"/></pattern>`
      + `<radialGradient id="fhFade" cx="${f(gx)}" cy="${f(gy)}" r="190" gradientUnits="userSpaceOnUse"><stop offset="0.35" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>`
      + `<mask id="fhMask"><rect x="${f(vb[0])}" y="${f(vb[1])}" width="${f(vb[2])}" height="${f(vb[3])}" fill="url(#fhFade)"/></mask></defs>`;
    return `<svg class="fh-svg" viewBox="${vb.map(f).join(' ')}" role="img" aria-label="${esc(ui('heater.title'))}">${defs}<g class="fh-ground" mask="url(#fhMask)">${gr}</g>${o}</svg>`;
  }

  function renderHeater() {
    const H = S.heater, sec = $('#heater');
    if (!sec) return;
    if (!H || !H.steps || !H.steps.length) { sec.hidden = true; return; }
    const N = H.steps.length;
    $('#fh').style.setProperty('--n', fhW().reduce((a, b) => a + b, 0));
    $('#fhArt').innerHTML = heaterSVG(H);
    $('#fhSteps').innerHTML = H.steps.map((s, i) => `<li><button type="button" data-fh="${i}"><span class="mono">${String(i + 1).padStart(2, '0')}</span><span>${esc(t(s.name))}</span></button><p>${esc(t(s.text))}</p></li>`).join('');
    const k = fhStep; fhStep = -1;
    setHeaterStep(fhStatic() ? N - 1 : Math.max(0, k), true);
    if (!fhBound) { fhBound = true; addEventListener('scroll', onHeaterScroll, { passive: true }); addEventListener('resize', onHeaterScroll); }
    onHeaterScroll();
  }

  function setHeaterStep(k, quiet) {
    if (k === fhStep) return;
    fhStep = k;
    const H = S.heater, s = H.steps[k], n = H.steps.length, svg = $('#fhArt svg');
    $('#fhCount').textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    $('#fhTitle').textContent = t(s.name);
    $('#fhText').textContent = t(s.text);
    if (!quiet && !fhStatic()) [$('#fhTitle'), $('#fhText')].forEach((el) => el.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' }));
    $$('#fhSteps li').forEach((li, i) => { li.classList.toggle('on', i === k); li.classList.toggle('done', i < k); });
    if (!svg) return;
    const st = k + 1;
    svg.dataset.k = st;
    $$('[data-s]', svg).forEach((g) => { const a = +g.dataset.s, b = g.dataset.e ? +g.dataset.e : 99; g.classList.toggle('on', a <= st && st <= b); g.classList.toggle('cur', a === st); });
    const lift = $(`.lift[data-s="${st}"]`, svg), hk = $('.fh-hook', svg);
    if (hk) hk.style.setProperty('--len', lift ? lift.dataset.hook : 40);
  }

  // son adım (burner'lar yanar, bacadan duman çıkar) diğerlerinin 3 katı scroll alır, ekranda daha uzun kalsın
  const fhW = () => S.heater.steps.map((_, i, a) => (i === a.length - 1 ? 3 : 1));

  function onHeaterScroll() {
    if (fhRaf) return;
    fhRaf = requestAnimationFrame(() => {
      fhRaf = 0;
      const fh = $('#fh'), sticky = $('.fh-sticky');
      if (!fh || !S.heater || fhStatic()) return;
      const W = fhW(), N = W.length, r = fh.getBoundingClientRect(), top = parseFloat(getComputedStyle(sticky).top) || 0;
      const range = Math.max(1, r.height - sticky.offsetHeight), p = Math.min(1, Math.max(0, (top - r.top) / range));
      $('#fhBar').style.width = (p * 100).toFixed(1) + '%';
      let x = p * W.reduce((a, b) => a + b, 0), k = 0;
      while (k < N - 1 && x >= W[k]) { x -= W[k]; k++; }
      setHeaterStep(k);
    });
  }

  function scrollToHeaterStep(i) {
    const fh = $('#fh'), sticky = $('.fh-sticky'), W = fhW(), TW = W.reduce((a, b) => a + b, 0);
    if (fhStatic()) return;
    const top = fh.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(sticky).top) || 0);
    const at = W.slice(0, i).reduce((a, b) => a + b, 0) + W[i] * 0.5;
    scrollTo({ top: top + (fh.offsetHeight - sticky.offsetHeight) * at / TW, behavior: 'smooth' });
  }


  /* ---------- seyahatler (travels.html) ---------- */
  let trvFilter = 'all';
  const kmBetween = (a, b) => {   // büyük daire mesafesi
    const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(h));
  };
  const whenTxt = (p) => (p.end && p.end !== p.start ? `${fmtYM(p.start)} – ${fmtYM(p.end)}` : fmtYM(p.start));
  const whenKey = (p) => ymIndex(p.end || p.start);
  function renderTravel() {
    const T = S.travel; if (!T) return;
    const P = T.places, ccs = [...new Set(P.map((p) => p.cc))];
    const far = P.reduce((a, p) => { const km = kmBetween(T.home, p); return km > a.km ? { km, p } : a; }, { km: 0 });
    const stat = (v, suf, l) => `<div class="stat"><span class="num" data-to="${v}">0</span><span class="suf">${esc(suf)}</span><span class="stat-l">${esc(l)}</span></div>`;
    $('#trvStats').innerHTML = stat(ccs.length, '', ui('trv.s.countries')) + stat(new Set(P.map((p) => p.cont)).size, '', ui('trv.s.continents'))
      + stat(P.length, '', ui('trv.s.places')) + stat(Math.round(far.km / 100) * 100, '', `km · ${ui('trv.s.far')}: ${t(far.p.city)}`);
    countUp();
    // arka plan: her ülke için bir nokta, Türkiye'den yay
    const sites = [{ ...T.home, hub: true }].concat(ccs.map((cc) => { const p = P.find((x) => x.cc === cc && x.main) || P.find((x) => x.cc === cc); return { name: p.country, cc, lat: p.lat, lon: p.lon }; }));
    drawWorld($('#trvWorld'), sites, T.box);
    renderTravelLists();
  }
  // Ülke kartında ilk 4 fotoğraf ve sayı; tıklayınca o ülkenin fotoğrafları sırayla açılır
  function trvPhotos(cc) {
    const L = (S.travel.media || {})[cc]; if (!L || !L.length) return '';
    return `<span class="trv-ph">${L.slice(0, 4).map((md, i) => `<a href="${esc(md.src)}" data-trvlb="${esc(cc)}:${i}"><img src="${esc(md.thumb)}" width="480" height="360" alt="${esc(t(md.caption) || '')}" loading="lazy"></a>`).join('')}
      <button type="button" class="trv-ph-n mono" data-trvlb="${esc(cc)}:0">${L.length} ${ui('trv.photos')}</button></span>`;
  }

  function renderTravelLists() {
    const P = S.travel.places, ccs = [...new Set(P.map((p) => p.cc))];
    const kinds = ['work', 'visit', 'fair', 'trip'].filter((k) => P.some((p) => p.kind === k));
    const nCc = (list) => new Set(list.map((p) => p.cc)).size;
    $('#trvFilters').innerHTML = [['all', ui('trv.all'), ccs.length]].concat(kinds.map((k) => [k, ui('trv.k.' + k), nCc(P.filter((p) => p.kind === k))]))
      .map(([k, l, n]) => `<button type="button" role="tab" class="chip ${trvFilter === k ? 'on' : ''}" data-tf="${k}">${esc(l)}<span class="n">${n}</span></button>`).join('');
    const pick = (p) => trvFilter === 'all' || p.kind === trvFilter;
    // ülke kartları: en son gidilen en üstte
    const groups = ccs.map((cc) => P.filter((p) => p.cc === cc)).filter((g) => g.some(pick))
      .sort((a, b) => Math.max(...b.map(whenKey)) - Math.max(...a.map(whenKey)));
    $('#trvCards').innerHTML = groups.map((g) => {
      const s = g.map((p) => p.start).sort()[0], e = g.map((p) => p.end || p.start).sort().slice(-1)[0];
      const ks = [...new Set(g.map((p) => p.kind))].map((k) => `<span class="trv-k k-${k}">${ui('trv.k.' + k)}</span>`).join('');
      return `<div class="card trv-card reveal">
        <span class="card-top mono"><span>${esc(s === e ? fmtYM(s).slice(-4) : `${fmtYM(s).slice(-4)} – ${fmtYM(e).slice(-4)}`)}</span><span class="cc">${esc(g[0].cc)}</span></span>
        <span class="card-cat mono">${ui('trv.ct.' + g[0].cont)}</span>
        <span class="card-title">${esc(t(g[0].country))}</span>
        <span class="trv-places">${g.map((p) => `<span class="card-place">${ICONS.pin}${esc(t(p.city))}<em>${esc(t(p.note))}</em></span>`).join('')}</span>
        <span class="trv-ks">${ks}</span>
        ${trvPhotos(g[0].cc)}
      </div>`;
    }).join('');
    // zaman çizelgesi: en yeni en üstte
    $('#trvTimeline').innerHTML = P.filter(pick).slice().sort((a, b) => whenKey(b) - whenKey(a) || ymIndex(b.start) - ymIndex(a.start)).map((p) => `
      <li class="tl-item reveal">
        <span class="tl-dot"></span>
        <div class="tl-head">
          <span class="tl-date mono">${esc(whenTxt(p))}</span>
          <h3>${esc(t(p.city))}, ${esc(t(p.country))}</h3>
          <p class="tl-role"><span class="trv-k k-${p.kind}">${ui('trv.k.' + p.kind)}</span></p>
        </div>
        ${p.note ? `<ul class="tl-notes"><li>${esc(t(p.note))}</li></ul>` : ''}
      </li>`).join('');
    observeReveal();
  }

  /* ---------- render all ---------- */
  // Her bölüm yalnız sayfada varsa çizilir: ana sayfa ve "Adım Adım" sayfası aynı betiği kullanır.
  const PARTS = [[renderHero, '.hero'], [renderWorld, '#worldArt'], [renderAbout, '#about'], [renderNow, '#now'], [renderMapSection, '#map'],
    [renderFilters, '#projects'], [renderCards, '#projects'], [renderSkills, '#skills'], [renderShip, '#ship'], [renderRiser, '#riser'],
    [renderHeater, '#heater'], [renderLogos, '#logos'], [renderTimeline, '#timeline'], [renderContact, '#contact'], [renderTravel, '#trvWorld']];
  function render() {
    applyStatic();
    PARTS.forEach(([fn, sel]) => { if ($(sel)) fn(); });
    observeReveal();
  }

  /* ---------- logo strip ---------- */
  function renderLogos() {
    const track = $('#logoTrack'), list = (S.logos || []).filter((l) => !l.pending);
    if (!track || !list.length) { $('#logos').hidden = true; return; }
    if (track.dataset.done) return;   // dil değişince yeniden kurmaya gerek yok
    const one = list.map((l) => `<span class="lg${l.mono ? ' has-mono' : ''}" title="${esc(l.name)}">`
      + `<img class="lg-m" src="assets/logos/${esc(l.mono || l.file)}"${l.h ? ` data-h="${+l.h}"` : ''} alt="${esc(l.name)}" decoding="async">`
      + (l.mono ? `<img class="lg-c" src="assets/logos/${esc(l.file)}" alt="" decoding="async">` : '') + `</span>`).join('');
    track.innerHTML = `<div class="marquee-set">${one}</div><div class="marquee-set" aria-hidden="true">${one.replace(/ alt="[^"]*"/g, ' alt=""')}</div>`;
    track.dataset.done = '1';
    driveMarquee(track);
    // Farklı en-boy oranlarındaki logolar yaklaşık aynı alanı kaplasın diye yüksekliği orana göre ayarla.
    const AREA = 46 * 120;
    const fit = (img) => { if (img.dataset.h) { img.style.height = img.dataset.h + 'px'; return; } const ar = img.naturalWidth / img.naturalHeight || 3; img.style.height = Math.max(18, Math.min(52, Math.sqrt(AREA / ar))) + 'px'; };
    track.querySelectorAll('img.lg-m').forEach((img) => (img.complete && img.naturalWidth ? fit(img) : img.addEventListener('load', () => fit(img))));
  }

  // Logo şeridi JS ile kayar: parmakla sağa-sola sürüklenebilir (bırakınca hafif savrulur), fareyle üzerine gelince durur.
  function driveMarquee(track) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = track.parentElement, set = track.querySelector('.marquee-set');
    track.style.animation = 'none';
    let x = 0, v = 0, last = 0, hover = false, drag = null, vis = true;
    new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(box);
    const tick = (ts) => {
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      const w = set.offsetWidth;
      if (vis && w) {
        if (!drag) { x += v * dt; v *= Math.exp(-dt * 2.5); if (!hover && Math.abs(v) < 20) x -= dt * w / 48; }
        x = ((x % w) - w) % w;   // (-w, 0] aralığında kalır, iki kopya kesintisiz döner
        track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
    box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover = false; });
    box.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') return; drag = { id: e.pointerId, px: e.clientX, x, t: e.timeStamp }; v = 0; });
    box.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dt = Math.max(1, e.timeStamp - drag.t) / 1000, dx = e.clientX - drag.px;
      v = 0.8 * (dx / dt) + 0.2 * v; x += dx; drag.px = e.clientX; drag.t = e.timeStamp;
    });
    const end = (e) => { if (drag && e.pointerId === drag.id) { drag = null; v = Math.max(-2500, Math.min(2500, v)); } };
    box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const lb = e.target.closest('[data-lang]');
    if (lb) { lang = lb.dataset.lang; localStorage.setItem('lang', lang); render(); return; }
    const tf = e.target.closest('[data-tf]');
    if (tf) { trvFilter = tf.dataset.tf; renderTravelLists(); return; }
    const fb = e.target.closest('[data-filter]');
    if (fb) { filter = fb.dataset.filter; renderFilters(); renderCards(); return; }
    const dsb = e.target.closest('[data-ds]');
    if (dsb) { scrollToShipStep(+dsb.dataset.ds); return; }
    const rsb = e.target.closest('[data-rs]');
    if (rsb) { scrollToRiserStep(+rsb.dataset.rs); return; }
    const fhb = e.target.closest('[data-fh]');
    if (fhb) { scrollToHeaterStep(+fhb.dataset.fh); return; }
    const sk = e.target.closest('[data-tag]');
    if (sk) { filter = 'tag:' + sk.dataset.tag; renderFilters(); renderCards(); $('#projects').scrollIntoView({ behavior: 'smooth' }); return; }
    const tl = e.target.closest('[data-trvlb]');
    if (tl) { e.preventDefault(); const [cc, i] = tl.dataset.trvlb.split(':'); lbList = S.travel.media[cc]; lbShow(+i); return; }
    const li = e.target.closest('[data-lbi]');
    if (li) { e.preventDefault(); lbShow(+li.dataset.lbi); return; }
    const ln = e.target.closest('[data-lb]');
    if (ln) { lbShow(lbAt + +ln.dataset.lb); return; }
    // Harita listesi: tıklanan sahaya yakınlaş; aynı satıra tekrar tıklanınca tüm sahalara geri dön.
    const zm = e.target.closest('[data-zoom]');
    if (zm && bigMap) {
      const on = zm.getAttribute('aria-pressed') === 'true';
      document.querySelectorAll('#locList .loc').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      if (on) fitAll(true);
      else { zm.setAttribute('aria-pressed', 'true'); bigMap.flyTo(zm.dataset.zoom.split(',').map(Number), zm.hasAttribute('data-approx') ? 9 : 12, { duration: 1.2 }); }
      return;
    }
    const gt = e.target.closest('[data-goto]');
    if (gt && pMap) { const l = pLocs[+gt.dataset.goto]; pMap.setView([l.lat, l.lon], l.zoom || 14); return; }
    // Ana harita: sade harita (temaya göre açık/koyu gri) ↔ uydu
    const bg = e.target.closest('[data-bbase]');
    if (bg && bigMap) { bigAuto = false; setBigKind(bg.dataset.bbase); return; }
    const bb = e.target.closest('[data-base]');
    if (bb && pMap) { pKind = bb.dataset.base; pBase = setBase(pMap, pBase, pKind); pMapTheme(); markBase(); return; }
    const op = e.target.closest('[data-open]');
    if (op) { openProject(op.dataset.open); return; }
    if (e.target.closest('#nav a')) document.body.classList.remove('menu-open');
  });
  $('#modalClose')?.addEventListener('click', () => $('#modal').close());
  $('#modal')?.addEventListener('close', closeProjectMap);
  $('#lbClose')?.addEventListener('click', () => $('#lightbox').close());
  $('#lightbox')?.addEventListener('click', (e) => { if (e.target.id === 'lightbox') e.target.close(); });
  document.addEventListener('keydown', (e) => {
    if (!$('#lightbox')?.open) return;
    if (e.key === 'ArrowRight') lbShow(lbAt + 1);
    if (e.key === 'ArrowLeft') lbShow(lbAt - 1);
  });
  $('#modal')?.addEventListener('click', (e) => { if (e.target.id === 'modal') e.target.close(); });
  $('#themeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next); localStorage.setItem('theme', next);
    if (bigMap && bigKind === 'map') bigBase = setBase(bigMap, bigBase, next);
    pMapTheme();
  });
  $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('menu-open'));
  window.addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 10), { passive: true });

  $('#year').textContent = new Date().getFullYear();
  if ($('#photo')) setupPhoto();
  render();
})();
