// ================= Rochor, Little India and Farrer Park (medium detail on the real OSM plans) =================
// Heights: no verified heights for this group (targets h null); app / OSM data heights (OSM levels x storey heights) are used and
// labelled as data. Colours from OSM building:colour where tagged, otherwise estimates (neutral, no liveries, no signs).

// ---- Sim Lim Square, 1 Rochor Canal Road (sgsimlim): OSM w30527021 (6 levels) + the two strips the app draws beside it on the
// north-west (one standing on the ground, one raised from 4.2 m over a passage); app top 21 m (data).
{
const C0 = pcen(D.simlim.B[0].r), L = PD('simlim', C0), [M, S1, S2] = L;
K50('sgsimlim', '森林广场', 'Sim Lim Square', D.simlim.A, C0, {r:rOf(L.map(b => b.r)), h:24, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d9d4ca', 0.3), W2 = STs('#b9b4aa', 0.25), GL = GLs('#4a5862', 3.5, 2.6), CAN = '#cfcac0';
  for (const P of [M.r, S1.r]){ foundP(B.p(FOUND50), P); shopP(B, P, 4.2, 1.0, 4.2, 1.6, CAN); wallP(B.p(W), P, 4.2, 21); capP(B.p(ROOF50), P, 21);
    ribP(B.p(GL), P, 6.0, 20.2, 3.4, 1.3, 0.05); bandAtP(B.p(W2), P, 20.2, 0.8, 0.12); wallP(B.p(W), offP(P, -0.15), 21, 22.1); }
  raisedP(B, S2.r, 4.2, 21, W, ROOF50, 7);
  plantP(B, M.r, 21, 0.3, 3.2);
  B.flush(g); return g; }});
}
// ---- Sim Lim Tower, 10 Jalan Besar (sgsimlimtower): OSM w47037254 (5-level podium over the whole plan) and the tower part
// w320473916 (levels 5-17, app top 56.7 m = data).
{
const C0 = pcen(D.simlimt.B[0].r), [M] = PD('simlimt', C0), T = M.p[0].r;
K50('sgsimlimtower', '森林大厦', 'Sim Lim Tower', D.simlimt.A, C0, {r:rOf([M.r]), h:60, lt:{m:1, c:'#ffeccc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#cfc8bb', 0.3), W2 = STs('#a8a196', 0.25), GL = GLs('#3e4b55', 3.35, 2.2);
  foundP(B.p(FOUND50), M.r); shopP(B, M.r, 4.4, 1.2, 4.4, 1.5); wallP(B.p(W), M.r, 4.4, 16.5); capP(B.p(ROOF50), M.r, 16.5);
  ribP(B.p(GL), M.r, 6.2, 16, 3.4, 1.4, 0.05); wallP(B.p(W), offP(M.r, -0.15), 16.5, 17.5);
  tw50(B, T, 16.5, 56.7, {sty:'rib', gl:GL, fr:W, fh:3.35, sh:1.25, bay:1.6, mul:W2, par:1.4});
  plantP(B, T, 56.7, 0.4, 3);
  B.flush(g); return g; }});
}
// ---- City Square Mall, 180 Kitchener Road (sgcitysquare): opened 19 Sep 2009 (OSM start_date); OSM w102429452 (4 levels) and the
// parts the app draws (13.8 m mall, 30.3 m block w361112097 = 9 levels). Glass and light metal cladding (estimate).
{
const C0 = pcen(D.citysq.B[0].r), [M] = PD('citysq', C0);
K50('sgcitysquare', '城市广场', 'City Square Mall', D.citysq.A, C0, {r:rOf([M.r]), h:33, lt:{m:1, c:'#e8f2ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const MET = STs('#d6d8d6', 0.35), MET2 = STs('#b9bdbd', 0.3), GL = GLs('#5d7480', 4.2, 2.4), GRN = {c:'#5f7f4a', m:0, lk:0.1};
  for (const q of M.p){
    const low = q.t < 20, y0 = q.b;
    if (y0 > 0.6){ capDn(B.p(MET), q.r, y0); } else { foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 4.2, 0.8); }
    const a = y0 > 0.6 ? y0 : 4.2;
    wallP(B.p(GL), q.r, a, q.t); capP(B.p(low ? GRN : ROOF50), q.r, q.t);
    facadeP(B, q.r, a, q.t, {mul:MET, band:MET2, bay:3.2, fd:0.3, fw:0.08, fh:4.2, bh:0.6});
    wallP(B.p(MET), offP(q.r, -0.1), q.t, q.t + 1.2);
  }
  plantP(B, PO(M.p, 'w361112097').r, 30.3, 0.3, 3);
  B.flush(g); return g; }});
}
// ---- Kampong Kapor Methodist Church, 1 Kampong Kapor Road (sgkgkapor): 1929-30 by Swan and Maclaren, stripped Art Deco with Gothic
// touches (finials, spire), bell tower about 88 ft (26.8 m) with a spire, round clerestory windows, enlarged window over the central
// entrance (Wikipedia). Plan OSM w178437065. Estimates: tower position (the north end, by the road junction), wall heights, cream render, tiled roof.
{
const C0 = pcen(D.kgk.B[0].r), [M] = PD('kgk', C0);
K50('sgkgkapor', '甘榜加贝卫理公会', 'Kampong Kapor Methodist Church', D.kgk.A, C0, {r:rOf([M.r]), h:28, lt:{m:0, c:'#ffe7c4', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB();
  const WALL = {c:'#ece4d2', m:0, lk:0.6}, TRIM = {c:'#f7f3ea', m:0, lk:0.6}, ROOF = '#8f5a46', WIN = {c:'#3a3f4a', m:0, glow:'#ffd9a0', gk:0.8}, DOOR = '#4a3426';
  // the long sanctuary axis from the plan: N end (3.7, -25.3)-(18.5, -21.3), S end (-24.5, 20.5)-(-1.8, 24.0); u runs N -> S... the tower at u1 is the north end
  const P = M.r, ax = Math.atan2(-23.3 - 22.25, 11.1 - -13.15), f = frame(0, 0, ax);
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 8.5); capP(B.p(ROOF50), P, 8.5); bandAtP(B.p(TRIM), P, 7.9, 0.6, 0.15);
  winP(B, P, 1.2, 7.6, 6.4, 4.2, 1.3, 3.6, WIN, {minL:6});
  // pitched sanctuary roof over the main nave (the plan's central strip), clerestory with round windows
  const loc = P.map(p => f.L(p[0], p[1])); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const vm = (v0 + v1)/2, hw = Math.min(6.5, (v1 - v0)/2 - 1);
  bxF(B.p(WALL), f, u0 + 3, u1 - 9, 8.5, 11.5, vm - hw, vm + hw);
  for (const s of [-1, 1]) for (let u = u0 + 6; u < u1 - 10; u += 4.5){ const F = (t, y, w) => f(u + t, y, vm + s*(hw + (w || 0))); shapeP(B.p(WIN), ringPts(0, 10, 0.55, 10), F, 0.05); }
  hipF(B.p(ROOF), f, u0 + 3, u1 - 9, vm - hw, vm + hw, 11.5, 4.2, 0.4, true);
  // bell tower with a spire at the north end (u1)
  const tu = u1 - 4.5, tv = vm; const T = polyF(f, rectO(tu - 3.2, tu + 3.2, tv - 3.2, tv + 3.2));
  wallP(B.p(WALL), T, 0.3, 19.5); capP(B.p(ROOF50), T, 19.5); bandAtP(B.p(TRIM), T, 11.2, 0.5, 0.12); bandAtP(B.p(TRIM), T, 18.8, 0.8, 0.25);
  for (const e of edgesF(T)){ shapeP(B.p(WIN), [[e.L/2 - 0.25, 13.5], [e.L/2 + 0.25, 13.5], [e.L/2 + 0.25, 14.6], [e.L/2 + 0.8, 14.6], [e.L/2 + 0.8, 15.1], [e.L/2 + 0.25, 15.1], [e.L/2 + 0.25, 16.6], [e.L/2 - 0.25, 16.6], [e.L/2 - 0.25, 15.1], [e.L/2 - 0.8, 15.1], [e.L/2 - 0.8, 14.6], [e.L/2 - 0.25, 14.6]], e.F, 0.05);
    shapeP(B.p(DOOR), rectO(e.L/2 - 1.0, e.L/2 + 1.0, 0.3, 3.4), e.F, 0.05); }
  for (const p of T){ const c = f.P(tu, tv); const x = c[0] + (p[0] - c[0])*0.92, z = c[1] + (p[1] - c[1])*0.92; boxP(B.p(TRIM), 0.6, 2.2, 0.6, x, 19.5, z); latheP(B.p(TRIM), [[0.3, 21.7], [0.02, 23.2]], x, z, 4, PI/4); }
  { const c = f.P(tu, tv); latheP(B.p(ROOF), [[2.6, 19.5], [0.15, 26.2], [0.02, 26.8]], c[0], c[1], 4, ax + PI/4); boxP(B.p(TRIM), 0.12, 1.6, 0.12, c[0], 26.6, c[1]); boxP(B.p(TRIM), 0.8, 0.12, 0.12, c[0], 27.6, c[1], -ax); }
  B.flush(g); return g; }});
}
// ---- Foochow Methodist Church, 90 Race Course Road (sgfoochow): OSM w241208738 (no levels, app 12.1 m estimate). Estimates: a gabled
// hall with a front gable and cross, white render, tiled roof.
{
const C0 = pcen(D.fcm.B[0].r), [M] = PD('fcm', C0), P = M.r;
K50('sgfoochow', '福州卫理公会', 'Foochow Methodist Church', D.fcm.A, C0, {r:rOf([P]), h:16, lt:{m:0, c:'#ffe9c8', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB();
  const WALL = {c:'#eeebe4', m:0, lk:0.6}, TRIM = {c:'#c9c2b4', m:0, lk:0.5}, ROOF = '#7d5547', WIN = {c:'#39404a', m:0, glow:'#ffd9a0', gk:0.8};
  // long axis from the plan (19.6, 5.7) -> (-9.6, -18.6)
  const ax = Math.atan2(-18.6 - 5.7, -9.6 - 19.6), f = frame(0, 0, ax), loc = P.map(p => f.L(p[0], p[1]));
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 9.5); capP(B.p(ROOF50), P, 9.5);
  winP(B, P, 1.4, 9, 4.0, 3.6, 1.2, 2.6, WIN, {minL:8});
  hipF(B.p(ROOF), f, u0, u1, v0, v1, 9.5, 4.5, 0.4, true);
  for (const s of [0, 1]){ const u = s ? u1 : u0, F = (t, y, w) => f(u + (s ? 1 : -1)*(w || 0), y, t); slabP(B.p(WALL), [[v0, 9.5], [v1, 9.5], [(v0 + v1)/2, 14.0]], F, -0.05, 0.08); }
  { const F = (t, y, w) => f(u0 - (w || 0), y, t), vm = (v0 + v1)/2; slabP(B.p(TRIM), rectO(vm - 0.15, vm + 0.15, 10.2, 13.0), F, 0.08, 0.2); slabP(B.p(TRIM), rectO(vm - 0.9, vm + 0.9, 11.9, 12.2), F, 0.08, 0.2);
    shapeP(B.p(WIN), mv(rArchO(1.1, 3.2, 6), vm, 5.4), F, 0.1); slabP(B.p('#5a4636'), rectO(vm - 1.3, vm + 1.3, 0.3, 3.4), F, 0.08, 0.12); }
  B.flush(g); return g; }});
}
// ---- Masjid Angullia, 265 Serangoon Road (sgangullia): rebuilt 2018-19, reopened 10 Jan 2020 (Wikipedia): modern, with Gujarati
// patterns and latticework; the 1890s gatehouse on Serangoon Road is a conserved building (URA 2014). Plan OSM w396336447.
// Estimates: 4 storeys (~15.7 m app), white render, lattice screens on the long faces; the gatehouse and the lattice dome are not
// placed (no footprint / position in the data).
{
const C0 = pcen(D.ang.B[0].r), [M] = PD('ang', C0), P = M.r;
K50('sgangullia', '安古利亚回教堂', 'Masjid Angullia', D.ang.A, C0, {r:rOf([P]), h:18, lt:{m:0, c:'#e9fff0', k:0.6, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WALL = {c:'#f2f0ea', m:0, lk:0.6}, LAT = {c:'#d7cdb6', m:0, lk:0.6}, GL = {c:'#46525a', m:0, glow:'#ffe2b0', gk:0.7}, ROOF = '#9a9a92';
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 15.7); capP(B.p(ROOF), P, 15.7); wallP(B.p(WALL), offP(P, -0.1), 15.7, 16.8);
  lobby50(B, P, 0.3, 4.0, 0.8);
  for (const e of edgesF(P)){ if (e.L < 6) continue; const n = Math.max(1, Math.round(e.L/3.2)), bw = e.L/n;
    for (let k = 0; k < n; k++){ shapeP(B.p(GL), rectO(k*bw + 0.4, (k + 1)*bw - 0.4, 4.6, 14.6), e.F, 0.05);
      for (let y = 4.9; y < 14.4; y += 0.95) slabP(B.p(LAT), rectO(k*bw + 0.3, (k + 1)*bw - 0.3, y, y + 0.22), e.F, 0.05, 0.35);
      for (const t of [0.33, 0.66]) slabP(B.p(LAT), rectO(k*bw + bw*t - 0.08, k*bw + bw*t + 0.08, 4.6, 14.6), e.F, 0.05, 0.35); } }
  bandAtP(B.p(LAT), P, 15.0, 0.7, 0.4);
  B.flush(g); return g; }});
}
// ---- Sri Vadapathira Kaliamman Temple, 555 Serangoon Road (sgvadapathira): redesigned 1969 (Neysadurai and Associates), consecrated
// January 1974, entrance towers completed after 1974, stepped pyramid vimanam over the main shrine visible from afar (roots.gov.sg);
// renovated 2015-16. Plan OSM w481614953 (a 17.7 m square turned 45 deg). Estimates: heights (gopuram ~16 m, vimanam ~13 m),
// colours; sculpture shown as abstract coloured tiers only (no figures).
{
const C0 = pcen(D.vada.B[0].r), [M] = PD('vada', C0), P = M.r;
K50('sgvadapathira', '斯里瓦达巴提拉卡里阿曼庙', 'Sri Vadapathira Kaliamman Temple', D.vada.A, C0, {r:rOf([P]), h:17, lt:{m:0, c:'#fff0d6', k:0.7, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), V = mkV();
  const WALL = {c:'#efe6d2', m:0, lk:0.6}, RED = '#b8453a', ROOF = '#bdb3a0', DOOR = '#5a3a26';
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 6.5); capP(B.p(ROOF), P, 6.5);
  // red-and-white stripes on the compound walls, parapet with small merlons
  for (const e of edgesF(P)){ for (let k = 0; k < Math.floor(e.L/0.9); k += 2) shapeP(B.p(RED), rectO(k*0.9 + 0.2, k*0.9 + 0.65, 1.0, 5.6), e.F, 0.04); }
  for (const [x, z, a] of alongP(P, 1.4)) boxP(B.p(WALL), 0.6, 0.7, 0.4, x, 6.5, z, -a);
  // entrance tower (gopuram) on the edge facing Serangoon Road (the NE edge of the square, P[0]->P[1]) - tiered, tapering
  const E = edgesF(P), e = E[0], cx = (e.a[0] + e.b[0])/2 - e.nx*3, cz = (e.a[1] + e.b[1])/2 - e.nz*3, ang = e.ang;
  const tier = ['#e8d7b0', '#d9a25a', '#c96b4a', '#7aa0b8', '#e6c46a', '#c9576a'];
  let w = 9, d = 5.5, y = 0.3;
  frustP(B.p(WALL), cx, cz, w, d, w, d, y, 6.2);
  for (let i = 0; i < 6; i++){ const h = 1.55, w1 = w*0.86, d1 = d*0.86; vAdd(V, tier[i], o => { const t = []; frustP(t, 0, 0, w, d, w1, d1, y + 6.2 + i*h, h);
      const c = Math.cos(-ang), s = Math.sin(-ang); for (let j = 0; j < t.length; j += 3){ const X = t[j], Z = t[j+2]; o.push(cx + X*c + Z*s, t[j+1], cz - X*s + Z*c); } }); w = w1; d = d1; }
  { const yt = y + 6.2 + 6*1.55; const t = []; boxP(t, w + 0.6, 1.2, 1.0, 0, yt, 0); const c = Math.cos(-ang), s = Math.sin(-ang); vAdd(V, '#d9a25a', o => { for (let j = 0; j < t.length; j += 3) o.push(cx + t[j]*c + t[j+2]*s, t[j+1], cz - t[j]*s + t[j+2]*c); });
    for (let k = -2; k <= 2; k++) latheP(B.p('#d8b04a'), [[0.18, yt + 1.2], [0.22, yt + 1.6], [0.02, yt + 2.2]], cx + Math.cos(ang)*k*w/5, cz + Math.sin(ang)*k*w/5, 6); }
  for (const s of [-1, 1, 0]) shapeP(B.p(DOOR), mv(rArchO(s ? 0.7 : 1.1, s ? 2.6 : 3.4, 6), e.L/2 + s*2.8, 0.3), e.F, 0.08);
  // vimanam over the main shrine: square stepped pyramid with a dome top and finial, centre of the compound
  const c = pcen(P); let a = 6.5; y = 6.5;
  for (let i = 0; i < 4; i++){ const a1 = a*0.78, h = 1.6; vAdd(V, tier[(i + 2) % 6], o => frustP(o, c[0], c[1], a, a, a1, a1, y, h)); y += h; a = a1; }
  latheP(B.p('#d9a25a'), [[a*0.7, y], [a*0.75, y + 0.9], [a*0.5, y + 1.8], [0.15, y + 2.4]], c[0], c[1], 8, PI/4);
  latheP(B.p('#d8b04a'), [[0.2, y + 2.4], [0.25, y + 2.9], [0.02, y + 3.6]], c[0], c[1], 6);
  vFlush(g, V, {lk:0.5}); B.flush(g); return g; }});
}
// ---- Little India Arcade, 48 Serangoon Road (sglittleindiaarcade): the block of restored two-storey shophouses between Campbell Lane
// and Hastings Road (OSM w176326884 ... w176326918, 2 levels, gabled; name:zh 小印度拱廊 on w176326900; POI n4747461712 inside).
// Estimates: 3.6 / 3.4 m storeys, pastel colours per unit, five-foot way recessed in the street faces, clay-tile pitched roofs (ridges parallel
// to the street, front and rear halves) with gable ends on the party walls.
{
const C0 = pcen(D.arc.B[4].r), L = PD('arc', C0);
K50('sglittleindiaarcade', '小印度拱廊', 'Little India Arcade', D.arc.A, C0, {r:rOf(L.map(b => b.r)), h:11, lt:{m:0, c:'#ffe4bc', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB();
  const COLS = ['#e9d38c', '#9fc6b5', '#e8b4a0', '#c9d6e8', '#f0e2c0', '#d8c2e0', '#b9d39a'], TRIM = {c:'#f6f2e8', m:0, lk:0.5}, ROOF = '#a4563d',
    WIN = {c:'#3e4a4a', m:0, glow:'#ffd9a0', gk:0.7}, SH = '#4f7a5c', SHOP = {c:'#5a5048', m:0, glow:'#ffcf8a', gk:0.9};
  L.forEach((b, i) => { const P = b.r, W = {c:COLS[i % COLS.length], m:0, lk:0.55};
    foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, 7.0); capP(B.p(ROOF50), P, 7.0);
    // long axis of the unit (its two longest edges run front to back): ridge along it, gable ends on the short edges
    const E = edgesF(P).sort((a, c) => c.L - a.L), ax = E[0].ang, c = pcen(P), f = frame(c[0], c[1], ax), loc = P.map(p => f.L(p[0], p[1]));
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    // pitched roofs with the ridges parallel to the street (front and rear halves of the deep unit), gable ends on the party walls
    const um = (u0 + u1)/2;
    for (const [ua, ub] of [[u0, um], [um, u1]]){ const uc = (ua + ub)/2, h = 2.0, ov = 0.45;
      quadP(B.p(ROOF), f(ua - ov, 7.0, v0), f(ua - ov, 7.0, v1), f(uc, 7.0 + h, v1), f(uc, 7.0 + h, v0)); quadP(B.p(ROOF), f(ub + ov, 7.0, v1), f(ub + ov, 7.0, v0), f(uc, 7.0 + h, v0), f(uc, 7.0 + h, v1));
      for (const v of [v0, v1]) triP(B.p(W), f(ua, 7.0, v), f(ub, 7.0, v), f(uc, 7.0 + h, v)); }
    for (const s of [0, 1]){ const u = s ? u1 : u0, F = (t, y, w) => f(u + (s ? 1 : -1)*(w || 0), y, t);
      // street faces (the short ends): upper windows with shutters, ground shopfront behind the five-foot way and its columns
      const vm = (v0 + v1)/2, hw = (v1 - v0)/2;
      for (const d of [-0.5, 0.5]){ shapeP(B.p(WIN), rectO(vm + d*hw - 0.55, vm + d*hw + 0.55, 4.3, 6.2), F, 0.06); for (const sd of [-1, 1]) shapeP(B.p(SH), rectO(vm + d*hw + sd*0.6, vm + d*hw + sd*1.05, 4.3, 6.2), F, 0.08); }
      slabP(B.p(TRIM), rectO(v0, v1, 6.5, 7.0), F, 0, 0.2);
      shapeP(B.p(SHOP), rectO(v0 + 0.6, v1 - 0.6, 0.3, 3.1), F, -1.6);
      quadP(B.p(TRIM), F(v0, 3.4, -1.6), F(v1, 3.4, -1.6), F(v1, 3.4, 0), F(v0, 3.4, 0));
      for (const v of [v0 + 0.25, v1 - 0.25]){ const p = F(v, 0, -0.2); boxP(B.p(TRIM), 0.45, 3.1, 0.45, p[0], 0.3, p[2]); } }
    bandAtP(B.p(TRIM), polyF(f, rectO(u0, u1, v0, v1)), 3.6, 0.35, 0.1);
  });
  B.flush(g); return g; }});
}
// ---- Connexion, 1 Farrer Park Station Road (sgconnexion): the integrated hospital and hotel development over Farrer Park MRT
// (Farrer Park Hospital POI n6746490215, One Farrer Hotel POI n4302905874). Anchor corrected: the target row sat on "Farrer Park Suites"
// (w454195160), a separate residential block 95 m south; this key stands on OSM w435471152 "Connexion" (6-level podium) with the curved
// tower part w439271878 (levels 6-20, app 19.8-66.6 m = data). Corrected refs: SC/lm50/sg50d/ref_sg50d_2.json. Glass colours: estimate.
{
const C0 = pcen(D.cnx.B[0].r), [M] = PD('cnx', C0), T = PBT(M.p, 19.8, 66.6).r;
K50('sgconnexion', '花拉公园医院', 'Connexion (Farrer Park Hospital)', D.cnx.A, C0, {r:rOf([M.r]), h:70, lt:{m:1, c:'#e6f0ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const POD = STs('#dcdcd6', 0.3), MET = STs('#c3c6c4', 0.3), GL = GLs('#5f7c88', 3.3, 1.8), GLP = GLs('#4f6470', 4.0, 2.4), GRN = {c:'#678a4f', m:0, lk:0.1};
  foundP(B.p(FOUND50), M.r); lobby50(B, M.r, 0.3, 5.0, 1.0); capP(B.p(ROOF50), offP(M.r, 1.0), 5.0);
  wallP(B.p(POD), M.r, 5.0, 19.8); capP(B.p(GRN), M.r, 19.8); ribP(B.p(GLP), M.r, 6.5, 19.5, 3.6, 1.8, 0.05); wallP(B.p(POD), offP(M.r, -0.15), 19.8, 21.0);
  tw50(B, T, 19.8, 66.6, {sty:'cw', gl:GL, fr:MET, fh:3.3, bay:1.8, par:1.6});
  plantP(B, T, 66.6, 0.5, 2.6);
  B.flush(g); return g; }});
}
