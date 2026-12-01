// ================= Solaris, 1 Fusionopolis Walk (sgsolaris, hero; T. R. Hamzah & Yeang, completed 2011) =================
// Verified: 79.2 m, 15 floors, 2011, TR Hamzah & Yeang (skyscrapercenter); two blocks, Tower A (15 storeys + roof garden) and Tower B
// (8 storeys + roof gardens) separated by a naturally ventilated central atrium with an operable glass-louvred roof, office floors linked by
// sky bridges across the atrium at upper levels; a continuous spiral landscaped ramp ~1.5 km long and at least 3 m wide from one-north Park at
// ground level to the roof gardens, opening into double-volume sky terraces where it turns the building's corners; sun-shading louvres that
// double as light shelves (over 10 km in all); low-e double glazing; roof gardens ~2,987 m2; a diagonal solar shaft cutting through the upper
// floors of Tower A (e-architect). Plan: OSM w123988232 "Solaris" with its parts w777420337 (the taller south-west block = Tower A) and
// w777420338 (the north-east block = Tower B); the gap between them is the atrium.
// Estimates: storey height (4.8 m), the ramp's exact path (modelled as a band climbing round the whole building to Tower B's roof and on round
// Tower A to its roof garden: ~1.3 km), the terrace and louvre sizes, the roof frame on Tower A, atrium roof and bridge levels.
// Night: lit windows, warm atrium.
{
const C0 = pcen(D.sol.B[0].r), [M] = PD('sol', C0), TA = M.p[0].r, TB = M.p[1].r;
K50('sgsolaris', 'Solaris', 'Solaris', D.sol.A, C0, {r:rOf([M.r]) + 5, h:80, lt:{m:1, c:'#fff4e0', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#4f6a72', 4.8, 2.6), WH = STs('#eeefea', 0.65), LV = STs('#dfe2df', 0.6), SL = STs('#cfcfc8', 0.5),
    GRN = {c:'#4c7a39', m:0, lk:0.12}, GRN2 = {c:'#5f8c44', m:0, lk:0.12}, ATR = {c:'#9fb7bd', m:0, lk:0.7, op:0.55, glow:'#ffe6c0', gk:0.4};
  const FH = 4.8, YA = 15*FH, YB = 8*FH;
  // ---- the two blocks: glass, a white floor-edge slab and two louvre shelves per storey ----
  for (const [P0, yt] of [[TA, YA], [TB, YB]]){
    const P = offP(P0, 3.6); foundP(B.p(FOUND50), P0); capP(B.p(SL), P0, 0.3); wallP(B.p(GL), P, 0.3, yt); capP(B.p(SL), P, yt);
    ledgeP(B.p(WH), P, FH, yt + 0.1, FH, 0.5, 0.45);
    for (let y = FH*0.55; y < yt - 0.5; y += FH){ ledgeP(B.p(LV), P, y, y + 0.5, 99, 1.1, 0.12); ledgeP(B.p(LV), P, y + 1.3, y + 1.8, 99, 0.8, 0.1); }
    wallP(B.p(WH), P0, yt, yt + 1.2); capP(B.p(SL), P0, yt); capP(B.p(GRN), offP(P0, 1.5), yt + 0.3);
  }
  // ---- atrium: glazing on the outer gaps, louvred glass roof, sky bridges ----
  { const AT = shP([[-40.2, -10.0], [-27.5, 3.7], [-11.0, 15.0], [29.8, 31.5], [41.0, 10.7], [-21.7, -26.0]], C0[0], C0[1]);
    capP(B.p(ATR), AT, YB + 6.0); wallP(B.p(ATR), AT, 0.3, YB + 6.0);
    const X = obb50(AT); for (let u = X.u0 + 1.5; u < X.u1 - 1; u += 2.4){ const p = X.f.P(u, X.v0 + 1), q = X.f.P(u, X.v1 - 1); clipSeg(B.p(LV), AT, p, q, YB + 6.3, 0.1); }
    const ca = pcen(TA), cb = pcen(TB);
    for (const y of [5*FH, 6*FH, 7*FH]){ const p = [ (ca[0] + cb[0])/2, (ca[1] + cb[1])/2 ], a = Math.atan2(cb[1] - ca[1], cb[0] - ca[0]);
      boxP(B.p(WH), 22, 1.2, 4.0, p[0], y, p[1], -a); boxP(B.p(GL), 21, 2.6, 3.6, p[0], y + 1.2, p[1], -a); } }
  // ---- the spiral ramp: a planted band 3.5 m deep climbing round the outline (first to Tower B's roof), then round Tower A ----
  const ramp = (Q, y0, y1, turns, gap) => {
    const P = offP(Q, 3.5), E = edgesF(P), per = E.reduce((s, e) => s + e.L, 0), tot = per*turns; let s = 0;
    for (let t = 0; t < turns; t++) for (let i = 0; i < P.length; i++){
      const a = P[i], b = P[(i + 1) % P.length], qa = Q[i], qb = Q[(i + 1) % P.length], L = E[i].L, n = Math.max(1, Math.ceil(L/3));
      for (let k = 0; k < n; k++){
        const t0 = k/n, t1 = (k + 1)/n, ya = y0 + (y1 - y0)*(s + L*t0)/tot, yb = y0 + (y1 - y0)*(s + L*t1)/tot;
        const p0 = [lerp(a[0], b[0], t0), lerp(a[1], b[1], t0)], p1 = [lerp(a[0], b[0], t1), lerp(a[1], b[1], t1)], o0 = [lerp(qa[0], qb[0], t0), lerp(qa[1], qb[1], t0)], o1 = [lerp(qa[0], qb[0], t1), lerp(qa[1], qb[1], t1)];
        // deck (underside + top), planting strip, outer planter lip
        quadP(B.p(SL), [p0[0], ya - 0.45, p0[1]], [o0[0], ya - 0.45, o0[1]], [o1[0], yb - 0.45, o1[1]], [p1[0], yb - 0.45, p1[1]]);
        quadP(B.p(GRN), [p0[0], ya + 0.05, p0[1]], [p1[0], yb + 0.05, p1[1]], [o1[0], yb + 0.05, o1[1]], [o0[0], ya + 0.05, o0[1]]);
        quadP(B.p(WH), [o0[0], ya - 0.45, o0[1]], [o1[0], yb - 0.45, o1[1]], [o1[0], yb + 0.9, o1[1]], [o0[0], ya + 0.9, o0[1]]);
        const m0 = [lerp(p0[0], o0[0], 0.55), lerp(p0[1], o0[1], 0.55)], m1 = [lerp(p1[0], o1[0], 0.55), lerp(p1[1], o1[1], 0.55)];
        quadP(B.p(GRN2), [m0[0], ya + 0.7, m0[1]], [m1[0], yb + 0.7, m1[1]], [o1[0], yb + 1.4, o1[1]], [o0[0], ya + 1.4, o0[1]]);
      }
      s += L;
      // sky terrace where the band turns a sharp corner: a double-height planted platform with trees
      const ang = Math.abs(((E[(i + 1) % P.length].ang - E[i].ang + 3*PI) % TAU) - PI);
      if (ang > 0.5 && gap){ const y = y0 + (y1 - y0)*s/tot, c = P[(i + 1) % P.length], q = Q[(i + 1) % P.length];
        const R = LMCTX.rng; treeP(B.p('#5b4a3a'), B.p(GRN2), lerp(c[0], q[0], 0.5), y + 0.1, lerp(c[1], q[1], 0.5), 0.9, R); }
    }
  };
  ramp(M.r, 1.0, YB + 0.3, 2, true);
  ramp(TA, YB + 0.3, YA + 0.3, 2, true);
  // ---- Tower A roof: garden, a white roof frame of beams over its western end, the diagonal solar-shaft frame ----
  { const X = obb50(TA), f = X.f;
    for (let u = X.u0 + 2; u < X.u0 + (X.u1 - X.u0)*0.45; u += 3.2){ const a = f.P(u, X.v0 + 3), b = f.P(u, X.v1 - 3); clipSeg(B.p(WH), offP(TA, 3), a, b, YA + 6.5, 0.25); }
    for (const v of [X.v0 + 3, X.v1 - 3]) for (let u = X.u0 + 2; u < X.u0 + (X.u1 - X.u0)*0.45; u += 9.6){ const p = f.P(u, v); if (inPolyS(offP(TA, 3), p[0], p[1])) segP(B.p(WH), [p[0], YA, p[1]], [p[0], YA + 6.5, p[1]], 0.3, 6); }
    const s0 = f.P(X.u0 + (X.u1 - X.u0)*0.55, X.v1 - 2), s1 = f.P(X.u0 + (X.u1 - X.u0)*0.75, X.v0 + 2);
    for (let k = 0; k < 6; k++){ const t = k/5, p = [lerp(s0[0], s1[0], t), lerp(s0[1], s1[1], t)]; segP(B.p(WH), [p[0], YA - 14 + 14*t, p[1]], [p[0], YA + 4.5, p[1]], 0.22, 4); }
    const R = LMCTX.rng; for (const [x, z] of alongP(offP(TA, 4), 9)) treeP(B.p('#5b4a3a'), B.p(GRN2), x, YA + 0.3, z, 0.9, R); }
  // ---- Tower B roof garden with a louvre grid pergola ----
  { const X = obb50(TB), f = X.f;
    for (let u = X.u0 + 4; u < X.u1 - 4; u += 2.2){ const a = f.P(u, X.v0 + 4), b = f.P(u, X.v1 - 4); clipSeg(B.p(LV), offP(TB, 4), a, b, YB + 3.8, 0.12); }
    const R = LMCTX.rng; for (const [x, z] of alongP(offP(TB, 3), 10)) treeP(B.p('#5b4a3a'), B.p(GRN2), x, YB + 0.3, z, 0.8, R); }
  B.flush(g); return g; }});
}
