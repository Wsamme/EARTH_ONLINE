// ---- lm50/sg50e helpers ----
// local frame of a polygon along one of its edges (index i) or an angle: returns {f, u0, u1, v0, v1} (extents of the listed polygons in it)
function uvBox(Ps, ox, oz, ang){ const f = frame(ox, oz, ang); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
  for (const P of Ps) for (const p of P){ const [u, v] = f.L(p[0], p[1]); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  return {f, u0, u1, v0, v1}; }
// angle of edge i of polygon P
const edgeAng = (P, i) => { const a = P[i], b = P[(i + 1) % P.length]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
// a rectangle u0..u1 x v0..v1 of frame f as a plan polygon
const rectF = (f, u0, u1, v0, v1) => [f.P(u0, v0), f.P(u1, v0), f.P(u1, v1), f.P(u0, v1)];
// translate a polygon by (dx, dz)
const trP = (P, dx, dz) => P.map(p => [p[0] + dx, p[1] + dz]);
// green roof / planting bed: a thin green slab on plan P at y
const GRN50 = {c:'#4f7d3c', m:0, lk:0.12}, GRN50b = {c:'#3f6a32', m:0, lk:0.1}, WATER50 = {c:'#5aa7c0', m:0, lk:0.5, glow:'#7fd8ff', gk:0.25};
// generic medium-detail mall / podium block on plan P: shopfront band, solid upper walls with a few glass ribbons, parapet, roof plant
// s = {wall, wall2, gl, roof, fh, par, rib (number of glass ribbons), can (canopy colour)}
function mall50(B, P, y0, y1, s){
  if (y0 < 0.6) foundP(B.p(FOUND50), P);
  const a = Math.max(0.3, y0);
  if (a < 0.6){ shopP(B, P, 5.2, 0.8, 5.2, s.can === false ? 0 : 1.6, s.can || '#d9d6cf'); wallP(B.p(s.wall), P, 5.6, y1); }
  else { capDn(B.p(s.wall), P, a); wallP(B.p(s.wall), P, a, y1); }
  capP(B.p(s.roof || ROOF50), P, y1);
  const fh = s.fh || 5;
  if (s.gl) for (let y = Math.max(a, 5.6) + fh*0.4; y < y1 - 1.2; y += fh) bandAtP(B.p(s.gl), P, y, Math.min(fh*(s.gk || 0.35), y1 - 0.8 - y), 0.05);
  if (s.wall2) bandAtP(B.p(s.wall2), P, y1 - 1.2, 1.2, 0.12);
  if (s.fin !== false) finsP(B.p(s.fin || s.wall2 || s.wall), P, Math.max(a, 5.6), y1 - 1.2, s.fb || 6.5, 0.35, 0.5);
  if (s.par) wallP(B.p(s.wall2 || s.wall), offP(P, -0.15), y1, y1 + s.par);
}
// a tower shaft with recessed-balcony rhythm: solid edge frame (s.fr), glass (s.gl), slab ledges (s.ledge) every fh
function resi50(B, P, y0, y1, s){
  const fh = s.fh || 3.2;
  wallP(B.p(s.gl), P, y0, y1); capP(B.p(s.roof || ROOF50), P, y1);
  if (s.ledge) ledgeP(B.p(s.ledge), P, y0 + fh, y1, fh, s.ld || 0.9, 0.22);
  if (s.fr) cornersP(B.p(s.fr), P, y0, y1, s.cr || 0.5);
  if (s.mul) facadeP(B, P, y0, y1, {mul:s.mul, bay:s.bay || 3.2, fd:0.2, fw:0.06, fh, bands:false});
  if (s.par !== false) wallP(B.p(s.fr || s.gl), offP(P, -0.1), y1, y1 + (s.par || 1.4));
}
// neighbours that a key's hull would hide, rebuilt plainly from the app data (D.<k>.X: ring, base, top) in the key's model frame
function plainX(B, k, C0){ for (const x of (D[k].X || [])){ const P = shP(x.r, C0[0], C0[1]);
  if (x.b > 0.6){ raisedP(B, P, x.b, x.h, STs('#d8d2c6', 0.45), ROOF50); continue; }
  foundP(B.p(FOUND50), P); wallP(B.p(STs('#ddd6c8', 0.45)), P, 0.3, x.h); capP(B.p(ROOF50), P, x.h);
  if (x.h > 5) winP(B, P, 1.0, x.h - 0.6, 3.2, 3.0, 1.2, 1.6, GLs('#3e4a52', 3.2, 2.0), {minL:3}); } }
// clip a plan polygon to the half-plane z < zc (keep = -1) or z > zc (keep = 1) (Sutherland-Hodgman; fine for one crossing pair)
function clipZ(P, zc, keep){ const out = [], In = p => keep < 0 ? p[1] <= zc : p[1] >= zc;
  for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i + 1) % P.length], ia = In(a), ib = In(b);
    if (ia) out.push(a); if (ia !== ib){ const t = (zc - a[1])/(b[1] - a[1]); out.push([a[0] + (b[0] - a[0])*t, zc]); } }
  return out; }
