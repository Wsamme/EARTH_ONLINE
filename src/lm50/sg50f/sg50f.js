// ===== lm50/sg50f: Singapore - Telok Blangah, Alexandra, Queenstown, one-north, Buona Vista, Holland, Clementi and Jurong (City Brush lm50, real Singapore 1:1)
// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50f.json (+ corrected refs and cached OSM ways, see 05_data.js).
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
// key radius from its rings (farthest vertex + 2 m)
const rOf = L => { let m = 0; for (const P of L) for (const p of P) m = Math.max(m, Math.hypot(p[0], p[1])); return Math.ceil(m + 2); };
// ---- footprints from R/lm50/ref_sg50f.json + SC/lm50/sg50f/ref_sg50f_1.json (Rochester Commons) / _2.json (One Holland Village Residences)
// (local m round the ref anchor A, +x east, +z south); entries with h 0 are OSM outlines (cached OSM API boxes) the app data lacks or splits
// B[i] = {o: OSM id, h: app top, b: app base, r: ring, p: parts [{r, b, t, o}]}
const D = {};
D.mt = {"A":[1.273623,103.801339],"B":[{"o":"w190945736","h":183.0,"b":10.0,"r":[[-31.7,2.5],[7.1,20.8],[8.8,17.3],[12.6,19.0],[13.8,15.5],[17.8,17.3],[19.6,13.0],[23.8,14.8],[26.3,11.3],[29.3,12.5],[35.3,1.3],[-13.2,-22.0],[-21.4,-20.2]],"p":[]},{"o":"w775267642","h":10.0,"b":0.0,"r":[[7.1,-95.7],[10.3,-93.7],[11.1,-93.0],[11.6,-92.0],[11.6,-90.7],[11.3,-89.7],[10.6,-89.0],[9.6,-88.5],[8.3,-88.5],[7.3,-88.7],[4.1,-90.7],[-37.7,9.0],[-1.9,25.5],[-5.9,39.3],[26.8,51.8],[31.1,39.8],[16.1,33.5],[23.8,34.0],[32.3,32.8],[45.3,26.3],[52.1,14.8],[52.6,-11.2],[49.6,-25.5],[39.6,-47.5],[38.8,-54.5],[39.3,-56.5],[37.1,-58.2],[36.8,-59.2],[36.8,-60.5],[37.3,-61.5],[38.1,-62.2],[39.1,-62.5],[40.6,-62.5],[41.8,-68.7],[41.8,-78.7],[39.6,-92.5],[35.8,-99.0],[32.3,-102.0],[27.6,-103.2],[16.1,-102.7],[11.8,-101.0],[7.6,-96.7]],"p":[]}]};
D.lt = {"A":[1.272279,103.801259],"B":[{"o":"w1180610989","h":52.7,"b":0.0,"r":[[-21.0,-26.3],[-35.3,10.9],[23.7,33.4],[38.2,-3.8]],"p":[]}]};
D.ah = {"A":[1.286927,103.801167],"B":[{"o":"w601862370","h":11.1,"b":0.0,"r":[[-22.1,74.6],[-12.6,81.1],[-13.8,82.9],[-8.3,86.4],[11.4,57.9],[16.7,62.1],[25.7,49.1],[19.2,44.4],[33.9,23.6],[36.4,25.4],[41.2,17.6],[34.7,13.6],[33.4,14.6],[29.2,11.1],[35.2,3.4],[29.9,0.4],[7.2,33.1],[3.7,30.1],[-1.3,37.1],[-2.3,36.6],[-6.1,41.4],[-1.3,44.4]],"p":[]},{"o":"w601450356","h":11.1,"b":0.0,"r":[[10.7,-13.1],[50.7,14.6],[62.7,-1.4],[22.7,-30.4]],"p":[]},{"o":"w601554083","h":24.2,"b":0.0,"r":[[-51.3,94.9],[-53.1,94.9],[-53.8,102.4],[-33.6,104.9],[-32.3,98.9],[-33.6,97.1],[-30.6,75.1],[-48.3,72.9]],"p":[]},{"o":"w600053576","h":11.1,"b":0.0,"r":[[74.7,-29.1],[97.2,-61.9],[81.7,-72.4],[47.7,-24.4],[96.2,9.4],[107.4,-6.1]],"p":[]},{"o":"w109100986","h":16.4,"b":0.0,"r":[[7.2,-13.9],[1.2,-6.1],[-4.8,-10.1],[-10.1,-2.4],[-9.1,-1.4],[-11.3,2.9],[-7.1,5.9],[-9.6,9.9],[-1.8,14.6],[8.9,-0.1],[7.7,-1.4],[13.7,-9.1]],"p":[]}]};
D.cw = {"A":[1.295445,103.806564],"B":[{"o":"w655200036","h":0,"b":0,"r":[[-6.5,-1.0],[-22.2,-9.0],[-24.5,-4.8],[-3.2,17.1],[-0.5,14.0],[3.1,16.9],[-1.5,21.1],[1.7,25.7],[16.1,14.0],[10.5,8.6],[6.7,10.9],[4.9,9.8],[10.2,0.2],[24.2,7.8],[27.6,1.6],[18.3,-3.5],[19.1,-5.0],[-14.2,-23.2],[-15.4,-21.1],[-16.4,-21.7],[-18.8,-17.3],[-16.5,-16.0],[-17.6,-13.8],[-3.6,-6.2]],"p":[]},{"o":"w655200035","h":0,"b":0,"r":[[-64.8,-32.7],[-76.7,-38.4],[-78.9,-34.3],[-62.7,-16.6],[-60.0,-19.6],[-57.0,-17.3],[-61.6,-13.2],[-57.9,-8.6],[-43.0,-18.1],[-48.1,-23.4],[-51.9,-21.1],[-53.5,-21.9],[-48.1,-31.5],[-39.2,-26.5],[-38.5,-28.1],[-35.5,-27.1],[-33.4,-31.1],[-36.9,-33.1],[-36.1,-34.6],[-72.5,-54.9],[-73.7,-52.8],[-74.7,-53.4],[-77.1,-49.0],[-74.8,-47.7],[-75.9,-45.5],[-61.9,-37.9]],"p":[]}]};
D.akm = {"A":[1.278882,103.813256],"B":[{"o":"w54032319","h":12.6,"b":0.0,"r":[[-27.7,-6.2],[-28.4,2.8],[-19.4,3.3],[-19.4,17.0],[-6.2,20.5],[-0.4,16.5],[0.8,4.0],[18.8,5.8],[21.8,-7.2],[27.1,-6.7],[28.3,-19.2],[11.6,-19.7],[10.3,-5.0]],"p":[]}]};
D.srt = {"A":[1.281389,103.813992],"B":[{"o":"w453483296","h":11.0,"b":0.0,"r":[[-14.9,7.7],[15.6,7.2],[15.1,-7.5],[-15.4,-7.0]],"p":[]}]};
D.art = {"A":[1.290043,103.816885],"B":[{"o":"w1114929421","h":6.4,"b":0.0,"r":[[-54.8,-33.6],[-68.8,-3.7],[-63.7,-1.3],[-62.6,-3.5],[-36.3,8.6],[-14.0,10.7],[-11.5,11.0],[-8.9,11.2],[4.9,12.5],[35.7,27.1],[46.8,32.4],[56.2,36.9],[58.5,-9.5],[58.7,-12.1],[40.5,-13.0],[39.3,-10.2],[33.6,2.0],[26.1,-1.5],[22.6,-3.1],[16.5,-5.8],[19.7,-12.7],[-6.3,-14.8],[-7.7,-11.8],[-15.5,-15.4]],"p":[{"r":[[41.2,-9.1],[39.4,-10.1],[33.4,2.2],[16.7,-5.6],[19.7,-12.6],[-6.6,-14.8],[-9.6,-7.3],[-44.3,-22.6],[-53.8,-2.6],[-35.3,5.9],[5.9,9.4],[51.9,30.7],[53.7,-8.3],[48.9,-9.1]],"b":0.0,"t":3.6,"o":"w1114929391"},{"r":[[-68.6,-3.6],[-63.8,-1.3],[-62.8,-3.6],[-36.6,8.7],[4.7,12.4],[56.2,37.2],[58.4,-12.1],[40.7,-13.1],[33.4,2.2],[16.7,-5.6],[19.7,-12.6],[-6.6,-14.8],[-7.8,-12.1],[-55.1,-33.3]],"b":3.6,"t":6.4,"o":"w1114929391"}]},{"o":"w1114929420","h":121.4,"b":0.0,"r":[[-5.3,-19.0],[-11.8,-5.3],[46.4,21.6],[47.2,19.8],[47.6,8.0],[41.7,7.8],[43.2,4.8],[47.9,5.1],[48.7,-8.8],[41.3,-9.2],[39.3,-10.2],[32.5,-13.2],[31.4,-10.8],[30.3,-8.3],[29.3,-6.1],[28.2,-5.8],[26.1,-1.5],[22.6,-3.1],[24.7,-7.5],[24.3,-8.7],[25.2,-10.6],[26.4,-13.0],[27.4,-15.3],[5.2,-18.3],[2.3,-12.1],[-0.4,-13.3],[1.9,-18.2]],"p":[{"r":[[39.9,7.7],[39.4,7.7],[35.7,15.4],[36.4,15.4]],"b":0.0,"t":12.0,"o":"-"},{"r":[[26.9,2.2],[25.7,5.2],[29.9,6.9],[27.4,11.2],[28.7,11.7],[30.4,7.7],[33.4,8.7],[34.7,5.9]],"b":0.0,"t":12.0,"o":"-"},{"r":[[20.2,8.2],[22.7,2.2],[22.2,1.7],[19.7,7.7]],"b":0.0,"t":12.0,"o":"-"},{"r":[[-12.1,-5.6],[46.4,21.9],[47.2,19.9],[47.7,8.2],[41.7,7.7],[42.9,4.7],[47.7,5.2],[48.9,-9.1],[41.2,-9.1],[32.9,-13.1],[26.2,-1.3],[22.7,-3.1],[27.4,-15.6],[5.4,-18.6],[2.4,-12.1],[-0.6,-13.1],[1.7,-18.6],[-5.3,-19.1]],"b":12.0,"t":121.4,"o":"-"},{"r":[[11.9,-4.3],[10.7,-1.3],[13.7,-0.1],[11.4,3.9],[12.4,3.9],[14.2,-0.1],[18.4,2.2],[19.7,-0.8]],"b":0.0,"t":12.0,"o":"-"},{"r":[[4.2,0.4],[7.2,-6.6],[6.4,-7.3],[2.9,0.4]],"b":0.0,"t":12.0,"o":"-"}]}]};
D.ech = {"A":[1.290842,103.817957],"B":[{"o":"w595428348","h":38.3,"b":0.0,"r":[[13.9,12.3],[14.4,2.8],[16.9,2.8],[18.6,-11.5],[14.4,-11.5],[14.4,-13.2],[10.1,-13.7],[9.6,-10.2],[-4.1,-11.5],[-4.1,-13.2],[-10.1,-13.7],[-10.6,-7.7],[-6.4,-7.2],[-7.1,0.5],[-23.1,-1.2],[-24.4,8.3]],"p":[]},{"o":"w425238611","h":142.5,"b":0.0,"r":[[15.8,16.6],[-3.1,14.6],[-19.7,12.8],[-27.9,11.9],[-28.7,19.2],[-29.6,27.7],[-30.4,34.8],[-22.4,35.7],[-5.3,37.5],[-0.4,38.0],[13.3,39.5],[13.7,36.4],[14.2,31.4],[15.0,24.0]],"p":[{"r":[[-20.9,22.5],[-25.1,21.8],[-25.6,26.0],[-21.4,26.5],[-22.6,35.5],[-5.4,37.8],[-4.6,30.8],[-1.6,31.3],[-0.6,22.5],[-4.1,21.8],[-2.9,14.8],[-19.6,13.0],[-20.1,20.0]],"b":138.6,"t":142.5,"o":"w595428352"},{"r":[[13.9,36.5],[14.4,31.3],[3.1,31.3],[3.6,28.3],[-1.6,27.8],[-0.6,22.5],[14.9,24.3],[15.6,16.5],[-27.9,11.8],[-28.6,19.5],[-20.1,20.0],[-20.9,22.5],[-25.1,21.8],[-25.6,26.0],[-21.4,26.5],[-21.4,28.3],[-29.9,27.8],[-30.4,34.8],[-0.6,37.8]],"b":0.0,"t":139.2,"o":"w595428353"}]},{"o":"w595428349","h":142.5,"b":0.0,"r":[[18.2,11.8],[37.1,13.6],[53.8,15.1],[62.0,15.9],[62.7,8.7],[63.6,0.2],[64.2,-7.0],[56.2,-7.8],[39.1,-9.4],[34.2,-9.9],[20.4,-11.2],[20.1,-8.0],[19.6,-3.1],[18.9,4.4]],"p":[{"r":[[20.4,-7.7],[19.9,-3.0],[30.6,-3.0],[30.6,-0.2],[35.4,0.5],[34.6,5.8],[19.1,4.5],[17.9,11.8],[62.1,15.8],[62.9,8.8],[54.4,8.3],[54.9,5.8],[59.1,6.3],[59.1,1.8],[55.6,1.8],[55.6,-0.7],[63.4,0.5],[63.9,-7.2],[34.1,-9.7]],"b":0.0,"t":139.2,"o":"w595428351"},{"r":[[54.9,5.8],[59.1,6.3],[59.1,1.8],[55.6,1.8],[56.1,-7.7],[38.9,-9.7],[38.4,-2.5],[35.9,-3.0],[34.6,5.8],[37.6,6.3],[37.1,13.5],[53.9,15.3],[54.4,8.3]],"b":138.6,"t":142.5,"o":"w595428350"}]},{"o":"-","h":43.6,"b":0.0,"r":[[41.9,27.8],[31.1,26.5],[31.1,23.5],[26.9,23.5],[26.9,26.0],[21.6,26.0],[19.9,42.0],[40.1,44.3]],"p":[]}]};
D.abc = {"A":[1.286885,103.808149],"B":[{"o":"w52981440","h":4.1,"b":0.0,"r":[[15.2,-18.5],[0.9,-41.0],[-43.3,-7.8],[-49.8,19.0],[39.2,29.0],[45.7,-16.0]],"p":[]}]};
D.sol = {"A":[1.29802,103.790069],"B":[{"o":"w123988232","h":50.1,"b":0.0,"r":[[3.3,-57.4],[0.6,-53.7],[-6.3,-41.5],[-16.9,-23.0],[-21.0,-16.2],[-24.7,-13.1],[-26.6,-11.6],[-28.6,-10.1],[-33.0,-7.1],[-56.7,7.1],[-58.4,8.6],[-61.4,11.9],[-63.1,15.6],[-63.0,20.8],[-61.6,25.3],[-58.5,28.8],[-54.8,30.9],[-43.9,35.2],[-14.7,44.3],[-3.3,49.3],[3.2,49.8],[9.8,48.7],[15.1,46.5],[20.0,42.4],[25.8,31.8],[29.8,23.5],[33.0,17.1],[38.0,8.6],[41.9,1.7],[48.1,-8.2],[50.5,-13.7],[50.9,-20.1],[50.2,-24.4],[47.6,-29.2],[31.8,-44.6],[18.6,-59.8],[15.3,-61.2],[11.8,-61.9],[8.8,-61.5],[5.2,-59.7]],"p":[{"r":[[-49.0,-5.3],[-58.0,2.5],[-62.7,12.0],[-64.7,20.2],[-62.7,25.0],[-56.2,32.2],[2.3,53.5],[11.8,53.0],[17.3,50.5],[22.5,45.7],[29.8,31.5],[-11.0,15.0],[-27.5,3.7],[-40.2,-10.0]],"b":0.0,"t":50.1,"o":"w777420337"},{"r":[[41.0,10.7],[50.0,-3.5],[53.0,-11.0],[52.5,-19.5],[48.3,-27.8],[15.3,-61.5],[10.0,-63.3],[4.5,-61.0],[-4.2,-51.5],[-21.7,-26.0]],"b":0.0,"t":30.3,"o":"w777420338"}]}]};
D.sand = {"A":[1.299813,103.78929],"B":[{"o":"w244269474","h":27.6,"b":0.0,"r":[[38.2,-15.8],[34.0,-9.8],[25.7,-4.5],[-11.3,2.0],[-13.0,-0.3],[-12.0,-2.8],[15.5,-34.8],[0.5,-44.3],[-7.8,-46.5],[-12.5,-40.5],[-30.5,-6.8],[-42.3,9.7],[-49.5,22.7],[-40.5,33.0],[43.5,14.0],[49.0,11.5],[52.5,8.0],[54.2,1.5],[57.2,-16.3]],"p":[]}]};
D.met = {"A":[1.30568,103.79177],"B":[{"o":"w1563020891","h":0,"b":0,"r":[[-9.1,-40.8],[-2.4,-44.4],[34.8,24.3],[13.8,35.5],[12.7,33.5],[5.1,37.5],[2.4,38.9],[-1.5,35.8],[-22.2,19.5],[-15.6,10.8],[-13.9,8.7],[-18.3,0.5],[-27.6,-16.8],[-32.2,-25.1],[-22.0,-30.5],[-23.5,-33.2]],"p":[]},{"o":"w1563020897","h":0,"b":0,"r":[[-32.2,-25.1],[-22.0,-30.5],[-23.5,-33.2],[-9.1,-40.8],[-2.4,-44.4],[34.8,24.3],[13.8,35.5],[12.7,33.5],[5.1,37.5],[2.4,38.9],[-13.9,8.7],[-18.3,0.5],[-27.6,-16.8]],"p":[]},{"o":"w1563020896","h":0,"b":0,"r":[[-22.2,19.5],[-15.6,10.8],[-13.9,8.7],[2.4,38.9],[-1.5,35.8]],"p":[]},{"o":"w1563020892","h":0,"b":0,"r":[[-27.6,-16.8],[-35.1,-12.6],[-18.3,0.5]],"p":[]},{"o":"w1563020895","h":0,"b":0,"r":[[-54.6,-27.9],[-35.1,-12.6],[-18.3,0.5],[-13.9,8.7],[-15.6,10.8],[-22.2,19.5],[-65.1,-15.4],[-64.2,-17.3],[-61.3,-15.7],[-55.9,-25.5]],"p":[]},{"o":"w1563020893","h":0,"b":0,"r":[[-32.2,-25.1],[-44.2,-46.8],[-30.7,-71.6],[-9.1,-40.8],[-23.5,-33.2],[-22.0,-30.5]],"p":[]},{"o":"w1563020894","h":0,"b":0,"r":[[-54.6,-27.9],[-44.2,-46.8],[-30.7,-71.6],[-24.4,-83.1],[-32.7,-90.1],[-31.9,-92.2],[-54.3,-112.5],[-62.2,-98.1],[-70.7,-82.6],[-93.3,-41.3],[-94.8,-38.6],[-65.1,-15.4],[-22.2,19.5],[-15.6,10.8],[-13.9,8.7],[-18.3,0.5],[-27.6,-16.8],[-35.1,-12.6]],"p":[]},{"o":"w1563020898","h":0,"b":0,"r":[[-94.8,-38.6],[-65.1,-15.4],[-64.2,-17.3],[-61.3,-15.7],[-55.9,-25.5],[-54.6,-27.9],[-44.2,-46.8],[-30.7,-71.6],[-24.4,-83.1],[-32.7,-90.1],[-31.9,-92.2],[-54.3,-112.5],[-62.2,-98.1],[-70.7,-82.6],[-93.3,-41.3]],"p":[]},{"o":"-","h":66.0,"b":0.0,"r":[[-58.8,-107.5],[-97.5,-40.5],[-3.3,41.7],[6.5,32.2],[25.5,17.0],[-10.3,-45.3],[-36.5,-26.3],[-29.5,-12.3],[-36.5,-8.0],[-61.8,-28.8],[-34.8,-76.3],[-41.3,-89.3]],"p":[]}]};
D.ohv = {"A":[1.312223,103.793558],"B":[{"o":"w1115524529","h":113.4,"b":0.0,"r":[[-41.0,-21.6],[-39.2,-15.1],[-30.2,-16.8],[-29.5,-15.1],[-32.0,-14.6],[-31.5,-11.1],[-36.7,-9.3],[-35.5,-3.3],[-33.2,-3.8],[-32.5,-0.8],[-23.7,-2.6],[-24.2,-4.6],[-20.7,-5.6],[-21.2,-6.8],[-20.0,-6.3],[-17.0,-6.8],[-16.5,-8.1],[-16.5,-6.8],[-13.0,-7.3],[-12.2,-4.6],[-8.7,-5.6],[-9.2,-8.1],[-4.5,-9.8],[-5.7,-15.1],[-7.0,-15.1],[-7.5,-16.3],[-12.2,-15.1],[-13.0,-16.8],[-9.2,-17.6],[-10.0,-20.6],[-8.0,-20.6],[-8.7,-22.3],[-2.7,-24.1],[-4.5,-30.1],[-10.0,-29.3],[-10.5,-31.8],[-15.7,-30.1],[-16.5,-31.8],[-20.0,-30.6],[-19.5,-28.8],[-21.7,-28.1],[-21.2,-27.1],[-24.2,-26.3],[-24.7,-28.1],[-30.7,-27.1],[-30.2,-23.3],[-32.0,-22.8],[-33.2,-26.3],[-36.7,-25.8],[-36.2,-23.3],[-38.5,-22.8],[-38.0,-22.3]],"p":[]},{"o":"w1115524527","h":93.0,"b":0.0,"r":[[25.4,4.6],[26.2,7.8],[27.0,7.6],[26.0,3.7],[51.3,-2.6],[55.7,14.7],[30.4,21.0],[29.0,21.3],[29.2,21.8],[27.5,22.2],[27.6,22.7],[25.0,23.3],[25.2,24.2],[20.4,25.4],[21.0,27.7],[15.4,29.0],[15.0,27.7],[5.1,30.2],[4.5,27.6],[-4.2,29.8],[-7.8,30.7],[-9.9,22.7],[-5.9,21.7],[-6.3,19.9],[-10.2,20.9],[-10.8,18.8],[-12.4,12.4],[-9.5,11.6],[-9.7,11.0],[-4.4,9.7],[-5.0,7.6],[1.5,6.0],[1.7,7.0],[8.9,5.2],[8.7,4.5],[12.2,3.7],[11.7,1.7],[22.3,-0.9],[23.8,5.0]],"p":[{"r":[[-1.0,19.2],[-1.0,20.4],[7.5,18.2],[8.0,20.4],[13.5,19.2],[12.8,16.9],[14.0,16.9],[14.5,19.2],[17.0,18.7],[16.3,17.4],[18.8,16.9],[17.5,12.7],[19.3,12.2],[18.8,9.7],[16.3,10.4],[17.0,12.7],[15.8,13.4],[15.3,10.9],[0.8,14.4],[2.0,18.7],[0.3,18.7],[-0.2,16.2],[-2.7,16.9],[-2.2,19.2]],"b":0.0,"t":93.0,"o":"w1115524524"},{"r":[[25.3,4.4],[23.5,4.9],[22.3,-0.8],[11.5,1.4],[12.3,3.9],[8.5,4.4],[8.5,4.9],[-5.2,7.4],[-4.5,9.7],[-12.2,12.2],[-10.5,20.9],[-6.2,19.9],[-5.7,21.7],[-10.0,22.9],[-8.0,30.4],[4.5,27.7],[5.0,29.9],[15.3,27.7],[15.3,28.7],[21.3,27.7],[20.5,25.2],[25.3,23.9],[25.3,23.4],[30.0,20.9],[27.0,7.4],[26.5,7.9]],"b":3.3,"t":63.3,"o":"w1115524525"},{"r":[[-5.7,21.7],[-9.7,22.9],[-8.0,30.4],[4.5,27.7],[5.3,29.9],[15.3,27.7],[15.5,28.7],[20.8,27.7],[20.5,25.2],[25.3,23.9],[25.3,23.4],[29.5,21.2],[26.8,8.2],[25.3,4.7],[23.5,4.9],[22.3,-0.8],[11.8,1.4],[12.3,3.9],[8.8,4.4],[8.5,4.9],[-4.7,7.4],[-4.5,9.7],[-12.2,12.2],[-10.5,20.9],[-6.2,19.9]],"b":0.0,"t":3.3,"o":"w1115524525"},{"r":[[-2.2,19.2],[-1.0,19.2],[-1.0,20.4],[0.8,19.9],[1.5,21.7],[-5.7,23.4],[-4.0,29.9],[4.5,27.7],[5.0,29.9],[15.3,27.7],[15.3,28.7],[21.3,27.7],[20.5,25.2],[27.8,22.9],[26.5,19.2],[25.3,19.9],[24.8,16.9],[17.0,18.7],[16.3,17.4],[18.8,16.9],[17.5,12.7],[24.3,11.4],[23.5,9.7],[26.5,9.2],[25.3,4.4],[23.5,4.9],[22.3,-0.8],[11.5,1.4],[12.3,3.9],[8.5,4.4],[8.5,4.9],[-5.2,7.4],[-4.5,9.7],[-12.2,12.2],[-10.5,18.7],[-2.7,16.9]],"b":66.0,"t":93.0,"o":"w1115524528"},{"r":[[30.0,20.9],[55.8,14.4],[51.5,-2.6],[26.0,3.9],[27.0,7.4]],"b":0.0,"t":23.7,"o":"w1115524526"}]},{"o":"w1115524518","h":10.5,"b":0.0,"r":[[44.9,-18.1],[42.6,-27.3],[40.1,-28.8],[35.0,-21.0],[20.7,-30.2],[25.8,-38.0],[21.3,-40.9],[16.2,-33.0],[1.5,-42.4],[6.6,-50.3],[1.9,-53.3],[-3.2,-45.3],[-17.8,-54.7],[-16.6,-56.5],[-19.1,-58.1],[-13.5,-66.7],[-7.6,-62.9],[-8.3,-61.9],[43.8,-28.6],[47.5,-14.0],[49.0,-14.4],[50.7,-7.6],[40.5,-5.1],[39.8,-7.9],[37.9,-7.5],[35.8,-15.8]],"p":[{"r":[[45.0,-18.1],[36.0,-15.8],[37.8,-7.3],[46.8,-9.8]],"b":0.0,"t":10.5,"o":"w1115524530"},{"r":[[40.3,-28.8],[26.0,-38.3],[20.5,-30.1],[34.8,-21.1]],"b":0.0,"t":10.5,"o":"w1115524531"},{"r":[[21.3,-40.6],[6.8,-50.1],[1.5,-42.3],[16.3,-32.8]],"b":0.0,"t":10.5,"o":"w1115524532"},{"r":[[2.0,-53.1],[-13.0,-62.6],[-17.7,-54.8],[-3.2,-45.3]],"b":0.0,"t":10.5,"o":"w1115524533"}]}]};
D.jem = {"A":[1.333224,103.743375],"B":[{"o":"r13156866","h":21.0,"b":0.0,"r":[[78.9,-27.6],[79.6,-38.9],[77.6,-43.6],[41.9,-86.4],[-37.6,-46.6],[-74.6,16.9],[-50.1,63.6],[-25.6,106.4]],"p":[]},{"o":"w368005256","h":37.5,"b":19.8,"r":[[28.9,-25.1],[-31.6,53.6],[-4.1,74.4],[56.1,-4.4]],"p":[]}]};
D.wg = {"A":[1.334205,103.742845],"B":[{"o":"w158234014","h":0,"b":0,"r":[[19.0,-69.0],[28.0,-69.2],[37.3,-65.6],[45.8,-56.6],[48.1,-43.7],[52.1,-43.7],[71.2,-12.6],[85.3,10.5],[13.5,47.7],[-40.5,75.7],[-46.4,64.6],[-54.4,49.6],[-78.6,-8.1],[-47.5,-19.3],[-50.5,-26.1],[-54.3,-34.5],[-47.7,-37.5],[-37.7,-41.8],[-29.6,-46.1],[-22.1,-49.1],[-16.7,-51.5]],"p":[]},{"o":"w368005268","h":99.6,"b":0.0,"r":[[-15.1,-49.3],[-1.3,-24.1],[41.2,-20.3],[43.4,-34.2],[43.9,-42.2],[43.1,-49.8],[41.5,-54.7],[38.2,-59.1],[34.2,-63.1],[28.5,-65.8],[20.8,-66.1],[14.2,-65.0],[-3.1,-55.8]],"p":[{"r":[[-14.9,-49.7],[-1.1,-24.2],[41.1,-19.9],[43.6,-41.9],[40.6,-42.4],[40.1,-37.7],[33.4,-37.2],[33.4,-44.9],[31.6,-49.7],[27.4,-53.2],[23.9,-53.7],[20.4,-53.7],[20.4,-50.9],[15.6,-50.2],[14.9,-51.9],[1.9,-45.4],[-2.9,-55.7]],"b":92.4,"t":99.6,"o":"w679781364"}]},{"o":"w368005268","h":93.0,"b":0.0,"r":[[-15.1,-49.3],[-1.3,-24.1],[41.2,-20.3],[43.4,-34.2],[43.9,-42.2],[43.1,-49.8],[41.5,-54.7],[38.2,-59.1],[34.2,-63.1],[28.5,-65.8],[20.8,-66.1],[14.2,-65.0],[-3.1,-55.8]],"p":[{"r":[[43.6,-34.2],[43.6,-41.9],[42.9,-49.7],[41.9,-54.9],[34.1,-63.2],[28.6,-65.7],[20.9,-66.2],[14.4,-64.9],[-14.9,-49.7],[-1.1,-24.2],[41.1,-19.9]],"b":16.5,"t":93.0,"o":"w679781363"}]}]};
D.ntf = {"A":[1.333403,103.745527],"B":[{"o":"w368005263","h":53.4,"b":0.0,"r":[[-35.7,-74.1],[-38.3,-75.5],[-41.4,-76.5],[-45.0,-76.8],[-48.5,-76.6],[-52.1,-75.7],[-55.3,-74.2],[-58.4,-72.0],[-60.3,-69.7],[-61.9,-67.5],[-63.2,-64.9],[-64.1,-61.9],[-64.5,-58.8],[-64.4,-55.6],[-63.6,-52.1],[-61.8,-48.2],[-61.9,-46.3],[-62.7,-44.3],[-72.5,-32.2],[-74.3,-28.5],[-75.0,-24.1],[-74.9,-20.0],[-74.0,-14.9],[-72.3,-11.1],[-70.7,-8.6],[-40.8,14.9],[-21.7,29.4],[-23.9,32.5],[-23.8,33.1],[-14.7,39.5],[-14.2,40.9],[-13.4,41.5],[-12.3,42.0],[-11.0,42.0],[-10.0,41.8],[-9.0,41.0],[-6.3,41.2],[7.6,51.8],[40.3,76.6],[44.2,78.3],[49.0,78.3],[53.7,77.3],[56.9,75.5],[59.4,73.2],[62.5,70.4],[64.8,67.0],[66.7,62.7],[67.1,57.9],[66.8,55.4],[65.2,52.7],[50.8,39.7],[55.6,39.2],[60.5,38.5],[64.6,37.0],[68.2,34.7],[71.3,31.0],[74.3,25.5],[75.2,22.0],[75.4,18.4],[75.1,15.4],[74.2,12.4],[72.6,9.5],[70.5,6.6],[-17.4,-60.2],[-17.7,-60.7],[-18.2,-61.6],[-18.9,-62.0],[-19.6,-61.9]],"p":[{"r":[[18.6,-22.1],[12.6,-22.1],[7.1,-19.6],[5.4,-21.4],[5.9,-25.1],[2.9,-26.1],[1.9,-26.1],[-3.6,-20.9],[-8.4,-20.9],[-13.6,-23.4],[-18.6,-22.1],[-25.6,-12.1],[-25.6,-2.6],[-22.1,1.1],[-18.6,1.6],[-12.6,-0.1],[-9.6,1.1],[-11.4,12.9],[-10.1,14.1],[-3.6,12.9],[0.1,13.4],[1.1,15.9],[1.1,20.1],[0.1,21.1],[-10.6,18.9],[-14.4,17.1],[-21.4,20.1],[-22.6,21.1],[-22.1,23.6],[-19.1,25.4],[-23.9,33.1],[-12.6,41.9],[-8.9,40.9],[3.6,41.4],[8.4,35.4],[10.9,35.4],[17.4,41.9],[19.6,41.9],[22.1,40.1],[28.6,38.9],[29.9,37.9],[32.9,37.9],[42.4,28.4],[45.9,26.6],[45.9,24.1],[51.9,15.9],[51.4,15.4],[54.4,12.9],[53.6,1.6],[54.9,-0.6],[53.1,-3.1],[44.9,-1.4],[44.9,-6.1],[41.9,-6.6],[34.1,-1.4],[35.1,1.6],[34.1,3.4],[35.1,4.6],[31.6,12.9],[28.6,15.9],[21.4,19.4],[17.4,20.1],[14.9,-10.9]],"b":13.2,"t":53.4,"o":"w368005261"}]},{"o":"w368005263","h":33.6,"b":0.0,"r":[[-35.7,-74.1],[-38.3,-75.5],[-41.4,-76.5],[-45.0,-76.8],[-48.5,-76.6],[-52.1,-75.7],[-55.3,-74.2],[-58.4,-72.0],[-60.3,-69.7],[-61.9,-67.5],[-63.2,-64.9],[-64.1,-61.9],[-64.5,-58.8],[-64.4,-55.6],[-63.6,-52.1],[-61.8,-48.2],[-61.9,-46.3],[-62.7,-44.3],[-72.5,-32.2],[-74.3,-28.5],[-75.0,-24.1],[-74.9,-20.0],[-74.0,-14.9],[-72.3,-11.1],[-70.7,-8.6],[-40.8,14.9],[-21.7,29.4],[-23.9,32.5],[-23.8,33.1],[-14.7,39.5],[-14.2,40.9],[-13.4,41.5],[-12.3,42.0],[-11.0,42.0],[-10.0,41.8],[-9.0,41.0],[-6.3,41.2],[7.6,51.8],[40.3,76.6],[44.2,78.3],[49.0,78.3],[53.7,77.3],[56.9,75.5],[59.4,73.2],[62.5,70.4],[64.8,67.0],[66.7,62.7],[67.1,57.9],[66.8,55.4],[65.2,52.7],[50.8,39.7],[55.6,39.2],[60.5,38.5],[64.6,37.0],[68.2,34.7],[71.3,31.0],[74.3,25.5],[75.2,22.0],[75.4,18.4],[75.1,15.4],[74.2,12.4],[72.6,9.5],[70.5,6.6],[-17.4,-60.2],[-17.7,-60.7],[-18.2,-61.6],[-18.9,-62.0],[-19.6,-61.9]],"p":[{"r":[[-26.4,-57.6],[-29.1,-58.9],[-31.1,-55.9],[-37.1,-54.6],[-39.9,-55.4],[-42.4,-52.9],[-48.4,-49.4],[-50.1,-50.6],[-51.9,-49.4],[-52.6,-46.9],[-57.4,-42.9],[-59.6,-42.4],[-60.4,-41.1],[-58.6,-36.9],[-60.4,-35.6],[-62.6,-35.6],[-70.4,-30.4],[-70.4,-28.1],[-69.1,-26.1],[-71.6,-25.1],[-72.1,-19.1],[-69.1,-13.9],[-62.6,-9.6],[-61.4,-10.1],[-61.4,-12.6],[-57.4,-15.6],[-54.9,-15.6],[-53.6,-17.4],[-49.6,-19.1],[-46.6,-17.9],[-43.6,-20.4],[-35.9,-20.4],[-25.6,-12.1],[-18.6,-22.1],[-14.9,-23.4],[-10.1,-22.6],[-8.9,-38.1],[-16.1,-48.9],[-13.6,-51.6],[-15.6,-57.6],[-18.6,-61.9],[-20.4,-61.1],[-20.9,-60.1]],"b":13.2,"t":33.6,"o":"w368005262"}]}]};
D.cm = {"A":[1.314934,103.764273],"B":[{"o":"w118994815","h":139.2,"b":0.0,"r":[[-66.9,41.9],[-69.9,43.7],[-72.6,46.2],[-74.2,48.6],[-75.0,51.2],[-75.4,53.7],[-75.2,57.2],[-74.3,60.6],[-72.8,63.6],[-70.8,65.6],[-68.4,67.2],[-66.1,68.3],[-63.6,68.9],[-61.3,69.2],[-59.4,69.0],[-56.6,68.3],[-54.2,67.0],[-52.0,65.2],[-50.1,63.0],[-48.2,59.5],[-46.5,55.7],[-42.5,58.5],[-34.1,64.4],[-26.9,54.6],[-25.6,52.8],[-24.0,50.7],[-18.6,54.5],[0.6,27.2],[1.6,25.8],[2.6,24.4],[5.6,20.1],[2.8,18.2],[9.9,14.8],[21.9,9.1],[24.0,8.1],[26.0,7.1],[29.9,15.3],[47.0,7.0],[66.6,-2.5],[64.2,-7.9],[60.3,-16.5],[58.8,-19.7],[51.6,-35.9],[47.8,-44.4],[42.4,-56.3],[44.7,-61.1],[45.6,-64.9],[45.6,-68.7],[45.1,-71.4],[44.3,-74.1],[42.1,-76.5],[39.1,-78.3],[35.5,-79.5],[31.4,-79.7],[27.5,-79.2],[22.9,-77.8],[8.9,-66.5],[1.9,-61.5],[7.1,-52.1],[13.7,-40.1],[20.3,-28.4],[-20.1,-6.4],[-23.1,-4.0],[-25.2,-1.6],[-48.5,30.5],[-67.1,17.1],[-73.4,37.1]],"p":[{"r":[[-29.6,37.0],[-34.1,44.0],[-18.9,54.5],[5.6,20.5],[2.6,18.5],[37.9,1.2],[40.9,7.7],[48.4,4.2],[40.4,-12.8],[30.4,-8.3],[32.6,-3.0],[28.9,-1.3],[26.4,-6.5],[19.1,-3.0],[19.4,-1.8],[9.9,3.0],[9.1,2.0],[2.4,4.7],[5.1,10.7],[2.1,12.5],[-1.1,11.0],[-22.4,41.5]],"b":0.0,"t":16.5,"o":"w445015400"},{"r":[[37.9,1.2],[40.9,7.7],[48.6,4.2],[40.4,-13.0],[30.1,-8.3],[32.6,-3.0],[28.9,-1.3],[26.6,-6.5],[18.9,-3.0],[19.4,-1.8],[9.9,3.0],[9.4,1.7],[2.1,4.7],[5.1,10.7],[2.1,12.5],[-0.9,10.7],[-22.4,41.5],[-29.6,36.7],[-34.4,44.0],[-18.9,54.5],[5.6,20.2],[2.6,18.5]],"b":16.5,"t":139.2,"o":"w445015400"}]}]};
D.sdc = {"A":[1.332576,103.679071],"B":[{"o":"w238927124","h":10.3,"b":0.0,"r":[[-3.4,-63.1],[-5.7,-60.8],[-60.7,23.9],[34.3,14.4],[1.3,25.9],[11.6,46.7],[33.6,35.9],[33.1,32.9],[42.6,29.4],[45.1,33.4],[66.6,22.9],[53.3,-8.1],[32.3,-8.6],[28.8,-16.8]],"p":[]}]};
D.gal = {"A":[1.2998,103.788313],"B":[{"o":"w175841412","h":44.1,"b":0.0,"r":[[11.7,35.5],[4.0,32.0],[3.0,31.5],[2.5,30.5],[2.5,29.5],[2.7,28.5],[21.5,-4.7],[22.0,-5.5],[23.0,-6.0],[23.7,-6.0],[24.7,-6.0],[30.2,-3.5],[52.0,-49.7],[30.5,-52.2],[10.2,-58.0],[-19.5,-74.7],[-22.5,-68.7],[-18.5,-66.5],[-32.0,-42.7],[5.0,-20.7],[-16.5,17.3],[-22.0,15.5],[-30.3,24.3],[-37.0,39.3],[-44.8,68.3],[-42.8,72.3],[-35.0,77.0],[8.5,58.8],[9.0,52.3],[6.0,47.5]],"p":[]},{"o":"-","h":44.1,"b":4.2,"r":[[13.7,31.0],[8.7,28.5],[24.7,-0.2],[28.0,1.0],[30.2,-3.5],[24.7,-6.0],[23.7,-6.0],[23.0,-6.0],[22.0,-5.5],[21.5,-4.7],[2.7,28.5],[2.5,29.5],[2.5,30.5],[3.0,31.5],[4.0,32.0],[11.7,35.5]],"p":[]},{"o":"-","h":44.1,"b":0.0,"r":[[28.0,1.0],[24.7,-0.2],[8.7,28.5],[13.7,31.0]],"p":[]}]};
D.nuc = {"A":[1.301778,103.792149],"B":[{"o":"r21450449","h":30.9,"b":0.0,"r":[[-38.4,4.0],[-35.9,4.7],[-35.2,5.2],[-34.7,6.0],[-34.4,7.0],[-33.2,19.2],[-32.9,30.2],[-33.2,31.2],[-33.7,32.2],[-37.9,35.7],[-39.4,36.5],[-39.4,38.0],[-38.2,44.5],[-35.7,48.0],[-31.7,51.5],[4.8,61.5],[12.1,61.0],[21.1,57.5],[28.1,50.2],[36.6,34.2],[42.3,16.5],[45.3,-10.3],[40.1,-32.0],[35.8,-37.5],[29.8,-41.0],[-8.4,-54.5],[-10.7,-48.8],[-36.9,-56.5],[-36.9,-40.5],[-30.9,-38.5],[-32.2,-35.0],[-27.4,-33.3],[-29.7,-27.3],[-36.4,-29.0],[-35.7,-13.0],[18.1,3.5],[10.8,19.0],[-26.9,3.5]],"p":[]},{"o":"-","h":30.9,"b":4.2,"r":[[-40.2,8.7],[-39.4,9.0],[-38.2,19.5],[-38.2,29.0],[-39.7,30.2],[-39.4,36.5],[-37.9,35.7],[-33.7,32.2],[-33.2,31.2],[-32.9,30.2],[-33.2,19.2],[-34.4,7.0],[-34.7,6.0],[-35.2,5.2],[-35.9,4.7],[-38.4,4.0],[-40.4,4.0]],"p":[]},{"o":"-","h":30.9,"b":0.0,"r":[[-39.7,30.2],[-38.2,29.0],[-38.2,19.5],[-39.4,9.0],[-40.2,8.7]],"p":[]}]};
D.vx = {"A":[1.330147,103.744575],"B":[{"o":"w368005267","h":83.7,"b":0.0,"r":[[-65.9,-57.6],[-84.4,-27.4],[41.6,54.9],[59.3,50.1],[76.1,22.9],[74.3,12.9],[63.6,5.6]],"p":[]}]};
D.imm = {"A":[1.334886,103.7468],"B":[{"o":"w33543880","h":17.7,"b":0.0,"r":[[-58.0,-122.6],[-62.8,-116.6],[-65.3,-107.6],[-100.5,-60.9],[-101.0,-52.6],[-98.8,-47.9],[-92.8,-44.9],[-106.5,-30.1],[-130.3,1.9],[-53.8,58.4],[-53.8,67.1],[-51.5,75.4],[-45.5,82.6],[51.2,157.4],[58.5,160.4],[65.5,160.9],[77.5,158.6],[84.7,151.9],[90.5,141.4],[90.5,130.1],[87.7,120.6],[82.7,115.1],[90.5,115.1],[63.2,-119.6],[60.2,-127.9],[51.7,-133.1],[44.0,-134.4],[-50.3,-126.1]],"p":[]}]};
D.jp = {"A":[1.339511,103.705765],"B":[{"o":"r21400876","h":53.4,"b":0.0,"r":[[-86.3,105.2],[-103.0,111.7],[-127.2,110.0],[-133.0,94.2],[-138.2,79.9],[-140.8,72.6],[-144.0,63.8],[-166.1,3.0],[-166.3,-8.8],[-159.6,-18.8],[-138.6,-29.5],[-80.9,-50.4],[-27.6,-69.3],[-18.7,-72.5],[-9.2,-75.9],[32.3,-90.8],[51.5,-97.7],[58.4,-100.2],[73.6,-105.9],[113.1,-120.6],[115.4,-119.7],[118.3,-118.7],[133.3,-77.0],[131.4,-76.1],[132.9,-71.9],[134.9,-72.6],[139.5,-59.8],[140.8,-56.3],[142.4,-51.9],[140.7,-51.1],[141.9,-47.3],[140.3,-46.4],[141.1,-43.5],[154.6,-49.0],[162.0,-28.1],[165.8,-30.1],[168.4,-23.9],[168.6,-22.6],[168.3,-21.3],[167.7,-20.2],[166.6,-19.5],[165.2,-19.0],[165.7,-17.6],[161.1,-12.2],[162.5,-8.7],[142.6,15.6],[130.7,34.4],[127.6,36.6],[126.9,37.9],[124.8,41.9],[128.0,44.1],[117.4,68.2],[106.6,63.8],[99.4,43.8],[83.7,49.3],[61.4,57.2],[60.3,54.1],[48.6,58.6],[50.2,62.6],[34.8,68.5],[33.3,64.1],[13.7,71.4],[11.4,65.6],[-0.7,70.0],[6.3,88.5],[-5.6,92.9],[-17.6,97.3],[-24.4,78.6],[-49.0,87.6],[-47.9,90.6],[-70.5,99.1],[-68.9,103.5],[-84.7,109.2]],"p":[{"r":[[-138.5,69.3],[-130.7,90.0],[-101.5,79.3],[-109.7,58.5]],"b":9.9,"t":53.4,"o":"w463191762"},{"r":[[-78.0,46.8],[-70.2,67.5],[-41.0,56.8],[-48.7,36.0]],"b":9.9,"t":53.4,"o":"w463191766"},{"r":[[-47.7,35.3],[-40.0,56.8],[-10.7,46.0],[-18.5,25.3]],"b":9.9,"t":53.4,"o":"w463191765"},{"r":[[-108.5,-34.5],[-100.7,-13.7],[-71.5,-24.5],[-79.2,-45.2]],"b":9.9,"t":53.4,"o":"w463191757"},{"r":[[-78.7,-45.7],[-71.0,-24.5],[-41.7,-35.2],[-49.5,-56.0]],"b":9.9,"t":53.4,"o":"w463191756"},{"r":[[-17.7,-67.7],[-10.0,-47.0],[19.3,-57.7],[12.0,-77.2],[8.3,-77.2]],"b":9.9,"t":53.4,"o":"w463191758"}]}]};
D.bw = {"A":[1.34234,103.776567],"B":[{"o":"w117450954","h":86.4,"b":0.0,"r":[[-61.1,-20.2],[-26.6,-28.0],[-27.5,-31.9],[-31.4,-48.3],[2.5,-56.2],[3.7,-51.2],[6.8,-51.9],[8.1,-46.5],[10.3,-47.0],[11.5,-42.2],[15.2,-43.1],[16.1,-39.4],[18.0,-31.3],[23.5,-32.6],[25.6,-24.0],[27.0,-17.7],[37.8,-20.2],[40.2,-10.2],[30.9,-8.2],[32.3,-0.9],[53.4,-4.9],[61.8,40.3],[36.9,44.9],[37.5,48.8],[21.3,52.1],[17.6,33.7],[-3.6,37.8],[-4.9,29.5],[-21.5,32.6],[-23.0,24.2],[-31.6,25.6],[-33.1,17.6],[-57.1,22.1],[-60.6,4.1],[-62.0,-3.3],[-63.6,-11.8],[-59.8,-12.5]],"p":[{"r":[[31.9,39.3],[32.2,11.1],[18.7,14.3],[25.4,40.8]],"b":0.0,"t":13.2,"o":"-"},{"r":[[25.4,41.1],[32.2,39.1],[32.2,10.8],[18.4,14.3]],"b":13.2,"t":86.4,"o":"-"},{"r":[[32.7,38.8],[55.2,32.8],[48.2,6.8],[32.7,10.8]],"b":0.0,"t":13.2,"o":"w464130154"},{"r":[[32.2,10.8],[32.2,39.1],[55.4,32.8],[48.2,6.6]],"b":13.2,"t":86.4,"o":"w464130154"}]}]};
D.roc = {"A":[1.304619,103.787921],"B":[{"o":"w1165661049","h":12.1,"b":0.0,"r":[[9.1,-42.4],[-7.6,-45.4],[-12.9,-20.9],[-33.9,-26.4],[-44.6,-7.9],[-26.1,5.1],[-43.4,24.6],[-18.9,48.4],[-4.1,34.1],[19.9,21.6],[56.4,-0.9],[50.9,-9.1],[27.1,-26.4]],"p":[]}]};
D.jtc = {"A":[1.331186,103.74184],"B":[{"o":"w33738028","h":106.2,"b":0.0,"r":[[9.2,45.1],[19.3,51.4],[50.3,5.7],[43.7,-2.7],[38.0,-10.8],[32.8,-21.3],[29.3,-30.5],[26.0,-41.7],[17.8,-43.1],[11.1,-44.6],[2.1,-47.0],[1.5,-44.2],[-5.9,-44.8],[-11.7,-44.3],[-17.3,-42.7],[-22.6,-40.5],[-27.4,-37.7],[-31.8,-33.7],[-36.0,-29.0],[-39.5,-24.0],[-42.0,-19.1],[-43.9,-12.8],[-44.2,-5.4],[-46.9,-3.2],[-46.4,2.8],[-44.4,10.2],[-41.1,17.9],[-36.4,24.3],[-31.8,29.1],[-23.3,34.7],[-16.1,36.5],[-2.2,45.0],[-0.7,42.8],[5.5,43.5]],"p":[{"r":[[-39.8,-12.5],[-38.5,0.3],[-33.8,10.3],[-26.0,18.0],[-8.0,24.5],[1.5,24.5],[9.2,23.3],[9.2,23.0],[-33.8,-9.2]],"b":0.0,"t":13.2,"o":"-"},{"r":[[-39.8,-12.7],[-38.5,0.3],[-33.8,10.3],[-26.0,18.0],[-17.0,21.5],[-8.0,24.5],[1.5,24.5],[9.7,23.3],[-33.8,-9.2]],"b":13.2,"t":106.2,"o":"-"},{"r":[[5.5,20.5],[16.2,5.5],[-21.8,-24.0],[-33.8,-9.2]],"b":13.2,"t":106.2,"o":"-"},{"r":[[-33.3,-9.7],[6.2,19.8],[16.2,5.5],[-22.0,-23.7]],"b":0.0,"t":13.2,"o":"-"}]}]};
D.jrl = {"A":[1.332734,103.739538],"B":[{"o":"w103751890","h":14.4,"b":0.0,"r":[[-26.1,23.7],[12.9,49.2],[35.4,14.2],[20.7,4.7],[9.9,-47.3],[-29.1,-39.1],[-18.3,11.9]],"p":[]}]};
D.saf = {"A":[1.335054,103.706178],"B":[{"o":"w95656886","h":10.5,"b":0.0,"r":[[-25.2,-25.5],[-21.7,-21.8],[-20.9,-20.8],[-19.7,-15.8],[-19.7,-14.5],[-19.9,-13.5],[-23.2,-8.5],[-23.2,1.0],[-31.9,1.0],[-33.4,2.2],[-34.7,2.2],[-38.9,2.0],[-39.7,2.0],[-40.9,1.0],[-57.7,1.0],[-58.4,30.7],[31.1,30.7],[31.1,35.5],[43.1,35.5],[43.8,-1.3],[52.6,-1.3],[52.6,-7.3],[18.6,-8.0],[19.3,-28.0],[34.8,-28.0],[35.3,-54.3],[-14.2,-54.8],[-14.2,-41.0],[-24.9,-41.0]],"p":[]}]};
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
// ---- lm50/sg50f helpers ----
// standard tower shaft with lobby, crown parapet, roof plant and aircraft lamps; s = tw50 style + {lob (lobby top), par, plant, lav}
function shaft50(B, P, y1, s){
  const yl = s.lob || 6;
  baseP(B, P, yl);
  tw50(B, P, yl, y1, s);
  if (s.par !== 0) wallP(B.p(s.parC || s.fr || s.mul), offP(P, -0.05), y1, y1 + (s.par || 1.5));
  if (s.plant !== false) plantP(B, P, y1, s.ps || 0.4, s.ph || 3.5);
  if (s.lav) lavP(B.p(LAV50), P.length > 8 ? [P[0], P[Math.floor(P.length/2)]] : P, y1 + (s.ph || 3.5));
}
// open roof frame (crown): posts round an inset of P and a top ring band
function crown50(B, P, y0, y1, col, step){
  const Q = offP(P, 0.6);
  for (const [x, z] of alongP(Q, step || 4.5)) boxP(B.p(col), 0.5, y1 - y0, 0.5, x, y0, z);
  wallP(B.p(col), Q, y1 - 1.2, y1); wallP(B.p(col), offP(Q, 0.4), y1 - 1.2, y1);
}
// residential tower: dark / light walls with balcony ledges and glass ribbons; s = {wall, gl, ledge, fh, roof}
function resT50(B, P, y0, y1, s){
  const fh = s.fh || 3.15;
  if (y0 < 0.6) foundP(B.p(FOUND50), P);
  wallP(B.p(s.wall), P, Math.max(0.3, y0), y1); capP(B.p(s.roof || ROOF50), P, y1);
  ribP(B.p(s.gl), P, Math.max(0.3, y0) + fh*0.3, y1 - 0.5, fh, fh*0.5, 0.05);
  if (s.ledge) ledgeP(B.p(s.ledge), P, Math.max(0.3, y0) + fh, y1, fh*(s.lk || 1), s.ld || 0.7, 0.22);
  if (s.fin) finsP(B.p(s.fin), P, Math.max(0.3, y0) + fh, y1, s.fb || 7, 0.6, 0.35);
  wallP(B.p(s.wall), offP(P, -0.1), y1, y1 + (s.par || 2.2));
}
// a gopuram-like stepped tower (tiers of shrinking blocks with cornice bands, barrel top with finials) on a rectangle a x b (half sizes)
function gopuram50(B, cx, cz, a, b, y0, h, n, ang, W, T, FIN){
  const f = frame(cx, cz, ang || 0), th = h*0.82/n;
  let ya = y0, A = a, Bb = b;
  for (let i = 0; i < n; i++){
    bxF(B.p(W), f, -A, A, ya, ya + th*0.72, -Bb, Bb);
    bxF(B.p(T), f, -A - 0.25, A + 0.25, ya + th*0.72, ya + th, -Bb - 0.25, Bb + 0.25);
    for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) bxF(B.p(T), f, k*A*0.38 - 0.25, k*A*0.38 + 0.25, ya + th, ya + th*1.25, s*Bb*0.8 - 0.25, s*Bb*0.8 + 0.25);
    ya += th; A *= 0.84; Bb *= 0.8;
  }
  // barrel vault top (shala) along u
  const hr = h*0.18, nn = 6; for (let i = 0; i < nn; i++){ const a0 = PI*i/nn, a1 = PI*(i + 1)/nn;
    quadP(B.p(T), f(-A, ya + Math.sin(a0)*hr, -Math.cos(a0)*Bb), f(A, ya + Math.sin(a0)*hr, -Math.cos(a0)*Bb), f(A, ya + Math.sin(a1)*hr, -Math.cos(a1)*Bb), f(-A, ya + Math.sin(a1)*hr, -Math.cos(a1)*Bb)); }
  for (let k = -2; k <= 2; k++){ const p = f(k*A*0.4, ya + hr, 0); latheP(B.p(FIN), [[0.25, p[1]], [0.3, p[1] + 0.5], [0.05, p[1] + 1.3]], p[0], p[2], 6); }
  return ya + hr;
}
// low pitched roof (hip) over a plan rectangle in frame f
const hip50 = (o, f, u0, u1, v0, v1, y, h, ov) => hipF(o, f, u0, u1, v0, v1, y, h, ov || 0.8);
// plan polygon reduced to its oriented bounding rectangle: returns {f, u0, u1, v0, v1, ang} (angle of its longest edge)
function obb50(P){ let best = 0, bi = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > best){ best = L; bi = i; } }
  const ang = edgeAng(P, bi), c = pcen(P), X = uvBox([P], c[0], c[1], ang); X.ang = ang; return X; }
// ================= Alexandra, Labrador, Telok Blangah, Queenstown and Redhill (medium detail) =================

// ---- Labrador Tower, Pasir Panjang Road (sglabradortower): 183 m, 34 floors, 2024 (Wikipedia list). Plan: OSM w1180610989 "Labrador Tower"
// (a 61 x 40 m rectangle; the app's 52.7 m top is the old data). Estimates: lobby height, storey rhythm (34 floors in ~165 m of shaft),
// the vertical fin rhythm, the open crown frame. Night: lit windows + crown.
{
const C0 = pcen(D.lt.B[0].r), [M] = PD('lt', C0);
K50('sglabradortower', '拉柏多大厦', 'Labrador Tower', D.lt.A, C0, {r:rOf([M.r]) + 2, h:183, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const GL = GLs('#4d6573', 4.8, 2.6), FR = STs('#d9dde0', 0.6), MUL = STs('#c8cdd1', 0.55);
  shaft50(B, P, 172, {sty:'fin', gl:GL, fr:FR, mul:MUL, fh:4.8, bay:3.0, fd:0.7, fw:0.3, lob:12, par:0, plant:false});
  // double-height lobby glazing with a canopy
  lobby50(B, P, 0.3, 12, 0.8); bandAtP(B.p(FR), P, 11.4, 1.2, 0.2);
  // crown: open frame round a set-back plant storey
  crown50(B, P, 172, 183, FR, 3.0); blkP(B, scP(P, 0.6), 172, 179, MECH50, ROOF50);
  lavP(B.p(LAV50), P, 183.2);
  B.flush(g); return g; }});
}

// ---- Commonwealth Towers, 1 Commonwealth Lane (sgcwtowers + sgcwtowers_b): Tower A / Tower B, 161 m, 43 floors, 2017 (Wikipedia list).
// Plans: the unnamed OSM ways w655200036 and w655200035 (both residential condominium, 43 levels, building:colour #3C3C40, concrete) inside
// the OSM landuse w419641155 "Commonwealth Towers" - anchor confirmed; the app splits each tower into pieces (top 143.1 m). One key per tower
// (66 m apart) so neither hull covers the ground between. Estimates: balcony ledges, glass ribbons, crown screen. Night: lit windows.
{
const C0 = pcen(D.cw.B[0].r), L = PD('cw', C0);
for (const [i, key, def] of [[0, 'sgcwtowers', {}], [1, 'sgcwtowers_b', {label:false}]]){
  const P0 = L[i].r, C1 = pcen(P0), P = shP(P0, C1[0], C1[1]), C = [C0[0] + C1[0], C0[1] + C1[1]];
  K50(key, '联邦大厦', 'Commonwealth Towers', D.cw.A, C, Object.assign({r:rOf([P]) + 2, h:161, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
    const g = new THREE.Group(), B = mkB();
    const W = STs('#45464b', 0.35), GL = GLs('#2c3640', 3.5, 1.8), LED = STs('#5a5c61', 0.4);
    baseP(B, P, 7);
    resT50(B, P, 7, 156, {wall:W, gl:GL, ledge:LED, fh:3.47, ld:0.9});
    // crown: a taller screen wall round the roof plant
    wallP(B.p(LED), offP(P, 0.8), 156, 161); plantP(B, P, 156, 0.4, 3.5); lavP(B.p(LAV50), [P[0], P[12]], 161.2);
    B.flush(g); return g; }}, def));
}
}

// ---- The Alkaff Mansion, Telok Blangah Green (sgalkaffmansion): early-20th-century colonial bungalow, built around 1918 (Wikipedia: "around
// 1918"; conserved 2005; turrets and terrace kept). Plan: OSM w54032319. The satellite view shows terracotta tiled hip roofs over a main block
// and a rounded / polygonal bay on its south side, and a lower flat-roofed service wing on the north-east. Estimates: two storeys, wall and
// eaves heights, the arcaded verandah rhythm, the turret form. Night: warm floodlight.
{
const C0 = pcen(D.akm.B[0].r), [M] = PD('akm', C0);
K50('sgalkaffmansion', '阿卡夫大厦', 'The Alkaff Mansion', D.akm.A, C0, {r:rOf([M.r]) + 2, h:14, lt:{m:0, c:'#fff0d8', k:0.6, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f1ece0', 0.6), TR = STs('#d9cfbd', 0.5), RF = {c:'#a5543a', m:0, lk:0.25}, GL = GLs('#3b3a34', 3.6, 1.6), DK = STs('#6b5a48', 0.3);
  // main block (west part of the plan) and the service wing (north-east)
  const MAIN = shP([[-27.7, -6.2], [-28.4, 2.8], [-19.4, 3.3], [-19.4, 17], [-6.2, 20.5], [-0.4, 16.5], [0.8, 4], [0.9, -5.3]], C0[0], C0[1]);
  const WING = shP([[11.6, -19.7], [28.3, -19.2], [27.1, -6.7], [21.8, -7.2], [21.0, -3.7], [10.3, -5]], C0[0], C0[1]);
  const TER = shP([[0.9, -5.3], [10.3, -5], [21.0, -3.7], [18.8, 5.8], [0.8, 4]], C0[0], C0[1]);
  foundP(B.p(FOUND50), MAIN); foundP(B.p(FOUND50), WING); foundP(B.p(FOUND50), TER);
  wallP(B.p(W), MAIN, 0.3, 8.6); capP(B.p(W), MAIN, 8.6);
  bandAtP(B.p(TR), MAIN, 4.1, 0.45, 0.15); bandAtP(B.p(TR), MAIN, 0.3, 0.8, 0.12);
  // arcaded verandah: round arches on both storeys, every ~3.2 m
  for (const e of edgesF(MAIN)){ if (e.L < 3) continue; const n = Math.max(1, Math.round(e.L/3.2)), bw = e.L/n;
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*bw; shapeP(B.p(DK), mv(rArchO(bw*0.32, 3.0, 6), u, 0.6), e.F, 0.05); shapeP(B.p(GL), mv(rArchO(bw*0.3, 2.8, 6), u, 4.8), e.F, 0.05); } }
  // hip roof over the main block's west rectangle and a polygonal bay with a pyramidal roof on the south side
  const X = obb50(shP([[-27.7, -6.2], [-28.4, 2.8], [0.8, 4], [0.9, -5.3]], C0[0], C0[1])); hip50(B.p(RF), X.f, X.u0, X.u1, X.v0, X.v1, 8.6, 4.2, 1.0);
  const Y = obb50(shP([[-19.4, 3.3], [-19.4, 17], [-0.4, 16.5], [0.8, 4]], C0[0], C0[1])); hip50(B.p(RF), Y.f, Y.u0, Y.u1, Y.v0, Y.v1, 8.6, 4.0, 0.9);
  const tc = [-9 - C0[0], 11 - C0[1]], TUR = ringPts(tc[0], tc[1], 6.4, 8, PI/8);
  wallP(B.p(W), TUR, 0.3, 9.2); capP(B.p(W), TUR, 9.2); bandAtP(B.p(TR), TUR, 4.1, 0.45, 0.15);
  for (const e of edgesF(TUR)) { shapeP(B.p(DK), mv(rArchO(1.2, 3.0, 6), e.L/2, 0.6), e.F, 0.05); shapeP(B.p(GL), mv(rArchO(1.1, 2.8, 6), e.L/2, 4.9), e.F, 0.05); }
  latheP(B.p(RF), [[7.6, 9.2], [0.05, 14.0]], tc[0], tc[1], 8, PI/8);
  // north-east service wing: single storey, flat roof with parapet; terrace platform with a balustrade between
  wallP(B.p(W), WING, 0.3, 4.6); capP(B.p(ROOF50), WING, 4.6); wallP(B.p(TR), offP(WING, -0.1), 4.6, 5.4);
  winP(B, WING, 0.9, 4.2, 4.0, 3.2, 1.4, 2.0, GL, {minL:3});
  wallP(B.p(TR), TER, 0.3, 1.2); capP(B.p(STs('#c9bfae', 0.4)), TER, 1.2); wallP(B.p(W), offP(TER, 0.15), 1.2, 2.1);
  B.flush(g); return g; }});
}

// ---- Sri Ruthra Kaliamman Temple, 100 Depot Road (sgsriruthra): Dravidian-style Hindu temple; present building begun 27 Oct 1980 and
// consecrated 11 Sept 1983, with a separate four-storey annex (Wikipedia). Plan: OSM w453483296 (30.5 x 14.7 m). The satellite view shows a flat
// roof with a sculpted tower (vimana) over the west end and a sculpted entrance tower on the Depot Road (east) side. The annex (OSM w453483301)
// is left to the app. Estimates: wall height, the tiers and heights of both towers, colours. Night: warm floodlight. No figures or text.
{
const C0 = pcen(D.srt.B[0].r), [M] = PD('srt', C0);
K50('sgsriruthra', '斯里鲁特拉卡里阿曼庙', 'Sri Ruthra Kaliamman Temple', D.srt.A, C0, {r:rOf([M.r]) + 2, h:16, lt:{m:0, c:'#ffe9c8', k:0.65, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const W = STs('#efe4cf', 0.55), T = STs('#d8b98a', 0.5), RD = STs('#a8473a', 0.35), FIN = {c:'#c9a24a', m:0, lk:0.6}, DR = STs('#5a3f2a', 0.3);
  foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, 6.5); capP(B.p(ROOF50), P, 6.5);
  // parapet with small pavilion-like merlons, red and white bands
  bandAtP(B.p(RD), P, 0.3, 0.9, 0.1); bandAtP(B.p(T), P, 5.6, 0.5, 0.15);
  for (const [x, z, a] of alongP(P, 2.2)) boxP(B.p(T), 0.7, 1.0, 0.7, x, 6.5, z, -a);
  const ang = edgeAng(P, 0), X = uvBox([P], 0, 0, ang), f = X.f;
  // doors along the long faces, main door on the east end
  for (const e of edgesF(P)) if (e.L > 20) for (let k = 1; k < 6; k++) shapeP(B.p(DR), rectO(k*e.L/6 - 0.7, k*e.L/6 + 0.7, 0.8, 3.4), e.F, 0.06);
  // entrance tower (east end) and the vimana over the sanctum (west end)
  const ue = X.u1 - 3.2, uw = X.u0 + 4.2, pe = f.P(ue, 0), pw = f.P(uw, 0);
  gopuram50(B, pe[0], pe[1], 2.6, 4.2, 6.5, 9.0, 4, ang + HP, W, T, FIN);
  gopuram50(B, pw[0], pw[1], 2.6, 2.6, 6.5, 7.0, 3, ang, W, T, FIN);
  B.flush(g); return g; }});
}

// ---- Artra, 1 Alexandra View (sgartra): 154 m, 44 floors, 2021 (Wikipedia list). Anchor confirmed: the unnamed OSM building w1114929421
// (2-storey retail podium, 6.4 m) and the tower w1114929420 (OSM part 43 levels from min_height 12) both lie in the OSM landuse w655288883
// "ARTRA", next to Redhill MRT. Estimates: podium / tower storey rhythm (44 floors in 142 m above the 12 m podium), balcony ledges, fins,
// crown. Night: lit windows.
{
const C0 = pcen(D.art.B[1].r), [POD, TW] = PD('art', C0);
K50('sgartra', 'Artra', 'Artra', D.art.A, C0, {r:rOf([POD.r, TW.r]) + 2, h:154, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e7e5df', 0.55), GL = GLs('#344652', 3.2, 2.0), LED = STs('#f2f1ec', 0.55), FIN = STs('#b9b5ab', 0.45), GLp = GLs('#3e5560', 3.6, 2.6);
  // podium: shops at the ground, a glass upper storey
  foundP(B.p(FOUND50), POD.r); shopP(B, POD.r, 3.6, 0.6, 3.6, 1.5); wallP(B.p(GLp), POD.r, 3.9, 6.4); capP(B.p(GRN50), POD.r, 6.4); bandAtP(B.p(W), POD.r, 6.0, 0.8, 0.1);
  // tower parts: the shaft (12 m - top) on its supports
  for (const q of TW.p){ if (q.b < 1) { foundP(B.p(FOUND50), q.r); wallP(B.p(W), q.r, 0.3, 12); capP(B.p(ROOF50), q.r, 12); continue; }
    const P = q.r; capDn(B.p(W), P, 12);
    resT50(B, P, 12, 149, {wall:W, gl:GL, ledge:LED, fh:3.13, ld:1.0, fin:FIN, fb:6.5});
    wallP(B.p(FIN), offP(P, 0.6), 149, 154); plantP(B, P, 149, 0.4, 3.0); lavP(B.p(LAV50), [P[0], P[9]], 154.2); }
  B.flush(g); return g; }});
}

// ---- Echelon, 95 Alexandra Road (sgechelon): Echelon Tower 1 / 2, 155 m, 42 floors, 2016 (Wikipedia list). Anchor: the unnamed OSM building
// w595428348 (app 38.3 m) between the two towers w425238611 and w595428349 (glass parts, building:colour #393A4A, 42 levels + a 43rd crown
// level), all in the OSM landuse w425238612 "Echelon" - anchor confirmed. The app piece between the towers (43.6 m, no OSM match) lies under the
// hull and is rebuilt plainly at its data height. Estimates: storey rhythm, ledges, crown, the middle block's facade. Night: lit windows.
{
const C0 = pcen(D.ech.B[0].r), [MID, T1, T2, X1] = PD('ech', C0);
K50('sgechelon', 'Echelon', 'Echelon', D.ech.A, C0, {r:rOf([MID.r, T1.r, T2.r, X1.r]) + 2, h:155, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#39404c', 3.5, 2.2), FR = STs('#5b6068', 0.4), LED = STs('#cfd0cc', 0.5), W = STs('#d8d6cf', 0.5);
  for (const T of [T1, T2]){
    const S = T.p.filter(q => q.t > 100 && q.b < 1)[0], CR = T.p.filter(q => q.b > 100)[0], P = (S || T).r;
    baseP(B, P, 7); resT50(B, P, 7, 150, {wall:FR, gl:GL, ledge:LED, fh:3.4, ld:0.8});
    if (CR){ wallP(B.p(GL), CR.r, 150, 155); capP(B.p(ROOF50), CR.r, 155); wallP(B.p(FR), offP(CR.r, -0.1), 155, 156.4); }
    lavP(B.p(LAV50), [P[0], P[7]], 156.5);
  }
  // the middle block and the rebuilt piece: plain residential slabs at their data heights
  for (const [Q, h] of [[MID.r, MID.h], [X1.r, X1.h]]){ foundP(B.p(FOUND50), Q); slab50(B, Q, 0.3, h, {wall:W, gl:GLs('#3e4b54', 3.2, 2.0), ledge:LED, fh:3.2}); }
  B.flush(g); return g; }});
}

// ---- ABC Brickworks Market & Food Centre, 6 Jalan Bukit Merah (sgabcmarket): OSM w52981440 (1 level; app 4.1 m). Estimates: the open sides,
// column grid, the double-pitched roof with a raised clerestory ridge (typical of the hawker centres of its era - form not verified).
// Night: warm interior glow.
{
const C0 = pcen(D.abc.B[0].r), [M] = PD('abc', C0);
K50('sgabcmarket', 'ABC红砖巴刹', 'ABC Brickworks Market & Food Centre', D.abc.A, C0, {r:rOf([M.r]) + 3, h:9, lt:{m:0, c:'#ffe6b8', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const COL = STs('#d9d2c2', 0.5), RF = {c:'#8f877c', m:0, lk:0.3}, RF2 = {c:'#b9a27f', m:0, lk:0.3}, IN = {c:'#4a4740', m:0, glow:'#ffd9a0', gk:0.6}, FL = STs('#bdb5a7', 0.4);
  foundP(B.p(FOUND50), P); capP(B.p(FL), P, 0.35);
  const X = obb50(P), f = X.f;
  // columns on a grid, a low back-of-house core along the long axis
  for (let u = X.u0 + 2; u <= X.u1 - 1.9; u += 6) for (let v = X.v0 + 2; v <= X.v1 - 1.9; v += 6){ const p = f.P(u, v); if (inPolyS(P, p[0], p[1])) boxP(B.p(COL), 0.5, 4.6, 0.5, p[0], 0.3, p[1], -X.ang); }
  bxF(B.p(IN), f, X.u0 + 6, X.u1 - 6, 0.3, 3.2, -2.5, 2.5);
  // roof: double-pitched over the whole rectangle (clipped to the plan by eaves), clerestory along the ridge
  hipF(B.p(RF), f, X.u0, X.u1, X.v0, X.v1, 4.6, 2.4, 0.9, true);
  bxF(B.p(IN), f, X.u0 + 1, X.u1 - 1, 7.0, 7.9, -1.6, 1.6); hipF(B.p(RF2), f, X.u0 + 1, X.u1 - 1, -1.6, 1.6, 7.9, 0.8, 0.5, true);
  B.flush(g); return g; }});
}
}
