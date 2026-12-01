// ================= mTower (former PSA Building), 460 Alexandra Road (sgmtower, hero; SAA Partnership, 1985-86) =================
// Verified: 183 m to the roof, 1986, architect SAA Partnership, a 40-storey office tower forming one development with the 3-storey Alexandra
// Retail Centre, joined by several links (Wikipedia "mTower"; the list gives 42 floors). Plan: OSM w190945736 "mTower" (42 levels, height 183;
// the app stores it from 10 m on top of the Alexandra Retail Centre podium w775267642, which stays an app building). The plan is a long
// slab (54 m x 27 m) whose south-east end steps back in a saw-tooth of five small notches. The satellite view (oblique) shows a dark blue-grey
// glass skin with horizontal spandrel bands and lighter vertical strips at a wide spacing.
// Estimates: storey rhythm (40 office floors over the podium), the strip spacing, spandrel depth, crown parapet and roof plant, the glazed
// lobby inside the podium. Night: lit windows and a softly lit crown band.
{
const C0 = pcen(D.mt.B[0].r), [T, POD] = PD('mt', C0);
K50('sgmtower', 'mTower', 'mTower (former PSA Building)', D.mt.A, C0, {r:rOf([T.r]) + 2, h:183, lt:{m:1, c:'#f2f6ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = T.r;
  const GL = GLs('#33475a', 4.1, 2.2), SP = STs('#26313a', 0.5), STR = {c:'#9fb0bc', m:0, lk:0.8}, CRN = {c:'#c3ccd2', m:0, lk:0.7, glow:'#dfe9ff', gk:0.35};
  const Y0 = 14.5, YT = 183, FH = (178 - Y0)/40;
  // ground floor lobby glazing inside the podium (the podium itself is the app's Alexandra Retail Centre), then the shaft
  foundP(B.p(FOUND50), P); wallP(B.p(LOB50), offP(P, 1.0), 0.3, Y0); capP(B.p(ROOF50), offP(P, 1.0), 0.3);
  wallP(B.p(SP), P, 9.6, Y0); capDn(B.p(SP), P, 9.6);
  wallP(B.p(GL), P, Y0, 178); capP(B.p(ROOF50), P, 178);
  // spandrel bands every storey (dark, slightly proud) and thin mullions every 1.5 m
  ribP(B.p(SP), P, Y0 + FH - 1.1, 178, FH, 1.1, 0.07);
  facadeP(B, P, Y0, 178, {mul:SP, bay:1.5, fd:0.12, fw:0.04, fh:FH, bands:false});
  // lighter vertical strips: on every edge longer than 12 m at ~9 m spacing, and on every corner of the saw-tooth
  for (const e of edgesF(P)){ if (e.L < 12) continue; const n = Math.round(e.L/9);
    for (let k = 1; k < n; k++) slabP(B.p(STR), rectO(k*e.L/n - 0.45, k*e.L/n + 0.45, Y0, 178), e.F, 0, 0.3); }
  cornersP(B.p(STR), P, Y0, 178, 0.35);
  // crown: a solid band (lit softly at night), set-back plant floors, aircraft lamps
  wallP(B.p(CRN), offP(P, -0.15), 178, YT); capP(B.p(ROOF50), P, YT - 0.6);
  bandAtP(B.p(SP), offP(P, -0.15), 179.6, 0.4, 0.05);
  blkP(B, scP(P, 0.62), YT - 0.6, YT + 3.2, MECH50, ROOF50);
  lavP(B.p(LAV50), [P[0], P[10], P[11]], YT + 0.2);
  B.flush(g); return g; }});
}
