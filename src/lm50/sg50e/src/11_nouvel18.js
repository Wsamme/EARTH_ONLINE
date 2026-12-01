// ================= Nouvel 18, 18 Anderson Road (sgnouvel18, hero; Ateliers Jean Nouvel, 2014) =================
// Verified: two 36-storey residential towers, 154 m each (CTBUH skyscrapercenter, Tower A / Tower B), completed 2014, 156 apartments;
// a dark-glass facade of mixed complementary glass tones that differs on all four frontages; sky gardens carved out of the faces with
// angled cables strung for creepers (archigardener, Feb 2014 photos); vines lit by colour LEDs from below, planters in shared spaces
// (lighting designer L'Observatoire International). Plans: OSM w451897529 (the long tower, 58 x 17 m) and w451897532 (the square tower,
// 18 x 20 m), both building:levels 36 - the pair matches the satellite view (anchor confirmed; the OSM footprints carry no name).
// Estimates: the panel pattern (tints and their random distribution), the positions and sizes of the sky-garden pockets, lobby height,
// crown plant. Night: lit windows; the creeper pockets glow softly (colour LED uplight).
{
const C0 = pcen(D.n18.B[0].r.concat(D.n18.B[1].r)), [TA, TB] = PD('n18', C0);
K50('sgnouvel18', 'Nouvel 18', 'Nouvel 18', D.n18.A, C0, {r:rOf([TA.r, TB.r]) + 2, h:154, lt:{m:1, c:'#eef3ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const YT = 154, FH = YT/36.6;
  const G0 = GLs('#27303a', FH, 1.4), T1 = {c:'#3a4650', m:0, lk:0.55}, T2 = {c:'#56626a', m:0, lk:0.6}, T3 = {c:'#6f6a60', m:0, lk:0.55}, T4 = {c:'#1d2329', m:0, lk:0.5},
    REC = {c:'#141a1f', m:0, lk:0.3}, VINE = {c:'#3f6e34', m:0, lk:0.15, glow:'#a58bff', gk:0.35}, CAB = {c:'#a9adb0', m:0, lk:0.5}, FR = {c:'#2f353b', m:0, lk:0.4};
  for (const T of [TA, TB]){ const P = T.r;
    baseP(B, P, 7.5); wallP(B.p(G0), P, 7.5, YT); capP(B.p(ROOF50), P, YT);
    wallP(B.p(FR), offP(P, -0.12), YT, YT + 2.0); plantP(B, P, YT, 0.3, 3.2);
    const E = edgesF(P);
    E.forEach((e, ei) => {
      const nb = Math.max(2, Math.round(e.L/1.45)), bw = e.L/nb;
      // sky-garden pockets: 2-3 storey recesses, a few per face, positions from the face's own seed
      const pk = []; const np = Math.max(1, Math.round(e.L/14));
      for (let i = 0; i < np*4; i++){ const k0 = Math.floor(R()*(nb - 4)), f0 = 3 + Math.floor(R()*31), w = 3 + Math.floor(R()*2), hh = 2 + Math.floor(R()*2); pk.push([k0, k0 + w, f0, f0 + hh]); }
      const inPk = (k, fl) => pk.some(q => k >= q[0] && k < q[1] && fl >= q[2] && fl < q[3]);
      // pixel panels: the mixed tones of the glass, one panel per bay per storey
      for (let fl = 2; fl < 36; fl++){ const y = fl*FH; if (y + FH > YT) break;
        for (let k = 0; k < nb; k++){ if (inPk(k, fl)) continue; const q = R(); const col = q < 0.34 ? null : q < 0.58 ? T1 : q < 0.76 ? T2 : q < 0.88 ? T3 : T4;
          if (col) shapeP(B.p(col), rectO(k*bw + 0.05, (k + 1)*bw - 0.05, y + 0.06, y + FH - 0.06), e.F, 0.05); } }
      // slab edges
      for (let fl = 2; fl < 36; fl++) shapeP(B.p(FR), rectO(0, e.L, fl*FH - 0.12, fl*FH + 0.12), e.F, 0.07);
      // the pockets: dark recess, planter ledge, creeper wall on angled cables
      for (const [k0, k1, f0, f1] of pk){ if (k1 > nb || f1*FH > YT - 2) continue; const u0 = k0*bw, u1 = k1*bw, y0 = f0*FH, y1 = f1*FH;
        shapeP(B.p(REC), rectO(u0, u1, y0, y1), e.F, 0.08);
        slabP(B.p(VINE), rectO(u0 + 0.2, u1 - 0.2, y0, y0 + 0.9), e.F, 0.08, 0.95);
        for (let u = u0 + 0.4; u < u1 - 0.2; u += 0.9){ const a = e.F(u, y0 + 0.9, 0.5), b = e.F(Math.min(u1 - 0.2, u + (y1 - y0)*0.35), y1 - 0.1, 0.5); segP(B.p(CAB), a, b, 0.03, 3); }
        shapeP(B.p(VINE), [[u0 + 0.3, y0 + 0.9], [u1 - 0.3, y0 + 0.9], [u1 - 0.6, y0 + (y1 - y0)*0.7], [u0 + 0.8, y0 + (y1 - y0)*0.55]], e.F, 0.35); }
    });
  }
  B.flush(g); return g; }});
}
