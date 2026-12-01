// ================= Sembawang, Canberra and Yishun (medium detail) =================

// ---- Former Admiralty House, 345 Old Nelson Road (sgadmiralty): anchor confirmed - OSM w1165110262 is named "Canberra House" with old_name
// "Admiralty House", address 345 Old Nelson Road and the wikidata / wikipedia link of the national monument; Wikipedia: completed 1940 as
// Canberra House, renamed Admiralty House in 1958, gazetted 2002 as Former Admiralty House; a two-storey Arts and Crafts residence like an English
// cottage, asymmetrical, with a one-storey wing on the north-west. OSM: 2 levels, hipped roof of red roof tiles. Estimates: wall colour (white
// render), the storey heights, roof pitch and overhang, the one-storey wing taken as the narrow south-west arm of the footprint, windows.
// Night: soft warm floodlight.
{
const C0 = pcen(D.adm.B[0].r), [M] = PD('adm', C0), P = M.r;
K50('sgadmiralty', '旧海军部大楼', 'Former Admiralty House', D.adm.A, C0, {r:rOf([P]) + 3, h:13, lt:{m:0, c:'#fff2dc', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f2efe6', 0.55), TILE = STs('#a4442f', 0.3), WIN = {c:'#3a3f40', m:0, lk:0.8, glow:'#ffe2b0', gk:0.4}, TR = STs('#5b4636', 0.3);
  foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, 7.2); wallP(B.p(TR), offP(P, -0.05), 3.5, 3.8);
  winP(B, P, 0.6, 7.0, 3.4, 3.2, 1.3, 2.0, WIN, {minL:2.4});
  hipLoft(B.p(TILE), P, 7.2, 4.2, 3.3, 0.8);
  B.flush(g); return g; }});
}

// ---- Beaulieu House, 117 Beaulieu Road, Sembawang Park (sgbeaulieu): a single-storey Neo-Classical seaside bungalow of the 1910s with plaster
// ornament, a central portico on simple columns, a front verandah with a cast-iron railing along the original bungalow and a rooftop patio
// edged with ornate cast-iron balustrades (URA conservation portal, Wikipedia); conserved 2005; now a restaurant. Plan: OSM w426547269 (app
// 17.9 m, far too tall for one storey). Estimates: heights (raised floor 1.0 m, roof 6.8 m), white walls, the verandah on the seaward (north)
// side and the portico on the landward side, column rhythm. Night: warm floodlight.
{
const C0 = pcen(D.beau.B[0].r), [M] = PD('beau', C0), P = M.r;
K50('sgbeaulieu', '博立屋', 'Beaulieu House', D.beau.A, C0, {r:rOf([P]) + 6, h:8, lt:{m:0, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f4f2ea', 0.6), W2 = STs('#dedad0', 0.5), IRON = {c:'#2c2f30', m:0, lk:0.4}, WIN = {c:'#3a4044', m:0, lk:0.8, glow:'#ffe2b0', gk:0.5};
  foundP(B.p(FOUND50), P); wallP(B.p(W2), offP(P, -0.4), 0.3, 1.0); capP(B.p(W2), offP(P, -0.4), 1.0);
  wallP(B.p(W), P, 1.0, 6.8); capP(B.p(ROOF50), P, 6.8); wallP(B.p(W), offP(P, -0.25), 6.4, 6.9); bandAtP(B.p(W2), P, 5.8, 0.4, 0.15);
  winP(B, P, 1.6, 6.0, 4.4, 3.0, 1.4, 3.0, WIN, {minL:2.5});
  // rooftop patio balustrade
  for (const [x, z] of alongP(offP(P, 0.3), 0.5)) segP(B.p(IRON), [x, 6.9, z], [x, 7.9, z], 0.03, 4); parP(B.p(IRON), offP(P, 0.25), 7.85, 7.95, 0.08);
  // verandah along the north (seaward) faces, portico on the south
  const E = edgesF(P);
  for (const e of E){ if (e.L < 6) continue; const n = e.nz < -0.7 ? 1 : (e.nz > 0.7 ? -1 : 0); if (!n) continue;
    if (n > 0){ fbox(B.p(W2), e.F, 0, e.L, 0.3, 1.0, 0, 3.0); fbox(B.p(W), e.F, 0, e.L, 5.6, 6.2, 0, 3.0);
      for (let u = 0.3; u <= e.L - 0.2; u += 2.4) fbox(B.p(W), e.F, u, u + 0.35, 1.0, 5.6, 2.6, 2.95);
      for (let u = 0.3; u < e.L; u += 0.25) fbox(B.p(IRON), e.F, u, u + 0.04, 1.0, 1.9, 2.9, 2.94); fbox(B.p(IRON), e.F, 0, e.L, 1.85, 1.95, 2.88, 2.96); }
    else if (e.L > 8 && e.L < 14){ const u0 = e.L/2 - 3, u1 = e.L/2 + 3; fbox(B.p(W), e.F, u0, u1, 6.0, 6.8, 0, 4.5); fbox(B.p(W2), e.F, u0, u1, 0.3, 1.0, 0, 4.5);
      for (const u of [u0 + 0.3, u1 - 0.7]) for (const w of [1.5, 4.0]) fbox(B.p(W), e.F, u, u + 0.4, 1.0, 6.0, w, w + 0.4); } }
  B.flush(g); return g; }});
}

// ---- Sun Plaza, 30 Sembawang Drive (sgsunplaza): OSM w48581160 "Sun Plaza" with its parts (OSM colours and materials): w1167474289 and
// w1167474291 (5 levels, light grey metal cladding; app 0-17.1 m), w1167474292 (yellow metal, OSM 6 levels from level 5; app only 16.5-20.4 m, kept),
// w1167474290 (white concrete, 12 levels from level 5; app 16.5-40.2 m). Estimates: window rhythm, roof plant. Night: lit windows.
{
const C0 = pcen(D.sun.B[0].r), [M] = PD('sun', C0);
K50('sgsunplaza', '太阳广场', 'Sun Plaza', D.sun.A, C0, {r:rOf([M.r]) + 3, h:41, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const LG = STs('#c8cbcc', 0.55), YE = STs('#e2c24a', 0.45), WH = STs('#f1f0eb', 0.55), GL = GLs('#3e5664', 3.4, 2.4), GLm = GLs('#3d5868', 4.2, 2.6);
  for (const q of M.p){ const P = q.r, c = q.o === 'w1167474292' ? YE : q.o === 'w1167474290' ? WH : LG;
    if (q.b < 0.6){ mall50(B, P, 0, q.t, {wall:c, wall2:STs('#9aa0a3', 0.4), gl:GLm, fh:4.2, gk:0.4, par:0.8, fb:7}); }
    else { capDn(B.p(c), P, q.b); wallP(B.p(c), P, q.b, q.t); capP(B.p(ROOF50), P, q.t); wallP(B.p(c), offP(P, -0.1), q.t, q.t + 1.2);
      if (q.t - q.b > 6){ winP(B, P, q.b + 0.6, q.t - 0.4, 3.0, 3.0, 1.6, 1.6, GL, {minL:3}); plantP(B, P, q.t, 0.25, 2.4); } } }
  B.flush(g); return g; }});
}

// ---- Canberra Plaza, 133 Canberra View (sgcanberraplaza): OSM w720898306 "Canberra Plaza" (3 levels + basement, opened 18 Dec 2020; app
// 11.1 m). Estimates: facade, colours. Night: lit windows.
{
const C0 = pcen(D.cbp.B[0].r), [M] = PD('cbp', C0);
K50('sgcanberraplaza', '坎贝拉广场', 'Canberra Plaza', D.cbp.A, C0, {r:rOf([M.r]) + 3, h:13, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 12.6, {wall:STs('#eceae4', 0.55), wall2:STs('#6f8590', 0.4), gl:GLs('#3d5868', 4.2, 2.6), fh:4.2, gk:0.45, par:1.0, fb:6});
  capP(B.p(GRN50), offP(M.r, 4), 12.7);
  B.flush(g); return g; }});
}

// ---- Khoo Teck Puat Hospital, 90 Yishun Central (sgktph): OSM r5205652 (hospital, 8 levels, no name tag; inside the OSM hospital area "Khoo
// Teck Puat Hospital" w746034993 - anchor confirmed) with its OSM parts Tower A (w349390435), Tower B (w349390436) and Tower C (w349390437);
// app 27.6 m throughout. Estimates: podium height (9 m, two storeys), facade (white with window rows and planter ledges), roof gardens.
// Night: lit windows.
{
const C0 = pcen(D.ktph.B[0].r), L = PD('ktph', C0), [M, TA, TB, TC] = L;
K50('sgktph', '邱德拔医院', 'Khoo Teck Puat Hospital', D.ktph.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:29, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#f0eee8', 0.55), W2 = STs('#bdb9b0', 0.45), GL = GLs('#3e4c55', 3.4, 2.2), GR = GRN50, GR2 = {c:'#6a9447', m:0, lk:0.12};
  mall50(B, M.r, 0, 9.0, {wall:W, wall2:W2, gl:GL, fh:4.5, gk:0.45, par:0.8, fin:false});
  capP(B.p(GR), offP(M.r, 1.5), 9.1);
  for (const [x, z] of alongP(offP(M.r, 6), 12)) if (![TA, TB, TC].some(b => inPolyS(offP(b.r, -2), x, z))) treeP(B.p('#5b4a3a'), B.p(GR2), x, 9.1, z, 0.8, R);
  for (const T of [TA, TB, TC]){ const P = T.r; capDn(B.p(W), P, 9.0);
    wallP(B.p(W), P, 9.0, 27.6); capP(B.p(ROOF50), P, 27.6); wallP(B.p(W), offP(P, -0.1), 27.6, 28.8);
    winP(B, P, 9.4, 27.2, 3.4, 2.8, 1.8, 1.9, GL, {minL:3}); ledgeP(B.p(W2), P, 12.4, 27.6, 3.4, 0.6, 0.2);
    for (let y = 12.6; y < 27; y += 6.8) ledgeP(B.p(GR), P, y, y + 0.5, 99, 0.9, 0.5);
    capP(B.p(GR), offP(P, 1.5), 27.7); plantP(B, P, 27.6, 0.2, 2.4); }
  plainX(B, 'ktph', C0);
  B.flush(g); return g; }});
}

// ---- Northpoint City, 930 Yishun Avenue 2 (sgnorthpoint): OSM w707600485 "Northpoint City" (opened 1992, rebuilt with the South Wing; app
// 17.4 m) - the North and South Wings. The North Park Residences blocks above the South Wing (OSM 13 levels from level 3) and the other blocks
// under its hull are rebuilt from the app data (residential towers on the mall roof where they stand on it). Estimates: facade, colours,
// tower facades. Night: lit windows.
{
const C0 = pcen(D.npc.B[0].r), [M] = PD('npc', C0);
K50('sgnorthpoint', '北坊城', 'Northpoint City', D.npc.A, C0, {r:rOf([M.r]) + 3, h:52, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ebe9e3', 0.55), W2 = STs('#4f7088', 0.4), GL = GLs('#3d5868', 4.4, 2.6), RW = STs('#e9e4da', 0.5), RL = STs('#c9c2b4', 0.45), RG = GLs('#4a5a62', 3.1, 2.4);
  mall50(B, M.r, 0, 17.4, {wall:W, wall2:W2, gl:GL, fh:4.4, gk:0.4, par:1.0, fb:8});
  for (const x of (D.npc.X || [])){ const P = shP(x.r, C0[0], C0[1]), c = pcen(P), on = inPolyS(M.r, c[0], c[1]), y0 = on ? 17.4 : 0.3;
    if (x.h > y0 + 6 && areaP(P) > 150) resT50(B, P, y0, x.h, {wall:RW, gl:RG, ledge:RL, fh:3.1, par:1.8});
    else if (!on){ foundP(B.p(FOUND50), P); blkP(B, P, 0.3, x.h, STs('#ddd6c8', 0.45), ROOF50); } }
  B.flush(g); return g; }});
}
