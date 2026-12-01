// ================= Central Sikh Temple, 2 Towner Road (sgcentralsikh, hero) =================
// Verified (NLB Infopedia SIP_1721; roots.gov.sg "Central Sikh Gurdwara"): foundation stone 1 April 1983, built 1984-86, opened
// 16 November 1986; a modern reinforced-concrete building with classical features: two storeys (dining hall and kitchen below, the
// columnless prayer hall for 400-500 above) joined to a seven-storey annex (offices, dormitory, library, classrooms); exterior mainly
// Sardinian pink granite; a hemispherical main dome about 13 m wide clad in plain white mosaic outside, plus several secondary domes of
// various sizes on the roof; multifoil parapet walls, canopies, window frames and ornamented bay windows.
// Plan (OSM w700265587 and its parts): main block w439336839 (2 levels, 46 x 24.5 m), annex w700265593 (7 levels) at the north-west end,
// the dome's drum w700265592 (level 3), the dome w700265591 (r 6.2 m, roof:shape dome) and the finial w700265590, centred on the
// south-east half. Front: the south-east end faces the Serangoon Road / Towner Road junction (refs).
// Estimates: storey heights (main block 8.4 m + parapet, annex 3.4 m storeys), drum and dome heights (dome top ~18 m, finial ~20.5 m),
// number and placement of the corner kiosks and bay windows, granite and mosaic tones. Buildings only, no figures. Night: warm floodlight.
{
const C0 = pcen(D.sikh.B[0].r), [M] = PD('sikh', C0), MB = PO(M.p, 'w439336839').r, AN = PO(M.p, 'w700265593').r, DR = PO(M.p, 'w700265592').r;
K50('sgcentralsikh', '中央锡克庙', 'Central Sikh Temple', D.sikh.A, C0, {r:rOf([M.r]) + 2, h:24, lt:{m:0, c:'#fff1dc', k:0.75, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const GRAN = {c:'#d8b2a6', m:0, lk:0.6}, GRAN2 = {c:'#c99f93', m:0, lk:0.55}, TRIM = {c:'#f1e8e0', m:0, lk:0.65}, MOS = {c:'#f4f3ef', m:0, lk:0.8},
    GOLD = {c:'#d6b04c', m:0, glow:'#ffd27a', gk:0.35}, WIN = {c:'#3b3f48', m:0, glow:'#ffdca6', gk:0.85}, GLA = GLs('#3d4a55', 3.4, 2.0), ROOF = '#b7b1aa', STEP = '#d9d3ca';
  // main block frame: u along the long axis (NW -> SE), v across (NE side negative)
  const ax = Math.atan2(8.0 - -20.9, 29.3 - -6.5), c = pcen(MB), f = frame(c[0], c[1], ax), loc = MB.map(p => f.L(p[0], p[1]));
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const YT = 8.4, YP = 9.6;
  // ---- base: foundations, plinth, the two storeys in pink granite with a cornice band between them ----
  foundP(B.p(FOUND50), MB, 0.3); wallP(B.p(GRAN2), MB, 0.3, 1.1); wallP(B.p(GRAN), MB, 1.1, YT); capP(B.p(ROOF), MB, YT);
  bandAtP(B.p(TRIM), MB, 3.9, 0.45, 0.18); bandAtP(B.p(TRIM), MB, YT - 0.5, 0.5, 0.25);
  // ---- multifoil parapet: a low wall with lobed (cusped) crestings along every edge ----
  wallP(B.p(GRAN), MB, YT, YT + 0.6); capP(B.p(TRIM), MB, YT + 0.62);
  for (const e of edgesF(MB)){ const n = Math.round(e.L/2.2), bw = e.L/n;
    for (let k = 0; k < n; k++){ const um = (k + 0.5)*bw, P = [[um - bw/2 + 0.1, YT + 0.6], [um + bw/2 - 0.1, YT + 0.6]];
      for (let i = 0; i <= 8; i++){ const a = i/8*PI, r = bw*0.42*(1 - 0.18*Math.abs(Math.sin(a*3))); P.push([um + Math.cos(a)*r, YT + 0.6 + Math.sin(a)*r*0.9]); }
      slabP(B.p(TRIM), P.slice(0, 2).concat(P.slice(2).reverse().reverse()), e.F, -0.12, 0.12); } }
  // ---- windows: ground floor rectangular, prayer-hall floor tall cusped-arch windows in granite frames ----
  for (const e of edgesF(MB)){ const long = e.L > 30, n = Math.max(2, Math.round(e.L/4.2)), bw = e.L/n;
    for (let k = 0; k < n; k++){ const um = (k + 0.5)*bw;
      if (long && (k === 2 || k === n - 3)) continue;                      // bay windows sit there
      shapeP(B.p(WIN), rectO(um - 0.8, um + 0.8, 1.6, 3.4), e.F, 0.05);
      shapeP(B.p(WIN), mv(ogArchO(0.85, 3.4, 6), um, 4.6), e.F, 0.05);
      slabP(B.p(TRIM), mv(ogArchO(1.1, 3.75, 6), um, 4.45), e.F, 0.0, 0.03);
      // canopies (chajja): thin sloping hoods over the ground-floor windows
      { const a = e.F(um - 1.05, 3.65, 0), b = e.F(um + 1.05, 3.65, 0), c2 = e.F(um + 1.05, 3.45, 0.75), d2 = e.F(um - 1.05, 3.45, 0.75); quadP(B.p(TRIM), a, b, c2, d2); } } }
  // ---- ornamented bay windows (jharokha) on the two long faces: projecting box on brackets, cusped openings, small dome ----
  for (const e of edgesF(MB)){ if (e.L < 30) continue; const n = Math.max(2, Math.round(e.L/4.2)), bw = e.L/n;
    for (const k of [2, n - 3]){ const um = (k + 0.5)*bw, F = e.F;
      slabP(B.p(GRAN2), rectO(um - 1.6, um + 1.6, 4.3, 7.6), F, 0, 1.2);
      for (const d of [-1.05, 0, 1.05]) shapeP(B.p(WIN), mv(ogArchO(0.4, 2.2, 5), um + d, 4.9), F, 1.22);
      slabP(B.p(TRIM), rectO(um - 1.8, um + 1.8, 7.6, 7.9), F, 0, 1.45);
      for (const d of [-1.2, 1.2]) slabP(B.p(TRIM), [[um + d - 0.25, 4.3], [um + d + 0.25, 4.3], [um + d + 0.1, 3.4], [um + d - 0.1, 3.4]], F, 0, 1.0);
      const p = F(um, 0, 0.6); latheP(B.p(MOS), onionPr(1.15, 7.9, 1.25, 8), p[0], p[2], 10); latheP(B.p(GOLD), [[0.08, 9.3], [0.12, 9.6], [0.01, 10.1]], p[0], p[2], 6); } }
  // ---- south-east front (to the Serangoon Road / Towner Road junction): entrance canopy on columns with a cusped fascia, steps ----
  { const F = (t, y, w) => f(u1 + (w || 0), y, t), vm = (v0 + v1)/2;
    for (let i = 0; i < 3; i++) bxF(B.p(STEP), f, u1, u1 + 4.2 - i*0.9, 0.3, 0.55 + i*0.25, vm - 6 + i*0.4, vm + 6 - i*0.4);
    bxF(B.p(TRIM), f, u1, u1 + 4.6, 3.9, 4.4, vm - 6.5, vm + 6.5); capP(B.p(TRIM), polyF(f, rectO(u1, u1 + 4.6, vm - 6.5, vm + 6.5)), 4.41);
    for (const t of [-6.0, -2.0, 2.0, 6.0]){ const p = f(u1 + 4.1, 0, vm + t); segP(B.p(TRIM), [p[0], 0.3, p[2]], [p[0], 3.9, p[2]], 0.22, 8); }
    { const G = (t, y, w) => f(u1 + 4.6 + (w || 0), y, t); for (let t = -6; t < 6; t += 2){ const P = [[vm + t + 0.1, 3.9], [vm + t + 1.9, 3.9]]; for (let i = 8; i >= 0; i--){ const a = i/8*PI; P.push([vm + t + 1 + Math.cos(a)*0.9, 3.9 - Math.sin(a)*0.55]); } slabP(B.p(TRIM), P, G, -0.05, 0.05); } }
    shapeP(B.p('#5a4030'), mv(ogArchO(1.4, 3.4, 6), vm, 0.3), F, 0.06);
    // a raised central gable panel over the entrance, carrying a small dome pair
    slabP(B.p(GRAN), [[vm - 4.5, YT], [vm + 4.5, YT], [vm + 4.5, YT + 1.6], [vm + 2, YT + 2.6], [vm - 2, YT + 2.6], [vm - 4.5, YT + 1.6]], F, -0.3, 0.15); }
  // ---- secondary domes: kiosks (chhatri) on the four roof corners, two over the front ----
  for (const [uu, vv] of [[u0 + 3.0, v0 + 2.6], [u0 + 3.0, v1 - 2.6], [u1 - 2.6, v0 + 2.6], [u1 - 2.6, v1 - 2.6]]){ const p = f(uu, 0, vv); chhatriP(B, p[0], YT + 0.6, p[2], 3.0, TRIM, MOS, GOLD); }
  for (const t of [-3.2, 3.2]){ const p = f(u1 - 1.2, 0, (v0 + v1)/2 + t); chhatriP(B, p[0], YT + 2.6, p[2], 1.8, TRIM, MOS, GOLD); }
  // ---- the main dome: octagonal drum (OSM w700265592) with cusped windows, lotus-petal ring, white mosaic hemisphere, gilded finial ----
  const dc = pcen(DR), R0 = 6.4, YD0 = YT + 0.6, YD1 = 12.0;
  { const O = ringPts(dc[0], dc[1], 7.9, 8, ax + PI/8);
    wallP(B.p(GRAN), O, YD0, YD1); capP(B.p(ROOF), O, YD1); bandAtP(B.p(TRIM), O, YD1 - 0.45, 0.45, 0.2);
    for (const e of edgesF(O)){ shapeP(B.p(WIN), mv(ogArchO(0.75, 2.2, 5), e.L/2, YD0 + 0.5), e.F, 0.05); slabP(B.p(TRIM), mv(ogArchO(0.95, 2.45, 5), e.L/2, YD0 + 0.4), e.F, 0, 0.03); }
    for (const p of O){ latheP(B.p(GRAN2), [[0.45, YD0], [0.45, YD1 + 0.3]], p[0], p[1], 6); latheP(B.p(MOS), onionPr(0.55, YD1 + 0.3, 1.5, 6), p[0], p[1], 8); } }
  latheP(B.p(TRIM), [[R0 + 0.35, YD1], [R0 + 0.35, YD1 + 0.35], [R0 + 0.1, YD1 + 0.5]], dc[0], dc[1], 32);
  for (let i = 0; i < 24; i++){ const a = i/24*TAU, F = fA(dc[0] + Math.cos(a)*(R0 + 0.05), dc[1] + Math.sin(a)*(R0 + 0.05), a + HP);
    slabP(B.p(MOS), [[-0.75, YD1 + 0.45], [0.75, YD1 + 0.45], [0.45, YD1 + 1.3], [0, YD1 + 1.75], [-0.45, YD1 + 1.3]], F, -0.05, 0.12); }
  const dome = []; for (let i = 0; i <= 12; i++){ const a = i/12*HP; dome.push([R0*Math.cos(a)*(1 + 0.04*Math.sin(a*2)), YD1 + 0.5 + R0*Math.sin(a)]); }
  dome[dome.length - 1][0] = 0.3; latheP(B.p(MOS), dome, dc[0], dc[1], 32);
  const YK = YD1 + 0.5 + R0; latheP(B.p(GOLD), [[0.55, YK - 0.1], [0.8, YK + 0.3], [0.45, YK + 0.6], [0.6, YK + 0.95], [0.25, YK + 1.4], [0.12, YK + 2.0], [0.02, YK + 2.6]], dc[0], dc[1], 10);
  // ---- seven-storey annex at the north-west end: pink granite slab, window strips, a parapet with small cusped crestings ----
  { foundP(B.p(FOUND50), AN, 0.3); wallP(B.p(GRAN), AN, 0.3, 23.7); capP(B.p(ROOF), AN, 23.7);
    winP(B, AN, 0.3, 23.4, 3.4, 2.4, 1.3, 1.8, GLA, {minL:6}); for (let y = 3.4; y < 23.5; y += 3.4) bandAtP(B.p(GRAN2), AN, y - 0.2, 0.35, 0.08);
    wallP(B.p(GRAN), offP(AN, -0.1), 23.7, 24.6); capP(B.p(TRIM), offP(AN, -0.1), 24.62);
    for (const [x, z, a] of alongP(offP(AN, 0.05), 1.6)) latheP(B.p(TRIM), [[0.35, 24.6], [0.3, 24.9], [0.02, 25.3]], x, z, 6); }
  B.flush(g); return g; }});
}
