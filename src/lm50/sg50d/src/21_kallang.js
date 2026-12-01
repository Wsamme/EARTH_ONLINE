// ================= Kallang, Boon Keng, Geylang and Joo Chiat (medium detail on the real OSM plans) =================

// ---- ICA Building, 10 Kallang Road (sgica): OSM w172029078 "Immigration and Checkpoints Authority Building"; parts w775440656 (4 levels,
// app 0-13.8 m), w439271879 (level 5, 13.2-17.1 m) and w439271884 (levels 5-9, 16.5-30.3 m). Heights = data; materials and colours
// estimated (light grey cladding, blue-grey glass).
{
const C0 = pcen(D.ica.B[0].r), [M] = PD('ica', C0), Pb = PO(M.p, 'w775440656').r, Pm = PO(M.p, 'w439271879').r, Pt = PO(M.p, 'w439271884').r;
K50('sgica', '移民与关卡局大厦', 'ICA Building', D.ica.A, C0, {r:rOf([M.r]), h:33, lt:{m:1, c:'#eef4ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d3d3cd', 0.3), W2 = STs('#a9aaa6', 0.25), GL = GLs('#4b5d6a', 3.45, 2.2), GLL = {c:'#3d4b55', m:0, glow:'#ffe4b8', gk:0.8};
  foundP(B.p(FOUND50), Pb); lobby50(B, Pb, 0.3, 4.6, 1.2); capP(B.p(ROOF50), offP(Pb, 1.2), 4.6);
  wallP(B.p(W), Pb, 4.6, 13.8); capP(B.p(ROOF50), Pb, 13.8); ribP(B.p(GL), Pb, 6.0, 13.4, 3.45, 1.6, 0.05); bandAtP(B.p(W2), Pb, 13.0, 0.8, 0.15);
  wallP(B.p(W2), Pm, 13.8, 17.1); capP(B.p(ROOF50), Pm, 17.1); ribP(B.p(GLL), Pm, 14.4, 16.6, 3.3, 1.6, 0.05);
  tw50(B, Pt, 17.1, 30.3, {sty:'rib', gl:GL, fr:W, fh:3.45, sh:1.3, bay:1.8, mul:W2, par:1.4});
  plantP(B, Pt, 30.3, 0.35, 2.6);
  B.flush(g); return g; }});
}
// ---- Kwong Wai Shiu Hospital, 705 Serangoon Road (sgkwongwaishiu): charitable hospital (OSM amenity=hospital w464928931 "Kwong Wai Shiu
// Hospital"). Anchor corrected: the target row sat on w735013998, a one-storey retail block with a grass roof under the Towner Road HDB
// estate 100 m east of the campus; the key now stands on the campus (corrected refs SC/lm50/sg50d/ref_sg50d_1.json): the 12-level ward
// block (OSM w464928934, app 40.8 m), the 3-storey 1960 block on Serangoon Road (OSM w439336837, start_date 1960), the two single-storey
// 1958 wards (w439336822, w439336826) and the small links / service blocks the app draws between them (data heights).
// Estimates: colours (white render, grey-blue glass, red-brown tiled roofs on the 1958 wards), window rhythm.
{
const C0 = [0, 0], L = PD('kws', C0), [WB, FB, W1, W2] = L;
K50('sgkwongwaishiu', '广惠肇留医院', 'Kwong Wai Shiu Hospital', D.kws.A, C0, {r:rOf(L.map(b => b.r)), h:44, lt:{m:1, c:'#fff2dc', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ecebe6', 0.35), WT = STs('#c9c6bd', 0.3), GL = GLs('#4f6270', 3.4, 2.2), WIN = {c:'#3e4a52', m:0, glow:'#ffe2b8', gk:0.7}, TILE = '#9a5a44';
  // the 12-level ward block: slab with balcony ledges and window ribbons, plant on the roof
  foundP(B.p(FOUND50), WB.r); lobby50(B, WB.r, 0.3, 4.2, 1.0); capP(B.p(ROOF50), offP(WB.r, 1.0), 4.2);
  slab50(B, WB.r, 4.2, 40.8, {wall:W, gl:GL, ledge:WT, fh:3.05, ld:0.7});
  plantP(B, WB.r, 40.8, 0.25, 2.8);
  // the 1960 front block on Serangoon Road: three storeys with punched windows and a parapet
  foundP(B.p(FOUND50), FB.r); low50(B, FB.r, 0.3, 11.1, {wall:W, gl:WIN, fh:3.6, par:0.9, bay:3.0, ww:1.6, wh:1.8}); bandAtP(B.p(WT), FB.r, 3.7, 0.4, 0.12);
  // 1958 single-storey wards: low walls, hipped tile roofs
  for (const w of [W1, W2]){ foundP(B.p(FOUND50), w.r); wallP(B.p(W), w.r, 0.3, 3.7); winP(B, w.r, 0.6, 3.6, 3.1, 3.0, 1.4, 1.6, WIN, {minL:4});
    const E = edgesF(w.r).sort((a, c) => c.L - a.L), c = pcen(w.r), f = frame(c[0], c[1], E[0].ang), loc = w.r.map(p => f.L(p[0], p[1]));
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    hipF(B.p(TILE), f, u0, u1, v0, v1, 3.7, 2.6, 0.6); }
  // links and service blocks
  for (const b of L.slice(4)){ foundP(B.p(FOUND50), b.r); wallP(B.p(WT), b.r, 0.3, b.h); capP(B.p(ROOF50), b.r, b.h); }
  B.flush(g); return g; }});
}
// ---- Sri Sivan Temple, 24 Geylang East Avenue 2 (sgsrisivan): anchor confirmed - the unnamed OSM building=temple w683687914 and the
// L-shaped building=temple w683687913 both lie inside the named OSM place of worship w46928505 "Sri Sivan Temple" (religion hindu).
// App heights 14.2 / 10.9 m (estimates). Not verified (estimates): the rounded main hall with a stepped tower over the sanctum, the
// entrance tower, colours (cream walls, coloured tiers), the hipped roof of the L-wing. Buildings only, no figures.
{
const C0 = pcen(D.siv.B[0].r), L = PD('siv', C0), [MH, LW] = L;
K50('sgsrisivan', '斯里湿婆庙', 'Sri Sivan Temple', D.siv.A, C0, {r:rOf(L.map(b => b.r)), h:24, lt:{m:0, c:'#fff0d6', k:0.7, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), V = mkV();
  const WALL = {c:'#f1e6cf', m:0, lk:0.6}, RED = '#b8453a', ROOF = '#b9ae9a', TILE = '#8f5d4a', WIN = {c:'#3e3f44', m:0, glow:'#ffdca6', gk:0.8}, GOLD = '#d8b04a';
  foundP(B.p(FOUND50), MH.r); wallP(B.p(WALL), MH.r, 0.3, 9.0); capP(B.p(ROOF), MH.r, 9.0); bandAtP(B.p(RED), MH.r, 8.2, 0.8, 0.1);
  winP(B, MH.r, 1.2, 8.0, 6.8, 3.4, 1.0, 3.6, WIN, {minL:2.5});
  for (const [x, z, a] of alongP(MH.r, 1.3)) boxP(B.p(WALL), 0.5, 0.7, 0.35, x, 9.0, z, -a);
  // the stepped tower (vimanam) over the sanctum at the hall's centre, dome cap and finial
  const c = pcen(MH.r), tier = ['#e8d7b0', '#d9a25a', '#c96b4a', '#7aa0b8', '#e6c46a']; let a = 9.0, y = 9.0;
  for (let i = 0; i < 5; i++){ const a1 = a*0.8, h = 2.0; vAdd(V, tier[i], o => frustP(o, c[0], c[1], a, a, a1, a1, y, h)); y += h; a = a1; }
  latheP(B.p('#d9a25a'), [[a*0.72, y], [a*0.76, y + 1.0], [a*0.5, y + 2.0], [0.15, y + 2.6]], c[0], c[1], 8, PI/4);
  latheP(B.p(GOLD), [[0.2, y + 2.6], [0.26, y + 3.1], [0.02, y + 3.9]], c[0], c[1], 6);
  // the L-wing: two storeys, hipped tiled roofs over each arm
  foundP(B.p(FOUND50), LW.r); wallP(B.p(WALL), LW.r, 0.3, 7.4); capP(B.p(ROOF50), LW.r, 7.4); winP(B, LW.r, 1.0, 7.0, 3.3, 3.2, 1.2, 1.7, WIN, {minL:4});
  bandAtP(B.p(RED), LW.r, 6.9, 0.5, 0.08);
  for (const Q of [[[-21.0, 7.7], [-17.5, -17.8], [-26.3, -20.1], [-30.5, 1.2]], [[-17.5, -17.8], [12.5, -24.3], [10.7, -34.3], [-19.3, -28.6], [-25.8, -25.6]]]){
    const R = shP(Q, C0[0], C0[1]), E = edgesF(R).sort((p, q) => q.L - p.L), cc = pcen(R), f = frame(cc[0], cc[1], E[0].ang), loc = R.map(p => f.L(p[0], p[1]));
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    hipF(B.p(TILE), f, u0 + 0.5, u1 - 0.5, v0 + 0.5, v1 - 0.5, 7.4, 3.2, 0.3); }
  vFlush(g, V, {lk:0.5}); B.flush(g); return g; }});
}
// ---- Masjid Khalid, 130 Joo Chiat Road (sgmasjidkhalid): first completed 1917, rebuilt 1998-99, renovated 2019-23 (reopened 13 Jan 2023)
// with a modern annex towards Onan Road; Malay architectural style "with a cupola atop a tiered roof" (Wikipedia). Plan OSM w308900485
// (app 11.1 m). Estimates: wall height, two roof tiers, cupola size, colours (white walls, dark green roof, gilded finial); the
// 1999-2017 minaret is gone and is not modelled; the annex is not separated in the data.
{
const C0 = pcen(D.khal.B[0].r), [M] = PD('khal', C0), P = M.r;
K50('sgmasjidkhalid', '哈立德回教堂', 'Masjid Khalid', D.khal.A, C0, {r:rOf([P]), h:20, lt:{m:0, c:'#effff2', k:0.65, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WALL = {c:'#f3f1ea', m:0, lk:0.6}, TRIM = {c:'#d8d2c0', m:0, lk:0.5}, ROOF = '#3f5e48', ROOF2 = '#4c6e55', WIN = {c:'#3c4448', m:0, glow:'#ffe3b0', gk:0.8}, GOLD = {c:'#d6b04c', m:0, glow:'#ffd27a', gk:0.3};
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 7.6); capP(B.p(ROOF50), P, 7.6); bandAtP(B.p(TRIM), P, 7.0, 0.6, 0.15);
  winP(B, P, 1.0, 7.0, 6.0, 2.6, 1.2, 3.8, WIN, {minL:2.8});
  // tiered roof over the prayer hall (the plan's main rectangle) with a cupola on top
  const E = edgesF(P).sort((a, b) => b.L - a.L), c = pcen(P), f = frame(c[0], c[1], E[0].ang), loc = P.map(p => f.L(p[0], p[1]));
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const hu = (u1 - u0)/2 - 2.5, hv = (v1 - v0)/2 - 2.5, um = (u0 + u1)/2, vm = (v0 + v1)/2;
  hipF(B.p(ROOF), f, um - hu, um + hu, vm - hv, vm + hv, 7.6, 2.4, 0.8);
  bxF(B.p(WALL), f, um - hu*0.55, um + hu*0.55, 8.2, 10.4, vm - hv*0.55, vm + hv*0.55);
  for (const s of [-1, 1]) for (let k = -2; k <= 2; k++){ const F = (t, y, w) => f(um + k*hu*0.2 + t, y, vm + s*(hv*0.55 + (w || 0))); shapeP(B.p(WIN), rectO(-0.4, 0.4, 8.6, 9.9), F, 0.05); }
  hipF(B.p(ROOF2), f, um - hu*0.55, um + hu*0.55, vm - hv*0.55, vm + hv*0.55, 10.4, 2.2, 0.6);
  const cp = f(um, 0, vm), Y = 10.4 + 2.2*0.7;
  latheP(B.p(WALL), [[1.6, Y], [1.6, Y + 1.6]], cp[0], cp[2], 8, PI/8); latheP(B.p(TRIM), [[1.85, Y + 1.6], [1.85, Y + 1.9]], cp[0], cp[2], 8, PI/8);
  const dm = []; for (let i = 0; i <= 8; i++){ const t = i/8*HP; dm.push([1.75*Math.cos(t)*(1 + 0.12*Math.sin(t*2)), Y + 1.9 + 2.2*Math.sin(t)]); } latheP(B.p(ROOF2), dm, cp[0], cp[2], 12);
  latheP(B.p(GOLD), [[0.12, Y + 4.0], [0.2, Y + 4.4], [0.03, Y + 5.2]], cp[0], cp[2], 6);
  { const p = [cp[0], Y + 5.25, cp[2]]; shapeP(B.p(GOLD), CRES.map(q => [q[0]*0.8, q[1]*0.8 + Y + 5.7]), fA(p[0], p[2], E[0].ang), 0); }
  B.flush(g); return g; }});
}
