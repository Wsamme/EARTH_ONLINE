// ================= Church of the Holy Family, 6 Chapel Road / East Coast Road, Katong (sgholyfamily, hero; place of worship) =================
// Verified: the present church was rebuilt from December 1997 and consecrated on 26 December 1999 (NLB Infopedia, Wikipedia); a modern
// four-storey concrete building (OSM: 5 levels) with the church hall on the second and third storeys (about 2,400 seated), a car park
// under it, the kindergarten and function rooms on the top storey and a columbarium in the basement; its roof is shaped to simulate hands
// in prayer pointing toward heaven (Wikipedia); a white-painted, square-based building (waymarking.com). Interior photos (Wikimedia
// Commons) show tall narrow louvred windows. Plan: OSM w187944713 (L-shaped: the hall wing along East Coast Road and a wing running
// south-west). Estimates: the eaves height (the app's 17.7 m), the roof read as two curved shells meeting at a ridge that rises towards the
// north-west end (the satellite view shows a white curved roof sweeping up there), ridge heights (25-33 m), window rhythm, the open car
// park storey. No cross or text is modelled (not verified from exterior photos). No figures.
// Night: warm floodlight on the white walls, the louvred windows glowing.
{
const C0 = pcen(D.hf.B[0].r), [M] = PD('hf', C0), P = M.r;
K50('sgholyfamily', '圣家堂', 'Church of the Holy Family', D.hf.A, C0, {r:rOf([P]) + 3, h:34, lt:{m:0, c:'#fff1dc', k:0.45, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WH = STs('#f2f0ea', 0.6), WH2 = STs('#dcd9d1', 0.5), RFs = {c:'#e9ebea', m:0, lk:0.75}, RFu = STs('#c9cbc9', 0.5),
    WIN = {c:'#4a5a62', m:0, lk:0.6, glow:'#ffd9a0', gk:0.7}, COL = STs('#e6e3db', 0.5), DK = STs('#5d6266', 0.3);
  const YE = 17.7, Y1 = 5.0;
  // the hall wing: longest edge of the plan and its frame (u along the wing from the north-west end, v across)
  let bi = 0, bl = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > bl){ bl = l; bi = i; } }
  const ang = edgeAng(P, bi);
  // hall wing rectangle = the part of P within the wing's width from the long edge
  const X = uvBox([P], P[bi][0], P[bi][1], ang), f = X.f;
  const vIn = f.L(...pcen(P))[1] > 0 ? 1 : -1, WW = 19.3;
  const HW = [f.P(0, 0), f.P(bl, 0), f.P(bl, vIn*WW), f.P(0, vIn*WW)];
  // ---- base: car-park storey open on columns (inset glazed core), white upper storeys with louvred slit windows ----
  foundP(B.p(FOUND50), P); capP(B.p(WH2), P, 0.3);
  wallP(B.p(DK), offP(P, 4), 0.3, Y1); capDn(B.p(WH), P, Y1);
  for (const [x, z] of alongP(offP(P, 0.8), 7.5)) boxP(B.p(COL), 0.8, Y1 - 0.3, 0.8, x, 0.3, z);
  wallP(B.p(WH), P, Y1, YE); capP(B.p(RFu), P, YE);
  for (const e of edgesF(P)){ if (e.L < 6) continue; const n = Math.max(1, Math.round(e.L/4.2));
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(WIN), rectO(u - 0.45, u + 0.45, Y1 + 1.2, YE - 1.6), e.F, 0.05);
      for (let y = Y1 + 1.6; y < YE - 1.8; y += 0.7) shapeP(B.p(WH2), rectO(u - 0.5, u + 0.5, y, y + 0.12), e.F, 0.1); }
    shapeP(B.p(WH2), rectO(0, e.L, YE - 0.6, YE), e.F, 0.15); }
  wallP(B.p(WH), offP(P, -0.1), YE, YE + 1.0);
  // ---- the praying-hands roof over the hall wing: two curved shells rising from the long eaves to a ridge that climbs to the north-west ----
  { const n = 14, m = 8, hR = u => lerp(33, 25, Math.pow(Math.min(1, Math.max(0, u/bl)), 0.8)), eav = 1.2;
    const S = (side, i, j) => { const u = -0.8 + (bl + 1.6)*i/n, t = j/m, v0 = side < 0 ? -eav : WW + eav, vm = WW/2;
      const v = lerp(v0, vm, t), y = YE + 0.6 + (hR(u) - YE - 0.6)*Math.pow(t, 1.8); return f(u, y, v*vIn); };
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) for (let j = 0; j < m; j++){ const a = S(side, i, j), b = S(side, i + 1, j), c = S(side, i + 1, j + 1), d = S(side, i, j + 1);
      quadP(B.p(RFs), a, b, c, d); const dn = p => [p[0], p[1] - 0.35, p[2]]; quadP(B.p(RFu), dn(a), dn(d), dn(c), dn(b)); }
    // gable ends: white walls filling the shell profile, with a tall glazed slot at the north-west end
    for (const ui of [0, n]){ const L0 = []; for (let j = 0; j <= m; j++) L0.push(S(-1, ui, j)); for (let j = m; j >= 0; j--) L0.push(S(1, ui, j));
      for (let j = 1; j < L0.length - 1; j++) triP(B.p(WH), L0[0], L0[j], L0[j + 1]); }
    const u0 = -0.9, top = hR(0); shapeP(B.p(WIN), rectO(WW/2 - 1.1, WW/2 + 1.1, YE + 1.0, top - 3.0), (u, v, w) => f(u0 - (w || 0), v, u*vIn), 0.05);
    segP(B.p(WH2), f(-0.8, hR(0) + 0.2, WW/2*vIn), f(bl + 0.8, hR(bl) + 0.2, WW/2*vIn), 0.35, 6); }
  // the south-west wing: flat roof with a low parapet and rooftop plant
  { const SW = [P[4], P[5], P[6], P[7]], c = pcen(SW); blkP(B, rectA(c[0], c[1], 5, 3, edgeAng(SW, 0)), YE, YE + 2.4, MECH50, ROOF50); }
  B.flush(g); return g; }});
}
