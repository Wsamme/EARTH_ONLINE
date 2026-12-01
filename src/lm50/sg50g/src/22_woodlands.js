// ================= Woodlands and Marsiling (medium detail) =================

// ---- Causeway Point, 1 Woodlands Square (sgcausewaypt): OSM w1395633020 "Causeway Point" (7 levels + 3 basements; app 24.3 m) + a small app
// piece on its east side. Estimates: facade (glass ribbons, light cladding), roof plant. Night: lit windows.
{
const C0 = pcen(D.csp.B[0].r), L = PD('csp', C0);
K50('sgcausewaypt', '长堤坊', 'Causeway Point', D.csp.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:26, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e9e6df', 0.55), W2 = STs('#5f7380', 0.4), GL = GLs('#3d5a6a', 4.2, 2.6);
  for (const b of L){ if (b.b > 0.6) raisedP(B, b.r, b.b, b.h, W, ROOF50, 0); else mall50(B, b.r, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.4, par:1.2, fb:7.5}); }
  plantP(B, scP(L[0].r, 0.55), L[0].h, 0.4, 3.0);
  B.flush(g); return g; }});
}

// ---- Woodlands Civic Centre, 900 South Woodlands Drive (sgwoodlandscivic): OSM w154159343 "Woodlands Civic Centre" (6 levels; app 18.1 m).
// Estimates: facade, colours, roof. Night: lit windows.
{
const C0 = pcen(D.civ.B[0].r), [M] = PD('civ', C0);
K50('sgwoodlandscivic', '兀兰市镇中心', 'Woodlands Civic Centre', D.civ.A, C0, {r:rOf([M.r]) + 3, h:20, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e4dfd4', 0.5), W2 = STs('#8a7f73', 0.4), GL = GLs('#3e5664', 3.4, 2.4);
  foundP(B.p(FOUND50), M.r); lobby50(B, M.r, 0.3, 4.6, 0.8); capP(B.p(ROOF50), offP(M.r, 0.8), 0.3); capDn(B.p(W), M.r, 4.6);
  wallP(B.p(W), M.r, 4.6, 18.1); capP(B.p(ROOF50), M.r, 18.1); wallP(B.p(W2), offP(M.r, -0.1), 18.1, 19.3);
  winP(B, M.r, 4.8, 17.6, 3.4, 3.0, 1.8, 1.9, GL, {minL:3}); ribP(B.p(W2), M.r, 4.6, 18.1, 3.4, 0.35, 0.08);
  plantP(B, scP(M.r, 0.6), 18.1, 0.35, 2.6);
  B.flush(g); return g; }});
}

// ---- Woodlands Health Campus, 17 Woodlands Drive 17 (sgwhc): corrected anchor (ref SC/lm50/sg50g/ref_sg50g_3.json, centre 1.424946, 103.794198):
// the campus, not only the "Woodlands Health Medical Centre" footprint the targets row picked. OSM: w1174515658 hospital outline (2 levels
// underground: the landscaped base), w1174515660 (acute and community hospital, 7 levels: the three long ward fingers), w1174515661 (Woodlands
// Health Medical Centre, specialist clinics, 7 levels), w1174515659 (Ren Ci @ Woodlands, long-term care, 7 levels); app heights 24.3 m.
// Estimates: base deck height (5 m), facade (white with window rows and planter ledges), roof gardens. Night: lit windows.
{
const C0 = pcen(D.whc.B[0].r), L = PD('whc', C0), [BS, H2, MC, RC] = L;
K50('sgwhc', '兀兰保健园', 'Woodlands Health Campus', D.whc.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:26, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#f0eee8', 0.55), W2 = STs('#c0bdb4', 0.45), GL = GLs('#3e4c55', 3.4, 2.2), GR = GRN50, GR2 = {c:'#6a9447', m:0, lk:0.12};
  foundP(B.p(FOUND50), BS.r); wallP(B.p(W2), BS.r, 0.3, 5); capP(B.p(GR), BS.r, 5); bandAtP(B.p(GL), BS.r, 1.2, 2.6, 0.06);
  for (const [x, z] of alongP(offP(BS.r, 5), 14)) if (![H2, MC, RC].some(b => inPolyS(offP(b.r, -2), x, z))) treeP(B.p('#5b4a3a'), B.p(GR2), x, 5, z, 0.8, R);
  for (const b of [H2, MC, RC]){ const P = b.r, y1 = b.h; foundP(B.p(FOUND50), P);
    wallP(B.p(W), P, 0.3, y1); capP(B.p(ROOF50), P, y1); wallP(B.p(W), offP(P, -0.1), y1, y1 + 1.2);
    winP(B, P, 5.4, y1 - 0.4, 3.4, 2.8, 1.8, 1.9, GL, {minL:3}); ledgeP(B.p(W2), P, 5.4 + 3.4, y1, 3.4, 0.6, 0.2);
    for (let y = 8.8; y < y1 - 1; y += 6.8) ledgeP(B.p(GR), P, y, y + 0.5, 99, 0.7, 0.45);
    capP(B.p(GR), offP(P, 2), y1 + 0.1); plantP(B, P, y1, 0.22, 2.6); }
  plainX(B, 'whc', C0);
  B.flush(g); return g; }});
}

// ---- Republic Polytechnic, 9 Woodlands Avenue 9 (sgrp): corrected anchor (ref SC/lm50/sg50g/ref_sg50g_4.json, centre 1.4445, 103.78528): the
// twelve square teaching blocks E1-E6 / W1-W6 of the central campus (OSM names; app heights 14.1-27.6 m) instead of block E3 alone; the
// small app pieces between them are rebuilt plainly. Estimates: facade (white / light grey boxes with window grids), roof solar panels (seen
// on the satellite view). Night: lit windows.
{
const C0 = pcen(D.rp.B[0].r), L = PD('rp', C0);
K50('sgrp', '共和理工学院', 'Republic Polytechnic', D.rp.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:28, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#eeeeeb', 0.55), W2 = STs('#b5b9ba', 0.45), GL = GLs('#3f5662', 4.0, 2.4), PV = {c:'#2d3f57', m:0, lk:0.9};
  for (const b of L){ const P = b.r, y1 = b.h, X = obb50(P);
    foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 4.2, 1.2); capDn(B.p(W), P, 4.2);
    wallP(B.p(W), P, 4.2, y1); capP(B.p(ROOF50), P, y1); wallP(B.p(W2), offP(P, -0.1), y1, y1 + 1.1);
    winP(B, P, 4.6, y1 - 0.5, 4.0, 3.2, 2.4, 2.4, GL, {minL:3, end:1, endCol:W2});
    solarP(B.p(PV), offP(P, 4), y1, X.ang, 3.0, 2.2, 0); }
  plainX(B, 'rp', C0);
  B.flush(g); return g; }});
}

// ---- Masjid An-Nur ("the Blue Mosque"), 6 Admiralty Road (sgannur): built 1980 (architect Tony Tan Keng Joo), renovated 2013 with an
// expanded prayer hall; predominantly blue; a large blue onion dome over the front of the prayer hall and a 55 m minaret topped by a smaller
// onion dome (Wikipedia); the 2013 redesign put a simple roof over the existing blocks and a new facade with simple Islamic geometry
// (archify). Plan: OSM w194283783 + its three canopy roofs (w1056457532-34, rebuilt plainly). The satellite view places the big dome at the
// north-west corner and the minaret (shaft and shadow) at the north-east corner (Wikipedia says "western side"; the satellite view is
// followed). Estimates: block height (app 14.4 m), dome sizes (~11 m and ~6 m across from the satellite view), facade panels. No figures,
// no text. Night: soft floodlight.
{
const C0 = pcen(D.nur.B[0].r), [M] = PD('nur', C0), sh = p => [p[0] - C0[0], p[1] - C0[1]];
K50('sgannur', '安努尔回教堂', 'Masjid An-Nur', D.nur.A, C0, {r:rOf([M.r]) + 10, h:58, lt:{m:0, c:'#f4f8ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#eef1f2', 0.55), BL = STs('#3f78b5', 0.5), BL2 = STs('#7fb0d8', 0.6), GLd = {c:'#2c3b47', m:0, lk:0.8, glow:'#ffe2b0', gk:0.3}, GOLD = STs('#d6c27a', 0.7), RF = STs('#b8c6cf', 0.5);
  const P = M.r; foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, 14.4); capP(B.p(RF), P, 14.4); wallP(B.p(BL), offP(P, -0.1), 14.4, 15.6);
  // facade: tall recessed window panels with a geometric lattice band
  for (const e of edgesF(P)){ if (e.L < 6) continue; const n = Math.max(1, Math.round(e.L/4.5));
    for (let k = 0; k < n; k++){ const u0 = k*e.L/n + 0.7, u1 = (k + 1)*e.L/n - 0.7; shapeP(B.p(GLd), rectO(u0, u1, 1.4, 11.8), e.F, 0.04);
      shapeP(B.p(BL2), [[(u0 + u1)/2, 12.2], [u1, 13.2], [(u0 + u1)/2, 14.0], [u0, 13.2]], e.F, 0.06); } }
  plainX(B, 'nur', C0);
  // the big blue onion dome at the north-west corner
  { const c = sh([-24.2, -12.8]); latheP(B.p(W), [[5.6, 14.4], [5.6, 17.0], [5.3, 17.3]], c[0], c[1], 20); domeP(B.p(BL), B.p(GOLD), c[0], c[1], 5.6, 17.3, 1.45); }
  // the 55 m minaret at the north-east corner with its small onion dome
  { const c = sh([18.3, -16.7]), H = 55;
    latheP(B.p(W), [[2.2, 0.3], [2.2, H - 9], [2.6, H - 8.6], [2.6, H - 7.6], [1.9, H - 7.2], [1.9, H - 4.8]], c[0], c[1], 12);
    latheP(B.p(BL), [[2.25, 14.6], [2.25, 15.6]], c[0], c[1], 12); latheP(B.p(BL), [[2.25, 30], [2.25, 31]], c[0], c[1], 12);
    domeP(B.p(BL), B.p(GOLD), c[0], c[1], 2.4, H - 4.8, 1.4); }
  B.flush(g); return g; }});
}

// ---- Woodlands Stadium, 1 Woodlands Street 13 (sgwoodlandsstadium): still in use (ActiveSG facility page, Dec 2026: open, a football pitch
// and an eight-lane running track; Wikipedia: 2,000-seat grandstand). Corrected anchor (ref SC/lm50/sg50g/ref_sg50g_2.json, centre 1.434573,
// 103.780835 - the pitch; the targets row's Nominatim point lay in the grass ~85 m east of it). OSM w125344380 building=grandstand (roof tiles,
// roof colour #e69783; app 12.7 m) and the app piece north of it (11.0 m). Estimates: track placement (standard 400 m track on the satellite
// view), seat rake, roof form. Night: no lights modelled.
{
const C0 = [7.5, -3.3], L = PD('wst', C0), [G, G2] = L;
K50('sgwoodlandsstadium', '兀兰体育场', 'Woodlands Stadium', D.wst.A, C0, {r:rOf(L.map(b => b.r).concat([ovalPts(0, 0, 84.4, 46.1, -42*PI/180, 10)])) + 5, h:14, lt:{m:0, c:'#fff6e8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const TRK = STs('#b0573f', 0.2), GRS = {c:'#4f8a3a', m:0, lk:0.1}, CON = STs('#d3cec4', 0.45), TILE = STs('#c9826e', 0.3), SE = STs('#7d8c96', 0.3), W = STs('#e2ddd2', 0.5), POST = STs('#c9cbc8', 0.5);
  const a = -42*PI/180, Po = ovalPts(0, 0, 84.4, 46.1, a, 14), Pi = ovalPts(0, 0, 84.4, 36.5, a, 14);
  ringCapP(B.p(TRK), Po, Pi, 0.34); capP(B.p(GRS), Pi, 0.34);
  { const Y = obb50(G.r), fr = Y.f, sgn = fr.L(0, 0)[1] > (Y.v0 + Y.v1)/2 ? 1 : -1;
    foundP(B.p(FOUND50), G.r); wallP(B.p(W), G.r, 0.3, 3.2); capP(B.p(CON), G.r, 3.2);
    for (let i = 0; i < 10; i++){ const d = (Y.v1 - Y.v0)/10, v0 = sgn > 0 ? Y.v1 - (i + 1)*d : Y.v0 + i*d; bxF(B.p(i % 2 ? SE : CON), fr, Y.u0 + 0.5, Y.u1 - 0.5, 3.2, 3.8 + i*0.55, v0, v0 + d); }
    const back = sgn > 0 ? Y.v0 : Y.v1, front = sgn > 0 ? Y.v1 : Y.v0;
    wallP(B.p(W), rectF(fr, Y.u0, Y.u1, Math.min(back, back + sgn*1.2), Math.max(back, back + sgn*1.2)), 3.2, 11.2);
    hipF(B.p(TILE), fr, Y.u0, Y.u1, Y.v0, Y.v1, 11.2, 1.5, 0.8, true);
    for (let u = Y.u0 + 2; u <= Y.u1 - 2; u += 8){ const p = fr.P(u, front); segP(B.p(POST), [p[0], 3.2, p[1]], [p[0], 11.2, p[1]], 0.22, 6); } }
  if (G2){ foundP(B.p(FOUND50), G2.r); low50(B, G2.r, 0.3, G2.h, {wall:W, gl:GLs('#3e5664', 3.6, 2.4), fh:3.6, par:0.8}); }
  B.flush(g); return g; }});
}
