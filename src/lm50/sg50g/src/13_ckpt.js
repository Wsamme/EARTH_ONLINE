// ================= Woodlands Checkpoint, Woodlands Crossing (sgwoodlandsckpt + sgwoodlandsckpt2, hero; PWD Consultants, opened 1999) =================
// Verified (Wikipedia, OSM): the land checkpoint at the Singapore end of the Causeway, opened 1999 on partly reclaimed land; it clears cars,
// buses, lorries, motorcycles and pedestrians; a footbridge links it to the Woodlands Train Checkpoint (opened 1998, not part of this key).
// OSM maps the complex as w450538612 "Woodlands Checkpoint" with "Woodlands Checkpoint (Block B)" and many building=roof canopies over the
// vehicle lanes (w450538618, w450538609, w450538613, w450538615, w545052049, r10540837 "Old Woodlands Checkpoint" for motorcycles).
// Plan: the app's pieces of the complex from the corrected ref SC/lm50/sg50g/ref_sg50g_1.json (anchor 1.4461, 103.7690; r 380): every piece
// north of the bus / pedestrian block in this key, the southern block (bus halls, departure bays) in sgwoodlandsckpt2 (label:false), so
// neither hull covers the train checkpoint. The satellite view shows long vehicle halls running NNW-SSE with solar panels in rows on their
// roofs, enclosed blocks with planted roof courts between them, and covered lanes.
// Estimates: canopy heights (8 m; the data's 3.6-4.7 m are building=roof defaults), wall colours (light grey and white with blue-grey
// glazing), window rhythm, the solar rows' pitch. Building heights are the data's. No signs, no text.
// Night: lit windows, bright canopy undersides over the lanes.
function ckptBuild(k, C0, L){ return function(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#dfe0dc', 0.5), W2 = STs('#bfc3c4', 0.45), GL = GLs('#4f6872', 4.2, 2.8), RF = STs('#c6c9c9', 0.5), PV = {c:'#2d3f57', m:0, lk:0.9},
    SOF = {c:'#e6e6e0', m:0, glow:'#fff4dc', gk:0.7}, POST = STs('#d2d4d2', 0.5), GRN = GRN50;
  const HA = 111*PI/180;   // the halls' long axis (NNW-SSE)
  const canopy = new Set(['w450538618', 'w545052049', 'w450538609', 'w450538613', 'w450538615']);
  for (const b of L){ const P = b.r, A = areaP(P); if (A < 30) continue;
    const X = obb50(P);
    if (canopy.has(b.o)){
      hallP(B, P, 8.0, 0.9, 10, RF, POST, W2);
      if (A > 1000) solarP(B.p(PV), P, 8.9, HA, 3.4, 2.8, 0);
      continue; }
    if (b.b > 0.6){ raisedP(B, P, b.b, b.h, W, RF, A > 300 ? 9 : 0, POST); bandAtP(B.p(GL), P, b.b + 1.4, Math.min(2.6, b.h - b.b - 2), 0.06);
      if (b.h - b.b > 9) bandAtP(B.p(GL), P, b.b + 5.6, 2.6, 0.06);
      if (A > 900) solarP(B.p(PV), P, b.h, HA, 3.4, 2.8, 0); continue; }
    foundP(B.p(FOUND50), P); wallP(B.p(A > 5000 ? W2 : W), P, 0.3, b.h); capP(B.p(RF), P, b.h); wallP(B.p(W), P, b.h, b.h + 1.0);
    if (b.h > 6) for (let y = 4.2; y < b.h - 1.5; y += 4.2) bandAtP(B.p(GL), P, y - 2.8, 2.4, 0.06);
    if (b.h > 6) facadeP(B, P, 0.3, b.h, {mul:W2, bay:4.5, fd:0.3, fw:0.12, fh:4.2, bands:false});
    if (A > 5000){ // long vehicle hall: open lane bays along the sides at ground, clerestory band, solar rows on the roof
      for (const e of edgesF(P)){ if (e.L < 60) continue; const n = Math.round(e.L/12); for (let i = 0; i < n; i++) fbox(B.p(SOF), e.F, i*e.L/n + 1.2, (i + 1)*e.L/n - 1.2, 0.3, 5.6, 0.02, 0.06); }
      solarP(B.p(PV), P, b.h + 0.05, HA, 3.4, 2.8, 0); }
    else if (A > 1200){ // enclosed block: a planted roof court and plant
      capP(B.p(GRN), scP(P, 0.72), b.h + 0.1); plantP(B, P, b.h, 0.18, 2.6); }
  }
  plainX(B, k, C0);
  B.flush(g); return g; }; }
{
const C0 = pcen(D.ck.B[0].r), L = PD('ck', C0);
K50('sgwoodlandsckpt', '兀兰关卡', 'Woodlands Checkpoint', D.ck.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:17, lt:{m:1, c:'#f4f7ff', k:0.45}, build:ckptBuild('ck', C0, L)});
}
{
const C0 = pcen(D.ck2.B[2].r), L = PD('ck2', C0);
K50('sgwoodlandsckpt2', '兀兰关卡（南座）', 'Woodlands Checkpoint (south block)', D.ck2.A, C0, {label:false, r:rOf(L.map(b => b.r)) + 3, h:13, lt:{m:1, c:'#f4f7ff', k:0.45}, build:ckptBuild('ck2', C0, L)});
}
