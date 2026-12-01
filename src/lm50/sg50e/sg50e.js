// ===== lm50/sg50e: Singapore - Orchard Road, Scotts Road, Tanglin, Newton, River Valley, inner Bukit Timah (City Brush lm50, real Singapore 1:1)
// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50e.json (+ corrected refs in SC/lm50/sg50e/).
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
// ---- footprints from R/lm50/ref_sg50e.json (local m round the ref anchor A, +x east, +z south); entries with h 0 are OSM outlines the app data lacks ----
// B[i] = {o: OSM id, h: app top, b: app base, r: ring, p: parts [{r, b, t, o}]}
const D = {};
D.ps = {"A":[1.300324,103.845237],"B":[{"o":"w539767937","h":40.2,"b":0.0,"r":[[-88.0,27.3],[-83.2,29.3],[-78.3,31.2],[-68.0,35.2],[-45.6,43.3],[-30.0,49.1],[-22.8,55.5],[-15.4,62.5],[-14.3,70.2],[-17.6,79.6],[-20.2,87.3],[-19.2,96.0],[-13.8,101.6],[48.4,120.6],[56.0,118.8],[61.8,112.9],[70.8,83.3],[74.5,71.3],[81.7,47.5],[80.2,41.1],[79.5,37.9],[75.3,31.3],[65.0,22.2],[42.0,7.2],[26.4,2.0],[19.8,1.1],[11.1,1.4],[5.3,6.1],[-0.6,19.6],[-14.3,14.7],[2.8,-27.1],[20.8,-70.8],[22.0,-70.1],[25.0,-68.2],[26.5,-63.6],[28.6,-60.0],[32.9,-57.3],[37.7,-56.6],[42.6,-57.8],[46.1,-60.3],[48.3,-64.0],[49.9,-67.7],[50.4,-71.8],[50.0,-75.9],[48.0,-80.3],[43.9,-84.1],[43.9,-85.7],[14.6,-119.8],[-4.1,-146.3],[-14.8,-150.1]],"p":[{"r":[[42.9,82.2],[55.4,86.0],[60.1,69.2],[48.9,64.0]],"b":3.3,"t":40.2,"o":"w46503588"},{"r":[[-29.9,49.0],[-15.6,62.7],[-14.4,70.5],[-20.4,87.0],[-19.1,96.0],[-13.9,102.0],[48.1,120.7],[55.9,119.0],[61.9,113.2],[81.6,47.2],[79.4,37.7],[75.1,31.2],[64.9,22.5],[42.1,7.0],[26.6,2.2],[19.6,1.0],[11.1,1.7],[5.1,5.7],[-0.6,19.5],[-14.4,14.7]],"b":0.0,"t":10.5,"o":"w372072104"},{"r":[[25.4,-67.3],[28.1,-71.8],[-23.4,-104.0],[-24.4,-105.0],[-24.6,-106.3],[-24.6,-107.5],[-13.6,-138.5],[-12.9,-139.5],[-11.9,-140.3],[-10.9,-140.3],[-9.6,-140.0],[-8.6,-139.5],[45.4,-78.0],[45.9,-76.5],[47.4,-67.5],[47.4,-66.5],[47.1,-65.5],[41.9,-57.3],[42.9,-57.5],[45.9,-60.5],[50.1,-67.8],[50.6,-71.8],[50.1,-76.0],[48.1,-80.3],[44.1,-84.3],[44.1,-85.5],[14.9,-120.0],[-4.4,-146.5],[-14.4,-150.3],[-87.9,27.2],[-29.9,49.0],[-14.4,14.7],[20.9,-70.8],[24.9,-68.3]],"b":0.0,"t":23.7,"o":"w372072125"},{"r":[[35.1,-56.8],[35.4,-58.0],[40.4,-65.8],[33.1,-69.0],[28.9,-62.0],[28.1,-61.3],[28.6,-60.0],[32.6,-57.0]],"b":0.0,"t":23.7,"o":"-"},{"r":[[28.1,-61.3],[28.9,-62.0],[33.1,-69.0],[40.4,-65.8],[35.4,-58.0],[35.1,-56.8],[37.4,-56.5],[41.9,-57.3],[47.1,-65.5],[47.4,-66.5],[47.4,-67.5],[45.9,-76.5],[45.4,-78.0],[-8.6,-139.5],[-9.6,-140.0],[-10.9,-140.3],[-11.9,-140.3],[-12.9,-139.5],[-13.6,-138.5],[-24.6,-107.5],[-24.6,-106.3],[-24.4,-105.0],[-23.4,-104.0],[28.1,-71.8],[25.4,-67.3]],"b":4.2,"t":23.7,"o":"-"},{"r":[[40.4,-74.8],[-9.9,-132.0],[-18.4,-107.8],[33.1,-75.3],[40.9,-71.8]],"b":0.0,"t":23.7,"o":"-"}]},{"o":"w372072223","h":40.8,"b":3.3,"r":[[48.9,64.0],[60.1,69.2],[70.4,75.7],[78.6,48.5],[78.1,42.0],[72.6,34.2],[61.9,24.7],[36.9,9.5],[23.1,4.0],[11.9,4.7],[5.1,10.5],[-4.4,33.7]],"p":[]},{"o":"w372072222","h":40.8,"b":3.3,"r":[[-11.4,86.5],[-8.6,95.2],[-1.9,101.2],[49.4,118.0],[54.1,116.7],[58.4,113.2],[65.6,88.7],[-6.1,68.0]],"p":[]},{"o":"-","h":18.1,"b":5.0,"r":[[17.1,1.0],[23.9,2.2],[40.4,7.2],[47.1,9.7],[49.6,3.5],[42.4,0.7],[24.6,-4.5],[21.4,-7.5]],"p":[]},{"o":"-","h":18.1,"b":0.0,"r":[[21.4,-7.5],[24.6,-4.5],[42.4,0.7],[49.6,3.5],[51.4,-0.5],[40.9,-9.5],[31.4,-19.0],[28.1,-20.3]],"p":[]},{"o":"-","h":18.1,"b":5.0,"r":[[28.1,-20.3],[31.4,-19.0],[40.9,-9.5],[51.4,-0.5],[54.4,-6.8],[45.4,-14.5],[35.6,-24.0],[34.6,-24.8],[31.1,-26.3]],"p":[]},{"o":"-","h":18.1,"b":0.0,"r":[[31.1,-26.3],[34.6,-24.8],[35.6,-24.0],[45.4,-14.5],[54.4,-6.8],[57.9,-15.0],[74.4,-49.3],[55.9,-73.8]],"p":[]},{"o":"-","h":18.1,"b":0.0,"r":[[-39.9,97.0],[62.6,130.0],[70.6,103.5],[55.4,83.0],[59.6,69.2],[25.6,58.5],[47.1,9.7],[40.4,7.2],[23.9,2.2],[17.1,1.0],[4.6,24.7],[-14.4,14.7],[-29.9,49.0],[-26.4,52.0],[-33.6,74.5],[-49.1,70.0],[-54.4,87.7],[-38.4,92.5]],"p":[]}]};
D.oc = {"A":[1.300675,103.839829],"B":[{"o":"w41889999","h":40.2,"b":0.0,"r":[[-75.0,-45.4],[8.1,-20.2],[17.2,-17.3],[23.0,-17.6],[26.8,-17.8],[50.7,-11.3],[72.3,-4.0],[73.8,-1.3],[75.1,1.0],[77.9,6.2],[81.4,12.5],[69.3,27.9],[60.3,39.2],[48.1,48.5],[41.8,51.1],[33.4,52.7],[28.1,50.3],[24.0,47.1],[22.0,42.7],[21.3,36.6],[25.2,21.3],[-14.6,12.6],[-87.1,-3.4],[-85.7,-11.2],[-85.1,-14.7]],"p":[{"r":[[72.2,-4.0],[50.7,-11.2],[26.7,-17.7],[17.2,-17.0],[75.2,0.8]],"b":3.3,"t":40.2,"o":"w1344794476"},{"r":[[20.2,-17.0],[74.2,-0.5],[72.0,-4.0],[50.7,-11.2],[26.7,-17.7]],"b":0.0,"t":3.3,"o":"w1344794476"},{"r":[[29.7,14.3],[-85.5,-11.2],[-87.3,-3.5],[25.0,21.5],[21.5,36.8],[23.7,31.0],[26.2,28.0]],"b":0.0,"t":17.1,"o":"w1344794477"},{"r":[[23.7,31.0],[21.5,36.8],[22.0,42.8],[23.7,47.0],[28.0,50.5],[33.5,53.0],[41.7,51.0],[48.2,48.8],[60.2,39.3],[81.2,12.5],[75.2,0.8],[-75.3,-45.5],[-85.5,-11.2],[29.7,14.3],[26.2,28.0]],"b":0.0,"t":40.2,"o":"w1344794475"}]}]};
D.og = {"A":[1.300608,103.839234],"B":[{"o":"w182822197","h":73.2,"b":0.0,"r":[[-29.1,-59.6],[-16.1,-55.2],[-8.8,-52.8],[-18.9,-22.1],[-19.5,-18.7],[-20.9,-10.8],[51.7,5.2],[91.4,13.9],[87.5,29.2],[84.2,42.2],[45.4,33.6],[-26.6,17.6],[-27.9,17.3],[-32.2,16.3],[-52.7,11.8],[-55.5,11.1],[-70.9,7.7],[-73.9,7.1],[-67.1,-20.7],[-50.2,-16.9],[-48.2,-25.9],[-45.3,-39.4],[-38.4,-62.4],[-35.8,-61.6]],"p":[{"r":[[84.0,41.9],[91.2,14.1],[51.7,5.1],[45.2,33.6]],"b":0.0,"t":46.8,"o":"w1344794481"},{"r":[[-25.3,17.9],[-25.3,17.1],[-25.5,16.1],[-26.0,15.4],[-31.0,11.1],[-32.3,16.4]],"b":4.2,"t":73.2,"o":"-"},{"r":[[-31.0,11.1],[-26.0,15.4],[-25.5,16.1],[-25.3,17.1],[-25.3,17.9],[45.2,33.6],[50.7,10.6],[-27.5,-6.1]],"b":0.0,"t":73.2,"o":"w1344794480"},{"r":[[-51.5,6.9],[-56.5,8.6],[-57.3,9.1],[-57.8,10.1],[-58.0,10.4],[-52.5,11.6]],"b":4.2,"t":73.2,"o":"-"},{"r":[[-58.0,10.4],[-57.3,9.1],[-56.5,8.6],[-51.5,6.9],[-47.8,-10.9],[-65.8,-14.4],[-71.0,7.6]],"b":0.0,"t":73.2,"o":"w1344794479"},{"r":[[50.7,10.6],[51.7,5.1],[-21.0,-10.9],[-18.5,-22.1],[-9.0,-52.9],[-16.3,-55.4],[-27.5,-6.1]],"b":0.0,"t":33.6,"o":"w1344794482"},{"r":[[-65.8,-14.4],[-47.8,-10.9],[-36.0,-61.9],[-38.3,-62.4],[-45.5,-39.4],[-50.3,-16.9],[-67.0,-20.9],[-74.0,6.9],[-71.0,7.6]],"b":0.0,"t":33.6,"o":"w1344794483"}]}]};
D.cp = {"A":[1.301893,103.839786],"B":[{"o":"w46503585","h":21.0,"b":0.0,"r":[[29.3,23.2],[20.8,21.0],[51.3,-68.5],[-19.7,-91.0],[-27.0,-68.5],[-24.5,-68.0],[-41.2,-4.0],[-43.0,16.7],[-43.0,25.2],[-33.5,28.0],[-45.5,69.0],[25.0,90.5],[41.8,46.0]],"p":[]}]};
D.ot = {"A":[1.30696,103.829201],"B":[{"o":"w41890235","h":14.4,"b":0.0,"r":[[9.0,39.7],[37.8,-15.3],[-9.5,-39.8],[-35.7,12.0],[-33.5,18.0]],"p":[]},{"o":"w318475215","h":19.5,"b":0.0,"r":[[9.5,12.0],[24.5,-16.5],[-4.7,-31.3],[-19.7,-2.8]],"p":[]}],"X":[{"o":"-","h":3.7,"b":0.0,"r":[[14.5,-30.5],[10.8,-32.5],[9.5,-30.3],[13.3,-28.3]]}]};
D.fep = {"A":[1.307144,103.833779],"B":[{"o":"r4131188","h":17.7,"b":0.0,"r":[[0.0,-53.4],[-26.7,-65.2],[-58.7,5.6],[-61.7,4.1],[-68.0,16.6],[-65.2,18.1],[-72.5,32.8],[1.5,67.8],[22.5,24.1],[11.8,19.3],[19.0,3.8],[23.0,5.6],[29.5,-8.7],[37.3,-5.2],[38.3,-7.4],[30.8,-10.9],[41.5,-34.2]],"p":[]},{"o":"w172524625","h":93.6,"b":16.5,"r":[[-23.0,-38.9],[-26.0,-31.2],[-19.2,-16.9],[14.0,-2.2],[28.5,-6.2],[32.0,-13.4],[25.5,-28.2],[-8.0,-43.7]],"p":[]}],"X":[{"o":"-","h":17.7,"b":4.2,"r":[[-66.5,1.8],[-72.7,14.3],[-68.0,16.6],[-61.7,4.1]]},{"o":"-","h":6.5,"b":0.0,"r":[[38.0,-3.4],[29.5,-7.4],[21.8,9.1],[30.3,13.3]]},{"o":"-","h":17.7,"b":4.2,"r":[[38.3,-7.4],[37.3,-5.2],[42.0,-3.2],[43.0,-5.4]]},{"o":"-","h":17.7,"b":4.2,"r":[[-26.7,-65.2],[0.0,-53.4],[-26.5,-65.7]]},{"o":"-","h":17.7,"b":0.0,"r":[[-72.7,14.3],[-66.5,1.8],[-67.7,1.3],[-73.7,13.8]]}]};
D.liat = {"A":[1.305087,103.830719],"B":[{"o":"w172518491","h":11.1,"b":0.0,"r":[[39.6,-2.4],[0.6,-22.1],[2.3,-23.9],[-15.4,-33.9],[-37.7,4.1],[-19.7,14.1],[10.8,29.6],[15.6,30.1],[18.6,28.4]],"p":[]},{"o":"w539668157","h":0,"b":0,"r":[[2.2,-24.1],[0.9,-21.8],[-19.8,14.1],[-37.5,4.1],[-15.5,-34.1]],"p":[]}]};
D.tm = {"A":[1.304837,103.823841],"B":[{"o":"w46612311","h":11.1,"b":0.0,"r":[[30.5,32.7],[29.3,21.5],[39.5,20.2],[63.5,6.0],[61.0,-14.8],[35.3,-12.8],[34.3,-37.3],[-31.0,-28.3],[-46.5,-21.3],[-56.5,-15.3],[-59.5,-7.5],[-59.5,-2.3],[-40.5,29.7],[-16.5,26.7],[-16.0,37.5]],"p":[]}]};
D.gh = {"A":[1.306357,103.833305],"B":[{"o":"w41890522","h":69.9,"b":0.0,"r":[[-2.8,-36.3],[53.3,-11.1],[35.0,29.2],[21.7,23.2],[12.5,43.6],[-50.5,15.4],[-38.2,-11.9],[-23.4,-44.5],[-22.4,-44.0],[-21.9,-45.0],[-2.7,-36.4]],"p":[{"r":[[13.5,38.3],[21.3,22.1],[-20.2,2.8],[-3.7,-34.4],[-22.0,-42.7],[-47.7,13.3],[-29.5,21.6],[-28.0,19.3]],"b":0.0,"t":3.3,"o":"w172524626"},{"r":[[21.5,21.8],[-20.2,2.8],[-3.5,-34.7],[-22.0,-42.9],[-47.7,13.6],[-29.2,21.8],[-28.0,19.3],[13.8,38.3]],"b":3.3,"t":69.9,"o":"w172524626"}]}]};
D.fs = {"A":[1.305183,103.828654],"B":[{"o":"w42009721","h":66.6,"b":0.0,"r":[[-13.8,-45.0],[9.4,-35.5],[7.1,-31.2],[10.5,-29.4],[13.9,-27.6],[19.4,-26.3],[24.5,-14.6],[27.4,-12.5],[30.0,-13.5],[34.7,-11.1],[41.2,3.8],[34.2,21.0],[31.1,21.8],[27.6,30.2],[19.9,33.9],[12.7,30.3],[10.1,31.6],[1.8,27.7],[-2.8,29.9],[-6.2,28.4],[-8.7,23.1],[-14.0,24.9],[-15.1,29.2],[-21.7,31.4],[-42.2,23.2]],"p":[{"r":[[-13.6,21.2],[-7.8,23.5],[-5.8,27.7],[-2.8,29.0],[2.4,27.2],[7.9,29.5],[8.9,29.0],[20.4,2.2],[35.2,-4.3],[32.2,-10.8],[30.4,-12.0],[26.9,-11.5],[22.7,-14.3],[19.2,-24.5],[15.7,-26.3],[4.2,-22.0],[1.9,-23.8],[0.7,-26.3],[-0.6,-26.8],[-8.3,-23.8],[-8.8,-22.0],[-3.6,-7.8],[-14.3,19.5]],"b":16.5,"t":66.6,"o":"w320465892"},{"r":[[-42.3,23.0],[-21.3,31.2],[-14.8,29.5],[-14.3,24.7],[-8.8,23.0],[-5.8,28.2],[-2.8,30.0],[1.9,27.7],[10.2,31.2],[12.7,30.0],[19.7,33.7],[27.4,30.0],[31.2,21.7],[34.2,21.2],[41.2,4.0],[34.7,-10.8],[29.9,-13.8],[27.4,-12.5],[24.4,-14.3],[19.7,-26.3],[13.7,-27.5],[7.2,-31.0],[9.7,-35.8],[-13.6,-45.3]],"b":0.0,"t":17.1,"o":"w596563273"}]}]};
D.ssq = {"A":[1.305801,103.833074],"B":[{"o":"w1548787688","h":116.1,"b":0.0,"r":[[-25.6,-41.4],[-48.3,7.0],[-3.3,28.3],[16.6,37.8],[18.9,38.2],[20.8,38.2],[22.8,38.0],[25.1,37.3],[27.1,36.3],[28.8,35.1],[33.3,25.4],[35.0,26.2],[38.6,18.8],[39.4,17.1],[43.0,9.2],[43.4,6.3],[43.8,3.4],[44.3,-1.9],[45.0,-8.4],[22.6,-17.3],[23.8,-19.7]],"p":[{"r":[[-29.2,-18.4],[6.8,-3.4],[12.0,-16.7],[-23.7,-31.4]],"b":26.4,"t":116.1,"o":"w430678408"},{"r":[[-29.0,-18.4],[6.8,-3.7],[11.8,-16.7],[-24.0,-31.2]],"b":0.0,"t":26.4,"o":"w430678408"}]},{"o":"w172518506","h":0,"b":0,"r":[[16.3,-14.3],[40.6,-3.4],[22.0,37.6],[-2.3,26.8]],"p":[]},{"o":"w46515800","h":0,"b":0,"r":[[-25.6,-41.4],[23.8,-19.7],[22.6,-17.3],[45.0,-8.4],[44.3,-1.9],[43.8,3.4],[43.4,6.3],[43.0,9.2],[39.4,17.1],[38.6,18.8],[35.0,26.2],[33.3,25.4],[28.8,35.1],[27.1,36.3],[25.1,37.3],[22.8,38.0],[20.8,38.2],[18.9,38.2],[16.6,37.8],[-3.3,28.3],[-48.3,7.0]],"p":[]}]};
D.st = {"A":[1.309989,103.835498],"B":[{"o":"w503693694","h":103.5,"b":0.0,"r":[[-22.3,-9.3],[9.2,16.2],[17.5,19.4],[25.2,-1.8],[-8.3,-16.1],[-19.0,-17.8]],"p":[]},{"o":"-","h":103.5,"b":4.2,"r":[[-24.3,-4.1],[-7.5,9.4],[9.2,16.2],[-22.3,-9.3]],"p":[]},{"o":"-","h":103.5,"b":0.0,"r":[[-7.5,9.4],[-24.3,-4.1],[-25.5,-0.6],[-19.0,4.7]],"p":[]}]};
D.n18 = {"A":[1.311285,103.828133],"B":[{"o":"w451897529","h":120.0,"b":0.0,"r":[[15.1,26.0],[26.9,13.5],[-15.4,-25.8],[-27.4,-13.3]],"p":[]},{"o":"w451897532","h":120.0,"b":0.0,"r":[[28.1,58.5],[36.6,43.0],[19.1,34.2],[10.9,49.5]],"p":[]}]};
D.sca = {"A":[1.308966,103.830224],"B":[{"o":"w539766023","h":119.4,"b":0.0,"r":[[-0.7,17.1],[-6.4,13.4],[-7.9,13.4],[-4.2,22.7],[-8.6,23.4],[-11.7,14.6],[-17.0,14.0],[-16.3,7.5],[-13.4,-0.9],[-10.6,-6.9],[-7.5,-12.1],[-2.3,-17.5],[6.4,-22.7],[11.7,-17.8],[11.3,-15.2],[8.1,-11.2],[15.9,-4.6],[18.3,3.4],[14.1,5.7]],"p":[{"r":[[-8.1,13.0],[-11.8,14.3],[-8.8,23.3],[-4.1,22.5]],"b":79.2,"t":83.1,"o":"w539766017"},{"r":[[-11.8,14.3],[-8.8,23.3],[-4.1,22.5],[-8.1,13.0]],"b":42.9,"t":46.8,"o":"w539766017"},{"r":[[-16.6,7.3],[-17.1,13.8],[-11.8,14.3],[-13.6,8.3],[-13.6,-1.2]],"b":52.8,"t":119.4,"o":"w539766016"},{"r":[[-1.1,10.3],[-2.8,10.8],[-2.8,13.0],[-6.3,13.0],[-1.1,17.3],[18.2,3.0],[15.7,-4.7],[7.9,-11.2],[3.2,-12.5]],"b":0.0,"t":46.8,"o":"w539766020"},{"r":[[2.7,7.8],[7.9,-11.2],[3.2,-12.5],[-1.1,6.5]],"b":62.7,"t":66.6,"o":"w539766019"},{"r":[[-2.8,13.0],[-2.8,10.8],[-1.1,10.3],[3.2,-12.5],[6.2,-22.5],[-2.1,-17.7],[-7.6,-12.5],[-13.6,-1.2],[-13.6,8.3],[-11.8,14.3],[-8.1,13.0]],"b":0.0,"t":119.4,"o":"w539766022"},{"r":[[3.2,-12.5],[7.9,-11.2],[10.9,-15.2],[11.7,-17.7],[6.2,-22.5]],"b":99.0,"t":119.4,"o":"w539766021"}]}]};
D.ns = {"A":[1.317943,103.842254],"B":[{"o":"w453498468","h":120.0,"b":0.0,"r":[[-6.1,18.9],[16.6,2.4],[2.4,-17.8],[-20.4,-1.1]],"p":[]}]};
D.me = {"A":[1.305123,103.835406],"B":[{"o":"w172520759","h":33.6,"b":0.0,"r":[[0.9,14.0],[1.2,0.0],[-15.3,-0.4],[-14.6,-26.6],[10.6,-25.9],[11.2,-50.5],[-13.8,-51.2],[-13.1,-79.0],[-19.6,-79.2],[-19.1,-98.0],[-8.7,-97.8],[-8.8,-95.4],[-4.2,-95.3],[-4.4,-89.3],[4.8,-89.0],[4.8,-87.2],[12.4,-87.0],[12.3,-85.0],[18.6,-84.8],[18.5,-80.7],[29.7,-80.4],[41.6,-80.1],[41.4,-74.8],[46.1,-74.6],[46.0,-73.0],[45.6,-49.5],[19.4,-50.3],[18.7,-25.6],[42.5,-24.8],[41.9,1.1],[27.9,0.6],[9.5,-0.0],[9.2,14.2],[24.8,14.6],[24.7,19.0],[29.2,19.1],[29.0,27.5],[24.4,27.4],[24.3,33.6],[1.2,33.1],[1.0,40.3],[11.2,40.5],[10.4,73.1],[7.0,73.0],[6.9,76.6],[1.1,76.4],[0.9,83.3],[0.8,86.6],[-16.2,86.2],[-16.1,82.7],[-16.0,79.7],[-58.4,78.6],[-58.1,68.5],[-64.4,68.4],[-64.2,60.8],[-58.7,60.9],[-58.6,55.5],[-40.3,56.0],[-40.0,43.8],[-15.9,44.4],[-15.8,39.9],[-7.0,40.2],[-6.8,32.8],[-19.4,32.4],[-19.2,25.4],[-25.5,25.2],[-25.3,17.6],[-18.7,17.8],[-18.5,13.5]],"p":[{"r":[[-15.8,85.6],[0.7,86.1],[0.7,80.9],[-15.8,80.6]],"b":4.2,"t":33.6,"o":"-"},{"r":[[-15.8,80.6],[0.7,80.9],[0.7,76.4],[6.7,76.9],[6.7,72.6],[10.5,73.4],[11.0,40.6],[0.7,40.1],[1.5,32.9],[24.2,33.6],[24.7,27.6],[29.0,27.6],[29.0,19.4],[24.7,18.9],[24.7,14.6],[-18.3,13.4],[-18.8,17.6],[-25.5,17.6],[-25.5,25.4],[-19.5,25.4],[-19.5,32.4],[-7.0,32.9],[-7.0,40.1],[-15.8,40.1],[-15.8,44.4],[-39.8,43.6],[-40.3,56.1],[-58.3,55.6],[-58.8,60.9],[-64.3,60.9],[-64.3,68.6],[-58.3,68.6],[-58.3,78.6],[-15.8,79.9]],"b":0.0,"t":33.6,"o":"w319962500"}]}]};
D.gle = {"A":[1.307373,103.820174],"B":[{"o":"w320466670","h":24.3,"b":0.0,"r":[[-29.9,50.4],[-15.6,54.2],[-16.1,55.2],[-4.9,58.9],[-4.9,59.9],[3.4,62.4],[5.4,51.7],[11.1,51.2],[13.6,48.2],[13.6,42.2],[17.9,36.2],[18.9,36.9],[33.9,8.9],[28.6,1.2],[40.4,-6.3],[40.4,-7.6],[17.1,-46.1],[13.1,-43.8],[10.6,-47.8],[-2.6,-50.8],[-4.9,-49.8],[-5.4,-50.8],[-9.1,-48.6],[-10.4,-50.3],[-13.9,-48.6],[-15.1,-50.3],[-50.9,-29.1],[-46.6,-22.3],[-44.9,-23.6],[-43.1,-20.6],[-41.9,-21.3],[-39.6,-18.8],[-38.4,-19.6],[-32.9,-10.6],[-25.9,-15.3],[-26.9,-17.1],[-6.6,-29.1],[2.4,-27.1],[14.9,-6.3],[13.1,-5.3],[18.4,3.2],[6.4,9.7],[8.9,12.7],[2.9,21.4],[-3.1,23.9],[-13.9,21.4],[-25.1,29.2]],"p":[]}]};
D.chet = {"A":[1.294335,103.8431],"B":[{"o":"w172748765","h":12.0,"b":0.0,"r":[[-17.8,-17.3],[-26.3,2.5],[-1.8,12.5],[-4.8,20.2],[5.0,23.7],[9.7,13.0],[16.7,16.0],[21.5,4.7],[18.7,3.5],[23.5,-8.3],[-4.0,-19.5],[-7.0,-12.5]],"p":[]},{"o":"w172748763","h":12.0,"b":0.0,"r":[[-32.8,-22.5],[-26.8,-20.0],[-23.3,-28.5],[-19.5,-26.8],[-17.3,-31.5],[22.2,-14.3],[26.5,-22.5],[-9.5,-38.5],[-11.8,-32.5],[-26.3,-38.5]],"p":[]},{"o":"w172748870","h":11.5,"b":0.0,"r":[[-30.3,1.2],[-24.3,-14.8],[-34.5,-19.0],[-41.0,-2.8]],"p":[]},{"o":"w172748749","h":12.0,"b":0.0,"r":[[-47.5,-4.0],[-42.8,-8.3],[-45.3,-10.8],[-50.0,-7.3],[-51.3,-8.3],[-63.3,1.7],[-45.3,24.5],[-41.0,21.5],[-39.3,24.5],[-30.3,17.2]],"p":[]}]};
D.sh = {"A":[1.295962,103.843532],"B":[{"o":"w172748913","h":25.0,"b":0.0,"r":[[-22.4,-9.9],[-24.1,5.6],[22.4,9.6],[23.6,-5.6]],"p":[]}]};
D.hee = {"A":[1.302605,103.837368],"B":[{"o":"w172521292","h":17.4,"b":0.0,"r":[[-32.4,6.7],[-38.4,10.2],[-41.4,14.9],[-41.4,18.4],[-39.6,21.4],[-36.1,24.4],[-25.9,26.7],[-22.9,30.2],[-18.6,33.2],[-9.1,34.9],[-4.4,40.9],[-0.9,42.2],[2.9,41.7],[5.9,37.4],[12.9,41.7],[27.9,13.7],[28.4,-2.8],[35.1,-16.1],[27.9,-20.1],[27.4,-33.1],[-3.1,-49.1]],"p":[]}]};
D.orp = {"A":[1.306484,103.827764],"B":[{"o":"w41890245","h":53.4,"b":0.0,"r":[[48.3,9.9],[26.4,22.2],[23.6,17.2],[-4.9,33.2],[-9.3,25.4],[-13.7,27.8],[-6.7,40.0],[-10.3,42.0],[-2.3,56.1],[-20.8,66.6],[-44.8,24.4],[-22.8,12.0],[-15.5,24.9],[-11.3,22.5],[-26.7,-4.6],[-33.6,-0.7],[-46.7,-23.8],[-6.1,-46.6],[-3.6,-42.1],[-2.3,-42.8],[17.6,-41.7],[20.5,-36.6],[30.4,-31.9],[38.1,-34.5],[54.1,-5.5],[47.3,-1.9],[47.8,-0.1],[45.4,1.4],[48.5,6.8]],"p":[{"r":[[-44.8,24.6],[-20.8,66.6],[-2.3,55.9],[-10.0,41.9],[-6.5,39.9],[-22.8,12.1]],"b":16.5,"t":33.6,"o":"w596563277"},{"r":[[20.2,-36.6],[17.2,-41.9],[-2.3,-43.1],[-3.5,-41.9],[-6.0,-46.6],[-46.5,-23.4],[-33.5,-0.9],[-26.8,-4.4],[-11.3,22.9],[-15.5,25.1],[-22.8,12.1],[-44.8,24.6],[-20.8,66.6],[-2.3,55.9],[-10.0,41.9],[-6.5,39.9],[-13.8,28.1],[-9.5,25.1],[-4.8,33.4],[24.0,17.4],[26.2,22.1],[48.5,9.6],[48.5,6.9],[45.5,1.4],[47.7,-0.4],[47.2,-2.1],[54.2,-5.6],[38.2,-34.1],[30.5,-31.9]],"b":0.0,"t":17.1,"o":"w596563279"},{"r":[[1.7,29.4],[46.0,4.9],[35.2,-12.9],[-9.0,10.9]],"b":16.5,"t":53.4,"o":"w320465941"},{"r":[[-16.8,-21.1],[0.5,-29.9],[11.2,-30.6],[13.2,-27.1],[22.0,-31.1],[18.0,-40.1],[-1.8,-40.6],[-17.3,-32.9],[-16.8,-31.1],[-20.8,-28.9]],"b":16.5,"t":20.4,"o":"w320465956"}]}]};
D.rp = {"A":[1.30692,103.832084],"B":[{"o":"w111498046","h":44.1,"b":0.0,"r":[[-57.6,-10.9],[34.9,30.1],[41.7,15.8],[34.9,12.8],[42.7,-3.7],[5.7,-19.7],[-0.8,-4.9],[-50.3,-26.2]],"p":[]}]};
D.ppo = {"A":[1.307406,103.82989],"B":[{"o":"w154099754","h":76.5,"b":0.0,"r":[[7.2,38.1],[13.2,25.4],[28.0,-6.1],[28.5,-7.2],[34.2,-19.3],[32.3,-20.1],[23.4,-24.1],[5.2,-32.3],[-7.7,-38.0],[-34.0,19.6],[-21.1,25.4]],"p":[{"r":[[2.8,33.3],[6.8,32.8],[8.8,30.3],[8.1,26.8],[4.6,24.6],[1.6,25.6],[-0.2,28.1],[0.3,31.1]],"b":16.5,"t":33.6,"o":"-"},{"r":[[2.8,33.3],[6.8,32.8],[8.8,30.3],[8.1,26.8],[4.6,24.6],[1.6,25.6],[-0.2,28.1],[0.3,31.1]],"b":59.4,"t":76.5,"o":"-"},{"r":[[28.8,-8.2],[25.8,-7.2],[23.1,-7.2],[21.8,-7.4],[8.3,-14.4],[7.3,-15.4],[6.6,-16.7],[6.3,-17.4],[6.6,-19.2],[8.1,-22.2],[9.1,-23.2],[11.6,-24.4],[12.6,-24.4],[19.8,-22.9],[20.8,-25.2],[-7.9,-37.7],[-34.2,19.8],[6.8,38.1]],"b":0.0,"t":76.5,"o":"-"},{"r":[[34.3,-19.4],[-7.9,-37.7],[-34.2,19.8],[6.8,38.1]],"b":33.0,"t":36.9,"o":"-"},{"r":[[34.3,-19.4],[-7.9,-37.7],[-34.2,19.8],[6.8,38.1]],"b":56.1,"t":60.0,"o":"-"},{"r":[[12.8,25.6],[-15.2,12.6],[5.1,-32.4],[-7.9,-37.7],[-34.2,19.8],[6.8,38.1]],"b":36.3,"t":56.7,"o":"-"},{"r":[[28.8,-8.2],[25.8,-7.2],[23.1,-7.2],[21.8,-7.4],[8.3,-14.4],[7.3,-15.4],[6.6,-16.7],[6.3,-17.4],[6.6,-19.2],[8.1,-22.2],[9.1,-23.2],[11.6,-24.4],[12.6,-24.4],[19.8,-22.9],[20.8,-25.2],[-7.9,-37.7],[-34.2,19.8],[6.8,38.1]],"b":0.0,"t":17.1,"o":"-"},{"r":[[-34.2,19.8],[-21.2,25.6],[-0.9,-18.7],[27.8,-6.4],[34.3,-19.4],[-7.9,-37.7]],"b":16.5,"t":33.6,"o":"-"},{"r":[[-34.2,19.8],[-21.2,25.6],[-0.9,-18.7],[27.8,-6.4],[34.3,-19.4],[-7.9,-37.7]],"b":59.4,"t":76.5,"o":"-"},{"r":[[23.1,-11.7],[27.8,-12.2],[29.1,-14.7],[29.1,-17.7],[26.6,-19.4],[22.6,-18.7],[20.6,-16.4],[20.6,-13.4]],"b":36.3,"t":56.7,"o":"-"},{"r":[[30.1,-21.2],[25.8,-12.4],[25.3,-12.2],[23.8,-12.2],[12.1,-18.4],[12.6,-19.2],[20.8,-17.4],[21.8,-17.4],[23.1,-17.9],[23.6,-18.9],[25.6,-23.2],[20.8,-25.2],[19.8,-22.9],[12.6,-24.4],[11.6,-24.4],[10.8,-24.2],[9.1,-23.2],[8.1,-22.2],[6.6,-19.2],[6.3,-17.4],[7.3,-15.4],[8.3,-14.4],[21.8,-7.4],[23.1,-7.2],[25.8,-7.2],[28.8,-8.2],[34.3,-19.4]],"b":4.2,"t":76.5,"o":"-"},{"r":[[30.1,-21.2],[25.8,-12.4],[25.3,-12.2],[23.8,-12.2],[12.1,-18.4],[12.6,-19.2],[20.8,-17.4],[21.8,-17.4],[23.1,-17.9],[23.6,-18.9],[25.6,-23.2],[20.8,-25.2],[19.8,-22.9],[12.6,-24.4],[11.6,-24.4],[10.8,-24.2],[9.1,-23.2],[8.1,-22.2],[6.6,-19.2],[6.3,-17.4],[7.3,-15.4],[8.3,-14.4],[21.8,-7.4],[23.1,-7.2],[25.8,-7.2],[28.8,-8.2],[34.3,-19.4]],"b":4.2,"t":17.1,"o":"-"},{"r":[[25.6,-23.2],[23.6,-18.9],[23.1,-17.9],[21.8,-17.4],[20.8,-17.4],[12.6,-19.2],[12.1,-18.4],[23.8,-12.2],[25.3,-12.2],[25.8,-12.4],[30.1,-21.2]],"b":0.0,"t":76.5,"o":"-"},{"r":[[25.6,-23.2],[23.6,-18.9],[23.1,-17.9],[21.8,-17.4],[20.8,-17.4],[12.6,-19.2],[12.1,-18.4],[23.8,-12.2],[25.3,-12.2],[25.8,-12.4],[30.1,-21.2]],"b":0.0,"t":17.1,"o":"-"}]}]};
D.shg = {"A":[1.311178,103.82685],"B":[{"o":"w41890532","h":66.6,"b":0.0,"r":[[-59.1,-58.4],[-93.6,-19.9],[19.5,82.2],[20.9,80.5],[32.7,90.6],[44.3,78.7],[67.7,16.4],[60.2,10.5],[63.1,3.3],[56.9,-0.9],[60.5,-5.0],[28.7,-33.4],[43.9,-52.5],[55.8,-67.3],[41.5,-80.7],[42.1,-82.2],[41.6,-83.5],[40.4,-83.7],[38.5,-84.2],[38.4,-85.6],[37.4,-86.8],[35.8,-86.4],[34.9,-85.3],[35.3,-83.6],[31.9,-86.1],[3.7,-51.3],[-7.3,-60.8],[-7.6,-62.5],[-9.5,-63.9],[-11.6,-63.6],[-12.8,-62.7],[-13.4,-61.0],[-13.4,-58.8],[-34.1,-34.9]],"p":[{"r":[[-16.6,30.1],[-0.3,12.1],[-60.1,-41.6],[-76.8,-23.9]],"b":3.3,"t":66.6,"o":"w320477126"},{"r":[[-76.6,-23.9],[-16.3,29.9],[-0.6,12.1],[-60.3,-41.6]],"b":0.0,"t":3.3,"o":"w320477126"},{"r":[[16.4,-40.6],[16.9,-37.6],[18.2,-35.9],[21.2,-35.1],[23.4,-35.9],[24.7,-34.1],[27.7,-34.1],[51.4,-63.6],[41.9,-71.9],[43.7,-73.1],[43.7,-75.4],[41.4,-76.1],[41.4,-77.9],[40.2,-79.6],[37.2,-79.6],[35.4,-77.9],[35.4,-75.4],[36.2,-74.9],[37.9,-74.9],[34.9,-71.9],[26.4,-77.9],[5.2,-50.4]],"b":0.0,"t":3.3,"o":"w320477519"},{"r":[[16.4,-40.6],[16.9,-37.6],[18.2,-35.9],[21.2,-35.1],[23.4,-35.9],[24.7,-34.1],[27.7,-34.1],[51.7,-63.6],[41.9,-71.9],[43.7,-73.1],[43.7,-75.6],[41.4,-76.1],[41.4,-77.9],[40.2,-79.6],[37.2,-79.6],[35.4,-77.9],[35.4,-75.6],[35.9,-74.9],[37.9,-74.9],[34.9,-71.9],[26.4,-77.9],[4.9,-50.6]],"b":3.3,"t":46.8,"o":"w320477519"}]}],"X":[{"o":"-","h":3.5,"b":0.0,"r":[[43.7,-52.4],[49.2,-51.1],[54.4,-52.4],[57.4,-55.9],[58.7,-60.1],[58.7,-64.9],[55.7,-67.1]]},{"o":"w268972982","h":3.5,"b":0.0,"r":[[56.9,-73.1],[59.4,-77.9],[58.2,-82.6],[55.2,-86.1],[46.7,-87.9],[43.2,-85.6],[41.4,-83.4],[41.4,-80.9],[53.4,-70.1]]}]};
D.hss = {"A":[1.29331,103.840849],"B":[{"o":"w172748988","h":14.4,"b":0.0,"r":[[2.2,-24.4],[-26.5,-3.1],[-18.0,8.1],[-13.8,5.4],[0.5,24.1],[25.0,5.4]],"p":[]}]};
D.gw = {"A":[1.293572,103.831928],"B":[{"o":"w161136289","h":116.1,"b":0.0,"r":[[26.9,108.5],[19.4,107.3],[8.6,104.4],[-0.6,100.5],[-13.8,89.5],[-35.0,41.7],[-59.1,-9.4],[-62.2,-7.9],[-64.5,-6.7],[-68.1,-13.6],[-64.9,-15.3],[-60.3,-17.6],[-88.7,-72.8],[-75.8,-79.5],[-72.8,-73.6],[-71.2,-74.4],[-69.6,-71.2],[-67.3,-72.4],[-65.8,-69.5],[-63.1,-70.9],[-64.6,-73.8],[-59.3,-76.5],[-57.8,-73.6],[-52.2,-76.5],[-53.6,-79.3],[-47.1,-82.7],[-45.6,-79.8],[-40.3,-82.5],[-45.6,-92.8],[-29.7,-100.9],[-24.4,-90.5],[-19.2,-93.2],[-20.6,-96.1],[-14.3,-99.3],[-12.8,-96.4],[-8.3,-98.7],[-9.7,-101.6],[-6.4,-103.3],[-4.9,-100.4],[-2.0,-101.9],[-3.5,-104.8],[-1.4,-105.8],[-3.0,-109.0],[-2.1,-109.5],[-5.2,-115.5],[-2.9,-116.6],[36.0,-41.0],[33.0,-39.5],[50.2,-9.2],[74.2,33.3],[76.7,37.8],[77.6,41.0],[79.5,47.9],[80.2,50.4],[80.9,53.5],[80.1,64.7],[76.0,75.6],[73.4,79.8],[70.9,83.9],[65.1,72.6],[19.7,94.9]],"p":[{"r":[[19.5,45.6],[29.3,64.1],[33.3,61.6],[23.5,43.6]],"b":0.0,"t":16.5,"o":"w539770393"},{"r":[[19.0,45.6],[28.5,64.6],[33.8,61.6],[24.3,43.1]],"b":16.5,"t":30.3,"o":"w539770393"},{"r":[[38.8,63.1],[42.3,61.6],[45.8,68.4],[48.8,66.9],[50.5,71.4],[54.8,69.9],[57.3,73.9],[70.0,67.6],[68.5,62.6],[72.0,60.9],[69.8,56.1],[73.0,54.9],[69.8,48.6],[73.8,46.1],[72.0,43.1],[75.0,41.4],[65.5,22.6],[24.5,43.1],[33.8,61.4],[36.8,59.9]],"b":0.0,"t":13.2,"o":"w539770401"},{"r":[[33.8,61.6],[36.8,59.9],[38.5,63.4],[42.3,61.6],[45.8,68.6],[48.8,66.9],[50.5,71.6],[54.8,69.9],[57.0,74.1],[70.3,67.4],[68.5,62.6],[72.0,60.9],[69.8,56.1],[73.3,55.1],[69.8,48.6],[73.8,46.1],[72.0,43.1],[75.0,41.4],[65.5,22.4],[24.3,43.1]],"b":13.2,"t":60.0,"o":"w539770401"},{"r":[[40.5,44.4],[47.0,57.4],[52.3,54.4],[54.8,58.6],[59.5,56.1],[57.0,52.1],[62.0,49.6],[55.3,36.6]],"b":75.9,"t":79.8,"o":"w539770394"},{"r":[[-13.2,85.4],[-9.7,83.4],[-8.0,87.1],[-4.5,85.4],[-1.5,91.9],[2.3,90.1],[4.5,94.9],[8.3,92.9],[10.5,97.1],[24.3,90.6],[22.0,85.9],[25.5,84.1],[23.8,79.4],[26.0,78.1],[22.5,71.1],[26.8,69.4],[25.0,66.4],[28.5,64.6],[19.0,45.6],[-23.0,66.4]],"b":13.2,"t":60.0,"o":"w539770397"},{"r":[[-9.7,83.4],[-7.7,86.9],[-4.5,85.4],[-1.2,91.6],[2.3,90.1],[4.5,94.6],[8.3,92.9],[10.8,97.1],[24.3,90.6],[22.0,85.9],[25.3,84.1],[23.8,79.4],[26.0,77.9],[22.5,71.1],[26.5,69.4],[25.0,66.4],[28.3,64.4],[19.0,45.6],[-22.5,66.1],[-13.5,85.1]],"b":0.0,"t":13.2,"o":"w539770397"},{"r":[[-19.2,64.6],[-8.0,87.1],[-4.5,85.4],[-1.5,91.9],[2.3,90.1],[4.5,94.9],[25.5,84.1],[23.8,79.4],[26.0,78.1],[22.5,71.1],[26.8,69.4],[15.3,47.4]],"b":59.4,"t":73.2,"o":"w539770398"},{"r":[[-7.2,67.4],[-0.2,80.6],[5.3,78.1],[7.0,81.6],[11.8,79.4],[9.3,75.9],[14.8,72.9],[7.5,60.4]],"b":75.9,"t":79.8,"o":"w539770395"},{"r":[[-15.7,62.6],[-1.5,91.9],[26.0,78.1],[11.8,49.1]],"b":72.6,"t":76.5,"o":"w539770396"},{"r":[[27.3,41.4],[38.5,63.4],[42.3,61.6],[45.8,68.6],[48.8,66.9],[50.5,71.6],[72.0,60.9],[69.8,56.1],[73.3,55.1],[69.8,48.6],[73.8,46.1],[62.5,23.6]],"b":59.4,"t":73.2,"o":"w539770400"},{"r":[[30.8,39.6],[45.8,68.6],[73.3,55.1],[58.3,25.9]],"b":72.6,"t":76.5,"o":"w539770399"},{"r":[[-54.0,-79.6],[-52.2,-76.6],[-45.5,-79.6],[-47.2,-82.6]],"b":102.3,"t":116.1,"o":"w539770403"},{"r":[[-20.5,-96.1],[-19.2,-93.1],[-12.7,-96.1],[-14.5,-99.1]],"b":102.3,"t":116.1,"o":"w539770402"}]},{"o":"w172024057","h":116.1,"b":0.0,"r":[[-22.7,-126.9],[-39.3,-118.5],[-34.2,-108.7],[-49.8,-100.8],[-54.9,-110.6],[-72.3,-101.7],[-71.2,-99.6],[-76.5,-96.9],[-77.6,-99.0],[-80.3,-97.6],[-79.2,-95.5],[-81.5,-94.3],[-80.4,-92.3],[-82.0,-91.5],[-78.4,-84.7],[-66.6,-90.7],[-63.9,-85.5],[-75.8,-79.5],[-72.8,-73.6],[-71.2,-74.4],[-69.6,-71.2],[-67.3,-72.4],[-65.8,-69.5],[-63.1,-70.9],[-64.6,-73.8],[-59.3,-76.5],[-57.8,-73.6],[-52.2,-76.5],[-53.6,-79.3],[-47.1,-82.7],[-45.6,-79.8],[-40.3,-82.5],[-45.6,-92.8],[-29.7,-100.9],[-24.4,-90.5],[-19.2,-93.2],[-20.6,-96.1],[-14.3,-99.3],[-12.8,-96.4],[-8.3,-98.7],[-9.7,-101.6],[-6.4,-103.3],[-4.9,-100.4],[-2.0,-101.9],[-3.5,-104.8],[-1.4,-105.8],[-3.0,-109.0],[-2.1,-109.5],[-5.2,-115.5],[-14.4,-110.8],[-17.0,-115.8],[-7.8,-120.5],[-11.3,-127.3],[-12.2,-126.9],[-13.3,-128.9],[-15.4,-127.9],[-16.5,-130.0],[-19.4,-128.6],[-18.2,-126.4],[-21.6,-124.7]],"p":[{"r":[[-76.0,-79.6],[-73.0,-73.6],[-71.2,-74.1],[-69.5,-71.4],[-67.0,-72.4],[-65.7,-69.6],[-63.0,-70.6],[-64.7,-73.6],[-59.2,-76.6],[-64.0,-85.6]],"b":0.0,"t":33.6,"o":"w539770404"},{"r":[[-71.2,-99.6],[-76.5,-96.9],[-77.7,-99.1],[-80.2,-97.4],[-79.0,-95.6],[-81.5,-94.4],[-80.2,-92.1],[-82.0,-91.4],[-78.5,-84.9],[-66.5,-90.9]],"b":0.0,"t":33.6,"o":"w539770405"},{"r":[[-39.5,-118.6],[-34.2,-108.6],[-49.7,-100.9],[-55.0,-110.4],[-72.5,-101.6],[-58.0,-73.6],[-52.2,-76.6],[-54.0,-79.6],[-47.2,-82.6],[-45.5,-79.6],[-40.2,-82.6],[-45.5,-92.6],[-30.0,-100.9],[-24.7,-90.4],[-19.2,-93.1],[-20.5,-96.1],[-14.5,-99.1],[-12.7,-96.1],[-8.5,-98.6],[-23.0,-127.1]],"b":0.0,"t":116.1,"o":"w539770406"},{"r":[[-9.7,-101.6],[-6.2,-103.4],[-5.0,-100.4],[-2.0,-102.1],[-3.7,-104.4],[-1.5,-105.6],[-3.2,-109.1],[-2.0,-109.1],[-5.0,-115.9],[-14.5,-111.1]],"b":0.0,"t":33.6,"o":"w539770407"},{"r":[[-17.0,-115.9],[-8.0,-120.6],[-11.5,-127.6],[-12.2,-127.1],[-13.2,-128.9],[-15.0,-127.6],[-16.2,-129.9],[-19.2,-128.9],[-18.0,-126.4],[-21.7,-124.6]],"b":0.0,"t":33.6,"o":"w539770408"}]}]};
D.cmd = {"A":[1.325583,103.819179],"B":[{"o":"w452283720","h":16.5,"b":0.0,"r":[[-30.9,9.2],[-23.1,17.5],[-15.4,10.5],[-8.1,11.0],[-8.1,18.2],[3.1,18.2],[3.9,11.7],[9.1,11.7],[16.9,20.0],[26.4,11.7],[20.4,5.2],[20.4,-6.0],[3.9,-6.8],[4.4,-18.0],[21.1,-17.3],[21.1,-24.5],[-3.9,-25.8],[-4.6,-10.8],[-6.9,-10.8],[-6.9,-7.3],[-21.4,-7.3],[-21.9,1.0]],"p":[]}]};
D.baw = {"A":[1.3207,103.822552],"B":[{"o":"w372072200","h":15.5,"b":0.0,"r":[[-14.0,-23.7],[-25.3,10.8],[23.0,26.8],[24.7,20.8],[14.0,16.8],[16.5,10.3],[12.2,9.0],[17.7,-7.7],[22.5,-6.0],[25.5,-14.2],[-0.3,-23.0],[-2.8,-16.5],[-8.8,-19.0],[-8.0,-22.0]],"p":[]}]};
D.ksb = {"A":[1.29239,103.83346],"L":[[4,"Kim Seng Road",[[-13.5,-23.8,0],[15.5,27.2,0]]],[12,null,[[7.3,-8.6,0],[18.0,10.4,0]]]],"W":[[-25.3,-13.8],[-6.2,21.2],[25.0,14.7],[5.2,-19.0]]};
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
// ================= The Scotts Tower, 38 Scotts Road (sgscottstower, hero; UNStudio, completed 2016-17) =================
// Verified: 31 storeys, 231 apartments in four "neighbourhoods" (City Lofts in the lower tower, City View units, Park View units above the
// upper sky frame, three penthouses on top) organised by a "vertical frame" (UNStudio text via Dezeen / e-architect); about 156.2 m
// (e-architect) / 153 m (Wikipedia list; used here); footprint 800.53 m2; two "sky frames": the lower one at the lobby (levels 1-2, a sky
// lobby terrace ~8 m above the access routes) and the upper one, the level-25 sky garden with pools and a dining deck; unitised curtain
// wall with laminated glass, the clusters told apart by glass tint; white metal frame; cast-in-situ concrete balcony balustrades;
// aluminium shingles on the sky frames; reinforced-concrete frame. OSM w503693694 "The Scotts Tower" (= this building; anchor confirmed)
// plus the two app pieces on its south-west side (one raised from 4.2 m: the overhang over the drop-off).
// Estimates: the levels of the clusters between the sky frames, the cantilever directions / depths of the four blocks, glass tints,
// the frame's member sizes, storey rhythm (153 m / 31 storeys). Night: lit windows, a warm-lit underside of the sky frames.
{
const C0 = pcen(D.st.B[0].r), [M, W1, W2] = PD('st', C0);
K50('sgscottstower', '史各士大厦', 'Scotts Tower', D.st.A, C0, {r:rOf([M.r, W1.r, W2.r]) + 6, h:153, lt:{m:1, c:'#f2f6ff', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB();
  const WH = {c:'#f1f2ef', m:0, lk:0.7}, 
    G1 = GLs('#5d7480', 4.9, 1.7), G2 = GLs('#3f5866', 4.9, 2.2), G3 = GLs('#6a8a92', 4.9, 2.4), G4 = GLs('#4a5d6a', 4.9, 2.8),
    BAL = {c:'#e6e4dd', m:0, lk:0.5}, SOF = {c:'#e9e3d6', m:0, glow:'#ffe2b0', gk:0.6};
  // the plan: the OSM footprint joined with the two south-west pieces (outline of the whole tower)
  const U = [[-25.5, -0.6], [-19.0, 4.7], [-7.5, 9.4], [9.2, 16.2], [17.5, 19.4], [25.2, -1.8], [-8.3, -16.1], [-19.0, -17.8], [-22.3, -9.3], [-24.3, -4.1]].map(p => [p[0] - C0[0], p[1] - C0[1]]);
  const ang = 24*PI/180, X = uvBox([U], 0, 0, ang), f = X.f;
  const YT = 153, FH = YT/31;
  // ---- ground: foundations, the glazed lobby core inside the lower sky frame, drop-off canopy under the raised south-west piece ----
  foundP(B.p(FOUND50), U, 0.3); capP(B.p(FOUND50), U, 0.3);
  const CORE = scP(U, 0.5); wallP(B.p(LOB50), CORE, 0.3, 9.5); capP(B.p(SOF), CORE, 9.5);
  // ---- the four neighbourhoods: glass blocks pushed out of the frame in turn (cantilevers), balcony ledges every storey ----
  const BL = [ // [y0, y1, shift along u, shift along v, outward growth, glass]
    [9.8, 63.5, -2.2, 1.6, 0.6, G1],    // City Lofts + lower City View (lower tower), over the drop-off to the south-west
    [64.5, 112.0, 2.4, -2.0, 1.4, G2],  // City View (48 units) pushed the other way
    [121.5, 146.0, -1.6, -2.4, 1.8, G3], // Park View above the upper sky frame
    [146.8, YT, 1.2, 1.6, 0.8, G4]];    // penthouses
  for (const [y0, y1, du, dv, gr, G] of BL){
    const d = f.P(du, dv), Q = trP(offP(U, -gr), d[0], d[1]);
    capDn(B.p(BAL), Q, y0); wallP(B.p(G), Q, y0, y1); capP(B.p(ROOF50), Q, y1);
    // mullion rhythm and the concrete balustrades of the recessed / corner terraces
    facadeP(B, Q, y0, y1, {mul:BAL, bay:2.6, fd:0.18, fw:0.05, fh:FH, bands:false});
    for (let y = y0 + FH; y < y1 - 0.5; y += FH) bandAtP(B.p(BAL), Q, y - 0.55, 1.05, 0.25);
    // corner balconies: slab ledges on the two tips of each block
    for (const p of [Q[0], Q[5]]) for (let y = y0 + FH; y < y1 - 0.5; y += FH) boxP(B.p(BAL), 3.2, 0.3, 3.2, p[0], y - 0.3, p[1], ang);
    // the lofts "pixelate the lower tower": single-unit bays set proud in a lighter tint
    if (G === G1){ const R = LMCTX.rng; for (const e of edgesF(Q)){ if (e.L < 6) continue; const n = Math.floor(e.L/2.6);
      for (let y = y0; y < y1 - FH; y += FH) for (let k = 0; k < n; k++) if (R() < 0.28) slabP(B.p(G3), rectO(k*2.6 + 0.15, k*2.6 + 2.45, y + 0.2, y + FH - 0.2), e.F, 0, 0.7); } }
  }
  // ---- the core running through both sky frames (aluminium shingle cladding) ----
  wallP(B.p(BAL), CORE, 9.5, 9.8); wallP(B.p(BAL), CORE, 112, 121.5);
  // ---- the white vertical frame: two full-height legs on each long face + rings at the sky frames and the crown ----
  const LEG = (u, v, w, d) => { const p = f.P(u, v); boxP(B.p(WH), w, YT + 2.2, d, p[0], 0.3, p[1], -ang); };
  const UA = X.u0*0.36, UB = X.u1*0.36, VA = X.v0 - 4.6, VB = X.v1 + 4.6;
  for (const v of [VA, VB]) for (const u of [UA, UB]) LEG(u, v, 3.2, 2.0);
  const RING = (y, h) => { const R = rectF(f, UA - 1.6, UB + 1.6, VA - 1.0, VB + 1.0), I = rectF(f, UA + 1.6, UB - 1.6, VA + 1.0, VB - 1.0);
    wallP(B.p(WH), R, y, y + h); wallP(B.p(WH), I, y, y + h); capHoleP(B.p(WH), R, [I.slice().reverse()], y + h); capDn(B.p(WH), R, y); };
  RING(8.6, 1.4); RING(63.4, 1.2); RING(112.0, 1.4); RING(120.2, 1.4); RING(YT, 2.2);
  // ---- lower sky frame (lobby, ~8 m): columns, a planted terrace deck, shingle soffit ----
  { const DK = trP(offP(U, -0.6), f.P(-2.2, 1.6)[0], f.P(-2.2, 1.6)[1]);
    for (const [x, z] of alongP(offP(U, 1.0), 7.5)) segP(B.p(WH), [x, 0.3, z], [x, 9.8, z], 0.45, 8);
    capDn(B.p(SOF), DK, 9.75); }
  // ---- upper sky frame (level-25 sky garden): open storeys round the core with pool, deck, planters, trees ----
  { const Q = trP(offP(U, -1.4), f.P(2.4, -2.0)[0], f.P(2.4, -2.0)[1]);
    capP(B.p({c:'#c8bda9', m:0, lk:0.5}), Q, 112.6);
    const pool = rectF(f, X.u0*0.55, X.u0*0.1, X.v1*0.1, X.v1*0.85); capP(B.p(WATER50), pool, 112.75);
    const R = LMCTX.rng;
    for (const [x, z] of alongP(offP(Q, 2.2), 6.5)) treeP(B.p('#5b4a3a'), B.p(GRN50), x, 112.6, z, 1.1, R);
    for (const [x, z] of alongP(offP(U, 0.8), 8)) segP(B.p(WH), [x, 112.6, z], [x, 121.5, z], 0.4, 8);
    capDn(B.p(SOF), trP(offP(U, -1.8), f.P(-1.6, -2.4)[0], f.P(-1.6, -2.4)[1]), 121.45); }
  // ---- crown: penthouse roof terraces, plant screen ----
  { const Q = trP(offP(U, -0.8), f.P(1.2, 1.6)[0], f.P(1.2, 1.6)[1]); wallP(B.p(WH), offP(Q, 0.3), YT, YT + 1.2); plantP(B, Q, YT, 0.3, 3.0);
    lavP(B.p(LAV50), [Q[0], Q[5]], YT + 3.0); }
  B.flush(g); return g; }});
}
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
// ================= Sri Thendayuthapani Temple, 15 Tank Road (sgchettiar, hero; place of worship - buildings only, no figures) =================
// Verified: South Indian (Chettiar) temple founded 1859, old building demolished 1981, rebuilt (S$3.3 million) and consecrated 24 Nov 1983;
// National Monument no. 67 (20 Oct 2014); a five-tier gopuram (entrance tower), 23 m high (sg101 / roots.gov.sg); the prayer hall's
// clerestory is lined with 48 glass panels showing forms of Shiva and Ganesha; raised platforms (thinnai) at the threshold; a separate
// Chettiar wedding hall; renewal every 12 years (2009, 2022 works). Plan: OSM w172748765 (the temple, OSM height 12) with the gopuram
// on its east-south-east projection facing Tank Road (refs: Tank Road runs past that side; the dark gopuram top shows in the satellite
// view there), the north building w172748763 (solar panels on its roof in the satellite view) and the two western blocks w172748870 /
// w172748749 of the complex (all OSM "Sri Thendayuthapani Temple", 11.5-12 m).
// Estimates: tier heights and taper of the gopuram, the sala crown and five finials, the colours (pastel polychrome) - painted
// sculpture is rendered as coloured niche panels only (no figures); hall wall height, the raised clerestory and the panel layout;
// the main sanctum tower (vimana) over the west end and its height; trims. Night: warm floodlight, softly lit clerestory panels.
{
const C0 = [0, 0], [M, NB, WB, WH] = PD('chet', C0);
K50('sgchettiar', '登达乌他帕尼兴都庙', 'Sri Thendayuthapani Temple', D.chet.A, C0, {r:rOf([M.r, NB.r, WB.r, WH.r]), h:23, lt:{m:0, c:'#fff0d6', k:0.8, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), V = mkV();
  const CRM = {c:'#f2e9d8', m:0, lk:0.7}, CRM2 = {c:'#e6d8bf', m:0, lk:0.6}, MAR = {c:'#8e3b2c', m:0, lk:0.45}, ROOF = '#c9c2b6',
    GOLD = {c:'#d9b24a', m:0, glow:'#ffd680', gk:0.4}, DOOR = {c:'#5a3a22', m:0, lk:0.3}, PAN = {c:'#7a6a9a', m:0, glow:'#ffd9a0', gk:0.75},
    WIN = {c:'#3d3a38', m:0, glow:'#ffdca6', gk:0.6}, SOL = {c:'#2c3a4e', m:0, lk:0.4};
  const ang = Math.atan2(11.4, 27.1), f = frame(0, 0, ang);
  // ---- prayer hall (mandapam): plinth, cream walls with a maroon base band and cornice, windows, flat roof with parapet ----
  const HP_ = M.r;
  foundP(B.p(FOUND50), HP_, 0.3); wallP(B.p(MAR), HP_, 0.3, 1.2); wallP(B.p(CRM), HP_, 1.2, 8.2); capP(B.p(ROOF), HP_, 8.2);
  bandAtP(B.p(CRM2), HP_, 7.5, 0.7, 0.3); bandAtP(B.p(MAR), HP_, 4.2, 0.3, 0.12);
  wallP(B.p(CRM), offP(HP_, -0.1), 8.2, 9.2); capP(B.p(CRM2), offP(HP_, -0.1), 9.22);
  for (const [x, z, a] of alongP(offP(HP_, 0.15), 1.5)) latheP(B.p(CRM2), [[0.22, 9.2], [0.18, 9.55], [0.01, 9.8]], x, z, 6);
  winP(B, HP_, 1.8, 7.0, 5.2, 4.0, 1.2, 2.4, WIN, {minL:5, skip:(e) => Math.abs(Math.cos(e.ang - ang)) < 0.3 && (e.a[0] + e.b[0]) > 30});
  // ---- the raised clerestory over the hall centre: 48 glass panels in its sides, flat roof, small parapet ----
  { const CL = rectF(f, -15.5, 9.0, -6.0, 9.5); wallP(B.p(CRM2), CL, 8.2, 12.6); capP(B.p(ROOF), CL, 12.6); wallP(B.p(CRM), offP(CL, -0.1), 12.6, 13.3);
    const E = edgesF(CL); let cnt = 0; for (const e of E){ const n = e.L > 20 ? 16 : 8; for (let k = 0; k < n && cnt < 48; k++, cnt++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(PAN), rectO(u - e.L/n*0.36, u + e.L/n*0.36, 9.0, 12.0), e.F, 0.05); } }
    bandAtP(B.p(MAR), CL, 12.2, 0.4, 0.1); }
  // ---- main sanctum tower (vimana) over the west end: square base, three receding tiers, domed cupola, gilded finial ----
  { const c = f.P(-18.6, 1.8);
    vAdd(V, '#f0e2c4', o => frustP(o, c[0], c[1], 7.2, 7.2, 6.6, 6.6, 8.2, 2.6));
    const TC = ['#e8b9a8', '#bfd3d8', '#efd9a8'];
    for (let i = 0; i < 3; i++){ const s0 = 6.4 - i*1.5, s1 = s0 - 1.2, y = 10.8 + i*1.5;
      vAdd(V, '#f4ead6', o => frustP(o, c[0], c[1], s0 + 0.5, s0 + 0.5, s0 + 0.5, s0 + 0.5, y, 0.25));
      vAdd(V, TC[i], o => frustP(o, c[0], c[1], s0, s0, s1, s1, y + 0.25, 1.25)); }
    const yd = 15.3; vAdd(V, '#f4ead6', o => latheP(o, [[2.0, yd], [2.2, yd + 0.4], [2.1, yd + 1.3], [1.5, yd + 2.1], [0.6, yd + 2.5], [0.05, yd + 2.6]], c[0], c[1], 8, PI/8));
    latheP(B.p(GOLD), [[0.25, yd + 2.55], [0.38, yd + 2.9], [0.2, yd + 3.2], [0.05, yd + 3.8]], c[0], c[1], 8); }
  // ---- gopuram over the entrance, facing Tank Road (+u): base storeys, five receding tiers, sala crown, five finials ----
  { const ua = 13.6, ub = 21.8, va = -4.0, vb = 8.2, cu = (ua + ub)/2, cv = (va + vb)/2, c = f.P(cu, cv);
    const D0 = ub - ua, W0 = vb - va, Y0 = 0.3, YB = 7.6, NT = 5, YC = 19.6;
    // base: a granite-grey moulded plinth and the two masonry storeys in cream with pilasters
    const BP = rectF(f, ua, ub, va, vb); foundP(B.p(FOUND50), BP, 0.3);
    wallP(B.p(CRM2), BP, Y0, 1.4); wallP(B.p(CRM), offP(BP, 0.25), 1.4, YB); capP(B.p(ROOF), BP, YB);
    bandAtP(B.p(MAR), BP, 1.2, 0.35, 0.2); bandAtP(B.p(CRM2), offP(BP, 0.25), 4.3, 0.4, 0.25); bandAtP(B.p(CRM2), BP, YB - 0.6, 0.6, 0.35);
    for (const e of edgesF(offP(BP, 0.25))){ const n = Math.max(2, Math.round(e.L/1.6)); for (let k = 0; k <= n; k++) slabP(B.p(CRM2), rectO(k*e.L/n - 0.18, k*e.L/n + 0.18, 1.4, YB - 0.6), e.F, 0, 0.18); }
    // the great doorway on the Tank Road face and the thinnai platforms either side of it
    { const F = (t, y, w) => f(ub + (w || 0), y, cv - t);
      slabP(B.p(MAR), [[-1.9, Y0], [1.9, Y0], [1.9, 5.6], [-1.9, 5.6]], F, 0.1, 0.3); shapeP(B.p(DOOR), rectO(-1.5, 1.5, Y0, 5.3), F, 0.32);
      for (const s of [-1, 1]) bxF(B.p(CRM2), f, ub, ub + 2.6, Y0, 1.1, cv + s*2.4, cv + s*5.6);
      bxF(B.p(MAR), f, ub, ub + 2.75, 1.1, 1.25, cv - 5.7, cv - 2.3); bxF(B.p(MAR), f, ub, ub + 2.75, 1.1, 1.25, cv + 2.3, cv + 5.7); }
    // tiers: each a receding storey with a projecting cornice, a parapet of miniature roofs and coloured niche panels
    const TCOL = [['#f3d9b0', '#7fb3c8', '#e79a8c'], ['#cfe3c4', '#e8b65a', '#9fb7e0'], ['#f1c9d2', '#6fae9a', '#f0d27a'], ['#bcd7ea', '#e78f6e', '#c8e0a8'], ['#f5e2b8', '#8fa9d6', '#e7a7b8']];
    for (let i = 0; i < NT; i++){ const t0 = i/NT, t1 = (i + 1)/NT, y0 = YB + (YC - YB)*t0, y1 = YB + (YC - YB)*t1;
      const d0 = D0*(1 - 0.5*t0), w0 = W0*(1 - 0.42*t0), d1 = D0*(1 - 0.5*t1), w1 = W0*(1 - 0.42*t1);
      const body = (o) => frustP(o, c[0], c[1], w0 - 0.6, d0 - 0.6, w1 - 0.2, d1 - 0.2, y0 + 0.45, y1 - y0 - 0.45, true);
      // frustP's L runs along x, W along z: build in the gopuram's own frame by rotating the points
      const rot = (fn) => { const t = []; fn(t); for (let k = 0; k < t.length; k += 3){ const dx = t[k] - c[0], dz = t[k+2] - c[1], u = dz, v = dx; const p = f.P(cu + u, cv + v); t[k] = p[0]; t[k+2] = p[1]; } return t; };
      vAdd(V, '#f4ead6', o => { const t = rot(q => frustP(q, c[0], c[1], w0 + 0.5, d0 + 0.5, w0 + 0.7, d0 + 0.7, y0, 0.45)); for (const a of t) o.push(a); });
      vAdd(V, TCOL[i][0], o => { const t = rot(body); for (const a of t) o.push(a); });
      // niche panels and miniature pavilion roofs along the tier's faces
      const P1 = rectF(f, cu - d0/2 + 0.3, cu + d0/2 - 0.3, cv - w0/2 + 0.3, cv + w0/2 - 0.3);
      for (const e of edgesF(P1)){ const n = Math.max(2, Math.round(e.L/1.4)); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n, col = TCOL[i][1 + (k % 2)];
        vAdd(V, col, o => shapeP(o, rectO(u - 0.4, u + 0.4, y0 + 0.75, y1 - 0.35), e.F, 0.08 - (y1 - y0)*0.0));
        if (k % 2 === 0) vAdd(V, TCOL[i][2], o => { const P = [[u - 0.55, y1 - 0.2], [u + 0.55, y1 - 0.2], [u + 0.35, y1 + 0.35], [u, y1 + 0.55], [u - 0.35, y1 + 0.35]]; slabP(o, P, e.F, -0.2, 0.25); }); } } }
    // the sala (wagon-vault) crown along the width, horseshoe gable ends, five gilded kalasam finials
    { const dw = W0*0.58, dd = D0*0.5, S = [];
      for (let i = 0; i <= 8; i++){ const a = i/8*PI, du = -Math.cos(a)*dd/2, y = YC + 0.3 + Math.sin(a)*1.9; S.push([f(cu + du, y, cv - dw/2), f(cu + du, y, cv + dw/2)]); }
      vAdd(V, '#f0e6d2', o => { bxF(o, f, cu - dd/2 - 0.2, cu + dd/2 + 0.2, YC, YC + 0.35, cv - dw/2 - 0.2, cv + dw/2 + 0.2); sheetP(o, S); });
      for (const s of [-1, 1]){ const F = (t, y, w) => f(cu + t, y, cv + s*(dw/2 + (w || 0))); const P = [[-dd/2, YC + 0.3]]; for (let i = 0; i <= 8; i++){ const a = i/8*PI; P.push([-Math.cos(a)*dd/2*1.15, YC + 0.3 + Math.sin(a)*2.3]); } P.push([dd/2, YC + 0.3]);
        vAdd(V, '#e8a85c', o => slabP(o, P, F, -0.1, 0.25)); }
      for (let k = 0; k < 5; k++){ const p = f.P(cu, cv - dw/2 + (k + 0.5)*dw/5); latheP(B.p(GOLD), [[0.28, YC + 2.15], [0.36, YC + 2.4], [0.22, YC + 2.6], [0.3, YC + 2.85], [0.12, YC + 3.1], [0.03, 23.0]], p[0], p[1], 8); } }
  }
  // ---- north building (offices / hall, solar panels on the roof) and the two western blocks of the complex ----
  for (const [Q, h] of [[NB.r, 11.4], [WB.r, 10.8], [WH.r, 11.4]]){ foundP(B.p(FOUND50), Q, 0.3); wallP(B.p(MAR), Q, 0.3, 1.0); wallP(B.p(CRM), Q, 1.0, h); capP(B.p(ROOF), Q, h);
    bandAtP(B.p(CRM2), Q, h - 0.7, 0.7, 0.2); winP(B, Q, 1.6, h - 0.8, 3.6, 3.4, 1.3, 1.8, WIN, {minL:4}); wallP(B.p(CRM), offP(Q, -0.1), h, h + 0.8); }
  { const E = edgesF(NB.r).sort((a, b) => b.L - a.L)[0], c = pcen(NB.r), fn = frame(c[0], c[1], E.ang), X = uvBox([NB.r], c[0], c[1], E.ang);
    const IN = offP(NB.r, 1.6); for (let u = X.u0 + 1; u < X.u1 - 2; u += 3.2) for (let v = X.v0 + 1; v < X.v1 - 1.5; v += 2.4){ const q = [fn.P(u, v), fn.P(u + 2.9, v), fn.P(u + 2.9, v + 2.1), fn.P(u, v + 2.1)];
      if (q.every(p => inPolyS(IN, p[0], p[1]))) bxF(B.p(SOL), fn, u, u + 2.9, 11.6, 11.8, v, v + 2.1); } }
  vFlush(g, V, {lk:0.6}); B.flush(g); return g; }});
}
// ================= Pan Pacific Orchard, 10 Claymore Road (sgpanpacorchard, hero; WOHA, opened June 2023) =================
// Verified: 140.4 m (CTBUH, via New Atlas; Wikipedia 140 m), 343-347 rooms, rectangular plan; four open-air terraces stacked up the
// building - Forest (ground: water plaza and trees), Beach (lagoon, sand, palms), Garden (bar and lounge, reflection pools, planter
// beds) and Cloud (events plaza with the ballroom; on the 18th floor per Pan Pacific); terrace columns covered in creeping vines; a large
// solar array on the roof; rainwater collected for irrigation. OSM w154099754 with relations r16777318-24 (CTBUH 2024 Best Tall Building).
// Massing from the OSM parts the app carries: a full podium (floors 1-5, planted roof), L-shaped room blocks on floors 6-10 and
// 19-23 (west + north sides) and 12-17 (west + south sides), full planted slabs at floors 11 and 18, a round pavilion and an oval one
// in the open quarters - so the terraces open alternately to the south-east and the north-east.
// Estimates: the vertical positions (the OSM / app layout of 23 levels to 76.5 m scaled to 140.4 m), the ribbon facade (wavy
// horizontal bands in cream, sand and terracotta over dark glass: WOHA's "ribbon" lines, colours estimated), columns, trees,
// pools and the solar-panel layout. Night: lit rooms, warm-lit terrace soffits.
{
const C0 = [0, 0], [M] = PD('ppo', C0), K = 140.4/76.5;
K50('sgpanpacorchard', '乌节泛太平洋酒店', 'Pan Pacific Orchard', D.ppo.A, C0, {r:rOf([M.r]) + 1, h:141, lt:{m:1, c:'#fff2dc', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const GL = GLs('#2c3b42', 3.4, 2.0), RB1 = {c:'#efe4cf', m:0, lk:0.6}, RB2 = {c:'#cfa77c', m:0, lk:0.5}, RB3 = {c:'#a8603f', m:0, lk:0.45},
    CON = {c:'#d9d3c6', m:0, lk:0.55}, SOF = {c:'#e8dcc4', m:0, glow:'#ffd9a0', gk:0.55}, VN = {c:'#4c7a38', m:0, lk:0.12}, SAND = {c:'#e3d3a8', m:0, lk:0.5},
    SOL = {c:'#283548', m:0, lk:0.35}, TRK = '#5b4a3a';
  const L1 = [[-34.2, 19.8], [-21.2, 25.6], [-0.9, -18.7], [27.8, -6.4], [34.3, -19.4], [-7.9, -37.7]];
  const L2 = [[12.8, 25.6], [-15.2, 12.6], [5.1, -32.4], [-7.9, -37.7], [-34.2, 19.8], [6.8, 38.1]];
  const RECT = [[34.3, -19.4], [-7.9, -37.7], [-34.2, 19.8], [6.8, 38.1]];
  const OPEN1 = [[-21.2, 25.6], [6.8, 38.1], [34.3, -19.4], [27.8, -6.4], [-0.9, -18.7]];   // open quarter beside L1 / L3 (south-east)
  const OPEN2 = [[12.8, 25.6], [-15.2, 12.6], [5.1, -32.4], [34.3, -19.4], [6.8, 38.1]];   // open quarter beside L2 (north-east)
  const ROUND = M.p.find(q => Math.abs(q.b - 16.5) < 0.1 && q.r.length === 8 && Math.abs(pcen(q.r)[1] - 29) < 4).r;
  const OVAL = M.p.find(q => Math.abs(q.b - 36.3) < 0.1 && q.r.length === 8).r;
  const Y = y => y*K, YP = Y(17.1), S1 = Y(33.0), S1t = Y(36.9), S2 = Y(56.1), S2t = Y(60.0), YT = 140.4;
  // ---- ribbon facade: wavy horizontal bands round a block plan, three tones in turn, over dark glass ----
  const ribbons = (P, y0, y1) => { const E = edgesF(P); let row = 0;
    for (let y = y0 + 1.2; y < y1 - 0.8; y += 2.3, row++){ const col = [RB1, RB2, RB1, RB3][row % 4], ph = row*0.9;
      for (const e of E){ const n = Math.max(2, Math.round(e.L/2.2)); for (let k = 0; k < n; k++){ const ua = k*e.L/n, ub = (k + 1)*e.L/n,
        ya = y + 0.45*Math.sin(ua/7 + ph), yb = y + 0.45*Math.sin(ub/7 + ph);
        quadP(B.p(col), e.F(ua, ya - 0.42, 0.18), e.F(ub, yb - 0.42, 0.18), e.F(ub, yb + 0.42, 0.18), e.F(ua, ya + 0.42, 0.18));
        quadP(B.p(col), e.F(ua, ya - 0.42, 0.0), e.F(ub, yb - 0.42, 0.0), e.F(ub, yb - 0.42, 0.18), e.F(ua, ya - 0.42, 0.18)); } } } };
  const block = (P, y0, y1) => { capDn(B.p(SOF), P, y0); wallP(B.p(GL), P, y0, y1); capP(B.p(CON), P, y1); ribbons(P, y0, y1); };
  // ---- podium (floors 1-5): Forest Terrace at the ground (glazed lobby set back behind trees and a water plaza), planted roof ----
  foundP(B.p(FOUND50), M.r, 0.3);
  lobby50(B, M.r, 0.3, 7.5, 2.5); capP(B.p(SOF), offP(M.r, 2.5), 7.5); capDn(B.p(SOF), M.r, 7.5);
  wallP(B.p(GL), M.r, 7.5, YP); ribbons(M.r, 7.5, YP); capP(B.p(GRN50), M.r, YP);
  for (const [x, z] of alongP(offP(M.r, 1.2), 6.2)) segP(B.p(CON), [x, 0.3, z], [x, 7.5, z], 0.45, 8);
  // ---- room blocks (L-shaped) and the full planted slabs between them ----
  block(L1, YP, S1); block(L2, S1t, S2); block(L1, S2t, YT);
  for (const [a, b] of [[S1, S1t], [S2, S2t]]){ capDn(B.p(SOF), RECT, a); wallP(B.p(CON), RECT, a, b); capP(B.p(GRN50), offP(RECT, 0.6), b); bandAtP(B.p(RB3), RECT, a + 0.2, 0.6, 0.1); }
  // ---- the terraces in the open quarters: vine-clad columns, trees, pools, pavilions ----
  const terr = (Q, y0, y1, kind) => {
    const IN = offP(Q, 1.5);
    for (const [x, z] of alongP(offP(Q, 1.2), 9.5)) if (!inPolyS(offP(Q, 4), x, z)){ segP(B.p(VN), [x, y0, z], [x, y1, z], 0.75, 8); segP(B.p(CON), [x, y0, z], [x, y1, z], 0.55, 6); }
    for (let i = 0; i < 18; i++){ const c = pcen(Q), x = c[0] + (R() - 0.5)*26, z = c[1] + (R() - 0.5)*26; if (inPolyS(IN, x, z)) treeP(B.p(TRK), B.p(i % 3 ? GRN50 : GRN50b), x, y0, z, 1.2 + R()*0.6, R); }
    const c = pcen(Q);
    if (kind === 'beach'){ capP(B.p(SAND), scP(Q, 0.62), y0 + 0.05); capP(B.p(WATER50), scP(Q, 0.42), y0 + 0.12); }
    else capP(B.p(WATER50), rectA(c[0], c[1], 6, 1.6, edgeAng(RECT, 0)), y0 + 0.1);
  };
  terr(OPEN1, YP, S1, 'beach'); terr(OPEN2, S1t, S2, 'garden'); terr(OPEN1, S2t, YT, 'cloud');
  // round pavilion (two levels of it) and the oval one in the open quarters
  for (const [a, b] of [[YP, S1], [S2t, YT]]){ wallP(B.p(GL), ROUND, a + 0.3, a + (b - a)*0.55); capP(B.p(GRN50), ROUND, a + (b - a)*0.55); ribbons(ROUND, a + 0.3, a + (b - a)*0.55); }
  wallP(B.p(GL), OVAL, S1t + 0.3, S1t + (S2 - S1t)*0.5); capP(B.p(GRN50), OVAL, S1t + (S2 - S1t)*0.5); ribbons(OVAL, S1t + 0.3, S1t + (S2 - S1t)*0.5);
  // ---- roof: parapet, solar array ----
  wallP(B.p(CON), offP(RECT, -0.1), YT, YT + 1.4);
  { const f = frame(0, 0, edgeAng(RECT, 0)), X = uvBox([RECT], 0, 0, edgeAng(RECT, 0)), IN = offP(L1, 1.5);
    for (let u = X.u0 + 2; u < X.u1 - 2; u += 3.4) for (let v = X.v0 + 2; v < X.v1 - 2; v += 2.6){ const q = [f.P(u, v), f.P(u + 3, v), f.P(u + 3, v + 2.2), f.P(u, v + 2.2)];
      if (q.every(p => inPolyS(IN, p[0], p[1]))) bxF(B.p(SOL), f, u, u + 3, YT + 0.6, YT + 0.8, v, v + 2.2); } }
  lavP(B.p(LAV50), [L1[0], L1[4], L1[5]], YT + 1.4);
  B.flush(g); return g; }});
}
// ================= Orchard Road: Dhoby Ghaut to Somerset (medium detail on the real OSM plans) =================
// Heights = app / OSM data (building:levels x storey height), not verified, unless a source is named. No signs or lettering.

// ---- Plaza Singapura, 68 Orchard Road (sgplazasing): the 1974 mall (OSM w539767937 "Plaza Singapura", start_date 1974-09-14; main block
// part w372072125, 7 levels, and the three unnamed app parts of its north wing; app 23.7 m). The 2012 extension (part w372072104,
// 3 levels) wraps The Atrium @ Orchard (w372072223 / w372072222, 12 levels, 2012): they form the unlabelled key sgplazasing_b so that no
// hull of this key hides the Atrium. Facade rhythm, colours: estimates.
{
const C0 = pcen(D.ps.B[0].p.find(q => q.o === 'w372072125').r), [M, A1, A2] = PD('ps', C0);
const MAIN = M.p.filter(q => q.o === 'w372072125' || (q.o === '-' && q.t > 23)), EXT = PO(M.p, 'w372072104'), AT = PO(M.p, 'w46503588');
K50('sgplazasing', '狮城大厦', 'Plaza Singapura', D.ps.A, C0, {r:rOf(MAIN.map(q => q.r)) + 1, h:27, lt:{m:1, c:'#fff2e0', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e3ddd2', 0.45), W2 = STs('#b9b2a6', 0.35), GL = GLs('#41535e', 4.6, 3.0);
  for (const q of MAIN) mall50(B, q.r, q.b, q.t, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.3, par:1.0});
  for (const q of MAIN) if (q.r.length > 20) plantP(B, q.r, q.t, 0.25, 3.2);
  B.flush(g); return g; }});
const C1 = pcen(A1.r.map(p => [p[0] + C0[0], p[1] + C0[1]])), [, B1, B2] = PD('ps', C1), EXT1 = shP(EXT.r, C1[0] - C0[0], C1[1] - C0[1]), AT1 = shP(AT.r, C1[0] - C0[0], C1[1] - C0[1]);
K50('sgplazasing_b', '狮城大厦（扩建）与中庭大厦', 'Plaza Singapura extension and The Atrium @ Orchard', D.ps.A, C1, {label:false, r:rOf([B1.r, B2.r, EXT1]) + 1, h:44, lt:{m:1, c:'#eef3ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e3ddd2', 0.45), GLX = GLs('#6f8790', 4.4, 2.6), GL = GLs('#4d6672', 3.4, 1.8), MUL = STs('#c8ccce', 0.35);
  // the 2012 extension: a low curving glass-fronted wing round the two office blocks
  foundP(B.p(FOUND50), EXT1); shopP(B, EXT1, 5.2, 0.6, 5.2, 1.4); wallP(B.p(GLX), EXT1, 5.6, 10.5); capP(B.p(GRN50), offP(EXT1, 0.5), 10.6); capP(B.p(ROOF50), EXT1, 10.5);
  facadeP(B, EXT1, 5.6, 10.5, {mul:MUL, bay:2.0, fd:0.15, fh:4.4, bands:false});
  // The Atrium @ Orchard: two 12-level office blocks raised from 3.3 m on a glazed base (app heights)
  for (const P of [B1.r, B2.r, AT1]){ foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 3.3, 0.8); capDn(B.p(MUL), P, 3.3);
    tw50(B, P, 3.3, 40.8, {sty:'cw', gl:GL, fr:MUL, fh:3.3, bay:1.8, par:1.4}); }
  B.flush(g); return g; }});
}
// ---- Orchard Central, 181 Orchard Road (sgorchardcentral): OSM w41889999 (opened 2 July 2009) and its parts: glass blocks w1344794475 /
// w1344794476 (12 levels, building:material glass; app 40.2 m) and the 5-level glass-roofed block w1344794477 (app 17.1 m). Glass and
// mullion rhythm, roof garden planting: estimates.
{
const C0 = pcen(D.oc.B[0].r), [M] = PD('oc', C0);
K50('sgorchardcentral', '乌节中央城', 'Orchard Central', D.oc.A, C0, {r:rOf([M.r]) + 1, h:44, lt:{m:1, c:'#eaf1ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#53707c', 3.4, 2.2), GL2 = GLs('#8aa3ab', 4.2, 2.6), MUL = STs('#d4d8da', 0.4), DK = STs('#3d4448', 0.3);
  for (const q of M.p){ if (q.b > 0.6){ capDn(B.p(MUL), q.r, q.b); wallP(B.p(GL), q.r, q.b, q.t); capP(B.p(ROOF50), q.r, q.t); facadeP(B, q.r, q.b, q.t, {mul:MUL, band:DK, bay:2.2, fd:0.2, fh:3.35, bh:0.3}); continue; }
    if (q.t < 4) continue; foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 5.0, 0.6);
    const G = q.o === 'w1344794477' ? GL2 : GL; wallP(B.p(G), q.r, 5.0, q.t); capP(B.p(q.o === 'w1344794477' ? GL2 : ROOF50), q.r, q.t);
    facadeP(B, q.r, 5.0, q.t, {mul:MUL, band:DK, bay:2.2, fd:0.2, fh:3.35, bh:0.3}); if (q.t > 30) capP(B.p(GRN50), scP(q.r, 0.6), q.t + 0.1); }
  B.flush(g); return g; }});
}
// ---- Orchard Gateway, 277 Orchard Road (sgorchardgateway): OSM w182822197 (2014) and its glass parts: two 22-level towers w1344794479 /
// w1344794480 (app 73.2 m) with the two unnamed app parts between them, the 14-level block w1344794481 (46.8 m) and the 10-level blocks
// w1344794482 / w1344794483 (33.6 m). The glass tube bridge across Orchard Road to Orchard Gateway @ Emerald is left out (its position
// could not be fixed from the data). Mullion rhythm: estimate.
{
const C0 = pcen(D.og.B[0].r), [M] = PD('og', C0);
K50('sgorchardgateway', '乌节门', 'Orchard Gateway', D.og.A, C0, {r:rOf([M.r]) + 1, h:76, lt:{m:1, c:'#eaf1ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#4f6b78', 3.3, 1.8), GL2 = GLs('#6d8a96', 4.4, 2.4), MUL = STs('#d6dadb', 0.4), DK = STs('#2f3639', 0.3);
  for (const q of M.p){ const tall = q.t > 60;
    if (q.b > 0.6){ capDn(B.p(MUL), q.r, q.b); tw50(B, q.r, q.b, q.t, {sty:'cw', gl:GL, fr:MUL, fh:3.3, bay:1.8}); continue; }
    foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 5.0, 0.6); capDn(B.p(MUL), q.r, 5.0);
    if (tall){ wallP(B.p(GL2), q.r, 5.0, 26); facadeP(B, q.r, 5.0, 26, {mul:MUL, band:DK, bay:2.4, fd:0.2, fh:4.4}); tw50(B, q.r, 26, q.t, {sty:'cw', gl:GL, fr:MUL, fh:3.3, bay:1.8, par:1.6}); plantP(B, q.r, q.t, 0.35, 3.0); }
    else { tw50(B, q.r, 5.0, q.t, {sty:'cw', gl:GL2, fr:MUL, band:DK, fh:4.4, bay:2.4}); capP(B.p(GRN50), scP(q.r, 0.7), q.t + 0.1); } }
  B.flush(g); return g; }});
}
// ---- The Centrepoint, 176 Orchard Road (sgcentrepoint): OSM w46503585 (opened May 1983, 6 levels; app 21 m), split at its east notch into
// two keys (the south part is the unlabelled sgcentrepoint_b) so that no hull covers the Cuppage Terrace shophouses east of it. Facade
// bands: estimate.
{
const NP = [[20.8, 21.0], [51.3, -68.5], [-19.7, -91.0], [-27.0, -68.5], [-24.5, -68.0], [-41.2, -4.0], [-43.0, 16.7], [-43.0, 21.6]];
const SPL = [[-43.0, 21.6], [-43.0, 25.2], [-33.5, 28.0], [-45.5, 69.0], [25.0, 90.5], [41.8, 46.0], [29.3, 23.2], [20.8, 21.0]];
const W = STs('#ddd5c6', 0.45), W2 = STs('#a99c88', 0.35), GL = GLs('#3f4e58', 3.8, 2.6);
for (const [key, P0, def] of [['sgcentrepoint', NP, {}], ['sgcentrepoint_b', SPL, {label:false}]]){
  const C0 = pcen(P0), P = shP(P0, C0[0], C0[1]);
  K50(key, '中央坊', 'The Centrepoint', D.cp.A, C0, Object.assign({r:rOf([P]) + 1, h:24, lt:{m:1, c:'#fff2e0', k:0.4}, build(){
    const g = new THREE.Group(), B = mkB();
    mall50(B, P, 0, 21.0, {wall:W, wall2:W2, gl:GL, fh:3.8, gk:0.4, par:1.2}); plantP(B, P, 21.0, 0.3, 3.0);
    B.flush(g); return g; }}, def));
}
}
// ---- The Heeren, 260 Orchard Road (sgheeren): OSM w172521292 (app 17.4 m; no OSM levels - the height is the app's estimate and is
// probably low). Facade: estimate.
{
const C0 = pcen(D.hee.B[0].r), [M] = PD('hee', C0);
K50('sgheeren', '新华大厦', 'The Heeren', D.hee.A, C0, {r:rOf([M.r]) + 1, h:20, lt:{m:1, c:'#fff2e0', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#cfc6b8', 0.45), W2 = STs('#8f8576', 0.35), GL = GLs('#3b4b55', 4.2, 2.4);
  mall50(B, M.r, 0, 17.4, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.45, par:1.0}); plantP(B, M.r, 17.4, 0.3, 2.6);
  B.flush(g); return g; }});
}
// ================= Scotts Road, upper Orchard Road and Tanglin (medium detail on the real OSM plans) =================
// Heights = app / OSM data unless a source is named; facade rhythm, colours without an OSM tag and roof plant are estimates.

// ---- Orchard Towers, 400 Orchard Road (sgorchardtowers): the front block on Orchard Road. Wikipedia: completed 1975, 79 m, an 18-storey
// office tower on a 6-storey podium (the residential block across Claymore Drive is a separate building, not this key). Plans: podium
// OSM w41890235 "Orchard Towers" (the app draws it only 14.4 m high) and the tower OSM w318475215 (building:height 79, from level 4; the
// app has it at 19.5 m) - anchor kept, heights corrected. Podium height 22 m, spandrel / window ribbon rhythm: estimates.
{
const C0 = pcen(D.ot.B[0].r), [PD_, TW] = PD('ot', C0);
K50('sgorchardtowers', '乌节大厦', 'Orchard Towers', D.ot.A, C0, {r:rOf([PD_.r]) + 1, h:79, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d9d2c4', 0.45), W2 = STs('#9a9182', 0.35), SP = STs('#cfc7b7', 0.4), GL = GLs('#3a4a52', 3.6, 2.6);
  mall50(B, PD_.r, 0, 22.0, {wall:W, wall2:W2, gl:GL, fh:3.7, gk:0.4, par:1.0});
  wallP(B.p(GL), TW.r, 22.0, 79.0); capP(B.p(ROOF50), TW.r, 79.0); ribP(B.p(SP), TW.r, 22.0 + 3.15 - 1.25, 79.0, 3.15, 1.25, 0.15); finsP(B.p(SP), TW.r, 22.0, 79.0, 4.8, 0.3, 0.35); wallP(B.p(SP), offP(TW.r, -0.1), 79.0, 80.8); plantP(B, TW.r, 79, 0.35, 3.0);
  plainX(B, 'ot', C0); B.flush(g); return g; }});
}
// ---- Liat Towers, 541 Orchard Road (sgliat): Wikipedia: 21 floors, redeveloped and completed 1979. Plans: the mall podium OSM w539668158 /
// app w172518491 (3 levels, metal #f6f7fb; app 11.1 m) and the tower OSM part w539668157 (21 levels, stone #d7c7ca) which the app data
// lacks - anchor kept, tower added from OSM. Tower height 76 m (21 storeys x ~3.6 m), podium 13 m: estimates.
{
const C0 = pcen(D.liat.B[0].r), [PD_, TW] = PD('liat', C0);
K50('sgliat', '利雅大厦', 'Liat Towers', D.liat.A, C0, {r:rOf([PD_.r]) + 1, h:78, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const MET = STs('#eceef2', 0.5), MET2 = STs('#b9bcc2', 0.4), ST = STs('#d7c7ca', 0.45), ST2 = STs('#b8a6a9', 0.35), GL = GLs('#3d4a55', 3.5, 1.6);
  mall50(B, PD_.r, 0, 13.0, {wall:MET, wall2:MET2, gl:GL, fh:4.2, gk:0.45, par:0.9});
  capDn(B.p(ST), TW.r, 13.0); wallP(B.p(ST), TW.r, 13.0, 76.0); capP(B.p(ROOF50), TW.r, 76.0);
  winP(B, TW.r, 13.6, 75.4, 3.5, 2.2, 1.5, 2.0, GL, {minL:4}); for (let y = 16.5; y < 76; y += 3.5) bandAtP(B.p(ST2), TW.r, y - 0.15, 0.3, 0.06);
  wallP(B.p(ST2), offP(TW.r, -0.1), 76.0, 77.4); plantP(B, TW.r, 76.0, 0.35, 2.8);
  B.flush(g); return g; }});
}
// ---- Far East Plaza, 14 Scotts Road (sgfareastplaza): the mall OSM r4131188 (5 levels; app 17.7 m) and Far East Plaza Residence
// OSM w172524625 (28 levels from level 5; app 16.5-93.6 m). Facades: estimates.
{
const C0 = pcen(D.fep.B[0].r), [M, T] = PD('fep', C0);
K50('sgfareastplaza', '远东购物中心', 'Far East Plaza', D.fep.A, C0, {r:rOf([M.r, T.r]) + 1, h:96, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d8d0c0', 0.45), W2 = STs('#8e8678', 0.35), GL = GLs('#3e4c55', 3.6, 2.4), RW = STs('#e4ded2', 0.45), LG = STs('#c9c2b4', 0.4);
  mall50(B, M.r, 0, 17.7, {wall:W, wall2:W2, gl:GL, fh:3.6, gk:0.4, par:1.0});
  capDn(B.p(RW), T.r, 16.5); slab50(B, T.r, 17.7, 93.6, {wall:RW, gl:GLs('#45545c', 3.0, 1.8), ledge:LG, fh:2.73, ld:0.7}); plantP(B, T.r, 93.6, 0.35, 3.0);
  plainX(B, 'fep', C0); B.flush(g); return g; }});
}
// ---- Tanglin Mall, 163 Tanglin Road (sgtanglinmall): OSM w46612311 (3 levels; app 11.1 m), split along its north-east notch into two keys
// (the east wing is the unlabelled sgtanglinmall_b) so that no hull covers the row of houses in the notch. Facade, roof plant: estimates.
{
const WP = [[30.5, 32.7], [29.3, 21.5], [36.7, 20.6], [35.3, -12.8], [34.3, -37.3], [-31.0, -28.3], [-46.5, -21.3], [-56.5, -15.3], [-59.5, -7.5], [-59.5, -2.3], [-40.5, 29.7], [-16.5, 26.7], [-16.0, 37.5]];
const EP = [[36.7, 20.6], [39.5, 20.2], [63.5, 6.0], [61.0, -14.8], [35.3, -12.8]];
for (const [key, P0, def] of [['sgtanglinmall', WP, {}], ['sgtanglinmall_b', EP, {label:false}]]){
  const C0 = pcen(P0), P = shP(P0, C0[0], C0[1]);
  K50(key, '东陵购物中心', 'Tanglin Mall', D.tm.A, C0, Object.assign({r:rOf([P]) + 1, h:13, lt:{m:1, c:'#fff2e0', k:0.4}, build(){
    const g = new THREE.Group(), B = mkB();
    mall50(B, P, 0, 11.1, {wall:STs('#e6dccb', 0.45), wall2:STs('#b49f84', 0.35), gl:GLs('#3f4e58', 3.7, 2.4), fh:3.7, gk:0.4, par:0.9}); plantP(B, P, 11.1, 0.3, 2.4);
    B.flush(g); return g; }}, def));
}
}
// ---- Grand Hyatt Singapore, 10 Scotts Road (sggrandhyatt): opened 1970-71 (Wikipedia). OSM w41890522 (1 level) with the tower part
// w172524626 (21 levels from level 1; app 3.3-69.9 m). The low block on the rest of the plan: 7 m, estimate. Facade: estimate.
{
const C0 = pcen(D.gh.B[0].r), [M] = PD('gh', C0), T = M.p.find(q => q.b > 1).r;
K50('sggrandhyatt', '君悦酒店', 'Grand Hyatt Singapore', D.gh.A, C0, {r:rOf([M.r]) + 1, h:72, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e2dccf', 0.45), W2 = STs('#a2988a', 0.35), GL = GLs('#3b4852', 3.2, 1.8);
  mall50(B, M.r, 0, 7.0, {wall:W, wall2:W2, gl:GL, fh:3.5, par:0.9, fin:false}); capP(B.p(GRN50), offP(M.r, 1.5), 7.1);
  foundP(B.p(FOUND50), T); lobby50(B, T, 0.3, 4.5, 0.8); capDn(B.p(W), T, 4.5);
  tw50(B, T, 4.5, 69.9, {sty:'punch', fr:W, gl:GL, fh:3.15, bay:2.0, ww:1.5, wh:1.9}); for (let y = 7.6; y < 69.9; y += 3.15) bandAtP(B.p(W2), T, y, 0.25, 0.08);
  wallP(B.p(W2), offP(T, -0.1), 69.9, 71.5); plantP(B, T, 69.9, 0.35, 3.0);
  B.flush(g); return g; }});
}
// ---- Four Seasons Hotel Singapore, 190 Orchard Boulevard (sgfourseasons): OSM w42009721 with the podium part w596563273 (5 levels, stone
// #d5ccc4; app 17.1 m) and the tower part w320465892 (20 levels from level 5, #d5ccc4; app 16.5-66.6 m). Window rhythm: estimate.
{
const C0 = pcen(D.fs.B[0].r), [M] = PD('fs', C0), POD = PO(M.p, 'w596563273').r, T = PO(M.p, 'w320465892').r;
K50('sgfourseasons', '四季酒店', 'Four Seasons Hotel Singapore', D.fs.A, C0, {r:rOf([M.r]) + 1, h:69, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const ST = STs('#d5ccc4', 0.5), ST2 = STs('#b3a89d', 0.4), GL = GLs('#3e4a52', 3.0, 1.7), RF = '#8f8a83';
  mall50(B, POD, 0, 17.1, {wall:ST, wall2:ST2, gl:GL, fh:3.4, gk:0.4, par:1.0});
  capDn(B.p(ST), T, 17.1); wallP(B.p(ST), T, 17.1, 66.6); capP(B.p(RF), T, 66.6); winP(B, T, 17.6, 66.2, 3.0, 2.3, 1.6, 1.8, GL, {minL:3});
  for (let y = 20.1; y < 66.6; y += 3.0) bandAtP(B.p(ST2), T, y - 0.12, 0.24, 0.06); wallP(B.p(ST2), offP(T, -0.1), 66.6, 68.2); plantP(B, T, 66.6, 0.3, 2.6);
  B.flush(g); return g; }});
}
// ---- Scotts Square, 6-8 Scotts Road (sgscottssquare): Wharf Estates: two residential towers of 35 and 43 storeys over a retail podium;
// Wikipedia list: "Scotts Square Scotts Wing" 159 m, 42 floors (2015); OSM w1548787688 (43 levels, height 159.4): the Scotts Wing is OSM part
// w172518506 (named; its OSM height 69 is wrong, and the app data lacks it), the 35-storey tower is OSM part w430678408 (app 116.1 m),
// the podium OSM part w46515800 (3 levels). Estimates: the 35-storey tower's height (35/43 of 159 m = 129 m), podium 16 m, facades.
{
const C0 = pcen(D.ssq.B[0].r), [M, SW, POD] = PD('ssq', C0), T2 = PO(M.p, 'w430678408').r;
K50('sgscottssquare', '史各士广场', 'Scotts Square', D.ssq.A, C0, {r:rOf([M.r]) + 1, h:160, lt:{m:1, c:'#f2f6ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#33434d', 3.6, 1.6), GLP = GLs('#5d6f78', 4.4, 2.6), FR = STs('#e6e7e3', 0.55), FR2 = STs('#a9adad', 0.4), DK = STs('#2a3238', 0.3);
  mall50(B, POD.r, 0, 16.0, {wall:FR, wall2:FR2, gl:GLP, fh:4.4, gk:0.5, par:1.0});
  for (const [P, t] of [[SW.r, 159], [T2, 129]]){ capDn(B.p(FR), P, 16); wallP(B.p(GL), P, 16, t); capP(B.p(ROOF50), P, t);
    facadeP(B, P, 16, t, {mul:FR, band:FR, bay:2.4, fd:0.35, fw:0.08, fh:3.6, bh:0.45}); cornersP(B.p(FR), P, 16, t + 3, 0.7);
    wallP(B.p(FR2), offP(P, -0.15), t, t + 3.0); plantP(B, P, t, 0.35, 3.0); }
  lavP(B.p(LAV50), [SW.r[0], SW.r[2]], 162.2);
  B.flush(g); return g; }});
}
// ---- Sculptura Ardmore, 1 Ardmore Park (sgsculptura): Wikipedia list: 150 m, 35 floors, 2015. OSM w539766023 and its parts (the main
// shaft w539766022, the lower block w539766020 to level 14, the upper overhang w539766016 from level 16, the crown block w539766021,
// thin slabs w539766017 / w539766019 between them) - app heights (to 119.4 m) scaled to 150 m. Facade: estimate.
{
const C0 = pcen(D.sca.B[0].r), [M] = PD('sca', C0), K = 150/119.4;
K50('sgsculptura', 'Sculptura Ardmore', 'Sculptura Ardmore', D.sca.A, C0, {r:rOf([M.r]) + 2, h:151, lt:{m:1, c:'#f2f6ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#3a4c58', 4.2, 1.6), WH = STs('#eeeeea', 0.6), WH2 = STs('#c9cbc7', 0.45);
  for (const q of M.p){ const y0 = Math.max(0.3, q.b*K), y1 = q.t*K, thin = q.t - q.b < 5;
    if (q.b < 0.6){ foundP(B.p(FOUND50), q.r); lobby50(B, q.r, 0.3, 6, 0.8); capDn(B.p(WH), q.r, 6); }
    else capDn(B.p(WH), q.r, y0);
    if (thin){ wallP(B.p(WH), q.r, y0, y1); capP(B.p(GRN50), q.r, y1); continue; }
    const a = q.b < 0.6 ? 6 : y0; wallP(B.p(GL), q.r, a, y1); capP(B.p(ROOF50), q.r, y1);
    facadeP(B, q.r, a, y1, {mul:WH2, band:WH, bay:2.2, fd:0.3, fw:0.07, fh:4.24, bh:0.5}); wallP(B.p(WH), offP(q.r, -0.1), y1, y1 + 1.2); }
  B.flush(g); return g; }});
}
// ---- Royal Plaza on Scotts, 25 Scotts Road (sgplazaparkroyal): Wikipedia: opened 1974 (as the Holiday Inn), 15 floors, facade upgraded
// 2014. OSM w111498046 (13 levels; app 44.1 m). Height 51 m (15 floors x 3.4 m): estimate; facade rhythm: estimate.
{
const C0 = pcen(D.rp.B[0].r), [M] = PD('rp', C0);
K50('sgplazaparkroyal', '皇家广场酒店', 'Royal Plaza on Scotts', D.rp.A, C0, {r:rOf([M.r]) + 1, h:53, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e2d6', 0.5), W2 = STs('#b0a593', 0.4), GL = GLs('#3b4852', 3.4, 1.8);
  foundP(B.p(FOUND50), M.r); shopP(B, M.r, 5.0, 0.8, 5.0, 2.0); wallP(B.p(W), M.r, 5.4, 51.0); capP(B.p(ROOF50), M.r, 51.0);
  winP(B, M.r, 6.0, 50.4, 3.4, 2.2, 1.5, 2.0, GL, {minL:3}); for (let y = 8.8; y < 51; y += 3.4) bandAtP(B.p(W2), M.r, y - 0.12, 0.24, 0.06);
  wallP(B.p(W2), offP(M.r, -0.1), 51.0, 52.4); plantP(B, M.r, 51, 0.3, 2.6);
  B.flush(g); return g; }});
}
// ---- Orchard Rendezvous Hotel (former Orchard Parade Hotel), 1 Tanglin Road (sgorchardparade): OSM w41890245 with the podium part
// w596563279 (app 17.1 m), the wings w596563277 (10 levels from level 5) and w320465941 (16 levels from level 5), both stone #cbb3a7 with
// mansard roofs of roof tiles #c08a64, and w320465956 (to 20.4 m). Window rhythm, mansard pitch: estimates.
{
const C0 = pcen(D.orp.B[0].r), [M] = PD('orp', C0);
K50('sgorchardparade', '乌节阅兵酒店', 'Orchard Rendezvous Hotel (former Orchard Parade Hotel)', D.orp.A, C0, {r:rOf([M.r]) + 1, h:57, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const ST = STs('#cbb3a7', 0.5), ST2 = STs('#a88f83', 0.4), TIL = {c:'#c08a64', m:0, lk:0.4}, GL = GLs('#3e4a52', 3.3, 1.8);
  for (const q of M.p){
    if (q.b < 0.6){ mall50(B, q.r, 0, q.t, {wall:ST, wall2:ST2, gl:GL, fh:3.4, gk:0.4, par:0.9}); continue; }
    capDn(B.p(ST), q.r, q.t > 21 ? 17.1 : q.b); const y0 = 17.1;
    wallP(B.p(ST), q.r, y0, q.t); winP(B, q.r, y0 + 0.4, q.t - 0.4, 3.3, 2.4, 1.4, 1.9, GL, {minL:3});
    if (q.t > 21){ // mansard: steep tiled slopes on every edge, flat top
      const top = offP(q.r, 2.4); loftP(B.p(TIL), [q.r.map(p => [p[0], q.t, p[1]]), offP(q.r, 0.25).map(p => [p[0], q.t + 0.4, p[1]]), top.map(p => [p[0], q.t + 3.6, p[1]])]); capP(B.p(ROOF50), top, q.t + 3.6);
      for (const e of edgesF(offP(q.r, 1.1))){ const n = Math.floor(e.L/3.2); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; slabP(B.p(ST), rectO(u - 0.7, u + 0.7, q.t + 0.9, q.t + 2.6), e.F, 0, 0.9); shapeP(B.p(GL), rectO(u - 0.45, u + 0.45, q.t + 1.1, q.t + 2.3), e.F, 0.95); } } }
    else capP(B.p(ROOF50), q.r, q.t); }
  B.flush(g); return g; }});
}
// ---- Shangri-La Singapore, 22 Orange Grove Road (sgshangrila): OSM w41890532 (building=hotel, no name; anchor confirmed: its parts are the
// named Tower Wing w320477126, 20 levels from level 1, app to 66.6 m, and Valley Wing w320477519, 14 levels, app to 46.8 m). The Garden
// Wing (OSM w1177637813, ~115 m south-west) is a separate building and is not part of this key. The satellite view shows green tiled roofs
// on the low lobby blocks and green tiled balcony eaves stepping along both wings. Estimates: the lobby blocks' height (8 m) and roof
// pitch, eave rhythm, colours.
{
const C0 = pcen(D.shg.B[0].r), [M] = PD('shg', C0), TW = M.p.find(q => q.o === 'w320477126' && q.b > 1).r, VW = M.p.find(q => q.o === 'w320477519' && q.b > 1).r;
K50('sgshangrila', '香格里拉大酒店', 'Shangri-La Singapore', D.shg.A, C0, {r:rOf([M.r]) + 4, h:70, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ece6da', 0.5), W2 = STs('#c3b9a8', 0.4), TIL = {c:'#5f8a6a', m:0, lk:0.35}, GL = GLs('#3b4650', 3.15, 1.8);
  // lobby / function blocks on the rest of the plan: walls, a green tiled hip roof over the whole
  foundP(B.p(FOUND50), M.r); shopP(B, M.r, 4.6, 1.2, 4.6, 2.4); wallP(B.p(W), M.r, 5.0, 8.0); capP(B.p(ROOF50), M.r, 8.0);
  capP(B.p(TIL), M.r, 8.05); bandAtP(B.p(TIL), M.r, 7.2, 0.9, 0.6);
  // the two wings: cream walls, balconies under green tiled eaves on every storey
  for (const [P, t] of [[TW, 66.6], [VW, 46.8]]){ wallP(B.p(W), P, 8.0, t); capP(B.p(ROOF50), P, t); winP(B, P, 8.4, t - 0.4, 3.15, 2.6, 1.8, 2.0, GL, {minL:3});
    for (let y = 8.0 + 3.15; y < t - 0.3; y += 3.15){ const a = offP(P, -0.1), b = offP(P, -1.3); loftP(B.p(TIL), [b.map(p => [p[0], y - 0.15, p[1]]), a.map(p => [p[0], y + 0.45, p[1]])]); }
    if (P.length === 4){ const top = offP(P, 3.0); loftP(B.p(TIL), [offP(P, -0.8).map(p => [p[0], t - 0.3, p[1]]), top.map(p => [p[0], t + 2.6, p[1]])]); capP(B.p(TIL), top, t + 2.6); }
    else { wallP(B.p(W2), offP(P, -0.1), t, t + 1.2); capP(B.p(TIL), P, t + 0.05); plantP(B, P, t, 0.3, 2.4); } }
  plainX(B, 'shg', C0); B.flush(g); return g; }});
}
// ================= Newton, Mount Elizabeth, Napier Road, Tank Road, River Valley and inner Bukit Timah (medium detail) =================

// ---- Newton Suites, 18 Newton Road (sgnewtonsuites): OSM w453498468 (36 levels, height 120, 118 flats, start_date 2007; WOHA). Height from
// OSM only (not verified). Estimates: the expanded-metal sun screens, the projecting planted sky terraces every fourth storey and their
// sides, crown. Night: lit windows.
{
const C0 = pcen(D.ns.B[0].r), [M] = PD('ns', C0);
K50('sgnewtonsuites', 'Newton Suites', 'Newton Suites', D.ns.A, C0, {r:rOf([M.r]) + 5, h:122, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r, YT = 120, FH = YT/36.5;
  const GL = GLs('#3d4c55', FH, 1.6), MESH = {c:'#b8bcbc', m:0, lk:0.5, op:0.85}, CON = STs('#d8d4cb', 0.5), GRN = GRN50;
  baseP(B, P, 6); wallP(B.p(GL), P, 6, YT); capP(B.p(ROOF50), P, YT); wallP(B.p(CON), offP(P, -0.1), YT, YT + 2.4); capP(B.p(GRN), scP(P, 0.7), YT + 0.2);
  ledgeP(B.p(CON), P, 6 + FH, YT, FH, 0.6, 0.25);
  const E = edgesF(P);
  E.forEach((e, i) => {
    // metal sun screens: panels over half of each face, alternating side per storey band
    for (let fl = 2; fl < 36; fl += 1){ const y = fl*FH; const side = (Math.floor(fl/4) + i) % 2; const u0 = side ? e.L*0.08 : e.L*0.52, u1 = side ? e.L*0.48 : e.L*0.92;
      shapeP(B.p(MESH), rectO(u0, u1, y + 0.3, y + FH - 0.2), e.F, 0.75); }
    // sky terraces: a planted box cantilevered from the face every fourth storey, on alternating halves
    for (let fl = 4; fl < 35; fl += 4){ const y = fl*FH, side = (fl/4 + i) % 2, u0 = side ? e.L*0.55 : e.L*0.1, u1 = side ? e.L*0.9 : e.L*0.45;
      slabP(B.p(CON), rectO(u0, u1, y - 0.6, y + 0.2), e.F, 0, 2.6); slabP(B.p(GRN), rectO(u0 + 0.2, u1 - 0.2, y + 0.2, y + 1.3), e.F, 0.3, 2.4); }
  });
  B.flush(g); return g; }});
}
// ---- Mount Elizabeth Hospital, 3 Mount Elizabeth (sgmtelizabeth): OSM w172520759 (healthcare=hospital, 5 levels, no name; inside the OSM
// hospital area w751064398 "Mount Elizabeth Hospital" - anchor confirmed) with the ward block part w319962500 "Elizabeth Hospital Wards"
// (10 levels from level 5; app 33.6 m) and an unnamed raised part (app 4.2-33.6 m). Split at the link corridor into two keys (the
// southern block is the unlabelled sgmtelizabeth_b) so that no hull covers the houses west of the hospital. Podium 17 m (5 levels),
// window rhythm: estimates.
{
const ZC = 37, A0 = D.me.B[0];
for (const [key, keep, def] of [['sgmtelizabeth', -1, {}], ['sgmtelizabeth_b', 1, {label:false}]]){
  const P0 = clipZ(A0.r, ZC, keep), C0 = pcen(P0), P = shP(P0, C0[0], C0[1]);
  const UP = A0.p.map(q => clipZ(q.r, ZC, keep)).filter(Q => Q.length > 2 && Math.abs(sArea(Q)) > 20).map(Q => shP(Q, C0[0], C0[1]));
  K50(key, '伊丽莎白医院', 'Mount Elizabeth Hospital', D.me.A, C0, Object.assign({r:rOf([P]) + 1, h:36, lt:{m:1, c:'#fff2dc', k:0.4}, build(){
    const g = new THREE.Group(), B = mkB();
    const W = STs('#ebe5da', 0.5), W2 = STs('#b8ad9c', 0.4), GL = GLs('#3e4b54', 3.4, 2.0);
    mall50(B, P, 0, 17.0, {wall:W, wall2:W2, gl:GL, fh:3.4, gk:0.45, par:1.0, fin:false});
    for (const Q of UP){ wallP(B.p(W), Q, 17.0, 33.6); capP(B.p(ROOF50), Q, 33.6); winP(B, Q, 17.4, 33.2, 3.3, 2.4, 1.5, 1.8, GL, {minL:3});
      for (let y = 20.3; y < 33.6; y += 3.3) bandAtP(B.p(W2), Q, y - 0.12, 0.24, 0.06); wallP(B.p(W2), offP(Q, -0.1), 33.6, 34.8); plantP(B, Q, 33.6, 0.25, 2.4); }
    B.flush(g); return g; }}, def));
}
}
// ---- Gleneagles Hospital, 6A Napier Road (sggleneagles): OSM w320466670 "Gleneagles Hospital Building" (7 levels, roof #9b9877; app
// 24.3 m). Window rhythm: estimate.
{
const C0 = pcen(D.gle.B[0].r), [M] = PD('gle', C0);
K50('sggleneagles', '鹰阁医院', 'Gleneagles Hospital', D.gle.A, C0, {r:rOf([M.r]) + 1, h:26, lt:{m:1, c:'#fff2dc', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ece7dc', 0.5), W2 = STs('#b9b09f', 0.4), GL = GLs('#3e4b54', 3.4, 2.0);
  mall50(B, M.r, 0, 24.3, {wall:W, wall2:W2, gl:GL, fh:3.4, gk:0.45, par:1.0, roof:'#9b9877', fin:false});
  B.flush(g); return g; }});
}
// ---- Church of the Sacred Heart, 111 Tank Road (sgsacredheart): completed and blessed 11 Sept 1910, French Baroque, designed by Fr Louis
// Lambert; damaged by shellfire 1942, renovated 1969-2007 (parish website; OSM start_date 1910, height 25). Plan: OSM w172748913 (47 x 15.5
// m). The satellite view shows a red-tiled gable roof along the long axis, a rounded west end and the front at the Tank Road (east) end.
// Estimates: wall / ridge heights, the curved front gable, pilasters, the bell cupola on the front, window rhythm. Night: warm floodlight.
{
const C0 = pcen(D.sh.B[0].r), [M] = PD('sh', C0);
K50('sgsacredheart', '圣心堂', 'Church of the Sacred Heart', D.sh.A, C0, {r:rOf([M.r]) + 1, h:25, lt:{m:0, c:'#fff0d8', k:0.7, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const ST = STs('#f1ead8', 0.65), ST2 = STs('#d9cdb2', 0.55), TIL = {c:'#b0573a', m:0, lk:0.4}, WIN = {c:'#4a4458', m:0, glow:'#ffd9a0', gk:0.7}, DOOR = '#5a3e2a';
  const E = edgesF(M.r).sort((a, b) => b.L - a.L), ang = E[0].ang, X = uvBox([M.r], 0, 0, ang), f = X.f, front = f.L(20, 0)[0] > 0 ? 1 : -1;
  // the front is the end towards Tank Road (east): uf; the rounded apse closes the other end
  const ua = front > 0 ? X.u0 : X.u1, uf = front > 0 ? X.u1 : X.u0, va = X.v0, vb = X.v1, w = vb - va, vm = (va + vb)/2, YW = 11, YR = 16.5;
  const ucA = ua + front*w/2, NAVE = rectF(f, Math.min(ucA, uf), Math.max(ucA, uf), va, vb);
  foundP(B.p(FOUND50), NAVE, 0.3); wallP(B.p(ST2), NAVE, 0.3, 1.2); wallP(B.p(ST), NAVE, 1.2, YW); bandAtP(B.p(ST2), NAVE, YW - 0.7, 0.7, 0.2);
  // apse: the rounded end under a half-cone roof
  { const ac = f.P(ucA, vm), apse = []; for (let i = 0; i <= 10; i++){ const t = i/10*PI; apse.push(f.P(ucA - front*Math.sin(t)*w/2, vm - Math.cos(t)*w/2)); }
    foundP(B.p(FOUND50), apse.concat([ac]), 0.3); wallP(B.p(ST), apse, 0.3, YW, true); for (let i = 0; i < 10; i++){ const p = apse[i], q = apse[i + 1]; triP(B.p(TIL), [p[0], YW, p[1]], [q[0], YW, q[1]], [ac[0], YR, ac[1]]); } }
  // gable roof along the nave
  { const u0 = Math.min(ucA, uf), u1 = Math.max(ucA, uf);
    quadP(B.p(TIL), f(u0, YW, va - 0.5), f(u1, YW, va - 0.5), f(u1, YR, vm), f(u0, YR, vm)); quadP(B.p(TIL), f(u1, YW, vb + 0.5), f(u0, YW, vb + 0.5), f(u0, YR, vm), f(u1, YR, vm)); }
  // side windows: round-arched, pilasters between
  for (const e of edgesF(NAVE)) if (e.L > 20){ const n = Math.round(e.L/4.2); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n;
    shapeP(B.p(WIN), mv(rArchO(0.8, 4.2, 8), u, 4.6), e.F, 0.05); slabP(B.p(ST2), rectO(k*e.L/n - 0.35, k*e.L/n + 0.35, 1.2, YW - 0.7), e.F, 0, 0.25); } }
  // Baroque front: raised facade with a curved (scrolled) gable, pilasters, round-arched door and window, a bell cupola on top
  { const F = (t, y, ww) => f(uf + front*(ww || 0), y, vm - front*t), hw = w/2 + 0.6;
    const G = [[-hw, 0.3], [hw, 0.3], [hw, YW + 1.2]]; for (let i = 0; i <= 12; i++){ const t = i/12, x = hw*(1 - t)*0.85 + 0.15*hw*(1 - t), y = YW + 1.2 + (YR + 2.5 - YW - 1.2)*Math.sin(t*HP)*(1 - 0.12*Math.sin(t*PI*2)); G.push([Math.max(1.6, x), y]); }
    G.push([1.6, YR + 2.6]); G.push([-1.6, YR + 2.6]); for (let i = 12; i >= 0; i--){ const t = i/12, x = hw*(1 - t)*0.85 + 0.15*hw*(1 - t), y = YW + 1.2 + (YR + 2.5 - YW - 1.2)*Math.sin(t*HP)*(1 - 0.12*Math.sin(t*PI*2)); G.push([-Math.max(1.6, x), y]); }
    G.push([-hw, YW + 1.2]); slabP(B.p(ST), G, F, -0.2, 0.6);
    for (const t of [-hw + 0.5, -2.8, 2.8, hw - 0.5]) slabP(B.p(ST2), rectO(t - 0.4, t + 0.4, 0.3, YW + 1.0), F, 0.6, 0.95);
    slabP(B.p(ST2), rectO(-hw, hw, YW + 0.6, YW + 1.3), F, 0.6, 1.1);
    shapeP(B.p(DOOR), rArchO(1.4, 4.6, 8), F, 0.65); shapeP(B.p(WIN), mv(rArchO(1.0, 3.0, 8), 0, 6.8), F, 0.65); shapeP(B.p(WIN), mv(rArchO(0.7, 1.6, 8), 0, YR - 2.0), F, 0.65);
    const c = f.P(uf - front*1.0, vm); boxP(B.p(ST), 3.0, 2.6, 3.0, c[0], YR + 2.6, c[1], -ang);
    latheP(B.p(TIL), [[1.75, YR + 5.2], [1.6, YR + 6.0], [1.0, YR + 6.9], [0.3, YR + 7.4], [0.05, YR + 7.6]], c[0], c[1], 8, PI/8);
    segP(B.p(ST2), [c[0], YR + 7.5, c[1]], [c[0], 25.0, c[1]], 0.08, 4); boxP(B.p(ST2), 0.9, 0.1, 0.1, c[0], 24.2, c[1], -ang); }
  B.flush(g); return g; }});
}
// ---- Kim Seng Bridge (sgkimsengbr): Wikipedia: the current bridge was built in 1951 by Ewart and Company on the site of the 1862 / 1890
// bridges, prestressed concrete and steel, 26 m long and 20 m wide. Line anchor confirmed: OSM man_made=bridge w1157216274 "Kim Seng Bridge"
// where Kim Seng Road crosses the head of the Singapore River (the app draws the road deck). Estimates: parapet and lamp design, fascia
// depth, abutments; no piers modelled (span arrangement not verified).
{
const C0 = [0, 0], L = D.ksb.L.find(l => l[1] === 'Kim Seng Road')[2];
K50('sgkimsengbr', '金生桥', 'Kim Seng Bridge', D.ksb.A, C0, {r:30, h:3, lt:{m:0, c:'#fff0d0', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB();
  const CON = STs('#cfcac0', 0.5), CON2 = STs('#a9a49a', 0.4), RAIL = STs('#5f6b70', 0.4), LAMP = {c:'#fff3cf', m:0, glow:'#fff0c0', gk:1.4};
  const a = L[0], b = L[1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), m = [(a[0] + b[0])/2, (a[1] + b[1])/2], f = frame(m[0], m[1], ang);
  const HL = 13, HW = 10;
  // deck edge beams (fascia) and soffit under the app's road deck
  for (const s of [-1, 1]){ bxF(B.p(CON2), f, -HL, HL, -1.6, 0.0, s*HW - 0.4, s*HW + 0.4); }
  bxF(B.p(CON2), f, -HL, HL, -1.7, -1.5, -HW, HW);
  // abutments at both ends, down to the river bed
  for (const s of [-1, 1]) bxF(B.p(CON), f, s*HL - (s > 0 ? 0 : 2.2), s*HL + (s > 0 ? 2.2 : 0), -5, 0.0, -HW - 0.6, HW + 0.6);
  // parapets: concrete kerb, steel railing with posts, end piers with lamps
  for (const s of [-1, 1]){ bxF(B.p(CON), f, -HL - 2, HL + 2, 0.0, 0.45, s*HW - 0.35, s*HW + 0.35);
    bxF(B.p(RAIL), f, -HL, HL, 1.05, 1.15, s*HW - 0.08, s*HW + 0.08);
    for (let u = -HL; u <= HL + 0.01; u += 1.3){ const p = f(u, 0, s*HW); segP(B.p(RAIL), [p[0], 0.45, p[2]], [p[0], 1.1, p[2]], 0.04, 4); }
    for (const u of [-HL - 1.2, HL + 1.2]){ bxF(B.p(CON), f, u - 0.5, u + 0.5, 0, 1.4, s*HW - 0.5, s*HW + 0.5); const p = f(u, 0, s*HW); lampP(B.p(RAIL), B.p(LAMP), p[0], 1.4, p[2], 4.2, 0.08); } }
  B.flush(g); return g; }});
}
// ---- Hong San See, 31 Mohamed Sultan Road (sghongsansee): Wikipedia: built 1908-13, renovated 1934, 1962 and 2006-10; on a small hill,
// the entrance facing south; the main hall raised on a podium opens onto an internal open-air courtyard, flanked by covered corridors to
// the side halls; a two-tiered xie shan roof with swallow-tail ridge ends, dragons and a pearl on the ridge (rendered as a plain ridge
// ornament), chien nien mosaic on ridges; granite and timber columns; built without nails. Plan: OSM w172748988 (building=temple,
// start_date 1913). Roofs red-orange in the satellite view. Estimates: hall sizes and heights, courtyard size, roof pitches.
{
const C0 = pcen(D.hss.B[0].r), [M] = PD('hss', C0);
K50('sghongsansee', '凤山寺', 'Hong San See Temple', D.hss.A, C0, {r:rOf([M.r]) + 2, h:14, lt:{m:0, c:'#ffe7c4', k:0.7, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const GRA = STs('#c9c2b6', 0.5), WAL = STs('#e8dcc6', 0.55), RED = {c:'#a5392a', m:0, lk:0.4}, TIL = {c:'#c4643a', m:0, lk:0.4}, RIDGE = {c:'#d9b25a', m:0, lk:0.5}, DOOR = '#3d2a20';
  // frame: u along the south (front) edge, v from the front inwards
  const P = M.r, fr = [P[5], P[4]], ang = Math.atan2(fr[1][1] - fr[0][1], fr[1][0] - fr[0][0]), X = uvBox([P], 0, 0, ang), f = X.f;
  const vF = X.v1, vB = X.v0, u0 = X.u0 + 1, u1 = X.u1 - 1, um = (X.u0 + X.u1)/2, dir = -1; // v decreases from the front (v1) to the back (v0)
  foundP(B.p(FOUND50), P, 0.3); capP(B.p(GRA), P, 0.6);
  const hall = (va, vb, ua, ub, yw, rh, sag, two) => { const R = rectF(f, ua, ub, Math.min(va, vb), Math.max(va, vb)), c = pcen(R), a = (ub - ua)/2, b = Math.abs(vb - va)/2;
    wallP(B.p(WAL), R, 0.6, yw); wallP(B.p(RED), offP(R, -0.05), 0.6, 1.4);
    for (const [x, z] of alongP(offP(R, -0.5), 3.0)) segP(B.p(RED), [x, 0.6, z], [x, yw, z], 0.22, 6);
    const yt = roofP(B.p(TIL), c[0], c[1], a + 1.0, b + 1.0, a*0.75, 0, yw, rh, {ry:-ang, lift:0.6, sag, n:5, nt:4, ridge:B.p(RIDGE), rr:0.3});
    if (two) roofP(B.p(TIL), c[0], c[1], a + 1.8, b + 1.8, a + 0.6, b + 0.6, yw - 1.4, 0.6, {ry:-ang, lift:0.4, n:4, nt:2});
    return yt; };
  // entrance hall at the front, the raised main hall at the back, corridors either side of the courtyard
  const d = vF - vB;
  hall(vF, vF - d*0.24, u0 + 3, u1 - 3, 5.2, 2.6, 0.5, false);
  hall(vB + d*0.36, vB + 0.5, u0 + 2, u1 - 2, 6.8, 3.6, 0.7, true);
  for (const s of [0, 1]){ const ua = s ? u1 - 4.5 : u0, ub = s ? u1 : u0 + 4.5; hall(vF - d*0.24, vB + d*0.36, ua, ub, 4.0, 1.6, 0.2, false); }
  capP(B.p(GRA), rectF(f, u0 + 4.5, u1 - 4.5, vB + d*0.36, vF - d*0.24), 0.62);
  { const F = (t, y, w) => f(um + t, y, vF + (w || 0)); shapeP(B.p(DOOR), rectO(-1.4, 1.4, 0.6, 3.8), F, 0.08); }
  B.flush(g); return g; }});
}
// ---- Great World (Great World City), 1 Kim Seng Promenade (sggreatworld): the mall OSM w161136289 "Great World City" (4 levels, stone
// #6d6763) with the office / residential tower parts (concrete #c4ada4: w539770397 / w539770401 18 levels from level 4, tops to 24 levels,
// w539770393 9 levels) and Great World Serviced Apartments OSM w172024057 (inside the mall's OSM outline; its parts w539770404-408, the
// tower to app 116.1 m). App heights; facade rhythm: estimates.
{
const C0 = pcen(D.gw.B[0].r), [M, SA] = PD('gw', C0);
K50('sggreatworld', '世界城', 'Great World', D.gw.A, C0, {r:rOf([M.r, SA.r]) + 1, h:119, lt:{m:1, c:'#fff2dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const MALL = STs('#8a837d', 0.4), MALL2 = STs('#5f5953', 0.3), CON = STs('#c4ada4', 0.5), CON2 = STs('#9e8a82', 0.4), GL = GLs('#3d4a52', 3.3, 1.8), GLP = GLs('#4a5a64', 4.4, 2.6);
  mall50(B, M.r, 0, 16.0, {wall:MALL, wall2:MALL2, gl:GLP, fh:4.4, gk:0.45, par:1.0}); capP(B.p(GRN50), scP(M.r, 0.5), 16.1);
  for (const q of M.p.concat(SA.p)){ if (q.t < 17) continue; const y0 = Math.max(16.0, q.b);
    if (q.b > 17) capDn(B.p(CON), q.r, q.b);
    wallP(B.p(CON), q.r, y0, q.t); capP(B.p(ROOF50), q.r, q.t);
    if (q.t - y0 > 6){ winP(B, q.r, y0 + 0.4, q.t - 0.4, 3.3, 2.6, 1.7, 2.0, GL, {minL:3}); for (let y = y0 + 3.3; y < q.t - 0.5; y += 3.3) bandAtP(B.p(CON2), q.r, y - 0.12, 0.24, 0.07); } }
  B.flush(g); return g; }});
}
// ---- Command House (former Flagstaff House), 15 Kheam Hock Road (sgcommandhouse): Wikipedia: a two-storey colonial residence in the Arts
// and Crafts style, built c. 1937-38 (probably designed by Frank Brewer), on about 11.5 acres. Plan: OSM w452283720. The satellite view
// shows red-tiled hipped roofs over the wings and a semicircular drive on the south. Estimates: storey heights, roof pitch, wall colour
// (white), window rhythm. Night: warm floodlight.
{
const C0 = pcen(D.cmd.B[0].r), [M] = PD('cmd', C0);
K50('sgcommandhouse', '康曼楼', 'Command House', D.cmd.A, C0, {r:rOf([M.r]) + 1, h:15, lt:{m:0, c:'#fff0d8', k:0.6, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f2eee4', 0.65), W2 = STs('#cfc6b2', 0.5), TIL = {c:'#b4553a', m:0, lk:0.4}, WIN = {c:'#3b3a38', m:0, glow:'#ffdca6', gk:0.6};
  const P = M.r, YW = 8.6;
  foundP(B.p(FOUND50), P, 0.3); wallP(B.p(W2), P, 0.3, 1.0); wallP(B.p(W), P, 1.0, YW); bandAtP(B.p(W2), P, 4.4, 0.3, 0.12);
  winP(B, P, 1.4, YW - 0.4, 3.9, 2.8, 1.3, 2.2, WIN, {minL:3});
  // hipped roof: eaves overhang, sloping to an inset ridge platform (insets of the plan: offP with d > 0)
  const E0 = offP(P, -0.9), E1 = offP(P, 2.6); loftP(B.p(TIL), [E0.map(p => [p[0], YW - 0.2, p[1]]), E1.map(p => [p[0], YW + 3.6, p[1]])]); capP(B.p(TIL), E1, YW + 3.6);
  capDn(B.p(W2), E0, YW - 0.2);
  for (const p of [P[3], P[9], P[14]]) boxP(B.p(W2), 1.2, 3.0, 1.2, p[0]*0.85, YW + 2.0, p[1]*0.85);
  B.flush(g); return g; }});
}
// ---- Masjid Ba'alwie, 2 Lewis Road (sgbaalwie): a one-storey mosque built in 1952, for up to 400 worshippers (learnislam.sg / MUIS).
// Plan: OSM w372072200 (app 15.5 m). The satellite view shows a square central hall under a pyramidal grey-green roof inside a lower
// surrounding roof. Estimates: heights, the two-tier roof, the finial, colours. Night: warm floodlight.
{
const C0 = pcen(D.baw.B[0].r), [M] = PD('baw', C0);
K50('sgbaalwie', '巴阿尔维回教堂', "Masjid Ba'alwie", D.baw.A, C0, {r:rOf([M.r]) + 1, h:15, lt:{m:0, c:'#f4fff0', k:0.6, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f1efe8', 0.65), W2 = STs('#c9c8bd', 0.5), RF = {c:'#7f8e86', m:0, lk:0.4}, RF2 = {c:'#6c7d74', m:0, lk:0.35}, WIN = {c:'#3c4a44', m:0, glow:'#e6ffd8', gk:0.6}, GOLD = {c:'#d6b04c', m:0, glow:'#ffd27a', gk:0.3};
  const P = M.r; foundP(B.p(FOUND50), P, 0.3); wallP(B.p(W), P, 0.3, 4.6); capP(B.p(RF), P, 4.6); bandAtP(B.p(W2), P, 4.0, 0.6, 0.2);
  winP(B, P, 1.0, 4.0, 3.2, 2.6, 1.2, 2.0, WIN, {minL:3});
  // central prayer hall: a square drum and a two-tier pyramidal roof
  const E = edgesF(P).sort((a, b) => b.L - a.L), ang = E[0].ang, c = pcen(P), H = rectA(c[0], c[1], 9.5, 9.5, ang);
  wallP(B.p(W), H, 4.6, 8.4); winP(B, H, 5.0, 8.2, 3.2, 2.4, 1.0, 2.0, WIN, {minL:3});
  loftP(B.p(RF2), [offP(H, -1.2).map(p => [p[0], 8.2, p[1]]), offP(H, 4.2).map(p => [p[0], 10.6, p[1]])]); const H2 = offP(H, 4.2);
  wallP(B.p(W2), H2, 10.6, 11.6); loftP(B.p(RF2), [offP(H2, -0.6).map(p => [p[0], 11.5, p[1]]), H2.map(p => [c[0] + (p[0] - c[0])*0.05, 14.6, c[1] + (p[1] - c[1])*0.05])]);
  latheP(B.p(GOLD), [[0.25, 14.5], [0.35, 14.9], [0.15, 15.2], [0.02, 15.6]], c[0], c[1], 8);
  B.flush(g); return g; }});
}
}
