// ================= Punggol, Sengkang, Hougang and Serangoon (medium detail) =================

// ---- Waterway Point, 83 Punggol Central (sgwaterwaypt): OSM w301736937 "Waterway Point" (2 levels; app 7 m); the Watertown condominium
// towers stand on the mall (app pieces from 6.6 m to 44.1 m) and are rebuilt from the app's own pieces under the key's hull. Heights: data.
// Estimates: mall facade (glass shopfronts, light cladding, canopy), roof gardens between the towers. Night: lit windows.
{
const C0 = pcen(D.wwp.B[0].r), [M] = PD('wwp', C0), P = M.r;
K50('sgwaterwaypt', 'Waterway Point', 'Waterway Point', D.wwp.A, C0, {r:rOf([P]) + 3, h:46, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e9e6dd', 0.5), W2 = STs('#7f8c8f', 0.45), GL = GLs('#3e5866', 3.5, 2.6);
  mall50(B, P, 0, 7.0, {wall:W, wall2:W2, gl:GL, fh:3.5, gk:0.4, par:0.9, fin:false, can:'#d6d2c6'});
  capP(B.p(GRN50), offP(P, 3), 7.1);
  plainX2(B, 'wwp', C0);
  B.flush(g); return g; }});
}

// ---- Sengkang General Hospital, 110 Sengkang East Way (sgskgh): OSM w547096807 "Sengkang General Hospital" (10 levels; app 34.2 m, data).
// Estimates: white facade with deep horizontal sun-shading ledges and green planter bands, a recessed glazed ground storey, roof plant.
// Night: lit windows.
{
const C0 = pcen(D.skgh.B[0].r), [M] = PD('skgh', C0), P = M.r;
K50('sgskgh', '盛港综合医院', 'Sengkang General Hospital', D.skgh.A, C0, {r:rOf([P]) + 3, h:38, lt:{m:1, c:'#fff4e0', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f0eee8', 0.55), W2 = STs('#c3c0b6', 0.45), GL = GLs('#3f5a66', 3.4, 2.2);
  foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 5.0, 1.0); capDn(B.p(W), offP(P, 1.0), 5.0);
  wallP(B.p(W), P, 5.0, 34.2); capP(B.p(ROOF50), P, 34.2); ribP(B.p(GL), P, 5.8, 33.8, 3.4, 1.7, 0.05);
  ledgeP(B.p(W2), P, 8.4, 34.2, 3.4, 0.9, 0.2); for (let y = 11.8; y < 33; y += 10.2) ledgeP(B.p(GRN50), P, y, y + 0.5, 99, 0.7, 0.5);
  wallP(B.p(W), offP(P, -0.1), 34.2, 35.6); plantP(B, scP(P, 0.5), 34.2, 0.3, 2.8);
  plainX(B, 'skgh', C0);
  B.flush(g); return g; }});
}

// ---- Compass One, 1 Sengkang Square (sgcompassone): OSM w32774292 "Compass One" (4 levels; app 14.4 m). The satellite view shows a large
// oval dark roof over the middle of the mall. Estimates: the oval's size and position (~44 x 28 m), its height, the facade.
// Night: lit windows.
{
const C0 = pcen(D.c1.B[0].r), [M] = PD('c1', C0), P = M.r;
const oc = [-6.3 - C0[0], -22 - C0[1]];
K50('sgcompassone', 'Compass One', 'Compass One', D.c1.A, C0, {r:rOf([P]) + 3, h:20, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e4e1d9', 0.5), W2 = STs('#86939a', 0.45), GL = GLs('#3d5867', 3.6, 2.6), OV = STs('#5a6268', 0.4);
  mall50(B, P, 0, 14.4, {wall:W, wall2:W2, gl:GL, fh:3.6, gk:0.45, par:1.0, fb:7});
  latheP(B.p(OV), [[22, 14.4], [22, 15.4], [19, 17.6], [12, 19.2], [0.01, 19.8]], oc[0], oc[1], 28, 0, 1, 0.64);
  plainX(B, 'c1', C0);
  B.flush(g); return g; }});
}

// ---- NEX, 23 Serangoon Central (sgnex): OSM w174035941 "nex" (7 levels; app 24.3 m) with the app's other mall pieces at 24.3 m. Heights:
// data. Estimates: facade (light cladding, glass ribbons, fins), the planted roof terraces and rooftop trees. Night: lit windows.
{
const C0 = pcen(D.nex.B[0].r), L = PD('nex', C0);
K50('sgnex', 'NEX', 'NEX', D.nex.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:27, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#e3e0d8', 0.5), W2 = STs('#818c92', 0.45), GL = GLs('#3d5664', 4.6, 2.6);
  for (const b of L){ if (b.b > 0.6){ raisedP(B, b.r, b.b, b.h, W, ROOF50); continue; } mall50(B, b.r, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.4, par:1.0, fb:8}); }
  capP(B.p(GRN50), offP(L[0].r, 6), 24.4);
  for (const [x, z] of alongP(offP(L[0].r, 9), 12)) if (R() < 0.5) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 24.5, z, 0.8, R);
  plainX(B, 'nex', C0);
  B.flush(g); return g; }});
}

// ---- Hougang Mall, 90 Hougang Avenue 10 (sghougangmall): OSM w32774665 "Hougang Mall" (5 levels; app 18.9 m). The satellite view shows two
// round towers with ring roofs at the north-east and south-west corners and a glass skylight over the north-west part. Estimates: the
// towers (radius 12 m, 22 m high) and the skylight, facade. Night: lit windows.
{
const C0 = pcen(D.hm.B[0].r), [M] = PD('hm', C0), P = M.r;
const T = [[6.2, -28.3], [-21.8, 19.8]].map(p => [p[0] - C0[0], p[1] - C0[1]]);
K50('sghougangmall', '后港购物中心', 'Hougang Mall', D.hm.A, C0, {r:rOf([P].concat(T.map(c => ringPts(c[0], c[1], 13, 8)))) + 3, h:24, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e6e2d8', 0.5), W2 = STs('#8a8f8f', 0.45), GL = GLs('#3d5664', 3.8, 2.6), RR = STs('#9b6a45', 0.4), SKY = {c:'#a9c4cc', m:0, lk:0.85, glow:'#fff0d0', gk:0.3};
  mall50(B, P, 0, 18.9, {wall:W, wall2:W2, gl:GL, fh:3.8, gk:0.45, par:1.0, fb:7});
  for (const c of T){ foundP(B.p(FOUND50), ringPts(c[0], c[1], 12, 24)); latheP(B.p(W), [[12, 0.3], [12, 21]], c[0], c[1], 28);
    for (let y = 3; y < 20; y += 3.8) latheP(B.p(GL), [[12.06, y], [12.06, y + 1.6]], c[0], c[1], 28);
    ringCapP(B.p(RR), ringPts(c[0], c[1], 12.6, 28), ringPts(c[0], c[1], 6.5, 28), 21.6); wallP(B.p(RR), ringPts(c[0], c[1], 12.6, 28), 20.8, 21.6);
    blkP(B, rectA(c[0], c[1], 5, 5, 0.1), 18.9, 22.4, W2, ROOF50); }
  { const c = pcen(P); latheP(B.p(SKY), [[9, 18.9], [7.8, 21.2], [4.5, 22.6], [0.01, 23.2]], c[0] - 14, c[1] - 14, 16); }
  B.flush(g); return g; }});
}

// ---- Punggol Regional Sports Centre, Punggol (sgpunggolrsc): OSM w1226134817 "Punggol Regional Sports Centre" (app 10.3 m, data). The
// satellite view shows a large block with two synthetic-turf pitches on its roof. Estimates: the pitches' sizes and positions (laid along
// the block's long axis), the facade (light cladding, glass bands), fence posts. Night: lit windows, pitch floodlights not modelled.
{
const C0 = pcen(D.prsc.B[0].r), [M] = PD('prsc', C0), P = M.r;
K50('sgpunggolrsc', '榜鹅区域体育中心', 'Punggol Regional Sports Centre', D.prsc.A, C0, {r:rOf([P]) + 3, h:16, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e5de', 0.5), W2 = STs('#8b9599', 0.45), GL = GLs('#3d5866', 5.0, 2.6), TURF = {c:'#3f8a3c', m:0, lk:0.15}, LINE = STs('#e8efe6', 0.5), POST = STs('#8a9093', 0.5);
  mall50(B, P, 0, 10.3, {wall:W, wall2:W2, gl:GL, fh:5.0, gk:0.4, par:1.2, fb:8});
  const Y = obb50(P), f = Y.f, um = (Y.u0 + Y.u1)/2, vm = (Y.v0 + Y.v1)/2;
  for (const s of [-1, 1]){ const c = f.P(um + s*(Y.u1 - Y.u0)/4.2, vm), Q = rectA(c[0], c[1], Math.min(48, (Y.u1 - Y.u0)/4.8), Math.min(30, (Y.v1 - Y.v0)/2.6), f.a);
    if (!Q.every(p => inPolyS(P, p[0], p[1]))) continue;
    capP(B.p(TURF), Q, 10.4); for (const e of edgesF(Q)) shapeP(B.p(LINE), rectO(0, e.L, 10.42, 10.5), e.F, -1.5);
    for (const [x, z] of alongP(Q, 6)) segP(B.p(POST), [x, 10.3, z], [x, 15.5, z], 0.08, 4); }
  plainX(B, 'prsc', C0);
  B.flush(g); return g; }});
}

// ---- SIT Punggol Campus, 1 Punggol Coast Road (sgsitpunggol): the OSM footprint under the target point (w1283901251) is the W4 link of the
// "Collaboration Loop" (OSM: 5th-floor link bridge, building:colour #D88A43), between Block W5 (OSM w1161271358, 10 levels; app 34.2 m) and
// Block W3 (OSM w1161271359, 12 levels; app 40.8 m) - so the key models these two blocks of the west campus and the bridge between them
// (corrected ref SC/lm50/sg50h/ref_sg50h_2.json). The app draws the bridge as a solid block from the ground; it is raised here (OSM
// min_level 4: 13.6-17.7 m). Heights: data. Estimates: facades (light walls, horizontal sun-shading bands, glass), green roof terraces,
// the bridge's section. Night: lit windows.
{
const C0 = pcen(D.sit.B[1].r), L = PD('sit', C0), [W5, BR, W3] = L;
K50('sgsitpunggol', '新加坡理工大学榜鹅校区', 'SIT Punggol Campus', D.sit.A, C0, {r:rOf([W5.r, W3.r]) + 3, h:44, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#ecebe6', 0.55), W2 = STs('#b8bab6', 0.45), GL = GLs('#3e5a68', 3.4, 2.4), ORG = STs('#d88a43', 0.45);
  for (const b of [W5, W3]){ const P = b.r; foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 5.0, 1.2); capDn(B.p(W), offP(P, 1.2), 5.0);
    wallP(B.p(GL), P, 5.0, b.h); capP(B.p(ROOF50), P, b.h); ledgeP(B.p(W), P, 6.7, b.h, 3.4, 1.0, 0.3); finsP(B.p(W2), P, 5.0, b.h, 6.0, 0.6, 0.35);
    wallP(B.p(W), offP(P, -0.1), b.h, b.h + 1.3); capP(B.p(GRN50), offP(P, 4), b.h + 0.1);
    for (const [x, z] of alongP(offP(P, 6), 12)) if (R() < 0.4) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, b.h + 0.2, z, 0.6, R); }
  raisedP(B, BR.r, 13.6, 17.7, ORG, ROOF50); bandAtP(B.p(GL), BR.r, 14.4, 2.4, 0.05);
  plainX(B, 'sit', C0);
  B.flush(g); return g; }});
}

// ---- The Seletar Mall, 33 Sengkang West Avenue (sgseletarmall): OSM w233150122 "The Seletar Mall" (4 levels; app 14.4 m). The satellite
// view shows a large light roof with a long glazed ridge skylight. Estimates: the skylight's size, facade (light cladding, glass ribbons,
// fins). Night: lit windows.
{
const C0 = pcen(D.sm.B[0].r), [M] = PD('sm', C0), P = M.r;
K50('sgseletarmall', '实里达购物中心', 'The Seletar Mall', D.sm.A, C0, {r:rOf([P]) + 3, h:19, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e6e4dd', 0.5), W2 = STs('#7e8a90', 0.45), GL = GLs('#3d5866', 3.6, 2.6), SKY = {c:'#a9c4cc', m:0, lk:0.85, glow:'#fff0d0', gk:0.3};
  mall50(B, P, 0, 14.4, {wall:W, wall2:W2, gl:GL, fh:3.6, gk:0.45, par:1.0, fb:7});
  const Y = obb50(P), f = Y.f, um = (Y.u0 + Y.u1)/2, vm = (Y.v0 + Y.v1)/2, a = (Y.u1 - Y.u0)*0.3, b = Math.min(9, (Y.v1 - Y.v0)*0.18);
  hipF(B.p(SKY), f, um - a, um + a, vm - b, vm + b, 14.5, 3.5, 0, true);
  plainX(B, 'sm', C0);
  B.flush(g); return g; }});
}
