// ================= SingPost Centre, 10 Eunos Road 8, Paya Lebar (sgsingpost, hero) =================
// Verified: Singapore Post Centre, RDC Architects (design developed from Kumpulan Akitek's competition scheme; RDC lists it under 1999;
// 2001 SIA Facade Design Excellence Gold) - a high-tech, structural-expressionist mail and office complex, glass panels and metallic
// cladding, a circular (curved) facade, an articulated external staircase, 14 storeys above ground (stateofbuildings.sg, rdca.sg). A photo
// (singmalls.app) shows the curved blue glass drum banded by silver ribbons and crowned by a ring of radial fins, silver service cores and a
// round stair tower banded by horizontal rings. 2017 retail wing by DP Architects: a modernist glass-and-steel extension with exposed steel
// girders in neutral tones and a public roof garden with restaurant pavilions (dpa.com.sg; mall reopened April 2017, singmalls.app).
// Plan: OSM w463063306 (building outline, metal, #c6d1d7, 8 levels), the upper blocks w231917893 (west, rounded ends) and w231917970 (east,
// rounded ends), the four service cores w463063307..310 (all OSM building:part, 14 levels) and the retail wing w529686661 (west).
// Heights: the app's (podium 27 m, blocks and cores 46.8 m, retail wing 19.6 m) - data, not verified. Estimates: the drum glass reaching
// down the curved west end, the crown ring (3.5 m out), the cores rising 3.6 m above the blocks, the stair cylinders at the cores' outer
// ends (satellite), the east block's roof skylight, the roof-garden pavilions' sizes and positions. No logos or text.
// Night: lit office windows, the crown ring lit cool white.
{
const C0 = pcen(D.sp.B[1].r), L = PD('sp', C0);
const OUT = L[1].r, WB = L[2].r, EB = L[3].r, CORES = [L[4].r, L[5].r, L[6].r, L[7].r], RW = L[8].r;
K50('sgsingpost', '新加坡邮政中心', 'SingPost Centre', D.sp.A, C0, {r:rOf([OUT, RW]) + 6, h:52, lt:{m:1, c:'#eef4ff', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const MET = {c:'#c6d1d7', m:0, lk:0.75}, GLB = GLs('#2f5f8f', 3.4, 2.2), GLP = GLs('#3d5868', 4.5, 2.6),
    CROWN = {c:'#e3e8ea', m:0, lk:0.8, glow:'#dfefff', gk:0.6}, STEEL = {c:'#8e979c', m:0, lk:0.7},
    GLR = {c:'#7f9aa8', m:0, lk:0.9, glow:'#fff1d8', gk:0.35}, RF = ROOF50, MET2 = STEEL, RIB = CROWN;
  const YP = 27, YT = 46.8, YC = 50.4;
  // ---- podium (whole outline, silver metal, glass ribbons, shopfront) ----
  foundP(B.p(FOUND50), OUT); lobby50(B, OUT, 0.3, 5.5, 0.8); capDn(B.p(MET), offP(OUT, 0.8), 5.5);
  wallP(B.p(MET), OUT, 5.5, YP); capP(B.p(RF), OUT, YP);
  for (let y = 8.5; y < YP - 2; y += 4.5) bandAtP(B.p(GLP), OUT, y, 2.1, 0.05);
  finsP(B.p(MET2), OUT, 5.5, YP, 9, 0.5, 0.45);
  // ---- west block: blue glass, silver ribbons every two floors, rounded ends; the curved west end a glass drum from 9 m up ----
  const isArc = p => p[0] < pcen(WB)[0] - 44 || p[0] > pcen(WB)[0] + 30;
  wallP(B.p(GLB), WB, YP, YT); capP(B.p(RF), WB, YT);
  for (let y = YP + 3.4; y < YT - 0.5; y += 6.8) bandAtP(B.p(RIB), WB, y, 0.9, 0.18);
  facadeP(B, WB, YP, YT, {mul:STEEL, bay:3.2, fd:0.15, fw:0.05, fh:3.4, bands:false});
  { const E = edgesF(WB).filter(e => isArc(e.a) && isArc(e.b) && pcen(WB)[0] - 44 > e.a[0]);
    for (const e of E){ shapeP(B.p(GLB), rectO(0, e.L, 9, YP), e.F, 0.35); for (let y = 12.4; y < YP; y += 6.8) shapeP(B.p(RIB), rectO(0, e.L, y, y + 0.9), e.F, 0.5); } }
  // crown halo on both curved ends: a ring 3.5 m out with radial fins
  for (const e of edgesF(WB)){ if (!(isArc(e.a) && isArc(e.b))) continue;
    const n = Math.max(1, Math.round(e.L/3.2));
    for (let k = 0; k <= n; k++){ const p = e.F(k*e.L/n, 0, 0), q = e.F(k*e.L/n, 0, 3.5); segP(B.p(CROWN), [p[0], YT - 1.5, p[2]], [q[0], YT + 2.6, q[2]], 0.14, 4); segP(B.p(CROWN), [p[0], YT + 0.4, p[2]], [q[0], YT + 2.6, q[2]], 0.1, 4); }
    shapeP(B.p(CROWN), rectO(0, e.L, YT + 2.2, YT + 3.0), e.F, 3.5); quadP(B.p(CROWN), e.F(0, YT + 3.0, 3.5), e.F(e.L, YT + 3.0, 3.5), e.F(e.L, YT + 3.0, 0), e.F(0, YT + 3.0, 0)); }
  wallP(B.p(MET), offP(WB, -0.1), YT, YT + 1.2);
  plantP(B, scP(WB, 0.55), YT, 0.3, 2.6);
  // ---- east block: silver frame, glass, rounded glass-fin ends, a long glazed skylight on the roof ----
  wallP(B.p(GLB), EB, YP, YT); capP(B.p(RF), EB, YT);
  for (let y = YP + 3.4; y < YT - 0.5; y += 3.4) bandAtP(B.p(MET), EB, y, 0.7, 0.1);
  finsP(B.p(RIB), EB, YP, YT + 1.5, 2.4, 0.9, 0.18, e => { const m = [(e.a[0] + e.b[0])/2, (e.a[1] + e.b[1])/2]; return Math.abs(m[0] - pcen(EB)[0]) < 30; });
  wallP(B.p(MET), offP(EB, -0.1), YT, YT + 1.2);
  { const Y = obb50(EB), f = Y.f, u0 = Y.u0 + 14, u1 = Y.u1 - 14, v0 = Y.v0 + 8, v1 = Y.v1 - 8;
    for (let u = u0; u < u1 - 0.1; u += 5){ const a = f(u, YT + 0.4, v0), b = f(Math.min(u1, u + 5), YT + 0.4, v0), c = f(Math.min(u1, u + 5), YT + 0.4, v1), d = f(u, YT + 0.4, v1), m1 = f(u, YT + 3.2, (v0 + v1)/2), m2 = f(Math.min(u1, u + 5), YT + 3.2, (v0 + v1)/2);
      quadP(B.p(GLR), a, b, m2, m1); quadP(B.p(GLR), d, m1, m2, c); }
    for (let u = u0; u <= u1 + 0.01; u += 5) segP(B.p(STEEL), f(u, YT + 0.4, v0), f(u, YT + 3.2, (v0 + v1)/2), 0.12, 4), segP(B.p(STEEL), f(u, YT + 0.4, v1), f(u, YT + 3.2, (v0 + v1)/2), 0.12, 4); }
  // ---- four silver service cores, each with a round stair tower banded by rings at its outer end ----
  const cO = pcen(OUT);
  for (const Q of CORES){
    wallP(B.p(MET), Q, YP, YC); capP(B.p(RF), Q, YC); finsP(B.p(MET2), Q, YP, YC, 2.5, 0.35, 0.3);
    for (const e of edgesF(Q)) if (e.L < 14) for (let y = YP + 2; y < YC; y += 3.4) shapeP(B.p(GLP), rectO(e.L*0.3, e.L*0.7, y, y + 1.6), e.F, 0.05);
    lavP(B.p(LAV50), [Q[0], Q[2]], YC);
    // outer short edge = the one farthest from the building centre
    let best = null, bd = -1; for (const e of edgesF(Q)){ if (e.L > 14) continue; const m = [(e.a[0] + e.b[0])/2, (e.a[1] + e.b[1])/2], d = Math.hypot(m[0] - cO[0], m[1] - cO[1]); if (d > bd){ bd = d; best = e; } }
    const c = best.F(best.L/2, 0, 2.6), rr = 2.9;
    latheP(B.p(MET), [[rr - 0.4, YP - 6], [rr - 0.4, YC - 2]], c[0], c[2], 16);
    for (let y = YP - 5; y < YC - 2.5; y += 1.7) latheP(B.p(RIB), [[rr, y], [rr, y + 0.75], [rr - 0.4, y + 0.75]], c[0], c[2], 16);
    latheP(B.p(MET), [[rr + 0.1, YC - 2], [rr + 0.1, YC - 0.6], [rr*0.6, YC + 0.4], [0.01, YC + 0.5]], c[0], c[2], 16);
  }
  // ---- 2017 retail wing (west): glass and steel, exposed steel girders, roof garden with two pavilions and trees ----
  { const YR = 19.6; foundP(B.p(FOUND50), RW); wallP(B.p(GLP), RW, 0.3, YR); capP(B.p(RF), RW, YR);
    finsP(B.p(STEEL), RW, 0.3, YR + 1.2, 6, 0.7, 0.45); for (let y = 5.2; y < YR; y += 4.8) bandAtP(B.p(STEEL), RW, y, 0.6, 0.25);
    wallP(B.p(STEEL), offP(RW, -0.1), YR, YR + 1.2);
    capP(B.p(GRN50), offP(RW, 3), YR + 0.15);
    const c = pcen(RW); for (const [dx, dz] of [[-12, 4], [10, -6]]){ const Q = rectA(c[0] + dx, c[1] + dz, 6, 4, 0.2); wallP(B.p(GLP), Q, YR, YR + 4); capP(B.p(MET), offP(Q, -1.2), YR + 4.2); wallP(B.p(MET), offP(Q, -1.2), YR + 4, YR + 4.4); }
    for (const [x, z] of alongP(offP(RW, 5), 9)) if (R() < 0.7) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, YR + 0.2, z, 0.7, R); }
  plainX(B, 'sp', C0);
  B.flush(g); return g; }});
}
