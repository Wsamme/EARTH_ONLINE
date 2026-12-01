// ================= Scotts Road, upper Orchard Road and Tanglin (medium detail on the real OSM plans) =================
// Heights = app / OSM data unless a source is named; facade rhythm, colours without an OSM tag and roof plant are estimates.

// ---- Orchard Towers, 400 Orchard Road (sgorchardtowers): the front block on Orchard Road. Wikipedia: completed 1975, 79 m, an 18-storey
// office tower on a 6-storey podium (the residential block across Claymore Drive is a separate building, not this key). Plans: podium
// OSM w41890235 "Orchard Towers" (the app draws it only 14.4 m high) and the tower OSM w318475215 (building:height 79, from level 4; the
// app has it at 19.5 m) - anchor kept, heights corrected. Podium height 22 m, spandrel / window ribbon rhythm: estimates.
{
const C0 = pcen(D.ot.B[0].r), [PD_, TW] = PD('ot', C0);
K50('sgorchardtowers', '乌节大厦', 'Orchard Towers', D.ot.A, C0, {r:rOf([PD_.r]) + 1, h:79, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d9d2c4', 0.45), W2 = STs('#9a9182', 0.35), SP = STs('#cfc7b7', 0.4), GL = GLs('#3a4a52', 3.6, 2.6);
  mall50(B, PD_.r, 0, 22.0, {wall:W, wall2:W2, gl:GL, fh:3.7, gk:0.4, par:1.0});
  wallP(B.p(GL), TW.r, 22.0, 79.0); capP(B.p(ROOF50), TW.r, 79.0); ribP(B.p(SP), TW.r, 22.0 + 3.15 - 1.25, 79.0, 3.15, 1.25, 0.15); finsP(B.p(SP), TW.r, 22.0, 79.0, 4.8, 0.3, 0.35); wallP(B.p(SP), offP(TW.r, -0.1), 79.0, 80.8); plantP(B, TW.r, 79, 0.35, 3.0);
  plainX(B, 'ot', C0); B.flush(g); return g; }});
}
// ---- Liat Towers, 541 Orchard Road (sgliat): Wikipedia: 21 floors, redeveloped and completed 1979. Plans: the mall podium OSM w539668158 /
// app w172518491 (3 levels, metal #f6f7fb; app 11.1 m) and the tower OSM part w539668157 (21 levels, stone #d7c7ca) which the app data
// lacks - anchor kept, tower added from OSM. Tower height 76 m (21 storeys x ~3.6 m), podium 13 m: estimates.
{
const C0 = pcen(D.liat.B[0].r), [PD_, TW] = PD('liat', C0);
K50('sgliat', '利雅大厦', 'Liat Towers', D.liat.A, C0, {r:rOf([PD_.r]) + 1, h:78, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const MET = STs('#eceef2', 0.5), MET2 = STs('#b9bcc2', 0.4), ST = STs('#d7c7ca', 0.45), ST2 = STs('#b8a6a9', 0.35), GL = GLs('#3d4a55', 3.5, 1.6);
  mall50(B, PD_.r, 0, 13.0, {wall:MET, wall2:MET2, gl:GL, fh:4.2, gk:0.45, par:0.9});
  capDn(B.p(ST), TW.r, 13.0); wallP(B.p(ST), TW.r, 13.0, 76.0); capP(B.p(ROOF50), TW.r, 76.0);
  winP(B, TW.r, 13.6, 75.4, 3.5, 2.2, 1.5, 2.0, GL, {minL:4}); for (let y = 16.5; y < 76; y += 3.5) bandAtP(B.p(ST2), TW.r, y - 0.15, 0.3, 0.06);
  wallP(B.p(ST2), offP(TW.r, -0.1), 76.0, 77.4); plantP(B, TW.r, 76.0, 0.35, 2.8);
  B.flush(g); return g; }});
}
// ---- Far East Plaza, 14 Scotts Road (sgfareastplaza): the mall OSM r4131188 (5 levels; app 17.7 m) and Far East Plaza Residence
// OSM w172524625 (28 levels from level 5; app 16.5-93.6 m). Facades: estimates.
{
const C0 = pcen(D.fep.B[0].r), [M, T] = PD('fep', C0);
K50('sgfareastplaza', '远东购物中心', 'Far East Plaza', D.fep.A, C0, {r:rOf([M.r, T.r]) + 1, h:96, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d8d0c0', 0.45), W2 = STs('#8e8678', 0.35), GL = GLs('#3e4c55', 3.6, 2.4), RW = STs('#e4ded2', 0.45), LG = STs('#c9c2b4', 0.4);
  mall50(B, M.r, 0, 17.7, {wall:W, wall2:W2, gl:GL, fh:3.6, gk:0.4, par:1.0});
  capDn(B.p(RW), T.r, 16.5); slab50(B, T.r, 17.7, 93.6, {wall:RW, gl:GLs('#45545c', 3.0, 1.8), ledge:LG, fh:2.73, ld:0.7}); plantP(B, T.r, 93.6, 0.35, 3.0);
  plainX(B, 'fep', C0); B.flush(g); return g; }});
}
// ---- Tanglin Mall, 163 Tanglin Road (sgtanglinmall): OSM w46612311 (3 levels; app 11.1 m), split along its north-east notch into two keys
// (the east wing is the unlabelled sgtanglinmall_b) so that no hull covers the row of houses in the notch. Facade, roof plant: estimates.
{
const WP = [[30.5, 32.7], [29.3, 21.5], [36.7, 20.6], [35.3, -12.8], [34.3, -37.3], [-31.0, -28.3], [-46.5, -21.3], [-56.5, -15.3], [-59.5, -7.5], [-59.5, -2.3], [-40.5, 29.7], [-16.5, 26.7], [-16.0, 37.5]];
const EP = [[36.7, 20.6], [39.5, 20.2], [63.5, 6.0], [61.0, -14.8], [35.3, -12.8]];
for (const [key, P0, def] of [['sgtanglinmall', WP, {}], ['sgtanglinmall_b', EP, {label:false}]]){
  const C0 = pcen(P0), P = shP(P0, C0[0], C0[1]);
  K50(key, '东陵购物中心', 'Tanglin Mall', D.tm.A, C0, Object.assign({r:rOf([P]) + 1, h:13, lt:{m:1, c:'#fff2e0', k:0.4}, build(){
    const g = new THREE.Group(), B = mkB();
    mall50(B, P, 0, 11.1, {wall:STs('#e6dccb', 0.45), wall2:STs('#b49f84', 0.35), gl:GLs('#3f4e58', 3.7, 2.4), fh:3.7, gk:0.4, par:0.9}); plantP(B, P, 11.1, 0.3, 2.4);
    B.flush(g); return g; }}, def));
}
}
// ---- Grand Hyatt Singapore, 10 Scotts Road (sggrandhyatt): opened 1970-71 (Wikipedia). OSM w41890522 (1 level) with the tower part
// w172524626 (21 levels from level 1; app 3.3-69.9 m). The low block on the rest of the plan: 7 m, estimate. Facade: estimate.
{
const C0 = pcen(D.gh.B[0].r), [M] = PD('gh', C0), T = M.p.find(q => q.b > 1).r;
K50('sggrandhyatt', '君悦酒店', 'Grand Hyatt Singapore', D.gh.A, C0, {r:rOf([M.r]) + 1, h:72, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e2dccf', 0.45), W2 = STs('#a2988a', 0.35), GL = GLs('#3b4852', 3.2, 1.8);
  mall50(B, M.r, 0, 7.0, {wall:W, wall2:W2, gl:GL, fh:3.5, par:0.9, fin:false}); capP(B.p(GRN50), offP(M.r, 1.5), 7.1);
  foundP(B.p(FOUND50), T); lobby50(B, T, 0.3, 4.5, 0.8); capDn(B.p(W), T, 4.5);
  tw50(B, T, 4.5, 69.9, {sty:'punch', fr:W, gl:GL, fh:3.15, bay:2.0, ww:1.5, wh:1.9}); for (let y = 7.6; y < 69.9; y += 3.15) bandAtP(B.p(W2), T, y, 0.25, 0.08);
  wallP(B.p(W2), offP(T, -0.1), 69.9, 71.5); plantP(B, T, 69.9, 0.35, 3.0);
  B.flush(g); return g; }});
}
// ---- Four Seasons Hotel Singapore, 190 Orchard Boulevard (sgfourseasons): OSM w42009721 with the podium part w596563273 (5 levels, stone
// #d5ccc4; app 17.1 m) and the tower part w320465892 (20 levels from level 5, #d5ccc4; app 16.5-66.6 m). Window rhythm: estimate.
{
const C0 = pcen(D.fs.B[0].r), [M] = PD('fs', C0), POD = PO(M.p, 'w596563273').r, T = PO(M.p, 'w320465892').r;
K50('sgfourseasons', '四季酒店', 'Four Seasons Hotel Singapore', D.fs.A, C0, {r:rOf([M.r]) + 1, h:69, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const ST = STs('#d5ccc4', 0.5), ST2 = STs('#b3a89d', 0.4), GL = GLs('#3e4a52', 3.0, 1.7), RF = '#8f8a83';
  mall50(B, POD, 0, 17.1, {wall:ST, wall2:ST2, gl:GL, fh:3.4, gk:0.4, par:1.0});
  capDn(B.p(ST), T, 17.1); wallP(B.p(ST), T, 17.1, 66.6); capP(B.p(RF), T, 66.6); winP(B, T, 17.6, 66.2, 3.0, 2.3, 1.6, 1.8, GL, {minL:3});
  for (let y = 20.1; y < 66.6; y += 3.0) bandAtP(B.p(ST2), T, y - 0.12, 0.24, 0.06); wallP(B.p(ST2), offP(T, -0.1), 66.6, 68.2); plantP(B, T, 66.6, 0.3, 2.6);
  B.flush(g); return g; }});
}
// ---- Scotts Square, 6-8 Scotts Road (sgscottssquare): Wharf Estates: two residential towers of 35 and 43 storeys over a retail podium;
// Wikipedia list: "Scotts Square Scotts Wing" 159 m, 42 floors (2015); OSM w1548787688 (43 levels, height 159.4): the Scotts Wing is OSM part
// w172518506 (named; its OSM height 69 is wrong, and the app data lacks it), the 35-storey tower is OSM part w430678408 (app 116.1 m),
// the podium OSM part w46515800 (3 levels). Estimates: the 35-storey tower's height (35/43 of 159 m = 129 m), podium 16 m, facades.
{
const C0 = pcen(D.ssq.B[0].r), [M, SW, POD] = PD('ssq', C0), T2 = PO(M.p, 'w430678408').r;
K50('sgscottssquare', '史各士广场', 'Scotts Square', D.ssq.A, C0, {r:rOf([M.r]) + 1, h:160, lt:{m:1, c:'#f2f6ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#33434d', 3.6, 1.6), GLP = GLs('#5d6f78', 4.4, 2.6), FR = STs('#e6e7e3', 0.55), FR2 = STs('#a9adad', 0.4), DK = STs('#2a3238', 0.3);
  mall50(B, POD.r, 0, 16.0, {wall:FR, wall2:FR2, gl:GLP, fh:4.4, gk:0.5, par:1.0});
  for (const [P, t] of [[SW.r, 159], [T2, 129]]){ capDn(B.p(FR), P, 16); wallP(B.p(GL), P, 16, t); capP(B.p(ROOF50), P, t);
    facadeP(B, P, 16, t, {mul:FR, band:FR, bay:2.4, fd:0.35, fw:0.08, fh:3.6, bh:0.45}); cornersP(B.p(FR), P, 16, t + 3, 0.7);
    wallP(B.p(FR2), offP(P, -0.15), t, t + 3.0); plantP(B, P, t, 0.35, 3.0); }
  lavP(B.p(LAV50), [SW.r[0], SW.r[2]], 162.2);
  B.flush(g); return g; }});
}
// ---- Sculptura Ardmore, 1 Ardmore Park (sgsculptura): Wikipedia list: 150 m, 35 floors, 2015. OSM w539766023 and its parts (the main
// shaft w539766022, the lower block w539766020 to level 14, the upper overhang w539766016 from level 16, the crown block w539766021,
// thin slabs w539766017 / w539766019 between them) - app heights (to 119.4 m) scaled to 150 m. Facade: estimate.
{
const C0 = pcen(D.sca.B[0].r), [M] = PD('sca', C0), K = 150/119.4;
K50('sgsculptura', 'Sculptura Ardmore', 'Sculptura Ardmore', D.sca.A, C0, {r:rOf([M.r]) + 2, h:151, lt:{m:1, c:'#f2f6ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#3a4c58', 4.2, 1.6), WH = STs('#eeeeea', 0.6), WH2 = STs('#c9cbc7', 0.45);
  for (const q of M.p){ const y0 = Math.max(0.3, q.b*K), y1 = q.t*K, thin = q.t - q.b < 5;
    if (q.b < 0.6){ foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 6, 0.8); capDn(B.p(WH), q.r, 6); }
    else capDn(B.p(WH), q.r, y0);
    if (thin){ wallP(B.p(WH), q.r, y0, y1); capP(B.p(GRN50), q.r, y1); continue; }
    const a = q.b < 0.6 ? 6 : y0; wallP(B.p(GL), q.r, a, y1); capP(B.p(ROOF50), q.r, y1);
    facadeP(B, q.r, a, y1, {mul:WH2, band:WH, bay:2.2, fd:0.3, fw:0.07, fh:4.24, bh:0.5}); wallP(B.p(WH), offP(q.r, -0.1), y1, y1 + 1.2); }
  B.flush(g); return g; }});
}
// ---- Royal Plaza on Scotts, 25 Scotts Road (sgplazaparkroyal): Wikipedia: opened 1974 (as the Holiday Inn), 15 floors, facade upgraded
// 2014. OSM w111498046 (13 levels; app 44.1 m). Height 51 m (15 floors x 3.4 m): estimate; facade rhythm: estimate.
{
const C0 = pcen(D.rp.B[0].r), [M] = PD('rp', C0);
K50('sgplazaparkroyal', '皇家广场酒店', 'Royal Plaza on Scotts', D.rp.A, C0, {r:rOf([M.r]) + 1, h:53, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e2d6', 0.5), W2 = STs('#b0a593', 0.4), GL = GLs('#3b4852', 3.4, 1.8);
  foundP(B.p(FOUND50), M.r); shopP(B, M.r, 5.0, 0.8, 5.0, 2.0); wallP(B.p(W), M.r, 5.4, 51.0); capP(B.p(ROOF50), M.r, 51.0);
  winP(B, M.r, 6.0, 50.4, 3.4, 2.2, 1.5, 2.0, GL, {minL:3}); for (let y = 8.8; y < 51; y += 3.4) bandAtP(B.p(W2), M.r, y - 0.12, 0.24, 0.06);
  wallP(B.p(W2), offP(M.r, -0.1), 51.0, 52.4); plantP(B, M.r, 51, 0.3, 2.6);
  B.flush(g); return g; }});
}
// ---- Orchard Rendezvous Hotel (former Orchard Parade Hotel), 1 Tanglin Road (sgorchardparade): OSM w41890245 with the podium part
// w596563279 (app 17.1 m), the wings w596563277 (10 levels from level 5) and w320465941 (16 levels from level 5), both stone #cbb3a7 with
// mansard roofs of roof tiles #c08a64, and w320465956 (to 20.4 m). Window rhythm, mansard pitch: estimates.
{
const C0 = pcen(D.orp.B[0].r), [M] = PD('orp', C0);
K50('sgorchardparade', '乌节阅兵酒店', 'Orchard Rendezvous Hotel (former Orchard Parade Hotel)', D.orp.A, C0, {r:rOf([M.r]) + 1, h:57, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const ST = STs('#cbb3a7', 0.5), ST2 = STs('#a88f83', 0.4), TIL = {c:'#c08a64', m:0, lk:0.4}, GL = GLs('#3e4a52', 3.3, 1.8);
  for (const q of M.p){
    if (q.b < 0.6){ mall50(B, q.r, 0, q.t, {wall:ST, wall2:ST2, gl:GL, fh:3.4, gk:0.4, par:0.9}); continue; }
    capDn(B.p(ST), q.r, q.t > 21 ? 17.1 : q.b); const y0 = 17.1;
    wallP(B.p(ST), q.r, y0, q.t); winP(B, q.r, y0 + 0.4, q.t - 0.4, 3.3, 2.4, 1.4, 1.9, GL, {minL:3});
    if (q.t > 21){ // mansard: steep tiled slopes on every edge, flat top
      const top = offP(q.r, 2.4); loftP(B.p(TIL), [q.r.map(p => [p[0], q.t, p[1]]), offP(q.r, 0.25).map(p => [p[0], q.t + 0.4, p[1]]), top.map(p => [p[0], q.t + 3.6, p[1]])]); capP(B.p(ROOF50), top, q.t + 3.6);
      for (const e of edgesF(offP(q.r, 1.1))){ const n = Math.floor(e.L/3.2); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; slabP(B.p(ST), rectO(u - 0.7, u + 0.7, q.t + 0.9, q.t + 2.6), e.F, 0, 0.9); shapeP(B.p(GL), rectO(u - 0.45, u + 0.45, q.t + 1.1, q.t + 2.3), e.F, 0.95); } } }
    else capP(B.p(ROOF50), q.r, q.t); }
  B.flush(g); return g; }});
}
// ---- Shangri-La Singapore, 22 Orange Grove Road (sgshangrila): OSM w41890532 (building=hotel, no name; anchor confirmed: its parts are the
// named Tower Wing w320477126, 20 levels from level 1, app to 66.6 m, and Valley Wing w320477519, 14 levels, app to 46.8 m). The Garden
// Wing (OSM w1177637813, ~115 m south-west) is a separate building and is not part of this key. The satellite view shows green tiled roofs
// on the low lobby blocks and green tiled balcony eaves stepping along both wings. Estimates: the lobby blocks' height (8 m) and roof
// pitch, eave rhythm, colours.
{
const C0 = pcen(D.shg.B[0].r), [M] = PD('shg', C0), TW = M.p.find(q => q.o === 'w320477126' && q.b > 1).r, VW = M.p.find(q => q.o === 'w320477519' && q.b > 1).r;
K50('sgshangrila', '香格里拉大酒店', 'Shangri-La Singapore', D.shg.A, C0, {r:rOf([M.r]) + 4, h:70, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ece6da', 0.5), W2 = STs('#c3b9a8', 0.4), TIL = {c:'#5f8a6a', m:0, lk:0.35}, GL = GLs('#3b4650', 3.15, 1.8);
  // lobby / function blocks on the rest of the plan: walls, a green tiled hip roof over the whole
  foundP(B.p(FOUND50), M.r); shopP(B, M.r, 4.6, 1.2, 4.6, 2.4); wallP(B.p(W), M.r, 5.0, 8.0); capP(B.p(ROOF50), M.r, 8.0);
  capP(B.p(TIL), M.r, 8.05); bandAtP(B.p(TIL), M.r, 7.2, 0.9, 0.6);
  // the two wings: cream walls, balconies under green tiled eaves on every storey
  for (const [P, t] of [[TW, 66.6], [VW, 46.8]]){ wallP(B.p(W), P, 8.0, t); capP(B.p(ROOF50), P, t); winP(B, P, 8.4, t - 0.4, 3.15, 2.6, 1.8, 2.0, GL, {minL:3});
    for (let y = 8.0 + 3.15; y < t - 0.3; y += 3.15){ const a = offP(P, -0.1), b = offP(P, -1.3); loftP(B.p(TIL), [b.map(p => [p[0], y - 0.15, p[1]]), a.map(p => [p[0], y + 0.45, p[1]])]); }
    if (P.length === 4){ const top = offP(P, 3.0); loftP(B.p(TIL), [offP(P, -0.8).map(p => [p[0], t - 0.3, p[1]]), top.map(p => [p[0], t + 2.6, p[1]])]); capP(B.p(TIL), top, t + 2.6); }
    else { wallP(B.p(W2), offP(P, -0.1), t, t + 1.2); capP(B.p(TIL), P, t + 0.05); plantP(B, P, t, 0.3, 2.4); } }
  plainX(B, 'shg', C0); B.flush(g); return g; }});
}
