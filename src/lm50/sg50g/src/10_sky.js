// ================= Sky Habitat, 7 / 9 Bishan Street 15 (sgskyhabitat, hero; Moshe Safdie, completed 2015) =================
// Verified: two 38-storey towers (Block 7 and Block 9), 130.9 m architectural height each, highest occupied floor 122.3 m (skyscrapercenter);
// 509 units; three steel bridges about 30 m long linking the towers at the 14th, 26th and 38th storeys, framed by thick white trusses, the two
// lower ones communal sky gardens, the top one carrying a sky pool (constructionplusasia, dezeen, propertyguru "7 facts"); towers diagonally
// offset with a ~30 m gap; stepped elevation - units stacked in pairs, each upper unit slightly smaller as it steps back, balconies alternating
// left and right in a pixelated facade, cantilevered terraces ~2 m deep shading full-height windows, aluminium egg-crate balcony railings,
// cast-in-place concrete with skim coat and paint; the north tower splays at its base with terraces running down to ground level over a
// 15-storey atrium (constructionplusasia). Plan: OSM w672730543 (north tower, Block 7 address; its 35-level part w1025757359 = the upright
// tower, the west parts = the splay), w672730542 (south tower), w1025757356 (the bridges, levels 42.9 / 82.5 / 122.1 m in OSM = 3.3 m storeys).
// Estimates: colours (off-white paint, grey glass, white railings), bay width (~7 m), the exact step pattern of the splay (a straight line of
// two-storey terraces from the ground at the west edge to the 15th storey at the tower's west face), roof plant, the sky-garden planting.
// Left out: OSM's 0-42.9 m piece under the lowest bridge (no source says what it is).
// Night: lit windows, lit bridge undersides and pool.
{
const A0 = D.sky.A, CB = pcen(D.sky.B[2].r), C0 = [CB[0], CB[1]];
const L = PD('sky', C0), N = L[0], S = L[1], BR = L[2];
const NT = PO(N.p, 'w1025757359').r;          // north tower, upright part
K50('sgskyhabitat', '天空之林', 'Sky Habitat', A0, C0, {r:rOf([N.r, S.r]) + 4, h:131, lt:{m:1, c:'#fff2dc', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const WL = STs('#f1efe8', 0.6), WL2 = STs('#dcdad2', 0.5), GL = GLs('#6c7a80', 3.3, 2.6), RAIL = {c:'#e9ece9', m:0, lk:0.6, op:0.8},
    SLAB = STs('#e6e4dc', 0.55), GRN = {c:'#4f7d3c', m:0, lk:0.12}, GRN2 = {c:'#6a9447', m:0, lk:0.12}, TR = STs('#f6f6f2', 0.7),
    WAT = {c:'#4aa6c9', m:0, lk:0.8, glow:'#7fd8ff', gk:0.5}, SOF = {c:'#d9d7cf', m:0, glow:'#ffe2b0', gk:0.6};
  const FH = 3.3, ang = edgeAng(NT, 0), f = frame(0, 0, ang);
  // ---- pixelated tower: per storey a slab, per two-storey pair the upper unit set back 0.9 m, balconies alternating left / right ----
  const tower = (P, y0, nf, keepOut) => {
    const E = edgesF(P);
    foundP(B.p(FOUND50), P);
    for (let k = 0; k < nf; k++){
      const y = y0 + k*FH, up = k % 2, Q = up ? offP(P, 0.9) : P;
      wallP(B.p(GL), offP(Q, 0.35), y, y + FH); wallP(B.p(SLAB), Q, y + FH - 0.35, y + FH); capP(B.p(SLAB), Q, y + FH);
      if (up) capP(B.p(SLAB), P, y);   // the terrace strip left by the set-back
      E.forEach((e, i) => { if (e.L < 6) return; const n = Math.max(1, Math.round(e.L/7)), bw = e.L/n;
        for (let b = 0; b < n; b++){ if ((b + (k >> 1)) % 2 !== up){ const ua = b*bw + 0.3, ub = ua + bw*0.5, w0 = up ? -0.9 : 0; fbox(B.p(WL), e.F, ua, ub, y, y + FH - 0.35, w0, w0 + 0.25); continue; }
          const u0 = b*bw + 0.6, u1 = (b + 1)*bw - 0.6, d = up ? 1.1 : 2.0, w0 = up ? -0.9 : 0;
          const m = e.F((u0 + u1)/2, 0, w0 + d/2); if (keepOut && keepOut(m[0], m[2])) continue;
          fbox(B.p(SLAB), e.F, u0, u1, y - 0.3, y, w0, w0 + d);                       // cantilevered terrace
          fbox(B.p(RAIL), e.F, u0, u1, y, y + 1.1, w0 + d - 0.08, w0 + d);              // egg-crate railing (front)
          fbox(B.p(RAIL), e.F, u0, u0 + 0.08, y, y + 1.1, w0, w0 + d); fbox(B.p(RAIL), e.F, u1 - 0.08, u1, y, y + 1.1, w0, w0 + d);
          fbox(B.p(WL), e.F, u0 - 0.6, u0, y, y + FH, w0, w0 + 0.5);                   // solid party-wall pier between units
        } });
      // solid wall panels at the corners of each storey
      for (const p of Q) boxP(B.p(WL), 1.4, FH, 1.4, p[0], y, p[1], -ang);
    }
    const yr = y0 + nf*FH; capP(B.p(ROOF50), P, yr); wallP(B.p(WL), P, yr, yr + 1.4);
    plantP(B, P, yr, 0.38, 3.2); blkP(B, scP(P, 0.22), yr, 130.9, WL2, ROOF50);
  };
  const nb = (x, z) => false;
  tower(NT, 0.3, 38, nb);
  tower(S.r, 0.3, 38, nb);
  // ---- north tower splay: two-storey terraces stepping down from the 15th storey at the tower's west face to the ground at the west edge ----
  { const uw = Math.min(...NT.map(p => f.L(p[0], p[1])[0])), ue = Math.min(...N.r.map(p => f.L(p[0], p[1])[0])), steps = 7;
    for (let s = 0; s < steps; s++){
      const c = lerp(ue, uw, (s + 1)/(steps + 1)), y0 = 0.3 + s*2*FH, y1 = y0 + 2*FH;
      const Q = clipU(N.r, f, c, 1); if (Q.length < 3) continue;
      const W = clipU(Q, f, uw + 0.5, -1); if (W.length < 3) continue;
      wallP(B.p(GL), offP(W, 0.4), y0, y1); capP(B.p(SLAB), W, y1); wallP(B.p(SLAB), W, y1 - 0.4, y1);
      if (s === 0) foundP(B.p(FOUND50), W);
      // planted terrace edge on each step
      const T = clipU(W, f, c + 2.5, -1); if (T.length > 2) capP(B.p(GRN), T, y1 + 0.15);
      for (const [x, z] of alongP(offP(W, 1.2), 6.5)) if (f.L(x, z)[0] < c + 2) treeP(B.p('#5b4a3a'), B.p(GRN2), x, y1 + 0.1, z, 0.55, R);
      parP(B.p(RAIL), W, y1, y1 + 1.1, 0.08);
    }
  }
  // ---- the three bridges (levels 14, 26, 38): deck, white side trusses one storey deep, gardens / sky pool ----
  for (const q of BR.p.filter(q => q.b > 1)){
    const P = q.r, y = q.b, X = obb50(P), fr = X.f, T = q.t;
    const a1 = fr.P(X.u0, X.v0), b1 = fr.P(X.u1, X.v0), a2 = fr.P(X.u0, X.v1), b2 = fr.P(X.u1, X.v1);
    capDn(B.p(SOF), P, y - 0.6); wallP(B.p(TR), P, y - 0.6, y); capP(B.p(SLAB), P, y);
    for (const [p, r] of [[a1, b1], [a2, b2]]) trussP(B.p(TR), p, r, y - 0.6, T, 3.0, 0.32);
    if (y < 120){ const G = offP(P, 1.2); capP(B.p(GRN), G, y + 0.4); wallP(B.p(SLAB), G, y, y + 0.4);
      for (let t = 0.15; t < 0.9; t += 0.24){ const c = fr.P(lerp(X.u0, X.u1, t), (X.v0 + X.v1)/2); treeP(B.p('#5b4a3a'), B.p(GRN2), c[0], y + 0.4, c[1], 0.6, R); } }
    else { const Wp = rectF(fr, X.u0 + 1.5, X.u1 - 1.5, X.v0 + 1.2, (X.v0 + X.v1)/2 + 0.6);
      wallP(B.p(SLAB), Wp, y, y + 1.2); capP(B.p(WAT), offP(Wp, 0.25), y + 1.15);
      for (let t = 0.12; t < 0.95; t += 0.2){ const c = fr.P(lerp(X.u0, X.u1, t), X.v1 - 1.2); palmP(B.p('#7a6248'), B.p(GRN2), c[0], y, c[1], 3.2, R); }
      parP(B.p({c:'#bcd3d8', m:0, lk:0.9, op:0.45}), P, y, y + 1.2, 0.06); }
  }
  // ---- ground: garden deck over the sunken car park round the towers (clipped to the two outlines' surroundings) ----
  B.flush(g); return g; }});
}
