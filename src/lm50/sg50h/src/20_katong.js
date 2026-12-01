// ================= Katong, Joo Chiat, Marine Parade and Paya Lebar (medium detail) =================

// ---- Parkway Parade, 80 Marine Parade Road (sgparkway): OSM w44121572 "Parkway Parade" with the app's parts - the mall podium w561552045
// (0-23.7 m) and the office tower w561552049 (23.1-79.8 m) at its north-west corner; two raised link pieces (4.2-23.7 m). Heights are the
// app's (data, not verified). Estimates: facade rhythm and colours (light podium with glass ribbons, tower in dark glass with light
// spandrels), roof plant. Night: lit windows.
{
const C0 = pcen(D.pk.B[0].r), [M] = PD('pk', C0), POD = PO(M.p, 'w561552045'), TW = PO(M.p, 'w561552049'), LK = M.p.filter(q => q.o === '-');
K50('sgparkway', '百汇广场', 'Parkway Parade', D.pk.A, C0, {r:rOf([M.r]) + 3, h:83, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e3ded2', 0.5), W2 = STs('#a9a49a', 0.45), GL = GLs('#3e5664', 4.6, 2.6), GLt = GLs('#2f4552', 3.6, 2.4), FR = STs('#d8dbd8', 0.55);
  mall50(B, POD.r, 0, 23.7, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.4, par:1.0, fb:8});
  plantP(B, scP(POD.r, 0.5), 23.7, 0.4, 3);
  for (const q of LK) raisedP(B, q.r, q.b, q.t, W, ROOF50);
  capDn(B.p(W), TW.r, 23.1); tw50(B, TW.r, 23.7, 79.8, {sty:'rib', gl:GLt, fr:FR, mul:FR, fh:3.6, bay:3.2, sh:1.1});
  wallP(B.p(FR), offP(TW.r, -0.1), 79.8, 81.4); plantP(B, TW.r, 79.8, 0.4, 3); lavP(B.p(LAV50), [TW.r[0], TW.r[4]], 83);
  plainX(B, 'pk', C0);
  B.flush(g); return g; }});
}

// ---- i12 Katong, 112 East Coast Road (sgi12katong): OSM w44121574 "i12 Katong" with the app's parts (mall body w561552015 0-13.8 m, upper
// block w561552014 13.2-20.4 m, a raised piece 4.2-13.8 m). Heights: data. Estimates: glass ribbon facade with vertical fins, light grey
// cladding, rooftop plant and solar rows (the satellite view shows a roof covered in panels). Night: lit windows.
{
const C0 = pcen(D.i12.B[0].r), [M] = PD('i12', C0), BODY = PO(M.p, 'w561552015'), UP = PO(M.p, 'w561552014'), RS = M.p.filter(q => q.o === '-');
K50('sgi12katong', 'i12 Katong', 'i12 Katong', D.i12.A, C0, {r:rOf([M.r]) + 3, h:22, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#dcdcd8', 0.5), W2 = STs('#7f878b', 0.45), GL = GLs('#3b5563', 4.4, 2.6);
  mall50(B, BODY.r, 0, 13.8, {wall:W, wall2:W2, gl:GL, fh:4.4, gk:0.45, par:0.8, fb:4});
  capDn(B.p(W), UP.r, 13.2); wallP(B.p(W2), UP.r, 13.8, 20.4); capP(B.p(ROOF50), UP.r, 20.4); bandAtP(B.p(GL), UP.r, 15, 3.6, 0.05); finsP(B.p(W), UP.r, 13.8, 20.4, 3.5, 0.5, 0.3);
  solarP(B.p({c:'#3a4656', m:0, lk:0.7}), UP.r, 20.4, edgeAng(UP.r, 0), 2.6, 1.8, 1.5);
  for (const q of RS) raisedP(B, q.r, q.b, q.t, W, ROOF50);
  B.flush(g); return g; }});
}

// ---- Katong Antique House, 208 East Coast Road (sgkatongac): OSM w561551904 (addr:housenumber 208 East Coast Road, the museum's address in
// OSM n10992282619 "Katong Antique House"); a two-storey Peranakan shophouse in the terrace 204-220 East Coast Road. Estimates: the facade
// (five-foot way arcade, two upper windows with shutters, pilasters, cornice), the pastel colour, the clay-tile roof pitched along the
// terrace, the 7 m eaves (app height). Night: warm floodlight.
{
const C0 = pcen(D.kah.B[0].r), [M] = PD('kah', C0), P = M.r;
const road = [[-11, 23], [29, -2]].map(p => [p[0] - C0[0], p[1] - C0[1]]);
K50('sgkatongac', '加东古董屋', 'Katong Antique House', D.kah.A, C0, {r:rOf([P]) + 2, h:10, lt:{m:0, c:'#ffe2b8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const FAC = STs('#cfe0d2', 0.5), TRIM = STs('#f4f1e8', 0.55), TILE = STs('#b4553a', 0.35), SHUT = STs('#3f6b57', 0.4), WIN = {c:'#4b3a2e', m:0, lk:0.4, glow:'#ffcf90', gk:0.5}, SIDE = STs('#e8e2d4', 0.45);
  // front = the edge whose midpoint is nearest East Coast Road
  const E = edgesF(P), dl = p => { const [a, b] = road, L = Math.hypot(b[0] - a[0], b[1] - a[1]); return Math.abs((b[0] - a[0])*(a[1] - p[1]) - (a[0] - p[0])*(b[1] - a[1]))/L; };
  let fe = E[0]; for (const e of E){ const m = [(e.a[0] + e.b[0])/2, (e.a[1] + e.b[1])/2]; if (dl(m) < dl([(fe.a[0] + fe.b[0])/2, (fe.a[1] + fe.b[1])/2])) fe = e; }
  foundP(B.p(FOUND50), P); wallP(B.p(SIDE), P, 0.3, 7.0);
  const F = fe.F, Lw = fe.L;
  // five-foot way: arcade piers in front of a recessed shopfront
  shapeP(B.p(WIN), rectO(1.0, Lw - 1.0, 0.3, 3.0), F, -1.8);
  for (const u of [0.35, Lw - 0.35]) slabP(B.p(FAC), rectO(u - 0.35, u + 0.35, 0.3, 3.6), F, -2.0, 0.05);
  shapeP(B.p(FAC), rectO(0, Lw, 3.0, 7.0), F, 0.04); quadP(B.p(TRIM), F(0, 3.0, 0), F(Lw, 3.0, 0), F(Lw, 3.0, -2.0), F(0, 3.0, -2.0));
  for (const k of [0.3, 0.7]){ const u = Lw*k; shapeP(B.p(WIN), rectO(u - 0.6, u + 0.6, 3.9, 6.0), F, 0.08); for (const s of [-1, 1]) shapeP(B.p(SHUT), rectO(u + s*0.6 - (s > 0 ? 0 : 0.5), u + s*0.6 + (s > 0 ? 0.5 : 0), 3.9, 6.0), F, 0.1); }
  for (const u of [0.15, Lw/2, Lw - 0.15]) slabP(B.p(TRIM), rectO(u - 0.15, u + 0.15, 3.0, 7.0), F, 0.04, 0.2);
  slabP(B.p(TRIM), rectO(-0.1, Lw + 0.1, 6.6, 7.2), F, 0.04, 0.35); slabP(B.p(TRIM), rectO(-0.1, Lw + 0.1, 3.4, 3.65), F, 0.04, 0.25);
  // clay-tile roof pitched to front and back (ridge along the terrace)
  const Y = uvBox([P], F(0, 0, 0)[0], F(0, 0, 0)[2], fe.ang); hipF(B.p(TILE), Y.f, Y.u0, Y.u1, Y.v0, Y.v1, 7.2, 2.2, 0.4, true);
  B.flush(g); return g; }});
}

// ---- Chinese Swimming Club, 21 Amber Road (sgchineseswim): OSM w334113473 inside the club's OSM land-use area w44133231 "Chinese Swimming
// Club" (the club occupies three plots with two Olympic-size pools and a baby pool, NLB Infopedia). OSM tags its parts: a concrete block
// w805199565 (4 levels, #D3D0C9, roof #C4BAB8; app 13.8 m) and a glass part w805199564 (#668587, curved west end); the two pools next to
// it are OSM w376921503 / w376921504. Estimates: the glass part's height (8 m), window rhythm, pool coping. Night: lit windows.
{
const C0 = pcen(D.csc.B[0].r), L = PD('csc', C0), M = L[0], CON = M.p[0].r, POOLS = [L[1].r, L[2].r];
const GLASS = (() => { const P = M.r; return P.filter(p => !inPolyS(offP(CON, -0.3), p[0], p[1]) || true); })();
K50('sgchineseswim', '中华游泳会', 'Chinese Swimming Club', D.csc.A, C0, {r:rOf([M.r].concat(POOLS)) + 3, h:15, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const CONc = STs('#d3d0c9', 0.5), RFc = STs('#c4bab8', 0.45), GLc = GLs('#668587', 3.6, 2.4), CP = STs('#ece8de', 0.5);
  // glass part: the whole outline to 8 m (the concrete block rises through it)
  foundP(B.p(FOUND50), M.r); wallP(B.p(GLc), M.r, 0.3, 8); capP(B.p(RFc), M.r, 8); bandAtP(B.p(CONc), M.r, 3.9, 0.5, 0.08); wallP(B.p(CONc), offP(M.r, -0.1), 8, 8.8);
  wallP(B.p(CONc), CON, 8, 13.8); capP(B.p(RFc), CON, 13.8); winP(B, CON, 8.6, 13.4, 3.6, 3.0, 1.8, 1.7, GLc, {minL:3}); wallP(B.p(CONc), offP(CON, -0.1), 13.8, 14.8);
  for (const Q of POOLS){ capP(B.p(WATER50), Q, 0.38); const R2 = offP(Q, -1.2); for (const e of edgesF(R2)) shapeP(B.p(CP), rectO(0, e.L, 0.3, 0.45), e.F, 0); capHoleP(B.p(CP), R2, [Q.slice().reverse()], 0.42); }
  B.flush(g); return g; }});
}

// ---- Paya Lebar Square, 60 Paya Lebar Road (sgplsquare): OSM w218269179 "Paya Lebar Square" (retail podium, 3 levels) with the office
// block w463063311 (app 0-9.9 / 9.9-43.5 m). Heights: data. Estimates: the podium height over the rest of the outline (9.9 m), the office
// curtain wall (blue-grey glass, aluminium mullions and spandrels), the planted roof. Night: lit windows.
{
const C0 = pcen(D.pls.B[0].r), [M] = PD('pls', C0), T = M.p[1].r;
K50('sgplsquare', '巴耶利峇广场', 'Paya Lebar Square', D.pls.A, C0, {r:rOf([M.r]) + 3, h:47, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d6d6d2', 0.5), W2 = STs('#8b9296', 0.45), GL = GLs('#3f5868', 4.5, 2.6), GLt = GLs('#4c6676', 3.8, 2.4), FR = STs('#c8cdcf', 0.6);
  mall50(B, M.r, 0, 9.9, {wall:W, wall2:W2, gl:GL, fh:4.5, gk:0.45, par:0.9, fb:6});
  capP(B.p(GRN50), offP(M.r, 4), 10.0);
  tw50(B, T, 9.9, 43.5, {sty:'cw', gl:GLt, fr:FR, mul:FR, band:FR, fh:3.8, bay:3.0});
  wallP(B.p(FR), offP(T, -0.1), 43.5, 45.0); plantP(B, T, 43.5, 0.35, 3);
  B.flush(g); return g; }});
}

// ---- Joo Chiat Complex, 1 Joo Chiat Road (sgjoochiatcx): OSM w201904038 "Joo Chiat Complex" (HDB shopping complex, 5 levels; app 15.3 m).
// Estimates: a two-storey shop and market podium with a dark grey low hipped roof over it (satellite view) and the upper storeys stepped
// in, facade colours, window rhythm. Night: lit windows.
{
const C0 = pcen(D.jcc.B[0].r), [M] = PD('jcc', C0), P = M.r;
K50('sgjoochiatcx', '如切坊', 'Joo Chiat Complex', D.jcc.A, C0, {r:rOf([P]) + 3, h:20, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e1d2', 0.5), W2 = STs('#b9533e', 0.4), GL = GLs('#3e4a52', 3.2, 2.0), RF = STs('#4f5559', 0.35);
  foundP(B.p(FOUND50), P); shopP(B, P, 4.6, 0.8, 4.6, 2.0, W);
  wallP(B.p(W), P, 4.9, 8.6); bandAtP(B.p(GL), P, 5.6, 2.0, 0.05); bandAtP(B.p(W2), P, 8.0, 0.6, 0.1);
  const Q = offP(P, 4); wallP(B.p(W), Q, 8.6, 15.3); capP(B.p(ROOF50), Q, 15.3); winP(B, Q, 9.0, 15.0, 3.2, 3.2, 1.6, 1.6, GL, {minL:3});
  hipLoft(B.p(RF), Q, 15.3, 3.2, Math.min(9, Math.sqrt(areaP(Q))/5), 0.8);
  { const t = []; capHoleP(t, P, [Q.slice().reverse()], 8.6); for (const v of t) B.p(RF).push(v); }
  B.flush(g); return g; }});
}

// ---- Kuan Im Tng Temple, 62 Tembeling Road (sgkuanimtng; place of worship): OSM w189211485 "Kuan Im Tng Temple" (5 levels; app 17.7 m).
// Estimates: a multi-storey temple block with cream walls, red columns on the entrance front and a Chinese hip-and-gable roof of orange
// glazed tiles on top (the satellite view shows orange tiled roofs over the building), eaves 13.5 m, ridge 18 m, the entrance side (the
// edge nearest the road to the west). No figures, no script. Night: warm floodlight.
{
const C0 = pcen(D.kit.B[0].r), [M] = PD('kit', C0), P = M.r;
K50('sgkuanimtng', '观音堂', 'Kuan Im Tng Temple', D.kit.A, C0, {r:rOf([P]) + 4, h:20, lt:{m:0, c:'#ffdcae', k:0.5, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WL = STs('#efe6d2', 0.5), RED = STs('#a8281e', 0.4), TILE = STs('#d9772e', 0.5), GOLD = {c:'#c9a04a', m:0, lk:0.8, glow:'#ffd080', gk:0.3}, WIN = {c:'#5a3a2a', m:0, lk:0.4, glow:'#ffc880', gk:0.5};
  const Y = obb50(P), f = Y.f, Q = rectF(f, Y.u0 + 1, Y.u1 - 1, Y.v0 + 1, Y.v1 - 1);
  foundP(B.p(FOUND50), P); capP(B.p(STs('#c9c0b0', 0.4)), P, 0.5); wallP(B.p(STs('#c9c0b0', 0.4)), P, 0.3, 0.5);
  wallP(B.p(WL), Q, 0.5, 13.5); capP(B.p(ROOF50), Q, 13.5);
  for (const e of edgesF(Q)){ const n = Math.max(1, Math.round(e.L/4.5)); for (let y = 1.0; y < 12.5; y += 4.2) for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(WIN), rectO(u - 0.8, u + 0.8, y + 1.0, y + 3.0), e.F, 0.05); }
    for (let y = 4.6; y < 13; y += 4.2) shapeP(B.p(RED), rectO(0, e.L, y, y + 0.4), e.F, 0.08); }
  // entrance colonnade on the west-facing long side
  const E = edgesF(Q); let fe = E[0]; for (const e of E){ const m = (e.a[0] + e.b[0])/2; if (e.L > 15 && m < (fe.a[0] + fe.b[0])/2) fe = e; }
  for (let k = 1; k < 6; k++){ const p = fe.F(k*fe.L/6, 0, 2.2); segP(B.p(RED), [p[0], 0.5, p[2]], [p[0], 4.4, p[2]], 0.3, 8); }
  { const a = fe.F(0, 4.4, 0), b = fe.F(fe.L, 4.4, 0), c = fe.F(fe.L, 4.4, 2.8), d = fe.F(0, 4.4, 2.8); quadP(B.p(TILE), a, b, [c[0], c[1] - 0.8, c[2]], [d[0], d[1] - 0.8, d[2]]); }
  const rc = pcen(Q), a0 = (Y.u1 - Y.u0)/2 + 0.2, b0 = (Y.v1 - Y.v0)/2 + 0.2;
  roofP(B.p(TILE), rc[0], rc[1], a0, b0, a0*0.6, 0, 13.5, 4.3, {ry:-Y.f.a, lift:1.1, pw:1.5, gab:0.65, gcol:B.p(RED), fas:0.4, fo:B.p(RED), hips:B.p(GOLD), ridge:B.p(GOLD), rr:0.3});
  for (const s of [-1, 1]){ const p = f(s*a0*0.6, 0, 0); chiweiP(B.p(GOLD), p[0] + rc[0] - f(0, 0, 0)[0], 17.9, p[2] + rc[1] - f(0, 0, 0)[2], f.a + (s > 0 ? 0 : PI), 1.3); }
  B.flush(g); return g; }});
}

// ---- Masjid Kassim, 450 Changi Road (sgmasjidkassim; place of worship): OSM w306119361 "Masjid Kassim" with its parts w817798822 (west
// block, app 10.5 m), w817798820 (east, app 10.5 m) and w817798821 (east, app 7.2 m). The satellite view shows a large green ribbed dome
// over the east part (about 24 m across) and a flat-roofed block on the west. Estimates: dome size, rise (7.5 m) and rib count (14), wall
// colours (white with green trim), window arches. No script. Night: soft warm floodlight, the dome lit green-white.
{
const C0 = pcen(D.mk.B[0].r), [M] = PD('mk', C0), WB = PO(M.p, 'w817798822').r, E1 = PO(M.p, 'w817798820').r, E2 = PO(M.p, 'w817798821').r;
K50('sgmasjidkassim', '卡辛回教堂', 'Masjid Kassim', D.mk.A, C0, {r:rOf([M.r]) + 3, h:20, lt:{m:0, c:'#f0fff0', k:0.45, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WH = STs('#f1efe8', 0.55), GR = {c:'#3f8a5a', m:0, lk:0.55, glow:'#c8ffd8', gk:0.25}, GRT = STs('#2f6e48', 0.4), WIN = {c:'#3c4a4f', m:0, lk:0.6, glow:'#ffe6b0', gk:0.5};
  for (const [Q, h] of [[WB, 10.5], [E2, 7.2], [E1, 10.5]]){ foundP(B.p(FOUND50), Q); wallP(B.p(WH), Q, 0.3, h); capP(B.p(ROOF50), Q, h); bandAtP(B.p(GRT), Q, h - 0.8, 0.5, 0.1);
    for (const e of edgesF(Q)){ if (e.L < 4) continue; const n = Math.max(1, Math.round(e.L/3.6)); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(WIN), mv(pArchO(0.7, 3.2, 5), u, 1.4), e.F, 0.05); if (h > 9) shapeP(B.p(WIN), mv(pArchO(0.6, 2.2, 5), u, 5.8), e.F, 0.05); } } }
  wallP(B.p(WH), offP(WB, -0.1), 10.5, 11.6); plantP(B, WB, 10.5, 0.35, 2.4);
  // the ribbed dome over the east part
  const c = pcen(E1.concat(E2)), r = 12, n = 14;
  latheP(B.p(WH), [[r + 0.3, 10.5], [r + 0.3, 11.4], [r, 11.4]], c[0], c[1], 28);
  for (let i = 0; i < n; i++){ const a0 = i/n*TAU, a1 = (i + 1)/n*TAU, am = (a0 + a1)/2, S = [];
    for (let j = 0; j <= 6; j++){ const t = j/6, rr = r*Math.cos(t*HP), y = 11.4 + 7.5*Math.sin(t*HP), bulge = 1 + 0.06*Math.sin(t*PI);
      S.push([[c[0] + Math.cos(a0)*rr, y, c[1] + Math.sin(a0)*rr], [c[0] + Math.cos(am)*rr*bulge, y + 0.25*Math.sin(t*PI), c[1] + Math.sin(am)*rr*bulge], [c[0] + Math.cos(a1)*rr, y, c[1] + Math.sin(a1)*rr]]); }
    sheetP(B.p(GR), S); for (let j = 0; j < 6; j++) segP(B.p(GRT), S[j][0], S[j + 1][0], 0.12, 4); }
  latheP(B.p(GRT), [[0.4, 18.8], [0.5, 19.3], [0.05, 20.4]], c[0], c[1], 8);
  B.flush(g); return g; }});
}
