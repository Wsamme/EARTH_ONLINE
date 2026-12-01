// ================= Ang Mo Kio and Yio Chu Kang campuses (medium detail) =================

// ---- ITE College Central, 2 Ang Mo Kio Drive (sgitecentral): RSP Architects, opened January 2013 on 10.6 ha (Yahoo / propertyguru "6 fun
// facts"); an eight-lane running track and a swimming pool among its facilities. Plan: the app's college outline r7771896 (ITE College Central,
// OSM 8 levels) and its finger blocks (app pieces 14.5-19.7 m), the other app pieces under its hull rebuilt plainly. The satellite view shows
// the finger blocks radiating west from a curved spine with green roofs, four round drums on the spine and the running track east of it.
// Estimates: the spine / podium height (8 m), roof colours, the drums (positions and ~16 m diameter from the satellite view, height), the
// track's size (measured on the satellite view, ~151 x 95 m). Night: lit windows.
{
const C0 = pcen(D.itec.B[0].r), L = PD('itec', C0), O = L[0], F = L.slice(1);
const sh = p => [p[0] - C0[0], p[1] - C0[1]];
K50('sgitecentral', '工艺教育学院中区学院', 'ITE College Central', D.itec.A, C0, {r:rOf(L.map(b => b.r).concat([ovalPts(...sh([113, 9]), 56, 47.5, HP, 10)])) + 3, h:21, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#eeeeea', 0.55), W2 = STs('#9aa4a8', 0.45), GL = GLs('#3f5a66', 4.0, 2.6), GR = {c:'#5d8a4a', m:0, lk:0.15}, GR2 = {c:'#7aa36a', m:0, lk:0.2},
    TRK = STs('#a5513d', 0.2), GRS = {c:'#3f7c33', m:0, lk:0.1}, DR = STs('#e9e9e4', 0.6);
  // podium / spine on the whole outline
  foundP(B.p(FOUND50), O.r); wallP(B.p(W2), O.r, 0.3, 8); capP(B.p(ROOF50), O.r, 8); bandAtP(B.p(GL), O.r, 2.0, 2.6, 0.06); bandAtP(B.p(GL), O.r, 5.6, 1.8, 0.06);
  // finger blocks: white walls, glass ribbons, planted roofs
  for (const b of F){ const P = b.r; if (areaP(P) < 200) continue; const y1 = b.h;
    wallP(B.p(W), P, 8, y1); capP(B.p(GR), offP(P, 0.6), y1 + 0.05); capP(B.p(ROOF50), P, y1); wallP(B.p(W), P, y1, y1 + 1.0);
    for (let y = 9.2; y < y1 - 1.2; y += 4.0) bandAtP(B.p(GL), P, y, 2.4, 0.06);
    for (const [x, z] of alongP(offP(P, 3), 9)) if (R() < 0.5) treeP(B.p('#5b4a3a'), B.p(GR2), x, y1 + 0.1, z, 0.6, R); }
  // round drums on the spine (satellite)
  for (const c of [[64, -60], [47, -18], [40, 38], [49, 84]].map(sh)){ latheP(B.p(DR), [[8, 8], [8, 14], [7.2, 16], [4, 17.6], [0.01, 18]], c[0], c[1], 20); }
  // running track and field east of the spine
  { const c = sh([113, 9]), Po = ovalPts(c[0], c[1], 56, 47.5, HP, 14), Pi = ovalPts(c[0], c[1], 56, 40, HP, 14);
    ringCapP(B.p(TRK), Po, Pi, 0.34); capP(B.p(GRS), Pi, 0.34); }
  plainX(B, 'itec', C0);
  B.flush(g); return g; }});
}

// ---- Nanyang Polytechnic, 180 Ang Mo Kio Avenue 8 (sgnyp): the central Block A (OSM r2665148 "Block A", app 15.8 m) with the small app
// pieces at its heart and the two covered links north and south of it. Estimates: facade, colours, roof. Night: lit windows.
{
const C0 = pcen(D.nyp.B[0].r), L = PD('nyp', C0);
K50('sgnyp', '南洋理工学院', 'Nanyang Polytechnic', D.nyp.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:20, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e7e4dc', 0.5), W2 = STs('#b0412f', 0.4), GL = GLs('#3d5561', 4.0, 2.6), RF = STs('#c9cbc7', 0.5);
  for (const b of L){ const P = b.r, A = areaP(P);
    if (A > 5000){ foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, b.h); capP(B.p(RF), P, b.h); wallP(B.p(W2), P, b.h, b.h + 1.0);
      for (let y = 1.2; y < b.h - 1.5; y += 4.0) bandAtP(B.p(GL), P, y, 2.4, 0.06); plantP(B, P, b.h, 0.3, 2.4); }
    else if (A > 120) low50(B, P, 0.3, b.h, {wall:W, gl:GL, fh:4.0, par:0.8});
    else { foundP(B.p(FOUND50), P); blkP(B, P, 0.3, b.h, W, RF); } }
  B.flush(g); return g; }});
}

// ---- Yio Chu Kang Stadium, 200 Ang Mo Kio Avenue 9 (sgycks): OSM leisure=stadium w37396157; the app's grandstand piece on the north-west side
// (10.2 m) with the two round pieces at its ends (13.7 / 11.5 m). The satellite view shows the long roofed grandstand, round structures at both
// its ends, the running track and pitch. Estimates: the track (standard 400 m, 8 lanes, placed on the satellite view), stand rake and roof.
// Night: no lights modelled.
{
const C0 = [5.8, 2.9], L = PD('ycks', C0), [G, T1, T2] = L;
K50('sgycks', '杨厝港体育场', 'Yio Chu Kang Stadium', D.ycks.A, C0, {r:rOf(L.map(b => b.r).concat([ovalPts(0, 0, 84.4, 46.1, -52*PI/180, 10)])) + 3, h:14, lt:{m:0, c:'#fff6e8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const TRK = STs('#b0573f', 0.2), GRS = {c:'#4f8a3a', m:0, lk:0.1}, CON = STs('#d3cec4', 0.45), RF = STs('#e6e7e4', 0.6), SE = STs('#8f9aa3', 0.3), W = STs('#dcd8ce', 0.5), POST = STs('#c9cbc8', 0.5);
  const a = -52*PI/180, Po = ovalPts(0, 0, 84.4, 46.1, a, 14), Pi = ovalPts(0, 0, 84.4, 36.5, a, 14);
  ringCapP(B.p(TRK), Po, Pi, 0.34); capP(B.p(GRS), Pi, 0.34);
  { const Y = obb50(G.r), fr = Y.f, sgn = fr.L(0, 0)[1] > (Y.v0 + Y.v1)/2 ? 1 : -1;
    foundP(B.p(FOUND50), G.r); wallP(B.p(W), G.r, 0.3, 3.0); capP(B.p(CON), G.r, 3.0);
    for (let i = 0; i < 8; i++){ const v0 = sgn > 0 ? Y.v1 - (i + 1)*(Y.v1 - Y.v0)/8 : Y.v0 + i*(Y.v1 - Y.v0)/8; bxF(B.p(i % 2 ? SE : CON), fr, Y.u0 + 0.5, Y.u1 - 0.5, 3.0, 3.6 + i*0.55, v0, v0 + (Y.v1 - Y.v0)/8); }
    const RQ = rectF(fr, Y.u0, Y.u1, Y.v0 - 1.5, Y.v1 + 1.5); capDn(B.p(RF), RQ, 9.4); wallP(B.p(RF), RQ, 9.4, 10.2); capP(B.p(RF), RQ, 10.2);
    for (let u = Y.u0 + 2; u <= Y.u1 - 2; u += 9){ const p = fr.P(u, sgn > 0 ? Y.v0 : Y.v1); segP(B.p(POST), [p[0], 3.0, p[1]], [p[0], 9.4, p[1]], 0.25, 6); } }
  for (const T of [T1, T2]){ const c = pcen(T.r), r = Math.sqrt(areaP(T.r)/PI); foundP(B.p(FOUND50), T.r);
    latheP(B.p(W), [[r, 0.3], [r, T.h - 2.5], [r*0.98, T.h - 2.2]], c[0], c[1], 20); latheP(B.p(RF), [[r + 0.6, T.h - 2.2], [r*0.4, T.h], [0.01, T.h + 0.2]], c[0], c[1], 20);
    for (let k = 0; k < 10; k++){ const t = k/10*TAU; segP(B.p(POST), [c[0] + Math.cos(t)*(r + 0.3), 0.3, c[1] + Math.sin(t)*(r + 0.3)], [c[0] + Math.cos(t)*(r + 0.3), T.h - 2.4, c[1] + Math.sin(t)*(r + 0.3)], 0.15, 4); } }
  B.flush(g); return g; }});
}
