// ===== lm50/sg50g: Singapore - Bishan, Ang Mo Kio, Thomson, Yishun, Sembawang, Seletar, Woodlands, Choa Chu Kang and Bukit Panjang (City Brush lm50, real Singapore 1:1)
// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50g.json (+ corrected refs and cached OSM ways, see 05_data.js).
// Only LANDMARKS and SG_PLACES are touched; helpers live inside this block (shared kit copied from lm50/sg50f).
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
// ---- footprints from R/lm50/ref_sg50g.json + SC/lm50/sg50g/ref_sg50g_1..4.json (corrected anchors: Woodlands Checkpoint, Woodlands Stadium,
// Woodlands Health Campus, Republic Polytechnic) + cached OSM ways (local m round the ref anchor A, +x east, +z south; entries with h 0 are OSM outlines)
// B[i] = {o: OSM id, h: app top, b: app base, r: ring, p: parts [{r, b, t, o}]}; X = app buildings under the key's hull, rebuilt plainly
const D = {};
D.sky = {"A":[1.352545,103.851712],"B":[{"o":"w672730543","h":116.1,"b":0.0,"r":[[-16.9,-31.2],[-10.7,-29.9],[-4.3,-28.6],[-4.8,-26.4],[1.2,-25.2],[6.8,-24.0],[4.3,-12.4],[6.2,-12.0],[37.1,-5.4],[35.0,4.1],[24.4,1.8],[22.9,8.8],[32.9,10.9],[30.9,20.3],[27.9,19.6],[21.6,18.3],[0.6,13.8],[-1.6,13.4],[-3.6,22.9],[-4.0,24.9],[-9.6,23.7],[-15.8,22.4],[-16.3,24.8],[-22.5,23.5],[-22.0,21.1],[-27.9,19.8],[-27.5,17.9],[-25.9,10.4],[-25.3,7.9],[-22.9,-3.4],[-17.9,-2.3],[-17.4,-4.6],[-22.4,-5.7],[-20.0,-16.9],[-19.4,-19.4],[-17.8,-27.0]],"p":[{"r":[[-25.2,7.8],[-27.7,17.8],[-21.7,19.0],[-22.2,23.3],[-16.2,25.0],[-15.7,20.3],[-9.2,22.0],[-9.7,23.8],[-3.7,25.0],[-0.7,10.8],[-7.2,9.5],[-8.0,12.0],[-11.0,10.8],[-10.2,9.0],[-14.5,7.8],[-15.0,10.3]],"b":6.6,"t":10.5,"o":"w1025757349"},{"r":[[0.5,13.8],[30.8,20.3],[32.8,10.8],[23.0,9.0],[24.3,1.8],[35.0,4.3],[36.8,-5.2],[6.5,-11.7]],"b":0.0,"t":116.1,"o":"w1025757359"},{"r":[[-11.5,-25.5],[-18.0,-27.2],[-19.2,-19.5],[-9.2,-17.2],[-9.7,-14.7],[-7.2,-14.2],[-9.7,-3.0],[-17.5,-4.7],[-18.0,-2.2],[-10.2,-0.5],[-12.0,8.3],[-14.5,7.8],[-15.7,12.5],[-25.7,10.8],[-27.7,17.8],[-3.7,23.3],[-0.7,10.8],[-7.2,9.5],[-8.0,12.0],[-11.0,10.8],[-9.2,2.5],[-6.2,3.0],[-5.5,0.0],[3.5,1.8],[3.5,0.0],[-5.0,-1.7],[-4.2,-4.7],[-7.2,-5.2],[-5.5,-13.5],[-2.5,-13.0],[-3.2,-11.7],[4.0,-10.0],[7.0,-24.2],[-11.0,-27.7]],"b":3.3,"t":7.2,"o":"w1025757352"},{"r":[[-15.7,12.5],[-25.7,10.8],[-27.7,19.5],[-3.7,25.0],[-1.2,13.0],[-8.0,12.0],[-8.0,13.8],[-11.0,12.5],[-9.2,2.5],[-6.2,3.0],[-5.5,0.0],[3.5,1.8],[3.5,0.0],[-5.0,-1.7],[-4.2,-4.7],[-7.2,-5.2],[-5.0,-16.0],[-2.0,-15.2],[-2.5,-13.5],[4.0,-12.5],[7.0,-24.2],[-5.0,-26.7],[-4.2,-28.5],[-17.0,-31.5],[-19.2,-19.5],[-9.2,-17.2],[-9.7,-14.7],[-7.2,-14.2],[-9.7,-3.0],[-17.5,-4.7],[-18.0,-2.2],[-10.2,-0.5],[-12.7,10.8],[-15.0,10.3]],"b":0.0,"t":3.9,"o":"w1025757353"},{"r":[[-20.0,-17.2],[-5.5,-13.5],[-5.0,-16.0],[-2.0,-15.2],[-2.5,-13.5],[4.0,-12.5],[7.0,-24.2],[1.0,-25.5],[0.5,-23.0],[-5.5,-24.2],[-4.2,-28.5],[-11.0,-30.2],[-11.5,-25.5],[-18.0,-27.2]],"b":6.6,"t":10.5,"o":"w1025757351"}]},{"o":"w672730542","h":133.0,"b":0.0,"r":[[5.3,67.8],[61.3,80.0],[63.8,70.5],[53.0,68.3],[54.3,61.8],[65.0,64.0],[67.3,53.5],[10.5,41.5]],"p":[]},{"o":"w1025757357","h":126.0,"b":0.0,"r":[[27.9,19.6],[21.6,18.3],[16.3,42.8],[22.6,44.2]],"p":[{"r":[[16.5,42.5],[22.3,44.0],[27.8,19.8],[21.3,18.8]],"b":0.0,"t":42.9,"o":"w1025757356"},{"r":[[21.3,18.5],[16.5,42.8],[22.5,44.0],[28.0,19.5]],"b":82.5,"t":86.4,"o":"w1025757356"},{"r":[[21.3,18.5],[16.5,42.8],[22.5,44.0],[28.0,19.5]],"b":122.1,"t":126.0,"o":"w1025757356"},{"r":[[16.5,42.8],[22.5,44.0],[28.0,19.5],[21.3,18.5]],"b":42.9,"t":46.8,"o":"w1025757356"}]}]};
D.j8 = {"A":[1.350592,103.848692],"B":[{"o":"w620515713","h":36.9,"b":0.0,"r":[[-10.6,68.7],[-43.4,61.3],[-43.2,60.5],[-43.0,59.5],[-61.8,55.3],[-51.0,8.0],[-32.3,12.2],[-31.1,6.8],[-28.3,-5.6],[-19.6,-43.5],[-14.3,-67.1],[14.0,-60.7],[15.5,-67.3],[54.7,-58.4],[40.0,6.2],[39.3,9.5],[37.5,17.4],[30.1,49.7],[26.0,48.7],[21.0,47.5],[-4.5,41.9],[-6.7,51.6]],"p":[{"r":[[0.4,18.3],[-4.4,40.8],[29.1,48.5],[36.9,12.3],[16.6,7.5]],"b":13.2,"t":36.9,"o":"w103290794"},{"r":[[30.4,49.8],[54.9,-58.2],[15.4,-67.0],[14.1,-60.5],[-14.4,-67.0],[-32.4,12.3],[-50.9,8.3],[-61.6,55.0],[-43.1,59.3],[-43.1,61.0],[-10.4,68.8],[-4.4,42.0]],"b":0.0,"t":13.8,"o":"w741897577"}]}],"X":[{"o":"-","h":4.4,"b":0.0,"r":[[19.9,53.0],[24.9,54.3],[26.1,48.5],[21.4,47.3]]},{"o":"-","h":9.8,"b":0.0,"r":[[40.9,17.8],[43.1,7.3],[39.9,6.5],[37.4,17.0]]}]};
D.amk = {"A":[1.369401,103.848414],"B":[{"o":"w153136696","h":17.7,"b":0.0,"r":[[56.6,-49.7],[62.1,-38.2],[70.3,-25.7],[70.6,-23.9],[70.1,-16.7],[69.8,-15.7],[69.1,-14.7],[64.3,-11.9],[53.1,-8.9],[7.1,-2.2],[-13.2,-0.9],[-14.2,-0.9],[-24.2,-3.9],[-25.2,-4.4],[-25.9,-5.4],[-38.9,-35.9],[-58.2,-33.7],[-55.7,-13.7],[-108.9,-7.7],[-104.7,22.1],[-84.4,19.6],[-82.7,33.8],[-36.2,38.6],[-5.7,41.1],[28.3,39.3],[76.1,34.6],[73.1,27.3],[80.8,23.3],[84.6,19.6],[86.8,13.1],[87.6,6.6],[92.8,0.1],[62.3,-50.4]],"p":[]},{"o":"-","h":17.7,"b":0.0,"r":[[-27.2,-21.4],[-21.4,-8.7],[-13.2,-5.9],[6.3,-7.2],[52.1,-13.9],[62.6,-16.9],[65.1,-18.4],[65.3,-23.4],[58.6,-34.2]],"p":[]},{"o":"-","h":17.7,"b":4.2,"r":[[51.1,-48.7],[55.8,-38.9],[-29.2,-26.4],[-33.7,-36.4],[-38.9,-35.9],[-25.9,-5.4],[-25.2,-4.4],[-24.2,-3.9],[-13.2,-0.9],[7.1,-2.2],[53.1,-8.9],[64.3,-11.9],[69.1,-14.7],[69.8,-15.7],[70.1,-16.7],[70.6,-24.9],[62.1,-38.2],[56.6,-49.7]],"p":[]},{"o":"-","h":17.7,"b":0.0,"r":[[-33.7,-36.4],[-29.2,-26.4],[55.8,-38.9],[51.1,-48.7]],"p":[]}]};
D.ck = {"A":[1.4461,103.769],"B":[{"o":"-","h":16.2,"b":0.0,"r":[[-22.7,91.3],[-21.2,89.5],[-15.9,75.5],[-8.2,78.5],[-4.7,75.0],[0.3,63.0],[0.6,63.0],[0.6,62.8],[15.6,24.3],[16.3,23.3],[17.6,22.5],[23.6,5.5],[15.1,2.5],[16.8,-3.5],[9.1,-6.5],[13.8,-19.5],[-0.2,-25.0],[-15.4,6.8],[-40.2,63.5],[-41.9,85.5],[-42.2,86.8],[-28.4,92.0],[-27.2,89.0]],"p":[]},{"o":"-","h":16.2,"b":5.0,"r":[[-42.2,86.8],[-41.9,85.5],[-40.2,63.5],[-15.4,6.8],[-0.2,-25.0],[-6.9,-27.7],[-8.7,-24.2],[-13.2,-26.0],[-26.4,1.8],[-51.7,59.5],[-52.2,61.5],[-53.9,82.5]],"p":[]},{"o":"-","h":16.2,"b":5.0,"r":[[5.8,65.3],[5.8,65.0],[11.8,49.8],[20.6,26.3],[16.8,24.5],[17.6,22.5],[16.3,23.3],[15.6,24.3],[0.6,63.0]],"p":[]},{"o":"-","h":16.2,"b":0.0,"r":[[-53.9,82.5],[-52.2,61.5],[-51.7,59.5],[-26.4,1.8],[-13.2,-26.0],[-14.2,-26.5],[-18.2,-30.7],[-26.2,-35.5],[-30.2,-36.0],[-40.4,-36.0],[-42.7,-37.0],[-84.2,70.5],[-80.9,71.8],[-78.7,76.5],[-74.9,79.5],[-66.2,82.0],[-60.2,82.0],[-58.2,80.8]],"p":[]},{"o":"w545052049","h":4.6,"b":0.0,"r":[[31.1,-103.2],[22.1,-85.5],[20.3,-83.5],[-1.7,-29.0],[10.3,-23.5],[11.6,-20.7],[13.8,-19.5],[33.6,-68.7],[37.8,-68.0],[39.6,-71.0],[39.6,-74.5],[37.3,-77.0],[45.6,-97.7]],"p":[]},{"o":"-","h":11.0,"b":0.0,"r":[[-31.4,-43.7],[-21.2,-40.2],[-21.9,-37.7],[-19.4,-37.2],[-17.7,-43.2],[-14.7,-42.5],[2.1,-90.5],[-12.9,-96.0]],"p":[]},{"o":"-","h":16.2,"b":5.0,"r":[[-84.2,70.5],[-42.7,-37.0],[-46.4,-38.5],[-45.2,-43.2],[-52.4,-46.0],[-95.7,66.3]],"p":[]},{"o":"w450538618","h":3.6,"b":0.0,"r":[[71.1,69.8],[72.3,66.3],[83.8,34.0],[85.3,31.8],[87.3,29.8],[89.6,28.3],[91.8,27.5],[94.3,27.3],[95.6,27.5],[95.1,26.8],[94.6,24.5],[94.8,22.0],[100.3,7.3],[101.6,5.3],[103.6,4.0],[104.6,3.8],[123.1,-44.0],[129.3,-61.5],[130.8,-64.2],[132.1,-67.5],[126.1,-69.7],[127.6,-73.7],[123.6,-77.5],[122.3,-79.5],[122.1,-81.7],[122.3,-84.0],[125.3,-90.7],[107.1,-97.7],[58.1,26.3],[51.6,23.8],[99.8,-100.0],[73.6,-110.2],[20.6,26.3],[6.1,65.3],[31.8,74.3],[21.8,101.0],[28.8,103.3],[39.1,76.5],[64.1,86.0],[70.6,69.5]],"p":[]},{"o":"-","h":16.2,"b":5.0,"r":[[-4.7,75.0],[-8.2,78.5],[-6.4,79.0]],"p":[]},{"o":"-","h":16.2,"b":0.0,"r":[[-86.4,-41.0],[-88.7,-40.0],[-94.7,-24.7],[-95.7,-25.2],[-117.9,30.8],[-102.4,37.0],[-111.4,60.5],[-95.7,66.3],[-52.4,-46.0],[-65.4,-51.0],[-70.2,-39.5],[-73.2,-40.7],[-75.7,-33.7],[-82.2,-36.0],[-80.9,-39.0]],"p":[]},{"o":"w450538609","h":4.7,"b":0.0,"r":[[-34.9,-129.2],[-65.4,-51.0],[-51.2,-45.5],[-20.2,-123.2]],"p":[]},{"o":"-","h":5.7,"b":0.0,"r":[[-92.4,-42.5],[-101.2,-45.5],[-105.4,-33.7],[-97.2,-30.7]],"p":[]},{"o":"-","h":16.2,"b":5.0,"r":[[-117.9,30.8],[-95.7,-25.2],[-99.4,-26.5],[-121.7,29.3]],"p":[]},{"o":"-","h":4.4,"b":0.0,"r":[[-112.4,-47.5],[-113.4,-49.2],[-113.9,-51.7],[-115.7,-50.2],[-117.9,-49.0],[-116.7,-46.7],[-112.7,-47.2]],"p":[]},{"o":"-","h":4.4,"b":0.0,"r":[[-104.2,-81.0],[-107.4,-78.2],[-110.9,-69.5],[-110.2,-69.0],[-108.4,-67.0],[-107.9,-64.7],[-107.9,-64.2],[-105.9,-65.5],[-104.4,-66.0],[-99.4,-79.2]],"p":[]},{"o":"-","h":4.4,"b":0.0,"r":[[-123.4,-45.7],[-126.4,-43.7],[-128.9,-43.0],[-131.7,-43.2],[-135.4,-34.2],[-128.7,-32.0]],"p":[]},{"o":"w450538607","h":14.8,"b":0.0,"r":[[-149.9,-40.2],[-150.4,-36.0],[-151.2,-33.7],[-190.7,39.8],[-208.9,83.0],[-219.7,126.8],[-220.2,127.8],[-201.7,134.8],[-157.4,23.8],[-150.9,25.5],[-194.9,137.8],[-172.4,146.0],[-170.4,147.8],[-121.7,29.3],[-99.4,-26.5],[-126.4,-37.2],[-128.7,-32.0]],"p":[]},{"o":"-","h":14.8,"b":0.0,"r":[[-189.4,3.5],[-171.7,-29.0],[-172.9,-29.5],[-185.4,-6.5]],"p":[]},{"o":"-","h":14.8,"b":5.0,"r":[[-171.7,-29.0],[-189.4,3.5],[-228.9,104.0],[-229.7,124.0],[-220.2,127.8],[-219.7,126.8],[-208.9,83.0],[-190.7,39.8],[-151.2,-33.7],[-150.4,-36.0],[-149.9,-40.2],[-160.4,-44.2],[-168.7,-27.7]],"p":[]},{"o":"w450538613","h":3.6,"b":0.0,"r":[[-111.4,60.5],[-142.4,140.0],[-122.7,147.3],[-92.4,67.8]],"p":[]},{"o":"w450538614","h":15.8,"b":0.0,"r":[[-80.9,71.8],[-84.7,80.8],[-81.7,82.0],[-94.2,115.8],[-75.7,122.8],[-60.2,82.0],[-66.2,82.0],[-74.9,79.5],[-78.7,76.5]],"p":[]}]};
D.ck2 = {"A":[1.4461,103.769],"B":[{"o":"-","h":11.8,"b":0.0,"r":[[-11.9,104.5],[-5.2,101.5],[-9.9,99.8]],"p":[]},{"o":"-","h":11.8,"b":0.0,"r":[[-35.4,142.3],[-21.4,110.5],[-20.2,108.8],[-18.4,107.5],[-13.7,105.3],[-20.2,102.8]],"p":[]},{"o":"-","h":11.8,"b":5.0,"r":[[-11.9,154.5],[-10.7,152.8],[6.6,111.5],[5.6,111.0],[8.1,106.3],[-5.2,101.5],[-11.9,104.5],[-12.4,105.8],[-13.7,105.3],[-18.4,107.5],[-20.2,108.8],[-21.4,110.5],[-36.7,145.5]],"p":[]},{"o":"-","h":11.8,"b":0.0,"r":[[45.3,120.0],[47.3,126.5],[49.8,121.8]],"p":[]},{"o":"-","h":11.8,"b":0.0,"r":[[-7.9,161.5],[7.6,166.5],[9.1,163.3],[11.6,164.3],[11.3,162.8],[11.8,160.5],[30.1,120.0],[26.6,118.8],[25.3,114.5],[24.1,112.8],[25.8,108.0],[18.1,105.0],[16.3,110.5],[12.8,111.5],[11.1,113.5],[6.6,111.5],[-10.7,152.8],[-11.9,154.5],[-5.7,156.8]],"p":[]},{"o":"-","h":11.8,"b":5.0,"r":[[24.6,169.3],[26.3,165.3],[24.8,169.5],[39.1,175.0],[55.8,130.0],[47.8,126.8],[47.6,127.3],[45.3,120.0],[37.8,117.0],[33.6,115.8],[31.3,120.5],[30.1,120.0],[11.8,160.5],[11.3,162.8],[11.6,164.3]],"p":[]},{"o":"w450538615","h":4.5,"b":0.0,"r":[[-103.7,239.0],[-98.2,240.8],[-69.7,168.5],[-58.9,172.8],[-28.4,92.0],[-43.9,86.0]],"p":[]},{"o":"-","h":11.8,"b":5.0,"r":[[-12.2,164.8],[-11.9,165.3],[-11.2,166.3],[-10.2,166.8],[5.8,171.8],[7.3,171.8],[5.6,171.0],[7.6,166.5],[7.3,166.3],[-7.9,161.5],[-9.9,165.5]],"p":[]},{"o":"-","h":11.8,"b":0.0,"r":[[-37.4,182.3],[-35.2,187.3],[9.1,202.3],[12.1,202.0],[9.8,201.3],[15.1,198.8],[23.6,179.8],[22.8,177.5],[7.3,171.8],[5.8,171.8],[-10.2,166.8],[-11.2,166.3],[-11.9,165.3],[-12.2,164.8],[-24.2,160.3],[-24.9,160.8],[-29.7,159.8],[-36.7,179.3],[-34.9,183.3]],"p":[]},{"o":"-","h":11.8,"b":5.0,"r":[[-43.7,180.0],[-43.4,181.5],[-39.4,190.3],[-38.9,191.3],[-37.9,191.8],[8.1,207.5],[9.1,207.5],[16.8,206.8],[1.1,247.3],[9.8,250.3],[25.8,206.5],[12.1,202.0],[9.1,202.3],[-35.2,187.3],[-37.4,182.3]],"p":[]},{"o":"-","h":11.8,"b":0.0,"r":[[-34.4,280.8],[-33.7,279.3],[-31.9,277.5],[-26.4,276.3],[-21.9,272.5],[-12.7,263.3],[-10.9,262.0],[-8.4,261.5],[-6.2,261.8],[-0.4,246.8],[1.1,247.3],[16.8,206.8],[9.1,207.5],[8.1,207.5],[-37.9,191.8],[-38.9,191.3],[-39.4,190.3],[-43.4,181.5],[-43.7,180.0],[-49.4,178.0],[-79.2,254.0],[-58.2,261.0],[-60.7,269.3]],"p":[]}],"X":[{"o":"-","h":11.8,"b":5.0,"r":[[-6.2,261.8],[-8.4,261.5],[-10.9,262.0],[-12.7,263.3],[-21.9,272.5],[-26.4,276.3],[-31.9,277.5],[-33.7,279.3],[-34.4,280.8],[-26.7,284.3],[-24.2,277.0],[-23.7,277.0],[-23.2,275.8],[-12.4,278.3]]}]};
D.csp = {"A":[1.436073,103.785975],"B":[{"o":"w1395633020","h":24.3,"b":0.0,"r":[[71.2,13.5],[69.7,8.8],[69.7,7.8],[69.9,6.8],[70.7,5.8],[71.7,5.3],[73.2,5.3],[74.4,4.3],[75.4,4.3],[76.4,4.5],[77.2,5.0],[77.4,5.8],[77.4,4.8],[77.4,3.8],[78.2,2.8],[78.9,2.3],[80.2,2.0],[81.2,2.0],[82.2,2.8],[82.7,3.5],[84.7,7.8],[92.4,4.5],[69.9,-57.7],[10.2,-36.0],[6.7,-44.2],[5.4,-48.5],[-81.8,-16.2],[-86.1,-7.0],[-67.6,41.3],[-63.3,46.5],[-56.8,52.5],[-46.6,56.0],[-38.3,56.0],[-32.8,54.8],[33.9,30.5],[32.9,27.0]],"p":[]},{"o":"-","h":24.3,"b":4.2,"r":[[77.9,6.5],[79.4,10.0],[84.7,7.8],[82.7,3.5],[82.2,2.8],[81.2,2.0],[80.2,2.0],[78.9,2.3],[78.2,2.8],[77.4,3.8],[77.4,4.8],[77.4,5.8],[77.2,5.0],[76.4,4.5],[75.4,4.3],[74.4,4.3],[73.2,5.3],[71.7,5.3],[70.7,5.8],[69.9,6.8],[69.7,7.8],[69.7,8.8],[71.2,13.5],[79.2,10.3]],"p":[]}]};
D.civ = {"A":[1.435027,103.78693],"B":[{"o":"w154159343","h":18.1,"b":0.0,"r":[[-69.9,0.9],[-57.4,33.4],[-50.1,30.4],[-49.6,32.9],[-32.9,31.6],[-14.9,26.9],[-11.9,35.1],[50.1,19.1],[54.4,16.9],[57.9,12.1],[67.4,-22.9],[25.6,-34.6],[17.9,-32.4],[17.9,-34.6],[1.9,-33.6],[-13.9,-29.9],[-28.1,-24.6],[-41.9,-18.6],[-63.9,-3.9],[-62.1,-1.6]],"p":[]}]};
D.whc = {"A":[1.424946,103.794198],"B":[{"o":"w1174515658","h":26.4,"b":0.0,"r":[[163.0,-46.1],[163.0,-46.8],[163.8,-47.6],[170.5,-54.1],[171.3,-54.8],[172.0,-54.8],[170.3,-92.1],[-115.7,-79.1],[-112.2,-14.6],[-96.0,-5.6],[-16.7,-9.8],[-15.5,-12.6],[-4.7,-12.6],[-2.2,-11.6],[4.3,0.9],[5.5,26.4],[2.5,31.7],[-1.7,35.4],[-23.7,35.9],[-23.7,37.7],[-82.2,40.7],[-149.7,6.9],[-164.2,33.7],[-158.2,57.2],[-48.2,108.2],[-49.5,94.7],[-5.2,92.2],[-3.0,89.9],[7.8,89.9],[6.0,93.9],[7.8,115.4],[10.3,117.2],[62.8,114.2],[63.3,119.4],[84.8,118.9],[84.3,113.7],[99.8,113.7],[99.8,117.2],[121.8,115.9],[121.3,108.2],[173.8,105.9],[199.5,78.7],[194.8,-15.6],[184.8,-24.6],[183.8,-23.8],[183.0,-23.6],[182.0,-23.6],[181.0,-24.1],[180.5,-25.1],[180.3,-25.8],[180.0,-28.1],[173.3,-31.6],[164.5,-38.3],[163.8,-39.1],[163.5,-40.3],[123.5,-37.6],[123.0,-44.1]],"p":[]},{"o":"w1174515661","h":24.3,"b":0.0,"r":[[-11.2,-14.6],[-12.5,-47.6],[-23.7,-70.8],[-41.2,-70.3],[-41.2,-66.6],[-113.5,-62.6],[-111.0,-15.1],[-96.7,-8.1],[-55.5,-10.3],[-55.5,-12.6]],"p":[]},{"o":"w1174515660","h":24.3,"b":0.0,"r":[[116.5,16.4],[127.8,15.7],[127.3,5.7],[170.3,3.4],[169.0,-11.6],[177.3,-12.1],[176.8,-24.1],[115.3,-21.1],[114.8,-34.6],[117.8,-34.6],[117.0,-43.6],[164.8,-45.8],[163.5,-59.1],[172.0,-59.6],[171.5,-70.8],[163.0,-70.8],[162.5,-74.3],[104.5,-71.3],[104.0,-76.1],[82.5,-75.1],[82.5,-70.3],[19.3,-66.6],[19.8,-63.1],[9.5,-63.1],[9.5,-53.6],[19.8,-54.3],[21.0,-38.8],[67.5,-41.1],[68.0,-32.3],[86.0,-32.8],[86.5,-22.1],[69.3,-21.1],[67.0,-18.6],[22.3,-16.8],[22.3,-13.3],[12.5,-12.6],[13.3,-3.3],[22.8,-3.8],[23.3,11.7],[65.0,9.2],[66.3,18.7],[90.8,17.4],[91.5,28.2],[78.3,28.9],[75.8,31.7],[13.8,34.7],[15.0,64.9],[68.0,62.7],[68.8,68.4],[130.3,64.4],[129.5,56.2],[181.5,53.2],[179.8,26.4],[117.0,29.4]],"p":[]},{"o":"w1174515659","h":24.3,"b":0.0,"r":[[-152.2,15.7],[-163.0,36.4],[-159.2,38.2],[-161.7,42.9],[-146.2,50.7],[-143.7,46.7],[-106.7,65.7],[-107.5,67.4],[-100.7,70.4],[-99.7,69.2],[-95.0,71.4],[-95.5,73.2],[-89.0,76.9],[-88.2,75.2],[-83.0,77.4],[-76.5,77.4],[-77.0,75.2],[-71.5,74.4],[-71.5,76.9],[-63.7,76.9],[-64.5,74.4],[-59.0,73.9],[-59.0,76.2],[-50.7,75.7],[-50.7,73.9],[-46.0,73.9],[-45.2,75.7],[-38.2,75.2],[-38.2,73.2],[-33.5,73.2],[-33.5,77.9],[-19.7,77.4],[-20.7,50.2],[-78.2,53.2]],"p":[]}],"X":[{"o":"-","h":5.8,"b":0.0,"r":[[-142.0,-16.3],[-143.2,-12.6],[-142.0,-8.6],[-139.0,-6.8],[-136.7,-8.1],[-136.0,-10.8],[-137.2,-14.6],[-139.7,-16.8]]},{"o":"-","h":26.4,"b":4.2,"r":[[163.5,-40.3],[163.5,-40.1],[163.8,-39.1],[164.5,-38.3],[173.3,-31.6],[180.0,-28.1],[180.3,-25.8],[180.5,-25.1],[181.0,-24.1],[182.0,-23.6],[183.0,-23.6],[183.8,-23.8],[184.8,-24.3],[184.8,-24.6],[167.3,-40.6]]},{"o":"-","h":26.4,"b":4.2,"r":[[170.0,-46.3],[172.5,-48.8],[172.0,-54.8],[171.3,-54.8],[170.5,-54.1],[163.8,-47.6],[163.0,-46.8],[163.0,-46.1]]}]};
D.rp = {"A":[1.4445,103.78528],"B":[{"o":"w178582369","h":19.9,"b":0.0,"r":[[18.3,-16.7],[-23.0,-13.7],[-20.0,30.8],[21.3,27.8],[18.8,-13.2]],"p":[]},{"o":"w178582382","h":14.2,"b":0.0,"r":[[-44.5,-41.7],[-83.2,-38.7],[-79.7,7.1],[-41.0,4.1],[-41.0,-1.2]],"p":[]},{"o":"w178582367","h":17.1,"b":0.0,"r":[[24.3,46.1],[-15.2,48.6],[-12.2,91.8],[27.3,89.3]],"p":[]},{"o":"w178582370","h":16.9,"b":0.0,"r":[[47.5,-45.7],[50.5,-2.4],[89.8,-5.4],[87.0,-48.7]],"p":[]},{"o":"w178582368","h":14.2,"b":0.0,"r":[[84.0,15.8],[44.5,19.6],[48.0,62.8],[87.5,59.1]],"p":[]},{"o":"w178582371","h":14.1,"b":0.0,"r":[[70.3,-110.9],[30.8,-107.4],[34.3,-64.2],[73.8,-67.7]],"p":[]},{"o":"w178582384","h":27.6,"b":0.0,"r":[[-52.7,-104.4],[-92.2,-99.2],[-86.2,-56.4],[-46.7,-61.7]],"p":[]},{"o":"w178582372","h":24.3,"b":0.0,"r":[[-34.2,-130.7],[-31.2,-89.7],[9.8,-92.7],[7.0,-133.4]],"p":[]},{"o":"w178582379","h":18.2,"b":0.0,"r":[[-32.5,85.3],[-72.0,87.6],[-69.0,131.6],[-29.5,128.6]],"p":[]},{"o":"w178582381","h":16.6,"b":0.0,"r":[[-148.2,2.3],[-145.2,45.6],[-106.0,42.6],[-109.0,-0.7]],"p":[]},{"o":"w178582383","h":18.4,"b":0.0,"r":[[-146.0,-55.9],[-144.2,-12.7],[-104.7,-13.7],[-106.5,-57.7]],"p":[]},{"o":"w178582380","h":17.5,"b":0.0,"r":[[-132.7,62.1],[-129.2,105.6],[-89.7,102.6],[-93.5,58.6]],"p":[]}],"X":[{"o":"-","h":5.4,"b":0.0,"r":[[-56.5,44.3],[-66.0,45.1],[-66.0,56.3],[-56.5,55.6]]},{"o":"-","h":5.8,"b":0.0,"r":[[-25.2,-71.9],[-25.2,-76.7],[-44.5,-74.9],[-44.5,-70.7]]},{"o":"-","h":17.5,"b":0.0,"r":[[-23.0,-75.9],[-23.0,-72.4],[-0.2,-74.9],[-0.2,-77.7],[10.5,-78.9],[10.5,-83.2],[-27.7,-80.2],[-27.7,-75.9]]},{"o":"-","h":6.5,"b":0.0,"r":[[-28.2,-77.2],[-28.2,-78.4],[-26.0,-78.4],[-26.0,-80.7],[-47.5,-78.9],[-47.5,-75.4]]},{"o":"-","h":15.5,"b":0.0,"r":[[42.0,-112.7],[41.0,-124.7],[26.5,-123.4],[27.3,-112.2]]}]};
D.adm = {"A":[1.447688,103.824476],"B":[{"o":"w1165110262","h":7.0,"b":0.0,"r":[[22.1,13.8],[1.6,-16.9],[-6.6,-11.2],[-19.1,-30.2],[-25.1,-25.9],[-13.9,-8.7],[-16.1,-6.9],[-6.6,7.3],[-1.9,4.3],[0.6,8.6],[-4.1,12.1],[4.1,25.1]],"p":[]}]};
D.assy = {"A":[1.455759,103.819395],"B":[{"o":"w203052305","h":14.5,"b":0.0,"r":[[-22.7,-2.2],[2.3,30.5],[16.8,15.0],[20.3,0.3],[6.1,-15.7],[-8.4,-21.7]],"p":[]}]};
D.ktph = {"A":[1.424304,103.83841],"B":[{"o":"r5205652","h":27.6,"b":0.0,"r":[[-61.1,94.4],[-48.6,93.9],[-48.6,92.4],[-29.1,92.4],[-29.6,77.7],[-21.3,71.7],[-21.3,69.7],[-19.8,57.7],[-19.6,56.7],[-18.1,54.2],[-17.1,53.2],[0.2,43.4],[1.4,43.2],[2.9,43.2],[5.9,43.7],[6.7,44.4],[9.9,49.2],[13.9,46.2],[18.7,52.7],[23.4,49.2],[27.2,53.9],[33.9,49.2],[30.2,44.4],[56.4,22.9],[60.9,28.9],[71.4,21.2],[72.4,20.7],[73.9,20.7],[122.2,-16.6],[92.2,-52.3],[41.4,-9.6],[34.2,-18.6],[22.9,-52.3],[53.4,-83.6],[24.2,-113.8],[-75.6,-10.1],[-75.6,61.7],[-87.6,61.7],[-86.3,88.9],[-61.3,88.9]],"p":[]},{"o":"w349390435","h":0,"b":0,"r":[[-34.3,28.5],[-33.2,85.9],[-72.1,86.0],[-73.2,29.5]],"p":[]},{"o":"w349390436","h":0,"b":0,"r":[[-27.8,-14.8],[-5.7,-38.4],[1.9,-31.3],[51.9,-84.6],[37.3,-98.1],[15.9,-75.3],[7.8,-82.8],[-42.9,-28.8]],"p":[]},{"o":"w349390437","h":0,"b":0,"r":[[92.2,-47.9],[41.6,-7.5],[37.6,-12.5],[-3.7,20.5],[19.4,49.0],[56.3,19.5],[62.5,27.1],[117.4,-16.7]],"p":[]}],"X":[{"o":"-","h":27.6,"b":4.2,"r":[[-60.8,100.2],[-49.1,99.7],[-48.6,93.9],[-61.1,94.4]]},{"o":"-","h":27.6,"b":0.0,"r":[[5.7,52.2],[2.9,48.4],[2.2,48.2],[-13.8,57.4],[-14.8,58.7],[-15.8,67.9]]},{"o":"-","h":27.6,"b":4.2,"r":[[-15.8,67.9],[-14.8,58.7],[-13.8,57.4],[2.2,48.2],[2.9,48.4],[5.7,52.2],[9.9,49.2],[6.7,44.4],[5.9,43.7],[3.4,43.2],[1.4,43.2],[0.2,43.4],[-17.1,53.2],[-18.1,54.2],[-19.6,56.7],[-19.8,57.7],[-21.3,69.7],[-21.3,71.7]]},{"o":"-","h":27.6,"b":4.2,"r":[[30.7,58.7],[37.4,53.4],[33.9,49.2],[27.2,53.9]]},{"o":"-","h":27.6,"b":4.2,"r":[[73.9,20.7],[72.4,20.7],[71.4,21.2],[60.9,28.9],[61.7,30.2]]},{"o":"-","h":27.6,"b":0.0,"r":[[-49.1,99.7],[-60.8,100.2],[-60.6,106.2],[-49.3,105.4]]},{"o":"-","h":27.6,"b":0.0,"r":[[37.4,53.4],[30.7,58.7],[32.4,60.9],[39.2,55.7]]}]};
D.npc = {"A":[1.428165,103.836106],"B":[{"o":"w707600485","h":17.4,"b":0.0,"r":[[16.8,154.1],[15.8,153.6],[15.3,152.9],[15.1,151.9],[15.1,150.9],[15.6,149.9],[16.3,149.4],[17.3,149.1],[19.1,149.4],[100.3,-20.9],[101.1,-27.9],[99.8,-35.1],[97.3,-39.4],[87.8,-51.1],[79.6,-64.9],[70.6,-90.9],[67.6,-95.1],[62.6,-96.9],[41.8,-98.1],[41.8,-111.4],[63.8,-110.9],[65.1,-151.9],[-16.2,-154.9],[-13.7,-218.4],[-51.9,-219.6],[-53.2,-218.4],[-57.4,-115.1],[-36.7,-114.4],[-36.7,-103.4],[-53.2,-103.9],[-61.2,107.9],[-66.9,130.4],[-71.9,178.4],[-68.9,188.6],[-66.4,192.6],[-14.2,218.9]],"p":[]}],"X":[{"o":"w1217278287","h":33.4,"b":0.0,"r":[[-36.4,189.1],[-28.2,193.1],[-28.7,194.4],[-30.4,193.1],[-31.7,195.6],[-37.7,192.6],[-40.7,198.6],[-34.2,201.6],[-35.2,203.4],[-29.4,206.4],[-26.4,201.6],[-25.2,202.6],[-27.4,207.4],[-20.9,210.4],[-20.4,209.1],[-15.7,211.6],[-12.7,205.6],[-18.7,202.6],[-16.2,198.6],[-10.7,200.9],[-7.2,195.1],[-12.7,192.6],[-11.4,190.9],[-17.9,187.9],[-20.9,193.9],[-22.7,193.1],[-19.2,186.6],[-28.7,181.9],[-29.4,183.6],[-32.9,181.9]]},{"o":"w1217278288","h":24.5,"b":0.0,"r":[[-65.2,174.4],[-57.9,177.1],[-60.9,182.6],[-63.4,181.4],[-65.7,186.6],[-63.9,187.4],[-64.4,189.1],[-58.7,192.1],[-56.2,187.9],[-54.9,188.4],[-56.7,192.6],[-50.7,195.6],[-49.7,194.4],[-44.2,196.9],[-41.2,190.9],[-50.7,186.1],[-48.9,183.1],[-38.2,188.4],[-34.7,180.9],[-41.2,177.9],[-40.2,176.1],[-46.7,173.1],[-49.7,178.9],[-51.4,178.4],[-48.4,172.4],[-54.4,169.6],[-54.9,170.6],[-61.4,167.1]]},{"o":"w1217278296","h":46.9,"b":0.0,"r":[[-56.2,122.6],[-56.7,131.6],[-50.7,132.1],[-50.7,133.9],[-57.4,133.4],[-57.9,142.1],[-48.4,142.9],[-48.4,144.1],[-35.2,145.1],[-35.2,142.9],[-27.4,142.9],[-28.2,135.1],[-32.2,135.1],[-32.2,131.6],[-26.9,132.1],[-26.4,125.1],[-37.2,124.4],[-36.4,122.6],[-47.2,122.1],[-47.2,123.4]]},{"o":"w1217278286","h":44.2,"b":0.0,"r":[[-11.9,136.9],[-16.2,144.6],[-10.2,147.6],[-11.4,149.4],[-16.7,146.4],[-20.9,154.1],[-12.7,158.1],[-13.2,160.1],[-1.9,165.4],[-0.7,163.6],[6.6,167.1],[9.6,159.4],[5.3,157.6],[6.6,154.6],[11.3,157.1],[14.3,150.6],[5.3,146.4],[5.8,144.6],[-2.9,139.9],[-3.7,141.1]]},{"o":"-","h":17.4,"b":4.2,"r":[[19.1,149.4],[17.3,149.1],[16.3,149.4],[15.6,149.9],[15.1,150.9],[15.1,151.9],[15.3,152.9],[15.8,153.6],[16.8,154.1]]},{"o":"w1217278285","h":29.4,"b":0.0,"r":[[8.3,93.1],[4.1,100.6],[10.1,103.6],[9.6,105.4],[3.6,102.6],[-0.7,110.1],[8.3,114.4],[7.8,116.1],[19.1,121.4],[19.6,119.6],[26.8,123.4],[29.8,115.6],[25.6,113.9],[26.8,110.9],[31.6,113.1],[35.1,106.6],[25.6,102.6],[26.8,100.6],[17.3,95.9],[16.6,97.1]]},{"o":"w1217278289","h":40.1,"b":0.0,"r":[[23.8,50.9],[19.6,59.1],[25.6,62.1],[25.1,63.4],[19.1,60.4],[14.8,68.1],[23.8,72.9],[22.6,74.1],[34.6,79.9],[35.1,77.6],[42.3,81.1],[45.3,73.4],[41.1,71.6],[42.3,68.6],[47.1,71.1],[50.6,65.1],[41.1,60.4],[42.3,58.6],[32.8,53.9],[32.1,55.1]]},{"o":"w1217278290","h":27.4,"b":0.0,"r":[[43.6,6.4],[39.3,14.9],[45.1,17.6],[44.1,18.9],[38.6,16.4],[34.6,24.4],[42.8,28.4],[42.3,29.6],[53.6,35.6],[54.8,33.4],[62.1,36.9],[64.6,28.9],[61.1,27.1],[62.1,24.4],[66.8,26.6],[69.8,20.6],[61.1,15.9],[61.6,14.1],[52.6,9.4],[51.8,10.4]]},{"o":"w1217278291","h":49.8,"b":0.0,"r":[[59.6,-36.9],[55.6,-28.6],[61.3,-26.1],[60.8,-24.4],[54.8,-27.4],[50.6,-19.6],[59.6,-14.9],[59.1,-13.6],[70.3,-7.9],[71.1,-10.1],[78.1,-6.6],[81.1,-14.4],[77.1,-16.1],[78.1,-19.1],[82.8,-16.6],[86.6,-22.6],[77.1,-27.4],[78.1,-29.1],[68.6,-33.9],[68.1,-32.6]]},{"o":"w1217278295","h":48.5,"b":0.0,"r":[[-48.9,74.6],[-49.7,83.6],[-43.7,84.1],[-43.7,85.9],[-50.2,85.4],[-50.7,94.1],[-41.2,94.9],[-41.2,95.9],[-28.2,97.1],[-28.2,94.9],[-20.4,95.4],[-20.9,87.1],[-25.2,87.1],[-25.2,83.6],[-19.7,84.1],[-19.2,77.1],[-29.9,76.4],[-29.4,74.6],[-40.2,74.1],[-40.2,75.1]]},{"o":"w1217278294","h":27.9,"b":0.0,"r":[[-45.9,30.1],[-46.7,38.4],[-40.2,39.1],[-40.2,40.9],[-46.7,40.9],[-47.2,49.1],[-37.7,49.6],[-37.7,51.6],[-25.2,52.1],[-25.2,49.6],[-16.7,50.4],[-17.4,42.6],[-22.2,42.1],[-21.4,39.1],[-16.7,39.1],[-16.2,32.6],[-26.4,31.4],[-26.4,29.6],[-36.4,28.9],[-36.4,30.6]]},{"o":"w1217278293","h":24.2,"b":0.0,"r":[[-44.2,-17.9],[-44.9,-8.9],[-38.2,-8.4],[-38.2,-6.6],[-44.9,-7.1],[-45.4,1.6],[-35.9,2.4],[-35.9,3.4],[-23.4,4.6],[-23.4,2.4],[-14.9,2.9],[-15.7,-5.4],[-20.4,-5.4],[-19.7,-8.9],[-14.9,-8.4],[-14.4,-15.6],[-24.4,-16.1],[-24.4,-17.9],[-34.7,-18.4],[-34.7,-17.4]]},{"o":"w1217278292","h":39.5,"b":0.0,"r":[[-37.7,-64.1],[-38.2,-55.9],[-31.7,-55.1],[-31.7,-53.4],[-38.2,-53.4],[-38.9,-45.1],[-29.4,-44.6],[-29.4,-42.9],[-16.7,-42.1],[-16.7,-44.6],[-8.4,-43.9],[-8.9,-52.4],[-13.7,-52.4],[-13.2,-55.1],[-8.4,-55.1],[-7.9,-62.4],[-17.9,-62.9],[-17.9,-64.6],[-28.2,-65.4],[-28.2,-63.6]]}]};
D.sel = {"A":[1.414565,103.871474],"B":[{"o":"w628368920","h":7.0,"b":0.0,"r":[[20.9,67.1],[39.4,39.8],[67.2,-3.4],[64.4,-5.4],[66.4,-8.7],[66.4,-10.9],[9.9,-46.9],[7.7,-43.4],[-10.3,-54.7],[-62.8,26.1],[8.9,72.3],[14.9,63.3]],"p":[]},{"o":"-","h":7.0,"b":4.2,"r":[[25.2,70.1],[43.9,42.8],[71.7,-0.7],[67.2,-3.7],[39.4,39.8],[20.9,67.1]],"p":[]},{"o":"-","h":7.0,"b":0.0,"r":[[71.7,-0.7],[43.9,42.8],[25.2,70.1],[30.4,73.3],[76.9,2.8]],"p":[]}]};
D.itec = {"A":[1.377892,103.856412],"B":[{"o":"r7771896","h":16.8,"b":0.0,"r":[[-60.0,-34.0],[-63.0,-25.8],[-63.8,-24.8],[-64.8,-24.0],[-66.0,-24.0],[-83.5,-26.3],[-97.0,14.2],[-73.3,20.7],[-72.5,19.7],[-71.8,19.2],[-70.5,19.2],[-69.5,19.5],[-68.5,20.2],[-68.0,21.0],[-68.0,22.2],[-34.8,31.2],[-34.8,33.5],[-73.0,37.2],[-78.0,48.7],[-78.5,49.5],[-79.5,50.2],[-80.5,50.2],[-92.5,50.2],[-101.3,48.2],[-101.5,53.2],[-96.5,54.2],[-95.5,54.5],[-94.8,55.2],[-94.3,56.2],[-94.3,57.5],[-98.5,87.5],[-34.8,98.2],[-34.3,110.5],[-62.3,117.0],[-95.8,119.0],[-129.3,113.5],[-137.8,141.0],[-133.8,156.7],[-133.0,165.5],[-127.5,179.2],[-125.5,181.7],[-122.5,183.7],[-114.8,184.7],[-90.3,184.0],[-51.5,179.5],[-29.5,175.2],[-8.5,167.0],[2.0,164.2],[1.2,156.5],[1.2,155.5],[5.5,149.0],[6.2,148.2],[7.0,148.0],[15.0,146.2],[22.2,149.5],[23.2,150.5],[27.0,157.7],[33.2,156.2],[75.0,143.2],[100.7,133.2],[104.7,129.5],[108.5,122.5],[107.2,114.2],[100.7,105.7],[91.7,98.7],[81.5,94.0],[64.7,90.5],[58.2,92.2],[42.7,47.2],[41.5,17.5],[44.0,-2.0],[51.2,-31.8],[55.2,-42.5],[73.2,-72.0],[78.0,-71.5],[82.2,-72.0],[88.7,-76.3],[91.2,-79.3],[93.0,-86.8],[91.7,-91.0],[88.7,-96.3],[94.2,-105.8],[129.2,-106.5],[127.0,-160.8],[55.0,-160.5],[50.0,-159.8],[-11.3,-207.3],[-15.5,-205.8],[-17.0,-204.3],[-17.8,-204.8],[-22.8,-203.0],[-55.0,-160.3],[-55.0,-159.3],[-0.3,-97.5],[-0.8,-95.3],[-57.3,-112.3],[-58.0,-98.5],[-71.5,-64.5],[-64.5,-60.3],[-54.5,-55.5],[-53.8,-55.0],[-53.0,-54.0],[-53.0,-52.8],[-26.5,-36.0],[-27.0,-34.8]],"p":[]},{"o":"-","h":19.1,"b":0.0,"r":[[14.2,19.2],[25.5,19.2],[36.7,15.7],[39.2,14.0],[41.5,8.5],[41.5,5.7],[40.5,3.2],[36.2,-2.0],[32.0,-4.5],[22.0,-7.5],[8.7,-7.5],[-1.5,-3.8],[-5.5,0.2],[-6.3,3.2],[-5.0,8.5],[-0.8,12.2]],"p":[]},{"o":"-","h":14.7,"b":0.0,"r":[[4.0,-53.0],[-5.0,-13.3],[43.5,-5.0],[51.2,-35.3]],"p":[]},{"o":"-","h":19.7,"b":0.0,"r":[[-5.5,59.5],[42.2,52.5],[41.0,22.2],[-8.5,17.5]],"p":[]},{"o":"-","h":19.1,"b":0.0,"r":[[-60.0,-33.8],[-63.0,-25.8],[-63.8,-24.8],[-64.8,-24.0],[-66.0,-24.0],[-83.5,-26.3],[-97.0,14.0],[-34.8,30.5],[-27.8,7.5],[-69.5,-5.0],[-69.5,-6.8],[-24.0,-8.0],[-27.0,-34.0]],"p":[]},{"o":"-","h":14.8,"b":0.0,"r":[[31.5,-96.3],[10.0,-62.0],[55.2,-42.5],[70.2,-67.3]],"p":[]},{"o":"-","h":14.5,"b":0.0,"r":[[-2.5,68.5],[8.7,103.5],[56.0,86.7],[45.7,57.2]],"p":[]},{"o":"-","h":16.3,"b":0.0,"r":[[-57.3,-111.5],[-58.0,-98.5],[-71.3,-65.0],[-26.5,-36.5],[-11.5,-57.8],[-48.5,-81.0],[-48.0,-82.3],[-6.3,-69.0],[-1.5,-94.5]],"p":[]},{"o":"-","h":19.7,"b":0.0,"r":[[-73.0,37.2],[-78.0,48.7],[-78.5,49.5],[-79.5,50.2],[-80.5,50.2],[-92.5,50.2],[-100.8,48.2],[-101.0,53.2],[-96.5,54.2],[-95.5,54.5],[-94.8,55.2],[-94.3,56.2],[-94.3,57.5],[-98.3,87.0],[-34.8,97.5],[-31.3,70.7],[-73.8,65.0],[-73.8,63.2],[-30.0,57.7],[-34.8,33.5]],"p":[]},{"o":"-","h":18.0,"b":0.0,"r":[[-137.5,142.2],[-133.8,156.7],[-133.0,165.5],[-127.5,179.2],[-125.5,181.7],[-122.5,183.7],[-114.8,184.7],[-90.3,183.5],[-51.5,179.5],[-29.5,174.7],[-8.5,166.2],[2.0,163.5],[1.2,155.5],[5.5,149.0],[6.2,148.2],[7.0,148.0],[14.0,146.2],[15.0,146.2],[16.0,146.5],[22.7,150.0],[26.7,157.2],[33.2,155.7],[75.0,142.5],[100.7,132.5],[104.7,129.5],[107.7,122.5],[106.7,114.2],[100.0,106.5],[91.7,99.2],[81.5,94.5],[64.7,91.0],[54.2,93.5],[7.5,110.5],[-30.0,120.7],[-34.3,111.2],[-62.3,117.7],[-95.8,119.5],[-128.5,114.2]],"p":[]},{"o":"-","h":17.9,"b":0.0,"r":[[-12.0,-207.0],[-14.5,-206.0],[-17.0,-203.8],[-18.3,-204.8],[-22.8,-203.0],[-55.0,-160.3],[-55.0,-159.8],[-0.3,-97.5],[49.2,-159.8]],"p":[]},{"o":"-","h":19.9,"b":0.0,"r":[[128.7,-107.0],[126.2,-161.5],[63.7,-161.0],[63.7,-130.3],[46.2,-129.5],[47.0,-117.0],[62.0,-117.8],[62.0,-113.5],[50.5,-113.5],[49.2,-105.3]],"p":[]}],"X":[{"o":"-","h":18.0,"b":4.2,"r":[[-140.5,151.2],[-138.8,158.0],[-138.0,167.0],[-132.5,180.5],[-130.3,183.0],[-122.5,183.7],[-125.5,181.7],[-127.5,179.2],[-133.0,165.5],[-133.8,156.7],[-137.5,142.2]]},{"o":"-","h":16.8,"b":0.0,"r":[[22.0,159.2],[19.0,153.7],[14.5,151.5],[9.2,152.7],[6.5,157.0],[7.2,163.0]]},{"o":"-","h":18.0,"b":0.0,"r":[[21.7,158.7],[19.0,153.7],[14.5,151.5],[9.2,152.7],[6.5,157.0],[7.0,162.2]]},{"o":"-","h":16.8,"b":4.2,"r":[[7.2,163.0],[6.5,157.0],[9.2,152.7],[14.5,151.5],[19.0,153.7],[22.0,159.2],[27.0,157.7],[23.2,150.5],[22.2,149.5],[15.0,146.2],[7.0,148.0],[6.2,148.2],[5.5,149.0],[1.2,155.5],[1.2,156.5],[2.0,164.2]]},{"o":"-","h":18.0,"b":4.2,"r":[[7.0,162.2],[6.5,157.0],[9.2,152.7],[14.5,151.5],[19.0,153.7],[21.7,158.7],[26.7,157.2],[22.7,150.0],[16.0,146.5],[15.0,146.2],[14.0,146.2],[7.0,148.0],[6.2,148.2],[5.5,149.0],[1.2,155.5],[2.0,163.5]]},{"o":"-","h":17.8,"b":0.0,"r":[[137.7,-89.3],[137.7,-101.8],[125.2,-101.8],[125.2,-89.3]]},{"o":"-","h":16.3,"b":0.0,"r":[[123.5,-103.0],[105.5,-102.3],[106.0,-88.0],[124.0,-88.8]]},{"o":"-","h":16.8,"b":4.2,"r":[[55.0,-160.5],[127.0,-160.8],[127.0,-162.3],[63.0,-161.5]]},{"o":"-","h":16.8,"b":4.2,"r":[[-101.8,59.0],[-100.3,59.2],[-102.5,75.7],[-103.0,86.7],[-98.5,87.5],[-94.3,57.5],[-94.3,56.2],[-94.8,55.2],[-95.5,54.5],[-96.5,54.2],[-101.5,53.2]]},{"o":"-","h":19.7,"b":4.2,"r":[[-101.3,59.0],[-100.3,59.2],[-101.5,69.2],[-102.3,86.2],[-98.3,87.0],[-94.3,57.5],[-94.3,56.2],[-94.8,55.2],[-95.5,54.5],[-96.5,54.2],[-101.0,53.2]]},{"o":"-","h":16.8,"b":0.0,"r":[[-102.5,75.7],[-100.3,59.2],[-101.8,59.0]]},{"o":"-","h":19.7,"b":4.2,"r":[[-79.5,38.0],[-82.3,44.7],[-92.3,44.7],[-100.5,42.5],[-100.8,48.2],[-92.5,50.2],[-80.5,50.2],[-79.5,50.2],[-78.5,49.5],[-78.0,48.7],[-73.0,37.2]]},{"o":"-","h":16.8,"b":4.2,"r":[[-79.5,38.0],[-82.3,44.7],[-92.3,44.7],[-101.0,42.2],[-101.3,48.2],[-92.5,50.2],[-80.5,50.2],[-79.5,50.2],[-78.5,49.5],[-78.0,48.7],[-73.0,37.2]]},{"o":"-","h":16.8,"b":0.0,"r":[[-101.0,42.2],[-92.3,44.7],[-82.3,44.7],[-79.5,38.0],[-101.0,40.0]]},{"o":"-","h":19.7,"b":0.0,"r":[[-100.5,42.5],[-92.3,44.7],[-82.3,44.7],[-79.5,38.0],[-100.5,40.0]]},{"o":"-","h":16.8,"b":4.2,"r":[[-68.0,22.2],[-68.0,21.0],[-68.5,20.2],[-69.5,19.5],[-70.5,19.2],[-71.8,19.2],[-72.5,19.7],[-73.3,20.7]]},{"o":"-","h":16.8,"b":4.2,"r":[[-66.0,-34.0],[-67.5,-29.8],[-81.8,-31.8],[-81.3,-33.8],[-87.3,-33.5],[-95.5,-8.3],[-100.5,13.2],[-97.0,14.2],[-83.5,-26.3],[-66.0,-24.0],[-64.8,-24.0],[-63.8,-24.8],[-63.0,-25.8],[-60.0,-34.0]]},{"o":"-","h":19.1,"b":4.2,"r":[[-97.0,14.0],[-83.5,-26.3],[-66.0,-24.0],[-64.8,-24.0],[-63.8,-24.8],[-63.0,-25.8],[-60.0,-33.8],[-66.3,-33.8],[-67.5,-29.8],[-81.8,-31.8],[-81.3,-33.5],[-87.3,-33.5],[-94.0,-13.0],[-100.0,13.2]]},{"o":"-","h":16.8,"b":0.0,"r":[[-95.5,-8.3],[-87.3,-33.5],[-89.8,-33.5]]},{"o":"-","h":19.1,"b":0.0,"r":[[-94.0,-13.0],[-87.3,-33.5],[-89.3,-33.5]]},{"o":"-","h":19.1,"b":0.0,"r":[[-81.3,-33.5],[-81.8,-31.8],[-67.5,-29.8],[-66.3,-33.8]]},{"o":"-","h":16.8,"b":0.0,"r":[[-81.3,-33.8],[-81.8,-31.8],[-67.5,-29.8],[-66.0,-34.0]]},{"o":"-","h":16.8,"b":4.2,"r":[[-53.0,-52.8],[-53.0,-54.0],[-53.8,-55.0],[-54.5,-55.5],[-64.5,-60.3]]},{"o":"-","h":16.3,"b":4.2,"r":[[-63.0,-113.3],[-63.5,-100.0],[-76.3,-68.0],[-71.3,-65.0],[-58.0,-98.5],[-57.3,-111.5]]},{"o":"-","h":16.8,"b":4.2,"r":[[-63.0,-114.0],[-63.5,-100.0],[-76.3,-67.5],[-71.5,-64.5],[-58.0,-98.5],[-57.3,-112.3]]},{"o":"-","h":16.3,"b":0.0,"r":[[-76.3,-68.0],[-63.5,-100.0],[-63.0,-113.3],[-63.5,-113.5],[-82.5,-72.0]]},{"o":"-","h":16.8,"b":0.0,"r":[[-76.3,-67.5],[-63.5,-100.0],[-63.0,-114.0],[-64.0,-114.3],[-83.3,-72.0]]},{"o":"-","h":16.8,"b":4.2,"r":[[-140.8,150.5],[-138.8,158.0],[-138.0,167.0],[-132.3,181.0],[-130.3,183.0],[-122.5,183.7],[-125.5,181.7],[-127.5,179.2],[-133.0,165.5],[-133.8,156.7],[-137.8,141.0]]},{"o":"-","h":17.9,"b":4.2,"r":[[-23.5,-208.8],[-24.5,-208.3],[-58.8,-164.0],[-55.0,-159.8],[-55.0,-160.3],[-22.8,-203.0],[-18.3,-204.8]]},{"o":"-","h":16.8,"b":4.2,"r":[[-15.5,-205.8],[-11.3,-207.3],[-12.8,-208.5]]},{"o":"-","h":18.0,"b":0.0,"r":[[-132.5,180.5],[-138.0,167.0],[-138.8,158.0],[-140.5,151.2],[-141.8,155.0],[-143.0,162.2],[-141.8,168.7],[-138.0,174.7]]},{"o":"-","h":16.8,"b":0.0,"r":[[-132.3,181.0],[-138.0,167.0],[-138.8,158.0],[-140.8,150.5],[-142.3,155.0],[-143.5,162.2],[-142.3,169.2],[-138.8,174.7]]},{"o":"-","h":16.8,"b":4.2,"r":[[-23.0,-209.0],[-25.5,-208.0],[-26.8,-207.0],[-59.3,-164.0],[-55.0,-159.3],[-55.0,-160.3],[-22.8,-203.0],[-17.8,-204.8]]}]};
D.itew = {"A":[1.375322,103.751944],"B":[{"o":"r15741385","h":15.8,"b":0.0,"r":[[29.7,-84.0],[-1.3,-91.7],[-13.3,-68.0],[10.0,-62.7],[-3.0,-1.7],[-29.3,54.0],[-47.3,81.3],[-77.0,61.8],[-92.0,84.3],[-76.5,94.5],[-94.5,121.0],[-86.0,129.3],[-67.0,112.8],[-47.3,98.5],[-49.0,96.8],[-39.0,86.8],[-37.0,88.5],[-27.0,73.0],[-7.3,36.3],[-5.5,34.5],[-1.3,34.0],[2.2,36.8],[3.0,38.8],[1.7,47.5],[54.7,-30.7],[61.5,-46.2],[66.2,-62.7],[65.5,-67.5],[61.5,-75.7],[54.7,-82.2],[50.7,-84.0],[44.0,-86.0],[37.0,-86.0]],"p":[]},{"o":"w173642858","h":24.3,"b":0.0,"r":[[-63.5,-29.0],[-76.5,0.0],[-16.8,28.0],[-3.0,-1.7]],"p":[]},{"o":"w173642854","h":24.3,"b":0.0,"r":[[84.7,-8.7],[54.7,-30.7],[1.7,47.5],[-1.3,57.0],[-4.8,76.0],[-6.0,103.8],[-3.8,103.8],[-3.8,104.5],[27.2,116.3],[35.2,87.8],[45.7,58.3],[59.5,29.8],[75.7,2.5]],"p":[]},{"o":"w173642866","h":24.3,"b":0.0,"r":[[-49.0,-42.0],[3.0,-30.2],[10.0,-62.7],[-42.0,-74.7]],"p":[]},{"o":"w173642864","h":24.3,"b":0.0,"r":[[-86.0,18.5],[-103.5,45.3],[-47.3,81.3],[-29.3,54.0]],"p":[]},{"o":"w351835589","h":24.3,"b":0.0,"r":[[74.5,-99.5],[71.0,-75.7],[61.5,-46.2],[96.5,-31.2],[99.0,-37.7],[104.5,-35.0],[124.7,-82.2]],"p":[]},{"o":"w351869970","h":30.9,"b":0.0,"r":[[9.5,-151.7],[-6.0,-134.0],[-10.8,-131.0],[-13.8,-128.0],[-25.3,-107.2],[-1.3,-91.7],[29.7,-84.0],[43.0,-100.2],[52.5,-107.7],[70.2,-119.7],[53.7,-138.0],[51.7,-137.0],[48.7,-140.5],[34.5,-127.5]],"p":[]}]};
D.nyp = {"A":[1.380144,103.84886],"B":[{"o":"r2665148","h":15.8,"b":0.0,"r":[[-35.6,-45.5],[-49.8,-36.5],[-57.1,-30.5],[-102.6,-48.5],[-109.1,-38.3],[-113.8,-27.8],[-115.6,-17.5],[-68.3,2.0],[-67.3,12.0],[-63.6,22.2],[-57.1,34.0],[-43.8,45.2],[-27.8,51.7],[-15.8,52.5],[73.2,39.5],[89.2,28.0],[98.2,15.0],[99.4,0.7],[95.2,-12.3],[84.4,-24.8],[71.9,-31.3],[-17.6,-46.5]],"p":[]},{"o":"-","h":19.1,"b":0.0,"r":[[3.2,23.2],[3.2,12.7],[5.7,12.7],[5.7,-2.3],[3.2,-2.3],[3.2,-15.3],[-0.3,-15.3],[-1.1,23.2]],"p":[]},{"o":"-","h":8.0,"b":0.0,"r":[[19.4,8.0],[19.4,3.2],[5.7,3.2],[5.7,8.0]],"p":[]},{"o":"w492468639","h":13.7,"b":0.0,"r":[[4.9,-43.0],[59.4,-33.5],[60.4,-40.0],[6.2,-49.0]],"p":[]},{"o":"w492468638","h":3.7,"b":0.0,"r":[[1.4,50.0],[2.7,57.2],[57.4,48.7],[56.4,41.7]],"p":[]}]};
D.bst = {"A":[1.35449,103.85141],"B":[{"o":"-","h":17.1,"b":0.0,"r":[[58.6,-43.9],[-10.6,-59.9],[-34.6,45.6],[34.6,60.8]],"p":[]},{"o":"-","h":14.6,"b":0.0,"r":[[-35.9,-66.4],[-64.1,38.1],[-63.6,38.8],[-47.6,43.1],[-19.1,-61.9]],"p":[]},{"o":"-","h":14.6,"b":4.2,"r":[[-63.6,38.8],[-64.1,38.1],[-35.9,-66.4],[-40.9,-67.7],[-69.4,37.3]],"p":[]},{"o":"-","h":14.6,"b":0.0,"r":[[-69.4,37.3],[-40.9,-67.7],[-45.4,-68.9],[-74.1,36.1]],"p":[]},{"o":"-","h":6.1,"b":0.0,"r":[[61.6,-3.2],[68.6,-33.9],[57.9,-36.4],[50.9,-5.4]],"p":[]}]};
D.tp = {"A":[1.354576,103.830754],"B":[{"o":"-","h":11.1,"b":0.0,"r":[[-42.8,-33.4],[52.4,37.3],[78.7,10.1],[-18.1,-64.9]],"p":[]},{"o":"-","h":11.1,"b":4.3,"r":[[67.9,-26.9],[91.9,-3.9],[82.7,5.8],[-3.1,-60.4],[-18.1,-71.7],[-18.8,-71.7],[-20.1,-71.4],[-20.8,-70.7],[-30.3,-58.7],[-36.1,-64.7],[-29.8,-75.2],[-41.3,-62.2],[-33.8,-54.2],[-49.1,-34.7],[-49.6,-33.7],[-49.6,-32.4],[-49.3,-31.4],[-48.6,-30.7],[50.9,43.3],[51.9,43.8],[52.9,43.8],[53.9,43.6],[54.7,43.1],[97.9,-1.9],[98.7,-2.9],[98.7,-3.9],[98.4,-5.2],[97.9,-5.9],[80.4,-22.7],[71.4,-30.4]],"p":[]},{"o":"-","h":11.1,"b":0.0,"r":[[80.4,-22.7],[97.9,-5.9],[98.4,-5.2],[98.7,-3.9],[98.7,-2.9],[97.9,-1.9],[54.7,43.1],[53.9,43.6],[52.9,43.8],[51.9,43.8],[50.9,43.3],[-48.6,-30.7],[-49.3,-31.4],[-49.6,-32.4],[-49.6,-33.7],[-49.1,-34.7],[-33.8,-54.2],[-41.3,-62.2],[-42.8,-60.7],[-43.8,-58.4],[-43.8,-45.7],[-54.1,-30.4],[-62.3,-20.7],[-69.1,-6.9],[-69.6,-5.9],[-70.6,-5.4],[-71.8,-5.4],[-72.8,-5.7],[-74.1,-6.7],[-101.1,25.3],[-89.3,35.3],[-83.3,25.8],[-77.6,23.6],[-23.8,19.1],[-22.8,19.1],[-21.8,19.6],[-21.1,20.6],[-20.8,21.6],[-20.8,22.6],[-21.3,23.6],[-22.3,24.3],[-23.3,24.6],[-76.6,29.1],[-79.6,30.3],[-84.8,38.8],[-44.3,72.8],[-2.6,17.6],[54.2,60.3],[102.9,-3.7]],"p":[]},{"o":"-","h":11.1,"b":0.0,"r":[[-3.1,-60.4],[82.7,5.8],[91.9,-3.9],[67.9,-26.9],[62.4,-21.4],[13.4,-61.2],[6.4,-53.4]],"p":[]},{"o":"-","h":11.1,"b":4.3,"r":[[-84.8,38.8],[-79.6,30.3],[-76.6,29.1],[-23.3,24.6],[-22.3,24.3],[-21.3,23.6],[-20.8,22.6],[-20.8,21.6],[-21.1,20.6],[-21.8,19.6],[-22.8,19.1],[-23.8,19.1],[-77.6,23.6],[-83.3,25.8],[-89.3,35.3]],"p":[]},{"o":"-","h":11.1,"b":4.3,"r":[[-74.1,-6.7],[-72.8,-5.7],[-71.8,-5.4],[-70.6,-5.4],[-69.6,-5.9],[-69.1,-6.9],[-62.3,-20.7]],"p":[]},{"o":"-","h":11.1,"b":0.0,"r":[[-29.8,-75.2],[-36.1,-64.7],[-30.3,-58.7],[-20.8,-70.7],[-20.1,-71.4],[-18.8,-71.7],[-18.1,-71.7],[-27.1,-78.4]],"p":[]}],"X":[{"o":"w728319450","h":10.1,"b":0.0,"r":[[5.7,77.6],[16.4,65.1],[11.7,61.1],[0.9,73.3]]},{"o":"w728319449","h":8.8,"b":0.0,"r":[[0.9,73.3],[11.7,61.1],[6.9,56.8],[-3.8,69.3]]},{"o":"w728319448","h":11.0,"b":0.0,"r":[[-3.8,69.3],[6.9,56.8],[2.2,52.6],[-8.6,65.1]]},{"o":"w728319470","h":9.0,"b":0.0,"r":[[-30.8,84.1],[-20.1,71.1],[-24.8,66.8],[-36.1,79.8]]},{"o":"w728319469","h":10.1,"b":0.0,"r":[[-36.1,79.8],[-24.8,66.8],[-30.1,62.8],[-40.8,76.3]]},{"o":"w728319447","h":8.6,"b":0.0,"r":[[-8.6,65.1],[2.2,52.6],[-2.6,48.6],[-13.3,61.1]]},{"o":"w728319446","h":8.3,"b":0.0,"r":[[-13.3,61.1],[-2.6,48.6],[-6.8,44.3],[-18.1,57.3]]},{"o":"w906081486","h":11.0,"b":0.0,"r":[[-76.6,32.6],[-75.6,45.6],[-65.3,53.3],[-15.8,47.3],[-9.3,34.8],[-17.1,26.6]]},{"o":"-","h":7.9,"b":0.0,"r":[[-105.3,15.3],[-98.8,21.3],[-91.6,13.6],[-98.1,7.6]]},{"o":"w906081485","h":10.9,"b":0.0,"r":[[-77.3,23.1],[-18.8,18.8],[-11.6,10.1],[-28.3,-3.7],[-79.6,1.1],[-86.8,15.8]]},{"o":"-","h":7.8,"b":0.0,"r":[[-83.8,-0.2],[-88.1,-4.2],[-97.6,7.1],[-93.3,10.6]]},{"o":"w728319472","h":9.4,"b":0.0,"r":[[-20.6,92.3],[-9.8,78.8],[-14.6,74.6],[-25.8,88.3]]},{"o":"w728319471","h":10.2,"b":0.0,"r":[[-25.8,88.3],[-14.6,74.6],[-20.1,71.1],[-30.8,84.1]]},{"o":"w728319452","h":9.5,"b":0.0,"r":[[15.2,85.8],[25.9,73.3],[21.2,69.3],[10.4,81.8]]},{"o":"w728319451","h":7.7,"b":0.0,"r":[[10.4,81.8],[21.2,69.3],[16.4,65.1],[5.7,77.6]]},{"o":"w728319453","h":7.8,"b":0.0,"r":[[19.9,90.1],[30.7,77.6],[25.9,73.3],[15.2,85.8]]},{"o":"w728319474","h":9.8,"b":0.0,"r":[[-10.3,100.6],[0.4,87.1],[-4.3,82.8],[-15.8,96.6]]},{"o":"w728319473","h":7.8,"b":0.0,"r":[[-15.8,96.6],[-4.3,82.8],[-9.8,78.8],[-20.6,92.3]]},{"o":"w728319476","h":10.8,"b":0.0,"r":[[-0.3,109.1],[10.4,95.3],[5.7,91.1],[-5.6,104.8]]},{"o":"w728319475","h":9.9,"b":0.0,"r":[[-5.6,104.8],[5.7,91.1],[0.4,87.1],[-10.3,100.6]]},{"o":"w451937535","h":7.9,"b":0.0,"r":[[24.9,94.1],[35.7,81.8],[30.7,77.6],[19.9,90.1]]},{"o":"w451937524","h":10.7,"b":0.0,"r":[[4.4,113.1],[15.9,99.6],[10.4,95.3],[-0.3,109.1]]}]};
D.lot = {"A":[1.385154,103.744955],"B":[{"o":"w173131856","h":17.7,"b":0.0,"r":[[-29.9,46.7],[-28.9,49.0],[-23.4,52.5],[51.8,28.7],[41.6,-4.3],[29.6,-0.8],[13.6,-53.0],[-35.9,-50.0]],"p":[]}]};
D.hil = {"A":[1.378484,103.763242],"B":[{"o":"w364073828","h":14.4,"b":0.0,"r":[[-5.6,-38.3],[-36.4,-30.8],[-22.9,16.4],[3.6,10.4],[4.6,10.4],[14.4,12.4],[15.4,12.9],[21.6,17.7],[25.1,22.7],[26.9,29.4],[91.9,12.9],[95.9,9.4],[100.1,2.2],[103.6,-7.8],[105.4,-17.3],[103.6,-33.3],[100.1,-38.6],[93.6,-41.6],[-0.9,-20.3]],"p":[]},{"o":"-","h":14.4,"b":4.2,"r":[[24.6,21.9],[21.1,17.2],[15.4,12.9],[14.4,12.4],[4.6,10.4],[3.6,10.4],[-22.9,16.4],[-36.4,-30.8],[-5.6,-38.3],[-6.9,-43.3],[-40.4,-35.3],[-64.1,-28.6],[-65.1,-28.1],[-65.6,-27.3],[-65.9,-26.3],[-65.9,-25.1],[-46.6,25.2],[-46.1,25.9],[-45.4,26.4],[-44.4,26.7],[-43.6,26.7],[-24.1,21.9],[4.1,15.7],[12.9,17.4],[17.6,20.9],[20.1,24.4],[21.9,30.9],[26.9,29.4]],"p":[]},{"o":"-","h":14.4,"b":0.0,"r":[[-59.9,-24.3],[-42.6,21.2],[-27.9,17.4],[-41.4,-29.6]],"p":[]},{"o":"-","h":14.4,"b":0.0,"r":[[21.9,30.9],[20.1,24.4],[17.6,20.9],[12.9,17.4],[4.1,15.7],[-24.1,21.9],[-43.6,26.7],[-44.4,26.7],[-45.4,26.4],[-46.1,25.9],[-46.6,25.2],[-65.9,-25.1],[-65.9,-26.3],[-65.6,-27.3],[-65.1,-28.1],[-64.1,-28.6],[-40.1,-35.3],[-6.9,-43.3],[-7.9,-46.8],[-92.6,-26.8],[-67.6,56.2],[-5.6,40.2]],"p":[]},{"o":"w364075080","h":77.1,"b":13.2,"r":[[2.9,-1.3],[3.4,2.2],[9.4,0.4],[9.4,2.2],[5.1,2.9],[5.9,5.9],[3.4,6.4],[4.6,8.7],[12.9,6.9],[13.6,8.7],[4.6,11.2],[5.1,13.4],[7.6,12.9],[8.1,15.9],[12.4,14.7],[12.4,16.4],[6.9,17.7],[8.1,21.2],[12.4,20.2],[12.9,20.7],[15.4,20.2],[15.4,21.2],[21.4,20.2],[20.6,18.2],[27.4,16.4],[27.9,18.2],[33.9,17.2],[33.9,15.9],[36.1,15.4],[36.1,14.2],[40.4,13.4],[39.9,9.9],[35.1,11.2],[34.4,9.4],[38.1,8.7],[37.4,5.9],[39.1,5.9],[38.6,3.4],[30.4,5.2],[29.6,2.9],[38.1,1.2],[37.4,-1.3],[36.1,-1.3],[35.1,-5.3],[36.1,-5.3],[35.1,-9.1],[27.9,-8.3],[27.4,-9.1],[21.9,-7.8],[22.6,-6.1],[15.4,-4.3],[15.4,-6.1],[9.4,-4.8],[9.4,-4.3],[6.9,-3.6],[6.9,-2.6]],"p":[]},{"o":"w464123053","h":77.1,"b":13.2,"r":[[-84.9,-21.3],[-83.9,-17.8],[-78.4,-19.1],[-77.9,-17.8],[-81.9,-16.8],[-81.4,-14.3],[-83.9,-13.8],[-83.1,-10.8],[-74.1,-13.1],[-73.6,-10.8],[-82.6,-9.1],[-81.9,-6.6],[-79.6,-7.3],[-78.9,-4.3],[-74.9,-5.3],[-74.9,-3.6],[-80.1,-2.6],[-79.6,1.2],[-74.9,-0.1],[-74.9,1.2],[-71.9,0.4],[-71.9,1.2],[-65.9,-0.1],[-66.4,-1.8],[-59.9,-3.6],[-59.4,-1.8],[-53.4,-3.1],[-53.4,-4.3],[-50.9,-4.8],[-51.6,-5.3],[-46.6,-6.6],[-47.9,-10.1],[-52.6,-9.1],[-52.6,-10.1],[-49.1,-11.3],[-49.6,-13.8],[-47.9,-14.3],[-48.6,-16.8],[-56.9,-14.8],[-57.4,-16.8],[-49.1,-19.1],[-49.6,-21.3],[-51.6,-20.8],[-52.1,-25.1],[-50.9,-25.6],[-52.1,-29.1],[-56.4,-28.1],[-56.9,-29.1],[-59.9,-28.1],[-59.9,-29.1],[-65.1,-28.1],[-65.1,-26.1],[-71.9,-24.3],[-72.4,-26.1],[-77.9,-25.1],[-77.9,-23.8],[-80.1,-23.3],[-80.1,-22.6]],"p":[]},{"o":"w464123054","h":77.1,"b":13.2,"r":[[59.6,-26.8],[60.6,-23.3],[66.1,-24.3],[66.1,-23.3],[61.9,-22.1],[62.6,-19.1],[60.6,-18.6],[61.4,-16.1],[70.4,-17.8],[70.9,-16.1],[61.9,-13.8],[62.6,-11.3],[64.4,-12.1],[64.9,-9.1],[69.1,-10.1],[69.6,-9.1],[64.4,-7.3],[64.9,-3.6],[69.6,-4.8],[69.6,-4.3],[72.1,-4.8],[72.6,-3.6],[78.6,-5.3],[78.1,-7.3],[84.6,-8.3],[85.1,-6.6],[91.1,-8.3],[90.6,-9.1],[92.9,-9.6],[92.9,-10.8],[97.6,-12.1],[96.6,-14.8],[91.9,-13.8],[91.1,-15.6],[95.4,-16.1],[94.1,-19.1],[95.9,-19.6],[95.4,-22.1],[86.9,-19.6],[86.4,-22.1],[95.4,-23.8],[94.9,-26.8],[92.9,-26.1],[91.9,-30.3],[92.9,-30.3],[92.4,-34.6],[87.6,-33.3],[87.6,-33.8],[84.6,-33.3],[84.6,-34.6],[78.6,-32.8],[79.1,-30.8],[72.6,-29.8],[72.1,-31.6],[66.1,-29.8],[66.6,-29.1],[63.6,-28.6],[64.4,-27.3]],"p":[]},{"o":"-","h":4.9,"b":0.0,"r":[[48.1,26.4],[57.6,24.4],[57.1,21.9],[47.6,24.2]],"p":[]},{"o":"w568612120","h":4.9,"b":4.2,"r":[[49.4,31.7],[58.9,29.7],[57.6,24.4],[48.1,26.4]],"p":[]}]};
D.sun = {"A":[1.448194,103.819501],"B":[{"o":"w48581160","h":40.2,"b":0.0,"r":[[-58.7,-18.7],[33.4,-40.3],[34.9,-35.4],[37.7,-35.6],[40.3,-34.8],[43.3,-32.7],[45.5,-29.1],[47.4,-29.6],[49.0,-23.2],[50.4,-17.1],[55.2,3.4],[58.7,18.4],[49.8,20.9],[36.8,23.7],[-34.3,40.1],[-38.7,41.1],[-39.9,38.8],[-44.2,29.6],[-47.6,22.4],[-50.0,17.4],[-50.9,14.1],[-51.8,8.6],[-54.2,-0.1]],"p":[{"r":[[51.5,12.8],[45.5,14.0],[45.5,12.8],[42.5,13.5],[43.0,15.8],[38.3,17.0],[37.8,11.8],[50.3,9.3],[45.5,-6.7],[36.0,-4.5],[36.0,-5.5],[43.0,-7.2],[42.0,-10.2],[39.5,-12.7],[37.3,-13.2],[29.5,-11.5],[30.5,-8.0],[26.5,-7.2],[27.5,-3.2],[28.8,-3.7],[30.5,3.3],[33.0,2.8],[34.8,8.0],[34.3,8.8],[34.8,11.0],[21.5,15.3],[20.5,11.8],[13.3,13.5],[14.5,16.3],[11.5,17.0],[12.8,22.3],[3.0,24.8],[2.0,19.3],[-1.0,20.0],[-2.2,17.0],[-8.7,20.0],[-8.2,22.3],[-9.5,23.0],[-16.0,23.5],[-17.7,22.3],[-22.0,23.5],[-24.2,15.8],[-22.0,15.3],[-23.7,8.8],[-22.0,8.0],[-23.2,4.0],[-27.2,5.0],[-28.0,4.0],[-35.0,6.3],[-36.2,4.0],[-38.0,7.5],[-38.7,11.8],[-31.0,9.8],[-31.0,11.8],[-32.0,11.8],[-32.0,11.0],[-39.7,13.5],[-38.7,19.3],[-37.5,18.8],[-36.2,22.3],[-37.5,22.3],[-35.7,29.5],[-24.2,25.8],[-23.2,30.0],[-26.7,30.5],[-27.2,29.5],[-30.2,30.5],[-29.7,31.8],[-36.2,33.5],[-35.0,36.0],[-32.0,39.0],[49.8,21.0],[51.5,18.3]],"b":16.5,"t":40.2,"o":"w1167474290"},{"r":[[48.5,-30.0],[36.0,-25.2],[34.3,-31.7],[35.3,-32.2],[33.5,-39.2],[-55.5,-18.5],[-51.2,1.5],[-48.2,8.8],[-45.7,10.5],[-46.5,16.3],[-42.7,20.5],[-44.0,21.8],[-34.5,39.5],[49.8,21.0],[51.5,18.3],[58.0,16.3],[49.8,-18.0],[51.5,-18.5]],"b":0.0,"t":17.1,"o":"w1167474289"},{"r":[[36.0,-25.2],[34.3,-31.7],[35.3,-32.2],[33.5,-39.2],[-55.5,-18.5],[-51.7,-2.5],[-50.0,-0.7],[-17.7,-8.0],[-17.2,-6.7],[-19.0,-6.7],[-17.7,-3.2],[-16.5,-3.2],[-16.5,-2.5],[-11.7,-3.7],[-13.0,-8.0],[-14.7,-7.2],[-14.7,-8.5],[-8.2,-11.0],[-7.0,-5.0],[0.3,-6.7],[-1.0,-12.0],[-0.5,-12.7],[1.3,-7.2],[8.0,-9.2],[6.8,-14.5],[11.5,-15.7],[13.3,-9.2],[16.3,-9.7],[16.3,-10.2],[19.3,-11.5],[18.0,-15.0],[15.0,-14.5],[15.0,-15.0],[49.8,-24.5],[48.5,-30.0]],"b":16.5,"t":20.4,"o":"w1167474292"},{"r":[[43.0,-32.7],[40.3,-34.7],[34.8,-35.2],[35.3,-32.2],[34.3,-31.7],[36.0,-25.2],[42.0,-27.0],[45.5,-29.2]],"b":0.0,"t":17.1,"o":"w1167474291"}]}]};
D.bpp = {"A":[1.380008,103.764312],"B":[{"o":"w173144799","h":14.4,"b":0.0,"r":[[-56.4,-59.8],[12.8,81.2],[56.8,59.9],[-12.9,-81.3]],"p":[]}]};
D.beau = {"A":[1.463344,103.836881],"B":[{"o":"w426547269","h":17.9,"b":0.0,"r":[[0.8,17.7],[2.1,11.7],[11.6,13.5],[13.3,4.5],[18.8,5.7],[21.8,-9.5],[9.8,-12.0],[9.3,-7.8],[0.8,-9.0],[2.6,-16.3],[-7.4,-18.0],[-8.7,-10.8],[-16.9,-12.5],[-19.9,1.0],[-12.2,2.7],[-14.7,14.7]],"p":[]}]};
D.nur = {"A":[1.440714,103.771863],"B":[{"o":"w194283783","h":14.4,"b":0.0,"r":[[-20.5,-17.3],[-22.8,-11.3],[-25.3,-12.6],[-29.5,-2.6],[-26.5,-1.3],[-28.3,3.4],[-28.3,16.4],[22.0,16.4],[34.0,-13.1],[24.2,-17.3],[23.7,-14.3],[17.7,-16.8],[15.2,-10.8],[-1.3,-17.8]],"p":[]}],"X":[{"o":"w1056457532","h":3.7,"b":0.0,"r":[[22.0,16.4],[-28.3,16.4],[-28.3,14.2],[-30.5,14.2],[-30.0,19.4],[22.5,18.9],[26.0,14.7],[36.7,-12.1],[34.0,-13.1]]},{"o":"w1056457533","h":4.8,"b":0.0,"r":[[15.2,-10.8],[19.0,-20.3],[5.7,-20.3],[3.5,-15.6]]},{"o":"w1056457534","h":3.7,"b":0.0,"r":[[-1.3,-17.8],[-2.0,-23.8],[-20.5,-23.8],[-20.5,-17.3]]}]};
D.ycks = {"A":[1.38302,103.84688],"B":[{"o":"-","h":10.2,"b":0.0,"r":[[-82.7,15.7],[-74.2,21.2],[-18.2,-70.3],[-27.2,-75.5]],"p":[]},{"o":"-","h":13.7,"b":0.0,"r":[[-11.7,-80.8],[-8.0,-83.3],[-5.7,-86.8],[-4.0,-95.0],[-5.7,-99.3],[-8.7,-102.8],[-12.2,-105.8],[-17.0,-106.3],[-21.7,-105.8],[-26.0,-104.0],[-29.5,-100.5],[-31.5,-96.3],[-31.5,-91.5],[-30.2,-87.3],[-27.7,-83.8],[-24.7,-80.8],[-20.7,-79.8],[-15.7,-79.8]],"p":[]},{"o":"-","h":11.5,"b":0.0,"r":[[-86.2,41.2],[-82.7,39.0],[-80.2,35.5],[-78.5,31.2],[-78.5,27.0],[-80.2,23.0],[-82.7,19.2],[-87.0,16.5],[-91.7,15.2],[-96.5,15.7],[-100.7,18.2],[-103.5,21.7],[-106.0,26.0],[-106.0,30.7],[-104.7,34.7],[-102.5,38.2],[-99.5,40.7],[-95.2,42.5],[-90.5,42.5]],"p":[]}]};
D.wst = {"A":[1.434573,103.780835],"B":[{"o":"w125344380","h":12.7,"b":0.0,"r":[[-102.5,3.9],[-91.3,15.2],[6.7,-83.8],[-3.5,-93.8],[-16.5,-80.8],[-22.0,-86.1],[-29.8,-78.3],[-25.0,-73.6],[-41.0,-57.1],[-46.5,-63.1],[-67.3,-42.3],[-62.5,-37.6],[-78.8,-20.8],[-84.8,-26.3],[-94.3,-16.8],[-88.3,-10.8]],"p":[]},{"o":"-","h":11.0,"b":0.0,"r":[[-60.8,34.9],[-70.3,25.4],[-60.8,16.4],[-64.3,12.9],[2.5,-54.1],[-2.8,-59.3],[-1.8,-60.6],[-2.8,-61.8],[-86.5,21.2],[-76.3,31.2],[-78.8,33.7],[-70.3,41.9],[-72.8,44.9],[-71.5,46.2]],"p":[]}]};
D.cbp = {"A":[1.443224,103.830536],"B":[{"o":"w720898306","h":11.1,"b":0.0,"r":[[6.7,-23.8],[2.0,-20.8],[-17.8,-53.5],[-20.0,-54.5],[-22.0,-54.0],[-40.5,-42.8],[-40.5,-38.5],[-16.5,-0.8],[-7.5,2.2],[-1.0,12.5],[-4.5,18.2],[10.2,43.7],[8.0,54.0],[13.2,62.7],[15.0,64.0],[22.7,61.5],[21.7,57.0],[21.0,57.5],[17.5,51.0],[18.7,51.0],[18.0,49.7],[37.7,37.2],[28.2,22.0],[30.0,20.7],[19.2,0.5],[21.0,-1.3]],"p":[]}]};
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
// a horizontal bar from p to q at height y, kept only where it lies inside plan P (2 m pieces)
function clipSeg(o, P, p, q, y, r){ const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(L/2)); let s0 = -1;
  for (let k = 0; k <= n; k++){ const t = k/n, x = lerp(p[0], q[0], t), z = lerp(p[1], q[1], t), ins = k < n && inPolyS(P, lerp(p[0], q[0], (k + 0.5)/n), lerp(p[1], q[1], (k + 0.5)/n));
    if (ins && s0 < 0) s0 = t; if (!ins && s0 >= 0){ segP(o, [lerp(p[0], q[0], s0), y, lerp(p[1], q[1], s0)], [x, y, z], r, 4); s0 = -1; } } }
// hip roof over an arbitrary quadrilateral Q (corners in order; Q[0]-Q[1] and Q[2]-Q[3] the long sides), eaves at y, rise h, overhang ov
function hipQ(o, Q, y, h, ov){ const P = ov ? offP(Q, -ov) : Q, [A, B2, C, Dd] = P.map(p => [p[0], y, p[1]]);
  const m1 = [(A[0] + Dd[0])/2, (A[2] + Dd[2])/2], m2 = [(B2[0] + C[0])/2, (B2[2] + C[2])/2], L = Math.hypot(m2[0] - m1[0], m2[1] - m1[1]), w = (Math.hypot(Dd[0] - A[0], Dd[2] - A[2]) + Math.hypot(C[0] - B2[0], C[2] - B2[2]))/4, t = Math.min(0.45, w/L);
  const r1 = [lerp(m1[0], m2[0], t), y + h, lerp(m1[1], m2[1], t)], r2 = [lerp(m1[0], m2[0], 1 - t), y + h, lerp(m1[1], m2[1], 1 - t)];
  quadP(o, A, r1, r2, B2); quadP(o, C, r2, r1, Dd); triP(o, Dd, r1, A); triP(o, B2, r2, C); }
// deeper foundation skirt for buildings on sloping ground (hill sites): down to y = -14
const deepF = (B, P) => wallP(B.p(FOUND50), P, -14, -4.9);
// ---- lm50/sg50g helpers ----
// clip plan polygon P to the half-plane u >= c (keep = 1) or u <= c (keep = -1) of frame f (u along f's angle); Sutherland-Hodgman
function clipU(P, f, c, keep){ const out = [], U = p => f.L(p[0], p[1])[0], In = p => keep > 0 ? U(p) >= c : U(p) <= c;
  for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i + 1) % P.length], ia = In(a), ib = In(b);
    if (ia) out.push(a); if (ia !== ib){ const ua = U(a), ub = U(b), t = (c - ua)/(ub - ua); out.push([a[0] + (b[0] - a[0])*t, a[1] + (b[1] - a[1])*t]); } }
  return out; }
// stadium / running-track outline: straights of length L along angle ang, semicircle ends radius R, centred (cx, cz); n points per end
function ovalPts(cx, cz, L, R, ang, n){ const f = frame(cx, cz, ang), P = []; n = n || 12;
  for (let i = 0; i <= n; i++){ const a = -HP + PI*i/n; P.push(f.P(L/2 + Math.cos(a)*R, Math.sin(a)*R)); }
  for (let i = 0; i <= n; i++){ const a = HP + PI*i/n; P.push(f.P(-L/2 + Math.cos(a)*R, Math.sin(a)*R)); }
  return P; }
// a flat ring between an outer and an inner closed polygon of the same point count at y (track surface, roof rim)
function ringCapP(o, Po, Pi, y){ const n = Po.length; for (let i = 0; i < n; i++){ const j = (i + 1) % n; quadP(o, [Po[i][0], y, Po[i][1]], [Pi[i][0], y, Pi[i][1]], [Pi[j][0], y, Pi[j][1]], [Po[j][0], y, Po[j][1]]); } }
// rows of solar panels (dark blue-grey, tilted slightly) over plan P at y, rows along angle ang every `pitch` m, `w` m wide, kept inside P (inset `ins`)
function solarP(o, P, y, ang, pitch, w, ins){ const Q = ins ? offP(P, ins) : P, X = uvBox([Q], 0, 0, ang), f = X.f;
  for (let v = X.v0 + pitch/2; v < X.v1; v += pitch){ const a = f.P(X.u0, v), b = f.P(X.u1, v), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L/2.5));
    let s0 = -1; for (let k = 0; k <= n; k++){ const t = k/n, ins2 = k < n && inPolyS(Q, lerp(a[0], b[0], (k + 0.5)/n), lerp(a[1], b[1], (k + 0.5)/n));
      if (ins2 && s0 < 0) s0 = t; if (!ins2 && s0 >= 0){ const p = [lerp(a[0], b[0], s0), lerp(a[1], b[1], s0)], q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], du = [(q[0] - p[0]), (q[1] - p[1])];
        const nv = [-Math.sin(ang)*w/2, Math.cos(ang)*w/2];
        quadP(o, [p[0] - nv[0], y + 0.3, p[1] - nv[1]], [p[0] + nv[0], y + 0.8, p[1] + nv[1]], [q[0] + nv[0], y + 0.8, q[1] + nv[1]], [q[0] - nv[0], y + 0.3, q[1] - nv[1]]); s0 = -1; } } } }
// open-sided canopy hall on plan P: roof slab (t thick) at y, posts every `col` m along an inset outline, fascia band; returns nothing
function hallP(B, P, y, t, col, ROOF, POST, FAS){ const Q = offP(P, 1.0);
  capDn(B.p(FAS || ROOF), P, y); wallP(B.p(FAS || ROOF), P, y, y + t); capP(B.p(ROOF), P, y + t);
  for (const [x, z] of alongP(Q, col || 9)) segP(B.p(POST), [x, 0.3, z], [x, y, z], 0.32, 6); }
// steel truss between two points p, q (plan [x, z]) from y0 (bottom chord) to y1 (top chord), panels ~pw m, chord radius r
function trussP(o, p, q, y0, y1, pw, r){ const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(2, Math.round(L/(pw || 3)));
  const P = t => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
  segP(o, [p[0], y0, p[1]], [q[0], y0, q[1]], r, 4); segP(o, [p[0], y1, p[1]], [q[0], y1, q[1]], r, 4);
  for (let k = 0; k <= n; k++){ const a = P(k/n); segP(o, [a[0], y0, a[1]], [a[0], y1, a[1]], r*0.8, 4);
    if (k < n){ const b = P((k + 1)/n); if (k % 2) segP(o, [a[0], y0, a[1]], [b[0], y1, b[1]], r*0.7, 4); else segP(o, [a[0], y1, a[1]], [b[0], y0, b[1]], r*0.7, 4); } } }
// a palm (trunk + fronds as thin slabs) into batches
function palmP(oT, oL, x, y, z, h, R){ segP(oT, [x, y, z], [x + (R() - 0.5)*0.6, y + h, z + (R() - 0.5)*0.6], 0.16, 5);
  for (let i = 0; i < 7; i++){ const a = i/7*TAU + R(), c = Math.cos(a), s = Math.sin(a), L = 2.2 + R()*0.6;
    quadP(oL, [x - s*0.25, y + h, z + c*0.25], [x + s*0.25, y + h, z - c*0.25], [x + c*L + s*0.15, y + h - 0.9, z + s*L - c*0.15], [x + c*L - s*0.15, y + h - 0.9, z + s*L + c*0.15]); } }
// floodlight mast: pole + lamp head turned towards (tx, tz)
function floodP(oP, oL, x, z, h, tx, tz){ segP(oP, [x, 0.3, z], [x, h, z], 0.35, 6); const a = Math.atan2(tz - z, tx - x);
  boxP(oL, 4.2, 2.4, 0.6, x + Math.cos(a)*0.6, h, z + Math.sin(a)*0.6, -a + HP); }
// tiered open terrace (stadium seating) on the rectangle u0..u1 x v0..v1 of frame f, rising towards +v (dir 1) or -v (dir -1), n rows of rh x rd
function terraceF(oS, oR, f, u0, u1, v0, v1, n, rh, rd, dir){ for (let i = 0; i < n; i++){ const a = dir > 0 ? v0 + i*rd : v1 - (i + 1)*rd, b = a + rd, y = 0.3 + (i + 1)*rh;
  bxF(i % 2 ? oS : oR, f, u0, u1, 0.3, y, Math.max(v0, Math.min(a, b)), Math.min(v1, Math.max(a, b))); } }
// plan area of P
const areaP = P => Math.abs(sArea(P));
// hipped roof as a loft from the eaves outline (P grown by ov) at y to an inset of P (d > 0: offP insets) at y + h, flat top capped;
// d must stay below half the narrowest width of P so the inset does not fold over
function hipLoft(o, P, y, h, d, ov, oTop){ const E = offP(P, -(ov || 0)), T = offP(P, d);
  loftP(o, [E.map(p => [p[0], y, p[1]]), T.map(p => [p[0], y + h, p[1]])]); capP(oTop || o, T, y + h); capDn(o, E, y); }
// onion dome: lathe of onionPr on a drum, finial
function domeP(oD, oF, x, z, r, y, k){ latheP(oD, onionPr(r, y, k || 1.5, 12), x, z, 16); latheP(oF, [[0.12, y + r*(k || 1.5) - 0.1], [0.18, y + r*(k || 1.5) + 0.4], [0.02, y + r*(k || 1.5) + 1.4]], x, z, 6); }
// cap that falls back to a centroid fan when the ear-cut triangulation loses area (near-degenerate clipped outlines)
function capSafe(o, P, y){ const t = []; capP(t, P, y); let a = 0; for (let i = 0; i < t.length; i += 9) a += Math.abs((t[i+3] - t[i])*(t[i+8] - t[i+2]) - (t[i+6] - t[i])*(t[i+5] - t[i+2]))/2;
  if (Math.abs(a - areaP(P)) < 0.02*areaP(P)){ for (const v of t) o.push(v); return; }
  const c = pcen(P); for (let i = 0; i < P.length; i++){ const p = P[i], q = P[(i + 1) % P.length]; o.push(c[0], y, c[1], q[0], y, q[1], p[0], y, p[1]); } }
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
// ================= Seletar Airport Passenger Terminal, Seletar Aerospace (sgseletarterm, hero; 3HP Architects, opened Dec 2018) =================
// Verified: a partly two-storey terminal of 9,500-10,000 m2 GFA beside three aircraft stands, departure and arrival halls side by side on the
// ground floor, a landscaped garden courtyard in the middle of the terminal reached from the entrance drop-off, a "modern tropical look" on
// the facade and inside with "warm woody tones" (Changi Airport Group press release, constructionplusasia, passengerterminaltoday).
// Plan: OSM w628368920 "Seletar Airport Passenger Terminal" (2 levels) + the two app pieces along its south-east side (the drop-off canopy,
// 7 m in the data). The satellite view shows the roof as a large light-grey main hall roof, a lower roof over the south-west part, the planted
// courtyard (~20 x 22 m) and a long skylit canopy along the landside. Estimates: heights (main hall 12 m, lower wing 8 m, canopy 7 m), the
// courtyard's exact outline (from the satellite view), the timber-look battens and soffits (standing for the "warm woody tones"), glazing.
// Night: lit glazing, warm soffits.
{
const C0 = pcen(D.sel.B[0].r), L = PD('sel', C0), [M, K1, K2] = L, P = M.r;
K50('sgseletarterm', '实里达机场客运大厦', 'Seletar Airport Passenger Terminal', D.sel.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:13, lt:{m:1, c:'#fff0d6', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const GL = GLs('#4d5f68', 4.2, 3.0), WD = STs('#a8743f', 0.35), WD2 = STs('#8c5d31', 0.3), WH = STs('#e9e8e3', 0.6), RF = STs('#c9cccc', 0.55), RF2 = STs('#b9bdbe', 0.5),
    SOF = {c:'#b98450', m:0, lk:0.3, glow:'#ffd9a8', gk:0.55}, SKY = {c:'#d5e0e3', m:0, lk:0.8, glow:'#fff0d0', gk:0.5}, POST = STs('#d8d8d2', 0.5);
  const sh = p => [p[0] - C0[0], p[1] - C0[1]];
  let bi = 0, bl = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > bl){ bl = l; bi = i; } }
  const ang = edgeAng(P, bi), f = frame(0, 0, ang), V = p => f.L(p[0], p[1])[1];
  // the line between the main hall and the lower south-west roof, read off the satellite view (ref local (-41, -2) -> (35, 42))
  const la = sh([-41, -2]), lb = sh([35, 42]), fl = frame(la[0], la[1], Math.atan2(lb[1] - la[1], lb[0] - la[0])), VL = p => fl.L(p[0], p[1])[1], vl = 0, sgn = VL(sh([-30, -30])) < 0 ? -1 : 1;   // sgn: side of the main hall
  const clipVv = (Q, c, keep) => { const out = []; for (let i = 0; i < Q.length; i++){ const a = Q[i], b = Q[(i + 1) % Q.length], va = VL(a), vb = VL(b), ia = keep*(va - c) >= 0, ib = keep*(vb - c) >= 0;
    if (ia) out.push(a); if (ia !== ib){ const t = (c - va)/(vb - va); out.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t)]); } } return out; };
  const dd = Q => Q.filter((p, i) => { const q = Q[(i + 1) % Q.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.3; });
  const HALL = dd(clipVv(P, vl, sgn)), LOW = dd(clipVv(P, vl, -sgn));
  const CY = [sh([22, 6]), sh([44, 6]), sh([44, 28]), sh([22, 28])].map(p => p);    // courtyard (satellite)
  foundP(B.p(FOUND50), P); capP(B.p(PAVE50), P, 0.3);
  // ---- ground-floor envelope: glazing behind timber-look battens, white soffit band ----
  wallP(B.p(GL), offP(P, 0.8), 0.3, 7.4);
  { const t = []; capHoleP(t, P, [CY.slice().reverse()], 7.4); const o = B.p(SOF); for (let i = 0; i < t.length; i += 9){ const ny = (t[i+5] - t[i+2])*(t[i+6] - t[i]) - (t[i+3] - t[i])*(t[i+8] - t[i+2]); if (ny < 0) o.push(t[i], t[i+1], t[i+2], t[i+3], t[i+4], t[i+5], t[i+6], t[i+7], t[i+8]); else o.push(t[i], t[i+1], t[i+2], t[i+6], t[i+7], t[i+8], t[i+3], t[i+4], t[i+5]); } }   // ground-floor soffit, open over the courtyard wallP(B.p(WH), P, 7.4, 8.2);
  for (const e of edgesF(P)){ if (e.L < 3) continue; const n = Math.round(e.L/1.2); for (let k = 1; k < n; k++){ const u = k*e.L/n; fbox(B.p(k % 2 ? WD : WD2), e.F, u - 0.06, u + 0.06, 0.3, 7.4, -0.7, -0.1); } }
  // ---- lower south-west roof (8.2 m) ----
  if (LOW.length > 2){ capHoleP(B.p(RF2), P, [CY.slice().reverse()], 8.25); parP(B.p(WH), LOW, 8.2, 8.9, 0.25); plantP(B, scP(LOW, 0.25), 8.2, 0.5, 1.6); }
  // ---- main hall: clerestory band 8.2-11.4 m, light-grey roof with a fascia; a hole over the courtyard ----
  if (HALL.length > 2){ const Hn = offP(HALL, 1.0);
    wallP(B.p(GL), Hn, 8.2, 11.4); for (const e of edgesF(Hn)){ const n = Math.round(e.L/2.4); for (let k = 1; k < n; k++) fbox(B.p(WD), e.F, k*e.L/n - 0.08, k*e.L/n + 0.08, 8.2, 11.4, 0, 0.35); }
    const Ro = offP(HALL, -0.6), cyIn = CY.every(p => inPolyS(Ro, p[0], p[1]));
    if (cyIn) capHoleP(B.p(RF), Ro, [CY.slice().reverse()], 12.0); else capP(B.p(RF), Ro, 12.0);
    wallP(B.p(WH), Ro, 11.4, 12.2);
    // roof seams
    const X = uvBox([Ro], 0, 0, ang); for (let u = X.u0 + 6; u < X.u1 - 2; u += 6) clipSeg(B.p(RF2), Ro, X.f.P(u, X.v0), X.f.P(u, X.v1), 12.08, 0.06);
  }
  // ---- the garden courtyard: glazed walls round a planted court with trees ----
  wallP(B.p(GL), CY, 0.3, 11.4); capP(B.p(GRN50), offP(CY, 0.4), 0.45);
  for (const [x, z] of alongP(offP(CY, 4), 5.5)) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 0.45, z, 0.75, R);
  { const c = pcen(CY); treeP(B.p('#5b4a3a'), B.p(GRN50b), c[0], 0.45, c[1], 1.0, R); }
  // ---- landside drop-off canopy (the two app pieces): roof at 7 m with skylights, timber-look soffit, slender posts ----
  for (const Kp of [K1, K2]){ const Q = Kp.r; capDn(B.p(SOF), Q, 6.4); wallP(B.p(WH), Q, 6.4, 7.0); capP(B.p(RF), Q, 7.0);
    const X = obb50(Q); for (let u = X.u0 + 4; u < X.u1 - 4; u += 9){ const S = rectF(X.f, u, u + 4.5, X.v0 + 1.0, X.v1 - 1.0); if (S.every(p => inPolyS(offP(Q, 0.3), p[0], p[1]))) blkP(B, S, 7.0, 7.6, SKY, SKY); }
    for (const [x, z] of alongP(offP(Q, 0.8), 9)) if (!inPolyS(offP(P, -0.2), x, z)) segP(B.p(POST), [x, 0.3, z], [x, 6.4, z], 0.18, 6); }
  B.flush(g); return g; }});
}
// ================= Woodlands Checkpoint, Woodlands Crossing (sgwoodlandsckpt + sgwoodlandsckpt2, hero; PWD Consultants, opened 1999) =================
// Verified (Wikipedia, OSM): the land checkpoint at the Singapore end of the Causeway, opened 1999 on partly reclaimed land; it clears cars,
// buses, lorries, motorcycles and pedestrians; a footbridge links it to the Woodlands Train Checkpoint (opened 1998, not part of this key).
// OSM maps the complex as w450538612 "Woodlands Checkpoint" with "Woodlands Checkpoint (Block B)" and many building=roof canopies over the
// vehicle lanes (w450538618, w450538609, w450538613, w450538615, w545052049, r10540837 "Old Woodlands Checkpoint" for motorcycles).
// Plan: the app's pieces of the complex from the corrected ref SC/lm50/sg50g/ref_sg50g_1.json (anchor 1.4461, 103.7690; r 380): every piece
// north of the bus / pedestrian block in this key, the southern block (bus halls, departure bays) in sgwoodlandsckpt2 (label:false), so
// neither hull covers the train checkpoint. The satellite view shows long vehicle halls running NNW-SSE with solar panels in rows on their
// roofs, enclosed blocks with planted roof courts between them, and covered lanes.
// Estimates: canopy heights (8 m; the data's 3.6-4.7 m are building=roof defaults), wall colours (light grey and white with blue-grey
// glazing), window rhythm, the solar rows' pitch. Building heights are the data's. No signs, no text.
// Night: lit windows, bright canopy undersides over the lanes.
function ckptBuild(k, C0, L){ return function(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#dfe0dc', 0.5), W2 = STs('#bfc3c4', 0.45), GL = GLs('#4f6872', 4.2, 2.8), RF = STs('#c6c9c9', 0.5), PV = {c:'#2d3f57', m:0, lk:0.9},
    SOF = {c:'#e6e6e0', m:0, glow:'#fff4dc', gk:0.7}, POST = STs('#d2d4d2', 0.5), GRN = GRN50;
  const HA = 111*PI/180;   // the halls' long axis (NNW-SSE)
  const canopy = new Set(['w450538618', 'w545052049', 'w450538609', 'w450538613', 'w450538615']);
  for (const b of L){ const P = b.r, A = areaP(P); if (A < 30) continue;
    const X = obb50(P);
    if (canopy.has(b.o)){
      hallP(B, P, 8.0, 0.9, 10, RF, POST, W2);
      if (A > 1000) solarP(B.p(PV), P, 8.9, HA, 3.4, 2.8, 0);
      continue; }
    if (b.b > 0.6){ raisedP(B, P, b.b, b.h, W, RF, A > 300 ? 9 : 0, POST); bandAtP(B.p(GL), P, b.b + 1.4, Math.min(2.6, b.h - b.b - 2), 0.06);
      if (b.h - b.b > 9) bandAtP(B.p(GL), P, b.b + 5.6, 2.6, 0.06);
      if (A > 900) solarP(B.p(PV), P, b.h, HA, 3.4, 2.8, 0); continue; }
    foundP(B.p(FOUND50), P); wallP(B.p(A > 5000 ? W2 : W), P, 0.3, b.h); capP(B.p(RF), P, b.h); wallP(B.p(W), P, b.h, b.h + 1.0);
    if (b.h > 6) for (let y = 4.2; y < b.h - 1.5; y += 4.2) bandAtP(B.p(GL), P, y - 2.8, 2.4, 0.06);
    if (b.h > 6) facadeP(B, P, 0.3, b.h, {mul:W2, bay:4.5, fd:0.3, fw:0.12, fh:4.2, bands:false});
    if (A > 5000){ // long vehicle hall: open lane bays along the sides at ground, clerestory band, solar rows on the roof
      for (const e of edgesF(P)){ if (e.L < 60) continue; const n = Math.round(e.L/12); for (let i = 0; i < n; i++) fbox(B.p(SOF), e.F, i*e.L/n + 1.2, (i + 1)*e.L/n - 1.2, 0.3, 5.6, 0.02, 0.06); }
      solarP(B.p(PV), P, b.h + 0.05, HA, 3.4, 2.8, 0); }
    else if (A > 1200){ // enclosed block: a planted roof court and plant
      capP(B.p(GRN), scP(P, 0.72), b.h + 0.1); plantP(B, P, b.h, 0.18, 2.6); }
  }
  plainX(B, k, C0);
  B.flush(g); return g; }; }
{
const C0 = pcen(D.ck.B[0].r), L = PD('ck', C0);
K50('sgwoodlandsckpt', '兀兰关卡', 'Woodlands Checkpoint', D.ck.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:17, lt:{m:1, c:'#f4f7ff', k:0.45}, build:ckptBuild('ck', C0, L)});
}
{
const C0 = pcen(D.ck2.B[2].r), L = PD('ck2', C0);
K50('sgwoodlandsckpt2', '兀兰关卡（南座）', 'Woodlands Checkpoint (south block)', D.ck2.A, C0, {label:false, r:rOf(L.map(b => b.r)) + 3, h:13, lt:{m:1, c:'#f4f7ff', k:0.45}, build:ckptBuild('ck2', C0, L)});
}
// ================= Bishan, Thomson and Ang Mo Kio (medium detail) =================

// ---- Junction 8, 9 Bishan Place (sgjunction8): OSM w620515713 "Junction 8" with its parts w741897577 (mall podium, 4 levels; app 0-13.8 m)
// and w103290794 (office tower, 11 levels from level 4; app 13.2-36.9 m). Estimates: the tower top (~50 m from its 15 levels at ~3.4 m; the
// app's 36.9 m is too low for 11 office storeys on a 4-storey podium), colours, facade rhythm. Night: lit windows.
{
const C0 = pcen(D.j8.B[0].r), [M] = PD('j8', C0), POD = PO(M.p, 'w741897577') || M, TW = PO(M.p, 'w103290794');
K50('sgjunction8', '第八站', 'Junction 8', D.j8.A, C0, {r:rOf([M.r]) + 3, h:51, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e3ddd2', 0.5), W2 = STs('#9a8f84', 0.4), GL = GLs('#3d5664', 4.2, 2.6), GLt = GLs('#4a6575', 3.4, 2.4), FR = STs('#d8dadb', 0.6);
  mall50(B, M.r, 0, 13.8, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.4, par:1.0, fb:7});
  if (TW){ capDn(B.p(FR), TW.r, 13.2); tw50(B, TW.r, 13.8, 50.4, {sty:'rib', gl:GLt, fr:FR, mul:FR, fh:3.4, bay:3.0, sh:1.1});
    wallP(B.p(FR), offP(TW.r, -0.1), 50.4, 51.6); plantP(B, TW.r, 50.4, 0.35, 2.6); }
  plainX(B, 'j8', C0);
  B.flush(g); return g; }});
}

// ---- AMK Hub, 53 Ang Mo Kio Avenue 3 (sgamkhub): OSM w153136696 "Ang Mo Kio Hub" (opened 2007; OSM 7 levels incl. basements; app 17.7 m)
// with the three app pieces on its north side (17.7 m; one raised from 4.2 m), which the app draws as part of the hub. Estimates: facade
// (glass ribbons, white and grey cladding), roof plant. Night: lit windows.
{
const C0 = pcen(D.amk.B[0].r), L = PD('amk', C0);
K50('sgamkhub', '宏茂桥中心', 'AMK Hub', D.amk.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:19, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ecebe6', 0.55), W2 = STs('#7d8a92', 0.4), GL = GLs('#3e5a69', 4.4, 2.6);
  for (const b of L){ if (b.b > 0.6) raisedP(B, b.r, b.b, b.h, W, ROOF50, 0); else mall50(B, b.r, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:4.4, gk:0.45, par:1.0, fb:7.5}); }
  plantP(B, scP(L[0].r, 0.5), L[0].h, 0.45, 2.6);
  B.flush(g); return g; }});
}

// ---- Thomson Plaza, 301 Upper Thomson Road (sgthomsonplaza): opened 1979, 3 levels + basement (OSM w117035196); the model uses the app's seven
// pieces of the mall (11.1 m, two raised from 4.3 m) and rebuilds plainly the terrace houses its hull covers. Estimates: facade, colours.
// Night: lit windows.
{
const C0 = pcen(D.tp.B[0].r), L = PD('tp', C0);
K50('sgthomsonplaza', '汤申广场', 'Thomson Plaza', D.tp.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:12, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e0d0', 0.5), W2 = STs('#a3633f', 0.4), GL = GLs('#3e5560', 3.8, 2.6);
  for (const b of L){ if (b.b > 0.6) raisedP(B, b.r, b.b, b.h, W, ROOF50, 0); else mall50(B, b.r, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:3.8, gk:0.4, par:0.9, fb:6.5, can:areaP(b.r) > 1000 ? '#d9d6cf' : false}); }
  plainX(B, 'tp', C0);
  B.flush(g); return g; }});
}

// ---- Bishan Stadium, 5 Bishan Street 14 (sgbishanstadium): the app's grandstand pieces on the west side (14.6 m, one raised from 4.2 m) and
// the east terrace piece (6.1 m); the app also draws the pitch as a 17.1 m block (no OSM building) - this key replaces it with the pitch.
// The satellite view shows the roofed west grandstand, open terraces north (dark seats), east (red seats) and south (yellow seats), a red
// running surface round the pitch. Estimates: terrace sizes and heights (read off the satellite view), seat rows, roof form. Night: no lights modelled (masts not verified).
{
const C0 = pcen(D.bst.B[0].r), L = PD('bst', C0), [PI0, G1, G2, G3, E4] = L;
K50('sgbishanstadium', '碧山体育场', 'Bishan Stadium', D.bst.A, C0, {r:rOf(L.map(b => b.r)) + 30, h:15, lt:{m:0, c:'#fff6e8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const GRS = {c:'#4f8a3a', m:0, lk:0.1}, TRK = STs('#a5513d', 0.2), CON = STs('#cfcac0', 0.45), RF = STs('#e8e9e6', 0.6), W = STs('#d9d4c8', 0.5),
    SN = STs('#2f3b52', 0.3), SE = STs('#9b2f2f', 0.3), SS = STs('#b9a33e', 0.3), POST = STs('#c9cbc8', 0.5), LAMP = {c:'#fffbe8', m:0, glow:'#fff6d8', gk:1.2};
  const PP = PI0.r, X = obb50(PP); let ang = X.ang - HP; if (Math.cos(ang) < 0) ang += PI;
  const ex = (P, d) => offP(P, -d);
  capP(B.p(TRK), ex(PP, 7), 0.32); capP(B.p(GRS), PP, 0.36);
  // grandstand (data pieces): concrete stand, seat rake facing the pitch, white roof canopy
  for (const b of [G1, G2, G3]){ if (b.b > 0.6) raisedP(B, b.r, b.b, 7.5, W, CON, 0); else { foundP(B.p(FOUND50), b.r); wallP(B.p(W), b.r, 0.3, 7.5); capP(B.p(CON), b.r, 7.5); } }
  { const Q = G1.r, Y = obb50(Q), fr = Y.f, sgn = fr.L(0, 0)[1] > (Y.v0 + Y.v1)/2 ? 1 : -1;
    for (let i = 0; i < 9; i++){ const v0 = sgn > 0 ? Y.v1 - (i + 1)*1.6 : Y.v0 + i*1.6; bxF(B.p(i % 2 ? SE : CON), fr, Y.u0 + 1, Y.u1 - 1, 0.3, 1.0 + i*0.7, v0, v0 + 1.6); }
    const RQ = rectF(fr, Y.u0 - 1, Y.u1 + 1, Y.v0 - 2, Y.v1 + 2); capDn(B.p(RF), RQ, 13.6); wallP(B.p(RF), RQ, 13.6, 14.6); capP(B.p(RF), RQ, 14.6);
    for (let u = Y.u0; u <= Y.u1; u += 8){ const p = fr.P(u, sgn > 0 ? Y.v0 : Y.v1); segP(B.p(POST), [p[0], 0.3, p[1]], [p[0], 13.6, p[1]], 0.3, 6); }
    for (let u = Y.u0 + 2; u < Y.u1; u += 4){ const a = fr.P(u, Y.v0 - 2), b2 = fr.P(u, Y.v1 + 2); segP(B.p(POST), [a[0], 14.7, a[1]], [b2[0], 14.7, b2[1]], 0.12, 4); } }
  // open terraces (satellite): north, east, south of the pitch, rising away from it
  const pc = pcen(PP), F = frame(pc[0], pc[1], ang + 0.0);
  terraceF(B.p(SN), B.p(CON), F, -24, 30, -74, -60, 9, 0.45, 1.55, -1);
  terraceF(B.p(SE), B.p(CON), frame(pc[0], pc[1], ang + HP), -46, 38, -64, -44, 11, 0.45, 1.8, -1);
  terraceF(B.p(SS), B.p(CON), F, -29, 29, 58, 83, 12, 0.45, 2.0, 1);
  if (E4){ foundP(B.p(FOUND50), E4.r); }
  plainX(B, 'bst', C0);
  B.flush(g); return g; }});
}
// ================= Ang Mo Kio and Yio Chu Kang campuses (medium detail) =================

// ---- ITE College Central, 2 Ang Mo Kio Drive (sgitecentral): RSP Architects, opened January 2013 on 10.6 ha (Yahoo / propertyguru "6 fun
// facts"); an eight-lane running track and a swimming pool among its facilities. Plan: the app's college outline r7771896 (ITE College Central,
// OSM 8 levels) and its finger blocks (app pieces 14.5-19.7 m), the other app pieces under its hull rebuilt plainly. The satellite view shows
// the finger blocks radiating west from a curved spine with green roofs, four round drums on the spine and the running track east of it.
// Estimates: the spine / podium height (8 m), roof colours, the drums (positions and ~16 m diameter from the satellite view, height), the
// track's size (measured on the satellite view, ~151 x 95 m). Night: lit windows.
{
const C0 = pcen(D.itec.B[0].r), L = PD('itec', C0), O = L[0], F = L.slice(1);
const sh = p => [p[0] - C0[0], p[1] - C0[1]];
K50('sgitecentral', '工艺教育学院中区学院', 'ITE College Central', D.itec.A, C0, {r:rOf(L.map(b => b.r).concat([ovalPts(...sh([113, 9]), 56, 47.5, HP, 10)])) + 3, h:21, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#eeeeea', 0.55), W2 = STs('#9aa4a8', 0.45), GL = GLs('#3f5a66', 4.0, 2.6), GR = {c:'#5d8a4a', m:0, lk:0.15}, GR2 = {c:'#7aa36a', m:0, lk:0.2},
    TRK = STs('#a5513d', 0.2), GRS = {c:'#3f7c33', m:0, lk:0.1}, DR = STs('#e9e9e4', 0.6);
  // podium / spine on the whole outline
  foundP(B.p(FOUND50), O.r); wallP(B.p(W2), O.r, 0.3, 8); capP(B.p(ROOF50), O.r, 8); bandAtP(B.p(GL), O.r, 2.0, 2.6, 0.06); bandAtP(B.p(GL), O.r, 5.6, 1.8, 0.06);
  // finger blocks: white walls, glass ribbons, planted roofs
  for (const b of F){ const P = b.r; if (areaP(P) < 200) continue; const y1 = b.h;
    wallP(B.p(W), P, 8, y1); capP(B.p(GR), offP(P, 0.6), y1 + 0.05); capP(B.p(ROOF50), P, y1); wallP(B.p(W), P, y1, y1 + 1.0);
    for (let y = 9.2; y < y1 - 1.2; y += 4.0) bandAtP(B.p(GL), P, y, 2.4, 0.06);
    for (const [x, z] of alongP(offP(P, 3), 9)) if (R() < 0.5) treeP(B.p('#5b4a3a'), B.p(GR2), x, y1 + 0.1, z, 0.6, R); }
  // round drums on the spine (satellite)
  for (const c of [[64, -60], [47, -18], [40, 38], [49, 84]].map(sh)){ latheP(B.p(DR), [[8, 8], [8, 14], [7.2, 16], [4, 17.6], [0.01, 18]], c[0], c[1], 20); }
  // running track and field east of the spine
  { const c = sh([113, 9]), Po = ovalPts(c[0], c[1], 56, 47.5, HP, 14), Pi = ovalPts(c[0], c[1], 56, 40, HP, 14);
    ringCapP(B.p(TRK), Po, Pi, 0.34); capP(B.p(GRS), Pi, 0.34); }
  plainX(B, 'itec', C0);
  B.flush(g); return g; }});
}

// ---- Nanyang Polytechnic, 180 Ang Mo Kio Avenue 8 (sgnyp): the central Block A (OSM r2665148 "Block A", app 15.8 m) with the small app
// pieces at its heart and the two covered links north and south of it. Estimates: facade, colours, roof. Night: lit windows.
{
const C0 = pcen(D.nyp.B[0].r), L = PD('nyp', C0);
K50('sgnyp', '南洋理工学院', 'Nanyang Polytechnic', D.nyp.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:20, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e7e4dc', 0.5), W2 = STs('#b0412f', 0.4), GL = GLs('#3d5561', 4.0, 2.6), RF = STs('#c9cbc7', 0.5);
  for (const b of L){ const P = b.r, A = areaP(P);
    if (A > 5000){ foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, b.h); capP(B.p(RF), P, b.h); wallP(B.p(W2), P, b.h, b.h + 1.0);
      for (let y = 1.2; y < b.h - 1.5; y += 4.0) bandAtP(B.p(GL), P, y, 2.4, 0.06); plantP(B, P, b.h, 0.3, 2.4); }
    else if (A > 120) low50(B, P, 0.3, b.h, {wall:W, gl:GL, fh:4.0, par:0.8});
    else { foundP(B.p(FOUND50), P); blkP(B, P, 0.3, b.h, W, RF); } }
  B.flush(g); return g; }});
}

// ---- Yio Chu Kang Stadium, 200 Ang Mo Kio Avenue 9 (sgycks): OSM leisure=stadium w37396157; the app's grandstand piece on the north-west side
// (10.2 m) with the two round pieces at its ends (13.7 / 11.5 m). The satellite view shows the long roofed grandstand, round structures at both
// its ends, the running track and pitch. Estimates: the track (standard 400 m, 8 lanes, placed on the satellite view), stand rake and roof.
// Night: no lights modelled.
{
const C0 = [5.8, 2.9], L = PD('ycks', C0), [G, T1, T2] = L;
K50('sgycks', '杨厝港体育场', 'Yio Chu Kang Stadium', D.ycks.A, C0, {r:rOf(L.map(b => b.r).concat([ovalPts(0, 0, 84.4, 46.1, -52*PI/180, 10)])) + 3, h:14, lt:{m:0, c:'#fff6e8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const TRK = STs('#b0573f', 0.2), GRS = {c:'#4f8a3a', m:0, lk:0.1}, CON = STs('#d3cec4', 0.45), RF = STs('#e6e7e4', 0.6), SE = STs('#8f9aa3', 0.3), W = STs('#dcd8ce', 0.5), POST = STs('#c9cbc8', 0.5);
  const a = -52*PI/180, Po = ovalPts(0, 0, 84.4, 46.1, a, 14), Pi = ovalPts(0, 0, 84.4, 36.5, a, 14);
  ringCapP(B.p(TRK), Po, Pi, 0.34); capP(B.p(GRS), Pi, 0.34);
  { const Y = obb50(G.r), fr = Y.f, sgn = fr.L(0, 0)[1] > (Y.v0 + Y.v1)/2 ? 1 : -1;
    foundP(B.p(FOUND50), G.r); wallP(B.p(W), G.r, 0.3, 3.0); capP(B.p(CON), G.r, 3.0);
    for (let i = 0; i < 8; i++){ const v0 = sgn > 0 ? Y.v1 - (i + 1)*(Y.v1 - Y.v0)/8 : Y.v0 + i*(Y.v1 - Y.v0)/8; bxF(B.p(i % 2 ? SE : CON), fr, Y.u0 + 0.5, Y.u1 - 0.5, 3.0, 3.6 + i*0.55, v0, v0 + (Y.v1 - Y.v0)/8); }
    const RQ = rectF(fr, Y.u0, Y.u1, Y.v0 - 1.5, Y.v1 + 1.5); capDn(B.p(RF), RQ, 9.4); wallP(B.p(RF), RQ, 9.4, 10.2); capP(B.p(RF), RQ, 10.2);
    for (let u = Y.u0 + 2; u <= Y.u1 - 2; u += 9){ const p = fr.P(u, sgn > 0 ? Y.v0 : Y.v1); segP(B.p(POST), [p[0], 3.0, p[1]], [p[0], 9.4, p[1]], 0.25, 6); } }
  for (const T of [T1, T2]){ const c = pcen(T.r), r = Math.sqrt(areaP(T.r)/PI); foundP(B.p(FOUND50), T.r);
    latheP(B.p(W), [[r, 0.3], [r, T.h - 2.5], [r*0.98, T.h - 2.2]], c[0], c[1], 20); latheP(B.p(RF), [[r + 0.6, T.h - 2.2], [r*0.4, T.h], [0.01, T.h + 0.2]], c[0], c[1], 20);
    for (let k = 0; k < 10; k++){ const t = k/10*TAU; segP(B.p(POST), [c[0] + Math.cos(t)*(r + 0.3), 0.3, c[1] + Math.sin(t)*(r + 0.3)], [c[0] + Math.cos(t)*(r + 0.3), T.h - 2.4, c[1] + Math.sin(t)*(r + 0.3)], 0.15, 4); } }
  B.flush(g); return g; }});
}
// ================= Woodlands and Marsiling (medium detail) =================

// ---- Causeway Point, 1 Woodlands Square (sgcausewaypt): OSM w1395633020 "Causeway Point" (7 levels + 3 basements; app 24.3 m) + a small app
// piece on its east side. Estimates: facade (glass ribbons, light cladding), roof plant. Night: lit windows.
{
const C0 = pcen(D.csp.B[0].r), L = PD('csp', C0);
K50('sgcausewaypt', '长堤坊', 'Causeway Point', D.csp.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:26, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e9e6df', 0.55), W2 = STs('#5f7380', 0.4), GL = GLs('#3d5a6a', 4.2, 2.6);
  for (const b of L){ if (b.b > 0.6) raisedP(B, b.r, b.b, b.h, W, ROOF50, 0); else mall50(B, b.r, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.4, par:1.2, fb:7.5}); }
  plantP(B, scP(L[0].r, 0.55), L[0].h, 0.4, 3.0);
  B.flush(g); return g; }});
}

// ---- Woodlands Civic Centre, 900 South Woodlands Drive (sgwoodlandscivic): OSM w154159343 "Woodlands Civic Centre" (6 levels; app 18.1 m).
// Estimates: facade, colours, roof. Night: lit windows.
{
const C0 = pcen(D.civ.B[0].r), [M] = PD('civ', C0);
K50('sgwoodlandscivic', '兀兰市镇中心', 'Woodlands Civic Centre', D.civ.A, C0, {r:rOf([M.r]) + 3, h:20, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e4dfd4', 0.5), W2 = STs('#8a7f73', 0.4), GL = GLs('#3e5664', 3.4, 2.4);
  foundP(B.p(FOUND50), M.r); lobby50(B, M.r, 0.3, 4.6, 0.8); capP(B.p(ROOF50), offP(M.r, 0.8), 0.3); capDn(B.p(W), M.r, 4.6);
  wallP(B.p(W), M.r, 4.6, 18.1); capP(B.p(ROOF50), M.r, 18.1); wallP(B.p(W2), offP(M.r, -0.1), 18.1, 19.3);
  winP(B, M.r, 4.8, 17.6, 3.4, 3.0, 1.8, 1.9, GL, {minL:3}); ribP(B.p(W2), M.r, 4.6, 18.1, 3.4, 0.35, 0.08);
  plantP(B, scP(M.r, 0.6), 18.1, 0.35, 2.6);
  B.flush(g); return g; }});
}

// ---- Woodlands Health Campus, 17 Woodlands Drive 17 (sgwhc): corrected anchor (ref SC/lm50/sg50g/ref_sg50g_3.json, centre 1.424946, 103.794198):
// the campus, not only the "Woodlands Health Medical Centre" footprint the targets row picked. OSM: w1174515658 hospital outline (2 levels
// underground: the landscaped base), w1174515660 (acute and community hospital, 7 levels: the three long ward fingers), w1174515661 (Woodlands
// Health Medical Centre, specialist clinics, 7 levels), w1174515659 (Ren Ci @ Woodlands, long-term care, 7 levels); app heights 24.3 m.
// Estimates: base deck height (5 m), facade (white with window rows and planter ledges), roof gardens. Night: lit windows.
{
const C0 = pcen(D.whc.B[0].r), L = PD('whc', C0), [BS, H2, MC, RC] = L;
K50('sgwhc', '兀兰保健园', 'Woodlands Health Campus', D.whc.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:26, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#f0eee8', 0.55), W2 = STs('#c0bdb4', 0.45), GL = GLs('#3e4c55', 3.4, 2.2), GR = GRN50, GR2 = {c:'#6a9447', m:0, lk:0.12};
  foundP(B.p(FOUND50), BS.r); wallP(B.p(W2), BS.r, 0.3, 5); capP(B.p(GR), BS.r, 5); bandAtP(B.p(GL), BS.r, 1.2, 2.6, 0.06);
  for (const [x, z] of alongP(offP(BS.r, 5), 14)) if (![H2, MC, RC].some(b => inPolyS(offP(b.r, -2), x, z))) treeP(B.p('#5b4a3a'), B.p(GR2), x, 5, z, 0.8, R);
  for (const b of [H2, MC, RC]){ const P = b.r, y1 = b.h; foundP(B.p(FOUND50), P);
    wallP(B.p(W), P, 0.3, y1); capP(B.p(ROOF50), P, y1); wallP(B.p(W), offP(P, -0.1), y1, y1 + 1.2);
    winP(B, P, 5.4, y1 - 0.4, 3.4, 2.8, 1.8, 1.9, GL, {minL:3}); ledgeP(B.p(W2), P, 5.4 + 3.4, y1, 3.4, 0.6, 0.2);
    for (let y = 8.8; y < y1 - 1; y += 6.8) ledgeP(B.p(GR), P, y, y + 0.5, 99, 0.7, 0.45);
    capP(B.p(GR), offP(P, 2), y1 + 0.1); plantP(B, P, y1, 0.22, 2.6); }
  plainX(B, 'whc', C0);
  B.flush(g); return g; }});
}

// ---- Republic Polytechnic, 9 Woodlands Avenue 9 (sgrp): corrected anchor (ref SC/lm50/sg50g/ref_sg50g_4.json, centre 1.4445, 103.78528): the
// twelve square teaching blocks E1-E6 / W1-W6 of the central campus (OSM names; app heights 14.1-27.6 m) instead of block E3 alone; the
// small app pieces between them are rebuilt plainly. Estimates: facade (white / light grey boxes with window grids), roof solar panels (seen
// on the satellite view). Night: lit windows.
{
const C0 = pcen(D.rp.B[0].r), L = PD('rp', C0);
K50('sgrp', '共和理工学院', 'Republic Polytechnic', D.rp.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:28, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#eeeeeb', 0.55), W2 = STs('#b5b9ba', 0.45), GL = GLs('#3f5662', 4.0, 2.4), PV = {c:'#2d3f57', m:0, lk:0.9};
  for (const b of L){ const P = b.r, y1 = b.h, X = obb50(P);
    foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 4.2, 1.2); capDn(B.p(W), P, 4.2);
    wallP(B.p(W), P, 4.2, y1); capP(B.p(ROOF50), P, y1); wallP(B.p(W2), offP(P, -0.1), y1, y1 + 1.1);
    winP(B, P, 4.6, y1 - 0.5, 4.0, 3.2, 2.4, 2.4, GL, {minL:3, end:1, endCol:W2});
    solarP(B.p(PV), offP(P, 4), y1, X.ang, 3.0, 2.2, 0); }
  plainX(B, 'rp', C0);
  B.flush(g); return g; }});
}

// ---- Masjid An-Nur ("the Blue Mosque"), 6 Admiralty Road (sgannur): built 1980 (architect Tony Tan Keng Joo), renovated 2013 with an
// expanded prayer hall; predominantly blue; a large blue onion dome over the front of the prayer hall and a 55 m minaret topped by a smaller
// onion dome (Wikipedia); the 2013 redesign put a simple roof over the existing blocks and a new facade with simple Islamic geometry
// (archify). Plan: OSM w194283783 + its three canopy roofs (w1056457532-34, rebuilt plainly). The satellite view places the big dome at the
// north-west corner and the minaret (shaft and shadow) at the north-east corner (Wikipedia says "western side"; the satellite view is
// followed). Estimates: block height (app 14.4 m), dome sizes (~11 m and ~6 m across from the satellite view), facade panels. No figures,
// no text. Night: soft floodlight.
{
const C0 = pcen(D.nur.B[0].r), [M] = PD('nur', C0), sh = p => [p[0] - C0[0], p[1] - C0[1]];
K50('sgannur', '安努尔回教堂', 'Masjid An-Nur', D.nur.A, C0, {r:rOf([M.r]) + 10, h:58, lt:{m:0, c:'#f4f8ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#eef1f2', 0.55), BL = STs('#3f78b5', 0.5), BL2 = STs('#7fb0d8', 0.6), GLd = {c:'#2c3b47', m:0, lk:0.8, glow:'#ffe2b0', gk:0.3}, GOLD = STs('#d6c27a', 0.7), RF = STs('#b8c6cf', 0.5);
  const P = M.r; foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, 14.4); capP(B.p(RF), P, 14.4); wallP(B.p(BL), offP(P, -0.1), 14.4, 15.6);
  // facade: tall recessed window panels with a geometric lattice band
  for (const e of edgesF(P)){ if (e.L < 6) continue; const n = Math.max(1, Math.round(e.L/4.5));
    for (let k = 0; k < n; k++){ const u0 = k*e.L/n + 0.7, u1 = (k + 1)*e.L/n - 0.7; shapeP(B.p(GLd), rectO(u0, u1, 1.4, 11.8), e.F, 0.04);
      shapeP(B.p(BL2), [[(u0 + u1)/2, 12.2], [u1, 13.2], [(u0 + u1)/2, 14.0], [u0, 13.2]], e.F, 0.06); } }
  plainX(B, 'nur', C0);
  // the big blue onion dome at the north-west corner
  { const c = sh([-24.2, -12.8]); latheP(B.p(W), [[5.6, 14.4], [5.6, 17.0], [5.3, 17.3]], c[0], c[1], 20); domeP(B.p(BL), B.p(GOLD), c[0], c[1], 5.6, 17.3, 1.45); }
  // the 55 m minaret at the north-east corner with its small onion dome
  { const c = sh([18.3, -16.7]), H = 55;
    latheP(B.p(W), [[2.2, 0.3], [2.2, H - 9], [2.6, H - 8.6], [2.6, H - 7.6], [1.9, H - 7.2], [1.9, H - 4.8]], c[0], c[1], 12);
    latheP(B.p(BL), [[2.25, 14.6], [2.25, 15.6]], c[0], c[1], 12); latheP(B.p(BL), [[2.25, 30], [2.25, 31]], c[0], c[1], 12);
    domeP(B.p(BL), B.p(GOLD), c[0], c[1], 2.4, H - 4.8, 1.4); }
  B.flush(g); return g; }});
}

// ---- Woodlands Stadium, 1 Woodlands Street 13 (sgwoodlandsstadium): still in use (ActiveSG facility page, Dec 2026: open, a football pitch
// and an eight-lane running track; Wikipedia: 2,000-seat grandstand). Corrected anchor (ref SC/lm50/sg50g/ref_sg50g_2.json, centre 1.434573,
// 103.780835 - the pitch; the targets row's Nominatim point lay in the grass ~85 m east of it). OSM w125344380 building=grandstand (roof tiles,
// roof colour #e69783; app 12.7 m) and the app piece north of it (11.0 m). Estimates: track placement (standard 400 m track on the satellite
// view), seat rake, roof form. Night: no lights modelled.
{
const C0 = [7.5, -3.3], L = PD('wst', C0), [G, G2] = L;
K50('sgwoodlandsstadium', '兀兰体育场', 'Woodlands Stadium', D.wst.A, C0, {r:rOf(L.map(b => b.r).concat([ovalPts(0, 0, 84.4, 46.1, -42*PI/180, 10)])) + 5, h:14, lt:{m:0, c:'#fff6e8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const TRK = STs('#b0573f', 0.2), GRS = {c:'#4f8a3a', m:0, lk:0.1}, CON = STs('#d3cec4', 0.45), TILE = STs('#c9826e', 0.3), SE = STs('#7d8c96', 0.3), W = STs('#e2ddd2', 0.5), POST = STs('#c9cbc8', 0.5);
  const a = -42*PI/180, Po = ovalPts(0, 0, 84.4, 46.1, a, 14), Pi = ovalPts(0, 0, 84.4, 36.5, a, 14);
  ringCapP(B.p(TRK), Po, Pi, 0.34); capP(B.p(GRS), Pi, 0.34);
  { const Y = obb50(G.r), fr = Y.f, sgn = fr.L(0, 0)[1] > (Y.v0 + Y.v1)/2 ? 1 : -1;
    foundP(B.p(FOUND50), G.r); wallP(B.p(W), G.r, 0.3, 3.2); capP(B.p(CON), G.r, 3.2);
    for (let i = 0; i < 10; i++){ const d = (Y.v1 - Y.v0)/10, v0 = sgn > 0 ? Y.v1 - (i + 1)*d : Y.v0 + i*d; bxF(B.p(i % 2 ? SE : CON), fr, Y.u0 + 0.5, Y.u1 - 0.5, 3.2, 3.8 + i*0.55, v0, v0 + d); }
    const back = sgn > 0 ? Y.v0 : Y.v1, front = sgn > 0 ? Y.v1 : Y.v0;
    wallP(B.p(W), rectF(fr, Y.u0, Y.u1, Math.min(back, back + sgn*1.2), Math.max(back, back + sgn*1.2)), 3.2, 11.2);
    hipF(B.p(TILE), fr, Y.u0, Y.u1, Y.v0, Y.v1, 11.2, 1.5, 0.8, true);
    for (let u = Y.u0 + 2; u <= Y.u1 - 2; u += 8){ const p = fr.P(u, front); segP(B.p(POST), [p[0], 3.2, p[1]], [p[0], 11.2, p[1]], 0.22, 6); } }
  if (G2){ foundP(B.p(FOUND50), G2.r); low50(B, G2.r, 0.3, G2.h, {wall:W, gl:GLs('#3e5664', 3.6, 2.4), fh:3.6, par:0.8}); }
  B.flush(g); return g; }});
}
// ================= Sembawang, Canberra and Yishun (medium detail) =================

// ---- Former Admiralty House, 345 Old Nelson Road (sgadmiralty): anchor confirmed - OSM w1165110262 is named "Canberra House" with old_name
// "Admiralty House", address 345 Old Nelson Road and the wikidata / wikipedia link of the national monument; Wikipedia: completed 1940 as
// Canberra House, renamed Admiralty House in 1958, gazetted 2002 as Former Admiralty House; a two-storey Arts and Crafts residence like an English
// cottage, asymmetrical, with a one-storey wing on the north-west. OSM: 2 levels, hipped roof of red roof tiles. Estimates: wall colour (white
// render), the storey heights, roof pitch and overhang, the one-storey wing taken as the narrow south-west arm of the footprint, windows.
// Night: soft warm floodlight.
{
const C0 = pcen(D.adm.B[0].r), [M] = PD('adm', C0), P = M.r;
K50('sgadmiralty', '旧海军部大楼', 'Former Admiralty House', D.adm.A, C0, {r:rOf([P]) + 3, h:13, lt:{m:0, c:'#fff2dc', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f2efe6', 0.55), TILE = STs('#a4442f', 0.3), WIN = {c:'#3a3f40', m:0, lk:0.8, glow:'#ffe2b0', gk:0.4}, TR = STs('#5b4636', 0.3);
  foundP(B.p(FOUND50), P); wallP(B.p(W), P, 0.3, 7.2); wallP(B.p(TR), offP(P, -0.05), 3.5, 3.8);
  winP(B, P, 0.6, 7.0, 3.4, 3.2, 1.3, 2.0, WIN, {minL:2.4});
  hipLoft(B.p(TILE), P, 7.2, 4.2, 3.3, 0.8);
  B.flush(g); return g; }});
}

// ---- Beaulieu House, 117 Beaulieu Road, Sembawang Park (sgbeaulieu): a single-storey Neo-Classical seaside bungalow of the 1910s with plaster
// ornament, a central portico on simple columns, a front verandah with a cast-iron railing along the original bungalow and a rooftop patio
// edged with ornate cast-iron balustrades (URA conservation portal, Wikipedia); conserved 2005; now a restaurant. Plan: OSM w426547269 (app
// 17.9 m, far too tall for one storey). Estimates: heights (raised floor 1.0 m, roof 6.8 m), white walls, the verandah on the seaward (north)
// side and the portico on the landward side, column rhythm. Night: warm floodlight.
{
const C0 = pcen(D.beau.B[0].r), [M] = PD('beau', C0), P = M.r;
K50('sgbeaulieu', '博立屋', 'Beaulieu House', D.beau.A, C0, {r:rOf([P]) + 6, h:8, lt:{m:0, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f4f2ea', 0.6), W2 = STs('#dedad0', 0.5), IRON = {c:'#2c2f30', m:0, lk:0.4}, WIN = {c:'#3a4044', m:0, lk:0.8, glow:'#ffe2b0', gk:0.5};
  foundP(B.p(FOUND50), P); wallP(B.p(W2), offP(P, -0.4), 0.3, 1.0); capP(B.p(W2), offP(P, -0.4), 1.0);
  wallP(B.p(W), P, 1.0, 6.8); capP(B.p(ROOF50), P, 6.8); wallP(B.p(W), offP(P, -0.25), 6.4, 6.9); bandAtP(B.p(W2), P, 5.8, 0.4, 0.15);
  winP(B, P, 1.6, 6.0, 4.4, 3.0, 1.4, 3.0, WIN, {minL:2.5});
  // rooftop patio balustrade
  for (const [x, z] of alongP(offP(P, 0.3), 0.5)) segP(B.p(IRON), [x, 6.9, z], [x, 7.9, z], 0.03, 4); parP(B.p(IRON), offP(P, 0.25), 7.85, 7.95, 0.08);
  // verandah along the north (seaward) faces, portico on the south
  const E = edgesF(P);
  for (const e of E){ if (e.L < 6) continue; const n = e.nz < -0.7 ? 1 : (e.nz > 0.7 ? -1 : 0); if (!n) continue;
    if (n > 0){ fbox(B.p(W2), e.F, 0, e.L, 0.3, 1.0, 0, 3.0); fbox(B.p(W), e.F, 0, e.L, 5.6, 6.2, 0, 3.0);
      for (let u = 0.3; u <= e.L - 0.2; u += 2.4) fbox(B.p(W), e.F, u, u + 0.35, 1.0, 5.6, 2.6, 2.95);
      for (let u = 0.3; u < e.L; u += 0.25) fbox(B.p(IRON), e.F, u, u + 0.04, 1.0, 1.9, 2.9, 2.94); fbox(B.p(IRON), e.F, 0, e.L, 1.85, 1.95, 2.88, 2.96); }
    else if (e.L > 8 && e.L < 14){ const u0 = e.L/2 - 3, u1 = e.L/2 + 3; fbox(B.p(W), e.F, u0, u1, 6.0, 6.8, 0, 4.5); fbox(B.p(W2), e.F, u0, u1, 0.3, 1.0, 0, 4.5);
      for (const u of [u0 + 0.3, u1 - 0.7]) for (const w of [1.5, 4.0]) fbox(B.p(W), e.F, u, u + 0.4, 1.0, 6.0, w, w + 0.4); } }
  B.flush(g); return g; }});
}

// ---- Sun Plaza, 30 Sembawang Drive (sgsunplaza): OSM w48581160 "Sun Plaza" with its parts (OSM colours and materials): w1167474289 and
// w1167474291 (5 levels, light grey metal cladding; app 0-17.1 m), w1167474292 (yellow metal, OSM 6 levels from level 5; app only 16.5-20.4 m, kept),
// w1167474290 (white concrete, 12 levels from level 5; app 16.5-40.2 m). Estimates: window rhythm, roof plant. Night: lit windows.
{
const C0 = pcen(D.sun.B[0].r), [M] = PD('sun', C0);
K50('sgsunplaza', '太阳广场', 'Sun Plaza', D.sun.A, C0, {r:rOf([M.r]) + 3, h:41, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const LG = STs('#c8cbcc', 0.55), YE = STs('#e2c24a', 0.45), WH = STs('#f1f0eb', 0.55), GL = GLs('#3e5664', 3.4, 2.4), GLm = GLs('#3d5868', 4.2, 2.6);
  for (const q of M.p){ const P = q.r, c = q.o === 'w1167474292' ? YE : q.o === 'w1167474290' ? WH : LG;
    if (q.b < 0.6){ mall50(B, P, 0, q.t, {wall:c, wall2:STs('#9aa0a3', 0.4), gl:GLm, fh:4.2, gk:0.4, par:0.8, fb:7}); }
    else { capDn(B.p(c), P, q.b); wallP(B.p(c), P, q.b, q.t); capP(B.p(ROOF50), P, q.t); wallP(B.p(c), offP(P, -0.1), q.t, q.t + 1.2);
      if (q.t - q.b > 6){ winP(B, P, q.b + 0.6, q.t - 0.4, 3.0, 3.0, 1.6, 1.6, GL, {minL:3}); plantP(B, P, q.t, 0.25, 2.4); } } }
  B.flush(g); return g; }});
}

// ---- Canberra Plaza, 133 Canberra View (sgcanberraplaza): OSM w720898306 "Canberra Plaza" (3 levels + basement, opened 18 Dec 2020; app
// 11.1 m). Estimates: facade, colours. Night: lit windows.
{
const C0 = pcen(D.cbp.B[0].r), [M] = PD('cbp', C0);
K50('sgcanberraplaza', '坎贝拉广场', 'Canberra Plaza', D.cbp.A, C0, {r:rOf([M.r]) + 3, h:13, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 12.6, {wall:STs('#eceae4', 0.55), wall2:STs('#6f8590', 0.4), gl:GLs('#3d5868', 4.2, 2.6), fh:4.2, gk:0.45, par:1.0, fb:6});
  capP(B.p(GRN50), offP(M.r, 4), 12.7);
  B.flush(g); return g; }});
}

// ---- Khoo Teck Puat Hospital, 90 Yishun Central (sgktph): OSM r5205652 (hospital, 8 levels, no name tag; inside the OSM hospital area "Khoo
// Teck Puat Hospital" w746034993 - anchor confirmed) with its OSM parts Tower A (w349390435), Tower B (w349390436) and Tower C (w349390437);
// app 27.6 m throughout. Estimates: podium height (9 m, two storeys), facade (white with window rows and planter ledges), roof gardens.
// Night: lit windows.
{
const C0 = pcen(D.ktph.B[0].r), L = PD('ktph', C0), [M, TA, TB, TC] = L;
K50('sgktph', '邱德拔医院', 'Khoo Teck Puat Hospital', D.ktph.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:29, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#f0eee8', 0.55), W2 = STs('#bdb9b0', 0.45), GL = GLs('#3e4c55', 3.4, 2.2), GR = GRN50, GR2 = {c:'#6a9447', m:0, lk:0.12};
  mall50(B, M.r, 0, 9.0, {wall:W, wall2:W2, gl:GL, fh:4.5, gk:0.45, par:0.8, fin:false});
  capP(B.p(GR), offP(M.r, 1.5), 9.1);
  for (const [x, z] of alongP(offP(M.r, 6), 12)) if (![TA, TB, TC].some(b => inPolyS(offP(b.r, -2), x, z))) treeP(B.p('#5b4a3a'), B.p(GR2), x, 9.1, z, 0.8, R);
  for (const T of [TA, TB, TC]){ const P = T.r; capDn(B.p(W), P, 9.0);
    wallP(B.p(W), P, 9.0, 27.6); capP(B.p(ROOF50), P, 27.6); wallP(B.p(W), offP(P, -0.1), 27.6, 28.8);
    winP(B, P, 9.4, 27.2, 3.4, 2.8, 1.8, 1.9, GL, {minL:3}); ledgeP(B.p(W2), P, 12.4, 27.6, 3.4, 0.6, 0.2);
    for (let y = 12.6; y < 27; y += 6.8) ledgeP(B.p(GR), P, y, y + 0.5, 99, 0.9, 0.5);
    capP(B.p(GR), offP(P, 1.5), 27.7); plantP(B, P, 27.6, 0.2, 2.4); }
  plainX(B, 'ktph', C0);
  B.flush(g); return g; }});
}

// ---- Northpoint City, 930 Yishun Avenue 2 (sgnorthpoint): OSM w707600485 "Northpoint City" (opened 1992, rebuilt with the South Wing; app
// 17.4 m) - the North and South Wings. The North Park Residences blocks above the South Wing (OSM 13 levels from level 3) and the other blocks
// under its hull are rebuilt from the app data (residential towers on the mall roof where they stand on it). Estimates: facade, colours,
// tower facades. Night: lit windows.
{
const C0 = pcen(D.npc.B[0].r), [M] = PD('npc', C0);
K50('sgnorthpoint', '北坊城', 'Northpoint City', D.npc.A, C0, {r:rOf([M.r]) + 3, h:52, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ebe9e3', 0.55), W2 = STs('#4f7088', 0.4), GL = GLs('#3d5868', 4.4, 2.6), RW = STs('#e9e4da', 0.5), RL = STs('#c9c2b4', 0.45), RG = GLs('#4a5a62', 3.1, 2.4);
  mall50(B, M.r, 0, 17.4, {wall:W, wall2:W2, gl:GL, fh:4.4, gk:0.4, par:1.0, fb:8});
  for (const x of (D.npc.X || [])){ const P = shP(x.r, C0[0], C0[1]), c = pcen(P), on = inPolyS(M.r, c[0], c[1]), y0 = on ? 17.4 : 0.3;
    if (x.h > y0 + 6 && areaP(P) > 150) resT50(B, P, y0, x.h, {wall:RW, gl:RG, ledge:RL, fh:3.1, par:1.8});
    else if (!on){ foundP(B.p(FOUND50), P); blkP(B, P, 0.3, x.h, STs('#ddd6c8', 0.45), ROOF50); } }
  B.flush(g); return g; }});
}
// ================= Choa Chu Kang and Bukit Panjang (medium detail) =================

// ---- Lot One Shoppers' Mall, 21 Choa Chu Kang Avenue 4 (sglotone): OSM w173131856 (5 levels; app 17.7 m). Estimates: facade, colours.
// Night: lit windows.
{
const C0 = pcen(D.lot.B[0].r), [M] = PD('lot', C0);
K50('sglotone', 'Lot One', "Lot One Shoppers' Mall", D.lot.A, C0, {r:rOf([M.r]) + 3, h:19, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 17.7, {wall:STs('#e9e5dc', 0.55), wall2:STs('#b44a36', 0.4), gl:GLs('#3d5868', 4.2, 2.6), fh:4.2, gk:0.4, par:1.0, fb:7});
  plantP(B, scP(M.r, 0.55), 17.7, 0.4, 2.8);
  B.flush(g); return g; }});
}

// ---- Bukit Panjang Plaza, 1 Jelebu Road (sgbpplaza): OSM w173144799 (4 levels; app 14.4 m). Estimates: facade, colours. Night: lit windows.
{
const C0 = pcen(D.bpp.B[0].r), [M] = PD('bpp', C0);
K50('sgbpplaza', '武吉班让广场', 'Bukit Panjang Plaza', D.bpp.A, C0, {r:rOf([M.r]) + 3, h:16, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 14.4, {wall:STs('#ebe7de', 0.55), wall2:STs('#5f7d8c', 0.4), gl:GLs('#3d5868', 4.2, 2.6), fh:4.2, gk:0.4, par:1.0, fb:7});
  plantP(B, scP(M.r, 0.55), 14.4, 0.4, 2.6);
  B.flush(g); return g; }});
}

// ---- Hillion Mall and Hillion Residences, 17 Petir Road (sghillion): OSM w364073828 "Hillion Mall" (4 levels; app 14.4 m) with the app's
// other mall pieces (14.4 m, one raised from 4.2 m) and the three Hillion Residences towers w364075080 / w464123053 / w464123054 (OSM 23 levels
// from level 4; app 13.2-77.1 m) on the podium; the small canopy pieces. Estimates: facades, colours, tower balcony rhythm. Night: lit windows.
{
const C0 = pcen(D.hil.B[0].r), L = PD('hil', C0);
K50('sghillion', 'Hillion Mall', 'Hillion Mall', D.hil.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:79, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e6e0', 0.55), W2 = STs('#7a8f9a', 0.4), GL = GLs('#3d5868', 4.2, 2.6), RW = STs('#efece6', 0.55), RL = STs('#cdc8bd', 0.45), RG = GLs('#4a5a62', 2.85, 2.4);
  for (const b of L){ const P = b.r;
    if (b.b > 10){ capDn(B.p(RW), P, b.b); resT50(B, P, b.b, b.h, {wall:RW, gl:RG, ledge:RL, fh:2.78, par:2.0}); }
    else if (b.b > 0.6) raisedP(B, P, b.b, b.h, W, ROOF50, 0);
    else if (areaP(P) < 80){ foundP(B.p(FOUND50), P); hallP(B, P, b.h - 0.6, 0.6, 5, ROOF50, STs('#cfd1cf', 0.5)); }
    else mall50(B, P, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.4, par:1.0, fb:7}); }
  B.flush(g); return g; }});
}

// ---- ITE College West, 1 Choa Chu Kang Grove (sgitewest): OSM r15741385 (the central school building, no name tag; app 15.8 m) with Blocks 1-6
// round it (OSM names, 7 levels; app 24.3 / 30.9 m). Estimates: facades (white with window rows, coloured spandrels), roofs. Night: lit windows.
{
const C0 = pcen(D.itew.B[0].r), L = PD('itew', C0);
K50('sgitewest', '工艺教育学院西区学院', 'ITE College West', D.itew.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:32, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#eeede8', 0.55), W2 = STs('#4f7aa0', 0.4), GL = GLs('#3f5662', 3.5, 2.4);
  for (const b of L){ const P = b.r, y1 = b.h; foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 4.0, 0.9); capDn(B.p(W), P, 4.0);
    wallP(B.p(W), P, 4.0, y1); capP(B.p(ROOF50), P, y1); wallP(B.p(W2), offP(P, -0.1), y1, y1 + 1.0);
    for (let y = 4.0 + 3.5; y < y1 - 0.5; y += 3.5){ bandAtP(B.p(GL), P, y - 2.6, 2.0, 0.06); }
    ribP(B.p(W2), P, 4.0, y1, 3.5, 0.5, 0.08); plantP(B, P, y1, 0.25, 2.4); }
  B.flush(g); return g; }});
}
}
