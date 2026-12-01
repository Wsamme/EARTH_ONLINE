// ================= Novena, Balestier and Toa Payoh (medium detail on the real OSM plans) =================
// Heights = app / OSM data (not verified); colours and materials from the OSM building:colour / building:material tags where given.

// ---- Tan Tock Seng Hospital, 11 Jalan Tan Tock Seng (sgttsh): the main hospital building OSM r2303411 (anchor confirmed by name) with the
// parts the app draws (OSM w770408929 = 15 levels to 50.1 m; w770408932 / w770408891 = 9 levels; w770408924 = 7 levels; w770408890 =
// 5 levels; w770408894 / w770408936 / w770408934 low wings; all metal-clad, building:colour #CECCBE, w770408890 #B7AB98). The campus's
// other blocks (CDC 2, NCID, CHI, Ren Ci) are separate buildings and are not part of this key. Window rhythm and bands: estimates.
{
const C0 = [0, 0], [M] = PD('ttsh', C0);
K50('sgttsh', '陈笃生医院', 'Tan Tock Seng Hospital', D.ttsh.A, C0, {r:rOf([M.r]), h:54, lt:{m:1, c:'#fff2dc', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const MET = STs('#cecbbd', 0.3), MET2 = STs('#b7ab98', 0.3), BAND = STs('#a9a597', 0.25), GL = GLs('#4f6470', 3.35, 2.2), ROOF = '#bdbbb0';
  for (const q of M.p){ const W = q.o === 'w770408890' ? MET2 : MET;
    if (q.b > 0.6){ capDn(B.p(W), q.r, q.b); wallP(B.p(W), q.r, q.b, q.t); capP(B.p(ROOF), q.r, q.t); continue; }
    foundP(B.p(FOUND50), q.r); wallP(B.p(W), q.r, 0.3, q.t); capP(B.p(ROOF), q.r, q.t);
    if (q.t > 8) ribP(B.p(GL), q.r, 4.2 + 0.9, q.t - 0.6, 3.35, 1.5, 0.05); if (q.t > 20) bandAtP(B.p(BAND), q.r, q.t - 1.0, 1.0, 0.15);
    lobby50(B, q.r, 0.3, 4.0, 0.8); }
  plantP(B, PO(M.p, 'w770408929').r, 50.1, 0.3, 3.2);
  // the small block the app draws inside the main building's outline (unnamed, app 8 m): plain, so it is not lost under the hull
  { const X = [[-24.3, 7.1], [-31.3, 0.6], [-39.8, 9.4], [-32.5, 15.9]]; foundP(B.p(FOUND50), X); wallP(B.p(MET), X, 0.3, 8.0); capP(B.p(ROOF), X, 8.0); }
  B.flush(g); return g; }});
}
// ---- Velocity @ Novena Square and the Novena Square office towers (sgnovenasq): mall OSM w172529118 (parts w775055868 glass #37455F to
// 17.1 m, w775055866 metal #A4A4AD, w775055867 with a round metal roof; app 10.5-17.1 m) and the two towers standing on it: Tower A
// OSM w775055864 (25 levels, glass #546896, app 9.9-83.7 m) and Tower B w172529140 (18 levels, glass #546896, app 9.9-60.6 m).
{
const C0 = pcen(D.nsq.B[0].r), [M, TA, TB] = PD('nsq', C0);
K50('sgnovenasq', '诺维娜广场', 'Novena Square / Velocity', D.nsq.A, C0, {r:rOf([M.r, TA.r, TB.r]), h:88, lt:{m:1, c:'#e6efff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const MET = STs('#a4a4ad', 0.3), DK = GLs('#37455f', 4.2, 2.6), GL = GLs('#546896', 3.3, 1.8), MUL = STs('#c9ccd2', 0.3), RF = '#293e3f', ROUND = '#a4a4ad';
  for (const q of M.p){ foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 4.4, 0.8); capP(B.p(ROOF50), offP(q.r, 0.8), 4.4);
    const W = q.o === 'w775055868' ? DK : MET; wallP(B.p(W), q.r, 4.4, q.t); capP(B.p(RF), q.r, q.t);
    if (W === MET) ribP(B.p(DK), q.r, 6.0, q.t - 0.6, 3.4, 1.2, 0.05); else facadeP(B, q.r, 4.4, q.t, {mul:MUL, band:MUL, bay:2.4, fd:0.2, fh:4.2});
    if (q.o === 'w775055867'){ const E = edgesF(q.r).sort((a, b) => b.L - a.L), c = pcen(q.r), f = frame(c[0], c[1], E[0].ang), loc = q.r.map(p => f.L(p[0], p[1]));
      let v0 = 1e9, v1 = -1e9, u0 = 1e9, u1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
      const S = []; for (let i = 0; i <= 10; i++){ const a = i/10*PI, v = (v0 + v1)/2 - Math.cos(a)*(v1 - v0)/2, y = q.t + Math.sin(a)*Math.min(4, (v1 - v0)/3); S.push([f(u0, y, v), f(u1, y, v)]); }
      sheetP(B.p(ROUND), S); } }
  for (const [T, t] of [[TA, 83.7], [TB, 60.6]]){ capDn(B.p(MUL), T.r, 9.9); tw50(B, T.r, 9.9, t, {sty:'cw', gl:GL, fr:MUL, fh:3.3, bay:1.8, par:1.8}); plantP(B, T.r, t, 0.35, 3); }
  B.flush(g); return g; }});
}
// ---- United Square, 101 Thomson Road (sgunitedsq): OSM w172529122 (mall podium parts to 13.8 m) with the office tower parts (w775055859
// metal #D8E2DA and the glass pieces w775055860-62 #546896, levels 4-30, app 13.2-99.6 m) and the 25 m block the app draws at the tower's
// base (data). Facade rhythm estimated.
{
const C0 = pcen(D.usq.B[0].r), [M, X] = PD('usq', C0), T = PO(M.p, 'w775055859').r;
K50('sgunitedsq', '联合广场', 'United Square', D.usq.A, C0, {r:rOf([M.r, X.r]), h:103, lt:{m:1, c:'#e6efff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const POD = STs('#d8dcd6', 0.3), POD2 = STs('#b9beb8', 0.3), MET = STs('#d8e2da', 0.35), GL = GLs('#546896', 3.2, 1.8), GLP = GLs('#4c5c6c', 4.2, 2.6);
  for (const q of M.p){ if (q.t > 20) continue;
    if (q.b > 0.6){ capDn(B.p(POD), q.r, q.b); wallP(B.p(POD), q.r, q.b, q.t); capP(B.p(ROOF50), q.r, q.t); continue; }
    foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 4.4, 0.8); capP(B.p(ROOF50), offP(q.r, 0.8), 4.4); wallP(B.p(POD), q.r, 4.4, q.t); capP(B.p(ROOF50), q.r, q.t);
    ribP(B.p(GLP), q.r, 6.0, q.t - 0.6, 4.6, 1.6, 0.05); bandAtP(B.p(POD2), q.r, q.t - 0.8, 0.8, 0.12); }
  foundP(B.p(FOUND50), X.r); wallP(B.p(POD), X.r, 0.3, 25); capP(B.p(ROOF50), X.r, 25); ribP(B.p(GLP), X.r, 5, 24.5, 4.0, 1.6, 0.05);
  tw50(B, T, 13.8, 99.6, {sty:'rib', gl:GL, fr:MET, fh:3.2, sh:1.0, bay:1.7, mul:MET, par:2.2});
  for (const o of ['w775055860', 'w775055861', 'w775055862']){ const q = PO(M.p, o); wallP(B.p(GL), q.r, 13.8, 99.6); capP(B.p(ROOF50), q.r, 99.6); }
  plantP(B, T, 99.6, 0.4, 3.2); lavP(B.p(LAV50), T.filter((p, i) => i % 4 === 0), 102.2);
  B.flush(g); return g; }});
}
// ---- Mount Elizabeth Novena Hospital, 38 Irrawaddy Road (sgmenovena): OSM w172530219 and its parts (w775055898 13 levels stone #A59584;
// w775055884 13 levels glass #D8DCDB with a planted roof; w775055883 metal crown #868F8C 42.9-46.8 m; w775055885 / w775055882 / w775055881
// stone wings; w775055880 metal #868F8C; app heights). Window rhythm: estimate.
{
const C0 = pcen(D.men.B[0].r), [M] = PD('men', C0);
K50('sgmenovena', '伊丽莎白诺维娜医院', 'Mount Elizabeth Novena Hospital', D.men.A, C0, {r:rOf([M.r]), h:50, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const ST = STs('#a59584', 0.3), STL = STs('#c0b2a0', 0.3), GLW = GLs('#d8dcdb', 3.3, 1.8), MET = STs('#868f8c', 0.3), GL = GLs('#4b5a62', 3.3, 2.0), GRN = {c:'#2d782c', m:0, lk:0.1};
  const col = o => ({w775055898:ST, w775055881:ST, w775055882:ST, w775055885:ST, w775055884:GLW, w775055880:MET, w775055883:MET})[o] || STL;
  for (const q of M.p){ const W = col(q.o);
    if (q.b > 0.6){ capDn(B.p(W), q.r, q.b); wallP(B.p(W), q.r, q.b, q.t); capP(B.p(ROOF50), q.r, q.t); continue; }
    foundP(B.p(FOUND50), q.r); wallP(B.p(W), q.r, 0.3, q.t); capP(B.p(q.o === 'w775055884' ? GRN : ROOF50), q.r, q.t); lobby50(B, q.r, 0.3, 4.2, 0.8);
    if (W === GLW) facadeP(B, q.r, 4.2, q.t, {mul:STL, band:STL, bay:1.8, fd:0.25, fh:3.3}); else if (q.t > 8) winP(B, q.r, 4.6, q.t - 0.5, 3.3, 2.6, 1.6, 1.9, GL, {minL:3}); }
  B.flush(g); return g; }});
}
// ---- Revenue House, 55 Newton Road (sgrevenue): OSM w172529119 with parts: the main slab w775055851 (metal #C9CBCA, levels 2-25, app to
// 83.1 m), the two glass wings w775055840 / w775055846 (#335C78, from 13.2 m) stepping up in five set-back glass tiers (w775055841-45,
// w775055847-50) to 79.8 m, podium w775055839 (stone #C6AC91, 13.8 m) and w775055838 (metal, 7.2 m).
{
const C0 = pcen(D.rev.B[0].r), [M] = PD('rev', C0);
K50('sgrevenue', '税务局大厦', 'Revenue House', D.rev.A, C0, {r:rOf([M.r]), h:87, lt:{m:1, c:'#e6efff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const MET = STs('#c9cbca', 0.35), ST = STs('#c6ac91', 0.3), GLB = GLs('#335c78', 3.3, 1.8), GL = GLs('#4d5e68', 3.3, 2.0), RF = '#824e42';
  for (const q of M.p){
    if (q.o === 'w775055851' && q.b > 1){ tw50(B, q.r, q.b, q.t, {sty:'rib', gl:GL, fr:MET, fh:3.3, sh:1.1, bay:1.6, mul:MET, par:2}); plantP(B, q.r, q.t, 0.35, 3); continue; }
    if (q.b > 1){ wallP(B.p(GLB), q.r, q.b, q.t); capP(B.p(GLB), q.r, q.t); facadeP(B, q.r, q.b, q.t, {mul:MET, band:MET, bay:1.8, fd:0.18, fh:3.3, bh:0.25}); continue; }
    foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 4.4, 0.8); capP(B.p(ROOF50), offP(q.r, 0.8), 4.4);
    const W = q.o === 'w775055839' ? ST : MET; wallP(B.p(W), q.r, 4.4, q.t); capP(B.p(q.o === 'w775055838' ? RF : ROOF50), q.r, q.t);
    if (q.t > 7.5) winP(B, q.r, 5.2, q.t - 0.5, 3.6, 3.0, 2.0, 2.0, GL, {minL:4}); }
  B.flush(g); return g; }});
}
// ---- HDB Hub, 480 Lorong 6 Toa Payoh (sghdbhub): OSM w170403710; parts: two 28-level concrete cores (w320899807 / w320899577,
// #e9e0e1, app 93 m), the glass wings w679446338 / w679446340 (24 levels, #b4dce8, 79.8 m) with curved crowns (w320899806 / w320899576,
// 79.2-86.4 m), the concrete side towers w679446337 / w679446339 (20 levels, #f5f5f1), the glass link w679446342 / w320899808 and the
// 4-level podium w679446341.
{
const C0 = pcen(D.hdb.B[0].r), [M] = PD('hdb', C0);
K50('sghdbhub', '建屋发展局大厦', 'HDB Hub', D.hdb.A, C0, {r:rOf([M.r]) + 2, h:96, lt:{m:1, c:'#eef6ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const CON = STs('#e9e0e1', 0.35), CONW = STs('#f5f5f1', 0.35), GLB = GLs('#b4dce8', 3.3, 1.8), GL = GLs('#4f6470', 3.3, 2.0), MUL = STs('#d9dcdc', 0.3);
  const st = {w320899807:'core', w320899577:'core', w679446338:'glass', w679446340:'glass', w679446337:'side', w679446339:'side', w679446342:'glass', w320899808:'glass', w320899806:'crown', w320899576:'crown', w679446341:'pod'};
  for (const q of M.p){ const s = st[q.o] || 'pod';
    if (s === 'crown'){ wallP(B.p(MUL), q.r, q.b, q.t); capP(B.p(ROOF50), q.r, q.t); ribP(B.p(GLB), q.r, q.b + 0.8, q.t - 0.6, 2.4, 1.2, 0.05); continue; }
    if (q.b > 0.6){ wallP(B.p(GLB), q.r, q.b, q.t); capP(B.p(ROOF50), q.r, q.t); facadeP(B, q.r, q.b, q.t, {mul:MUL, band:MUL, bay:1.8, fd:0.2, fh:3.3}); continue; }
    foundP(B.p(FOUND50), q.r);
    if (s === 'core'){ tw50(B, q.r, 0.3, q.t, {sty:'punch', fr:CON, gl:GL, fh:3.3, bay:2.6, ww:1.2, wh:1.6, par:1.5}); plantP(B, q.r, q.t, 0.5, 2.5); }
    else if (s === 'side') tw50(B, q.r, 0.3, q.t, {sty:'rib', gl:GL, fr:CONW, fh:3.3, sh:1.2, bay:2.0, mul:CONW, par:1.2});
    else if (s === 'glass') tw50(B, q.r, 0.3, q.t, {sty:'cw', gl:GLB, fr:MUL, fh:3.3, bay:1.8, par:1.0});
    else { lobby50(B, q.r, 0.3, 4.4, 0.6); wallP(B.p(CONW), q.r, 4.4, q.t); capP(B.p(ROOF50), q.r, q.t); if (q.t > 6) ribP(B.p(GL), q.r, 5.6, q.t - 0.6, 3.3, 1.3, 0.05); } }
  B.flush(g); return g; }});
}
// ---- Balestier Point, 279 Balestier Road (sgbalestierpt): OSM w260478547 (RDC Architects, 1986 per OSM; the OSM part w260478548 has 17
// levels); app top 57.3 m (data). The stepped south-east face of the plan (the saw-tooth outline) is kept; balcony ledges per floor,
// window ribbons, a shop podium (estimates).
{
const C0 = pcen(D.bal.B[0].r), [M] = PD('bal', C0), P = M.r;
K50('sgbalestierpt', '马里士他坊', 'Balestier Point', D.bal.A, C0, {r:rOf([P]), h:60, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e6e0d2', 0.35), WT = STs('#c8bfae', 0.3), GL = GLs('#45545e', 3.3, 2.2);
  foundP(B.p(FOUND50), P); shopP(B, P, 4.5, 1.2, 4.5, 1.5); wallP(B.p(W), P, 4.5, 8.4); ribP(B.p(GL), P, 5.6, 8.0, 3.3, 1.4, 0.05);
  slab50(B, P, 8.4, 57.3, {wall:W, gl:GL, ledge:WT, fh:2.9, ld:0.9});
  plantP(B, P, 57.3, 0.3, 2.6);
  B.flush(g); return g; }});
}
// ---- Shaw Plaza, 360 Balestier Road (sgshawplaza + sgshawplaza_b, unlabelled): OSM w182867955 (mall, 6 levels, app 21 m). The plan wraps
// round a separate 21-level residential tower (OSM w1030291754) on its south-east side, so it is split into two keys (two convex hulls)
// to keep that tower out of the hidden zone. Estimates: cladding, window ribbons, cinema box on the roof omitted (not in the data).
{
const C0 = pcen(D.shaw.B[0].r), R = D.shaw.B[0].r;
const PA = shP([[-55.3, -23.6], [-21.8, -61.6], [11.7, -32.6], [-11.8, -6.4], [-22.0, 5.4]], C0[0], C0[1]);
const PB = shP([[-22.0, 5.4], [-11.8, -6.4], [-1.5, 4.1], [13.5, 16.6], [60.0, 51.1], [65.2, 56.4], [52.2, 70.1]], C0[0], C0[1]);
const mall = (B, P, ends) => { const W = STs('#e1ddd3', 0.3), W2 = STs('#bdb7ab', 0.25), GL = GLs('#4b5862', 3.5, 2.6);
  foundP(B.p(FOUND50), P); shopP(B, P, 4.4, 1.0, 4.4, 1.6); wallP(B.p(W), P, 4.4, 21); capP(B.p(ROOF50), P, 21);
  ribP(B.p(GL), P, 6.0, 20.2, 3.4, 1.2, 0.05); bandAtP(B.p(W2), P, 20.2, 0.8, 0.12); wallP(B.p(W), offP(P, -0.15), 21, 22.1); };
K50('sgshawplaza', '邵氏广场', 'Shaw Plaza (Balestier)', D.shaw.A, C0, {r:rOf([PA]) + 2, h:24, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(); mall(B, PA); plantP(B, PA, 21, 0.35, 3); B.flush(g); return g; }});
K50('sgshawplaza_b', '邵氏广场', 'Shaw Plaza (Balestier)', D.shaw.A, C0, {r:rOf([PB]) + 2, h:24, label:false, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(); mall(B, PB); B.flush(g); return g; }});
}
// ---- Square 2, 10 Sinaran Drive (sgsquare2): OSM w172529121 with parts (w775055876 metal #CED4E2, 8 levels to 27 m and a 26.4-40.2 m
// upper block with a planted roof; the unnamed podium parts to 27 m, one raised from 4.2 m).
{
const C0 = pcen(D.sq2.B[0].r), [M] = PD('sq2', C0);
K50('sgsquare2', 'Square 2', 'Square 2', D.sq2.A, C0, {r:rOf([M.r]) + 2, h:43, lt:{m:1, c:'#e6efff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const MET = STs('#ced4e2', 0.35), MET2 = STs('#aeb5c2', 0.3), GL = GLs('#4c5f70', 4.0, 2.4), GRN = {c:'#2b5926', m:0, lk:0.1};
  for (const q of M.p){
    if (q.b > 20){ wallP(B.p(MET), q.r, q.b, q.t); capP(B.p(GRN), q.r, q.t); ribP(B.p(GL), q.r, q.b + 1.2, q.t - 0.6, 3.4, 1.6, 0.05); continue; }
    if (q.b > 0.6){ capDn(B.p(MET), q.r, q.b); wallP(B.p(MET), q.r, q.b, q.t); capP(B.p(ROOF50), q.r, q.t); ribP(B.p(GL), q.r, q.b + 1.5, q.t - 0.6, 3.4, 1.6, 0.05); continue; }
    foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 4.4, 0.8); capP(B.p(ROOF50), offP(q.r, 0.8), 4.4); wallP(B.p(MET), q.r, 4.4, q.t); capP(B.p(ROOF50), q.r, q.t);
    facadeP(B, q.r, 4.4, q.t, {mul:MET2, band:MET2, bay:3.0, fd:0.25, fh:3.4}); }
  // the first two pieces of the elevated link walkway on the south-east (unnamed; app: a 0-11.1 m stair / lift piece and a span raised
  // 5-11.1 m) sit inside the hull: plain blocks at the data heights
  { const X = shP([[32.0, 40.2], [32.7, 36.7], [33.0, 35.7], [35.0, 33.0], [30.7, 29.2], [25.5, 34.5]], C0[0], C0[1]); foundP(B.p(FOUND50), X); wallP(B.p(MET2), X, 0.3, 11.1); capP(B.p(ROOF50), X, 11.1);
    const Y = shP([[35.0, 33.0], [33.0, 35.7], [32.7, 36.7], [32.0, 40.2], [39.5, 47.0], [44.5, 42.0]], C0[0], C0[1]); raisedP(B, Y, 5.0, 11.1, MET2, ROOF50, 0); }
  B.flush(g); return g; }});
}
