// ================= Newton, Mount Elizabeth, Napier Road, Tank Road, River Valley and inner Bukit Timah (medium detail) =================

// ---- Newton Suites, 18 Newton Road (sgnewtonsuites): OSM w453498468 (36 levels, height 120, 118 flats, start_date 2007; WOHA). Height from
// OSM only (not verified). Estimates: the expanded-metal sun screens, the projecting planted sky terraces every fourth storey and their
// sides, crown. Night: lit windows.
{
const C0 = pcen(D.ns.B[0].r), [M] = PD('ns', C0);
K50('sgnewtonsuites', 'Newton Suites', 'Newton Suites', D.ns.A, C0, {r:rOf([M.r]) + 5, h:122, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r, YT = 120, FH = YT/36.5;
  const GL = GLs('#3d4c55', FH, 1.6), MESH = {c:'#b8bcbc', m:0, lk:0.5, op:0.85}, CON = STs('#d8d4cb', 0.5), GRN = GRN50;
  baseP(B, P, 6); wallP(B.p(GL), P, 6, YT); capP(B.p(ROOF50), P, YT); wallP(B.p(CON), offP(P, -0.1), YT, YT + 2.4); capP(B.p(GRN), scP(P, 0.7), YT + 0.2);
  ledgeP(B.p(CON), P, 6 + FH, YT, FH, 0.6, 0.25);
  const E = edgesF(P);
  E.forEach((e, i) => {
    // metal sun screens: panels over half of each face, alternating side per storey band
    for (let fl = 2; fl < 36; fl += 1){ const y = fl*FH; const side = (Math.floor(fl/4) + i) % 2; const u0 = side ? e.L*0.08 : e.L*0.52, u1 = side ? e.L*0.48 : e.L*0.92;
      shapeP(B.p(MESH), rectO(u0, u1, y + 0.3, y + FH - 0.2), e.F, 0.75); }
    // sky terraces: a planted box cantilevered from the face every fourth storey, on alternating halves
    for (let fl = 4; fl < 35; fl += 4){ const y = fl*FH, side = (fl/4 + i) % 2, u0 = side ? e.L*0.55 : e.L*0.1, u1 = side ? e.L*0.9 : e.L*0.45;
      slabP(B.p(CON), rectO(u0, u1, y - 0.6, y + 0.2), e.F, 0, 2.6); slabP(B.p(GRN), rectO(u0 + 0.2, u1 - 0.2, y + 0.2, y + 1.3), e.F, 0.3, 2.4); }
  });
  B.flush(g); return g; }});
}
// ---- Mount Elizabeth Hospital, 3 Mount Elizabeth (sgmtelizabeth): OSM w172520759 (healthcare=hospital, 5 levels, no name; inside the OSM
// hospital area w751064398 "Mount Elizabeth Hospital" - anchor confirmed) with the ward block part w319962500 "Elizabeth Hospital Wards"
// (10 levels from level 5; app 33.6 m) and an unnamed raised part (app 4.2-33.6 m). Split at the link corridor into two keys (the
// southern block is the unlabelled sgmtelizabeth_b) so that no hull covers the houses west of the hospital. Podium 17 m (5 levels),
// window rhythm: estimates.
{
const ZC = 37, A0 = D.me.B[0];
for (const [key, keep, def] of [['sgmtelizabeth', -1, {}], ['sgmtelizabeth_b', 1, {label:false}]]){
  const P0 = clipZ(A0.r, ZC, keep), C0 = pcen(P0), P = shP(P0, C0[0], C0[1]);
  const UP = A0.p.map(q => clipZ(q.r, ZC, keep)).filter(Q => Q.length > 2 && Math.abs(sArea(Q)) > 20).map(Q => shP(Q, C0[0], C0[1]));
  K50(key, '伊丽莎白医院', 'Mount Elizabeth Hospital', D.me.A, C0, Object.assign({r:rOf([P]) + 1, h:36, lt:{m:1, c:'#fff2dc', k:0.4}, build(){
    const g = new THREE.Group(), B = mkB();
    const W = STs('#ebe5da', 0.5), W2 = STs('#b8ad9c', 0.4), GL = GLs('#3e4b54', 3.4, 2.0);
    mall50(B, P, 0, 17.0, {wall:W, wall2:W2, gl:GL, fh:3.4, gk:0.45, par:1.0, fin:false});
    for (const Q of UP){ wallP(B.p(W), Q, 17.0, 33.6); capP(B.p(ROOF50), Q, 33.6); winP(B, Q, 17.4, 33.2, 3.3, 2.4, 1.5, 1.8, GL, {minL:3});
      for (let y = 20.3; y < 33.6; y += 3.3) bandAtP(B.p(W2), Q, y - 0.12, 0.24, 0.06); wallP(B.p(W2), offP(Q, -0.1), 33.6, 34.8); plantP(B, Q, 33.6, 0.25, 2.4); }
    B.flush(g); return g; }}, def));
}
}
// ---- Gleneagles Hospital, 6A Napier Road (sggleneagles): OSM w320466670 "Gleneagles Hospital Building" (7 levels, roof #9b9877; app
// 24.3 m). Window rhythm: estimate.
{
const C0 = pcen(D.gle.B[0].r), [M] = PD('gle', C0);
K50('sggleneagles', '鹰阁医院', 'Gleneagles Hospital', D.gle.A, C0, {r:rOf([M.r]) + 1, h:26, lt:{m:1, c:'#fff2dc', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ece7dc', 0.5), W2 = STs('#b9b09f', 0.4), GL = GLs('#3e4b54', 3.4, 2.0);
  mall50(B, M.r, 0, 24.3, {wall:W, wall2:W2, gl:GL, fh:3.4, gk:0.45, par:1.0, roof:'#9b9877', fin:false});
  B.flush(g); return g; }});
}
// ---- Church of the Sacred Heart, 111 Tank Road (sgsacredheart): completed and blessed 11 Sept 1910, French Baroque, designed by Fr Louis
// Lambert; damaged by shellfire 1942, renovated 1969-2007 (parish website; OSM start_date 1910, height 25). Plan: OSM w172748913 (47 x 15.5
// m). The satellite view shows a red-tiled gable roof along the long axis, a rounded west end and the front at the Tank Road (east) end.
// Estimates: wall / ridge heights, the curved front gable, pilasters, the bell cupola on the front, window rhythm. Night: warm floodlight.
{
const C0 = pcen(D.sh.B[0].r), [M] = PD('sh', C0);
K50('sgsacredheart', '圣心堂', 'Church of the Sacred Heart', D.sh.A, C0, {r:rOf([M.r]) + 1, h:25, lt:{m:0, c:'#fff0d8', k:0.7, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const ST = STs('#f1ead8', 0.65), ST2 = STs('#d9cdb2', 0.55), TIL = {c:'#b0573a', m:0, lk:0.4}, WIN = {c:'#4a4458', m:0, glow:'#ffd9a0', gk:0.7}, DOOR = '#5a3e2a';
  const E = edgesF(M.r).sort((a, b) => b.L - a.L), ang = E[0].ang, X = uvBox([M.r], 0, 0, ang), f = X.f, front = f.L(20, 0)[0] > 0 ? 1 : -1;
  // the front is the end towards Tank Road (east): uf; the rounded apse closes the other end
  const ua = front > 0 ? X.u0 : X.u1, uf = front > 0 ? X.u1 : X.u0, va = X.v0, vb = X.v1, w = vb - va, vm = (va + vb)/2, YW = 11, YR = 16.5;
  const ucA = ua + front*w/2, NAVE = rectF(f, Math.min(ucA, uf), Math.max(ucA, uf), va, vb);
  foundP(B.p(FOUND50), NAVE, 0.3); wallP(B.p(ST2), NAVE, 0.3, 1.2); wallP(B.p(ST), NAVE, 1.2, YW); bandAtP(B.p(ST2), NAVE, YW - 0.7, 0.7, 0.2);
  // apse: the rounded end under a half-cone roof
  { const ac = f.P(ucA, vm), apse = []; for (let i = 0; i <= 10; i++){ const t = i/10*PI; apse.push(f.P(ucA - front*Math.sin(t)*w/2, vm - Math.cos(t)*w/2)); }
    foundP(B.p(FOUND50), apse.concat([ac]), 0.3); wallP(B.p(ST), apse, 0.3, YW, true); for (let i = 0; i < 10; i++){ const p = apse[i], q = apse[i + 1]; triP(B.p(TIL), [p[0], YW, p[1]], [q[0], YW, q[1]], [ac[0], YR, ac[1]]); } }
  // gable roof along the nave
  { const u0 = Math.min(ucA, uf), u1 = Math.max(ucA, uf);
    quadP(B.p(TIL), f(u0, YW, va - 0.5), f(u1, YW, va - 0.5), f(u1, YR, vm), f(u0, YR, vm)); quadP(B.p(TIL), f(u1, YW, vb + 0.5), f(u0, YW, vb + 0.5), f(u0, YR, vm), f(u1, YR, vm)); }
  // side windows: round-arched, pilasters between
  for (const e of edgesF(NAVE)) if (e.L > 20){ const n = Math.round(e.L/4.2); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n;
    shapeP(B.p(WIN), mv(rArchO(0.8, 4.2, 8), u, 4.6), e.F, 0.05); slabP(B.p(ST2), rectO(k*e.L/n - 0.35, k*e.L/n + 0.35, 1.2, YW - 0.7), e.F, 0, 0.25); } }
  // Baroque front: raised facade with a curved (scrolled) gable, pilasters, round-arched door and window, a bell cupola on top
  { const F = (t, y, ww) => f(uf + front*(ww || 0), y, vm - front*t), hw = w/2 + 0.6;
    const G = [[-hw, 0.3], [hw, 0.3], [hw, YW + 1.2]]; for (let i = 0; i <= 12; i++){ const t = i/12, x = hw*(1 - t)*0.85 + 0.15*hw*(1 - t), y = YW + 1.2 + (YR + 2.5 - YW - 1.2)*Math.sin(t*HP)*(1 - 0.12*Math.sin(t*PI*2)); G.push([Math.max(1.6, x), y]); }
    G.push([1.6, YR + 2.6]); G.push([-1.6, YR + 2.6]); for (let i = 12; i >= 0; i--){ const t = i/12, x = hw*(1 - t)*0.85 + 0.15*hw*(1 - t), y = YW + 1.2 + (YR + 2.5 - YW - 1.2)*Math.sin(t*HP)*(1 - 0.12*Math.sin(t*PI*2)); G.push([-Math.max(1.6, x), y]); }
    G.push([-hw, YW + 1.2]); slabP(B.p(ST), G, F, -0.2, 0.6);
    for (const t of [-hw + 0.5, -2.8, 2.8, hw - 0.5]) slabP(B.p(ST2), rectO(t - 0.4, t + 0.4, 0.3, YW + 1.0), F, 0.6, 0.95);
    slabP(B.p(ST2), rectO(-hw, hw, YW + 0.6, YW + 1.3), F, 0.6, 1.1);
    shapeP(B.p(DOOR), rArchO(1.4, 4.6, 8), F, 0.65); shapeP(B.p(WIN), mv(rArchO(1.0, 3.0, 8), 0, 6.8), F, 0.65); shapeP(B.p(WIN), mv(rArchO(0.7, 1.6, 8), 0, YR - 2.0), F, 0.65);
    const c = f.P(uf - front*1.0, vm); boxP(B.p(ST), 3.0, 2.6, 3.0, c[0], YR + 2.6, c[1], -ang);
    latheP(B.p(TIL), [[1.75, YR + 5.2], [1.6, YR + 6.0], [1.0, YR + 6.9], [0.3, YR + 7.4], [0.05, YR + 7.6]], c[0], c[1], 8, PI/8);
    segP(B.p(ST2), [c[0], YR + 7.5, c[1]], [c[0], 25.0, c[1]], 0.08, 4); boxP(B.p(ST2), 0.9, 0.1, 0.1, c[0], 24.2, c[1], -ang); }
  B.flush(g); return g; }});
}
// ---- Kim Seng Bridge (sgkimsengbr): Wikipedia: the current bridge was built in 1951 by Ewart and Company on the site of the 1862 / 1890
// bridges, prestressed concrete and steel, 26 m long and 20 m wide. Line anchor confirmed: OSM man_made=bridge w1157216274 "Kim Seng Bridge"
// where Kim Seng Road crosses the head of the Singapore River (the app draws the road deck). Estimates: parapet and lamp design, fascia
// depth, abutments; no piers modelled (span arrangement not verified).
{
const C0 = [0, 0], L = D.ksb.L.find(l => l[1] === 'Kim Seng Road')[2];
K50('sgkimsengbr', '金生桥', 'Kim Seng Bridge', D.ksb.A, C0, {r:30, h:3, lt:{m:0, c:'#fff0d0', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB();
  const CON = STs('#cfcac0', 0.5), CON2 = STs('#a9a49a', 0.4), RAIL = STs('#5f6b70', 0.4), LAMP = {c:'#fff3cf', m:0, glow:'#fff0c0', gk:1.4};
  const a = L[0], b = L[1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), m = [(a[0] + b[0])/2, (a[1] + b[1])/2], f = frame(m[0], m[1], ang);
  const HL = 13, HW = 10;
  // deck edge beams (fascia) and soffit under the app's road deck
  for (const s of [-1, 1]){ bxF(B.p(CON2), f, -HL, HL, -1.6, 0.0, s*HW - 0.4, s*HW + 0.4); }
  bxF(B.p(CON2), f, -HL, HL, -1.7, -1.5, -HW, HW);
  // abutments at both ends, down to the river bed
  for (const s of [-1, 1]) bxF(B.p(CON), f, s*HL - (s > 0 ? 0 : 2.2), s*HL + (s > 0 ? 2.2 : 0), -5, 0.0, -HW - 0.6, HW + 0.6);
  // parapets: concrete kerb, steel railing with posts, end piers with lamps
  for (const s of [-1, 1]){ bxF(B.p(CON), f, -HL - 2, HL + 2, 0.0, 0.45, s*HW - 0.35, s*HW + 0.35);
    bxF(B.p(RAIL), f, -HL, HL, 1.05, 1.15, s*HW - 0.08, s*HW + 0.08);
    for (let u = -HL; u <= HL + 0.01; u += 1.3){ const p = f(u, 0, s*HW); segP(B.p(RAIL), [p[0], 0.45, p[2]], [p[0], 1.1, p[2]], 0.04, 4); }
    for (const u of [-HL - 1.2, HL + 1.2]){ bxF(B.p(CON), f, u - 0.5, u + 0.5, 0, 1.4, s*HW - 0.5, s*HW + 0.5); const p = f(u, 0, s*HW); lampP(B.p(RAIL), B.p(LAMP), p[0], 1.4, p[2], 4.2, 0.08); } }
  B.flush(g); return g; }});
}
// ---- Hong San See, 31 Mohamed Sultan Road (sghongsansee): Wikipedia: built 1908-13, renovated 1934, 1962 and 2006-10; on a small hill,
// the entrance facing south; the main hall raised on a podium opens onto an internal open-air courtyard, flanked by covered corridors to
// the side halls; a two-tiered xie shan roof with swallow-tail ridge ends, dragons and a pearl on the ridge (rendered as a plain ridge
// ornament), chien nien mosaic on ridges; granite and timber columns; built without nails. Plan: OSM w172748988 (building=temple,
// start_date 1913). Roofs red-orange in the satellite view. Estimates: hall sizes and heights, courtyard size, roof pitches.
{
const C0 = pcen(D.hss.B[0].r), [M] = PD('hss', C0);
K50('sghongsansee', '凤山寺', 'Hong San See Temple', D.hss.A, C0, {r:rOf([M.r]) + 2, h:14, lt:{m:0, c:'#ffe7c4', k:0.7, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const GRA = STs('#c9c2b6', 0.5), WAL = STs('#e8dcc6', 0.55), RED = {c:'#a5392a', m:0, lk:0.4}, TIL = {c:'#c4643a', m:0, lk:0.4}, RIDGE = {c:'#d9b25a', m:0, lk:0.5}, DOOR = '#3d2a20';
  // frame: u along the south (front) edge, v from the front inwards
  const P = M.r, fr = [P[5], P[4]], ang = Math.atan2(fr[1][1] - fr[0][1], fr[1][0] - fr[0][0]), X = uvBox([P], 0, 0, ang), f = X.f;
  const vF = X.v1, vB = X.v0, u0 = X.u0 + 1, u1 = X.u1 - 1, um = (X.u0 + X.u1)/2, dir = -1; // v decreases from the front (v1) to the back (v0)
  foundP(B.p(FOUND50), P, 0.3); capP(B.p(GRA), P, 0.6);
  const hall = (va, vb, ua, ub, yw, rh, sag, two) => { const R = rectF(f, ua, ub, Math.min(va, vb), Math.max(va, vb)), c = pcen(R), a = (ub - ua)/2, b = Math.abs(vb - va)/2;
    wallP(B.p(WAL), R, 0.6, yw); wallP(B.p(RED), offP(R, -0.05), 0.6, 1.4);
    for (const [x, z] of alongP(offP(R, -0.5), 3.0)) segP(B.p(RED), [x, 0.6, z], [x, yw, z], 0.22, 6);
    const yt = roofP(B.p(TIL), c[0], c[1], a + 1.0, b + 1.0, a*0.75, 0, yw, rh, {ry:-ang, lift:0.6, sag, n:5, nt:4, ridge:B.p(RIDGE), rr:0.3});
    if (two) roofP(B.p(TIL), c[0], c[1], a + 1.8, b + 1.8, a + 0.6, b + 0.6, yw - 1.4, 0.6, {ry:-ang, lift:0.4, n:4, nt:2});
    return yt; };
  // entrance hall at the front, the raised main hall at the back, corridors either side of the courtyard
  const d = vF - vB;
  hall(vF, vF - d*0.24, u0 + 3, u1 - 3, 5.2, 2.6, 0.5, false);
  hall(vB + d*0.36, vB + 0.5, u0 + 2, u1 - 2, 6.8, 3.6, 0.7, true);
  for (const s of [0, 1]){ const ua = s ? u1 - 4.5 : u0, ub = s ? u1 : u0 + 4.5; hall(vF - d*0.24, vB + d*0.36, ua, ub, 4.0, 1.6, 0.2, false); }
  capP(B.p(GRA), rectF(f, u0 + 4.5, u1 - 4.5, vB + d*0.36, vF - d*0.24), 0.62);
  { const F = (t, y, w) => f(um + t, y, vF + (w || 0)); shapeP(B.p(DOOR), rectO(-1.4, 1.4, 0.6, 3.8), F, 0.08); }
  B.flush(g); return g; }});
}
// ---- Great World (Great World City), 1 Kim Seng Promenade (sggreatworld): the mall OSM w161136289 "Great World City" (4 levels, stone
// #6d6763) with the office / residential tower parts (concrete #c4ada4: w539770397 / w539770401 18 levels from level 4, tops to 24 levels,
// w539770393 9 levels) and Great World Serviced Apartments OSM w172024057 (inside the mall's OSM outline; its parts w539770404-408, the
// tower to app 116.1 m). App heights; facade rhythm: estimates.
{
const C0 = pcen(D.gw.B[0].r), [M, SA] = PD('gw', C0);
K50('sggreatworld', '世界城', 'Great World', D.gw.A, C0, {r:rOf([M.r, SA.r]) + 1, h:119, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const MALL = STs('#8a837d', 0.4), MALL2 = STs('#5f5953', 0.3), CON = STs('#c4ada4', 0.5), CON2 = STs('#9e8a82', 0.4), GL = GLs('#3d4a52', 3.3, 1.8), GLP = GLs('#4a5a64', 4.4, 2.6);
  mall50(B, M.r, 0, 16.0, {wall:MALL, wall2:MALL2, gl:GLP, fh:4.4, gk:0.45, par:1.0}); capP(B.p(GRN50), scP(M.r, 0.5), 16.1);
  for (const q of M.p.concat(SA.p)){ if (q.t < 17) continue; const y0 = Math.max(16.0, q.b);
    if (q.b > 17) capDn(B.p(CON), q.r, q.b);
    wallP(B.p(CON), q.r, y0, q.t); capP(B.p(ROOF50), q.r, q.t);
    if (q.t - y0 > 6){ winP(B, q.r, y0 + 0.4, q.t - 0.4, 3.3, 2.6, 1.7, 2.0, GL, {minL:3}); for (let y = y0 + 3.3; y < q.t - 0.5; y += 3.3) bandAtP(B.p(CON2), q.r, y - 0.12, 0.24, 0.07); } }
  B.flush(g); return g; }});
}
// ---- Command House (former Flagstaff House), 15 Kheam Hock Road (sgcommandhouse): Wikipedia: a two-storey colonial residence in the Arts
// and Crafts style, built c. 1937-38 (probably designed by Frank Brewer), on about 11.5 acres. Plan: OSM w452283720. The satellite view
// shows red-tiled hipped roofs over the wings and a semicircular drive on the south. Estimates: storey heights, roof pitch, wall colour
// (white), window rhythm. Night: warm floodlight.
{
const C0 = pcen(D.cmd.B[0].r), [M] = PD('cmd', C0);
K50('sgcommandhouse', '康曼楼', 'Command House', D.cmd.A, C0, {r:rOf([M.r]) + 1, h:15, lt:{m:0, c:'#fff0d8', k:0.6, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f2eee4', 0.65), W2 = STs('#cfc6b2', 0.5), TIL = {c:'#b4553a', m:0, lk:0.4}, WIN = {c:'#3b3a38', m:0, glow:'#ffdca6', gk:0.6};
  const P = M.r, YW = 8.6;
  foundP(B.p(FOUND50), P, 0.3); wallP(B.p(W2), P, 0.3, 1.0); wallP(B.p(W), P, 1.0, YW); bandAtP(B.p(W2), P, 4.4, 0.3, 0.12);
  winP(B, P, 1.4, YW - 0.4, 3.9, 2.8, 1.3, 2.2, WIN, {minL:3});
  // hipped roof: eaves overhang, sloping to an inset ridge platform (insets of the plan: offP with d > 0)
  const E0 = offP(P, -0.9), E1 = offP(P, 2.6); loftP(B.p(TIL), [E0.map(p => [p[0], YW - 0.2, p[1]]), E1.map(p => [p[0], YW + 3.6, p[1]])]); capP(B.p(TIL), E1, YW + 3.6);
  capDn(B.p(W2), E0, YW - 0.2);
  for (const p of [P[3], P[9], P[14]]) boxP(B.p(W2), 1.2, 3.0, 1.2, p[0]*0.85, YW + 2.0, p[1]*0.85);
  B.flush(g); return g; }});
}
// ---- Masjid Ba'alwie, 2 Lewis Road (sgbaalwie): a one-storey mosque built in 1952, for up to 400 worshippers (learnislam.sg / MUIS).
// Plan: OSM w372072200 (app 15.5 m). The satellite view shows a square central hall under a pyramidal grey-green roof inside a lower
// surrounding roof. Estimates: heights, the two-tier roof, the finial, colours. Night: warm floodlight.
{
const C0 = pcen(D.baw.B[0].r), [M] = PD('baw', C0);
K50('sgbaalwie', '巴阿尔维回教堂', "Masjid Ba'alwie", D.baw.A, C0, {r:rOf([M.r]) + 1, h:15, lt:{m:0, c:'#f4fff0', k:0.6, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f1efe8', 0.65), W2 = STs('#c9c8bd', 0.5), RF = {c:'#7f8e86', m:0, lk:0.4}, RF2 = {c:'#6c7d74', m:0, lk:0.35}, WIN = {c:'#3c4a44', m:0, glow:'#e6ffd8', gk:0.6}, GOLD = {c:'#d6b04c', m:0, glow:'#ffd27a', gk:0.3};
  const P = M.r; foundP(B.p(FOUND50), P, 0.3); wallP(B.p(W), P, 0.3, 4.6); capP(B.p(RF), P, 4.6); bandAtP(B.p(W2), P, 4.0, 0.6, 0.2);
  winP(B, P, 1.0, 4.0, 3.2, 2.6, 1.2, 2.0, WIN, {minL:3});
  // central prayer hall: a square drum and a two-tier pyramidal roof
  const E = edgesF(P).sort((a, b) => b.L - a.L), ang = E[0].ang, c = pcen(P), H = rectA(c[0], c[1], 9.5, 9.5, ang);
  wallP(B.p(W), H, 4.6, 8.4); winP(B, H, 5.0, 8.2, 3.2, 2.4, 1.0, 2.0, WIN, {minL:3});
  loftP(B.p(RF2), [offP(H, -1.2).map(p => [p[0], 8.2, p[1]]), offP(H, 4.2).map(p => [p[0], 10.6, p[1]])]); const H2 = offP(H, 4.2);
  wallP(B.p(W2), H2, 10.6, 11.6); loftP(B.p(RF2), [offP(H2, -0.6).map(p => [p[0], 11.5, p[1]]), H2.map(p => [c[0] + (p[0] - c[0])*0.05, 14.6, c[1] + (p[1] - c[1])*0.05])]);
  latheP(B.p(GOLD), [[0.25, 14.5], [0.35, 14.9], [0.15, 15.2], [0.02, 15.6]], c[0], c[1], 8);
  B.flush(g); return g; }});
}
