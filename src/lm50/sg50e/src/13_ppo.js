// ================= Pan Pacific Orchard, 10 Claymore Road (sgpanpacorchard, hero; WOHA, opened June 2023) =================
// Verified: 140.4 m (CTBUH, via New Atlas; Wikipedia 140 m), 343-347 rooms, rectangular plan; four open-air terraces stacked up the
// building - Forest (ground: water plaza and trees), Beach (lagoon, sand, palms), Garden (bar and lounge, reflection pools, planter
// beds) and Cloud (events plaza with the ballroom; on the 18th floor per Pan Pacific); terrace columns covered in creeping vines; a large
// solar array on the roof; rainwater collected for irrigation. OSM w154099754 with relations r16777318-24 (CTBUH 2024 Best Tall Building).
// Massing from the OSM parts the app carries: a full podium (floors 1-5, planted roof), L-shaped room blocks on floors 6-10 and
// 19-23 (west + north sides) and 12-17 (west + south sides), full planted slabs at floors 11 and 18, a round pavilion and an oval one
// in the open quarters - so the terraces open alternately to the south-east and the north-east.
// Estimates: the vertical positions (the OSM / app layout of 23 levels to 76.5 m scaled to 140.4 m), the ribbon facade (wavy
// horizontal bands in cream, sand and terracotta over dark glass: WOHA's "ribbon" lines, colours estimated), columns, trees,
// pools and the solar-panel layout. Night: lit rooms, warm-lit terrace soffits.
{
const C0 = [0, 0], [M] = PD('ppo', C0), K = 140.4/76.5;
K50('sgpanpacorchard', '乌节泛太平洋酒店', 'Pan Pacific Orchard', D.ppo.A, C0, {r:rOf([M.r]) + 1, h:141, lt:{m:1, c:'#fff2dc', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const GL = GLs('#2c3b42', 3.4, 2.0), RB1 = {c:'#efe4cf', m:0, lk:0.6}, RB2 = {c:'#cfa77c', m:0, lk:0.5}, RB3 = {c:'#a8603f', m:0, lk:0.45},
    CON = {c:'#d9d3c6', m:0, lk:0.55}, SOF = {c:'#e8dcc4', m:0, glow:'#ffd9a0', gk:0.55}, VN = {c:'#4c7a38', m:0, lk:0.12}, SAND = {c:'#e3d3a8', m:0, lk:0.5},
    SOL = {c:'#283548', m:0, lk:0.35}, TRK = '#5b4a3a';
  const L1 = [[-34.2, 19.8], [-21.2, 25.6], [-0.9, -18.7], [27.8, -6.4], [34.3, -19.4], [-7.9, -37.7]];
  const L2 = [[12.8, 25.6], [-15.2, 12.6], [5.1, -32.4], [-7.9, -37.7], [-34.2, 19.8], [6.8, 38.1]];
  const RECT = [[34.3, -19.4], [-7.9, -37.7], [-34.2, 19.8], [6.8, 38.1]];
  const OPEN1 = [[-21.2, 25.6], [6.8, 38.1], [34.3, -19.4], [27.8, -6.4], [-0.9, -18.7]];   // open quarter beside L1 / L3 (south-east)
  const OPEN2 = [[12.8, 25.6], [-15.2, 12.6], [5.1, -32.4], [34.3, -19.4], [6.8, 38.1]];   // open quarter beside L2 (north-east)
  const ROUND = M.p.find(q => Math.abs(q.b - 16.5) < 0.1 && q.r.length === 8 && Math.abs(pcen(q.r)[1] - 29) < 4).r;
  const OVAL = M.p.find(q => Math.abs(q.b - 36.3) < 0.1 && q.r.length === 8).r;
  const Y = y => y*K, YP = Y(17.1), S1 = Y(33.0), S1t = Y(36.9), S2 = Y(56.1), S2t = Y(60.0), YT = 140.4;
  // ---- ribbon facade: wavy horizontal bands round a block plan, three tones in turn, over dark glass ----
  const ribbons = (P, y0, y1) => { const E = edgesF(P); let row = 0;
    for (let y = y0 + 1.2; y < y1 - 0.8; y += 2.3, row++){ const col = [RB1, RB2, RB1, RB3][row % 4], ph = row*0.9;
      for (const e of E){ const n = Math.max(2, Math.round(e.L/2.2)); for (let k = 0; k < n; k++){ const ua = k*e.L/n, ub = (k + 1)*e.L/n,
        ya = y + 0.45*Math.sin(ua/7 + ph), yb = y + 0.45*Math.sin(ub/7 + ph);
        quadP(B.p(col), e.F(ua, ya - 0.42, 0.18), e.F(ub, yb - 0.42, 0.18), e.F(ub, yb + 0.42, 0.18), e.F(ua, ya + 0.42, 0.18));
        quadP(B.p(col), e.F(ua, ya - 0.42, 0.0), e.F(ub, yb - 0.42, 0.0), e.F(ub, yb - 0.42, 0.18), e.F(ua, ya - 0.42, 0.18)); } } } };
  const block = (P, y0, y1) => { capDn(B.p(SOF), P, y0); wallP(B.p(GL), P, y0, y1); capP(B.p(CON), P, y1); ribbons(P, y0, y1); };
  // ---- podium (floors 1-5): Forest Terrace at the ground (glazed lobby set back behind trees and a water plaza), planted roof ----
  foundP(B.p(FOUND50), M.r, 0.3);
  lobby50(B, M.r, 0.3, 7.5, 2.5); capP(B.p(SOF), offP(M.r, 2.5), 7.5); capDn(B.p(SOF), M.r, 7.5);
  wallP(B.p(GL), M.r, 7.5, YP); ribbons(M.r, 7.5, YP); capP(B.p(GRN50), M.r, YP);
  for (const [x, z] of alongP(offP(M.r, 1.2), 6.2)) segP(B.p(CON), [x, 0.3, z], [x, 7.5, z], 0.45, 8);
  // ---- room blocks (L-shaped) and the full planted slabs between them ----
  block(L1, YP, S1); block(L2, S1t, S2); block(L1, S2t, YT);
  for (const [a, b] of [[S1, S1t], [S2, S2t]]){ capDn(B.p(SOF), RECT, a); wallP(B.p(CON), RECT, a, b); capP(B.p(GRN50), offP(RECT, 0.6), b); bandAtP(B.p(RB3), RECT, a + 0.2, 0.6, 0.1); }
  // ---- the terraces in the open quarters: vine-clad columns, trees, pools, pavilions ----
  const terr = (Q, y0, y1, kind) => {
    const IN = offP(Q, 1.5);
    for (const [x, z] of alongP(offP(Q, 1.2), 9.5)) if (!inPolyS(offP(Q, 4), x, z)){ segP(B.p(VN), [x, y0, z], [x, y1, z], 0.75, 8); segP(B.p(CON), [x, y0, z], [x, y1, z], 0.55, 6); }
    for (let i = 0; i < 18; i++){ const c = pcen(Q), x = c[0] + (R() - 0.5)*26, z = c[1] + (R() - 0.5)*26; if (inPolyS(IN, x, z)) treeP(B.p(TRK), B.p(i % 3 ? GRN50 : GRN50b), x, y0, z, 1.2 + R()*0.6, R); }
    const c = pcen(Q);
    if (kind === 'beach'){ capP(B.p(SAND), scP(Q, 0.62), y0 + 0.05); capP(B.p(WATER50), scP(Q, 0.42), y0 + 0.12); }
    else capP(B.p(WATER50), rectA(c[0], c[1], 6, 1.6, edgeAng(RECT, 0)), y0 + 0.1);
  };
  terr(OPEN1, YP, S1, 'beach'); terr(OPEN2, S1t, S2, 'garden'); terr(OPEN1, S2t, YT, 'cloud');
  // round pavilion (two levels of it) and the oval one in the open quarters
  for (const [a, b] of [[YP, S1], [S2t, YT]]){ wallP(B.p(GL), ROUND, a + 0.3, a + (b - a)*0.55); capP(B.p(GRN50), ROUND, a + (b - a)*0.55); ribbons(ROUND, a + 0.3, a + (b - a)*0.55); }
  wallP(B.p(GL), OVAL, S1t + 0.3, S1t + (S2 - S1t)*0.5); capP(B.p(GRN50), OVAL, S1t + (S2 - S1t)*0.5); ribbons(OVAL, S1t + 0.3, S1t + (S2 - S1t)*0.5);
  // ---- roof: parapet, solar array ----
  wallP(B.p(CON), offP(RECT, -0.1), YT, YT + 1.4);
  { const f = frame(0, 0, edgeAng(RECT, 0)), X = uvBox([RECT], 0, 0, edgeAng(RECT, 0)), IN = offP(L1, 1.5);
    for (let u = X.u0 + 2; u < X.u1 - 2; u += 3.4) for (let v = X.v0 + 2; v < X.v1 - 2; v += 2.6){ const q = [f.P(u, v), f.P(u + 3, v), f.P(u + 3, v + 2.2), f.P(u, v + 2.2)];
      if (q.every(p => inPolyS(IN, p[0], p[1]))) bxF(B.p(SOL), f, u, u + 3, YT + 0.6, YT + 0.8, v, v + 2.2); } }
  lavP(B.p(LAV50), [L1[0], L1[4], L1[5]], YT + 1.4);
  B.flush(g); return g; }});
}
