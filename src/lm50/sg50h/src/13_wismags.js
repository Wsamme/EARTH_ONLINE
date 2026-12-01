// ================= Wisma Geylang Serai, 1 Engku Aman Turn (sgwismags, hero) =================
// Verified: civic and cultural centre of the People's Association, completed 2018, by Design-Environment Group Architects (Chan Seng Kee):
// massing likened to a ketupat and interwoven serai leaves, hovering masses with cut-away windows, two-tiered pitched-roofed serambi on the
// upper levels fronted by latticed doors, inclined "stilts" running down in front of the lower storeys, elements of the Malay house and the
// shophouse, a public plaza at the junction (archnet.org); its double-pitched roofs recall the traditional Malay kampung house (Time Out);
// it houses the Geylang Serai Community Club with badminton courts. Plan: OSM w427563005 "Wisma Geylang Serai". Roof layout from the
// satellite view: four large gabled roofs along the north side and five narrower gabled serambi along the south side, all with ridges
// running across the building, flat planted terraces between them. Estimates: all heights (body 9 m; north halls' eaves 15 m and ridges
// 21 m; serambi lower tier at 10.2-11.6 m, upper eaves 13.6 m, ridges 18.2 m), roof positions and sizes (measured on the satellite view), the
// lattice pattern, the stilt spacing, colours (dark grey roofs from the satellite; timber-toned lattice and light walls).
// Night: warm light behind the lattice screens, lit windows.
{
const C0 = pcen(D.wgs.B[0].r), [M] = PD('wgs', C0), P = M.r;
const sh = p => [p[0] - C0[0], p[1] - C0[1]], A = -0.177;
const NR = [[-46.8, -7.8, 15, 31], [-13.3, -12.5, 20, 31], [21.0, -19.5, 14, 30], [41.3, -23.7, 20, 26]];
const SR = [[-42.4, 23.4, 11, 25], [-27.3, 21.8, 8, 22], [-12.2, 17.9, 12, 20], [6.6, 14.8, 9, 20], [25.3, 10.9, 12, 19]];
K50('sgwismags', '芽笼士乃文化馆', 'Wisma Geylang Serai', D.wgs.A, C0, {r:rOf([P]) + 4, h:22, lt:{m:1, c:'#ffe7c4', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const WL = STs('#e9e4d8', 0.5), WL2 = STs('#c9c2b3', 0.45), RF = STs('#4e5357', 0.35), RF2 = STs('#62676b', 0.35), TMB = {c:'#a0723f', m:0, lk:0.45, glow:'#ffcf8a', gk:0.45},
    GL = GLs('#3d4c55', 4.2, 2.6), COLc = STs('#d8d3c8', 0.5);
  const YB = 9;
  // ---- body: three storeys over the whole plan, recessed glazed ground floor, planted roof terraces ----
  foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 4.5, 1.2); capDn(B.p(WL), offP(P, 1.2), 4.5);
  wallP(B.p(WL), P, 4.5, YB); capP(B.p(GRN50), offP(P, 0.6), YB + 0.05); capP(B.p(ROOF50), P, YB); wallP(B.p(WL2), offP(P, -0.1), YB, YB + 1.1);
  bandAtP(B.p(GL), P, 5.6, 2.2, 0.05);
  // ---- north halls: gabled roofs over raised blocks (cut-away windows) ----
  for (const [x, z, w, d] of NR){ const c = sh([x, z]), f = frame(c[0], c[1], A + HP), Q = rectF(f, -d/2, d/2, -w/2, w/2);
    wallP(B.p(WL), Q, YB, 15); capP(B.p(ROOF50), Q, 15);
    for (const e of edgesF(Q)){ if (e.L < 8) continue; for (let u = 2; u < e.L - 3; u += 4.5) shapeP(B.p(GL), rectO(u, u + 2.6, YB + 1.4, 14), e.F, 0.05); }
    hipF(B.p(RF), f, -d/2, d/2, -w/2, w/2, 15, 6, 1.0, true);
    shapeP(B.p(TMB), [[-w/2 + 1.5, 15.3], [w/2 - 1.5, 15.3], [0, 20.2]], (u, v, ww) => f(d/2 + 0.9 + (ww || 0), v, u), 0.05); }
  // ---- south serambi: two-tier pitched roofs, latticed gable fronts, inclined stilts down to the ground ----
  for (const [x, z, w, d] of SR){ const c = sh([x, z]), f = frame(c[0], c[1], A + HP), Q = rectF(f, -d/2, d/2, -w/2, w/2);
    // lower tier: a skirt roof round the serambi box just above the body's roof line; the serambi box a full storey above it
    hipF(B.p(RF2), f, -d/2 - 1.4, d/2 + 1.4, -w/2 - 1.4, w/2 + 1.4, YB + 1.2, 1.4, 0, false);
    wallP(B.p(WL2), Q, YB, 13.6); capP(B.p(ROOF50), Q, 13.6);
    hipF(B.p(RF), f, -d/2, d/2, -w/2, w/2, 13.6, 4.6, 0.9, true);
    // latticed doors on the south (outer) end and along the sides: a timber grid over glass
    const Fs = (u, v, ww) => f(d/2 + (ww || 0), v, u);
    shapeP(B.p(GL), rectO(-w/2 + 0.5, w/2 - 0.5, YB + 2.7, 13.3), Fs, 0.05);
    for (let u = -w/2 + 0.5; u <= w/2 - 0.45; u += 0.6) shapeP(B.p(TMB), rectO(u - 0.07, u + 0.07, YB + 2.7, 13.3), Fs, 0.12);
    for (let v = YB + 2.7; v <= 13.35; v += 0.6) shapeP(B.p(TMB), rectO(-w/2 + 0.5, w/2 - 0.5, v - 0.05, v + 0.05), Fs, 0.12);
    for (const sd of [-1, 1]){ const Fd = (u, v, ww) => f(u, v, sd*(w/2 + (ww || 0))); for (let u = -d/2 + 2; u < d/2 - 2; u += 3.2){ shapeP(B.p(GL), rectO(u, u + 2.2, YB + 2.9, 13.0), Fd, 0.05); for (let k = 1; k < 4; k++) shapeP(B.p(TMB), rectO(u + k*0.55 - 0.05, u + k*0.55 + 0.05, YB + 2.9, 13.0), Fd, 0.1); } }
    shapeP(B.p(TMB), [[-w/2 + 1.0, 13.9], [w/2 - 1.0, 13.9], [0, 17.6]], Fs, 0.95);
    // inclined stilts: pairs leaning out from the serambi floor to the ground in front of the lower storeys
    for (const s of [-1, 1]){ const top = f(d/2 - 0.3, YB, s*(w/2 - 0.8)), bot = f(d/2 + 2.4, 0.3, s*(w/2 + 0.4)); segP(B.p(COLc), bot, top, 0.3, 6); const mid = f(d/2 + 0.4, YB*0.62, s*(w/2 - 0.1)); segP(B.p(COLc), mid, f(d/2 - 0.2, YB*0.62, s*(w/2 - 0.8)), 0.16, 4); } }
  // rooftop trees on the terraces between the roofs
  for (const [x, z] of alongP(offP(P, 5), 10)) if (R() < 0.35) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, YB + 0.1, z, 0.55, R);
  plainX(B, 'wgs', C0);
  B.flush(g); return g; }});
}
