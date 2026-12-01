// ================= The Scotts Tower, 38 Scotts Road (sgscottstower, hero; UNStudio, completed 2016-17) =================
// Verified: 31 storeys, 231 apartments in four "neighbourhoods" (City Lofts in the lower tower, City View units, Park View units above the
// upper sky frame, three penthouses on top) organised by a "vertical frame" (UNStudio text via Dezeen / e-architect); about 156.2 m
// (e-architect) / 153 m (Wikipedia list; used here); footprint 800.53 m2; two "sky frames": the lower one at the lobby (levels 1-2, a sky
// lobby terrace ~8 m above the access routes) and the upper one, the level-25 sky garden with pools and a dining deck; unitised curtain
// wall with laminated glass, the clusters told apart by glass tint; white metal frame; cast-in-situ concrete balcony balustrades;
// aluminium shingles on the sky frames; reinforced-concrete frame. OSM w503693694 "The Scotts Tower" (= this building; anchor confirmed)
// plus the two app pieces on its south-west side (one raised from 4.2 m: the overhang over the drop-off).
// Estimates: the levels of the clusters between the sky frames, the cantilever directions / depths of the four blocks, glass tints,
// the frame's member sizes, storey rhythm (153 m / 31 storeys). Night: lit windows, a warm-lit underside of the sky frames.
{
const C0 = pcen(D.st.B[0].r), [M, W1, W2] = PD('st', C0);
K50('sgscottstower', '史各士大厦', 'Scotts Tower', D.st.A, C0, {r:rOf([M.r, W1.r, W2.r]) + 6, h:153, lt:{m:1, c:'#f2f6ff', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB();
  const WH = {c:'#f1f2ef', m:0, lk:0.7}, SHG = {c:'#c9ccca', m:0, lk:0.45},
    G1 = GLs('#5d7480', 4.9, 1.7), G2 = GLs('#3f5866', 4.9, 2.2), G3 = GLs('#6a8a92', 4.9, 2.4), G4 = GLs('#4a5d6a', 4.9, 2.8),
    BAL = {c:'#e6e4dd', m:0, lk:0.5}, SOF = {c:'#e9e3d6', m:0, glow:'#ffe2b0', gk:0.6};
  // the plan: the OSM footprint joined with the two south-west pieces (outline of the whole tower)
  const U = [[-25.5, -0.6], [-19.0, 4.7], [-7.5, 9.4], [9.2, 16.2], [17.5, 19.4], [25.2, -1.8], [-8.3, -16.1], [-19.0, -17.8], [-22.3, -9.3], [-24.3, -4.1]].map(p => [p[0] - C0[0], p[1] - C0[1]]);
  const ang = 24*PI/180, X = uvBox([U], 0, 0, ang), f = X.f;
  const YT = 153, FH = YT/31;
  // ---- ground: foundations, the glazed lobby core inside the lower sky frame, drop-off canopy under the raised south-west piece ----
  foundP(B.p(FOUND50), U, 0.3); capP(B.p(FOUND50), U, 0.3);
  const CORE = scP(U, 0.5); wallP(B.p(LOB50), CORE, 0.3, 9.5); capP(B.p(SOF), CORE, 9.5);
  // ---- the four neighbourhoods: glass blocks pushed out of the frame in turn (cantilevers), balcony ledges every storey ----
  const BL = [ // [y0, y1, shift along u, shift along v, outward growth, glass]
    [9.8, 63.5, -2.2, 1.6, 0.6, G1],    // City Lofts + lower City View (lower tower), over the drop-off to the south-west
    [64.5, 112.0, 2.4, -2.0, 1.4, G2],  // City View (48 units) pushed the other way
    [121.5, 146.0, -1.6, -2.4, 1.8, G3], // Park View above the upper sky frame
    [146.8, YT, 1.2, 1.6, 0.8, G4]];    // penthouses
  for (const [y0, y1, du, dv, gr, G] of BL){
    const d = f.P(du, dv), Q = trP(offP(U, -gr), d[0], d[1]);
    capDn(B.p(SHG), Q, y0); wallP(B.p(G), Q, y0, y1); capP(B.p(ROOF50), Q, y1);
    // mullion rhythm and the concrete balustrades of the recessed / corner terraces
    facadeP(B, Q, y0, y1, {mul:BAL, bay:2.6, fd:0.18, fw:0.05, fh:FH, bands:false});
    for (let y = y0 + FH; y < y1 - 0.5; y += FH) bandAtP(B.p(BAL), Q, y - 0.55, 1.05, 0.25);
    // corner balconies: slab ledges on the two tips of each block
    for (const p of [Q[0], Q[5]]) for (let y = y0 + FH; y < y1 - 0.5; y += FH) boxP(B.p(BAL), 3.2, 0.3, 3.2, p[0], y - 0.3, p[1], ang);
    // the lofts "pixelate the lower tower": single-unit bays set proud in a lighter tint
    if (G === G1){ const R = LMCTX.rng; for (const e of edgesF(Q)){ if (e.L < 6) continue; const n = Math.floor(e.L/2.6);
      for (let y = y0; y < y1 - FH; y += FH) for (let k = 0; k < n; k++) if (R() < 0.28) slabP(B.p(G3), rectO(k*2.6 + 0.15, k*2.6 + 2.45, y + 0.2, y + FH - 0.2), e.F, 0, 0.7); } }
  }
  // ---- the core running through both sky frames (aluminium shingle cladding) ----
  wallP(B.p(SHG), CORE, 9.5, 9.8); wallP(B.p(SHG), CORE, 112, 121.5);
  // ---- the white vertical frame: two full-height legs on each long face + rings at the sky frames and the crown ----
  const LEG = (u, v, w, d) => { const p = f.P(u, v); boxP(B.p(WH), w, YT + 2.2, d, p[0], 0.3, p[1], -ang); };
  const UA = X.u0*0.36, UB = X.u1*0.36, VA = X.v0 - 4.6, VB = X.v1 + 4.6;
  for (const v of [VA, VB]) for (const u of [UA, UB]) LEG(u, v, 3.2, 2.0);
  const RING = (y, h) => { const R = rectF(f, UA - 1.6, UB + 1.6, VA - 1.0, VB + 1.0), I = rectF(f, UA + 1.6, UB - 1.6, VA + 1.0, VB - 1.0);
    wallP(B.p(WH), R, y, y + h); wallP(B.p(WH), I, y, y + h); capHoleP(B.p(WH), R, [I.slice().reverse()], y + h); capDn(B.p(WH), R, y); };
  RING(8.6, 1.4); RING(63.4, 1.2); RING(112.0, 1.4); RING(120.2, 1.4); RING(YT, 2.2);
  // ---- lower sky frame (lobby, ~8 m): columns, a planted terrace deck, shingle soffit ----
  { const DK = trP(offP(U, -0.6), f.P(-2.2, 1.6)[0], f.P(-2.2, 1.6)[1]);
    for (const [x, z] of alongP(offP(U, 1.0), 7.5)) segP(B.p(WH), [x, 0.3, z], [x, 9.8, z], 0.45, 8);
    capDn(B.p(SOF), DK, 9.75); }
  // ---- upper sky frame (level-25 sky garden): open storeys round the core with pool, deck, planters, trees ----
  { const Q = trP(offP(U, -1.4), f.P(2.4, -2.0)[0], f.P(2.4, -2.0)[1]);
    capP(B.p({c:'#c8bda9', m:0, lk:0.5}), Q, 112.6);
    const pool = rectF(f, X.u0*0.55, X.u0*0.1, X.v1*0.1, X.v1*0.85); capP(B.p(WATER50), pool, 112.75);
    const R = LMCTX.rng;
    for (const [x, z] of alongP(offP(Q, 2.2), 6.5)) treeP(B.p('#5b4a3a'), B.p(GRN50), x, 112.6, z, 1.1, R);
    for (const [x, z] of alongP(offP(U, 0.8), 8)) segP(B.p(WH), [x, 112.6, z], [x, 121.5, z], 0.4, 8);
    capDn(B.p(SOF), trP(offP(U, -1.8), f.P(-1.6, -2.4)[0], f.P(-1.6, -2.4)[1]), 121.45); }
  // ---- crown: penthouse roof terraces, plant screen ----
  { const Q = trP(offP(U, -0.8), f.P(1.2, 1.6)[0], f.P(1.2, 1.6)[1]); wallP(B.p(WH), offP(Q, 0.3), YT, YT + 1.2); plantP(B, Q, YT, 0.3, 3.0);
    lavP(B.p(LAV50), [Q[0], Q[5]], YT + 3.0); }
  B.flush(g); return g; }});
}
