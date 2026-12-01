// ================= Bishan, Thomson and Ang Mo Kio (medium detail) =================

// ---- Junction 8, 9 Bishan Place (sgjunction8): OSM w620515713 "Junction 8" with its parts w741897577 (mall podium, 4 levels; app 0-13.8 m)
// and w103290794 (office tower, 11 levels from level 4; app 13.2-36.9 m). Estimates: the tower top (~50 m from its 15 levels at ~3.4 m; the
// app's 36.9 m is too low for 11 office storeys on a 4-storey podium), colours, facade rhythm. Night: lit windows.
{
const C0 = pcen(D.j8.B[0].r), [M] = PD('j8', C0), POD = PO(M.p, 'w741897577') || M, TW = PO(M.p, 'w103290794');
K50('sgjunction8', '第八站', 'Junction 8', D.j8.A, C0, {r:rOf([M.r]) + 3, h:51, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e3ddd2', 0.5), W2 = STs('#9a8f84', 0.4), GL = GLs('#3d5664', 4.2, 2.6), GLt = GLs('#4a6575', 3.4, 2.4), FR = STs('#d8dadb', 0.6);
  mall50(B, M.r, 0, 13.8, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.4, par:1.0, fb:7});
  if (TW){ capDn(B.p(FR), TW.r, 13.2); tw50(B, TW.r, 13.8, 50.4, {sty:'rib', gl:GLt, fr:FR, mul:FR, fh:3.4, bay:3.0, sh:1.1});
    wallP(B.p(FR), offP(TW.r, -0.1), 50.4, 51.6); plantP(B, TW.r, 50.4, 0.35, 2.6); }
  plainX(B, 'j8', C0);
  B.flush(g); return g; }});
}

// ---- AMK Hub, 53 Ang Mo Kio Avenue 3 (sgamkhub): OSM w153136696 "Ang Mo Kio Hub" (opened 2007; OSM 7 levels incl. basements; app 17.7 m)
// with the three app pieces on its north side (17.7 m; one raised from 4.2 m), which the app draws as part of the hub. Estimates: facade
// (glass ribbons, white and grey cladding), roof plant. Night: lit windows.
{
const C0 = pcen(D.amk.B[0].r), L = PD('amk', C0);
K50('sgamkhub', '宏茂桥中心', 'AMK Hub', D.amk.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:19, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ecebe6', 0.55), W2 = STs('#7d8a92', 0.4), GL = GLs('#3e5a69', 4.4, 2.6);
  for (const b of L){ if (b.b > 0.6) raisedP(B, b.r, b.b, b.h, W, ROOF50, 0); else mall50(B, b.r, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:4.4, gk:0.45, par:1.0, fb:7.5}); }
  plantP(B, scP(L[0].r, 0.5), L[0].h, 0.45, 2.6);
  B.flush(g); return g; }});
}

// ---- Thomson Plaza, 301 Upper Thomson Road (sgthomsonplaza): opened 1979, 3 levels + basement (OSM w117035196); the model uses the app's seven
// pieces of the mall (11.1 m, two raised from 4.3 m) and rebuilds plainly the terrace houses its hull covers. Estimates: facade, colours.
// Night: lit windows.
{
const C0 = pcen(D.tp.B[0].r), L = PD('tp', C0);
K50('sgthomsonplaza', '汤申广场', 'Thomson Plaza', D.tp.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:12, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e0d0', 0.5), W2 = STs('#a3633f', 0.4), GL = GLs('#3e5560', 3.8, 2.6);
  for (const b of L){ if (b.b > 0.6) raisedP(B, b.r, b.b, b.h, W, ROOF50, 0); else mall50(B, b.r, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:3.8, gk:0.4, par:0.9, fb:6.5, can:areaP(b.r) > 1000 ? '#d9d6cf' : false}); }
  plainX(B, 'tp', C0);
  B.flush(g); return g; }});
}

// ---- Bishan Stadium, 5 Bishan Street 14 (sgbishanstadium): the app's grandstand pieces on the west side (14.6 m, one raised from 4.2 m) and
// the east terrace piece (6.1 m); the app also draws the pitch as a 17.1 m block (no OSM building) - this key replaces it with the pitch.
// The satellite view shows the roofed west grandstand, open terraces north (dark seats), east (red seats) and south (yellow seats), a red
// running surface round the pitch. Estimates: terrace sizes and heights (read off the satellite view), seat rows, roof form. Night: no lights modelled (masts not verified).
{
const C0 = pcen(D.bst.B[0].r), L = PD('bst', C0), [PI0, G1, G2, G3, E4] = L;
K50('sgbishanstadium', '碧山体育场', 'Bishan Stadium', D.bst.A, C0, {r:rOf(L.map(b => b.r)) + 30, h:15, lt:{m:0, c:'#fff6e8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const GRS = {c:'#4f8a3a', m:0, lk:0.1}, TRK = STs('#a5513d', 0.2), CON = STs('#cfcac0', 0.45), RF = STs('#e8e9e6', 0.6), W = STs('#d9d4c8', 0.5),
    SN = STs('#2f3b52', 0.3), SE = STs('#9b2f2f', 0.3), SS = STs('#b9a33e', 0.3), POST = STs('#c9cbc8', 0.5), LAMP = {c:'#fffbe8', m:0, glow:'#fff6d8', gk:1.2};
  const PP = PI0.r, X = obb50(PP); let ang = X.ang - HP; if (Math.cos(ang) < 0) ang += PI;
  const ex = (P, d) => offP(P, -d);
  capP(B.p(TRK), ex(PP, 7), 0.32); capP(B.p(GRS), PP, 0.36);
  // grandstand (data pieces): concrete stand, seat rake facing the pitch, white roof canopy
  for (const b of [G1, G2, G3]){ if (b.b > 0.6) raisedP(B, b.r, b.b, 7.5, W, CON, 0); else { foundP(B.p(FOUND50), b.r); wallP(B.p(W), b.r, 0.3, 7.5); capP(B.p(CON), b.r, 7.5); } }
  { const Q = G1.r, Y = obb50(Q), fr = Y.f, sgn = fr.L(0, 0)[1] > (Y.v0 + Y.v1)/2 ? 1 : -1;
    for (let i = 0; i < 9; i++){ const v0 = sgn > 0 ? Y.v1 - (i + 1)*1.6 : Y.v0 + i*1.6; bxF(B.p(i % 2 ? SE : CON), fr, Y.u0 + 1, Y.u1 - 1, 0.3, 1.0 + i*0.7, v0, v0 + 1.6); }
    const RQ = rectF(fr, Y.u0 - 1, Y.u1 + 1, Y.v0 - 2, Y.v1 + 2); capDn(B.p(RF), RQ, 13.6); wallP(B.p(RF), RQ, 13.6, 14.6); capP(B.p(RF), RQ, 14.6);
    for (let u = Y.u0; u <= Y.u1; u += 8){ const p = fr.P(u, sgn > 0 ? Y.v0 : Y.v1); segP(B.p(POST), [p[0], 0.3, p[1]], [p[0], 13.6, p[1]], 0.3, 6); }
    for (let u = Y.u0 + 2; u < Y.u1; u += 4){ const a = fr.P(u, Y.v0 - 2), b2 = fr.P(u, Y.v1 + 2); segP(B.p(POST), [a[0], 14.7, a[1]], [b2[0], 14.7, b2[1]], 0.12, 4); } }
  // open terraces (satellite): north, east, south of the pitch, rising away from it
  const pc = pcen(PP), F = frame(pc[0], pc[1], ang + 0.0);
  terraceF(B.p(SN), B.p(CON), F, -24, 30, -74, -60, 9, 0.45, 1.55, -1);
  terraceF(B.p(SE), B.p(CON), frame(pc[0], pc[1], ang + HP), -46, 38, -64, -44, 11, 0.45, 1.8, -1);
  terraceF(B.p(SS), B.p(CON), F, -29, 29, 58, 83, 12, 0.45, 2.0, 1);
  if (E4){ foundP(B.p(FOUND50), E4.r); }
  plainX(B, 'bst', C0);
  B.flush(g); return g; }});
}
