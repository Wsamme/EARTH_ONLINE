// ===== lm50/sg50d: Singapore - Rochor, Little India, Farrer Park, Jalan Besar, Kallang, Geylang, Novena, Balestier, Toa Payoh (City Brush lm50, real Singapore 1:1)
// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50d.json (+ corrected refs in SC/lm50/sg50d/).
// Only LANDMARKS and SG_PLACES are touched; helpers live inside this block (shared kit copied from lm50/sg50a / sg50b).
{
const PI = Math.PI, HP = PI/2, TAU = PI*2;
// ---- triangle batches: many small parts of one colour spec become one LTris call ----
const mkB = () => { const M = new Map(); return {
  p(col){ const k = typeof col === 'string' ? col : JSON.stringify(col); let e = M.get(k); if (!e){ e = {col, a:[]}; M.set(k, e); } return e.a; },
  flush(g){ for (const e of M.values()) if (e.a.length) LTris(g, e.a, e.col); M.clear(); } }; };
const quadP = (o, a, b, c, d) => o.push(...a, ...b, ...c, ...a, ...c, ...d);
const triP = (o, a, b, c) => o.push(...a, ...b, ...c);
// box (w along x, d along z) standing on y, turned ry about its centre
function boxP(o, w, h, d, x, y, z, ry){
  const c = Math.cos(ry || 0), s = Math.sin(ry || 0), hw = w/2, hd = d/2;
  const R = (px, py, pz) => [x + px*c + pz*s, py, z - px*s + pz*c];
  const P = [R(-hw, y, -hd), R(hw, y, -hd), R(hw, y, hd), R(-hw, y, hd), R(-hw, y+h, -hd), R(hw, y+h, -hd), R(hw, y+h, hd), R(-hw, y+h, hd)];
  for (const [a, b, e, f] of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]) quadP(o, P[a], P[b], P[e], P[f]);
}
// box between x0..x1, y0..y1, z0..z1 (no rotation)
const bxP = (o, x0, x1, y0, y1, z0, z1) => boxP(o, x1 - x0, y1 - y0, z1 - z0, (x0 + x1)/2, y0, (z0 + z1)/2);
// plan polygons ([x, z] points)
const tri2 = P => THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []);
function capP(o, P, y){ for (const [a, b, c] of tri2(P)) o.push(P[a][0], y, P[a][1], P[b][0], y, P[b][1], P[c][0], y, P[c][1]); }
function wallP(o, P, y0, y1, open){ const n = P.length; for (let i = 0; i < (open ? n - 1 : n); i++){ const a = P[i], b = P[(i+1) % n]; quadP(o, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]); } }
function prismP(o, P, y0, y1, bot){ wallP(o, P, y0, y1); capP(o, P, y1); if (bot) capP(o, P, y0); }
const rectXZ = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const ctr = P => { let x = 0, z = 0; for (const p of P){ x += p[0]; z += p[1]; } return [x/P.length, z/P.length]; };
// offset a closed plan polygon inwards by d (negative = outwards; miter, simple polygons)
function offP(P, d){
  const n = P.length; let A = 0; for (let i = 0; i < n; i++){ const a = P[i], b = P[(i+1) % n]; A += a[0]*b[1] - b[0]*a[1]; }
  const sg = A > 0 ? -1 : 1, out = [];
  for (let i = 0; i < n; i++){
    const p = P[(i + n - 1) % n], c = P[i], q = P[(i+1) % n];
    let e1 = [c[0] - p[0], c[1] - p[1]], e2 = [q[0] - c[0], q[1] - c[1]]; const l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1;
    e1 = [e1[0]/l1, e1[1]/l1]; e2 = [e2[0]/l2, e2[1]/l2];
    const n1 = [e1[1]*sg, -e1[0]*sg], n2 = [e2[1]*sg, -e2[0]*sg], m = [n1[0] + n2[0], n1[1] + n2[1]], ml = Math.hypot(...m) || 1;
    const cs = Math.max(0.35, (m[0]*n1[0] + m[1]*n1[1])/ml);
    out.push([c[0] + m[0]/ml*d/cs, c[1] + m[1]/ml*d/cs]);
  }
  return out;
}
// points along a closed polygon every `step` m (for parapet merlons, lamps, mullions): [x, z, edge direction angle]
function alongP(P, step, inset){
  const out = [];
  for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.5) continue;
    const n = Math.max(1, Math.round(L/step)), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (let k = 0; k < n; k++){ const t = (k + 0.5)/n; out.push([a[0] + (b[0] - a[0])*t, a[1] + (b[1] - a[1])*t, ang, L/n]); } }
  return out;
}
// surface of revolution into a batch: prof [[r, y], ...] bottom to top; n sides; ph = start angle
function latheP(o, prof, cx, cz, n, ph, sx, sz){
  ph = ph || 0; sx = sx || 1; sz = sz || 1;
  for (let j = 0; j < prof.length - 1; j++){ const [r0, y0] = prof[j], [r1, y1] = prof[j+1];
    for (let i = 0; i < n; i++){ const a0 = ph + i/n*TAU, a1 = ph + (i+1)/n*TAU;
      quadP(o, [cx + Math.cos(a0)*r0*sx, y0, cz + Math.sin(a0)*r0*sz], [cx + Math.cos(a1)*r0*sx, y0, cz + Math.sin(a1)*r0*sz], [cx + Math.cos(a1)*r1*sx, y1, cz + Math.sin(a1)*r1*sz], [cx + Math.cos(a0)*r1*sx, y1, cz + Math.sin(a0)*r1*sz]); } }
}
// cylinder segment between two points into a batch (n-sided prism)
function segP(o, a, b, r, n){
  n = n || 4; const d = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], L = Math.hypot(...d); if (L < 1e-4) return; d[0] /= L; d[1] /= L; d[2] /= L;
  const up = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  let u = [d[1]*up[2] - d[2]*up[1], d[2]*up[0] - d[0]*up[2], d[0]*up[1] - d[1]*up[0]]; const ul = Math.hypot(...u); u = u.map(q => q/ul);
  const v = [d[1]*u[2] - d[2]*u[1], d[2]*u[0] - d[0]*u[2], d[0]*u[1] - d[1]*u[0]];
  const ring = p => { const R = []; for (let i = 0; i < n; i++){ const t = (i + 0.5)/n*TAU, c = Math.cos(t)*r, s = Math.sin(t)*r; R.push([p[0]+u[0]*c+v[0]*s, p[1]+u[1]*c+v[1]*s, p[2]+u[2]*c+v[2]*s]); } return R; };
  const A = ring(a), B = ring(b); for (let i = 0; i < n; i++){ const j = (i+1) % n; quadP(o, A[i], A[j], B[j], B[i]); }
}
// facade frames: F(u, v, w) -> point; u along the facade, v up, w outwards
const fZ = (z, s, cx) => (u, v, w) => [(cx || 0) + s*u, v, z + s*(w || 0)];       // plane z = const, facing s*z
const fX = (x, s, cz) => (u, v, w) => [x + s*(w || 0), v, (cz || 0) - s*u];       // plane x = const, facing s*x
const fA = (x, z, ang) => { const c = Math.cos(ang), s = Math.sin(ang); return (u, v, w) => [x + c*u + s*(w || 0), v, z + s*u - c*(w || 0)]; }; // along direction ang (x->z), outward = right-hand normal
// a flat outline ([u, v] points) on a facade at offset w
const _Q4 = [[0, 1, 2], [0, 2, 3]];
function shapeP(o, pts, F, w){ for (const [a, b, c] of (pts.length === 4 ? _Q4 : tri2(pts))) o.push(...F(pts[a][0], pts[a][1], w), ...F(pts[b][0], pts[b][1], w), ...F(pts[c][0], pts[c][1], w)); }
// the same outline as a slab between offsets w0 and w1 (front face + sides)
function slabP(o, pts, F, w0, w1){ shapeP(o, pts, F, w1); for (let i = 0; i < pts.length; i++){ const a = pts[i], b = pts[(i+1) % pts.length]; quadP(o, F(a[0], a[1], w0), F(b[0], b[1], w0), F(b[0], b[1], w1), F(a[0], a[1], w1)); } }
const mv = (P, du, dv) => P.map(p => [p[0] + du, p[1] + dv]);
// outlines in the facade plane
const rectO = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
const rArchO = (hw, ht, n) => { const P = [[-hw, 0], [hw, 0]]; for (let i = 0; i <= (n || 8); i++){ const a = PI*i/(n || 8); P.push([Math.cos(a)*hw, ht - hw + Math.sin(a)*hw]); } return P; };
const pArchO = (hw, ht, n) => pointedArch(hw, ht, n || 5);
// ogee / cusped (Mughal) arch: pointed arch with a small reverse curve at the apex
const ogArchO = (hw, ht, n) => { n = n || 6; const hs = ht - hw*1.25, P = [[-hw, 0], [hw, 0], [hw, hs]];
  for (let i = 1; i < n; i++){ const t = i/n, a = t*HP; P.push([hw*Math.cos(a)*(1 - 0.18*t*t), hs + hw*0.95*Math.sin(a) + hw*0.3*t*t*t]); }
  P.push([0, ht]);
  for (let i = n - 1; i >= 1; i--){ const t = i/n, a = t*HP; P.push([-hw*Math.cos(a)*(1 - 0.18*t*t), hs + hw*0.95*Math.sin(a) + hw*0.3*t*t*t]); }
  P.push([-hw, hs]); return P; };
// a ring of n points round (cx, cz)
const ringPts = (cx, cz, r, n, ph) => { const P = []; for (let i = 0; i < n; i++){ const a = (ph || 0) + i/n*TAU; P.push([cx + Math.cos(a)*r, cz + Math.sin(a)*r]); } return P; };
const lerp = (a, b, t) => a + (b - a)*t;
// parapet: a wall of thickness t along every edge of a closed plan polygon (inside it), y0..y1
function parP(o, P, y0, y1, t){ const c = ctr(P); for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.05) continue;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]); let nx = -(b[1] - a[1])/L, nz = (b[0] - a[0])/L; const mx = (a[0] + b[0])/2, mz = (a[1] + b[1])/2; if (nx*(c[0] - mx) + nz*(c[1] - mz) < 0){ nx = -nx; nz = -nz; }
  boxP(o, L + t*0.0, y1 - y0, t, mx + nx*t/2, y0, mz + nz*t/2, -ang); } }
// a crescent (horns up) outline, ~1.1 m across
const CRES = (() => { const P = []; for (let i = 0; i <= 12; i++){ const a = PI*0.25 + i/12*PI*1.5; P.push([Math.cos(a)*0.55, Math.sin(a)*0.55]); }
  for (let i = 1; i < 12; i++){ const a = -1.227 - i/12*(TAU - 2*1.227); P.push([0.25 + Math.cos(a)*0.413, Math.sin(a)*0.413]); } return P; })();
// vertex-coloured batch: any number of colours in one material (colourful stucco sculpture, painted bands)
const mkV = () => ({pos:[], col:[]});
const _vc = {};
function vAdd(V, hex, fn){ const t = []; fn(t); let c = _vc[hex]; if (!c){ const k = new THREE.Color(hex); c = _vc[hex] = [k.r, k.g, k.b]; } for (let i = 0; i < t.length; i++) V.pos.push(t[i]); for (let i = 0; i < t.length; i += 3) V.col.push(c[0], c[1], c[2]); }
function vFlush(g, V, spec){ if (!V.pos.length) return; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(V.pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(V.col, 3)); geo.computeVertexNormals(); lmAdd(g, geo, Object.assign({c:'#ffffff', vc:true, ds:true}, spec || {}), 0, 0, 0, 0); V.pos = []; V.col = []; }
// rectangular frustum into a batch: Lb x Wb at y0 to Lt x Wt at y0 + h, centred (cx, cz); top cap
function frustP(o, cx, cz, Lb, Wb, Lt, Wt, y0, h, nocap){
  const b = [[cx - Lb/2, y0, cz - Wb/2], [cx + Lb/2, y0, cz - Wb/2], [cx + Lb/2, y0, cz + Wb/2], [cx - Lb/2, y0, cz + Wb/2]];
  const t = [[cx - Lt/2, y0 + h, cz - Wt/2], [cx + Lt/2, y0 + h, cz - Wt/2], [cx + Lt/2, y0 + h, cz + Wt/2], [cx - Lt/2, y0 + h, cz + Wt/2]];
  for (let i = 0; i < 4; i++){ const j = (i + 1) % 4; quadP(o, b[i], b[j], t[j], t[i]); }
  if (!nocap) quadP(o, t[0], t[3], t[2], t[1]);
}
const sArea = P => { let A = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length]; A += a[0]*b[1] - b[0]*a[1]; } return A/2; };
// facade frames of a plan polygon's edges: u from 0 at P[i] to L at P[i+1], v up, w outwards
function edgesF(P){ const sg = sArea(P) > 0 ? 1 : -1, out = [];
  for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, ex = (b[0] - a[0])/L, ez = (b[1] - a[1])/L, nx = ez*sg, nz = -ex*sg;
    out.push({L, ang:Math.atan2(ez, ex), nx, nz, a, b, F:(u, v, w) => [a[0] + ex*u + nx*(w || 0), v, a[1] + ez*u + nz*(w || 0)]}); }
  return out; }
// East Asian roof into a batch: from half-sizes (a0, b0) at y to (a1, b1) at y + h (hip: a1 = ridge half-length, b1 = 0;
// pent roof round a wall: a1, b1 = the wall; pyramid: 0, 0), concave profile (pw), corners swept up by `lift`, turned ry.
// opt.gab (0..1): hip-and-gable - the ends stop moving in at that fraction and a gable (opt.gcol) closes the top;
// opt.sag: the ridge and eaves sag in the middle and rise towards the ends (Hokkien curved ridges);
// opt.fas: fascia depth under the eave line (into opt.fo); opt.hips / opt.ridge: batches for hip and ridge rolls
function roofP(o, cx, cz, a0, b0, a1, b1, y, h, opt){
  opt = opt || {}; const n = opt.n || 6, nt = opt.nt || 5, pw = opt.pw || 1.7, lift = opt.lift || 0, c = Math.cos(opt.ry || 0), s = Math.sin(opt.ry || 0), gab = opt.gab || 0, sag = opt.sag || 0;
  const R = (x, yy, z) => [cx + x*c + z*s, yy, cz - x*s + z*c];
  const A_ = u => gab ? (u < gab ? a0 + (a1 - a0)*u/gab : a1) : a0 + (a1 - a0)*u;
  const ring = (u, dy) => {
    const a = A_(u), b = b0 + (b1 - b0)*u, yy = y + h*Math.pow(u, pw) + dy, lu = lift*Math.pow(1 - u, 2), P = [];
    const C = [[-a, -b], [a, -b], [a, b], [-a, b]];
    for (let k = 0; k < 4; k++){ const A = C[k], B = C[(k+1) % 4]; for (let i = 0; i < n; i++){ const t = i/n, cc = Math.pow(Math.abs(2*t - 1), 4), f = 1 + 0.03*cc*(1 - u)*(lift ? 1 : 0), lx = (A[0] + (B[0] - A[0])*t)*f, lz = (A[1] + (B[1] - A[1])*t)*f;
      P.push(R(lx, yy + lu*cc + sag*Math.pow(Math.min(1, Math.abs(lx)/Math.max(0.1, a0)), 2)*(0.35 + 0.65*u), lz)); } }
    return P;
  };
  const S = []; for (let i = 0; i <= nt; i++) S.push(ring(i/nt, 0));
  const m = 4*n, loft = (o2, A, B2) => { for (let i = 0; i < m; i++){ const j = (i + 1) % m; quadP(o2, A[i], A[j], B2[j], B2[i]); } };
  for (let i = 0; i < nt; i++) loft(o, S[i], S[i+1]);
  if (opt.fas) loft(opt.fo || o, ring(0, -opt.fas), S[0]);
  if (opt.hips){ for (let k = 0; k < 4; k++){ const P = []; for (let i = 0; i <= nt; i++){ if (gab && i/nt > gab + 1e-6) break; P.push(S[i][k*n]); } for (let i = 0; i < P.length - 1; i++) segP(opt.hips, [P[i][0], P[i][1] + 0.12, P[i][2]], [P[i+1][0], P[i+1][1] + 0.12, P[i+1][2]], opt.hr || 0.16, 4); } }
  const yt = y + h;
  if (gab && opt.gcol){ const yg = y + h*Math.pow(gab, pw), bg = b0 + (b1 - b0)*gab, sg = sag*0.35 + sag*0.65*gab, st = sag; for (const sx of [-1, 1]){ const x = sx*(a1 + 0.02); triP(opt.gcol, R(x, yg + sg, -bg), R(x, yg + sg, bg), R(x, yt + st, 0)); } }
  if (opt.ridge && a1 > 0.3 && b1 < 0.05){ const N = sag ? 8 : 1; for (let i = 0; i < N; i++){ const xa = -a1 - 0.2 + (2*a1 + 0.4)*i/N, xb = -a1 - 0.2 + (2*a1 + 0.4)*(i + 1)/N, ya = yt + 0.15 + sag*Math.pow(Math.min(1, Math.abs(xa)/a0), 2), yb = yt + 0.15 + sag*Math.pow(Math.min(1, Math.abs(xb)/a0), 2), p = R(xa, ya, 0), q = R(xb, yb, 0); segP(opt.ridge, p, q, opt.rr || 0.3, 4); } }
  return yt;
}
function chiweiP(o, x, y, z, ang, s){ const P = [[-0.5, 0], [0.45, 0], [0.55, 0.6], [0.35, 1.25], [0.0, 1.55], [-0.15, 1.2], [0.15, 1.0], [0.1, 0.6], [-0.35, 0.45]].map(p => [p[0]*s, y + p[1]*s]);
  slabP(o, P, fA(x, z, ang), -0.12*s, 0.12*s); }

// ---- extra helpers (lm26/sgcbd) ----
// local frame: F(u, y, v) -> [x, y, z]; +u at plan angle a (x east, z south), +v = +u turned 90 deg towards +z
const frame = (ox, oz, a) => { const c = Math.cos(a), s = Math.sin(a); const f = (u, y, v) => [ox + u*c - v*s, y, oz + u*s + v*c];
  f.P = (u, v) => [ox + u*c - v*s, oz + u*s + v*c]; f.L = (x, z) => [(x - ox)*c + (z - oz)*s, -(x - ox)*s + (z - oz)*c]; f.a = a; return f; };
// box from local (u, y, v) ranges in frame F
function bxF(o, F, u0, u1, y0, y1, v0, v1, bot){
  const P = [F(u0,y0,v0), F(u1,y0,v0), F(u1,y0,v1), F(u0,y0,v1), F(u0,y1,v0), F(u1,y1,v0), F(u1,y1,v1), F(u0,y1,v1)];
  quadP(o, P[4], P[7], P[6], P[5]); quadP(o, P[0], P[4], P[5], P[1]); quadP(o, P[1], P[5], P[6], P[2]); quadP(o, P[2], P[6], P[7], P[3]); quadP(o, P[3], P[7], P[4], P[0]); if (bot) quadP(o, P[0], P[1], P[2], P[3]);
}
const polyF = (F, P) => P.map(p => F.P(p[0], p[1]));
// loft closed rings (arrays of [x, y, z], same count) into a batch
function loftP(o, S, cap){ const n = S[0].length; for (let k = 0; k < S.length - 1; k++) for (let i = 0; i < n; i++){ const j = (i + 1) % n; quadP(o, S[k][i], S[k][j], S[k+1][j], S[k+1][i]); }
  if (cap){ const t = S[S.length - 1], c = [0, 0, 0]; for (const p of t){ c[0] += p[0]/n; c[1] += p[1]/n; c[2] += p[2]/n; } for (let i = 0; i < n; i++) triP(o, c, t[i], t[(i + 1) % n]); } }
// open strip lofts (rows of points, not closed)
function sheetP(o, S){ for (let k = 0; k < S.length - 1; k++) for (let i = 0; i < S[k].length - 1; i++) quadP(o, S[k][i], S[k][i+1], S[k+1][i+1], S[k+1][i]); }
// shift a plan polygon
const shP = (P, dx, dz) => P.map(p => [p[0] - dx, p[1] - dz]);
// a rounded tree (trunk + two lumps) into batches
function treeP(oT, oC, x, y, z, s, R){ segP(oT, [x, y, z], [x, y + 2.2*s, z], 0.18*s, 4); latheP(oC, [[0.2*s, y + 1.6*s], [1.5*s, y + 2.1*s], [1.9*s, y + 2.9*s], [1.4*s, y + 3.8*s], [0.2*s, y + 4.3*s]], x + (R() - 0.5)*0.4*s, z + (R() - 0.5)*0.4*s, 7, R()*3); }
const inPolyS = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++){ const a = P[i], b = P[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0]-a[0])*(z-a[1])/(b[1]-a[1]) + a[0]) c = !c; } return c; };
// a band of height h round a plan polygon at y, `off` proud of the walls
function bandAtP(o, P, y, h, off){ for (const e of edgesF(P)) if (e.L > 0.2) shapeP(o, rectO(0, e.L, y, y + h), e.F, off || 0.1); }
// ---- lm40/sg40a helpers ----
// model origin at local (cx, cz) of a ref anchor -> SG_PLACES lat/lon (rot 0: model axes = map axes, +x east, +z south)
const LL40 = (alat, alon, cx, cz) => ({lat:+(alat - cz/110574).toFixed(7), lon:+(alon + cx/111290.5).toFixed(7)});
// curtain-wall facade on every edge of plan P between y0 and y1: vertical mullions (every `bay` m, `fd` deep) and floor bands
// (every `fh` m); o = {mul, band, bay, fd, fw, fh, bh, skip(e) -> true to leave an edge bare, yb (first band), bands:false}
function facadeP(B, P, y0, y1, o){
  const E = edgesF(P), fw = o.fw || 0.09, fd = o.fd || 0.35, bh = o.bh || 0.5;
  for (const e of E){
    if (e.L < 0.6 || (o.skip && o.skip(e))) continue;
    if (o.mul){ const nb = Math.max(1, Math.round(e.L/(o.bay || 3))), bw = e.L/nb;
      for (let k = (o.ends ? 0 : 1); k <= (o.ends ? nb : nb - 1); k++) slabP(B.p(o.mul), rectO(k*bw - fw, k*bw + fw, y0, y1), e.F, 0, fd); }
    if (o.band && o.bands !== false){ for (let y = (o.yb != null ? o.yb : y0 + o.fh); y < y1 - 0.3; y += o.fh) shapeP(B.p(o.band), rectO(0, e.L, y - bh/2, y + bh/2), e.F, o.bo || 0.06); }
  }
}
// vertical corner posts of plan P (round, radius r) between y0 and y1
function cornersP(o, P, y0, y1, r){ for (const p of P) segP(o, [p[0], y0, p[1]], [p[0], y1, p[1]], r, 6); }
// rectangle of half-sizes (a along angle ang, b across) centred at (cx, cz)
const rectA = (cx, cz, a, b, ang) => { const c = Math.cos(ang), s = Math.sin(ang); return [[-a, -b], [a, -b], [a, b], [-a, b]].map(([u, v]) => [cx + u*c - v*s, cz + u*s + v*c]); };
// polygon centroid (area-weighted)
const pcen = P => { let A = 0, x = 0, z = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length], k = a[0]*b[1] - b[0]*a[1]; A += k; x += (a[0] + b[0])*k; z += (a[1] + b[1])*k; } return [x/(3*A), z/(3*A)]; };
// shift a list of polygons so (cx, cz) becomes the origin
const shAll = (L, c) => L.map(P => shP(P, c[0], c[1]));
// lamp standard: pole + lantern (pole, lamp batches)
function lampP(oP, oL, x, y, z, h, r){ segP(oP, [x, y, z], [x, y + h, z], r || 0.09, 6); latheP(oL, [[0.01, y + h - 0.1], [0.32, y + h], [0.3, y + h + 0.5], [0.01, y + h + 0.6]], x, z, 6); }
// ---- lm50/sg50a kit: tower facade helpers (batched; one LTris per colour spec) ----
// foundation skirt down to y = -5 under a plan polygon
const foundP = (o, P, y1) => wallP(o, P, -5, y1 == null ? 0.3 : y1);
// plain block: walls + roof cap
function blkP(B, P, y0, y1, wall, roof){ wallP(B.p(wall), P, y0, y1); capP(B.p(roof || wall), P, y1); }
// punched windows: on every edge longer than minL, rectangles ww x wh centred in bays of ~`bay` m, one per storey (fh), proud by w
// o.skip(e, i) -> true leaves an edge bare; o.end: bays to leave at each edge end (filled by o.endCol panels if given)
function winP(B, P, y0, y1, fh, bay, ww, wh, col, o){
  o = o || {}; const E = edgesF(P);
  E.forEach((e, i) => {
    if (e.L < (o.minL || 2.2) || (o.skip && o.skip(e, i))) return;
    const n = Math.max(1, Math.round(e.L/bay)), bw = e.L/n, end = Math.min(o.end || 0, Math.floor((n - 1)/2));
    for (let y = y0; y + fh <= y1 + 0.01; y += fh) for (let k = 0; k < n; k++){
      const u = (k + 0.5)*bw, isEnd = k < end || k >= n - end;
      if (isEnd && !o.endCol) continue;
      shapeP(B.p(isEnd ? o.endCol : col), rectO(u - ww/2, u + ww/2, y + (fh - wh)*0.55, y + (fh - wh)*0.55 + wh), e.F, o.w || 0.06);
    }
  });
}
// horizontal spandrel ribbons (height sh every fh) round a plan polygon, proud by w
function ribP(o, P, y0, y1, fh, sh, w){ for (let y = y0; y < y1 - 0.2; y += fh) bandAtP(o, P, y, Math.min(sh, y1 - y), w || 0.05); }
// floor-edge slabs / balcony ledges: a thin ring d m proud of plan P every fh m (walls + top + underside strip)
function ledgeP(o, P, y0, y1, fh, d, t){ const Q = offP(P, -d); for (let y = y0; y < y1 - 0.3; y += fh){ wallP(o, Q, y, y + t); capP(o, Q, y + t); } }
// per-edge wall material: walls of edges with f(e, i) -> colour spec (null = default)
function wallsByEdge(B, P, y0, y1, def, f){ edgesF(P).forEach((e, i) => { const c = (f && f(e, i)) || def; quadP(B.p(c), [e.a[0], y0, e.a[1]], [e.b[0], y0, e.b[1]], [e.b[0], y1, e.b[1]], [e.a[0], y1, e.a[1]]); }); }
// vertical fins on every edge (every `bay` m), d deep, t thick
function finsP(o, P, y0, y1, bay, d, t, skip){ edgesF(P).forEach((e, i) => { if (e.L < 1.5 || (skip && skip(e, i))) return; const n = Math.max(1, Math.round(e.L/bay)), bw = e.L/n;
  for (let k = 1; k < n; k++) slabP(o, rectO(k*bw - t/2, k*bw + t/2, y0, y1), e.F, 0, d); }); }
// regular-ish plan polygon from a centre, half sizes and angle with corner chamfer c (8 points)
const chamR = (cx, cz, a, b, ang, c) => { const C = Math.cos(ang), S = Math.sin(ang); return [[-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c]].map(([u, v]) => [cx + u*C - v*S, cz + u*S + v*C]); };
// scale a polygon about its centroid
const scP = (P, s) => { const c = pcen(P); return P.map(p => [c[0] + (p[0] - c[0])*s, c[1] + (p[1] - c[1])*s]); };
// open lattice crown: posts on the polygon's vertices and along edges, rings at heights, diagonals
function latticeP(o, P, y0, y1, step, r, rings, diag){
  const pts = []; for (const e of edgesF(P)){ const n = Math.max(1, Math.round(e.L/step)); for (let k = 0; k < n; k++){ const t = k/n; pts.push([e.a[0] + (e.b[0] - e.a[0])*t, e.a[1] + (e.b[1] - e.a[1])*t]); } }
  for (const p of pts) segP(o, [p[0], y0, p[1]], [p[0], y1, p[1]], r, 4);
  const R = rings || 2; for (let k = 0; k <= R; k++){ const y = y0 + (y1 - y0)*k/R; for (let i = 0; i < pts.length; i++){ const a = pts[i], b = pts[(i + 1) % pts.length]; segP(o, [a[0], y, a[1]], [b[0], y, b[1]], r*0.8, 4); } }
  if (diag) for (let k = 0; k < R; k++){ const ya = y0 + (y1 - y0)*k/R, yb = y0 + (y1 - y0)*(k + 1)/R; for (let i = 0; i < pts.length; i++){ const a = pts[i], b = pts[(i + 1) % pts.length]; segP(o, [a[0], (k + i) % 2 ? ya : yb, a[1]], [b[0], (k + i) % 2 ? yb : ya, b[1]], r*0.7, 4); } }
}
// aircraft warning lamps on the corners of a polygon at y
function lavP(o, P, y){ for (const p of P) boxP(o, 0.5, 0.6, 0.5, p[0], y, p[1]); }
const LAV50 = {c:'#c22', glow:'#ff2a1a', gk:2};
// street trees round a polygon (outside it), skipping points inside any of the `keep out` polygons
function treesRound(B, P, off, step, s, R, out, T, L){ for (const [x, z] of alongP(offP(P, -off), step)){ if (out && out.some(Q => inPolyS(Q, x, z))) continue; treeP(B.p(T || '#5b4a3a'), B.p(L || {c:'#4f7a3e', m:0, lk:0.1}), x, 0.3, z, s, R); } }
// rectangle (half sizes a, b, turned ang) with re-entrant square notches n at the four corners (12 points)
const notchR = (cx, cz, a, b, ang, n) => { const C = Math.cos(ang), S = Math.sin(ang);
  return [[-a+n,-b],[a-n,-b],[a-n,-b+n],[a,-b+n],[a,b-n],[a-n,b-n],[a-n,b],[-a+n,b],[-a+n,b-n],[-a,b-n],[-a,-b+n],[-a+n,-b+n]].map(([u, v]) => [cx + u*C - v*S, cz + u*S + v*C]); };
// Catmull-Rom subdivision of an open chain of [x, z] points (keeps the end points), n pieces per segment
function crChain(P, n){ const out = []; for (let i = 0; i < P.length - 1; i++){ const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
  for (let k = 0; k < n; k++){ const t = k/n, t2 = t*t, t3 = t2*t; out.push([0, 1].map(j => 0.5*(2*p1[j] + (-p0[j] + p2[j])*t + (2*p0[j] - 5*p1[j] + 4*p2[j] - p3[j])*t2 + (-p0[j] + 3*p1[j] - 3*p2[j] + p3[j])*t3))); } }
  out.push(P[P.length - 1].slice()); return out; }
// tagged plan: [[x, z, tag], ...] -> {P, tags} where tags[i] is the tag of the edge from vertex i to i + 1
const tagP = T => ({P:T.map(t => [t[0], t[1]]), tags:T.map(t => t[2])});
// generic tower shaft on plan P between y0 and y1. s.sty: 'cw' glass + mullions + floor bands; 'rib' glass + spandrel ribbons
// (+ mullions); 'fin' glass + vertical fins + thin bands; 'punch' solid wall (s.fr) with a window grid (s.gl).
// s: {gl, fr, mul, band, fh, bay, sh (ribbon height), fd, fw, ww, wh, roof, cap:false, par (parapet height), minL}
function tw50(B, P, y0, y1, s){
  const fh = s.fh || 4, bay = s.bay || 3;
  if (s.sty === 'punch'){ wallP(B.p(s.fr), P, y0, y1); winP(B, P, y0 + (s.w0 || 0), y1, fh, bay, s.ww || 1.4, s.wh || fh*0.55, s.gl, {minL:s.minL || 2}); }
  else {
    wallP(B.p(s.gl), P, y0, y1);
    if (s.sty === 'rib'){ ribP(B.p(s.fr), P, y0 + fh - (s.sh || 1.2), y1, fh, s.sh || 1.2, 0.06); if (s.mul !== null) facadeP(B, P, y0, y1, {mul:s.mul || s.fr, bay, fd:s.fd || 0.2, fw:s.fw || 0.06, fh}); }
    else if (s.sty === 'fin'){ finsP(B.p(s.mul || s.fr), P, y0, y1, bay, s.fd || 0.6, s.fw || 0.25); ribP(B.p(s.band || s.fr), P, y0 + fh, y1, fh, s.bh || 0.3, 0.04); }
    else facadeP(B, P, y0, y1, {mul:s.mul || s.fr, band:s.band || s.fr, bay, fd:s.fd || 0.25, fw:s.fw || 0.07, fh, bh:s.bh || 0.35});
  }
  if (s.cap !== false) capP(B.p(s.roof || '#8e9192'), P, y1);
  if (s.par){ wallP(B.p(s.fr || s.mul), P, y1, y1 + s.par); }
}
// register a key: LANDMARKS entry + its SG_PLACES line (model origin = local (C0) of the ref anchor A0, rot 0)
function K50(key, zh, en, A0, C0, def){ LANDMARKS[key] = Object.assign({zh, en, cat:'new'}, def); const PL = LL40(A0[0], A0[1], C0[0], C0[1]); SG_PLACES.push({type:key, lat:PL.lat, lon:PL.lon, rot:0}); }
// common colour specs
const ROOF50 = '#8e9192', MECH50 = '#72777a', FOUND50 = '#bdb7ab', PAVE50 = '#c4beb2', LOB50 = {c:'#b4c2c6', m:0, glow:'#ffe6c0', gk:0.8};
// glazed recessed lobby band + foundation for a tower plan
function baseP(B, P, yl){ foundP(B.p(FOUND50), P); wallP(B.p(LOB50), offP(P, 1.2), 0.3, yl || 5); capP(B.p(ROOF50), offP(P, 1.2), 0.3); }
// ---- lm50/sg50b helpers ----
// shift a ref entry {A, r, p:[{r, b, t}]} so local (C) becomes the model origin
const PREP = (d, C) => ({r:shP(d.r, C[0], C[1]), p:(d.p || []).map(q => ({r:shP(q.r, C[0], C[1]), b:q.b, t:q.t}))});
// hip roof (straight planes) over the frame rectangle u0..u1 x v0..v1 at y, rise h, eaves overhang ov; gable roof when gab
function hipF(o, F, u0, u1, v0, v1, y, h, ov, gab){
  ov = ov || 0; u0 -= ov; u1 += ov; v0 -= ov; v1 += ov;
  const L = u1 - u0, W = v1 - v0, k = gab ? 0 : Math.min(L, W)/2, vm = (v0 + v1)/2, um = (u0 + u1)/2;
  const A = F(u0, y, v0), B = F(u1, y, v0), C = F(u1, y, v1), Dd = F(u0, y, v1);
  let r1, r2;
  if (L >= W){ r1 = F(u0 + k, y + h, vm); r2 = F(u1 - k, y + h, vm); quadP(o, A, B, r2, r1); quadP(o, C, Dd, r1, r2); triP(o, Dd, A, r1); triP(o, B, C, r2); }
  else { r1 = F(um, y + h, v0 + k); r2 = F(um, y + h, v1 - k); quadP(o, B, C, r2, r1); quadP(o, Dd, A, r1, r2); triP(o, A, B, r1); triP(o, C, Dd, r2); }
}
// cap between an outer polygon and holes (plan [x, z]) at y
function capHoleP(o, P, H, y){ const T = THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), H.map(h => h.map(p => new THREE.Vector2(p[0], p[1])))); const A = P.concat(...H);
  for (const [a, b, c] of T) o.push(A[a][0], y, A[a][1], A[b][0], y, A[b][1], A[c][0], y, A[c][1]); }
// frame box of a facade frame F(u, v, w) (edgesF / fA style): u0..u1 along, v0..v1 up, w0..w1 out
const fbox = (o, F, u0, u1, v0, v1, w0, w1) => slabP(o, rectO(u0, u1, v0, v1), F, w0, w1);
// a residential slab: walls, corridor / balcony ledges every fh, window ribbons, roof; s = {wall, gl, ledge, roof, fh, ww}
function slab50(B, P, y0, y1, s){
  const fh = s.fh || 3;
  wallP(B.p(s.wall), P, y0, y1); capP(B.p(s.roof || ROOF50), P, y1);
  ribP(B.p(s.gl), P, y0 + fh*0.35, y1 - 0.4, fh, fh*0.45, 0.04);
  if (s.ledge) ledgeP(B.p(s.ledge), P, y0 + fh, y1, fh, s.ld || 0.8, 0.25);
  if (s.par !== false) wallP(B.p(s.wall), offP(P, -0.2), y1, y1 + (s.par || 1.1));
}
// simple low block with punched windows and a parapet; s = {wall, gl, fh, roof, par, bay}
function low50(B, P, y0, y1, s){
  wallP(B.p(s.wall), P, y0, y1); capP(B.p(s.roof || ROOF50), P, y1);
  if (s.gl) winP(B, P, y0 + (s.w0 || 1), y1 - 0.6, s.fh || 4, s.bay || 3.2, s.ww || 1.8, s.wh || (s.fh || 4)*0.5, s.gl, {minL:3});
  if (s.par) wallP(B.p(s.wall), P, y1, y1 + s.par);
}
// a shop / lobby glazing band round plan P from y0 to y1, set in by d
function lobby50(B, P, y0, y1, d){ const Q = offP(P, d == null ? 0.6 : d); wallP(B.p(LOB50), Q, y0, y1); }
// lit window spec shorthand
const GLs = (c, fh, cw) => ({c, m:1, fh:fh || 4, cw:cw || 2.4});
// stone / concrete spec shorthand
const STs = (c, lk) => ({c, m:0, lk:lk == null ? 0.35 : lk});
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
// ---- footprints from R/lm50/ref_sg50d.json and SC/lm50/sg50d/ref_sg50d_{1,2}.json (local m round the ref anchor A, +x east, +z south) ----
// B[i] = {o: OSM id, h: app top, b: app base, r: ring, p: parts [{r, b, t, o}]}
const D = {};
D.simlim = {"A":[1.303033,103.853026],"B":[{"o":"w30527021","h":21.0,"b":0.0,"r":[[-38.0,-15.0],[20.8,35.5],[54.8,-4.7],[-5.5,-54.0]],"p":[]},{"o":"-","h":21.0,"b":0.0,"r":[[17.3,40.0],[-41.7,-10.7],[-54.5,4.8],[5.3,54.0]],"p":[]},{"o":"-","h":21.0,"b":4.2,"r":[[-41.7,-10.7],[17.3,40.0],[20.8,35.5],[-38.0,-15.0]],"p":[]}]};
D.simlimt = {"A":[1.303778,103.854672],"B":[{"o":"w47037254","h":56.7,"b":0.0,"r":[[-41.4,22.2],[-0.6,-38.4],[6.0,-40.8],[16.4,-42.6],[35.8,1.4],[36.5,5.9],[36.0,8.6],[33.5,12.9],[30.0,15.4],[-23.9,34.8],[-37.6,32.2]],"p":[{"r":[[-18.7,24.1],[11.3,14.1],[13.1,11.6],[7.8,-4.9],[4.1,-6.6],[-25.7,2.9],[-26.9,6.4],[-21.4,23.1]],"b":16.5,"t":56.7,"o":"w320473916"},{"r":[[-18.4,24.1],[11.3,14.1],[13.1,11.6],[7.6,-4.9],[4.1,-6.6],[-25.7,2.9],[-26.9,6.4],[-21.4,23.1]],"b":0.0,"t":16.5,"o":"w320473916"}]}]};
D.citysq = {"A":[1.311411,103.856576],"B":[{"o":"-","h":30.3,"b":0.0,"r":[[72.2,-7.1],[13.7,63.4],[7.7,69.9],[-1.3,70.6],[-70.5,-2.9],[-26.8,-52.9],[-0.5,-65.1],[19.7,-50.4],[49.7,-25.6],[54.2,-22.1]],"p":[{"r":[[49.7,-25.6],[49.5,-25.4],[27.0,-42.6],[26.2,-43.1],[25.2,-43.1],[24.2,-42.9],[23.5,-42.4],[-32.5,21.4],[-33.0,22.4],[-33.0,23.1],[-33.0,24.1],[-32.3,24.9],[7.5,64.1],[8.2,64.9],[9.2,64.9],[10.2,64.9],[11.0,64.1],[11.7,63.4],[11.7,62.4],[11.7,61.4],[11.0,60.6],[-27.0,22.9],[25.7,-37.1],[49.0,-19.1],[50.0,-19.1],[51.0,-19.1],[52.0,-19.9],[54.2,-22.1]],"b":4.2,"t":13.8,"o":"-"},{"r":[[54.2,-22.1],[52.0,-19.9],[51.0,-19.1],[50.0,-19.1],[49.0,-19.1],[25.7,-37.1],[-27.0,22.9],[11.0,60.6],[11.7,61.4],[11.7,62.4],[11.7,63.4],[11.0,64.1],[10.2,64.9],[9.2,64.9],[8.2,64.9],[7.5,64.1],[-32.3,24.9],[-33.0,24.1],[-33.0,23.1],[-33.0,22.4],[-32.5,21.4],[23.5,-42.4],[24.2,-42.9],[25.2,-43.1],[26.2,-43.1],[27.0,-42.6],[49.5,-25.4],[49.7,-25.6],[19.7,-50.4],[-0.5,-65.1],[-26.8,-52.9],[-70.5,-2.9],[-1.3,70.6],[7.7,69.9],[13.7,63.4],[72.2,-7.1]],"b":0.0,"t":13.8,"o":"w102429452"},{"r":[[54.2,-22.1],[52.0,-19.9],[51.0,-19.1],[50.0,-19.1],[49.0,-19.1],[25.7,-37.1],[-10.0,3.9],[33.0,39.9],[72.2,-7.1]],"b":0.0,"t":30.3,"o":"w361112097"},{"r":[[-10.0,3.9],[25.7,-37.1],[49.0,-19.1],[50.0,-19.1],[51.0,-19.1],[52.0,-19.9],[54.2,-22.1],[49.7,-25.6],[49.5,-25.4],[27.0,-42.6],[26.2,-43.1],[25.2,-43.1],[24.2,-42.9],[23.5,-42.4],[-14.0,0.4]],"b":4.2,"t":30.3,"o":"-"},{"r":[[-14.0,0.4],[23.5,-42.4],[24.2,-42.9],[25.2,-43.1],[26.2,-43.1],[27.0,-42.6],[49.5,-25.4],[49.7,-25.6],[19.7,-50.4],[-19.0,-3.6]],"b":0.0,"t":30.3,"o":"-"}]}]};
D.jbs = {"A":[1.30995,103.86035],"B":[{"o":"w407288204","h":14.9,"b":0.0,"r":[[-78.6,-32.9],[-96.3,-15.6],[-88.6,-7.9],[-72.6,18.1],[-54.1,40.1],[-39.8,55.6],[-20.1,71.6],[16.9,98.4],[31.9,82.9],[-11.6,28.9],[-62.3,-16.9]],"p":[]},{"o":"w407288206","h":17.9,"b":0.0,"r":[[-2.1,-74.4],[80.9,13.4],[89.2,5.6],[6.9,-82.6]],"p":[]},{"o":"w420392225","h":17.5,"b":0.0,"r":[[-43.8,-48.9],[-37.3,-41.6],[-0.3,-77.4],[-5.6,-83.9]],"p":[]}]};
D.sikh = {"A":[1.318848,103.860425],"B":[{"o":"w700265587","h":23.7,"b":0.0,"r":[[-6.5,-20.9],[-13.9,-26.9],[-29.4,-7.9],[-22.0,-2.0],[13.8,27.0],[29.3,8.0]],"p":[{"r":[[9.3,1.0],[3.8,6.5],[4.6,13.5],[9.3,17.7],[14.6,17.7],[20.1,12.2],[19.3,5.2],[15.3,1.7]],"b":6.6,"t":10.5,"o":"w700265592"},{"r":[[-21.9,-2.0],[14.1,27.2],[29.6,8.2],[-6.2,-20.8]],"b":0.0,"t":7.2,"o":"w439336839"},{"r":[[-13.9,-26.8],[-29.7,-7.8],[-21.9,-2.0],[-6.2,-20.8]],"b":0.0,"t":23.7,"o":"w700265593"}]}]};
D.kgk = {"A":[1.307213,103.854033],"B":[{"o":"w178437065","h":10.8,"b":0.0,"r":[[-16.8,25.2],[-11.8,18.0],[-1.8,24.0],[21.5,-14.5],[18.5,-21.3],[3.7,-25.3],[-24.5,20.5]],"p":[]}]};
D.fcm = {"A":[1.308974,103.851657],"B":[{"o":"w241208738","h":12.1,"b":0.0,"r":[[19.6,5.7],[-9.6,-18.6],[-19.6,-5.6],[9.6,18.2]],"p":[]}]};
D.ang = {"A":[1.31063,103.854058],"B":[{"o":"w396336447","h":15.7,"b":0.0,"r":[[-5.1,-22.2],[-19.6,-8.0],[1.9,16.8],[0.2,19.3],[4.4,22.8],[19.4,8.5]],"p":[]}]};
D.vada = {"A":[1.315398,103.857961],"B":[{"o":"w481614953","h":13.7,"b":0.0,"r":[[1.1,12.3],[12.3,-0.2],[-1.2,-12.7],[-12.7,0.3]],"p":[]}]};
D.arc = {"A":[1.305707,103.851577],"B":[{"o":"w176326884","h":7.0,"b":0.0,"r":[[-24.0,15.2],[-23.5,20.4],[-5.5,32.4],[-1.2,25.2],[-22.7,11.7]],"p":[]},{"o":"w176326890","h":7.0,"b":0.0,"r":[[-22.7,11.7],[-1.2,25.2],[3.0,19.9],[-19.2,6.2]],"p":[]},{"o":"w176326896","h":7.0,"b":0.0,"r":[[-19.2,6.2],[3.0,19.9],[5.8,15.2],[-16.2,0.9]],"p":[]},{"o":"w176326900","h":7.0,"b":0.0,"r":[[-16.2,0.9],[5.8,15.2],[9.5,9.2],[-12.7,-4.6]],"p":[]},{"o":"w176326909","h":7.0,"b":0.0,"r":[[-12.7,-4.6],[9.5,9.2],[12.5,4.4],[-9.0,-9.3]],"p":[]},{"o":"w176326914","h":7.0,"b":0.0,"r":[[-9.0,-9.3],[12.5,4.4],[16.0,-0.8],[-5.5,-15.1]],"p":[]},{"o":"w176326918","h":7.0,"b":0.0,"r":[[-5.5,-15.1],[16.0,-0.8],[19.5,-6.8],[0.5,-18.6],[-3.7,-17.6]],"p":[]}]};
D.ica = {"A":[1.306563,103.862712],"B":[{"o":"w172029078","h":30.3,"b":0.0,"r":[[7.0,-48.6],[-63.1,13.3],[-51.7,27.7],[-40.4,23.2],[-32.4,31.7],[-20.6,27.7],[-17.8,29.1],[-3.1,27.9],[1.7,32.3],[46.1,20.2],[59.9,7.1],[41.2,-12.4],[28.7,-25.8],[25.2,-29.5]],"p":[{"r":[[11.6,11.8],[41.3,-12.4],[7.3,-48.7],[-13.7,-30.7],[-5.9,-21.2],[-35.2,3.6],[-20.7,20.3]],"b":16.5,"t":30.3,"o":"w439271884"},{"r":[[59.8,7.1],[7.3,-48.7],[-63.2,13.1],[-51.9,27.8],[-40.4,23.1],[-32.7,31.6],[-20.7,27.8],[-17.7,29.1],[-2.9,27.8],[1.8,32.1],[46.1,20.3]],"b":0.0,"t":13.8,"o":"w775440656"},{"r":[[-32.7,31.6],[-20.7,27.8],[-17.7,29.1],[19.3,18.3],[35.8,3.6],[30.1,-3.4],[41.3,-12.4],[7.3,-48.7],[-13.7,-30.7],[-5.9,-21.2],[-47.7,14.3]],"b":13.2,"t":17.1,"o":"w439271879"}]}]};
D.kt = {"A":[1.301912,103.875723],"B":[{"o":"w172472786","h":27.0,"b":0.0,"r":[[-13.1,55.1],[-50.6,-26.0],[13.0,-55.1],[50.6,26.1]],"p":[{"r":[[-27.2,18.8],[-19.4,36.6],[18.8,19.6],[11.1,2.3]],"b":0.0,"t":13.2,"o":"w530728085"},{"r":[[-27.7,18.3],[-19.2,36.8],[19.1,19.6],[11.3,1.8]],"b":13.2,"t":27.0,"o":"w530728085"},{"r":[[-4.9,-34.9],[-43.7,-18.4],[-27.7,18.3],[10.8,1.8],[11.1,1.3]],"b":0.0,"t":13.2,"o":"w530728086"},{"r":[[-4.9,-34.9],[-43.7,-18.4],[-27.7,18.3],[11.3,1.8]],"b":13.2,"t":20.4,"o":"w530728086"}]}]};
D.ttsh = {"A":[1.32123,103.845957],"B":[{"o":"r2303411","h":50.1,"b":0.0,"r":[[-14.5,110.4],[-61.8,67.6],[-134.0,1.9],[-109.0,-26.1],[27.2,-111.6],[89.2,-50.4],[128.7,13.1],[94.0,38.6]],"p":[{"r":[[-78.5,52.1],[-61.8,67.6],[-50.5,55.1],[-67.3,40.4]],"b":0.0,"t":10.5,"o":"w770408894"},{"r":[[-32.5,45.1],[-40.8,37.4],[-38.0,34.4],[-47.5,26.1],[-49.8,28.4],[-58.8,20.1],[-67.3,29.6],[-97.0,2.4],[-95.3,0.6],[-92.3,3.6],[-85.0,-4.1],[-89.8,-8.9],[-91.5,-6.6],[-93.5,-7.6],[-101.3,0.6],[-110.8,-8.9],[-126.8,8.4],[-78.5,52.1],[-67.3,40.4],[-50.5,55.1],[-61.8,67.6],[-14.5,110.4],[2.7,90.6],[-14.0,75.9],[-7.5,68.1],[-12.3,63.4],[-20.0,71.6],[-40.3,53.4]],"b":0.0,"t":30.3,"o":"w770408932"},{"r":[[-126.8,8.4],[-110.8,-8.9],[-118.5,-15.4],[-134.0,1.9]],"b":6.6,"t":10.5,"o":"w770408936"},{"r":[[-23.5,68.1],[-20.5,64.6],[-18.8,65.1],[-17.0,64.6],[-16.5,61.6],[-17.0,59.9],[-20.0,59.4],[-21.3,59.9],[-22.3,61.1],[-21.8,63.4],[-24.8,66.9]],"b":0.0,"t":30.3,"o":"-"},{"r":[[81.5,28.4],[94.0,38.6],[128.7,13.1],[110.2,-4.1]],"b":0.0,"t":17.1,"o":"w770408890"},{"r":[[-39.8,-37.9],[-79.0,1.9],[-49.8,28.4],[-47.5,26.1],[-38.0,34.4],[-40.8,37.4],[-14.0,61.6],[23.5,22.6],[23.0,8.9],[5.0,25.4],[-38.0,27.4],[-43.3,21.9],[-45.0,-22.6],[-32.0,-37.4]],"b":0.0,"t":23.7,"o":"w770408924"},{"r":[[-125.0,-8.1],[-124.0,-7.6],[-123.5,-6.6],[-123.5,-5.4],[-123.8,-4.4],[-124.3,-3.4],[-132.0,3.1],[-127.0,7.6],[-111.8,-8.6],[-118.8,-14.9]],"b":0.0,"t":6.6,"o":"w770408936"},{"r":[[-95.8,-7.1],[-95.3,-10.1],[-96.5,-11.9],[-98.3,-12.4],[-101.8,-11.4],[-102.3,-9.6],[-101.3,-5.9],[-99.3,-5.4],[-97.0,-5.9],[-95.8,-4.9],[-95.3,-5.9]],"b":0.0,"t":30.3,"o":"-"},{"r":[[-110.8,-8.9],[-101.3,0.6],[-95.8,-4.9],[-97.0,-5.9],[-99.3,-5.4],[-101.3,-5.9],[-102.3,-9.6],[-101.8,-11.4],[-98.3,-12.4],[-96.5,-11.9],[-95.3,-10.1],[-95.8,-7.1],[-95.3,-5.9],[-93.5,-7.6],[-91.5,-6.6],[-89.8,-8.9],[-101.3,-19.1]],"b":0.0,"t":10.5,"o":"-"},{"r":[[-109.0,-26.1],[-118.5,-15.4],[-110.8,-8.9],[-101.3,-19.1]],"b":0.0,"t":7.2,"o":"w770408934"},{"r":[[51.7,-8.4],[71.2,8.9],[69.0,11.1],[84.5,24.9],[110.2,-4.1],[85.7,-25.6],[82.0,-21.4],[71.2,-30.9]],"b":0.0,"t":30.3,"o":"w770408891"},{"r":[[-15.8,-64.1],[-14.0,-38.4],[17.7,-40.4],[22.5,-34.4],[23.5,22.6],[89.2,-50.4],[33.7,-48.1],[28.5,-52.9],[27.2,-111.6]],"b":0.0,"t":50.1,"o":"w770408929"},{"r":[[-19.8,-38.1],[-21.3,-58.4],[-39.8,-37.9],[-32.0,-37.4]],"b":0.0,"t":50.1,"o":"-"},{"r":[[-21.3,-58.4],[-19.8,-38.1],[-14.0,-38.4],[-15.8,-64.1]],"b":4.2,"t":50.1,"o":"-"}]}]};
D.nsq = {"A":[1.319856,103.843886],"B":[{"o":"w172529118","h":17.1,"b":0.0,"r":[[43.5,20.6],[33.6,26.9],[36.4,29.8],[29.6,35.5],[26.3,31.7],[23.1,34.0],[31.5,43.5],[48.2,44.9],[47.9,48.2],[51.9,48.6],[49.6,77.2],[45.0,76.8],[44.7,81.5],[50.0,84.3],[52.2,88.7],[52.2,93.7],[50.5,96.6],[47.4,98.4],[43.9,98.9],[40.7,97.4],[37.4,95.6],[34.4,97.0],[28.8,96.8],[23.5,94.5],[18.6,90.6],[17.4,85.5],[17.8,80.7],[16.1,79.2],[16.3,75.8],[12.5,75.5],[13.9,57.9],[11.3,57.0],[8.1,55.7],[5.1,52.7],[3.0,49.3],[2.7,45.3],[3.2,41.6],[-0.5,35.3],[-2.1,36.8],[-14.4,22.5],[-17.4,18.9],[-28.8,5.7],[-35.5,11.3],[-42.1,17.2],[-50.2,9.2],[-48.4,7.6],[-55.4,0.6],[-58.2,0.6],[-60.7,0.0],[-63.1,-1.2],[-65.0,-2.9],[-66.6,-5.0],[-67.5,-7.5],[-68.1,-10.0],[-76.5,-18.4],[-80.0,-21.8],[-19.5,-85.0],[-10.1,-75.8],[-3.7,-69.9],[2.4,-64.2],[13.1,-52.9],[23.8,-39.1],[18.9,-34.5],[29.6,-21.9],[33.7,-17.4],[45.6,-3.5],[51.0,-7.8],[63.8,7.1],[56.9,11.6],[61.4,12.9],[65.1,15.8],[67.4,19.8],[68.1,24.4],[67.1,28.9],[64.4,32.7],[60.6,35.3],[56.0,36.3],[51.4,35.6],[47.4,33.3],[44.5,29.7],[43.1,25.2]],"p":[{"r":[[31.5,43.7],[23.0,34.2],[26.0,31.9],[29.7,35.4],[36.2,29.4],[33.7,27.2],[43.2,20.7],[43.2,25.4],[44.5,29.4],[47.5,32.9],[51.7,35.4],[56.0,36.7],[60.7,35.4],[64.2,32.4],[67.2,28.9],[67.7,24.2],[67.2,19.9],[64.7,15.9],[61.2,12.9],[57.0,11.7],[63.7,6.9],[51.2,-7.8],[45.7,-3.8],[19.0,-34.6],[23.7,-39.3],[13.0,-52.8],[-50.3,9.4],[-42.0,16.9],[-28.8,5.7],[-2.0,36.7],[-0.3,35.4],[3.2,41.4],[2.7,49.2],[5.2,52.7],[8.2,55.7],[14.0,57.9],[12.2,75.7],[16.5,75.7],[16.0,79.2],[17.7,80.4],[17.0,85.2],[19.0,90.7],[23.7,94.7],[29.0,97.2],[34.5,97.2],[37.5,95.4],[44.0,98.9],[47.5,98.2],[50.5,96.4],[52.2,93.4],[52.2,88.7],[50.0,83.9],[44.5,81.7],[45.2,76.9],[49.2,76.9],[51.7,48.4],[48.2,48.4],[48.2,44.9]],"b":0.0,"t":10.5,"o":"-"},{"r":[[-66.5,-4.8],[-63.0,-1.3],[-58.0,0.4],[-55.3,0.4],[-52.3,-0.1],[-47.5,-4.8],[-45.5,-11.3],[-46.8,-14.3],[-51.0,-19.8],[-57.5,-21.6],[-63.5,-19.1],[-66.0,-16.8],[-68.3,-10.3]],"b":0.0,"t":17.1,"o":"w775055868"},{"r":[[-48.5,7.4],[13.0,-52.8],[2.2,-64.3],[-37.3,-22.1],[-49.8,-34.1],[-9.8,-76.1],[-19.3,-85.1],[-80.3,-22.1],[-68.3,-10.3],[-66.0,-16.8],[-60.5,-20.8],[-54.0,-20.8],[-48.5,-17.3],[-46.8,-14.3],[-46.3,-7.8],[-49.3,-1.8],[-55.3,0.4]],"b":0.0,"t":10.5,"o":"w775055866"},{"r":[[-9.8,-76.1],[-49.8,-34.1],[-37.3,-22.1],[2.2,-64.3]],"b":0.0,"t":10.5,"o":"w775055867"}]},{"o":"w775055864","h":83.7,"b":9.9,"r":[[19.0,-34.6],[-28.8,5.7],[-17.5,18.9],[-13.3,15.9],[-10.3,19.4],[-14.5,22.4],[-2.0,36.7],[45.7,-3.8],[33.7,-17.3],[30.2,-15.1],[26.7,-19.1],[29.7,-22.1]],"p":[]},{"o":"w172529140","h":60.6,"b":9.9,"r":[[16.0,79.2],[44.5,81.7],[45.2,76.9],[49.2,76.9],[51.7,48.4],[48.2,48.4],[48.2,44.9],[15.2,41.9],[12.2,75.7],[16.5,75.7]],"p":[]}]};
D.usq = {"A":[1.317167,103.843629],"B":[{"o":"w172529122","h":99.6,"b":0.0,"r":[[-7.1,58.5],[-15.5,61.2],[-18.5,62.1],[-21.0,54.3],[-54.8,-52.7],[-43.7,-56.2],[14.7,-74.4],[48.6,32.6],[38.6,35.7],[41.0,43.4],[44.2,42.4],[46.5,49.4],[48.6,55.8],[49.7,59.6],[-1.7,75.6],[-3.8,69.0]],"p":[{"r":[[47.3,51.6],[4.1,65.1],[-1.9,72.6],[-1.9,74.4],[-1.4,75.6],[42.1,62.1],[49.6,58.9]],"b":0.0,"t":13.8,"o":"-"},{"r":[[45.8,46.6],[1.8,60.4],[0.6,61.4],[-4.2,67.1],[-1.9,74.4],[-1.9,72.6],[4.1,65.1],[47.3,51.6]],"b":4.2,"t":13.8,"o":"-"},{"r":[[49.6,58.9],[42.1,62.1],[49.8,59.6]],"b":4.2,"t":13.8,"o":"-"},{"r":[[47.6,29.6],[47.6,30.6],[47.3,31.6],[46.8,32.4],[45.8,32.9],[-15.4,51.4],[-12.9,60.1],[-6.9,58.4],[-4.2,67.1],[0.6,61.4],[1.8,60.4],[45.8,46.6],[44.6,42.4],[40.8,43.6],[38.6,35.9],[48.6,32.9]],"b":0.0,"t":13.8,"o":"-"},{"r":[[33.3,-15.4],[32.6,-15.9],[31.6,-16.1],[30.6,-16.1],[-32.7,5.4],[-35.9,6.1],[-34.4,11.1],[-33.7,10.9],[-32.7,14.4],[-33.2,14.6],[-31.7,19.6],[-31.2,19.4],[-21.7,49.4],[-21.7,50.4],[-18.2,61.9],[-12.9,60.1],[-15.4,51.4],[45.8,32.9],[46.8,32.4],[47.3,31.6],[47.6,30.6],[47.6,29.6]],"b":4.2,"t":13.8,"o":"-"},{"r":[[41.8,28.6],[29.6,-10.4],[-28.7,9.6],[-17.2,46.4]],"b":0.0,"t":13.8,"o":"-"},{"r":[[-22.9,2.1],[-29.4,3.9],[-28.9,4.9],[-22.4,2.6]],"b":13.2,"t":99.6,"o":"w775055860"},{"r":[[23.1,-20.6],[-30.2,-2.6],[-34.9,6.6],[-22.9,2.1],[-22.4,2.6],[-12.2,-0.9],[-9.2,-7.4],[-1.4,-3.9],[2.1,-11.1],[8.6,-8.1],[19.3,-11.6],[18.8,-12.1],[25.3,-14.6],[26.1,-14.1],[31.8,-15.9]],"b":13.2,"t":99.6,"o":"w775055859"},{"r":[[25.3,-14.6],[18.8,-12.1],[19.3,-11.6],[26.1,-14.1]],"b":13.2,"t":99.6,"o":"w775055861"},{"r":[[-13.4,-39.6],[-30.2,-2.6],[23.1,-20.6]],"b":13.2,"t":99.6,"o":"w775055862"},{"r":[[-35.9,6.1],[-32.7,5.4],[30.6,-16.1],[31.6,-16.1],[32.6,-15.9],[33.3,-15.4],[14.6,-74.4],[-54.7,-52.6]],"b":0.0,"t":13.8,"o":"-"}]},{"o":"-","h":25.0,"b":0.0,"r":[[-34.9,6.6],[-12.2,-0.9],[-9.2,-7.4],[-1.4,-3.9],[2.1,-11.1],[8.6,-8.1],[31.8,-15.9],[-13.4,-39.6]],"p":[]}]};
D.men = {"A":[1.322117,103.844252],"B":[{"o":"w172530219","h":46.8,"b":0.0,"r":[[66.7,-20.4],[66.5,-38.0],[67.5,-38.0],[67.2,-41.8],[66.3,-45.2],[52.0,-45.3],[47.7,-45.3],[38.5,-45.3],[34.4,-45.3],[25.2,-45.4],[20.7,-45.4],[11.4,-45.4],[7.1,-45.4],[-1.8,-45.5],[-35.3,-45.6],[-35.8,-36.0],[-37.3,-35.8],[-37.3,-34.4],[-48.7,-34.2],[-51.0,-33.5],[-52.7,-32.1],[-60.2,14.4],[-60.4,24.5],[-49.6,24.3],[-58.7,28.1],[-46.0,59.8],[-37.0,55.4],[-40.1,61.1],[-34.5,63.5],[25.3,36.3],[74.0,-9.3],[78.2,-9.1],[76.7,-19.2]],"p":[{"r":[[-40.3,61.2],[-34.5,63.7],[25.2,36.5],[17.5,13.2],[-21.8,30.5],[-22.5,19.7],[-39.8,20.5],[-39.3,32.7],[-44.0,35.2],[-39.3,46.5],[-36.8,55.5]],"b":0.0,"t":43.5,"o":"w775055898"},{"r":[[61.7,2.2],[45.0,14.5],[43.7,15.0],[34.2,16.0],[33.2,15.7],[26.2,10.7],[22.7,1.5],[22.7,-0.0],[25.0,-8.5],[25.5,-9.3],[27.0,-10.5],[-8.3,-10.5],[-7.5,-20.5],[-13.5,-20.5],[-13.5,19.7],[-22.5,19.7],[-21.8,30.5],[17.5,13.2],[25.2,36.5]],"b":0.0,"t":7.2,"o":"w775055881"},{"r":[[46.2,-10.5],[50.5,-7.5],[52.7,-3.0],[50.5,4.2],[42.5,10.0],[35.5,10.7],[30.5,7.5],[28.0,0.7],[29.7,-6.0],[37.0,-10.3],[45.7,-10.5],[37.2,-11.0],[37.2,-15.3],[35.7,-15.3],[35.0,-15.0],[29.7,-12.0],[29.5,-10.5],[27.0,-10.5],[26.2,-10.0],[25.5,-9.3],[25.0,-8.5],[22.7,0.7],[26.2,10.7],[33.2,15.7],[34.2,16.0],[43.7,15.0],[45.0,14.5],[61.7,2.2],[72.7,-8.0],[71.5,-8.3],[70.2,-8.3],[67.0,-7.5],[66.0,-7.0],[57.5,-1.0],[58.0,-3.5],[57.7,-4.5],[55.0,-10.3]],"b":4.2,"t":7.2,"o":"-"},{"r":[[37.0,-10.3],[29.7,-6.0],[28.0,0.7],[30.5,7.5],[35.5,10.7],[42.5,10.0],[50.5,4.2],[52.7,-3.0],[50.5,-7.5],[46.2,-10.5]],"b":0.0,"t":7.2,"o":"-"},{"r":[[55.0,-10.3],[57.7,-4.5],[58.0,-3.5],[57.5,-1.0],[66.0,-7.0],[67.0,-7.5],[70.2,-8.3],[71.5,-8.3],[72.7,-8.0],[74.2,-9.3]],"b":0.0,"t":7.2,"o":"-"},{"r":[[78.0,-11.8],[75.0,-12.3],[54.2,-11.0],[55.0,-10.3],[78.5,-9.3]],"b":0.0,"t":17.1,"o":"-"},{"r":[[-13.5,-20.5],[66.5,-20.5],[66.5,-37.8],[67.7,-37.8],[66.5,-45.5],[-35.5,-45.5],[-35.5,-36.0],[-37.5,-36.0],[-37.5,20.5],[-13.5,19.7]],"b":0.0,"t":43.5,"o":"w775055884"},{"r":[[29.7,-12.0],[35.0,-15.0],[35.7,-15.3],[30.0,-15.3]],"b":0.0,"t":7.2,"o":"-"},{"r":[[55.0,-10.3],[54.2,-11.0],[75.0,-12.3],[78.0,-11.8],[77.2,-17.0],[75.0,-17.3],[35.7,-15.3],[37.2,-15.3],[37.2,-11.0]],"b":4.2,"t":17.1,"o":"-"},{"r":[[27.0,-10.5],[29.7,-12.0],[30.0,-15.3],[35.7,-15.3],[75.0,-17.3],[77.2,-17.0],[76.7,-19.3],[66.5,-20.5],[-7.5,-20.5],[-8.3,-10.5]],"b":0.0,"t":17.1,"o":"w775055882"},{"r":[[52.2,-37.8],[47.5,-37.8],[47.5,-45.5],[38.5,-45.5],[38.5,-38.3],[34.2,-38.3],[34.2,-45.5],[25.2,-45.5],[25.2,-38.3],[20.5,-38.3],[20.5,-45.5],[11.5,-45.5],[11.5,-38.3],[6.7,-38.3],[6.7,-45.5],[-1.5,-45.5],[-1.5,-38.3],[-6.3,-38.3],[-6.3,-41.8],[-25.5,-41.8],[-25.5,-30.5],[-23.8,-20.0],[66.5,-20.5],[66.5,-37.8],[67.7,-37.8],[66.5,-45.5],[52.2,-45.5]],"b":42.9,"t":46.8,"o":"w775055883"},{"r":[[-58.8,28.0],[-45.8,59.5],[-36.8,55.5],[-39.3,46.5],[-44.0,35.2],[-39.3,32.7],[-39.8,20.5]],"b":0.0,"t":20.4,"o":"w775055885"},{"r":[[-48.8,-34.3],[-53.0,-31.8],[-60.0,14.5],[-60.8,24.5],[-49.3,24.5],[-39.8,20.5],[-37.5,20.5],[-37.5,-34.3]],"b":0.0,"t":20.4,"o":"w775055880"}]}]};
D.rev = {"A":[1.319524,103.842152],"B":[{"o":"w172529119","h":83.1,"b":0.0,"r":[[-22.6,-44.3],[3.5,-65.5],[8.3,-69.5],[16.4,-59.5],[26.2,-47.3],[28.7,-49.6],[31.9,-49.6],[39.5,-40.3],[51.1,-33.7],[61.1,-25.5],[65.1,-20.8],[67.5,-14.6],[67.3,-9.3],[65.1,-6.1],[61.4,-4.2],[51.8,-2.7],[45.3,1.5],[41.1,8.4],[40.1,13.8],[40.2,19.6],[41.3,28.8],[40.0,35.0],[36.2,41.6],[30.4,48.0],[21.1,54.1],[11.5,58.8],[3.5,61.8],[-7.1,72.6],[-10.7,68.3],[-71.2,-4.5]],"p":[{"r":[[-9.0,-10.8],[12.5,14.2],[19.7,14.7],[44.2,-6.5]],"b":13.2,"t":63.3,"o":"w775055840"},{"r":[[41.2,29.0],[40.0,13.5],[41.2,8.2],[45.2,1.7],[52.0,-2.5],[61.5,-4.3],[65.0,-6.0],[67.5,-9.5],[67.5,-14.3],[65.0,-20.8],[60.7,-25.5],[51.2,-34.0],[39.2,-40.5],[32.2,-49.3],[28.5,-49.3],[26.2,-47.5],[8.2,-69.5],[3.5,-65.3],[41.7,-20.8],[55.0,-20.3],[53.7,-5.5],[44.2,-6.5],[26.2,8.7],[31.0,15.2],[27.5,18.2],[31.0,21.7],[27.5,24.7],[30.5,28.5],[26.7,31.2],[30.5,35.5],[-10.8,68.0],[-7.3,72.7],[3.5,61.5],[20.7,54.0],[30.5,48.0],[36.2,41.5],[40.0,35.0]],"b":0.0,"t":7.2,"o":"w775055838"},{"r":[[30.5,35.5],[26.7,31.2],[30.5,28.5],[27.5,24.7],[31.0,21.7],[27.5,18.2],[31.0,15.2],[26.2,8.7],[44.2,-6.5],[-12.5,-10.8],[-11.5,-25.0],[41.7,-20.8],[3.5,-65.3],[-71.0,-4.3],[-10.8,68.0]],"b":0.0,"t":13.8,"o":"w775055839"},{"r":[[-9.0,-10.8],[10.7,12.5],[21.5,13.0],[44.2,-6.5]],"b":62.7,"t":66.6,"o":"w775055841"},{"r":[[-9.0,-10.8],[9.0,10.0],[23.7,11.2],[44.2,-6.5]],"b":66.0,"t":69.9,"o":"w775055842"},{"r":[[7.0,7.7],[26.2,8.7],[44.2,-6.5],[-9.0,-10.8]],"b":69.3,"t":73.2,"o":"w775055843"},{"r":[[-9.0,-10.8],[4.7,5.2],[28.5,7.0],[44.2,-6.5]],"b":72.6,"t":76.5,"o":"w775055844"},{"r":[[-9.0,-10.8],[1.7,1.7],[32.2,4.0],[44.2,-6.5]],"b":75.9,"t":79.8,"o":"w775055845"},{"r":[[54.0,-19.5],[-10.8,-24.0],[-11.8,-11.3],[53.0,-6.3]],"b":0.0,"t":6.6,"o":"w775055851"},{"r":[[-12.5,-10.8],[53.7,-5.5],[55.0,-20.3],[-11.5,-25.0]],"b":6.6,"t":83.1,"o":"w775055851"},{"r":[[31.5,-32.0],[7.0,-34.0],[-3.8,-24.5],[41.7,-20.8]],"b":75.9,"t":79.8,"o":"w775055850"},{"r":[[29.7,-35.0],[10.0,-36.3],[-3.8,-24.5],[41.7,-20.8]],"b":72.6,"t":76.5,"o":"w775055849"},{"r":[[27.5,-37.5],[12.5,-38.5],[-3.8,-24.5],[41.7,-20.8],[29.7,-35.0]],"b":69.3,"t":73.2,"o":"w775055848"},{"r":[[25.0,-39.8],[15.0,-40.5],[-3.8,-24.5],[41.7,-20.8]],"b":66.0,"t":69.9,"o":"w775055847"},{"r":[[23.2,-42.3],[17.2,-42.8],[-3.8,-24.5],[41.7,-20.8]],"b":13.2,"t":66.6,"o":"w775055846"}]}]};
D.hdb = {"A":[1.332034,103.848511],"B":[{"o":"w170403710","h":93.0,"b":0.0,"r":[[-43.5,-52.0],[-43.5,-40.0],[-56.3,-40.9],[-51.6,-19.5],[-43.9,15.1],[-41.1,15.0],[-41.0,17.0],[-40.9,21.5],[-40.9,25.2],[-40.5,40.7],[-40.3,53.7],[0.3,53.0],[0.4,60.7],[4.9,61.1],[15.1,60.5],[14.7,49.7],[14.9,47.6],[23.9,47.5],[48.0,47.1],[47.8,35.5],[47.6,19.8],[47.2,8.4],[47.1,4.3],[46.8,-2.1],[52.8,-5.0],[51.3,-39.6],[27.5,-40.3],[27.5,-45.1],[27.4,-51.7]],"p":[{"r":[[-41.0,15.0],[-41.0,25.3],[-34.2,25.3],[-36.2,31.0],[-35.5,40.5],[-40.2,40.5],[-40.2,53.8],[-15.2,53.0],[-15.7,14.5]],"b":0.0,"t":79.8,"o":"w679446338"},{"r":[[-22.5,15.0],[-28.5,18.0],[-32.5,22.3],[-36.2,31.0],[-35.5,40.5],[-32.5,46.0],[-27.2,50.0],[-18.2,53.0],[-15.2,53.0],[-15.7,14.5]],"b":79.2,"t":86.4,"o":"w320899806"},{"r":[[-35.5,40.5],[-36.2,31.0],[-34.2,25.3],[-41.0,25.3],[-40.2,40.5]],"b":0.0,"t":66.6,"o":"w679446337"},{"r":[[14.8,52.8],[12.5,52.8],[8.8,55.3],[7.5,57.3],[7.5,60.3],[8.0,60.8],[15.3,60.8]],"b":0.0,"t":3.9,"o":"-"},{"r":[[2.0,60.8],[2.0,56.5],[2.3,55.0],[4.3,51.8],[5.3,51.0],[9.8,47.8],[0.3,47.8],[0.3,60.8]],"b":0.0,"t":3.9,"o":"-"},{"r":[[-15.2,53.0],[0.3,53.0],[-0.2,5.0],[-15.7,5.5]],"b":0.0,"t":93.0,"o":"w320899807"},{"r":[[-0.2,9.3],[0.3,47.8],[9.8,47.8],[9.3,9.3]],"b":39.6,"t":63.3,"o":"w320899808"},{"r":[[9.3,47.5],[8.5,9.3],[0.3,9.5],[1.0,47.8]],"b":0.0,"t":39.6,"o":"w679446342"},{"r":[[9.8,47.8],[9.3,9.3],[-0.2,9.3],[0.3,47.8]],"b":0.0,"t":17.1,"o":"w320899808"},{"r":[[24.3,47.8],[33.8,44.8],[38.5,41.3],[42.8,35.3],[43.8,25.8],[42.0,19.8],[37.8,14.5],[32.5,10.3],[23.0,8.5]],"b":79.2,"t":86.4,"o":"w320899576"},{"r":[[23.0,8.5],[24.3,47.8],[48.0,47.3],[48.0,35.3],[42.8,35.3],[43.8,25.8],[42.0,19.8],[47.5,19.8],[47.5,8.5]],"b":0.0,"t":79.8,"o":"w679446340"},{"r":[[42.0,19.8],[43.8,25.8],[42.8,35.3],[48.0,35.3],[47.5,19.8]],"b":0.0,"t":66.6,"o":"w679446339"},{"r":[[9.8,47.8],[24.3,47.8],[23.0,-0.2],[9.3,0.3]],"b":0.0,"t":93.0,"o":"w320899577"},{"r":[[-15.7,14.5],[-15.7,5.5],[-0.2,5.0],[-0.2,9.3],[9.3,9.3],[9.3,0.3],[23.0,-0.2],[23.0,8.5],[47.5,8.5],[46.8,-2.0],[52.8,-5.0],[51.5,-39.5],[27.8,-40.0],[27.0,-52.0],[-43.2,-52.0],[-43.2,-40.0],[-59.5,-40.7],[-50.0,-9.2],[-41.0,-9.2],[-41.0,15.0]],"b":0.0,"t":13.8,"o":"w679446341"}]}]};
D.kws = {"A":[1.317592,103.859088],"B":[{"o":"-","h":40.8,"b":0.0,"r":[[-24.1,-67.9],[-33.6,-55.4],[-32.4,-54.1],[-33.6,-52.4],[-35.4,-53.6],[-41.9,-45.9],[-40.1,-44.6],[-47.9,-35.1],[-37.9,-26.9],[-25.9,-42.4],[-22.4,-39.4],[-23.4,-38.1],[-7.9,-26.4],[-4.9,-29.9],[4.1,-22.9],[1.1,-19.1],[16.6,-7.4],[17.6,-8.6],[22.6,-4.9],[10.6,9.4],[20.6,16.9],[34.4,0.4],[32.6,-0.9],[34.4,-2.6],[35.6,-1.4],[45.1,-13.4],[34.4,-21.6],[32.1,-18.1],[27.4,-21.6],[29.6,-25.1],[19.6,-33.4],[17.1,-29.9],[12.4,-32.9],[13.6,-34.1],[11.1,-36.4],[12.9,-38.1],[7.6,-42.4],[5.9,-39.9],[4.1,-41.6],[2.9,-40.6],[-1.9,-44.6],[0.4,-48.4],[-9.1,-55.9],[-12.1,-52.4],[-16.9,-55.9],[-13.9,-59.6]],"p":[]},{"o":"w439336837","h":11.1,"b":0.0,"r":[[22.6,48.4],[61.9,-0.1],[49.9,-9.1],[22.6,24.6],[21.9,24.1],[8.1,41.4],[7.6,40.6],[-13.4,66.9],[-1.4,76.4],[21.4,47.1]],"p":[]},{"o":"w439336826","h":3.7,"b":0.0,"r":[[-71.9,14.6],[-35.9,42.4],[-26.4,30.6],[-62.9,2.1]],"p":[]},{"o":"w439336822","h":3.7,"b":0.0,"r":[[-62.9,-0.9],[-41.4,-28.6],[-53.4,-37.6],[-74.1,-9.6]],"p":[]},{"o":"-","h":3.7,"b":0.0,"r":[[-15.9,22.4],[-5.4,9.6],[-12.6,3.9],[-22.9,16.9]],"p":[]},{"o":"-","h":3.7,"b":0.0,"r":[[-0.6,34.1],[9.6,21.6],[-1.4,12.9],[-11.6,25.6]],"p":[]},{"o":"-","h":3.7,"b":0.0,"r":[[13.6,24.9],[3.6,37.4],[6.4,39.6],[16.6,27.1]],"p":[]},{"o":"-","h":7.1,"b":0.0,"r":[[-12.6,3.9],[-9.1,6.9],[-0.9,-3.9],[-4.4,-6.6]],"p":[]},{"o":"-","h":8.4,"b":0.0,"r":[[-30.6,27.1],[-27.1,30.1],[-19.4,19.9],[-22.9,16.9]],"p":[]},{"o":"-","h":7.4,"b":0.0,"r":[[-76.6,-5.6],[-83.1,2.6],[-73.6,9.9],[-67.6,1.6]],"p":[]}]};
D.cnx = {"A":[1.312503,103.85394],"B":[{"o":"w435471152","h":66.6,"b":0.0,"r":[[71.7,-11.3],[75.6,-22.3],[74.3,-29.1],[45.8,-86.5],[43.7,-89.7],[40.8,-91.7],[38.1,-92.0],[34.0,-91.1],[30.0,-89.2],[-17.7,-42.3],[-27.8,-30.3],[-48.3,1.4],[-72.5,44.4],[-75.1,52.5],[-74.2,59.7],[-74.3,63.4],[-49.4,90.2],[-46.7,92.9],[-42.3,93.7],[-38.2,92.6],[36.6,21.9]],"p":[{"r":[[11.6,-39.4],[43.3,-70.1],[46.3,-74.9],[46.8,-82.1],[45.6,-85.6],[41.3,-90.9],[34.3,-83.1],[31.8,-85.6],[-9.4,-45.9],[-39.2,-9.6],[-58.2,19.9],[-59.9,27.1],[-59.9,33.6],[-59.4,38.9],[-55.9,43.1],[21.8,-28.6]],"b":19.8,"t":66.6,"o":"w439271878"},{"r":[[43.3,-70.1],[46.1,-74.9],[46.8,-82.1],[45.6,-85.6],[41.6,-90.6],[34.3,-83.1],[31.6,-85.4],[-9.2,-45.9],[-39.2,-9.6],[-58.2,19.9],[-59.9,27.1],[-59.9,33.6],[-59.4,38.9],[-55.9,42.9],[21.6,-28.4],[11.6,-39.4]],"b":0.0,"t":19.8,"o":"w439271878"}]}]};
D.bal = {"A":[1.322721,103.852041],"B":[{"o":"w260478547","h":57.3,"b":0.0,"r":[[3.9,17.2],[6.2,38.5],[28.9,36.2],[26.4,14.7],[37.9,13.7],[37.2,4.2],[31.9,4.7],[31.4,-0.0],[25.4,0.5],[23.4,-13.8],[16.4,-13.0],[15.7,-17.3],[12.2,-16.5],[11.7,-20.8],[7.9,-20.3],[6.2,-33.8],[4.4,-33.8],[-33.1,-7.8],[-30.1,21.2]],"p":[]}]};
D.shaw = {"A":[1.325017,103.851209],"B":[{"o":"w182867955","h":21.0,"b":0.0,"r":[[52.2,70.1],[65.2,56.4],[60.0,51.1],[13.5,16.6],[-1.5,4.1],[-11.8,-6.4],[11.7,-32.6],[-21.8,-61.6],[-55.3,-23.6]],"p":[]}]};
D.sq2 = {"A":[1.320754,103.844122],"B":[{"o":"w172529121","h":40.2,"b":0.0,"r":[[3.4,-40.4],[8.2,-37.1],[8.2,-37.0],[37.4,-11.0],[39.7,-9.0],[41.7,-7.1],[54.6,3.9],[30.6,29.4],[25.6,34.7],[18.4,42.3],[19.2,43.1],[4.8,55.8],[-1.9,48.0],[-1.4,47.5],[-11.1,38.7],[-7.9,35.0],[-21.9,21.2],[-41.3,4.8],[-38.0,1.2],[-44.3,-4.6],[-41.3,-7.8],[-51.1,-28.8],[-47.9,-30.1],[-36.8,-34.6],[-31.1,-36.8],[-19.7,-41.2],[-17.2,-42.2],[-12.3,-43.3],[-8.1,-43.6],[-5.1,-44.5],[-2.2,-42.8]],"p":[{"r":[[-24.0,-39.3],[-24.3,-38.8],[-26.3,-36.5],[-36.0,-33.8],[-36.8,-34.5],[-41.8,-32.5],[-41.3,-31.5],[-38.3,-29.0],[-37.0,-28.5],[-35.8,-28.5],[-24.3,-31.8],[-23.3,-32.5],[-19.8,-36.3],[-17.8,-40.5],[-17.5,-41.8]],"b":4.2,"t":27.0,"o":"-"},{"r":[[-36.8,-34.5],[-36.0,-33.8],[-26.3,-36.5],[-24.3,-38.8],[-24.0,-39.3]],"b":0.0,"t":27.0,"o":"-"},{"r":[[-17.8,-40.5],[-20.3,-35.5],[-23.3,-32.5],[-24.3,-31.8],[-35.8,-28.5],[-37.0,-28.5],[-38.3,-29.0],[-41.3,-31.5],[-41.8,-32.5],[-51.0,-29.0],[-41.5,-7.5],[-44.3,-4.5],[-37.8,1.2],[-41.5,4.7],[-21.8,21.5],[-8.0,35.0],[-11.0,38.7],[-1.5,47.5],[-2.0,48.2],[4.5,55.7],[19.5,43.5],[18.2,42.2],[54.7,3.7],[8.2,-37.3],[3.5,-40.3],[-2.0,-42.5],[-8.0,-43.8],[-17.5,-41.8]],"b":0.0,"t":27.0,"o":"w775055876"},{"r":[[-42.5,-4.5],[-38.5,-1.0],[-37.8,-2.3],[-36.0,-0.5],[-41.5,4.7],[-21.8,21.5],[-8.0,35.0],[-11.0,38.7],[-1.5,47.5],[29.7,13.2],[32.7,16.2],[42.2,4.7],[30.7,-5.8],[36.2,-11.8],[5.2,-39.5],[-2.0,-31.3],[-11.0,-39.0]],"b":26.4,"t":40.2,"o":"w775055876"}]}]};
D.siv = {"A":[1.318393,103.888683],"B":[{"o":"w683687914","h":14.2,"b":0.0,"r":[[1.7,16.7],[9.0,13.7],[14.2,7.2],[15.0,-0.6],[12.0,-7.8],[14.2,-10.8],[9.5,-15.6],[1.0,-18.6],[-5.0,-17.8],[-5.0,-13.1],[-9.8,-10.8],[-15.3,-4.1],[-15.8,3.4],[-15.0,7.2],[-9.8,13.7],[-2.5,16.7]],"p":[]},{"o":"w683687913","h":10.9,"b":0.0,"r":[[-21.0,7.7],[-17.5,-17.8],[12.5,-24.3],[10.7,-34.3],[-19.3,-28.6],[-25.8,-25.6],[-29.3,-22.1],[-26.3,-20.1],[-30.5,1.2]],"p":[]}]};
D.khal = {"A":[1.313549,103.899094],"B":[{"o":"w308900485","h":11.1,"b":0.0,"r":[[-2.4,8.8],[1.9,9.8],[3.6,5.8],[9.1,7.6],[12.1,-0.7],[9.6,-1.4],[14.9,-14.9],[7.9,-17.9],[3.1,-7.2],[-4.1,-10.2],[-6.4,-4.9],[-9.4,-6.2],[-14.4,5.8],[-11.4,7.1],[-13.6,14.1],[-5.9,17.1]],"p":[]}]};
D.mdk = {"A":[1.30421,103.86837],"L":[[2,"Nicoll Highway",[[-220.4,135.9,7.2],[-200.6,123.2,7.2],[-180.9,110.2,7.2],[-161.1,97.4,7.2],[-141.6,84.4,7.2],[-121.9,71.7,7.2],[-102.1,58.9,7.2],[-82.4,45.9,7.2],[-62.6,33.2,7.2],[-43.1,20.2,7.2],[-23.4,7.4,7.2],[-3.6,-5.6,7.2],[16.1,-18.3,7.2],[35.9,-31.3,7.2],[55.4,-44.1,7.2],[75.1,-57.1,7.2],[94.9,-69.8,7.2],[114.6,-82.8,7.2]]],[12,null,[[154.6,-119.6,6.6],[137.9,-107.6,6.6],[121.4,-95.3,6.6],[104.6,-83.3,6.6],[84.1,-70.1,6.6],[63.6,-56.8,6.6],[42.9,-43.6,6.6],[22.4,-30.1,6.6],[1.6,-16.8,6.6],[-18.9,-3.6,6.6],[-39.6,9.7,6.6],[-60.1,23.2,6.6],[-80.9,36.4,6.6],[-101.4,49.7,6.6],[-122.1,62.9,6.6],[-142.6,76.2,6.6],[-163.4,89.7,6.6],[-183.9,102.9,6.6],[-204.4,116.2,6.6],[-225.1,129.4,6.6]]],[12,null,[[269.1,-149.3,6.6],[255.1,-142.3,6.6],[241.1,-135.3,6.6],[220.1,-122.1,6.6],[199.1,-109.1,6.6],[177.9,-96.1,6.6],[156.9,-82.8,6.6],[135.9,-69.8,6.6],[114.9,-56.8,6.6],[93.6,-43.6,6.6],[75.4,-32.1,6.6],[57.1,-20.3,6.6],[38.9,-8.8,6.6],[20.6,2.9,6.6],[2.1,14.7,6.6],[-16.1,26.2,6.6],[-34.4,37.9,6.6],[-53.6,50.7,6.6],[-72.9,63.2,6.6],[-92.1,75.9,6.6],[-111.4,88.7,6.6],[-130.6,101.4,6.6],[-149.9,113.9,6.6],[-169.4,126.7,6.6],[-188.6,139.4,6.6],[-207.9,151.9,6.6]]],[2,"Nicoll Highway",[[254.4,-155.3,7.2],[236.9,-143.6,7.2],[219.4,-131.8,7.2],[201.6,-120.1,7.2],[184.1,-108.1,7.2],[166.6,-96.3,7.2],[149.1,-84.6,7.2],[129.1,-71.8,7.2],[109.1,-59.1,7.2],[88.9,-46.3,7.2],[68.9,-33.3,7.2],[48.9,-20.6,7.2],[28.6,-7.8,7.2],[8.6,4.9,7.2],[-11.4,17.7,7.2],[-31.6,30.4,7.2],[-51.6,43.2,7.2],[-71.6,55.9,7.2],[-91.9,68.9,7.2],[-111.9,81.7,7.2],[-131.9,94.4,7.2],[-152.1,107.2,7.2],[-172.1,119.9,7.2],[-192.1,132.7,7.2],[-212.4,145.4,7.2]]],[12,null,[[-240.4,-164.3,0.6],[-254.9,-144.1,3.6],[-269.6,-124.1,0.6]]],[2,"Nicoll Highway",[[114.6,-82.8,7.2],[131.1,-93.6,6.2],[147.6,-104.1,5.0],[164.1,-114.8,4.0],[184.6,-128.8,2.6],[205.4,-143.1,1.2]]],[12,null,[[152.4,-122.6,6.4],[154.6,-119.6,6.6]]],[12,null,[[244.4,-187.6,5.6],[226.4,-173.8,5.6],[208.4,-160.3,5.6],[190.6,-146.8,5.6],[172.6,-133.1,5.6],[154.6,-119.6,5.6]]],[2,"Nicoll Highway",[[205.4,-143.1,1.2],[221.4,-153.1,0.2],[224.1,-154.6,0.0],[237.6,-162.8,0.0],[253.6,-172.8,0.0]]],[3,null,[[205.4,-143.1,1.2],[219.6,-155.3,0.2],[222.1,-157.3,0.0],[233.9,-167.6,0.0],[248.4,-179.8,0.0]]]]};
// ================= Rochor, Little India and Farrer Park (medium detail on the real OSM plans) =================
// Heights: no verified heights for this group (targets h null); app / OSM data heights (OSM levels x storey heights) are used and
// labelled as data. Colours from OSM building:colour where tagged, otherwise estimates (neutral, no liveries, no signs).
const rOf = L => { let m = 0; for (const P of L) for (const p of P) m = Math.max(m, Math.hypot(p[0], p[1])); return Math.ceil(m + 2); };

// ---- Sim Lim Square, 1 Rochor Canal Road (sgsimlim): OSM w30527021 (6 levels) + the two strips the app draws beside it on the
// north-west (one standing on the ground, one raised from 4.2 m over a passage); app top 21 m (data).
{
const C0 = pcen(D.simlim.B[0].r), L = PD('simlim', C0), [M, S1, S2] = L;
K50('sgsimlim', '森林广场', 'Sim Lim Square', D.simlim.A, C0, {r:rOf(L.map(b => b.r)), h:24, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d9d4ca', 0.3), W2 = STs('#b9b4aa', 0.25), GL = GLs('#4a5862', 3.5, 2.6), CAN = '#cfcac0';
  for (const P of [M.r, S1.r]){ foundP(B.p(FOUND50), P); shopP(B, P, 4.2, 1.0, 4.2, 1.6, CAN); wallP(B.p(W), P, 4.2, 21); capP(B.p(ROOF50), P, 21);
    ribP(B.p(GL), P, 6.0, 20.2, 3.4, 1.3, 0.05); bandAtP(B.p(W2), P, 20.2, 0.8, 0.12); wallP(B.p(W), offP(P, -0.15), 21, 22.1); }
  raisedP(B, S2.r, 4.2, 21, W, ROOF50, 7);
  plantP(B, M.r, 21, 0.3, 3.2);
  B.flush(g); return g; }});
}
// ---- Sim Lim Tower, 10 Jalan Besar (sgsimlimtower): OSM w47037254 (5-level podium over the whole plan) and the tower part
// w320473916 (levels 5-17, app top 56.7 m = data).
{
const C0 = pcen(D.simlimt.B[0].r), [M] = PD('simlimt', C0), T = M.p[0].r;
K50('sgsimlimtower', '森林大厦', 'Sim Lim Tower', D.simlimt.A, C0, {r:rOf([M.r]), h:60, lt:{m:1, c:'#ffeccc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#cfc8bb', 0.3), W2 = STs('#a8a196', 0.25), GL = GLs('#3e4b55', 3.35, 2.2);
  foundP(B.p(FOUND50), M.r); shopP(B, M.r, 4.4, 1.2, 4.4, 1.5); wallP(B.p(W), M.r, 4.4, 16.5); capP(B.p(ROOF50), M.r, 16.5);
  ribP(B.p(GL), M.r, 6.2, 16, 3.4, 1.4, 0.05); wallP(B.p(W), offP(M.r, -0.15), 16.5, 17.5);
  tw50(B, T, 16.5, 56.7, {sty:'rib', gl:GL, fr:W, fh:3.35, sh:1.25, bay:1.6, mul:W2, par:1.4});
  plantP(B, T, 56.7, 0.4, 3);
  B.flush(g); return g; }});
}
// ---- City Square Mall, 180 Kitchener Road (sgcitysquare): opened 19 Sep 2009 (OSM start_date); OSM w102429452 (4 levels) and the
// parts the app draws (13.8 m mall, 30.3 m block w361112097 = 9 levels). Glass and light metal cladding (estimate).
{
const C0 = pcen(D.citysq.B[0].r), [M] = PD('citysq', C0);
K50('sgcitysquare', '城市广场', 'City Square Mall', D.citysq.A, C0, {r:rOf([M.r]), h:33, lt:{m:1, c:'#e8f2ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const MET = STs('#d6d8d6', 0.35), MET2 = STs('#b9bdbd', 0.3), GL = GLs('#5d7480', 4.2, 2.4), GRN = {c:'#5f7f4a', m:0, lk:0.1};
  for (const q of M.p){
    const low = q.t < 20, y0 = q.b;
    if (y0 > 0.6){ capDn(B.p(MET), q.r, y0); } else { foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 4.2, 0.8); }
    const a = y0 > 0.6 ? y0 : 4.2;
    wallP(B.p(GL), q.r, a, q.t); capP(B.p(low ? GRN : ROOF50), q.r, q.t);
    facadeP(B, q.r, a, q.t, {mul:MET, band:MET2, bay:3.2, fd:0.3, fw:0.08, fh:4.2, bh:0.6});
    wallP(B.p(MET), offP(q.r, -0.1), q.t, q.t + 1.2);
  }
  plantP(B, PO(M.p, 'w361112097').r, 30.3, 0.3, 3);
  B.flush(g); return g; }});
}
// ---- Kampong Kapor Methodist Church, 1 Kampong Kapor Road (sgkgkapor): 1929-30 by Swan and Maclaren, stripped Art Deco with Gothic
// touches (finials, spire), bell tower about 88 ft (26.8 m) with a spire, round clerestory windows, enlarged window over the central
// entrance (Wikipedia). Plan OSM w178437065. Estimates: tower position (the south street end), wall heights, cream render, tiled roof.
{
const C0 = pcen(D.kgk.B[0].r), [M] = PD('kgk', C0);
K50('sgkgkapor', '甘榜加贝卫理公会', 'Kampong Kapor Methodist Church', D.kgk.A, C0, {r:rOf([M.r]), h:28, lt:{m:0, c:'#ffe7c4', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB();
  const WALL = {c:'#ece4d2', m:0, lk:0.6}, TRIM = {c:'#f7f3ea', m:0, lk:0.6}, ROOF = '#8f5a46', WIN = {c:'#3a3f4a', m:0, glow:'#ffd9a0', gk:0.8}, DOOR = '#4a3426';
  // the long sanctuary axis from the plan: S end (3.7, -25.3)-(18.5, -21.3), N end (-24.5, 20.5)-(-1.8, 24.0)
  const P = M.r, ax = Math.atan2(-23.3 - 22.25, 11.1 - -13.15), f = frame(0, 0, ax);
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 8.5); capP(B.p(ROOF50), P, 8.5); bandAtP(B.p(TRIM), P, 7.9, 0.6, 0.15);
  winP(B, P, 1.2, 7.6, 6.4, 4.2, 1.3, 3.6, WIN, {minL:6});
  // pitched sanctuary roof over the main nave (the plan's central strip), clerestory with round windows
  const loc = P.map(p => f.L(p[0], p[1])); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const vm = (v0 + v1)/2, hw = Math.min(6.5, (v1 - v0)/2 - 1);
  bxF(B.p(WALL), f, u0 + 3, u1 - 9, 8.5, 11.5, vm - hw, vm + hw);
  for (const s of [-1, 1]) for (let u = u0 + 6; u < u1 - 10; u += 4.5){ const F = (t, y, w) => f(u + t, y, vm + s*(hw + (w || 0))); shapeP(B.p(WIN), ringPts(0, 10, 0.55, 10), F, 0.05); }
  hipF(B.p(ROOF), f, u0 + 3, u1 - 9, vm - hw, vm + hw, 11.5, 4.2, 0.4, true);
  // bell tower with a spire at the south (street) end
  const tu = u1 - 4.5, tv = vm; const T = polyF(f, rectO(tu - 3.2, tu + 3.2, tv - 3.2, tv + 3.2));
  wallP(B.p(WALL), T, 0.3, 19.5); capP(B.p(ROOF50), T, 19.5); bandAtP(B.p(TRIM), T, 11.2, 0.5, 0.12); bandAtP(B.p(TRIM), T, 18.8, 0.8, 0.25);
  for (const e of edgesF(T)){ shapeP(B.p(WIN), [[e.L/2 - 0.25, 13.5], [e.L/2 + 0.25, 13.5], [e.L/2 + 0.25, 14.6], [e.L/2 + 0.8, 14.6], [e.L/2 + 0.8, 15.1], [e.L/2 + 0.25, 15.1], [e.L/2 + 0.25, 16.6], [e.L/2 - 0.25, 16.6], [e.L/2 - 0.25, 15.1], [e.L/2 - 0.8, 15.1], [e.L/2 - 0.8, 14.6], [e.L/2 - 0.25, 14.6]], e.F, 0.05);
    shapeP(B.p(DOOR), rectO(e.L/2 - 1.0, e.L/2 + 1.0, 0.3, 3.4), e.F, 0.05); }
  for (const p of T){ const c = f.P(tu, tv); const x = c[0] + (p[0] - c[0])*0.92, z = c[1] + (p[1] - c[1])*0.92; boxP(B.p(TRIM), 0.6, 2.2, 0.6, x, 19.5, z); latheP(B.p(TRIM), [[0.3, 21.7], [0.02, 23.2]], x, z, 4, PI/4); }
  { const c = f.P(tu, tv); latheP(B.p(ROOF), [[2.6, 19.5], [0.15, 26.2], [0.02, 26.8]], c[0], c[1], 4, ax + PI/4); boxP(B.p(TRIM), 0.12, 1.6, 0.12, c[0], 26.6, c[1]); boxP(B.p(TRIM), 0.8, 0.12, 0.12, c[0], 27.6, c[1], -ax); }
  B.flush(g); return g; }});
}
// ---- Foochow Methodist Church, 90 Race Course Road (sgfoochow): OSM w241208738 (no levels, app 12.1 m estimate). Estimates: a gabled
// hall with a front gable and cross, white render, tiled roof.
{
const C0 = pcen(D.fcm.B[0].r), [M] = PD('fcm', C0), P = M.r;
K50('sgfoochow', '福州卫理公会', 'Foochow Methodist Church', D.fcm.A, C0, {r:rOf([P]), h:16, lt:{m:0, c:'#ffe9c8', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB();
  const WALL = {c:'#eeebe4', m:0, lk:0.6}, TRIM = {c:'#c9c2b4', m:0, lk:0.5}, ROOF = '#7d5547', WIN = {c:'#39404a', m:0, glow:'#ffd9a0', gk:0.8};
  // long axis from the plan (19.6, 5.7) -> (-9.6, -18.6)
  const ax = Math.atan2(-18.6 - 5.7, -9.6 - 19.6), f = frame(0, 0, ax), loc = P.map(p => f.L(p[0], p[1]));
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 9.5); capP(B.p(ROOF50), P, 9.5);
  winP(B, P, 1.4, 9, 4.0, 3.6, 1.2, 2.6, WIN, {minL:8});
  hipF(B.p(ROOF), f, u0, u1, v0, v1, 9.5, 4.5, 0.4, true);
  for (const s of [0, 1]){ const u = s ? u1 : u0, F = (t, y, w) => f(u + (s ? 1 : -1)*(w || 0), y, t); slabP(B.p(WALL), [[v0, 9.5], [v1, 9.5], [(v0 + v1)/2, 14.0]], F, -0.05, 0.08); }
  { const F = (t, y, w) => f(u0 - (w || 0), y, t), vm = (v0 + v1)/2; slabP(B.p(TRIM), rectO(vm - 0.15, vm + 0.15, 10.2, 13.0), F, 0.08, 0.2); slabP(B.p(TRIM), rectO(vm - 0.9, vm + 0.9, 11.9, 12.2), F, 0.08, 0.2);
    shapeP(B.p(WIN), mv(rArchO(1.1, 3.2, 6), vm, 5.4), F, 0.1); slabP(B.p('#5a4636'), rectO(vm - 1.3, vm + 1.3, 0.3, 3.4), F, 0.08, 0.12); }
  B.flush(g); return g; }});
}
// ---- Masjid Angullia, 265 Serangoon Road (sgangullia): rebuilt 2018-19, reopened 10 Jan 2020 (Wikipedia): modern, with Gujarati
// patterns and latticework; the 1890s gatehouse on Serangoon Road is a conserved building (URA 2014). Plan OSM w396336447.
// Estimates: 4 storeys (~15.7 m app), white render, lattice screens on the long faces; the gatehouse and the lattice dome are not
// placed (no footprint / position in the data).
{
const C0 = pcen(D.ang.B[0].r), [M] = PD('ang', C0), P = M.r;
K50('sgangullia', '安古利亚回教堂', 'Masjid Angullia', D.ang.A, C0, {r:rOf([P]), h:18, lt:{m:0, c:'#e9fff0', k:0.6, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WALL = {c:'#f2f0ea', m:0, lk:0.6}, LAT = {c:'#d7cdb6', m:0, lk:0.6}, GL = {c:'#46525a', m:0, glow:'#ffe2b0', gk:0.7}, ROOF = '#9a9a92';
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 15.7); capP(B.p(ROOF), P, 15.7); wallP(B.p(WALL), offP(P, -0.1), 15.7, 16.8);
  lobby50(B, P, 0.3, 4.0, 0.8);
  for (const e of edgesF(P)){ if (e.L < 6) continue; const n = Math.max(1, Math.round(e.L/3.2)), bw = e.L/n;
    for (let k = 0; k < n; k++){ shapeP(B.p(GL), rectO(k*bw + 0.4, (k + 1)*bw - 0.4, 4.6, 14.6), e.F, 0.05);
      for (let y = 4.9; y < 14.4; y += 0.95) slabP(B.p(LAT), rectO(k*bw + 0.3, (k + 1)*bw - 0.3, y, y + 0.22), e.F, 0.05, 0.35);
      for (const t of [0.33, 0.66]) slabP(B.p(LAT), rectO(k*bw + bw*t - 0.08, k*bw + bw*t + 0.08, 4.6, 14.6), e.F, 0.05, 0.35); } }
  bandAtP(B.p(LAT), P, 15.0, 0.7, 0.4);
  B.flush(g); return g; }});
}
// ---- Sri Vadapathira Kaliamman Temple, 555 Serangoon Road (sgvadapathira): redesigned 1969 (Neysadurai and Associates), consecrated
// January 1974, entrance towers completed after 1974, stepped pyramid vimanam over the main shrine visible from afar (roots.gov.sg);
// renovated 2015-16. Plan OSM w481614953 (a 17.7 m square turned 45 deg). Estimates: heights (gopuram ~16 m, vimanam ~13 m),
// colours; sculpture shown as abstract coloured tiers only (no figures).
{
const C0 = pcen(D.vada.B[0].r), [M] = PD('vada', C0), P = M.r;
K50('sgvadapathira', '斯里瓦达巴提拉卡里阿曼庙', 'Sri Vadapathira Kaliamman Temple', D.vada.A, C0, {r:rOf([P]), h:17, lt:{m:0, c:'#fff0d6', k:0.7, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), V = mkV();
  const WALL = {c:'#efe6d2', m:0, lk:0.6}, RED = '#b8453a', ROOF = '#bdb3a0', DOOR = '#5a3a26';
  foundP(B.p(FOUND50), P); wallP(B.p(WALL), P, 0.3, 6.5); capP(B.p(ROOF), P, 6.5);
  // red-and-white stripes on the compound walls, parapet with small merlons
  for (const e of edgesF(P)){ for (let k = 0; k < Math.floor(e.L/0.9); k += 2) shapeP(B.p(RED), rectO(k*0.9 + 0.2, k*0.9 + 0.65, 1.0, 5.6), e.F, 0.04); }
  for (const [x, z, a] of alongP(P, 1.4)) boxP(B.p(WALL), 0.6, 0.7, 0.4, x, 6.5, z, -a);
  // entrance tower (gopuram) on the edge facing Serangoon Road (the NE edge of the square, P[0]->P[1]) - tiered, tapering
  const E = edgesF(P), e = E[0], cx = (e.a[0] + e.b[0])/2 - e.nx*3, cz = (e.a[1] + e.b[1])/2 - e.nz*3, ang = e.ang;
  const tier = ['#e8d7b0', '#d9a25a', '#c96b4a', '#7aa0b8', '#e6c46a', '#c9576a'];
  let w = 9, d = 5.5, y = 0.3;
  frustP(B.p(WALL), cx, cz, w, d, w, d, y, 6.2);
  for (let i = 0; i < 6; i++){ const h = 1.55, w1 = w*0.86, d1 = d*0.86; vAdd(V, tier[i], o => { const t = []; frustP(t, 0, 0, w, d, w1, d1, y + 6.2 + i*h, h);
      const c = Math.cos(-ang), s = Math.sin(-ang); for (let j = 0; j < t.length; j += 3){ const X = t[j], Z = t[j+2]; o.push(cx + X*c + Z*s, t[j+1], cz - X*s + Z*c); } }); w = w1; d = d1; }
  { const yt = y + 6.2 + 6*1.55; const t = []; boxP(t, w + 0.6, 1.2, 1.0, 0, yt, 0); const c = Math.cos(-ang), s = Math.sin(-ang); vAdd(V, '#d9a25a', o => { for (let j = 0; j < t.length; j += 3) o.push(cx + t[j]*c + t[j+2]*s, t[j+1], cz - t[j]*s + t[j+2]*c); });
    for (let k = -2; k <= 2; k++) latheP(B.p('#d8b04a'), [[0.18, yt + 1.2], [0.22, yt + 1.6], [0.02, yt + 2.2]], cx + Math.cos(ang)*k*w/5, cz + Math.sin(ang)*k*w/5, 6); }
  for (const s of [-1, 1, 0]) shapeP(B.p(DOOR), mv(rArchO(s ? 0.7 : 1.1, s ? 2.6 : 3.4, 6), e.L/2 + s*2.8, 0.3), e.F, 0.08);
  // vimanam over the main shrine: square stepped pyramid with a dome top and finial, centre of the compound
  const c = pcen(P); let a = 6.5; y = 6.5;
  for (let i = 0; i < 4; i++){ const a1 = a*0.78, h = 1.6; vAdd(V, tier[(i + 2) % 6], o => frustP(o, c[0], c[1], a, a, a1, a1, y, h)); y += h; a = a1; }
  latheP(B.p('#d9a25a'), [[a*0.7, y], [a*0.75, y + 0.9], [a*0.5, y + 1.8], [0.15, y + 2.4]], c[0], c[1], 8, PI/4);
  latheP(B.p('#d8b04a'), [[0.2, y + 2.4], [0.25, y + 2.9], [0.02, y + 3.6]], c[0], c[1], 6);
  vFlush(g, V, {lk:0.5}); B.flush(g); return g; }});
}
// ---- Little India Arcade, 48 Serangoon Road (sglittleindiaarcade): the block of restored two-storey shophouses between Campbell Lane
// and Hastings Road (OSM w176326884 ... w176326918, 2 levels, gabled; name:zh 小印度拱廊 on w176326900; POI n4747461712 inside).
// Estimates: 3.6 / 3.4 m storeys, pastel colours per unit, five-foot way along the street faces, clay-tile gable roofs.
{
const C0 = pcen(D.arc.B[4].r), L = PD('arc', C0);
K50('sglittleindiaarcade', '小印度拱廊', 'Little India Arcade', D.arc.A, C0, {r:rOf(L.map(b => b.r)), h:11, lt:{m:0, c:'#ffe4bc', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB();
  const COLS = ['#e9d38c', '#9fc6b5', '#e8b4a0', '#c9d6e8', '#f0e2c0', '#d8c2e0', '#b9d39a'], TRIM = {c:'#f6f2e8', m:0, lk:0.5}, ROOF = '#a4563d',
    WIN = {c:'#3e4a4a', m:0, glow:'#ffd9a0', gk:0.7}, SH = '#4f7a5c', SHOP = {c:'#5a5048', m:0, glow:'#ffcf8a', gk:0.9};
  L.forEach((b, i) => { const P = b.r, W = {c:COLS[i % COLS.length], m:0, lk:0.55};
    foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, 7.0); capP(B.p(ROOF50), P, 7.0);
    // long axis of the unit (its two longest edges run front to back): ridge along it, gable ends on the short edges
    const E = edgesF(P).sort((a, c) => c.L - a.L), ax = E[0].ang, c = pcen(P), f = frame(c[0], c[1], ax), loc = P.map(p => f.L(p[0], p[1]));
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    hipF(B.p(ROOF), f, u0, u1, v0, v1, 7.0, 2.2, 0.35, true);
    for (const s of [0, 1]){ const u = s ? u1 : u0, F = (t, y, w) => f(u + (s ? 1 : -1)*(w || 0), y, t);
      slabP(B.p(W), [[v0, 7.0], [v1, 7.0], [(v0 + v1)/2, 9.2]], F, -0.05, 0.06);
      // short street faces: upper windows with shutters, ground shopfront behind the five-foot way columns
      const vm = (v0 + v1)/2, hw = (v1 - v0)/2;
      for (const d of [-0.5, 0.5]){ shapeP(B.p(WIN), rectO(vm + d*hw - 0.55, vm + d*hw + 0.55, 4.3, 6.2), F, 0.06); for (const sd of [-1, 1]) shapeP(B.p(SH), rectO(vm + d*hw + sd*0.6, vm + d*hw + sd*1.05, 4.3, 6.2), F, 0.08); }
      bandAtP(B.p(TRIM), polyF(f, rectO(u0, u1, v0, v1)), 3.6, 0.35, 0.1);
      shapeP(B.p(SHOP), rectO(v0 + 0.6, v1 - 0.6, 0.3, 3.1), F, 0.04); }
    // five-foot way: columns along the two long edges (the arcade facing the lanes and Serangoon Road)
    for (const e of edgesF(P)) if (e.L > 8) for (let u = 1.5; u < e.L - 1; u += 3.0){ const p = e.F(u, 0, 0.5); boxP(B.p(TRIM), 0.4, 3.4, 0.4, p[0], 0.3, p[2]); }
  });
  B.flush(g); return g; }});
}
// ---- Connexion, 1 Farrer Park Station Road (sgconnexion): the integrated hospital and hotel development over Farrer Park MRT
// (Farrer Park Hospital POI n6746490215, One Farrer Hotel POI n4302905874). Anchor corrected: the target row sat on "Farrer Park Suites"
// (w454195160), a separate residential block 95 m south; this key stands on OSM w435471152 "Connexion" (6-level podium) with the curved
// tower part w439271878 (levels 6-20, app 19.8-66.6 m = data). Corrected refs: SC/lm50/sg50d/ref_sg50d_2.json. Glass colours: estimate.
{
const C0 = pcen(D.cnx.B[0].r), [M] = PD('cnx', C0), T = PBT(M.p, 19.8, 66.6).r;
K50('sgconnexion', '花拉公园医院', 'Connexion (Farrer Park Hospital)', D.cnx.A, C0, {r:rOf([M.r]), h:70, lt:{m:1, c:'#e6f0ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const POD = STs('#dcdcd6', 0.3), MET = STs('#c3c6c4', 0.3), GL = GLs('#5f7c88', 3.3, 1.8), GLP = GLs('#4f6470', 4.0, 2.4), GRN = {c:'#678a4f', m:0, lk:0.1};
  foundP(B.p(FOUND50), M.r); lobby50(B, M.r, 0.3, 5.0, 1.0); capP(B.p(ROOF50), offP(M.r, 1.0), 5.0);
  wallP(B.p(POD), M.r, 5.0, 19.8); capP(B.p(GRN), M.r, 19.8); ribP(B.p(GLP), M.r, 6.5, 19.5, 3.6, 1.8, 0.05); wallP(B.p(POD), offP(M.r, -0.15), 19.8, 21.0);
  tw50(B, T, 19.8, 66.6, {sty:'cw', gl:GL, fr:MET, fh:3.3, bay:1.8, par:1.6});
  plantP(B, T, 66.6, 0.5, 2.6);
  B.flush(g); return g; }});
}
}
