// ================= Sandcrawler, 1 Fusionopolis View (sgsandcrawler, hero; Andrew Bromberg of Aedas, completed 2013-14) =================
// Name: the building is now marketed as "Eclipse (formerly known as Sandcrawler)" (Cushman & Wakefield, CommercialGuru listings); OSM
// w244269474 "Eclipse" (7 levels) is this building - anchor confirmed; the card reads "Sandcrawler (now Eclipse)".
// Verified (designsingapore Design of the Year 2014; Trends; e-architect; ArchDaily): seven floors, ~22,500 m2 on a 6,817 m2 plot; a
// horseshoe plan whose floors take a "V" round a landscaped courtyard; the building is lifted ~13 m off the ground, sheltering a public
// courtyard / lobby level; every elevation steps down with each floor overhanging the one below, the wing ends stepping most; the roof follows
// a sloping profile set by the master plan, with landscaped roof terraces and a roof canopy echoing the tight angle at the centre; the outer,
// sun-exposed faces are a taut, curved skin of chromium / metallic-fritted low-iron glass, the courtyard faces highly transparent glass with
// inverted terraces; an aluminium-clad central reception pod. The form is shown abstractly (no film imagery).
// Plan: the OSM outline (traced from the roof) is the top floor; the V opens to the north-east.
// Estimates: floor-to-floor height (4.2 m), the overhang per floor, the roof slope (from 35 m at the outer curve down to the wing tips),
// the cores under the raised mass and the reception pod's size. Night: lit windows, the soffit and courtyard faces glowing warm.
{
const C0 = pcen(D.sand.B[0].r), [M] = PD('sand', C0);
K50('sgsandcrawler', 'Sandcrawler', 'Sandcrawler (now Eclipse)', D.sand.A, C0, {r:rOf([M.r]) + 3, h:37, lt:{m:1, c:'#fff2dc', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const OUT = {c:'#b9c2c8', m:0, lk:0.95, glow:'#ffe8c8', gk:0.12}, OUT2 = {c:'#9aa6ad', m:0, lk:0.9}, IN = GLs('#5e7c86', 4.2, 2.6),
    SOF = {c:'#d8d5cc', m:0, glow:'#ffe2b0', gk:0.45}, SLAB = STs('#e4e2dc', 0.55), CORE = STs('#cfcbc2', 0.45), ALU = {c:'#c9ccce', m:0, lk:0.85},
    GRN = {c:'#4f7d3c', m:0, lk:0.12}, CAN = STs('#e8e8e4', 0.6);
  const Y0 = 13, FH = 4.2, NF = 5, OV = 1.0;
  // which edges face the courtyard (inside of the V): the inner edges of both arms and the inner corner
  const E = edgesF(P), cIdx = new Set([1, 2, 3, 4, 5]);
  // ---- ground: cores and the reception pod under the raised mass (all inside the lowest floor's outline) ----
  const L0 = offP(P, NF*OV);
  foundP(B.p(FOUND50), offP(P, 2)); capP(B.p(STs('#bcb6aa', 0.4)), offP(P, 2), 0.3);
  const c = pcen(L0);
  for (const [i, t] of [[9, 0.5], [12, 0.45], [16, 0.4], [7, 0.5]]){ const a = L0[i], b = L0[(i + 1) % L0.length], p = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], q = [lerp(p[0], c[0], 0.18), lerp(p[1], c[1], 0.18)];
    blkP(B, rectA(q[0], q[1], 4.2, 3.2, edgeAng(L0, i)), 0.3, Y0, CORE, CORE); }
  { const a = L0[3], q = [lerp(a[0], c[0], 0.3), lerp(a[1], c[1], 0.3)], POD = ringPts(q[0], q[1], 6.5, 12, 0);
    wallP(B.p(ALU), POD, 0.3, 8.5); capP(B.p(ALU), POD, 8.5); wallP(B.p(LOB50), offP(POD, 0.3), 0.3, 3.8); }
  // ---- the raised floors: each overhangs the one below (plan grows by OV per floor), outer skin fritted, courtyard skin clear ----
  for (let k = 0; k < NF; k++){
    const y0 = Y0 + k*FH, y1 = y0 + FH, Q = offP(P, (NF - 1 - k)*OV), EQ = edgesF(Q);
    if (k === 0) capDn(B.p(SOF), Q, y0); else { const Qb = offP(P, (NF - k)*OV); capDn(B.p(SOF), Q, y0); void Qb; }
    EQ.forEach((e, i) => { const col = cIdx.has(i) ? IN : (i % 2 ? OUT : OUT2);
      quadP(B.p(col), [e.a[0], y0, e.a[1]], [e.b[0], y0, e.b[1]], [e.b[0], y1, e.b[1]], [e.a[0], y1, e.a[1]]);
      shapeP(B.p(SLAB), rectO(0, e.L, y0, y0 + 0.55), e.F, 0.04);
      if (!cIdx.has(i) && e.L > 2) for (let y = y0 + 1.4; y < y1 - 0.3; y += 1.4) shapeP(B.p(OUT2), rectO(0, e.L, y, y + 0.18), e.F, 0.03); });
    // planted lip on each courtyard-facing step (inverted terraces)
    if (k < NF - 1) for (const i of cIdx){ const e = EQ[i]; if (e.L > 3) slabP(B.p(GRN), rectO(0.5, e.L - 0.5, y1, y1 + 0.5), e.F, -0.9, 0); }
  }
  // ---- roof: slopes down from the outer curve to the wing tips; landscaped terraces; a canopy over the inner corner ----
  { const YT = Y0 + NF*FH, cz = pcen(P), far = Math.max(...P.map(p => Math.hypot(p[0] - cz[0], p[1] - cz[1])));
    const tri = []; capP(tri, P, YT);
    for (let i = 0; i < tri.length; i += 3){ const x = tri[i], z = tri[i + 2]; tri[i + 1] = YT + 1.5*(1 - Math.min(1, Math.hypot(x - cz[0], z - cz[1])/far)) + 0.5*(z - cz[1] > 0 ? Math.min(1, (z - cz[1])/30) : 0); }
    B.p(SLAB).push(...tri);
    wallP(B.p(OUT2), P, YT, YT + 1.6);
    const Rg = offP(P, 4); capP(B.p(GRN), Rg, YT + 1.2);
    const a = P[3], q = [lerp(a[0], cz[0], 0.12), lerp(a[1], cz[1], 0.12)];
    const CN = [P[2], P[3], P[4], P[5]].map(p => [lerp(p[0], q[0], 0.55), lerp(p[1], q[1], 0.55)]);
    for (const p of CN) segP(B.p(CAN), [p[0], YT, p[1]], [p[0], YT + 3.8, p[1]], 0.18, 6);
    capP(B.p(CAN), offP(CN, -1.5), YT + 3.8); capDn(B.p(CAN), offP(CN, -1.5), YT + 3.6);
    plantP(B, scP(P, 0.5), YT + 1.2, 0.25, 2.4); }
  B.flush(g); return g; }});
}
