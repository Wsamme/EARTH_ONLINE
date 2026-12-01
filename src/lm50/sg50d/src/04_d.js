// ---- lm50/sg50d helpers ----
// a ref entry list D.<k>.B shifted so local C0 becomes the model origin
const PD = (k, C0) => D[k].B.map(b => ({o:b.o, h:b.h, b:b.b, r:shP(b.r, C0[0], C0[1]), p:(b.p || []).map(q => ({r:shP(q.r, C0[0], C0[1]), b:q.b, t:q.t, o:q.o}))}));
// part of a parts list by OSM id (n-th match) / by base + top
const PO = (L, o, n) => L.filter(q => q.o === o)[n || 0];
const PBT = (L, b, t, n) => L.filter(q => Math.abs(q.b - b) < 0.05 && Math.abs(q.t - t) < 0.05)[n || 0];
// downward-facing cap (soffit of a raised block)
function capDn(o, P, y){ const t = []; capP(t, P, y); for (let i = 0; i < t.length; i += 9) o.push(t[i], t[i+1], t[i+2], t[i+6], t[i+7], t[i+8], t[i+3], t[i+4], t[i+5]); }
// a raised block (link bridge, overhang): soffit, walls, roof; columns every `col` m along the inset outline when col > 0
function raisedP(B, P, y0, y1, wall, roof, col, colC){
  capDn(B.p(wall), P, y0); wallP(B.p(wall), P, y0, y1); capP(B.p(roof || ROOF50), P, y1);
  if (col) for (const [x, z] of alongP(offP(P, 0.8), col)) boxP(B.p(colC || FOUND50), 0.6, y0, 0.6, x, 0, z);
}
// generic massing part from data (medium detail): s.sty 'tw' | 'rib' | 'fin' | 'punch' (tw50), 'slab' (slab50), 'low' (low50)
function partP(B, P, y0, y1, s){
  if (y0 > 0.6 && !s.onTop){ capDn(B.p(s.wall || s.fr || s.gl), P, y0); }
  if (y0 < 0.6) foundP(B.p(FOUND50), P);
  const a = Math.max(0.3, y0);
  if (s.sty === 'slab') slab50(B, P, a, y1, s);
  else if (s.sty === 'low') low50(B, P, a, y1, s);
  else tw50(B, P, a, y1, Object.assign({}, s, {sty:s.sty === 'tw' ? 'cw' : s.sty}));
}
// rooftop plant boxes on a polygon (scaled copy) - generic roof clutter
function plantP(B, P, y, s, h){ blkP(B, scP(P, s || 0.35), y, y + (h || 3), MECH50, ROOF50); }
// a shopfront / lobby band all round plan P at the ground, set in d; canopy slab proud by c at yc
function shopP(B, P, y1, d, yc, c, CAN){ lobby50(B, P, 0.3, y1, d); capP(B.p(ROOF50), offP(P, d), y1); if (c){ const Q = offP(P, -c); wallP(B.p(CAN || '#d9d6cf'), Q, yc, yc + 0.35); capP(B.p(CAN || '#d9d6cf'), Q, yc + 0.35); capDn(B.p(CAN || '#d9d6cf'), Q, yc); } }
// a domed kiosk (chhatri) on 4 posts: square base side a at y
function chhatriP(B, x, y, z, a, POST, DOME, FIN){
  const h = a*0.9; for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) segP(B.p(POST), [x + sx*a*0.4, y, z + sz*a*0.4], [x + sx*a*0.4, y + h, z + sz*a*0.4], a*0.06, 6);
  boxP(B.p(POST), a, a*0.12, a, x, y + h, z); const dm = []; for (let i = 0; i <= 6; i++){ const t = i/6*HP; dm.push([a*0.48*Math.cos(t)*(1 + 0.15*Math.sin(t*2)), y + h + a*0.12 + a*0.55*Math.sin(t)]); }
  latheP(B.p(DOME), dm, x, z, 10); latheP(B.p(FIN || DOME), [[a*0.06, y + h + a*0.66], [a*0.1, y + h + a*0.75], [0.01, y + h + a*0.95]], x, z, 6); }
// onion / bulbous dome profile: radius r at y, height k*r, drum lip
const onionPr = (r, y, k, n) => { const P = []; n = n || 10; for (let i = 0; i <= n; i++){ const t = i/n, a = t*PI; P.push([r*(Math.sin(a*0.85 + 0.25)*(1 - t*0.88) + 0.0), y + k*r*t]); } P[P.length - 1][0] = 0.02; return P; };
// key radius from its rings (farthest vertex + 2 m)
const rOf = L => { let m = 0; for (const P of L) for (const p of P) m = Math.max(m, Math.hypot(p[0], p[1])); return Math.ceil(m + 2); };
