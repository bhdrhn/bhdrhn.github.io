/* Sondaj gemisi SPS animasyonu: three.js ile basit (az poligonlu) 3B model.
   Gemi kendi etrafında yavaşça döner; adımlar app.js'teki kaydırma mantığından gelir (DS3D.setStep).
   Temsili modeldir; gemi adı, ölçü ya da proje bilgisi içermez. */
(function () {
  'use strict';
  const DS = {};
  let T, renderer, scene, camera, root, water, deep, grid, wake, clock, host, ro, io, mo;
  let ready = false, visible = false, raf = 0, still = false;
  let step = 0, sub = 0, theta = 0.9, t = 0;
  const parts = {};
  const units = [];          // thruster üniteleri (yuva sırasına göre)
  const cranes = [];
  let col = {};

  // ---------- renk ve malzeme ----------
  function readTheme() {
    const cs = getComputedStyle(document.documentElement), g = (n) => cs.getPropertyValue(n).trim();
    const C = (v) => new T.Color(v);
    const ink = C(g('--ink')), surf = C(g('--surface')), surf2 = C(g('--surface-2')), steel = C(g('--steel'));
    col = {
      ink, accent: C(g('--accent')), steel, bg: C(g('--bg')),
      tone: {
        hull: surf.clone().lerp(ink, 0.22), deck: surf.clone(), struct: surf2.clone().lerp(ink, 0.08),
        light: surf.clone().lerp(ink, 0.04), dark: ink.clone(), steel: steel.clone(), water: steel.clone()
      }
    };
  }
  function part(name) {
    if (parts[name]) return parts[name];
    const p = { name, group: new T.Group(), faces: [], lines: [], o: 1, h: 0, off: new T.Vector3(), to: { o: 1, h: 0, off: new T.Vector3() } };
    root.add(p.group);
    return (parts[name] = p);
  }
  function faceMat(p, tone) {
    const m = new T.MeshLambertMaterial({ color: col.tone[tone], transparent: true, flatShading: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    m.userData.tone = tone; p.faces.push(m); return m;
  }
  function lineMat(p, soft) {
    const m = new T.LineBasicMaterial({ color: col.ink, transparent: true, opacity: soft ? 0.45 : 1 });
    m.userData.soft = !!soft; p.lines.push(m); return m;
  }
  // katı parça + kenar çizgileri
  function mesh(p, geo, tone, x = 0, y = 0, z = 0, parent) {
    const m = new T.Mesh(geo, faceMat(p, tone));
    m.position.set(x, y, z);
    m.add(new T.LineSegments(new T.EdgesGeometry(geo, 28), lineMat(p)));
    (parent || p.group).add(m);
    return m;
  }
  const box = (p, sx, sy, sz, tone, x, y, z, parent) => mesh(p, new T.BoxGeometry(sx, sy, sz), tone, x, y, z, parent);
  // yalnız çizgi (kafes kule, halatlar)
  function lines(p, pts, soft, parent) {
    const g = new T.BufferGeometry().setFromPoints(pts.map((a) => new T.Vector3(...a)));
    const l = new T.LineSegments(g, lineMat(p, soft));
    (parent || p.group).add(l); return l;
  }

  // ---------- model ----------
  const HB = 2.1, ZD = -2;          // yarı genişlik, gövde dibi
  function build() {
    root = new T.Group(); scene.add(root);

    // gövde: üstten görünüş şekli aşağı doğru extrude
    const hull = part('hull');
    const sh = new T.Shape();
    sh.moveTo(-11.5, -HB); sh.lineTo(7.2, -HB); sh.quadraticCurveTo(11.4, -HB, 12, 0); sh.quadraticCurveTo(11.4, HB, 7.2, HB); sh.lineTo(-11.5, HB); sh.lineTo(-11.5, -HB);
    const hg = new T.ExtrudeGeometry(sh, { depth: -ZD, bevelEnabled: false, curveSegments: 10 });
    hg.rotateX(Math.PI / 2);
    const hm = new T.Mesh(hg, [faceMat(hull, 'deck'), faceMat(hull, 'hull')]);
    hm.add(new T.LineSegments(new T.EdgesGeometry(hg, 20), lineMat(hull)));
    hull.group.add(hm);
    // su hattı çizgisi
    const wl = []; for (let i = 0; i <= 40; i++) { const pt = sh.getPoint(i / 40); wl.push(pt); }
    lines(hull, wl.flatMap((a, i) => (i ? [[wl[i - 1].x, -1.2, wl[i - 1].y], [a.x, -1.2, a.y]] : [])), true);

    // sea chest'ler (gövde yanlarında)
    const sc = part('seachest');
    for (const x of [8.2, 6.6, -6, -8.6, -9.8]) for (const s of [-1, 1]) box(sc, 0.7, 0.35, 0.04, 'dark', x, -1.65, s * (HB + 0.01));

    // yaşam mahalli, köprü üstü, helideck (baş)
    const ac = part('accom');
    box(ac, 3.4, 2.4, 3.9, 'light', 7.9, 1.2, 0);
    box(ac, 1.2, 0.6, 3.2, 'light', 8.8, 2.7, 0);
    for (let y = 0.6; y < 2.4; y += 0.6) lines(ac, [[6.2, y, 1.96], [9.6, y, 1.96], [6.2, y, -1.96], [9.6, y, -1.96], [6.18, y, -1.9], [6.18, y, 1.9]], true);
    const hd = new T.CylinderGeometry(1.7, 1.7, 0.08, 8);
    mesh(ac, hd, 'deck', 10.1, 3.3, 0);
    lines(ac, [[9.2, 3.35, 0.45], [9.2, 3.35, -0.45], [11, 3.35, 0.45], [11, 3.35, -0.45], [9.2, 3.35, 0], [11, 3.35, 0], [9.6, 2.4, 1], [10.1, 3.25, 1], [9.6, 2.4, -1], [10.1, 3.25, -1]], false);

    // makine dairesi bacaları (kıç)
    const eng = part('engine');
    for (const z of [-1.1, 1.1]) { box(eng, 1.3, 2.2, 1.1, 'struct', -10.4, 1.1, z); mesh(eng, new T.CylinderGeometry(0.16, 0.16, 0.6, 8), 'struct', -10.4, 2.5, z); }

    // riser deposu (kıç güverte) ve boru rafı (pipe rack)
    const rs = part('risers');
    box(rs, 5.4, 0.5, 3.2, 'struct', -6.1, 0.25, 0);
    for (let z = -1.4; z <= 1.41; z += 0.4) lines(rs, [[-8.8, 0.52, z], [-3.4, 0.52, z]], true);
    const pr = part('piperack');
    box(pr, 3.4, 0.35, 3, 'struct', 3.9, 0.18, 0);
    for (let z = -1.2; z <= 1.21; z += 0.3) lines(pr, [[2.3, 0.37, z], [5.5, 0.37, z]], true);

    // moonpool ve drill floor alt yapısı
    const mp = part('moonpool');
    mesh(mp, new T.PlaneGeometry(2.4, 1.9).rotateX(-Math.PI / 2), 'dark', 0, 0.012, 0);
    const ss = part('substructure');
    for (const x of [-1.5, 1.5]) for (const z of [-1.5, 1.5]) box(ss, 0.25, 1.7, 0.25, 'struct', x, 0.85, z);
    box(ss, 3.4, 0.16, 3.4, 'deck', 0, 1.78, 0);
    lines(ss, [[-1.5, 0, -1.5], [1.5, 1.7, -1.5], [1.5, 0, -1.5], [-1.5, 1.7, -1.5], [-1.5, 0, 1.5], [1.5, 1.7, 1.5], [1.5, 0, 1.5], [-1.5, 1.7, 1.5]], true);

    // derrick (kafes kule)
    const dk = part('derrick');
    const y0 = 1.86, y1 = 8.3, b0 = [1.3, 1.15], b1 = [0.5, 0.45];
    const at = (u, sx, sz) => { const bx = b0[0] + (b1[0] - b0[0]) * u, bz = b0[1] + (b1[1] - b0[1]) * u; return [sx * bx, y0 + (y1 - y0) * u, sz * bz]; };
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const L = [];
    corners.forEach(([sx, sz]) => L.push(at(0, sx, sz), at(1, sx, sz)));
    const n = 8;
    for (let i = 0; i <= n; i++) { const u = i / n; for (let c = 0; c < 4; c++) { const [ax, az] = corners[c], [bx, bz] = corners[(c + 1) % 4]; L.push(at(u, ax, az), at(u, bx, bz)); } }
    for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n; for (let c = 0; c < 4; c++) { const [ax, az] = corners[c], [bx, bz] = corners[(c + 1) % 4]; L.push(at(u0, ax, az), at(u1, bx, bz)); L.push(at(u0, bx, bz), at(u1, ax, az)); } }
    lines(dk, L, false);
    box(dk, 1.3, 0.35, 1.2, 'struct', 0, 8.48, 0);   // crown

    // load path: sheave cluster, traveling block, top drive, drill line, fingerboard'lar, tension ring
    const lp = part('loadpath');
    box(lp, 0.8, 0.28, 0.7, 'steel', 0, 8.2, 0);
    box(lp, 0.5, 0.55, 0.38, 'steel', 0, 5.9, 0);
    box(lp, 0.42, 0.75, 0.42, 'steel', 0, 5.05, 0);
    box(lp, 0.16, 0.5, 0.16, 'steel', 0, 4.45, 0);
    lines(lp, [[-0.12, 8.06, 0], [-0.12, 6.18, 0], [0.12, 8.06, 0], [0.12, 6.18, 0]], false);
    for (const y of [5.4, 6.6]) { box(lp, 0.45, 0.08, 1.4, 'steel', -0.8, y, 0); for (let z = -0.6; z <= 0.61; z += 0.2) lines(lp, [[-1.02, y + 0.05, z], [-0.58, y + 0.05, z]], true); }
    mesh(lp, new T.TorusGeometry(0.55, 0.07, 6, 18).rotateX(Math.PI / 2), 'steel', 0, 0.9, 0);

    // drill floor ekipmanı: drawworks, choke & kill manifold, hydraracker
    const dw = part('drillfloor');
    box(dw, 1.0, 0.55, 0.7, 'steel', 0.7, 2.14, 1.15);
    mesh(dw, new T.CylinderGeometry(0.26, 0.26, 0.7, 10).rotateX(Math.PI / 2), 'steel', 0.7, 2.25, 1.15);
    box(dw, 0.9, 0.35, 0.55, 'steel', -0.9, 2.04, -1.25);
    lines(dw, [[-1.35, 2.25, -1.1], [-1.6, 2.25, -1.1], [-0.45, 2.25, -1.4], [-0.1, 2.25, -1.4]], false);
    mesh(dw, new T.CylinderGeometry(0.08, 0.08, 4.9, 6), 'steel', -0.95, 4.35, 0.55);
    box(dw, 0.5, 0.12, 0.12, 'steel', -0.7, 4.6, 0.55);
    box(dw, 0.5, 0.12, 0.12, 'steel', -0.7, 6.1, 0.55);

    // BOP ve LMRP (iskele tarafında, BOP trolley üstünde)
    const bp = part('bop');
    box(bp, 0.95, 1.0, 0.95, 'struct', -2.6, 0.5, -1.15);
    for (let y = 0.25; y < 0.95; y += 0.24) mesh(bp, new T.CylinderGeometry(0.11, 0.11, 1.3, 8).rotateZ(Math.PI / 2), 'steel', -2.6, y, -1.15);
    box(bp, 0.8, 0.55, 0.8, 'struct', -2.6, 1.28, -1.15);
    mesh(bp, new T.CylinderGeometry(0.28, 0.34, 0.3, 10), 'steel', -2.6, 1.7, -1.15);

    // knuckle boom vinçler (4 adet)
    const cr = part('cranes');
    [[5.5, -1.75], [5.5, 1.75], [-9.0, -1.75], [-9.0, 1.75]].forEach(([x, z], i) => {
      mesh(cr, new T.CylinderGeometry(0.24, 0.3, 1.2, 10), 'struct', x, 0.6, z);
      const g = new T.Group(); g.position.set(x, 1.2, z); cr.group.add(g);
      box(cr, 0.7, 0.5, 0.6, 'light', 0, 0.25, 0, g);
      const boom = new T.Group(); boom.position.set(0, 0.45, 0); g.add(boom);
      const b1 = box(cr, 2.6, 0.14, 0.14, 'struct', 1.3, 0, 0, boom); b1.parent.rotation.z = 0.55;
      const jib = box(cr, 1.3, 0.12, 0.12, 'struct', 2.6 + 0.0, 0, 0, boom); jib.rotation.z = -1.9; jib.position.set(2.6 + 0.2, -0.6, 0);
      g.rotation.y = (z > 0 ? 1 : -1) * (x > 0 ? 2.0 : 1.1);
      cranes.push({ g, base: g.rotation.y, ph: i * 1.3 });
    });

    // thruster'lar: 3 baş, 3 kıç; yuvalar 1..6 (temsili numaralama)
    const slots = { 1: [8.6, -1.25], 2: [8.6, 0], 3: [8.6, 1.25], 4: [-9.8, -1.25], 5: [-9.8, 0], 6: [-9.8, 1.25] };
    const th = part('thrusters');
    for (let s = 1; s <= 6; s++) {
      const u = new T.Group(); th.group.add(u);
      const [x, z] = slots[s];
      const mats = { face: faceMat(th, 'steel'), line: lineMat(th) };
      const add = (geo, px, py, pz) => { const m = new T.Mesh(geo, mats.face); m.position.set(px, py, pz); m.add(new T.LineSegments(new T.EdgesGeometry(geo, 28), mats.line)); u.add(m); return m; };
      add(new T.CylinderGeometry(0.16, 0.2, 0.55, 8), 0, -0.28, 0);
      add(new T.CylinderGeometry(0.22, 0.22, 0.85, 10).rotateZ(Math.PI / 2), 0, -0.72, 0);
      add(new T.CylinderGeometry(0.4, 0.4, 0.32, 14, 1, true).rotateZ(Math.PI / 2), -0.52, -0.72, 0);
      const prop = new T.Group(); prop.position.set(-0.55, -0.72, 0); u.add(prop);
      for (let k = 0; k < 4; k++) { const bl = new T.Mesh(new T.BoxGeometry(0.04, 0.34, 0.1), mats.face); bl.position.y = 0.17; const arm = new T.Group(); arm.rotation.x = k * Math.PI / 2; arm.add(bl); prop.add(arm); }
      units.push({ g: u, slot: new T.Vector3(x, ZD, z), prop, mats });
      u.position.set(x, ZD, z);
    }

    // su yüzeyi ve ızgara
    water = new T.Mesh(new T.CircleGeometry(34, 64).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: col.tone.water, transparent: true, opacity: 0.14, depthWrite: false, side: T.DoubleSide }));
    water.position.y = -1.2; water.renderOrder = 10; scene.add(water);
    // su altı hacmi: kamera su altındayken ya da su yüzeyinden bakarken hafif mavi ton
    deep = new T.Mesh(new T.CylinderGeometry(34, 34, 16, 48, 1, true), new T.MeshBasicMaterial({ color: col.tone.water, transparent: true, opacity: 0.16, depthWrite: false, side: T.BackSide }));
    deep.position.y = -9.2; deep.renderOrder = 9; scene.add(deep);
    const floor = new T.Mesh(new T.CircleGeometry(34, 48).rotateX(-Math.PI / 2), deep.material); floor.position.y = -17.2; scene.add(floor);
    const gp = []; for (let i = -30; i <= 30; i += 2) { gp.push([i, 0, -30], [i, 0, 30], [-30, 0, i], [30, 0, i]); }
    grid = new T.LineSegments(new T.BufferGeometry().setFromPoints(gp.map((a) => new T.Vector3(...a))), new T.LineBasicMaterial({ color: col.tone.water, transparent: true, opacity: 0.22, depthWrite: false }));
    grid.position.y = -1.19; grid.renderOrder = 11; scene.add(grid);

    // deniz testi için iz (wake) parçacıkları
    const wn = 90, wp = new Float32Array(wn * 3);
    const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.BufferAttribute(wp, 3));
    wake = new T.Points(wg, new T.PointsMaterial({ color: col.tone.water, size: 0.32, transparent: true, opacity: 0, depthWrite: false }));
    wake.userData.seed = Array.from({ length: wn }, () => [Math.random(), Math.random() * 2 - 1, Math.random() < 0.5 ? -1.25 : 1.25]);
    wake.renderOrder = 12; scene.add(wake);
  }

  // ---------- adım durumları ----------
  // Kamera: odak noktası, uzaklık, yükseklik açısı (derece)
  const CAM = [
    [[0, 2, 0], 34, 26], [[-2.4, 0.8, -3.6], 22, 18], [[0, 5, 0], 18, 14], [[0, -1.4, 0], 30, -7], [[0, -2.3, 0], 27, -12],
    [[0, 2.4, 0], 14, 26], [[0, 1.6, 0], 36, 30], [[7.6, 1.6, 0], 17, 20], [[0, 4.2, 0], 20, 16], [[0, 1.2, 0], 38, 20]
  ];
  const CHAIN = [1, 6, 4, 2, 5, 3];         // L3 plandaki thruster overhaul'unda ünitelerin takıldığı yuvalar
  const WS = { x: 0, y: -1.2, z: -7 };       // atölye / rıhtım noktası (iskele tarafı)

  function targets() {
    const k = step;
    for (const p of Object.values(parts)) { p.to.o = 1; p.to.h = 0; p.to.off.set(0, 0, 0); }
    const H = (name, v = 1) => { parts[name].to.h = v; };
    if (k === 0) { H('piperack'); H('substructure', 0.4); }
    // BOP/LMRP: 2. adımda iskele tarafından iner, 9. adımda döner
    if (k >= 1 && k <= 7) parts.bop.to.off.set(0, 0.2, -6.8);   // iskele tarafında rıhtıma
    if (k >= 2 && k <= 7) parts.bop.to.o = 0;
    if (k === 1 || k === 8) H('bop');
    // load path: 3. adımda sökülür, 9. adımda takılır
    if (k >= 2 && k <= 7) { parts.loadpath.to.o = 0; parts.loadpath.to.off.set(0, 3, 0); }
    if (k === 2) H('derrick', 0.6);
    if (k === 2 || k === 8) H('loadpath');
    if (k === 3) { H('seachest'); H('hull', 0.35); }
    if (k === 5) { H('drillfloor'); H('substructure', 0.6); }
    if (k === 6) H('cranes');
    if (k === 7) H('accom');
  }

  function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function placeThrusters() {
    const j = step === 4 ? Math.min(5, Math.floor(sub * 6)) : step < 4 ? -1 : 6;
    const q = step === 4 ? Math.min(1, sub * 6 - j) : 0;
    units.forEach((u, i) => {
      const slotNo = i + 1, order = CHAIN.indexOf(slotNo);
      let pos = u.slot.clone(), fresh = false, op = 1;
      if (step === 4 && order === j) {
        // önce eski ünite aşağı inip atölyeye gider, sonra bakımlı ünite gelir
        const away = (s) => { const d = new T.Vector3(u.slot.x, ZD - 1.2, u.slot.z); if (s < 0.4) return u.slot.clone().lerp(d, ease(s / 0.4)); return d.lerp(new T.Vector3(u.slot.x * 0.4, WS.y, WS.z), ease((s - 0.4) / 0.6)); };
        if (q < 0.5) { pos = away(q * 2); op = 1 - Math.max(0, q * 2 - 0.75) * 4; }
        else { pos = away(1 - (q - 0.5) * 2); fresh = true; op = Math.min(1, (q - 0.5) * 8); }
      } else if (order < j) fresh = true;
      u.target = pos; u.fresh = fresh && step === 4; u.op = op;
    });
  }

  // ---------- döngü ----------
  const camCur = { p: null, r: 27, e: 26 };
  function frame() {
    raf = 0;
    if (!visible || !ready) return;
    const dt = Math.min(0.05, clock.getDelta()); t += dt;
    const k = 1 - Math.exp(-dt * 5);
    if (!still) theta += dt * 0.11;
    // parçalar
    for (const p of Object.values(parts)) {
      p.o += (p.to.o - p.o) * k; p.h += (p.to.h - p.h) * k; p.off.lerp(p.to.off, k);
      p.group.position.copy(p.off); p.group.visible = p.o > 0.02;
      if (p.name === 'thrusters') continue;
      p.faces.forEach((m) => { m.opacity = p.o; m.color.copy(col.tone[m.userData.tone]).lerp(col.accent, p.h * 0.5); });
      p.lines.forEach((m) => { m.opacity = p.o * (m.userData.soft ? 0.45 : 1); m.color.copy(col.ink).lerp(col.accent, p.h); });
    }
    // thruster'lar
    placeThrusters();
    units.forEach((u) => {
      u.g.position.lerp(u.target, still ? 1 : Math.min(1, k * 2));
      u.mats.face.opacity = u.op; u.mats.line.opacity = u.op;
      u.mats.face.color.copy(col.tone.steel).lerp(col.accent, u.fresh ? 0.6 : 0);
      u.mats.line.color.copy(u.fresh ? col.accent : col.ink);
      if (step === 9 && !still) u.prop.rotation.x += dt * 9;
    });
    // vinçler 7. adımda döner (slew)
    cranes.forEach((c) => { const tg = step === 6 && !still ? c.base + Math.sin(t * 0.8 + c.ph) * 0.7 : c.base; c.g.rotation.y += (tg - c.g.rotation.y) * k; });
    // deniz testi: ızgara akar, iz oluşur
    const sail = step === 9;
    if (sail && !still) { grid.position.x = -((t * 1.6) % 2); }
    wake.material.opacity += ((sail ? 0.8 : 0) - wake.material.opacity) * k;
    if (wake.material.opacity > 0.01) {
      const a = wake.geometry.attributes.position.array;
      wake.userData.seed.forEach((s, i) => { const life = (s[0] + t * 0.35) % 1; a[i * 3] = -10.6 - life * 16; a[i * 3 + 1] = -1.18; a[i * 3 + 2] = s[2] * (1 + life * 2.2) + s[1] * life * 1.6; });
      wake.geometry.attributes.position.needsUpdate = true;
    }
    // kamera
    const [cp, cr, ce] = CAM[step];
    if (!camCur.p) { camCur.p = new T.Vector3(...cp); camCur.r = cr * fit(); camCur.e = ce; }
    camCur.p.lerp(new T.Vector3(...cp), k * 0.8); camCur.r += (cr * fit() - camCur.r) * k * 0.8; camCur.e += (ce - camCur.e) * k * 0.8;
    const e = camCur.e * Math.PI / 180;
    camera.position.set(camCur.p.x + camCur.r * Math.cos(theta) * Math.cos(e), camCur.p.y + camCur.r * Math.sin(e), camCur.p.z + camCur.r * Math.sin(theta) * Math.cos(e));
    camera.lookAt(camCur.p);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  // dar (dikey) ekranda gemi sığsın diye kamera uzaklaşır
  const fit = () => Math.max(1, 1.3 / (camera.aspect || 1));
  function kick() { if (!raf && visible && ready) { clock.getDelta(); raf = requestAnimationFrame(frame); } }

  function resize() {
    if (!renderer) return;
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w < 520 ? 42 : 32; camera.updateProjectionMatrix();
    if (!raf) { renderer.render(scene, camera); }
  }

  function recolor() {
    readTheme();
    [water, grid, deep, wake].forEach((o) => o.material.color.copy(col.tone.water));
    kick();
  }

  // ---------- dış arayüz ----------
  DS.mount = function (el, opts = {}) {
    if (host) return true;
    host = el; still = !!opts.still;
    const go = () => {
      T = window.THREE;
      try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { if (opts.onFail) opts.onFail(); return; }
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.domElement.className = 'ds-gl';
      host.appendChild(renderer.domElement);
      scene = new T.Scene(); camera = new T.PerspectiveCamera(32, 1, 0.1, 400); clock = new T.Clock();
      scene.add(new T.HemisphereLight(0xffffff, 0x8a96a6, 0.85));
      const sun = new T.DirectionalLight(0xffffff, 0.55); sun.position.set(12, 20, 8); scene.add(sun);
      readTheme(); build(); targets();
      ready = true; resize();
      ro = new ResizeObserver(resize); ro.observe(host);
      io = new IntersectionObserver((es) => { visible = es[0].isIntersecting && !document.hidden; kick(); }, { rootMargin: '100px' }); io.observe(host);
      mo = new MutationObserver(recolor); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      document.addEventListener('visibilitychange', () => { visible = !document.hidden && host.getBoundingClientRect().bottom > 0; kick(); });
      if (opts.onReady) opts.onReady();
    };
    if (window.THREE) go();
    else {
      const s = document.createElement('script'); s.src = opts.src || 'js/vendor/three.min.js'; s.onload = go; s.onerror = () => opts.onFail && opts.onFail();
      document.head.appendChild(s);
    }
    return true;
  };
  DS.setStep = function (k, s) {
    step = k; sub = s || 0;
    if (ready) { targets(); kick(); }
  };
  window.DS3D = DS;
})();
