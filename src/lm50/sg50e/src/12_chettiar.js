// ================= Sri Thendayuthapani Temple, 15 Tank Road (sgchettiar, hero; place of worship - buildings only, no figures) =================
// Verified: South Indian (Chettiar) temple founded 1859, old building demolished 1981, rebuilt (S$3.3 million) and consecrated 24 Nov 1983;
// National Monument no. 67 (20 Oct 2014); a five-tier gopuram (entrance tower), 23 m high (sg101 / roots.gov.sg); the prayer hall's
// clerestory is lined with 48 glass panels showing forms of Shiva and Ganesha; raised platforms (thinnai) at the threshold; a separate
// Chettiar wedding hall; renewal every 12 years (2009, 2022 works). Plan: OSM w172748765 (the temple, OSM height 12) with the gopuram
// on its east-south-east projection facing Tank Road (refs: Tank Road runs past that side; the dark gopuram top shows in the satellite
// view there), the north building w172748763 (solar panels on its roof in the satellite view) and the two western blocks w172748870 /
// w172748749 of the complex (all OSM "Sri Thendayuthapani Temple", 11.5-12 m).
// Estimates: tier heights and taper of the gopuram, the sala crown and five finials, the colours (pastel polychrome) - painted
// sculpture is rendered as coloured niche panels only (no figures); hall wall height, the raised clerestory and the panel layout;
// the main sanctum tower (vimana) over the west end and its height; trims. Night: warm floodlight, softly lit clerestory panels.
{
const C0 = [0, 0], [M, NB, WB, WH] = PD('chet', C0);
K50('sgchettiar', '登达乌他帕尼兴都庙', 'Sri Thendayuthapani Temple', D.chet.A, C0, {r:rOf([M.r, NB.r, WB.r, WH.r]), h:23, lt:{m:0, c:'#fff0d6', k:0.8, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), V = mkV();
  const CRM = {c:'#f2e9d8', m:0, lk:0.7}, CRM2 = {c:'#e6d8bf', m:0, lk:0.6}, MAR = {c:'#8e3b2c', m:0, lk:0.45}, ROOF = '#c9c2b6',
    GOLD = {c:'#d9b24a', m:0, glow:'#ffd680', gk:0.4}, DOOR = {c:'#5a3a22', m:0, lk:0.3}, PAN = {c:'#7a6a9a', m:0, glow:'#ffd9a0', gk:0.75},
    WIN = {c:'#3d3a38', m:0, glow:'#ffdca6', gk:0.6}, SOL = {c:'#2c3a4e', m:0, lk:0.4};
  const ang = Math.atan2(11.4, 27.1), f = frame(0, 0, ang);
  // ---- prayer hall (mandapam): plinth, cream walls with a maroon base band and cornice, windows, flat roof with parapet ----
  const HP_ = M.r;
  foundP(B.p(FOUND50), HP_, 0.3); wallP(B.p(MAR), HP_, 0.3, 1.2); wallP(B.p(CRM), HP_, 1.2, 8.2); capP(B.p(ROOF), HP_, 8.2);
  bandAtP(B.p(CRM2), HP_, 7.5, 0.7, 0.3); bandAtP(B.p(MAR), HP_, 4.2, 0.3, 0.12);
  wallP(B.p(CRM), offP(HP_, -0.1), 8.2, 9.2); capP(B.p(CRM2), offP(HP_, -0.1), 9.22);
  for (const [x, z, a] of alongP(offP(HP_, 0.15), 1.5)) latheP(B.p(CRM2), [[0.22, 9.2], [0.18, 9.55], [0.01, 9.8]], x, z, 6);
  winP(B, HP_, 1.8, 7.0, 5.2, 4.0, 1.2, 2.4, WIN, {minL:5, skip:(e) => Math.abs(Math.cos(e.ang - ang)) < 0.3 && (e.a[0] + e.b[0]) > 30});
  // ---- the raised clerestory over the hall centre: 48 glass panels in its sides, flat roof, small parapet ----
  { const CL = rectF(f, -15.5, 9.0, -6.0, 9.5); wallP(B.p(CRM2), CL, 8.2, 12.6); capP(B.p(ROOF), CL, 12.6); wallP(B.p(CRM), offP(CL, -0.1), 12.6, 13.3);
    const E = edgesF(CL); let cnt = 0; for (const e of E){ const n = e.L > 20 ? 16 : 8; for (let k = 0; k < n && cnt < 48; k++, cnt++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(PAN), rectO(u - e.L/n*0.36, u + e.L/n*0.36, 9.0, 12.0), e.F, 0.05); } }
    bandAtP(B.p(MAR), CL, 12.2, 0.4, 0.1); }
  // ---- main sanctum tower (vimana) over the west end: square base, three receding tiers, domed cupola, gilded finial ----
  { const c = f.P(-18.6, 1.8);
    vAdd(V, '#f0e2c4', o => frustP(o, c[0], c[1], 7.2, 7.2, 6.6, 6.6, 8.2, 2.6));
    const TC = ['#e8b9a8', '#bfd3d8', '#efd9a8'];
    for (let i = 0; i < 3; i++){ const s0 = 6.4 - i*1.5, s1 = s0 - 1.2, y = 10.8 + i*1.5;
      vAdd(V, '#f4ead6', o => frustP(o, c[0], c[1], s0 + 0.5, s0 + 0.5, s0 + 0.5, s0 + 0.5, y, 0.25));
      vAdd(V, TC[i], o => frustP(o, c[0], c[1], s0, s0, s1, s1, y + 0.25, 1.25)); }
    const yd = 15.3; vAdd(V, '#f4ead6', o => latheP(o, [[2.0, yd], [2.2, yd + 0.4], [2.1, yd + 1.3], [1.5, yd + 2.1], [0.6, yd + 2.5], [0.05, yd + 2.6]], c[0], c[1], 8, PI/8));
    latheP(B.p(GOLD), [[0.25, yd + 2.55], [0.38, yd + 2.9], [0.2, yd + 3.2], [0.05, yd + 3.8]], c[0], c[1], 8); }
  // ---- gopuram over the entrance, facing Tank Road (+u): base storeys, five receding tiers, sala crown, five finials ----
  { const ua = 13.6, ub = 21.8, va = -4.0, vb = 8.2, cu = (ua + ub)/2, cv = (va + vb)/2, c = f.P(cu, cv);
    const D0 = ub - ua, W0 = vb - va, Y0 = 0.3, YB = 7.6, NT = 5, YC = 19.6;
    // base: a granite-grey moulded plinth and the two masonry storeys in cream with pilasters
    const BP = rectF(f, ua, ub, va, vb); foundP(B.p(FOUND50), BP, 0.3);
    wallP(B.p(CRM2), BP, Y0, 1.4); wallP(B.p(CRM), offP(BP, 0.25), 1.4, YB); capP(B.p(ROOF), BP, YB);
    bandAtP(B.p(MAR), BP, 1.2, 0.35, 0.2); bandAtP(B.p(CRM2), offP(BP, 0.25), 4.3, 0.4, 0.25); bandAtP(B.p(CRM2), BP, YB - 0.6, 0.6, 0.35);
    for (const e of edgesF(offP(BP, 0.25))){ const n = Math.max(2, Math.round(e.L/1.6)); for (let k = 0; k <= n; k++) slabP(B.p(CRM2), rectO(k*e.L/n - 0.18, k*e.L/n + 0.18, 1.4, YB - 0.6), e.F, 0, 0.18); }
    // the great doorway on the Tank Road face and the thinnai platforms either side of it
    { const F = (t, y, w) => f(ub + (w || 0), y, cv - t);
      slabP(B.p(MAR), [[-1.9, Y0], [1.9, Y0], [1.9, 5.6], [-1.9, 5.6]], F, 0.1, 0.3); shapeP(B.p(DOOR), rectO(-1.5, 1.5, Y0, 5.3), F, 0.32);
      for (const s of [-1, 1]) bxF(B.p(CRM2), f, ub, ub + 2.6, Y0, 1.1, cv + s*2.4, cv + s*5.6);
      bxF(B.p(MAR), f, ub, ub + 2.75, 1.1, 1.25, cv - 5.7, cv - 2.3); bxF(B.p(MAR), f, ub, ub + 2.75, 1.1, 1.25, cv + 2.3, cv + 5.7); }
    // tiers: each a receding storey with a projecting cornice, a parapet of miniature roofs and coloured niche panels
    const TCOL = [['#f3d9b0', '#7fb3c8', '#e79a8c'], ['#cfe3c4', '#e8b65a', '#9fb7e0'], ['#f1c9d2', '#6fae9a', '#f0d27a'], ['#bcd7ea', '#e78f6e', '#c8e0a8'], ['#f5e2b8', '#8fa9d6', '#e7a7b8']];
    for (let i = 0; i < NT; i++){ const t0 = i/NT, t1 = (i + 1)/NT, y0 = YB + (YC - YB)*t0, y1 = YB + (YC - YB)*t1;
      const d0 = D0*(1 - 0.5*t0), w0 = W0*(1 - 0.42*t0), d1 = D0*(1 - 0.5*t1), w1 = W0*(1 - 0.42*t1);
      const body = (o) => frustP(o, c[0], c[1], w0 - 0.6, d0 - 0.6, w1 - 0.2, d1 - 0.2, y0 + 0.45, y1 - y0 - 0.45, true);
      // frustP's L runs along x, W along z: build in the gopuram's own frame by rotating the points
      const rot = (fn) => { const t = []; fn(t); for (let k = 0; k < t.length; k += 3){ const dx = t[k] - c[0], dz = t[k+2] - c[1], u = dz, v = dx; const p = f.P(cu + u, cv + v); t[k] = p[0]; t[k+2] = p[1]; } return t; };
      vAdd(V, '#f4ead6', o => { const t = rot(q => frustP(q, c[0], c[1], w0 + 0.5, d0 + 0.5, w0 + 0.7, d0 + 0.7, y0, 0.45)); for (const a of t) o.push(a); });
      vAdd(V, TCOL[i][0], o => { const t = rot(body); for (const a of t) o.push(a); });
      // niche panels and miniature pavilion roofs along the tier's faces
      const P1 = rectF(f, cu - d0/2 + 0.3, cu + d0/2 - 0.3, cv - w0/2 + 0.3, cv + w0/2 - 0.3);
      for (const e of edgesF(P1)){ const n = Math.max(2, Math.round(e.L/1.4)); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n, col = TCOL[i][1 + (k % 2)];
        vAdd(V, col, o => shapeP(o, rectO(u - 0.4, u + 0.4, y0 + 0.75, y1 - 0.35), e.F, 0.08 - (y1 - y0)*0.0));
        if (k % 2 === 0) vAdd(V, TCOL[i][2], o => { const P = [[u - 0.55, y1 - 0.2], [u + 0.55, y1 - 0.2], [u + 0.35, y1 + 0.35], [u, y1 + 0.55], [u - 0.35, y1 + 0.35]]; slabP(o, P, e.F, -0.2, 0.25); }); } } }
    // the sala (wagon-vault) crown along the width, horseshoe gable ends, five gilded kalasam finials
    { const dw = W0*0.58, dd = D0*0.5, S = [];
      for (let i = 0; i <= 8; i++){ const a = i/8*PI, du = -Math.cos(a)*dd/2, y = YC + 0.3 + Math.sin(a)*1.9; S.push([f(cu + du, y, cv - dw/2), f(cu + du, y, cv + dw/2)]); }
      vAdd(V, '#f0e6d2', o => { bxF(o, f, cu - dd/2 - 0.2, cu + dd/2 + 0.2, YC, YC + 0.35, cv - dw/2 - 0.2, cv + dw/2 + 0.2); sheetP(o, S); });
      for (const s of [-1, 1]){ const F = (t, y, w) => f(cu + t, y, cv + s*(dw/2 + (w || 0))); const P = [[-dd/2, YC + 0.3]]; for (let i = 0; i <= 8; i++){ const a = i/8*PI; P.push([-Math.cos(a)*dd/2*1.15, YC + 0.3 + Math.sin(a)*2.3]); } P.push([dd/2, YC + 0.3]);
        vAdd(V, '#e8a85c', o => slabP(o, P, F, -0.1, 0.25)); }
      for (let k = 0; k < 5; k++){ const p = f.P(cu, cv - dw/2 + (k + 0.5)*dw/5); latheP(B.p(GOLD), [[0.28, YC + 2.15], [0.36, YC + 2.4], [0.22, YC + 2.6], [0.3, YC + 2.85], [0.12, YC + 3.1], [0.03, 23.0]], p[0], p[1], 8); } }
  }
  // ---- north building (offices / hall, solar panels on the roof) and the two western blocks of the complex ----
  for (const [Q, h] of [[NB.r, 11.4], [WB.r, 10.8], [WH.r, 11.4]]){ foundP(B.p(FOUND50), Q, 0.3); wallP(B.p(MAR), Q, 0.3, 1.0); wallP(B.p(CRM), Q, 1.0, h); capP(B.p(ROOF), Q, h);
    bandAtP(B.p(CRM2), Q, h - 0.7, 0.7, 0.2); winP(B, Q, 1.6, h - 0.8, 3.6, 3.4, 1.3, 1.8, WIN, {minL:4}); wallP(B.p(CRM), offP(Q, -0.1), h, h + 0.8); }
  { const E = edgesF(NB.r).sort((a, b) => b.L - a.L)[0], c = pcen(NB.r), fn = frame(c[0], c[1], E.ang), X = uvBox([NB.r], c[0], c[1], E.ang);
    const IN = offP(NB.r, 1.6); for (let u = X.u0 + 1; u < X.u1 - 2; u += 3.2) for (let v = X.v0 + 1; v < X.v1 - 1.5; v += 2.4){ const q = [fn.P(u, v), fn.P(u + 2.9, v), fn.P(u + 2.9, v + 2.1), fn.P(u, v + 2.1)];
      if (q.every(p => inPolyS(IN, p[0], p[1]))) bxF(B.p(SOL), fn, u, u + 2.9, 11.6, 11.8, v, v + 2.1); } }
  vFlush(g, V, {lk:0.6}); B.flush(g); return g; }});
}
