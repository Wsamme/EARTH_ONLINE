// ================= Masjid Assyafaah, 1 Admiralty Lane, Sembawang (sgassyafaah, hero; Forum Architects / Tan Kok Hiang, opened 2004) =================
// Verified (Wikipedia, archnet, printmag, IBS blog): a modern mosque without dome or conventional minaret; rectangular four-storey building
// (prayer hall on the first storey, extended prayer hall and madrasah above); the longer facade is sloped to cut solar heat gain; a 33 m
// minaret-like steel structure - a column of overlapping curved, rust-finished steel plates in receding layers - stands in the forecourt in
// front of the entrance facade, a stainless crescent and star on top; aluminium screens with arabesque patterns wrap the building and form the
// entrance facade as a large canted plane, veiling the prayer halls and corridors; roof skylights; a four-storey canted qibla wall inside;
// the building almost entirely white, with dark glass and light masonry; ground floor raised above the ground; site 2,500 m2.
// Plan: OSM w203052305 "Masjid Assyafaah". Estimates: block heights (main block 18 m = four storeys with a ~17 m qibla wall; the north-east
// wing 12 m), the split between the two blocks, the slope (3 m over the height), which faces carry screens, the minaret's position on the
// east forecourt (sources say only "in the forecourt in front of the entrance"), plate sizes, skylight sizes. The arabesque screens are shown
// as abstract eight-point star lattices. No figures, no text. Night: soft warm floodlight, the screens glowing from within.
{
const C0 = pcen(D.assy.B[0].r), [M] = PD('assy', C0), P = M.r;
K50('sgassyafaah', '阿夏法回教堂', 'Masjid Assyafaah', D.assy.A, C0, {r:rOf([P]) + 8, h:34, lt:{m:0, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const WH = STs('#f3f2ee', 0.6), WH2 = STs('#e2e0da', 0.5), GLd = {c:'#2f3a40', m:0, lk:0.8, glow:'#ffe2b0', gk:0.35}, AL = {c:'#e4e7e8', m:0, lk:0.7, ds:true},
    RUST = STs('#8a4b2c', 0.3), RUST2 = STs('#6f3a22', 0.3), SS = {c:'#e8eef0', m:0, lk:0.9, glow:'#fff6e0', gk:0.5}, SKY = {c:'#c9d6da', m:0, lk:0.8, glow:'#fff0d0', gk:0.5};
  // frame along the long south-west edge: u from its south end to its north end, v inwards (north-east)
  let bi = 0, bl = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > bl){ bl = l; bi = i; } }
  const pa = P[(bi + 1) % P.length], pb = P[bi], ang = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]);
  let f = frame(pa[0], pa[1], ang); if (inPolyS(P, ...f.P(bl/2, -3))) f = frame(pa[0], pa[1], ang); const vin = inPolyS(P, ...f.P(bl/2, 3)) ? 1 : -1;
  const FV = (u, y, v) => f(u, y, v*vin), PV = (u, v) => f.P(u, v*vin);
  const YM = 18, YW = 12, DV = 15;
  const toV = p => f.L(p[0], p[1])[1]*vin;
  const clipV = (Q, c, keep) => { const out = []; for (let i = 0; i < Q.length; i++){ const a = Q[i], b = Q[(i + 1) % Q.length], va = toV(a), vb = toV(b), ia = keep > 0 ? va >= c : va <= c, ib = keep > 0 ? vb >= c : vb <= c;
    if (ia) out.push(a); if (ia !== ib){ const t = (c - va)/(vb - va); out.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t)]); } } return out; };
  const MB = clipV(P, DV, -1), WG = clipV(P, DV, 1);
  foundP(B.p(FOUND50), P); capP(B.p(WH2), P, 0.3); wallP(B.p(WH2), offP(P, 0.6), 0.3, 1.5);   // raised ground floor plinth
  // ---- main block: four storeys, white; the long south-west facade sloped (3 m in at the foot), dark glass bands behind aluminium screens ----
  { const top = MB, bot = MB.map(p => { const v = toV(p); return v < 0.5 ? (() => { const L = f.L(p[0], p[1]); return f.P(L[0], (L[1]*vin + 3)*vin); })() : p; });
    // walls: lofted from the inset foot to the top outline
    const S0 = bot.map(p => [p[0], 1.5, p[1]]), S1 = top.map(p => [p[0], YM, p[1]]); loftP(B.p(WH), [S0, S1]); capP(B.p(ROOF50), top, YM);
    wallP(B.p(WH), top, YM, YM + 1.2);
    // the sloped face: glazing strips and the arabesque screen panels in its plane
    const u0 = 1.5, u1 = bl - 2.5, Fs = (u, v, w) => { const t = (v - 1.5)/(YM - 1.5); return FV(u, v, 3*(1 - t) - (w || 0)); };
    shapeP(B.p(GLd), rectO(u0, u1, 2.2, YM - 1.0), Fs, 0.05);
    starScreen(B.p(AL), Fs, u0 + 0.4, u1 - 0.4, 2.4, YM - 1.2, 1.25, 0.14);
    for (let y = 5.9; y < YM - 1; y += 4.1) shapeP(B.p(WH), rectO(u0, u1, y - 0.25, y + 0.25), Fs, 0.18);
    // skylight boxes on the roof
    for (let u = 5; u < bl - 6; u += 7.5){ const Q = [PV(u, 4), PV(u + 4.5, 4), PV(u + 4.5, 10), PV(u, 10)]; blkP(B, Q, YM, YM + 1.6, SKY, SKY); }
    plantP(B, scP(top, 0.6), YM, 0.25, 1.8);
  }
  // ---- north-east wing: three storeys; its east face (the entrance) a large canted aluminium screen plane over dark glass ----
  if (WG.length > 2){
    wallP(B.p(WH), WG, 1.5, YW); capP(B.p(ROOF50), WG, YW); wallP(B.p(WH), WG, YW, YW + 1.0);
    for (const e of edgesF(WG)){ if (e.L < 6) continue; const mx = (e.a[0] + e.b[0])/2, mz = (e.a[1] + e.b[1])/2; if (toV([mx, mz]) < DV + 1) continue;
      shapeP(B.p(GLd), rectO(0.8, e.L - 0.8, 2.0, YW - 0.6), e.F, 0.04);
      const Fc = (u, v, w) => e.F(u, v, (w || 0) + 0.3 + 2.2*(v - 1.5)/(YW - 1.5));     // screen leaning out towards the top
      starScreen(B.p(AL), Fc, 0.6, e.L - 0.6, 1.8, YW + 0.6, 1.1, 0.1);
      for (const u of [0.4, e.L - 0.4]) { const a = Fc(u, 1.8, 0), b = Fc(u, YW + 0.6, 0); segP(B.p(WH2), a, b, 0.18, 4); } }
    for (let k = 0; k < 3; k++){ const c = pcen(WG), Q = rectA(c[0] + (k - 1)*6*Math.cos(ang), c[1] + (k - 1)*6*Math.sin(ang), 2, 2, ang); blkP(B, Q, YW, YW + 1.4, SKY, SKY); }
  }
  // ---- the minaret: a column of overlapping curved rust-finished steel plates in receding layers, 33 m, stainless crescent and star ----
  { let ex = null, best = -1e9; for (const e of edgesF(P)){ const mx = (e.a[0] + e.b[0])/2; if (mx > best){ best = mx; ex = e; } }
    const m = ex.F(ex.L*0.45, 0, 5), x = m[0], z = m[2], H = 33, n = 13;
    boxP(B.p(WH2), 3.6, 0.6, 3.6, x, 0.0, z, -ang); segP(B.p(RUST2), [x, 0.6, z], [x, H - 2.5, z], 0.35, 6);
    for (let i = 0; i < n; i++){ const y0 = 0.6 + i*(H - 3.5)/n, h = (H - 3.5)/n*1.9, r = lerp(1.9, 0.9, i/n), a0 = (i % 2 ? PI : 0) + i*0.35, sp = 3.6;
      const prof = [], cur = (t, rr, y) => [x + Math.cos(a0 + t)*rr, y, z + Math.sin(a0 + t)*rr];
      for (let k = 0; k < 6; k++){ const t0 = -sp/2 + sp*k/6, t1 = -sp/2 + sp*(k + 1)/6;
        quadP(B.p(i % 3 ? RUST : RUST2), cur(t0, r, y0), cur(t1, r, y0), cur(t1, r*0.92, y0 + h), cur(t0, r*0.92, y0 + h));
        quadP(B.p(RUST2), cur(t1, r - 0.08, y0), cur(t0, r - 0.08, y0), cur(t0, r*0.92 - 0.08, y0 + h), cur(t1, r*0.92 - 0.08, y0 + h)); } }
    segP(B.p(SS), [x, H - 3, z], [x, H - 1.4, z], 0.07, 6);
    const Fm = (u, v, w) => [x + Math.cos(ang)*u + Math.sin(ang)*(w || 0), v, z + Math.sin(ang)*u - Math.cos(ang)*(w || 0)];
    slabP(B.p(SS), CRES.map(p => [p[0]*1.3, H - 0.7 + p[1]*1.3]), Fm, -0.06, 0.06);
    const ST = []; for (let i = 0; i < 10; i++){ const a = HP + i*PI/5, rr = i % 2 ? 0.13 : 0.32; ST.push([0.55 + Math.cos(a)*rr, H - 0.55 + Math.sin(a)*rr]); }
    slabP(B.p(SS), ST, Fm, -0.06, 0.06);
  }
  B.flush(g); return g; }});
}
// abstract arabesque screen: a lattice of eight-point stars (two overlapping squares) and small diamonds over a facade frame F, u0..u1 x v0..v1, cell c
function starScreen(o, F, u0, u1, v0, v1, c, w){
  const nu = Math.max(1, Math.floor((u1 - u0)/c)), nv = Math.max(1, Math.floor((v1 - v0)/c)), du = (u1 - u0)/nu, dv = (v1 - v0)/nv, s = Math.min(du, dv)*0.36;
  const star = []; for (let i = 0; i < 16; i++){ const a = i*PI/8, r = i % 2 ? s*0.62 : s; star.push([Math.cos(a)*r, Math.sin(a)*r]); }
  const dia = [[0, -s*0.32], [s*0.32, 0], [0, s*0.32], [-s*0.32, 0]];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++){ const cu = u0 + (i + 0.5)*du, cv = v0 + (j + 0.5)*dv;
    shapeP(o, star.map(p => [cu + p[0], cv + p[1]]), F, w); if (i < nu - 1 && j < nv - 1) shapeP(o, dia.map(p => [cu + du/2 + p[0], cv + dv/2 + p[1]]), F, w); }
  // frame bars between the cells
  for (let i = 0; i <= nu; i++) shapeP(o, rectO(u0 + i*du - 0.05, u0 + i*du + 0.05, v0, v1), F, w);
  for (let j = 0; j <= nv; j++) shapeP(o, rectO(u0, u1, v0 + j*dv - 0.05, v0 + j*dv + 0.05), F, w);
}
