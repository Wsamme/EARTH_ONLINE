// ================= Bedok, Tampines, Simei, Changi and Loyang (medium detail) =================

// ---- Bedok Mall, 311 New Upper Changi Road (sgbedokmall): OSM w675585724 "Bedok Mall"; the app has the mall outline only through its tower
// parts (Bedok Residences, eight blocks from 6.6 m to 50.1-50.7 m, standing on the mall) - the towers are rebuilt from the app's own
// pieces (heights: data). Estimates: the mall podium over the whole outline at 6.6 m (the towers' base in the data), its facade (glass
// ribbons, light cladding), the residential facade rhythm. Night: lit windows.
{
const C0 = pcen(D.bm.B[0].r), [M] = PD('bm', C0);
K50('sgbedokmall', '勿洛购物中心', 'Bedok Mall', D.bm.A, C0, {r:rOf([M.r]) + 3, h:53, lt:{m:1, c:'#fff3dc', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e2ddd2', 0.5), W2 = STs('#8c8a84', 0.45), GL = GLs('#3e5664', 4.0, 2.6);
  mall50(B, M.r, 0, 6.6, {wall:W, wall2:W2, gl:GL, fh:4.0, gk:0.4, par:0.9, fb:7, can:'#cfcac0'});
  capP(B.p(GRN50), offP(M.r, 3), 6.7);
  plainX2(B, 'bm', C0);
  B.flush(g); return g; }});
}

// ---- Tampines Mall, 4 Tampines Central 5 (sgtampinesmall): OSM w166194030 "Tampines Mall" (4 levels); the app draws only two corner pieces
// (w320763916 / w320763917, 0-23.7 m). Estimates: the whole outline at 23.7 m (the pieces' top), facade (light cladding, glass ribbons,
// vertical fins), the corner blocks a shade darker, roof plant. Night: lit windows.
{
const C0 = pcen(D.tm.B[0].r), [M] = PD('tm', C0), K1 = PBT(M.p, 13.2, 23.7, 0), K2 = PBT(M.p, 13.2, 23.7, 1);
K50('sgtampinesmall', '淡滨尼广场', 'Tampines Mall', D.tm.A, C0, {r:rOf([M.r]) + 3, h:26, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e6e2d8', 0.5), W2 = STs('#9aa2a6', 0.45), GL = GLs('#3d5563', 4.6, 2.6), W3 = STs('#c7c2b6', 0.5);
  mall50(B, M.r, 0, 23.7, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.4, par:1.0, fb:8});
  for (const K of [K1, K2]) if (K){ wallP(B.p(W3), offP(K.r, -0.2), 5.6, 25.2); capP(B.p(ROOF50), offP(K.r, -0.2), 25.2); bandAtP(B.p(GL), offP(K.r, -0.2), 9, 10, 0.06); }
  plantP(B, scP(M.r, 0.45), 23.7, 0.4, 3);
  B.flush(g); return g; }});
}

// ---- Century Square, 2 Tampines Central 5 (sgcenturysq): OSM w166194031 "Century Square" (5 levels; app 17.7 m). Estimates: facade (light
// cladding with glass ribbons and a glazed corner), the roof plant (the satellite view shows a red-tiled plant enclosure and a domed
// skylight on the roof). Night: lit windows.
{
const C0 = pcen(D.cs.B[0].r), [M] = PD('cs', C0), P = M.r;
K50('sgcenturysq', '世纪广场', 'Century Square', D.cs.A, C0, {r:rOf([P]) + 3, h:22, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ecebe6', 0.5), W2 = STs('#7f8b92', 0.45), GL = GLs('#3e5868', 4.2, 2.6);
  mall50(B, P, 0, 17.7, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.45, par:1.0, fb:6});
  const c = pcen(P); latheP(B.p({c:'#9fb4bd', m:0, lk:0.85, glow:'#fff0d0', gk:0.3}), [[7, 17.7], [6.6, 19.2], [4.8, 20.6], [0.01, 21.4]], c[0] + 6, c[1] - 6, 18);
  blkP(B, rectA(c[0] - 14, c[1] - 10, 6, 5, edgeAng(P, 0)), 17.7, 20.5, STs('#b5573f', 0.4), STs('#b5573f', 0.4));
  B.flush(g); return g; }});
}

// ---- Tampines 1, 10 Tampines Central 1 (sgtampines1): OSM w166194476 "Tampines 1" (6 levels; app 21 m). Estimates: the glass facade with
// vertical fins on the street fronts, planted roof terraces and rooftop trees (satellite view), colours. Night: lit windows.
{
const C0 = pcen(D.t1.B[0].r), [M] = PD('t1', C0), P = M.r;
K50('sgtampines1', 'Tampines 1', 'Tampines 1', D.t1.A, C0, {r:rOf([P]) + 3, h:24, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#d9dcdc', 0.5), GL = GLs('#40606e', 4.2, 2.6), FIN = STs('#f0f0ec', 0.6);
  foundP(B.p(FOUND50), P); shopP(B, P, 5.2, 0.8, 5.2, 1.8, W);
  wallP(B.p(GL), P, 5.6, 21); capP(B.p(ROOF50), P, 21); finsP(B.p(FIN), P, 5.6, 21.6, 2.4, 0.8, 0.22); bandAtP(B.p(W), P, 12.8, 0.8, 0.1);
  wallP(B.p(W), offP(P, -0.1), 21, 22.2); capP(B.p(GRN50), offP(P, 3), 21.1);
  for (const [x, z] of alongP(offP(P, 6), 9)) if (R() < 0.6) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 21.2, z, 0.8, R);
  B.flush(g); return g; }});
}

// ---- Tampines Round Market & Food Centre, 137 Tampines Street 11 (sgtampinesrm): OSM w101682936 "Round Market & Food Centre" (1 level;
// app 4.1 m) - a round building round a central courtyard; the satellite view shows its roof stepping up in concentric rings towards the
// courtyard (outer radius ~38 m, courtyard ~12 m). Estimates: ring tier heights (4.1 / 5.6 / 7.0 m), the clerestory bands, colours.
// Night: lit stalls.
{
const C0 = pcen(D.trm.B[0].r), [M] = PD('trm', C0), P = M.r;
K50('sgtampinesrm', '淡滨尼圆形巴刹', 'Tampines Round Market & Food Centre', D.trm.A, C0, {r:rOf([P]) + 2, h:8, lt:{m:1, c:'#fff0d0', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const RF = STs('#cbb48c', 0.45), RF2 = STs('#b9a27a', 0.45), W = STs('#ece6d8', 0.5), GL = {c:'#5d5246', m:0, lk:0.5, glow:'#ffe2a8', gk:0.6}, POST = STs('#d8d2c4', 0.5);
  const R0 = Math.sqrt(areaP(P)/PI), n = 48, ring = r => ringPts(0, 0, r, n, 0);
  foundP(B.p(FOUND50), P);
  for (let i = 0; i < n; i++){ const a = i/n*TAU; segP(B.p(POST), [Math.cos(a)*(R0 - 1.0), 0.3, Math.sin(a)*(R0 - 1.0)], [Math.cos(a)*(R0 - 1.0), 3.6, Math.sin(a)*(R0 - 1.0)], 0.18, 4); }
  wallP(B.p(GL), ring(R0 - 4), 0.3, 3.3);
  const T = [[R0, 3.6, 4.1], [R0 - 9, 5.0, 5.6], [R0 - 17, 6.4, 7.0]];
  for (let k = 0; k < T.length; k++){ const [ro, y0, y1] = T[k], ri = k < T.length - 1 ? T[k + 1][0] : 12;
    wallP(B.p(RF2), ring(ro), y0, y1); ringCapP(B.p(k % 2 ? RF2 : RF), ring(ro), ring(ri), y1);
    if (k > 0) wallP(B.p(GL), ring(ro), T[k - 1][2], y0); }
  wallP(B.p(W), ring(12), 0.3, 7.0); capP(B.p(GRN50), ring(11.6), 0.35);
  B.flush(g); return g; }});
}

// ---- Changi General Hospital, 2 Simei Street 3 (sgcgh): OSM w320764872 (hospital, 4 levels; app 14.4 m) inside the OSM hospital area
// w34403524 "Changi General Hospital"; the cross-shaped ward tower of four octagonal wings is the OSM building:part w320764873 (levels 9,
// min level 4: not in the app data) - the satellite view confirms the four-winged tower on the podium. Estimates: tower top 32.4 m (five
// storeys of 3.6 m over the podium), facade (white walls, blue-grey window ribbons), the wings' roof plant. Night: lit windows.
{
const C0 = pcen(D.cgh.B[0].r), L = PD('cgh', C0), M = L[0].r, T = L[1].r;
K50('sgcgh', '樟宜综合医院', 'Changi General Hospital', D.cgh.A, C0, {r:rOf([M]) + 3, h:36, lt:{m:1, c:'#fff4e0', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#efece4', 0.55), W2 = STs('#b9b6ac', 0.45), GL = GLs('#41606e', 3.6, 2.2), GRN = GRN50;
  mall50(B, M, 0, 14.4, {wall:W, wall2:W2, gl:GL, fh:3.6, gk:0.5, par:1.0, fin:false});
  capP(B.p(GRN), offP(M, 5), 14.5);
  wallP(B.p(W), T, 14.4, 32.4); capP(B.p(ROOF50), T, 32.4); ribP(B.p(GL), T, 15.4, 32, 3.6, 1.6, 0.05);
  ledgeP(B.p(W2), T, 18.0, 32.4, 3.6, 0.6, 0.2); wallP(B.p(W), offP(T, -0.1), 32.4, 33.6);
  for (const c of [[45, -3], [42, 42], [-32, 37], [-28, -9]]) blkP(B, rectA(c[0] - C0[0], c[1] - C0[1], 6, 4, 0.1), 32.4, 34.8, MECH50, ROOF50);
  B.flush(g); return g; }});
}

// ---- Eastpoint Mall, 3 Simei Street 6 (sgeastpoint): OSM w46821373 "East Point" (6 levels, height 50 m in OSM). The satellite view shows
// a large white ribbed dome (about 38 m across) over the middle of the roof. Estimates: the block's roof at 33 m (six levels), the dome
// rising to the OSM height of 50 m, rib count, facade. Night: lit windows, the dome glowing softly.
{
const C0 = pcen(D.ep.B[0].r), [M] = PD('ep', C0), P = M.r;
const dc = [-1 - C0[0], 0 - C0[1]];
K50('sgeastpoint', '东方广场', 'Eastpoint Mall', D.ep.A, C0, {r:rOf([P]) + 3, h:50, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e4e0d6', 0.5), W2 = STs('#8e9599', 0.45), GL = GLs('#3d5664', 5.0, 2.6), DOME = {c:'#f2f1ec', m:0, lk:0.7, glow:'#fff4dc', gk:0.35}, RIB = STs('#d6d4cc', 0.5);
  mall50(B, P, 0, 33, {wall:W, wall2:W2, gl:GL, fh:5.0, gk:0.4, par:1.0, fb:8});
  const r = 19, n = 24; latheP(B.p(W), [[r + 0.6, 33], [r + 0.6, 34.5], [r, 34.5]], dc[0], dc[1], 32);
  const prof = []; for (let j = 0; j <= 8; j++){ const t = j/8; prof.push([r*Math.cos(t*HP), 34.5 + 15.5*Math.sin(t*HP)]); } prof[8][0] = 0.01;
  latheP(B.p(DOME), prof, dc[0], dc[1], n);
  for (let i = 0; i < n; i++){ const a = i/n*TAU; for (let j = 0; j < 8; j++){ const p = prof[j], q = prof[j + 1]; segP(B.p(RIB), [dc[0] + Math.cos(a)*(p[0] + 0.1), p[1], dc[1] + Math.sin(a)*(p[0] + 0.1)], [dc[0] + Math.cos(a)*(q[0] + 0.1), q[1], dc[1] + Math.sin(a)*(q[0] + 0.1)], 0.15, 4); } }
  plainX(B, 'ep', C0);
  B.flush(g); return g; }});
}

// ---- Changi City Point, 5 Changi Business Park Central 1 (sgchangicitypt): OSM w830592799 "Changi City Point" (app 20.4 m). The satellite
// view shows a planted roof with a curving open court and pools in the middle; the app pieces under its hull (incl. the Dorsett hotel
// block w397426412, 20.2 m) are rebuilt plainly. Estimates: facade, roof garden layout. Night: lit windows.
{
const C0 = pcen(D.ccp.B[0].r), [M] = PD('ccp', C0), P = M.r;
K50('sgchangicitypt', '樟宜城点', 'Changi City Point', D.ccp.A, C0, {r:rOf([P]) + 3, h:23, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#e8e6df', 0.5), W2 = STs('#8b969b', 0.45), GL = GLs('#3d5866', 4.6, 2.6);
  mall50(B, P, 0, 20.4, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.4, par:1.0, fb:8});
  capP(B.p(GRN50), offP(P, 4), 20.5);
  for (const [x, z] of alongP(offP(P, 8), 10)) if (R() < 0.5) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 20.6, z, 0.8, R);
  plainX(B, 'ccp', C0);
  B.flush(g); return g; }});
}

// ---- Changi Prison Gate, Wall and Turrets - the preserved monument on Upper Changi Road North (sgchangiprison; national monument): the
// entrance gate and a 180 m stretch of the 1936 prison wall (over 6 m high, steel and concrete), gazetted as Singapore's 72nd National
// Monument in 2016 (Roots.sg NHB, which gives 1.356417, 103.969628; URA). Only the monument as a passer-by sees it from the forecourt is
// modelled - nothing of the working prison complex. Placement: the gate sits at the NHB point, where the satellite view shows the gate
// projecting from the wall behind a symmetric chevron lawn; the wall face is traced on the satellite view (straight, running 14 deg west
// of south). Form from a 2016 Straits Times photo: two tall white cylinders flanking a grey double-leaf steel gate under a white stepped
// entablature, small ribbed domes on the cylinders; the wall in weathered grey concrete. Estimates: wall height 6.5 m, the 180 m laid
// centred on the gate (the ends' positions are not verified), gate dimensions. The two corner turrets are NOT modelled: their form and
// exact positions could not be verified. No text or signs. Night: soft floodlight.
{
const A0 = [1.356417, 103.969628], C0 = [-5.0, 0];
const dir = [-0.252, 0.968], nrm = [-0.968, -0.252];      // wall direction (north to south) and its outward normal (west, to the forecourt)
K50('sgchangiprison', '樟宜监狱大门与围墙', 'Changi Prison Gate and Wall', A0, C0, {r:93, h:13, lt:{m:0, c:'#fff2dc', k:0.35}, build(){
  const g = new THREE.Group(), B = mkB();
  const CON = STs('#8d8c86', 0.3), CON2 = STs('#77766f', 0.3), WH = STs('#f1efe9', 0.6), STL = {c:'#9aa0a2', m:0, lk:0.55}, STL2 = STs('#7d8386', 0.4);
  const ang = Math.atan2(dir[1], dir[0]), f = frame(0, 0, ang);       // u along the wall (south +), v outward (v > 0 is the forecourt side)
  const HW = 90, YW = 6.5, T = 0.7;
  // wall: two runs either side of the gate opening (centre line through the gate), a slightly thicker coping, faint vertical joints
  for (const [a, b] of [[-HW, -5.4], [5.4, HW]]){
    bxF(B.p(CON), f, a, b, -5, YW, -T/2, T/2, true); bxF(B.p(CON2), f, a, b, YW, YW + 0.35, -T/2 - 0.15, T/2 + 0.15);
    for (let u = a + 3; u < b; u += 6) bxF(B.p(CON2), f, u - 0.04, u + 0.04, 0.2, YW, T/2, T/2 + 0.03); }
  // gate: two white cylinders, the steel double-leaf gate between them, white entablature with a stepped top, small ribbed domes
  for (const s of [-1, 1]){ const c = f(s*4.1, 0, 0.2);
    latheP(B.p(WH), [[1.35, -5], [1.35, 10.2], [1.6, 10.4], [1.6, 10.9], [1.2, 11.0]], c[0], c[2], 18);
    latheP(B.p(WH), [[1.2, 11.0], [1.15, 11.6], [0.85, 12.2], [0.4, 12.55], [0.01, 12.6]], c[0], c[2], 12);
    for (let k = 0; k < 12; k++){ const a = k/12*TAU; segP(B.p(WH), [c[0] + Math.cos(a)*1.2, 11.0, c[2] + Math.sin(a)*1.2], [c[0] + Math.cos(a)*0.35, 12.5, c[2] + Math.sin(a)*0.35], 0.05, 3); }
    segP(B.p(STL2), [c[0], 12.6, c[2]], [c[0], 13.2, c[2]], 0.04, 4); }
  bxF(B.p(WH), f, -4.1, 4.1, 7.6, 9.4, -1.0, 1.4); bxF(B.p(WH), f, -4.6, 4.6, 9.4, 9.9, -1.3, 1.7); bxF(B.p(WH), f, -3.4, 3.4, 9.9, 10.5, -0.9, 1.3);
  bxF(B.p(WH), f, -2.75, -2.4, 0, 7.6, -0.6, 1.0); bxF(B.p(WH), f, 2.4, 2.75, 0, 7.6, -0.6, 1.0);
  bxF(B.p(STL), f, -2.4, 0, 0.2, 7.6, 0.25, 0.45); bxF(B.p(STL), f, 0, 2.4, 0.2, 7.6, 0.25, 0.45);
  for (let y = 1.2; y < 7.5; y += 1.25) bxF(B.p(STL2), f, -2.35, 2.35, y, y + 0.08, 0.45, 0.5);
  for (const u of [-1.2, 1.2]) bxF(B.p(STL2), f, u - 0.03, u + 0.03, 0.2, 7.6, 0.45, 0.5);
  bxF(B.p(STL2), f, -0.04, 0.04, 0.2, 7.6, 0.44, 0.52);
  B.flush(g); return g; }});
}
