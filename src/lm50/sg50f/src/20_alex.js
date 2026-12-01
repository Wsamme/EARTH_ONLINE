// ================= Alexandra, Labrador, Telok Blangah, Queenstown and Redhill (medium detail) =================

// ---- Labrador Tower, Pasir Panjang Road (sglabradortower): 183 m, 34 floors, 2024 (Wikipedia list). Plan: OSM w1180610989 "Labrador Tower"
// (a 61 x 40 m rectangle; the app's 52.7 m top is the old data). The satellite view (oblique) shows dark bronze-tinted glass crossed by light
// horizontal louvre bands on every storey, a recessed vertical slot dividing the long faces, a light grid-framed end face to the north-east
// and planted terraces at that corner. Estimates: lobby height, storey rhythm (34 floors in ~165 m of shaft), slot position, terrace levels,
// the crown. Night: lit windows + crown.
{
const C0 = pcen(D.lt.B[0].r), [M] = PD('lt', C0);
K50('sglabradortower', '拉柏多大厦', 'Labrador Tower', D.lt.A, C0, {r:rOf([M.r]) + 2, h:183, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const GL = GLs('#3e3a36', 4.85, 2.6), LV = STs('#c9c6bf', 0.6), FR = STs('#d9dde0', 0.6), GLe = GLs('#56656c', 4.85, 2.2), SLOT = STs('#2a2a2a', 0.3);
  const Y0 = 12, YT = 172, FH = (YT - Y0)/33;
  baseP(B, P, Y0); lobby50(B, P, 0.3, Y0, 0.8); bandAtP(B.p(FR), P, Y0 - 0.6, 1.2, 0.2);
  const E = edgesF(P), longI = E.map((e, i) => [e.L, i]).sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]);
  E.forEach((e, i) => { const col = longI.includes(i) ? GL : GLe; quadP(B.p(col), [e.a[0], Y0, e.a[1]], [e.b[0], Y0, e.b[1]], [e.b[0], YT, e.b[1]], [e.a[0], YT, e.a[1]]);
    // louvre band per storey (long faces), a grid frame on the short faces
    for (let y = Y0 + FH*0.5; y < YT - 0.5; y += FH) slabP(B.p(LV), rectO(0, e.L, y, y + 0.35), e.F, 0, longI.includes(i) ? 0.7 : 0.3);
    if (!longI.includes(i)) for (let k = 1; k < 8; k++) slabP(B.p(FR), rectO(k*e.L/8 - 0.25, k*e.L/8 + 0.25, Y0, YT), e.F, 0, 0.4);
    else slabP(B.p(SLOT), rectO(e.L*0.55 - 1.2, e.L*0.55 + 1.2, Y0, YT), e.F, 0.05, 0.2); });
  capP(B.p(ROOF50), P, YT);
  // planted corner terraces every ~8 storeys (north-east corner)
  const ne = P.reduce((m, p) => (p[0] - p[1] > m[0] - m[1] ? p : m), P[0]);
  for (let y = Y0 + FH*6; y < YT - 10; y += FH*8){ capP(B.p(GRN50), ringPts(ne[0] - Math.sign(ne[0])*3, ne[1] - Math.sign(ne[1])*3, 2.6, 6, 0), y + 0.3); }
  // crown: open frame round a set-back plant storey
  crown50(B, P, YT, 183, FR, 3.0); blkP(B, scP(P, 0.6), YT, 179, MECH50, ROOF50);
  lavP(B.p(LAV50), P, 183.2);
  B.flush(g); return g; }});
}

// ---- Commonwealth Towers, 1 Commonwealth Lane (sgcwtowers + sgcwtowers_b): Tower A / Tower B, 161 m, 43 floors, 2017 (Wikipedia list).
// Plans: the unnamed OSM ways w655200036 and w655200035 (both residential condominium, 43 levels, building:colour #3C3C40, concrete) inside
// the OSM landuse w419641155 "Commonwealth Towers" - anchor confirmed; the app splits each tower into pieces (top 143.1 m). One key per tower
// (66 m apart) so neither hull covers the ground between. Estimates: balcony ledges, glass ribbons, crown screen. Night: lit windows.
{
const C0 = pcen(D.cw.B[0].r), L = PD('cw', C0);
for (const [i, key, def] of [[0, 'sgcwtowers', {}], [1, 'sgcwtowers_b', {label:false}]]){
  const P0 = L[i].r, C1 = pcen(P0), P = shP(P0, C1[0], C1[1]), C = [C0[0] + C1[0], C0[1] + C1[1]];
  K50(key, '联邦大厦', 'Commonwealth Towers', D.cw.A, C, Object.assign({r:rOf([P]) + 2, h:161, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
    const g = new THREE.Group(), B = mkB();
    const W = STs('#45464b', 0.35), GL = GLs('#2c3640', 3.5, 1.8), LED = STs('#5a5c61', 0.4);
    baseP(B, P, 7);
    resT50(B, P, 7, 156, {wall:W, gl:GL, ledge:LED, fh:3.47, ld:0.9});
    // crown: a taller screen wall round the roof plant
    wallP(B.p(LED), offP(P, 0.8), 156, 161); plantP(B, P, 156, 0.4, 3.5); lavP(B.p(LAV50), [P[0], P[12]], 161.2);
    B.flush(g); return g; }}, def));
}
}

// ---- The Alkaff Mansion, Telok Blangah Green (sgalkaffmansion): early-20th-century colonial bungalow, built around 1918 (Wikipedia: "around
// 1918"; conserved 2005; turrets and terrace kept). Plan: OSM w54032319. The satellite view shows terracotta tiled hip roofs over a main block
// and a rounded / polygonal bay on its south side, and a lower flat-roofed service wing on the north-east. Estimates: two storeys, wall and
// eaves heights, the arcaded verandah rhythm, the turret form. Night: warm floodlight.
{
const C0 = pcen(D.akm.B[0].r), [M] = PD('akm', C0);
K50('sgalkaffmansion', '阿卡夫大厦', 'The Alkaff Mansion', D.akm.A, C0, {r:rOf([M.r]) + 2, h:14, lt:{m:0, c:'#fff0d8', k:0.6, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f1ece0', 0.6), TR = STs('#d9cfbd', 0.5), RF = {c:'#a5543a', m:0, lk:0.25}, GL = GLs('#3b3a34', 3.6, 1.6), DK = STs('#6b5a48', 0.3);
  // main block (west part of the plan) and the service wing (north-east)
  const MAIN = shP([[-27.7, -6.2], [-28.4, 2.8], [-19.4, 3.3], [-19.4, 17], [-6.2, 20.5], [-0.4, 16.5], [0.8, 4], [0.9, -5.3]], C0[0], C0[1]);
  const WING = shP([[11.6, -19.7], [28.3, -19.2], [27.1, -6.7], [21.8, -7.2], [21.0, -3.7], [10.3, -5]], C0[0], C0[1]);
  const TER = shP([[0.9, -5.3], [10.3, -5], [21.0, -3.7], [18.8, 5.8], [0.8, 4]], C0[0], C0[1]);
  const tc = [-9 - C0[0], 11 - C0[1]], TUR0 = ringPts(tc[0], tc[1], 6.4, 8, PI/8);
  foundP(B.p(FOUND50), MAIN); foundP(B.p(FOUND50), WING); foundP(B.p(FOUND50), TER); deepF(B, MAIN); deepF(B, WING); deepF(B, TER); deepF(B, TUR0);
  wallP(B.p(W), MAIN, 0.3, 8.6); capP(B.p(W), MAIN, 8.6);
  bandAtP(B.p(TR), MAIN, 4.1, 0.45, 0.15); bandAtP(B.p(TR), MAIN, 0.3, 0.8, 0.12);
  // arcaded verandah: round arches on both storeys, every ~3.2 m
  for (const e of edgesF(MAIN)){ if (e.L < 3) continue; const n = Math.max(1, Math.round(e.L/3.2)), bw = e.L/n;
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*bw; shapeP(B.p(DK), mv(rArchO(bw*0.32, 3.0, 6), u, 0.6), e.F, 0.05); shapeP(B.p(GL), mv(rArchO(bw*0.3, 2.8, 6), u, 4.8), e.F, 0.05); } }
  // hip roof over the main block's west rectangle and a polygonal bay with a pyramidal roof on the south side
  const X = obb50(shP([[-27.7, -6.2], [-28.4, 2.8], [0.8, 4], [0.9, -5.3]], C0[0], C0[1])); hip50(B.p(RF), X.f, X.u0, X.u1, X.v0, X.v1, 8.6, 4.2, 1.0);
  const Y = obb50(shP([[-19.4, 3.3], [-19.4, 17], [-0.4, 16.5], [0.8, 4]], C0[0], C0[1])); hip50(B.p(RF), Y.f, Y.u0, Y.u1, Y.v0, Y.v1, 8.6, 4.0, 0.9);
  const TUR = TUR0;
  wallP(B.p(W), TUR, 0.3, 9.2); capP(B.p(W), TUR, 9.2); bandAtP(B.p(TR), TUR, 4.1, 0.45, 0.15);
  for (const e of edgesF(TUR)) { shapeP(B.p(DK), mv(rArchO(1.2, 3.0, 6), e.L/2, 0.6), e.F, 0.05); shapeP(B.p(GL), mv(rArchO(1.1, 2.8, 6), e.L/2, 4.9), e.F, 0.05); }
  latheP(B.p(RF), [[7.6, 9.2], [0.05, 14.0]], tc[0], tc[1], 8, PI/8);
  // north-east service wing: single storey, flat roof with parapet; terrace platform with a balustrade between
  wallP(B.p(W), WING, 0.3, 4.6); capP(B.p(ROOF50), WING, 4.6); wallP(B.p(TR), offP(WING, -0.1), 4.6, 5.4);
  winP(B, WING, 0.9, 4.2, 4.0, 3.2, 1.4, 2.0, GL, {minL:3});
  wallP(B.p(TR), TER, 0.3, 1.2); capP(B.p(STs('#c9bfae', 0.4)), TER, 1.2); wallP(B.p(W), offP(TER, 0.15), 1.2, 2.1);
  B.flush(g); return g; }});
}

// ---- Sri Ruthra Kaliamman Temple, 100 Depot Road (sgsriruthra): Dravidian-style Hindu temple; present building begun 27 Oct 1980 and
// consecrated 11 Sept 1983, with a separate four-storey annex (Wikipedia). Plan: OSM w453483296 (30.5 x 14.7 m). The satellite view shows a flat
// roof with a sculpted tower (vimana) over the west end and a sculpted entrance tower on the Depot Road (east) side. The annex (OSM w453483301)
// is left to the app. Estimates: wall height, the tiers and heights of both towers, colours. Night: warm floodlight. No figures or text.
{
const C0 = pcen(D.srt.B[0].r), [M] = PD('srt', C0);
K50('sgsriruthra', '斯里鲁特拉卡里阿曼庙', 'Sri Ruthra Kaliamman Temple', D.srt.A, C0, {r:rOf([M.r]) + 2, h:16, lt:{m:0, c:'#ffe9c8', k:0.65, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const W = STs('#efe4cf', 0.55), T = STs('#d8b98a', 0.5), RD = STs('#a8473a', 0.35), FIN = {c:'#c9a24a', m:0, lk:0.6}, DR = STs('#5a3f2a', 0.3);
  foundP(B.p(FOUND50), P); deepF(B, P); wallP(B.p(W), P, 0.3, 6.5); capP(B.p(ROOF50), P, 6.5);
  // parapet with small pavilion-like merlons, red and white bands
  bandAtP(B.p(RD), P, 0.3, 0.9, 0.1); bandAtP(B.p(T), P, 5.6, 0.5, 0.15);
  for (const [x, z, a] of alongP(P, 2.2)) boxP(B.p(T), 0.7, 1.0, 0.7, x, 6.5, z, -a);
  const ang = edgeAng(P, 0), X = uvBox([P], 0, 0, ang), f = X.f;
  // doors along the long faces, main door on the east end
  for (const e of edgesF(P)) if (e.L > 20) for (let k = 1; k < 6; k++) shapeP(B.p(DR), rectO(k*e.L/6 - 0.7, k*e.L/6 + 0.7, 0.8, 3.4), e.F, 0.06);
  // entrance tower (east end) and the vimana over the sanctum (west end)
  const ue = X.u1 - 3.2, uw = X.u0 + 4.2, pe = f.P(ue, 0), pw = f.P(uw, 0);
  gopuram50(B, pe[0], pe[1], 2.6, 4.2, 6.5, 9.0, 4, ang + HP, W, T, FIN);
  gopuram50(B, pw[0], pw[1], 2.6, 2.6, 6.5, 7.0, 3, ang, W, T, FIN);
  B.flush(g); return g; }});
}

// ---- Artra, 1 Alexandra View (sgartra): 154 m, 44 floors, 2021 (Wikipedia list). Anchor confirmed: the unnamed OSM building w1114929421
// (2-storey retail podium, 6.4 m) and the tower w1114929420 (OSM part 43 levels from min_height 12) both lie in the OSM landuse w655288883
// "ARTRA", next to Redhill MRT. Estimates: podium / tower storey rhythm (44 floors in 142 m above the 12 m podium), balcony ledges, fins,
// crown. Night: lit windows.
{
const C0 = pcen(D.art.B[1].r), [POD, TW] = PD('art', C0);
K50('sgartra', 'Artra', 'Artra', D.art.A, C0, {r:rOf([POD.r, TW.r]) + 2, h:154, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e7e5df', 0.55), GL = GLs('#344652', 3.2, 2.0), LED = STs('#f2f1ec', 0.55), FIN = STs('#b9b5ab', 0.45), GLp = GLs('#3e5560', 3.6, 2.6);
  // podium: shops at the ground, a glass upper storey
  foundP(B.p(FOUND50), POD.r); shopP(B, POD.r, 3.6, 0.6, 3.6, 1.5); wallP(B.p(GLp), POD.r, 3.9, 6.4); capP(B.p(GRN50), POD.r, 6.4); bandAtP(B.p(W), POD.r, 6.0, 0.8, 0.1);
  // tower parts: the shaft (12 m - top) on its supports
  for (const q of TW.p){ if (q.b < 1) { foundP(B.p(FOUND50), q.r); wallP(B.p(W), q.r, 0.3, 12); capP(B.p(ROOF50), q.r, 12); continue; }
    const P = q.r; capDn(B.p(W), P, 12);
    resT50(B, P, 12, 149, {wall:W, gl:GL, ledge:LED, fh:3.13, ld:1.0, fin:FIN, fb:6.5});
    wallP(B.p(FIN), offP(P, 0.6), 149, 154); plantP(B, P, 149, 0.4, 3.0); lavP(B.p(LAV50), [P[0], P[9]], 154.2); }
  B.flush(g); return g; }});
}

// ---- Echelon, 95 Alexandra Road (sgechelon): Echelon Tower 1 / 2, 155 m, 42 floors, 2016 (Wikipedia list). Anchor: the unnamed OSM building
// w595428348 (app 38.3 m) between the two towers w425238611 and w595428349 (glass parts, building:colour #393A4A, 42 levels + a 43rd crown
// level), all in the OSM landuse w425238612 "Echelon" - anchor confirmed. The app piece between the towers (43.6 m, no OSM match) lies under the
// hull and is rebuilt plainly at its data height. Estimates: storey rhythm, ledges, crown, the middle block's facade. Night: lit windows.
{
const C0 = pcen(D.ech.B[0].r), [MID, T1, T2, X1] = PD('ech', C0);
K50('sgechelon', 'Echelon', 'Echelon', D.ech.A, C0, {r:rOf([MID.r, T1.r, T2.r, X1.r]) + 2, h:155, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#39404c', 3.5, 2.2), FR = STs('#5b6068', 0.4), LED = STs('#cfd0cc', 0.5), W = STs('#d8d6cf', 0.5);
  for (const T of [T1, T2]){
    const S = T.p.filter(q => q.t > 100 && q.b < 1)[0], CR = T.p.filter(q => q.b > 100)[0], P = (S || T).r;
    baseP(B, P, 7); resT50(B, P, 7, 150, {wall:FR, gl:GL, ledge:LED, fh:3.4, ld:0.8});
    if (CR){ wallP(B.p(GL), CR.r, 150, 155); capP(B.p(ROOF50), CR.r, 155); wallP(B.p(FR), offP(CR.r, -0.1), 155, 156.4); }
    lavP(B.p(LAV50), [P[0], P[7]], 156.5);
  }
  // the middle block and the rebuilt piece: plain residential slabs at their data heights
  for (const [Q, h] of [[MID.r, MID.h], [X1.r, X1.h]]){ foundP(B.p(FOUND50), Q); slab50(B, Q, 0.3, h, {wall:W, gl:GLs('#3e4b54', 3.2, 2.0), ledge:LED, fh:3.2}); }
  B.flush(g); return g; }});
}

// ---- ABC Brickworks Market & Food Centre, 6 Jalan Bukit Merah (sgabcmarket): OSM w52981440 (1 level; app 4.1 m). Estimates: the open sides,
// column grid, the double-pitched roof with a raised clerestory ridge (typical of the hawker centres of its era - form not verified).
// Night: warm interior glow.
{
const C0 = pcen(D.abc.B[0].r), [M] = PD('abc', C0);
K50('sgabcmarket', 'ABC红砖巴刹', 'ABC Brickworks Market & Food Centre', D.abc.A, C0, {r:rOf([M.r]) + 6, h:9, lt:{m:0, c:'#ffe6b8', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const COL = STs('#d9d2c2', 0.5), RF = {c:'#8f877c', m:0, lk:0.3}, RF2 = {c:'#b9a27f', m:0, lk:0.3}, IN = {c:'#4a4740', m:0, glow:'#ffd9a0', gk:0.6}, FL = STs('#bdb5a7', 0.4);
  foundP(B.p(FOUND50), P); capP(B.p(FL), P, 0.35);
  // the plan: a near-rectangular main hall and a triangular north wing
  const Q = shP([[-43.3, -7.8], [45.7, -16], [39.2, 29], [-49.8, 19]], C0[0], C0[1]), TRI = shP([[-43.3, -7.8], [0.9, -41], [15.2, -18.5]], C0[0], C0[1]);
  const X = obb50(Q), f = X.f;
  // columns on a grid, a low back-of-house core along the long axis
  for (let u = X.u0 + 2; u <= X.u1 - 1.9; u += 6) for (let v = X.v0 + 2; v <= X.v1 - 1.9; v += 6){ const p = f.P(u, v); if (inPolyS(offP(P, 1), p[0], p[1])) boxP(B.p(COL), 0.5, 4.6, 0.5, p[0], 0.3, p[1], -X.ang); }
  bxF(B.p(IN), f, X.u0 + 8, X.u1 - 8, 0.3, 3.2, -2.5, 2.5);
  // roofs: a hip over the main hall with a clerestory along the ridge; a low flat roof with a parapet over the north wing
  hipQ(B.p(RF), Q, 4.6, 2.4, 0.6);
  const Qc = [[0.3, -0.06], [0.7, -0.06], [0.7, 0.06], [0.3, 0.06]].map(([a, c]) => { const lerp2 = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)]; const top = lerp2(Q[0], Q[1], a), bot = lerp2(Q[3], Q[2], a); return lerp2(top, bot, 0.5 + c*2.5); });
  wallP(B.p(IN), Qc, 5.6, 7.2); hipQ(B.p(RF2), Qc, 7.2, 0.9, 0.5);
  wallP(B.p(COL), TRI, 0.3, 4.6); capP(B.p(RF), TRI, 4.6); wallP(B.p(COL), offP(TRI, -0.1), 4.6, 5.3);
  B.flush(g); return g; }});
}
