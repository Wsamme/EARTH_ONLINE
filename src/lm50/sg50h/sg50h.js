// ===== lm50/sg50h: Singapore - Paya Lebar, Geylang Serai, Katong / Joo Chiat, Marine Parade, Bedok, Tampines, Simei, Changi, Loyang, Punggol, Sengkang, Hougang and Serangoon (City Brush lm50, real Singapore 1:1)
// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50h.json (+ corrected refs and cached OSM ways, see 05_data.js).
// Only LANDMARKS and SG_PLACES are touched; helpers live inside this block (shared kit copied from lm50/sg50g / sg50f).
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
// ---- footprints from R/lm50/ref_sg50h.json + SC/lm50/sg50h/ref_sg50h_1..2.json (corrected anchors: Changi Prison gate, SIT Punggol W3 / W5)
// + cached OSM ways (local m round the ref anchor A, +x east, +z south; entries with h 0 are OSM outlines)
// B[i] = {o: OSM id, h: app top, b: app base, r: ring, p: parts [{r, b, t, o}]}; X = app buildings under the key's hull, rebuilt plainly
const D = {};
D.sp = {"A":[1.318982,103.894812],"B":[{"o":"-","h":46.8,"b":0.0,"r":[[-108.4,8.8],[-103.6,-1.9],[-86.4,-21.9],[-20.1,-35.2],[13.4,-41.7],[89.1,-55.9],[104.1,18.8],[83.6,23.1],[72.9,25.3],[-6.4,40.3],[-72.1,52.6],[-95.9,39.1],[-103.6,31.3],[-108.4,20.1]],"p":[{"r":[[28.1,33.6],[38.9,31.3],[34.9,12.8],[24.6,15.3]],"b":26.4,"t":46.8,"o":"w463063308"},{"r":[[72.9,25.3],[83.6,23.1],[79.6,4.1],[68.9,6.3]],"b":26.4,"t":46.8,"o":"w463063307"},{"r":[[-2.1,26.1],[2.6,20.6],[5.6,14.8],[7.4,7.6],[6.6,1.1],[4.9,-5.4],[0.9,-11.4],[-4.6,-16.2],[-10.6,-19.2],[-17.6,-20.2],[-20.1,-35.2],[-86.4,-21.9],[-84.6,-14.4],[-91.9,-11.9],[-98.4,-7.9],[-103.6,-1.9],[-108.4,8.8],[-108.4,20.1],[-103.6,31.3],[-95.9,39.1],[-88.9,42.6],[-81.6,43.8],[-73.9,43.8],[-72.1,52.6],[-6.4,40.3],[-8.1,29.6]],"b":26.4,"t":46.8,"o":"w231917893"},{"r":[[89.1,-55.9],[-86.4,-21.9],[-84.6,-14.4],[-91.9,-11.9],[-98.4,-7.9],[-103.6,-1.9],[-108.4,8.8],[-108.4,20.1],[-103.6,31.3],[-95.9,39.1],[-88.9,42.6],[-81.6,43.8],[-73.9,43.8],[-72.1,52.6],[104.1,18.8]],"b":0.0,"t":27.0,"o":"w463063306"},{"r":[[12.1,-15.4],[9.6,-7.2],[10.4,1.1],[13.4,9.3],[18.1,16.6],[34.6,12.3],[35.6,13.1],[68.1,6.6],[68.6,5.8],[79.4,3.6],[80.4,4.1],[89.1,2.1],[90.4,-8.9],[88.6,-19.7],[83.1,-29.7],[75.6,-28.2],[74.9,-27.4],[63.6,-24.9],[62.6,-25.7],[30.9,-19.2],[30.1,-18.4],[18.9,-16.2],[17.9,-16.7]],"b":0.0,"t":36.3,"o":"w231917970"},{"r":[[90.4,-8.9],[88.6,-19.7],[83.1,-29.7],[12.1,-15.4],[9.6,-7.2],[10.4,1.1],[13.4,9.3],[18.1,16.6],[89.1,2.3]],"b":36.3,"t":46.8,"o":"w231917970"},{"r":[[25.1,-43.4],[13.4,-41.7],[18.6,-16.7],[30.1,-19.2]],"b":26.4,"t":46.8,"o":"w463063309"},{"r":[[69.4,-52.2],[58.6,-49.9],[63.4,-25.7],[74.9,-27.9]],"b":26.4,"t":46.8,"o":"w463063310"}]},{"o":"w463063306","h":0,"b":0,"r":[[104.3,19.1],[-6.1,40.1],[-72.0,52.6],[-73.7,43.5],[-81.5,43.9],[-89.0,42.3],[-95.9,38.9],[-103.7,31.2],[-108.4,20.0],[-108.3,8.5],[-103.7,-2.1],[-98.5,-7.9],[-92.0,-12.1],[-84.7,-14.5],[-86.1,-22.2],[-20.3,-34.9],[13.3,-41.4],[25.1,-43.7],[58.4,-50.2],[69.6,-52.3],[89.2,-56.1]],"p":[]},{"o":"w231917893","h":0,"b":0,"r":[[-8.1,29.5],[-6.1,40.1],[-72.0,52.6],[-73.7,43.5],[-81.5,43.9],[-89.0,42.3],[-95.9,38.9],[-103.7,31.2],[-108.4,20.0],[-108.3,8.5],[-103.7,-2.1],[-98.5,-7.9],[-92.0,-12.1],[-84.7,-14.5],[-86.1,-22.2],[-20.3,-34.9],[-17.6,-20.3],[-10.7,-19.1],[-4.4,-16.0],[0.9,-11.5],[4.7,-5.7],[6.9,0.9],[7.3,7.8],[5.8,14.6],[2.6,20.7],[-2.1,25.8]],"p":[]},{"o":"w231917970","h":0,"b":0,"r":[[89.4,2.2],[79.6,4.2],[68.8,6.3],[34.8,13.0],[24.4,15.1],[18.3,16.3],[13.1,9.4],[10.2,1.3],[9.8,-7.3],[11.9,-15.6],[18.5,-16.9],[30.3,-19.3],[63.6,-25.9],[74.7,-28.0],[83.0,-29.7],[88.4,-19.9],[90.6,-8.9]],"p":[]},{"o":"w463063307","h":0,"b":0,"r":[[68.8,6.3],[79.6,4.2],[83.6,23.0],[72.8,25.1]],"p":[]},{"o":"w463063308","h":0,"b":0,"r":[[24.4,15.1],[34.8,13.0],[38.8,31.6],[28.4,33.5]],"p":[]},{"o":"w463063309","h":0,"b":0,"r":[[30.3,-19.3],[18.5,-16.9],[13.3,-41.4],[25.1,-43.7]],"p":[]},{"o":"w463063310","h":0,"b":0,"r":[[74.7,-28.0],[63.6,-25.9],[58.4,-50.2],[69.6,-52.3]],"p":[]},{"o":"w529686661","h":19.6,"b":0.0,"r":[[-152.1,-8.2],[-150.4,-0.7],[-141.6,41.8],[-141.9,43.6],[-143.9,45.6],[-142.6,47.3],[-135.9,53.3],[-128.9,57.3],[-120.4,59.8],[-112.1,60.3],[-72.1,52.6],[-73.9,43.8],[-81.6,43.8],[-88.9,42.6],[-95.9,39.1],[-103.6,31.3],[-108.4,20.1],[-108.4,8.8],[-103.6,-1.9],[-98.4,-7.9],[-91.9,-11.9],[-84.6,-14.4],[-86.4,-21.9]],"p":[]}],"X":[{"o":"-","h":19.6,"b":4.2,"r":[[-143.9,45.6],[-141.9,43.6],[-141.6,41.8],[-150.4,-0.7],[-152.1,-8.2],[-157.1,-6.9],[-156.1,-2.2],[-157.4,-1.7],[-156.4,3.3],[-154.9,3.1],[-146.9,41.3]]},{"o":"-","h":19.6,"b":0.0,"r":[[-146.9,41.3],[-154.9,3.1],[-156.4,3.3],[-147.4,40.8]]},{"o":"-","h":19.6,"b":0.0,"r":[[-157.4,-1.7],[-156.1,-2.2],[-157.1,-6.9],[-158.6,-6.7]]}]};
D.pk = {"A":[1.301314,103.905232],"B":[{"o":"w44121572","h":79.8,"b":0.0,"r":[[2.6,-84.3],[3.8,-90.6],[4.0,-91.7],[4.6,-94.7],[-2.5,-96.0],[-3.1,-93.0],[-3.2,-92.6],[-5.5,-96.0],[-4.5,-102.0],[-6.0,-104.1],[-8.1,-104.3],[-9.8,-106.6],[-12.0,-107.2],[-26.5,-97.4],[-27.3,-96.9],[-27.4,-96.8],[-34.2,-92.2],[-37.7,-89.8],[-40.5,-88.0],[-59.6,-75.0],[-62.6,-73.0],[-72.9,-66.0],[-75.7,-64.1],[-98.2,-48.9],[-96.9,-45.4],[-96.7,-44.8],[-97.7,-39.3],[-91.6,-30.5],[-86.6,-23.2],[-77.4,-9.8],[-77.3,-9.7],[-67.2,4.9],[-62.7,11.5],[-61.9,12.7],[-58.1,18.2],[-56.7,20.2],[-51.3,28.0],[-47.8,33.1],[-44.3,38.2],[-43.6,39.3],[-41.7,42.0],[-39.5,45.2],[-38.6,46.3],[-33.1,54.4],[-27.7,62.2],[-24.2,67.6],[-7.1,92.6],[19.9,85.5],[22.9,84.7],[23.1,85.8],[49.3,78.9],[74.3,71.6],[110.0,62.1],[97.3,44.0],[96.4,42.6],[95.1,40.5],[92.8,37.0],[89.1,31.5],[88.1,30.2],[80.7,19.2],[76.1,12.3],[71.8,6.2],[71.0,4.9],[68.5,1.4],[65.9,-2.4],[64.0,-5.2],[62.1,-7.9],[61.1,-9.5],[58.3,-13.4],[56.7,-15.9],[56.1,-16.7],[51.3,-23.8],[50.5,-24.9],[45.7,-25.8],[45.0,-26.0],[43.0,-26.3],[28.8,-46.9],[32.2,-49.2],[30.6,-51.5],[17.5,-70.5],[17.2,-70.9],[14.8,-74.7],[11.1,-72.1]],"p":[{"r":[[99.3,46.7],[98.3,48.2],[98.3,49.2],[98.5,50.2],[99.3,50.9],[100.0,51.4],[101.0,51.4],[102.3,50.9]],"b":4.2,"t":23.7,"o":"-"},{"r":[[95.0,40.2],[93.8,41.9],[93.8,42.9],[94.0,43.9],[94.8,44.7],[95.5,45.2],[96.5,45.2],[98.0,44.7]],"b":4.2,"t":23.7,"o":"-"},{"r":[[102.3,50.9],[101.0,51.4],[100.0,51.4],[99.3,50.9],[98.5,50.2],[98.3,49.2],[98.3,48.2],[99.3,46.7],[98.0,44.7],[96.5,45.2],[95.5,45.2],[94.8,44.7],[94.0,43.9],[93.8,42.9],[93.8,41.9],[95.0,40.2],[50.8,-24.6],[43.0,-26.6],[34.0,-30.1],[-8.5,-36.1],[-13.2,-33.1],[-16.2,-37.8],[-4.2,-101.8],[-6.0,-104.1],[-8.5,-104.1],[-9.5,-106.6],[-12.0,-107.1],[-98.0,-49.1],[-96.7,-44.8],[-98.0,-39.6],[-6.7,92.7],[22.5,84.4],[23.3,85.7],[109.8,61.9]],"b":0.0,"t":23.7,"o":"w561552045"},{"r":[[-12.0,-107.1],[-34.0,-92.3],[-39.5,-66.8],[-24.5,-45.6],[-17.5,-45.6],[-14.5,-47.8],[-4.2,-101.8],[-6.0,-104.1]],"b":23.1,"t":79.8,"o":"w561552049"}]}],"X":[{"o":"w746110658","h":6.4,"b":0.0,"r":[[-31.7,-72.8],[-33.0,-66.3],[-24.0,-65.1],[-22.7,-71.1]]},{"o":"w746110665","h":7.7,"b":0.0,"r":[[-30.5,-81.1],[-31.0,-76.3],[-22.2,-74.6],[-21.0,-79.3]]}]};
D.i12 = {"A":[1.305188,103.905039],"B":[{"o":"w44121574","h":20.4,"b":0.0,"r":[[-54.1,-25.5],[-52.4,-26.5],[-48.3,-28.9],[-24.7,-44.3],[-17.0,-48.9],[-11.7,-51.4],[-4.7,-51.3],[1.1,-47.9],[54.8,22.8],[11.2,50.7],[4.3,55.3],[3.1,56.1]],"p":[{"r":[[-56.8,-27.5],[1.7,56.0],[5.7,53.3],[-52.5,-30.5]],"b":4.2,"t":13.8,"o":"-"},{"r":[[-29.3,-12.7],[-23.3,-4.2],[-24.5,-3.7],[-19.3,3.3],[-7.8,-4.2],[-5.5,-0.7],[-9.5,2.3],[-7.8,5.0],[-16.3,11.0],[3.5,38.3],[38.2,13.5],[28.5,-0.2],[24.5,2.8],[13.0,-12.7],[14.2,-13.2],[-0.0,-33.5]],"b":13.2,"t":20.4,"o":"w561552014"},{"r":[[-52.5,-30.5],[5.7,53.3],[50.0,22.3],[1.2,-48.2],[-4.8,-51.2],[-12.0,-52.5],[-19.3,-50.0],[-43.8,-33.5],[-45.5,-35.7]],"b":0.0,"t":13.8,"o":"w561552015"}]}]};
D.hf = {"A":[1.30668,103.906974],"B":[{"o":"w187944713","h":17.7,"b":0.0,"r":[[-17.1,-22.5],[-4.6,-6.0],[-33.9,15.3],[-24.9,27.8],[6.1,5.3],[19.1,23.0],[32.9,13.0],[-1.1,-33.7]],"p":[]}]};
D.tm = {"A":[1.352508,103.944667],"B":[{"o":"w166194030","h":23.7,"b":0.0,"r":[[-47.3,-25.5],[-49.8,-21.8],[-50.1,-15.9],[-55.7,-16.1],[-55.5,59.4],[-37.0,59.2],[-35.1,58.2],[-33.6,56.1],[-33.8,49.1],[-5.3,49.0],[-4.2,49.0],[-4.2,47.4],[-1.6,47.4],[3.7,46.4],[3.7,44.5],[10.7,43.0],[22.6,37.8],[36.5,30.2],[39.4,28.6],[45.5,25.1],[51.8,20.0],[66.0,6.1],[67.6,1.0],[68.2,-4.0],[67.3,-8.6],[64.1,-14.1],[49.7,-28.9],[35.2,-42.9],[35.3,-54.3],[23.4,-54.5],[11.9,-66.6],[-36.9,-26.4],[-44.5,-26.3]],"p":[{"r":[[-52.0,7.4],[-52.0,50.4],[-11.7,50.4],[-12.5,7.2]],"b":0.0,"t":13.2,"o":"w320763916"},{"r":[[-52.2,50.4],[-11.5,50.4],[-12.2,7.2],[-52.2,7.2]],"b":13.2,"t":23.7,"o":"w320763916"},{"r":[[5.8,-52.1],[7.5,-17.6],[37.5,-18.3],[35.5,-52.6]],"b":13.2,"t":23.7,"o":"w320763917"},{"r":[[5.8,-51.8],[7.8,-17.8],[37.3,-18.3],[35.3,-52.6]],"b":0.0,"t":13.2,"o":"w320763917"}]}]};
D.cs = {"A":[1.352368,103.943807],"B":[{"o":"w166194031","h":17.7,"b":0.0,"r":[[-34.0,-37.3],[-33.5,36.2],[37.0,34.9],[36.5,-37.8],[-8.3,-37.8]],"p":[]}]};
D.t1 = {"A":[1.354208,103.945062],"B":[{"o":"w166194476","h":21.0,"b":0.0,"r":[[-58.5,-28.4],[-28.0,4.9],[-31.0,13.1],[9.5,62.9],[13.0,62.9],[45.3,37.4],[47.8,31.6],[47.3,-7.1],[43.5,-10.6],[18.5,-22.4],[-22.7,-65.1]],"p":[]}]};
D.cgh = {"A":[1.340614,103.949499],"B":[{"o":"w320764872","h":14.4,"b":0.0,"r":[[116.5,35.2],[116.5,26.7],[109.3,17.5],[108.0,-3.3],[93.3,-23.0],[77.5,-24.8],[53.8,-56.3],[44.3,-57.5],[21.5,-84.0],[-12.7,-86.5],[-130.2,16.7],[-86.7,68.0],[-80.5,68.5],[-53.2,44.2],[40.0,50.2],[62.5,76.7],[68.8,77.5]],"p":[]},{"o":"w320764873","h":0,"b":0,"r":[[12.0,-5.4],[23.5,-16.1],[54.6,-13.4],[64.3,-3.9],[62.8,9.4],[28.2,6.1],[20.5,12.2],[19.5,24.4],[25.5,30.9],[62.3,34.0],[60.8,49.7],[52.9,56.2],[20.5,53.9],[9.5,41.4],[-0.8,40.8],[-11.5,50.6],[-47.9,47.8],[-54.0,40.5],[-52.7,23.5],[-15.4,26.5],[-9.6,22.8],[-8.6,10.0],[-14.4,2.9],[-49.8,-0.2],[-49.0,-13.1],[-40.8,-20.8],[-6.0,-17.6],[2.9,-6.2]],"p":[]}]};
D.ltpk = {"A":[1.371183,103.969882],"B":[{"o":"w454001453","h":10.7,"b":0.0,"r":[[-1.7,-13.4],[-3.4,-11.6],[-10.7,-11.6],[-16.7,-5.6],[4.3,15.6],[16.3,4.4]],"p":[]},{"o":"w454001424","h":7.0,"b":0.0,"r":[[-17.7,25.9],[-3.9,12.1],[-17.2,-0.4],[-30.9,13.4]],"p":[]}]};
D.ccp = {"A":[1.33408,103.963043],"B":[{"o":"w830592799","h":20.4,"b":0,"r":[[-139.9,6.9],[-88.4,-63.5],[-78.9,-70.0],[-65.2,-68.0],[-56.1,-64.1],[-40.7,-68.9],[-31.3,-74.4],[-4.6,-57.7],[3.7,-70.7],[140.4,15.0],[108.4,47.8],[90.5,57.3],[82.0,63.6],[77.7,66.8],[51.6,84.6],[48.7,72.5]],"p":[]}],"X":[{"o":"-","h":20.4,"b":4.2,"r":[[83.9,62.0],[74.7,55.3],[76.7,52.0],[78.4,46.8],[78.7,40.8],[76.9,33.5],[73.7,28.8],[72.7,28.0],[67.7,25.0],[66.9,24.8],[65.9,24.8],[55.4,26.5],[48.9,33.5],[48.2,34.8],[44.4,31.8],[43.4,31.3],[42.4,31.3],[41.4,31.5],[40.4,32.3],[39.9,33.3],[39.9,34.3],[40.2,35.3],[40.9,36.3],[55.9,48.5],[79.2,65.8]]},{"o":"-","h":20.4,"b":0.0,"r":[[59.4,44.0],[70.4,52.0],[71.9,50.0],[73.4,45.5],[73.7,41.0],[72.2,36.0],[69.7,32.3],[65.9,30.0],[57.9,31.3],[53.2,36.8],[52.4,38.3]]},{"o":"w397426412","h":20.2,"b":0.0,"r":[[34.2,-48.5],[22.2,-30.7],[53.2,-14.2],[90.2,57.5],[108.2,48.0],[68.2,-26.7]]}]};
D.wwp = {"A":[1.406493,103.90211],"B":[{"o":"w301736937","h":7.0,"b":0.0,"r":[[83.4,-5.5],[90.7,-7.3],[130.7,-79.8],[95.9,-99.3],[71.9,-54.8],[55.4,-39.5],[40.4,-33.0],[24.4,-33.5],[23.2,-40.0],[20.9,-47.8],[15.4,-55.5],[5.9,-60.8],[-6.1,-62.0],[-16.1,-58.5],[-54.6,-95.8],[-62.3,-87.5],[-72.6,-63.0],[-74.8,-50.8],[-103.6,20.5],[-104.6,27.0],[-103.6,34.2],[-98.6,40.7],[20.9,106.5]],"p":[]}],"X":[{"o":"w1164669799","h":4.1,"b":0.0,"r":[[45.9,60.7],[36.9,77.5],[44.2,81.5],[52.9,65.0]]},{"o":"w397734194","h":44.1,"b":6.6,"r":[[-42.3,43.7],[-39.3,39.0],[-41.8,37.0],[-41.3,36.0],[-49.6,30.0],[-50.3,31.0],[-53.8,28.7],[-54.6,30.0],[-56.8,28.7],[-59.8,33.5],[-62.6,31.7],[-59.1,25.7],[-62.1,24.0],[-61.6,23.5],[-62.8,22.2],[-63.3,23.2],[-69.3,19.7],[-73.1,26.5],[-70.8,27.7],[-71.3,28.7],[-73.6,27.5],[-77.8,33.5],[-65.3,40.2],[-65.8,40.7],[-57.3,46.7],[-53.3,39.7],[-51.6,40.7],[-55.8,46.7],[-52.1,49.0],[-52.1,49.7],[-40.8,55.5],[-41.3,56.2],[-38.3,58.0],[-34.1,51.0],[-32.6,51.5],[-36.6,58.5],[-27.6,62.7],[-15.6,70.5],[-12.1,64.0],[-10.3,65.0],[-14.6,71.5],[-11.6,73.5],[-10.8,72.7],[-5.1,76.2],[-5.6,77.0],[-2.6,78.7],[-2.3,78.2],[3.4,82.2],[7.7,75.2],[8.7,76.2],[5.2,82.2],[17.7,88.7],[19.4,90.5],[18.9,91.7],[25.7,94.7],[29.9,88.2],[26.4,85.7],[26.9,84.7],[30.4,87.0],[33.4,81.0],[30.4,79.2],[32.2,76.7],[25.4,74.5],[21.9,80.2],[19.7,79.2],[23.2,73.2],[19.7,71.5],[20.2,70.7],[6.4,63.7],[5.9,64.7],[3.4,63.2],[-0.1,68.5],[-1.1,68.0],[1.7,62.5],[-1.1,60.7],[-0.1,59.5],[-5.3,55.5],[-6.1,56.5],[-13.1,51.2],[-13.8,51.7],[-16.8,50.7],[-20.3,56.5],[-23.3,55.0],[-20.3,49.5],[-23.3,47.7],[-22.8,47.2],[-25.6,44.7],[-25.8,44.2],[-31.1,41.2],[-31.3,41.7],[-34.8,40.0],[-35.3,41.2],[-37.6,39.5],[-41.3,44.7]]},{"o":"w397734195","h":44.1,"b":6.6,"r":[[-58.1,-26.3],[-59.3,-27.5],[-58.6,-29.3],[-63.3,-32.3],[-65.1,-29.3],[-66.3,-29.8],[-68.1,-28.8],[-71.8,-22.8],[-71.1,-22.3],[-72.3,-21.0],[-71.1,-20.3],[-76.6,-11.5],[-71.1,-8.0],[-71.8,-6.8],[-77.1,-9.8],[-87.8,8.0],[-81.8,11.7],[-83.6,14.0],[-89.6,10.5],[-91.3,14.0],[-92.6,12.7],[-98.6,21.7],[-96.8,23.0],[-98.6,26.0],[-92.6,29.5],[-91.3,27.7],[-89.6,28.7],[-92.1,32.5],[-86.6,35.2],[-83.1,30.0],[-86.6,28.2],[-83.1,23.0],[-81.8,24.0],[-72.3,9.2],[-77.1,6.2],[-76.6,4.5],[-71.8,7.5],[-57.3,-15.0],[-62.8,-18.5],[-61.6,-21.0],[-58.6,-19.3],[-59.3,-18.0],[-56.3,-16.3],[-54.3,-19.8],[-53.3,-19.3],[-52.1,-21.0],[-53.3,-22.3],[-51.3,-25.0],[-56.8,-28.8]]},{"o":"w397734193","h":44.1,"b":6.6,"r":[[40.2,41.2],[41.7,39.0],[47.2,42.5],[60.9,18.2],[55.7,15.2],[56.7,13.0],[62.7,16.5],[64.4,13.5],[66.2,13.0],[70.4,6.2],[69.9,5.7],[70.4,4.5],[69.9,4.0],[75.2,-5.0],[69.2,-8.5],[67.4,-5.8],[66.4,-6.3],[67.9,-9.3],[63.2,-11.5],[61.9,-9.8],[60.2,-9.8],[58.2,-6.8],[59.4,-6.0],[58.4,-4.5],[57.7,-5.0],[55.4,-1.5],[54.7,-2.0],[52.9,-0.3],[54.2,1.0],[52.4,4.0],[58.9,6.2],[56.7,10.2],[51.7,7.5],[42.7,23.0],[46.9,25.2],[46.4,27.0],[41.7,24.0],[32.7,39.5],[37.4,42.5],[35.2,46.0],[32.9,44.7],[33.4,43.5],[30.4,41.7],[28.4,45.2],[26.7,44.2],[23.7,49.5],[25.9,50.7],[24.9,51.7],[23.7,51.2],[21.9,54.2],[22.4,55.0],[21.9,56.2],[22.4,56.2],[21.2,58.0],[33.4,65.0],[34.7,62.7],[35.2,63.2],[36.4,62.2],[36.9,62.7],[40.7,56.7],[39.4,56.0],[39.9,55.0],[41.2,55.5],[44.7,49.7],[44.7,47.7],[43.7,47.2],[45.9,44.2]]},{"o":"w397734197","h":44.1,"b":6.6,"r":[[8.4,37.2],[7.2,36.0],[8.4,34.0],[4.9,31.7],[6.4,30.7],[10.7,33.0],[13.7,29.5],[13.2,28.7],[14.4,27.0],[13.2,26.5],[14.4,24.7],[8.2,22.2],[7.7,23.2],[2.9,20.5],[1.7,22.2],[-0.1,21.0],[0.7,19.7],[-4.1,16.5],[-3.6,15.7],[-11.6,10.2],[-12.1,12.0],[-13.3,11.5],[-15.8,15.2],[-13.3,17.0],[-14.6,18.2],[-10.3,20.5],[-11.1,21.7],[-10.3,22.2],[-10.8,22.7],[-14.6,21.0],[-17.6,24.7],[-17.1,24.7],[-18.8,28.2],[-12.6,31.2],[-11.3,30.2],[-7.3,33.0],[-6.1,31.2],[-4.3,32.5],[-5.1,34.2],[-0.3,37.2],[-0.8,37.7],[1.4,39.5],[0.9,40.7],[4.2,42.5]]},{"o":"w397734196","h":44.1,"b":6.6,"r":[[-15.1,8.7],[-21.6,2.2],[-22.8,3.2],[-27.1,-0.8],[-28.1,0.5],[-30.1,-1.5],[-28.1,-2.5],[-32.3,-6.8],[-31.8,-7.3],[-35.3,-12.8],[-36.6,-11.5],[-37.1,-12.0],[-38.8,-10.3],[-39.6,-11.0],[-42.6,-7.3],[-38.8,-3.8],[-39.6,-1.5],[-42.6,-4.3],[-44.3,-2.5],[-45.6,-3.8],[-50.3,1.0],[-47.3,4.0],[-46.1,3.2],[-44.3,5.0],[-43.6,4.5],[-39.6,8.0],[-38.3,7.0],[-36.6,8.7],[-37.8,9.7],[-34.1,13.5],[-34.8,14.5],[-30.6,20.0],[-30.1,18.7],[-28.8,19.2],[-24.6,14.0],[-27.6,11.0],[-25.1,9.7],[-21.6,13.5],[-20.3,12.2],[-18.6,14.0],[-15.6,10.5],[-16.3,9.7]]},{"o":"w397734192","h":44.1,"b":6.6,"r":[[12.9,-25.8],[12.9,-24.5],[11.2,-24.5],[10.7,-20.3],[12.4,-19.8],[12.4,-18.0],[17.2,-17.5],[16.7,-14.5],[10.7,-15.8],[9.4,-9.0],[12.4,-8.5],[12.4,-8.0],[18.9,-6.8],[18.4,-5.0],[23.7,-3.8],[24.4,-5.5],[26.7,-5.0],[26.2,-3.8],[31.4,-2.5],[32.2,-4.3],[37.4,-3.3],[38.2,-3.8],[41.2,-3.3],[41.7,-8.0],[40.4,-8.0],[40.4,-9.8],[35.2,-11.0],[35.7,-14.5],[41.7,-13.3],[42.2,-15.0],[44.7,-15.0],[45.2,-18.5],[44.2,-18.5],[44.2,-20.3],[35.7,-21.5],[35.2,-20.3],[29.7,-21.5],[29.2,-18.0],[26.2,-18.5],[26.7,-21.5],[20.7,-22.8],[21.4,-24.5]]},{"o":"w397734191","h":44.1,"b":6.6,"r":[[72.2,-39.3],[70.4,-36.5],[71.4,-35.8],[70.4,-32.8],[70.9,-32.3],[67.9,-27.5],[70.4,-26.3],[69.2,-24.5],[66.7,-25.8],[64.4,-21.0],[63.2,-21.5],[61.4,-19.3],[60.2,-19.8],[58.9,-16.8],[60.2,-16.3],[60.2,-15.0],[64.4,-12.8],[64.9,-13.8],[66.7,-12.8],[68.4,-16.3],[71.4,-15.0],[68.4,-10.3],[74.4,-7.3],[78.2,-12.8],[76.9,-13.3],[79.2,-18.0],[77.4,-19.3],[78.7,-21.5],[82.9,-19.3],[85.9,-24.0],[85.2,-24.5],[89.4,-32.3],[85.2,-34.5],[84.7,-33.5],[82.9,-34.5],[79.9,-29.8],[77.4,-31.0],[79.9,-35.3],[74.4,-39.3],[73.4,-38.3]]},{"o":"w397734188","h":44.1,"b":6.6,"r":[[-30.6,-56.5],[-31.8,-55.3],[-32.3,-56.5],[-35.3,-53.5],[-33.6,-51.3],[-35.3,-50.0],[-31.8,-46.5],[-33.6,-44.8],[-37.8,-49.5],[-42.6,-44.8],[-40.1,-41.8],[-40.8,-41.3],[-32.3,-33.5],[-30.1,-35.8],[-28.1,-34.0],[-30.1,-32.3],[-26.3,-28.8],[-27.6,-28.0],[-22.8,-23.3],[-22.1,-24.0],[-19.8,-21.5],[-16.8,-25.0],[-18.1,-25.8],[-16.8,-27.0],[-20.3,-31.0],[-17.3,-33.5],[-15.1,-29.3],[-13.3,-31.0],[-10.8,-28.8],[-7.8,-31.8],[-8.6,-32.3],[-7.8,-33.5],[-14.3,-40.0],[-15.6,-38.8],[-19.8,-43.0],[-21.6,-41.3],[-23.3,-42.3],[-21.1,-44.8],[-25.1,-48.8],[-24.1,-50.0]]},{"o":"w397734190","h":44.1,"b":6.6,"r":[[74.4,-43.5],[75.7,-43.0],[75.2,-41.8],[81.7,-39.3],[84.2,-43.0],[86.4,-41.8],[84.2,-37.0],[87.7,-35.3],[88.2,-35.8],[89.9,-34.5],[93.7,-40.0],[92.4,-40.5],[95.4,-45.8],[93.7,-47.0],[94.2,-48.8],[95.9,-47.8],[98.9,-52.5],[100.2,-51.8],[103.7,-57.3],[98.4,-61.3],[95.4,-56.5],[92.9,-57.8],[94.9,-61.3],[92.9,-62.5],[93.7,-63.8],[89.4,-66.0],[88.9,-65.5],[87.2,-66.0],[85.9,-63.8],[87.2,-63.0],[85.2,-60.0],[86.4,-59.5],[83.4,-54.8],[85.9,-53.5],[84.7,-51.8],[82.2,-53.0],[79.9,-48.3],[78.7,-48.8],[77.4,-45.8],[76.4,-46.5]]},{"o":"w397734189","h":44.1,"b":6.6,"r":[[-62.8,-73.3],[-67.1,-68.5],[-62.1,-63.8],[-61.6,-64.3],[-57.3,-60.0],[-56.3,-61.3],[-55.1,-60.0],[-58.6,-56.5],[-54.3,-52.5],[-53.3,-53.5],[-49.1,-49.5],[-47.3,-50.5],[-46.6,-50.0],[-43.1,-53.0],[-46.6,-57.3],[-45.6,-58.3],[-44.8,-57.3],[-43.6,-58.3],[-40.1,-54.3],[-35.3,-59.0],[-37.8,-60.8],[-36.6,-62.0],[-40.8,-66.0],[-41.8,-64.8],[-51.3,-74.3],[-50.3,-75.0],[-54.3,-79.0],[-55.6,-78.5],[-58.1,-80.8],[-61.1,-78.5],[-59.8,-77.3],[-61.1,-76.0],[-57.3,-72.0],[-58.6,-71.3],[-57.3,-70.3],[-58.6,-69.0]]},{"o":"w397734187","h":44.1,"b":6.6,"r":[[102.7,-92.3],[100.7,-89.3],[101.4,-88.5],[100.2,-86.3],[100.7,-85.5],[98.4,-80.8],[100.7,-79.8],[99.7,-77.3],[97.2,-79.0],[94.2,-74.3],[92.9,-75.0],[91.9,-72.0],[90.7,-72.5],[88.9,-70.3],[90.7,-69.0],[89.9,-68.5],[94.2,-66.0],[94.9,-67.3],[97.2,-66.0],[98.9,-69.5],[101.4,-67.8],[98.4,-63.0],[104.4,-60.8],[107.9,-66.0],[106.7,-66.8],[109.2,-71.3],[107.4,-72.5],[108.4,-74.3],[110.9,-73.3],[113.9,-78.5],[115.2,-78.0],[118.2,-82.8],[115.7,-84.5],[116.4,-85.0],[112.7,-87.5],[109.7,-82.8],[107.4,-83.8],[109.7,-88.0],[104.4,-92.8],[103.7,-91.5]]}]};
D.skgh = {"A":[1.395397,103.893417],"B":[{"o":"w547096807","h":34.2,"b":0.0,"r":[[57.9,-57.7],[54.4,-45.4],[53.9,-44.7],[53.1,-43.9],[52.1,-43.7],[51.1,-43.7],[28.9,-50.4],[27.9,-50.9],[27.4,-51.7],[27.1,-52.7],[27.1,-53.7],[30.9,-65.4],[-37.4,-84.9],[-44.6,-60.7],[-18.9,-52.9],[-20.1,-50.2],[-5.1,-45.9],[-4.6,-44.2],[-10.6,-23.4],[-12.9,-21.7],[-27.9,-26.4],[-29.1,-22.7],[-53.6,-29.9],[-60.6,-4.4],[-4.6,11.6],[-8.9,24.1],[-23.1,19.8],[-25.4,30.1],[-31.4,34.1],[-43.9,30.6],[-44.6,33.6],[-72.6,25.8],[-79.9,51.8],[-23.6,67.3],[-26.1,75.1],[-17.6,77.3],[-15.4,69.8],[38.4,84.6],[45.6,60.3],[20.4,52.6],[21.1,49.6],[9.6,46.1],[6.9,40.6],[9.6,29.3],[-4.6,25.3],[-0.4,12.8],[55.1,28.8],[62.4,3.8],[36.6,-3.9],[37.9,-7.4],[21.6,-11.4],[29.4,-35.9],[44.4,-31.7],[45.6,-34.7],[71.1,-26.9],[78.4,-51.9]],"p":[]}],"X":[{"o":"-","h":34.2,"b":4.2,"r":[[52.9,-59.2],[50.1,-49.4],[32.9,-54.7],[35.9,-64.2],[30.9,-65.4],[27.1,-53.7],[27.1,-52.7],[27.4,-51.7],[27.9,-50.9],[28.9,-50.4],[51.1,-43.7],[52.1,-43.7],[53.1,-43.9],[53.9,-44.7],[54.4,-45.4],[57.9,-57.7]]},{"o":"-","h":34.2,"b":0.0,"r":[[35.9,-64.2],[32.9,-54.7],[50.1,-49.4],[52.9,-59.2]]}]};
D.c1 = {"A":[1.392046,103.895071],"B":[{"o":"w32774292","h":14.4,"b":0.0,"r":[[-46.4,-17.0],[-45.7,-16.7],[-44.9,-15.7],[-42.2,-9.5],[-42.2,-8.5],[-42.2,-3.5],[-48.4,17.0],[-53.9,32.0],[-54.4,32.8],[-55.4,33.3],[-56.4,33.5],[-57.4,33.5],[-63.4,31.0],[-66.9,41.3],[4.8,65.5],[41.3,-42.2],[-6.4,-58.2],[-14.9,-59.5],[-23.2,-57.7],[-30.9,-53.0],[-35.9,-46.5]],"p":[]}],"X":[{"o":"-","h":14.4,"b":0.0,"r":[[-61.7,26.3],[-57.9,27.5],[-53.4,15.3],[-47.2,-4.0],[-47.2,-8.0],[-48.4,-10.7]]},{"o":"-","h":14.4,"b":4.2,"r":[[-48.4,-10.7],[-47.2,-8.0],[-47.2,-4.0],[-53.4,15.3],[-57.9,27.5],[-61.7,26.3],[-63.4,31.0],[-57.4,33.5],[-56.4,33.5],[-55.4,33.3],[-54.4,32.8],[-53.9,32.0],[-48.4,16.8],[-42.2,-2.7],[-42.2,-8.5],[-42.2,-9.5],[-44.9,-15.7],[-45.7,-16.7],[-46.4,-17.0]]}]};
D.nex = {"A":[1.350565,103.872317],"B":[{"o":"w174035941","h":24.3,"b":0.0,"r":[[-118.4,-22.9],[-117.1,-23.7],[-103.6,-28.9],[-40.4,-46.2],[-39.4,-46.2],[-38.4,-45.9],[-37.6,-45.4],[-37.1,-44.4],[-14.6,20.8],[-14.6,21.8],[-14.9,22.8],[-15.4,23.6],[-16.4,24.1],[-81.1,45.8],[-82.1,45.8],[-83.1,45.6],[-83.9,45.1],[-84.4,44.1],[-99.4,-6.2],[-103.6,-5.4],[-85.6,52.1],[20.6,17.8],[31.4,30.8],[45.6,25.1],[46.6,25.1],[47.9,25.3],[48.6,25.8],[49.4,26.8],[49.4,27.8],[49.1,29.1],[48.6,29.8],[47.6,30.6],[35.1,35.3],[98.4,104.8],[123.9,81.8],[105.4,60.3],[111.4,55.6],[99.6,40.3],[108.4,33.1],[18.9,-78.9],[-69.4,-53.9],[-78.9,-45.7],[-78.4,-42.7],[-85.6,-40.9],[-87.9,-49.2],[-120.9,-39.7],[-120.1,-37.9],[-123.1,-37.4],[-118.9,-23.2]],"p":[]},{"o":"-","h":24.3,"b":0.0,"r":[[-41.4,-40.4],[-72.4,-32.2],[-51.9,30.6],[-20.4,19.8]],"p":[]},{"o":"-","h":24.3,"b":4.2,"r":[[-113.4,-19.4],[-104.6,-22.9],[-100.9,-11.2],[-105.1,-10.4],[-103.6,-5.4],[-99.4,-6.2],[-84.4,44.1],[-83.9,45.1],[-83.1,45.6],[-82.1,45.8],[-81.1,45.8],[-16.4,24.1],[-15.4,23.6],[-14.9,22.8],[-14.6,21.8],[-14.6,20.8],[-37.1,-44.4],[-37.6,-45.4],[-38.4,-45.9],[-39.4,-46.2],[-40.4,-46.2],[-103.6,-28.9],[-117.1,-23.7],[-118.4,-22.9]],"p":[]},{"o":"-","h":24.3,"b":0.0,"r":[[-56.9,32.1],[-77.4,-30.7],[-99.6,-24.7],[-80.1,40.1]],"p":[]},{"o":"-","h":24.3,"b":4.2,"r":[[47.6,30.6],[48.6,29.8],[49.1,29.1],[49.4,27.8],[49.4,26.8],[48.6,25.8],[47.9,25.3],[46.6,25.1],[45.6,25.1],[31.4,30.8],[35.1,35.3]],"p":[]}],"X":[{"o":"-","h":6.0,"b":0.0,"r":[[63.6,69.8],[58.4,63.3],[51.1,69.3],[52.4,69.8],[50.6,71.6],[55.4,77.1]]},{"o":"-","h":24.3,"b":0.0,"r":[[-105.1,-10.4],[-100.9,-11.2],[-104.6,-22.9],[-113.4,-19.4],[-111.1,-17.9],[-107.6,-18.4]]}]};
D.wgs = {"A":[1.316501,103.896781],"B":[{"o":"w427563005","h":11.1,"b":0.0,"r":[[34.0,-34.3],[26.8,-29.3],[25.8,-28.8],[3.5,-25.3],[2.3,-25.3],[-5.5,-27.3],[-23.2,-24.3],[-21.2,-16.5],[-25.0,-16.0],[-26.2,-22.5],[-35.0,-20.8],[-35.7,-22.5],[-54.7,-18.3],[-44.7,38.7],[40.3,22.7],[43.0,16.2],[47.3,15.5],[49.8,12.0],[48.0,7.7],[43.8,7.2],[42.0,7.7],[40.3,9.5],[41.3,4.2],[39.5,2.0],[40.3,-1.0],[42.5,-1.0],[43.8,-7.5],[42.0,-10.0],[42.5,-11.3],[46.8,-11.8],[49.0,-8.8],[56.3,-8.8],[61.8,-11.8],[59.8,-17.8],[48.0,-36.8]],"p":[]}],"X":[{"o":"-","h":11.1,"b":4.2,"r":[[-5.5,-27.3],[2.3,-25.3],[3.5,-25.3],[25.8,-28.8],[26.8,-29.3],[34.0,-34.3]]}]};
D.kah = {"A":[1.307196,103.907184],"B":[{"o":"w561551904","h":7.0,"b":0.0,"r":[[4.8,10.8],[8.3,8.3],[-5.5,-10.7],[-8.2,-8.9]],"p":[]}]};
D.csc = {"A":[1.300007,103.900597],"B":[{"o":"w334113473","h":13.8,"b":0.0,"r":[[-15.1,3.9],[-16.7,-0.2],[-17.0,-4.1],[-16.9,-7.9],[-15.4,-10.3],[-13.5,-12.3],[-10.9,-13.4],[-8.4,-13.7],[-6.1,-13.3],[-4.7,-13.0],[3.4,-18.2],[19.1,6.1],[-1.4,19.3],[-12.4,2.3]],"p":[{"r":[[-7.9,-10.8],[-2.9,-3.8],[-12.7,2.2],[-1.2,19.4],[19.1,6.4],[3.6,-18.1],[-4.9,-13.3]],"b":0.0,"t":13.8,"o":"w805199565"}]},{"o":"w376921503","h":0.3,"b":0,"r":[[21.8,14.1],[0.6,28.8],[8.1,39.5],[29.3,24.8]],"p":[]},{"o":"w376921504","h":0.3,"b":0,"r":[[32.1,30.2],[11.0,44.4],[38.7,85.0],[59.9,70.7]],"p":[]}]};
D.bm = {"A":[1.324761,103.929295],"B":[{"o":"w675585724","h":50.1,"b":0.0,"r":[[97.5,37.1],[95.7,47.2],[91.2,45.6],[85.3,48.6],[76.2,50.3],[64.7,51.2],[54.8,51.1],[42.3,53.7],[11.6,62.5],[-1.4,66.3],[-7.0,66.7],[-11.0,66.9],[-25.9,66.9],[-66.6,75.8],[-70.0,76.8],[-73.8,74.8],[-77.1,71.8],[-108.4,-33.1],[-83.0,-39.2],[-55.8,-46.1],[-39.8,-47.9],[-11.6,-54.2],[39.6,-79.5],[57.2,-87.8],[70.1,-93.6],[78.6,-52.1],[82.7,-31.5],[85.9,-15.8],[87.8,-6.7],[88.5,-3.3],[91.6,2.7],[92.1,4.3],[93.4,8.4],[96.2,23.6],[97.4,30.1],[97.4,31.5]],"p":[{"r":[[-73.2,56.1],[-69.2,54.8],[-68.0,59.6],[-65.5,58.8],[-65.5,60.1],[-71.5,61.3],[-70.2,66.6],[-45.2,60.1],[-46.5,55.3],[-45.2,55.3],[-44.0,60.1],[-36.2,57.8],[-37.5,53.1],[-43.5,54.8],[-43.5,53.1],[-41.7,52.3],[-43.0,48.3],[-38.0,47.1],[-40.5,38.8],[-49.5,41.1],[-47.7,48.3],[-50.7,48.8],[-48.7,53.6],[-50.7,53.6],[-53.5,42.3],[-65.5,45.3],[-62.0,57.1],[-64.2,57.8],[-66.2,50.1],[-68.0,50.1],[-68.5,47.6],[-75.0,49.3]],"b":6.6,"t":50.1,"o":"w447218631"},{"r":[[-68.0,59.3],[-65.5,58.8],[-65.5,60.1],[-71.5,61.3],[-70.2,66.6],[-45.5,60.1],[-46.5,55.3],[-45.2,55.3],[-44.0,60.1],[-36.2,57.6],[-37.5,53.1],[-43.5,54.8],[-43.5,53.1],[-41.7,52.3],[-43.0,48.3],[-38.2,46.8],[-40.7,38.8],[-49.2,41.3],[-47.7,48.3],[-50.5,49.1],[-48.7,53.6],[-50.7,53.6],[-53.7,42.3],[-65.5,45.3],[-62.0,57.1],[-64.2,57.8],[-66.0,50.3],[-68.0,50.1],[-68.5,47.8],[-75.0,49.6],[-73.2,55.8],[-69.2,54.8]],"b":0.0,"t":6.6,"o":"w447218631"},{"r":[[-32.2,45.3],[-28.0,44.1],[-27.2,48.3],[-23.2,47.1],[-22.5,49.3],[-29.2,51.3],[-28.0,57.8],[-7.7,53.1],[-9.5,46.6],[-8.2,45.8],[-6.5,52.3],[1.3,50.6],[0.0,46.6],[-2.2,47.1],[-3.0,44.6],[-5.2,45.3],[-5.7,42.8],[-4.7,42.3],[-4.7,40.6],[-1.0,39.3],[-3.0,32.3],[-11.2,34.6],[-10.0,38.8],[-12.5,39.3],[-11.2,44.6],[-13.0,45.3],[-16.0,32.3],[-31.5,36.3],[-31.0,38.8],[-34.0,39.3]],"b":6.6,"t":50.1,"o":"w447218630"},{"r":[[-33.7,39.6],[-32.2,45.1],[-28.0,44.1],[-27.2,48.1],[-23.2,47.1],[-22.5,49.3],[-29.0,51.3],[-27.7,57.6],[-7.7,53.1],[-9.5,46.6],[-8.2,45.8],[-6.2,52.3],[1.3,50.6],[0.0,46.6],[-2.2,47.1],[-3.0,44.8],[-5.2,45.3],[-5.7,42.8],[-4.7,42.3],[-4.7,40.6],[-1.2,39.3],[-3.0,32.3],[-11.0,34.6],[-10.0,38.8],[-12.2,39.3],[-11.2,44.6],[-13.0,45.3],[-16.2,32.3],[-31.2,36.3],[-31.0,38.8]],"b":0.0,"t":6.6,"o":"w447218630"},{"r":[[8.5,36.8],[10.8,36.3],[12.0,41.8],[9.8,42.3],[10.3,44.1],[8.5,44.3],[9.8,50.1],[16.3,48.1],[14.5,40.6],[15.8,40.1],[18.3,48.1],[32.3,44.8],[30.5,36.3],[31.8,35.8],[34.3,45.8],[43.0,44.1],[41.3,36.1],[36.5,37.1],[35.3,30.6],[40.0,29.1],[37.0,19.3],[28.8,21.6],[31.8,34.1],[30.0,34.6],[26.8,22.3],[15.3,25.1],[18.0,37.6],[16.8,38.1],[15.8,32.6],[12.8,32.8],[10.8,25.8],[4.5,27.6],[6.0,35.6],[7.8,35.3]],"b":0.0,"t":6.6,"o":"w447218622"},{"r":[[15.8,40.1],[18.0,48.3],[32.3,44.6],[30.5,36.3],[31.8,35.8],[34.3,45.8],[43.0,44.1],[41.3,35.8],[36.5,37.1],[35.3,30.6],[40.0,29.3],[37.0,19.1],[28.8,21.6],[31.8,34.1],[30.0,34.6],[27.0,22.1],[15.0,25.1],[18.0,37.6],[16.8,38.1],[15.8,32.3],[12.8,32.8],[10.8,25.8],[4.3,27.6],[6.0,35.8],[7.8,35.3],[8.5,37.1],[10.8,36.3],[12.0,41.8],[9.8,42.3],[10.3,44.1],[8.5,44.1],[9.8,50.1],[16.3,48.3],[14.5,40.6]],"b":6.6,"t":50.1,"o":"w447218622"},{"r":[[59.8,29.3],[61.5,37.6],[76.0,34.1],[74.3,25.8],[75.3,25.1],[78.3,35.3],[87.3,32.8],[85.0,25.1],[80.0,26.3],[79.0,19.8],[83.8,18.6],[80.8,8.6],[72.3,10.8],[75.3,23.3],[73.5,23.8],[70.5,11.6],[58.5,14.6],[61.5,26.8],[60.5,27.6],[59.3,21.6],[56.3,22.8],[54.5,15.1],[45.5,17.3],[47.3,25.8],[49.8,25.1],[49.8,26.8],[52.0,26.3],[53.3,31.6],[51.5,32.3],[51.5,33.3],[49.8,34.1],[50.8,40.1],[59.8,37.6],[58.0,29.8]],"b":6.6,"t":50.1,"o":"w447218618"},{"r":[[49.8,26.8],[52.0,26.3],[53.3,31.6],[51.5,32.3],[51.5,33.3],[49.8,34.1],[51.0,39.8],[59.8,37.6],[58.0,29.8],[59.8,29.3],[61.8,37.6],[75.8,34.1],[74.3,25.8],[75.3,25.1],[78.3,35.1],[87.3,32.6],[85.0,25.3],[80.0,26.3],[79.0,19.8],[83.5,18.3],[80.5,8.6],[72.5,11.1],[75.3,23.3],[73.5,23.8],[70.3,11.6],[58.8,14.6],[61.5,26.8],[60.5,27.6],[59.3,21.8],[56.3,22.8],[54.5,15.1],[45.8,17.3],[47.3,25.6],[49.8,25.1]],"b":0.0,"t":6.6,"o":"w447218618"},{"r":[[-96.5,-25.4],[-93.5,-25.9],[-92.7,-23.7],[-87.0,-25.2],[-85.7,-19.4],[-91.0,-18.2],[-90.7,-14.7],[-92.2,-13.9],[-90.0,-5.7],[-82.5,-8.2],[-83.5,-12.9],[-81.2,-13.4],[-81.7,-16.9],[-79.2,-18.2],[-81.0,-22.9],[-79.2,-23.4],[-76.2,-12.9],[-67.5,-15.2],[-68.5,-20.4],[-66.2,-21.2],[-65.0,-16.7],[-62.0,-17.7],[-61.2,-14.7],[-52.5,-17.2],[-54.2,-22.9],[-52.5,-23.7],[-53.0,-26.2],[-60.7,-24.7],[-62.5,-29.9],[-58.5,-31.2],[-59.0,-33.7],[-54.2,-34.9],[-55.2,-39.2],[-57.7,-38.9],[-58.5,-42.4],[-67.2,-39.9],[-64.2,-28.9],[-66.2,-28.9],[-68.7,-39.4],[-84.0,-35.4],[-82.2,-28.9],[-84.0,-28.2],[-83.0,-24.2],[-84.7,-23.4],[-87.7,-35.9],[-99.5,-32.4],[-98.5,-27.2],[-96.5,-27.2]],"b":0.0,"t":6.6,"o":"w447218596"},{"r":[[-98.5,-27.2],[-96.5,-27.2],[-96.5,-25.2],[-93.5,-25.9],[-93.0,-23.4],[-87.0,-25.2],[-85.7,-19.4],[-91.2,-18.2],[-90.7,-14.7],[-92.5,-13.9],[-90.0,-5.7],[-82.2,-8.2],[-83.5,-12.9],[-81.0,-13.4],[-81.7,-16.9],[-79.2,-18.2],[-81.0,-22.9],[-79.2,-23.4],[-76.2,-12.9],[-67.2,-15.2],[-68.5,-20.4],[-66.2,-21.2],[-65.0,-16.4],[-62.0,-17.7],[-61.5,-14.7],[-52.5,-16.9],[-54.2,-22.9],[-52.5,-23.4],[-53.0,-26.4],[-60.7,-24.7],[-62.5,-29.9],[-58.5,-31.2],[-59.0,-33.7],[-54.2,-34.7],[-55.5,-39.4],[-57.7,-38.9],[-58.5,-42.4],[-67.2,-40.2],[-64.2,-28.9],[-66.2,-28.9],[-68.5,-39.4],[-84.0,-35.4],[-82.2,-28.9],[-84.0,-28.2],[-83.0,-24.2],[-84.7,-23.4],[-87.7,-35.9],[-99.5,-32.4]],"b":6.6,"t":50.1,"o":"w447218596"},{"r":[[-41.5,-34.4],[-37.5,-35.4],[-37.5,-33.7],[-41.5,-32.4],[-41.0,-29.9],[-44.5,-28.7],[-42.7,-21.2],[-32.7,-24.2],[-34.0,-28.9],[-31.5,-29.7],[-33.2,-34.7],[-31.5,-35.4],[-27.7,-23.7],[-24.0,-24.7],[-24.2,-27.7],[-15.5,-29.4],[-15.0,-27.7],[-12.0,-28.9],[-12.5,-31.7],[-11.2,-32.7],[-12.5,-36.9],[-17.2,-35.9],[-17.7,-38.2],[-22.0,-37.2],[-22.5,-38.9],[-18.0,-40.2],[-18.5,-42.4],[-14.2,-43.7],[-16.2,-51.9],[-26.5,-48.9],[-25.5,-44.2],[-26.7,-43.7],[-28.0,-48.4],[-36.7,-46.2],[-34.5,-36.4],[-35.7,-35.9],[-38.7,-45.9],[-48.7,-43.2],[-47.0,-36.2],[-42.2,-37.2]],"b":0.0,"t":6.6,"o":"w447218597"},{"r":[[-31.5,-35.4],[-28.0,-23.4],[-23.7,-24.7],[-24.2,-27.7],[-15.5,-29.4],[-15.5,-27.7],[-11.7,-28.9],[-12.5,-31.7],[-11.2,-32.4],[-12.5,-37.2],[-17.2,-35.9],[-17.7,-38.4],[-22.0,-37.2],[-22.5,-38.9],[-17.7,-40.2],[-18.5,-42.4],[-14.2,-43.7],[-16.0,-51.9],[-26.7,-48.9],[-25.5,-44.2],[-26.7,-43.7],[-28.0,-48.4],[-37.0,-45.9],[-34.5,-36.4],[-35.7,-35.9],[-38.7,-45.9],[-48.7,-43.2],[-47.0,-35.9],[-42.2,-37.2],[-41.7,-34.2],[-37.5,-35.4],[-37.5,-33.7],[-41.7,-32.4],[-41.0,-29.9],[-44.7,-28.9],[-43.0,-21.2],[-32.7,-24.2],[-34.0,-28.9],[-31.5,-29.4],[-33.2,-34.7]],"b":6.6,"t":50.1,"o":"w447218597"},{"r":[[-2.2,-44.4],[1.3,-45.4],[2.0,-43.7],[-6.2,-41.2],[-4.0,-31.2],[6.5,-34.2],[5.0,-38.9],[7.8,-39.7],[6.0,-44.9],[7.8,-45.4],[11.5,-33.2],[15.5,-34.2],[15.0,-37.2],[27.0,-40.7],[27.8,-37.2],[31.0,-38.4],[29.3,-44.2],[31.0,-44.4],[30.0,-47.7],[24.0,-45.9],[23.3,-48.9],[17.5,-47.2],[16.8,-48.9],[23.3,-50.7],[22.8,-52.7],[26.8,-53.9],[24.5,-61.9],[12.8,-59.2],[13.8,-53.7],[12.8,-53.7],[10.8,-58.4],[2.8,-56.2],[5.0,-46.7],[3.0,-45.9],[0.8,-55.9],[-9.2,-53.2],[-7.7,-45.7],[-3.5,-46.7]],"b":0.0,"t":6.6,"o":"w447218598"},{"r":[[7.8,-45.4],[11.5,-32.9],[15.8,-34.2],[15.0,-37.2],[27.0,-40.7],[27.5,-37.2],[31.3,-38.4],[29.3,-44.2],[31.3,-44.2],[30.0,-47.9],[24.0,-45.9],[23.5,-48.9],[17.5,-47.2],[16.8,-48.9],[23.5,-50.7],[22.8,-52.7],[27.0,-53.7],[24.5,-61.9],[12.8,-59.2],[13.8,-53.7],[12.8,-53.7],[10.8,-58.4],[2.5,-56.2],[5.0,-46.7],[3.0,-45.9],[0.8,-56.2],[-9.5,-53.2],[-7.7,-45.4],[-3.5,-46.7],[-2.2,-44.2],[1.3,-45.4],[2.0,-43.7],[-6.5,-41.2],[-4.0,-31.2],[6.8,-34.2],[5.0,-38.9],[7.8,-39.4],[6.0,-44.9]],"b":6.6,"t":50.1,"o":"w447218598"},{"r":[[32.5,-69.7],[34.3,-63.4],[39.0,-64.4],[39.5,-62.2],[43.8,-62.7],[44.3,-60.9],[40.3,-59.7],[40.8,-57.2],[36.5,-56.7],[38.5,-49.2],[48.3,-51.4],[47.3,-56.2],[49.5,-56.2],[48.5,-61.9],[50.3,-62.7],[53.3,-50.9],[57.3,-51.4],[56.8,-54.4],[61.5,-54.9],[63.0,-48.4],[70.5,-50.2],[68.8,-58.9],[65.8,-58.4],[64.5,-64.9],[59.8,-63.9],[59.3,-66.7],[64.5,-68.2],[62.8,-73.9],[65.3,-74.7],[63.3,-83.2],[55.8,-81.4],[57.5,-74.4],[55.8,-73.7],[56.8,-70.9],[55.0,-70.4],[53.8,-76.2],[45.0,-73.9],[47.3,-63.9],[46.0,-63.2],[43.0,-73.7],[39.0,-72.7],[38.3,-74.9],[34.5,-73.9],[35.3,-70.4]],"b":0.0,"t":6.6,"o":"w447218603"},{"r":[[50.3,-62.7],[53.3,-50.7],[57.5,-51.4],[56.8,-54.4],[61.5,-54.9],[62.8,-48.4],[70.5,-50.2],[68.8,-59.2],[65.8,-58.4],[64.5,-64.9],[59.8,-63.9],[59.3,-66.7],[64.5,-67.9],[62.8,-73.9],[65.3,-74.4],[63.5,-83.4],[55.8,-81.7],[57.5,-74.4],[55.8,-73.9],[56.8,-70.9],[55.0,-70.4],[53.8,-76.2],[45.0,-73.9],[47.3,-63.9],[46.0,-63.2],[43.0,-73.9],[39.0,-72.7],[38.3,-75.2],[34.3,-73.9],[35.3,-70.4],[32.3,-69.7],[34.3,-63.2],[39.0,-64.4],[39.5,-61.9],[43.8,-62.7],[44.3,-60.9],[40.0,-59.7],[40.8,-57.2],[36.5,-56.7],[38.3,-48.9],[48.5,-51.4],[47.3,-56.2],[49.8,-56.2],[48.5,-61.9]],"b":6.6,"t":50.1,"o":"w447218603"}]}],"X":[{"o":"-","h":50.7,"b":6.6,"r":[[-75.0,49.3],[-73.2,56.1],[-69.2,54.8],[-68.0,59.6],[-65.5,58.8],[-65.5,60.1],[-71.5,61.3],[-70.2,66.6],[-45.2,60.1],[-46.5,55.3],[-45.2,55.3],[-44.0,60.1],[-36.2,57.8],[-37.5,53.1],[-43.5,54.8],[-43.5,53.1],[-41.7,52.3],[-43.0,48.3],[-38.0,47.1],[-40.5,38.8],[-49.5,41.1],[-47.7,48.3],[-50.7,48.8],[-48.7,53.6],[-50.7,53.6],[-53.5,42.3],[-65.5,45.3],[-62.0,57.1],[-64.2,57.8],[-66.2,50.1],[-68.0,50.1],[-68.5,47.6]]},{"o":"-","h":50.7,"b":6.6,"r":[[-34.0,39.3],[-32.2,45.3],[-28.0,44.1],[-27.2,48.3],[-23.2,47.1],[-22.5,49.3],[-29.2,51.3],[-28.0,57.8],[-7.7,53.1],[-9.5,46.6],[-8.2,45.8],[-6.5,52.3],[1.3,50.6],[0.0,46.6],[-2.2,47.1],[-3.0,44.6],[-5.2,45.3],[-5.7,42.8],[-4.7,42.3],[-4.7,40.6],[-1.0,39.3],[-3.0,32.3],[-11.2,34.6],[-10.0,38.8],[-12.5,39.3],[-11.2,44.6],[-13.0,45.3],[-16.0,32.3],[-31.5,36.3],[-31.0,38.8]]},{"o":"-","h":50.7,"b":6.6,"r":[[14.5,40.6],[15.8,40.1],[18.0,48.3],[32.3,44.6],[30.5,36.3],[31.8,35.8],[34.3,45.8],[43.0,44.1],[41.3,35.8],[36.5,37.1],[35.3,30.6],[40.0,29.3],[37.0,19.1],[28.8,21.6],[31.8,34.1],[30.0,34.6],[27.0,22.1],[15.0,25.1],[18.0,37.6],[16.8,38.1],[15.8,32.3],[12.8,32.8],[10.8,25.8],[4.3,27.6],[6.0,35.8],[7.8,35.3],[8.5,37.1],[10.8,36.3],[12.0,41.8],[9.8,42.3],[10.3,44.1],[8.5,44.1],[9.8,50.1],[16.3,48.3]]},{"o":"-","h":50.7,"b":6.6,"r":[[58.0,29.8],[59.8,29.3],[61.5,37.6],[76.0,34.1],[74.3,25.8],[75.3,25.1],[78.3,35.3],[87.3,32.8],[85.0,25.1],[80.0,26.3],[79.0,19.8],[83.8,18.6],[80.8,8.6],[72.3,10.8],[75.3,23.3],[73.5,23.8],[70.5,11.6],[58.5,14.6],[61.5,26.8],[60.5,27.6],[59.3,21.6],[56.3,22.8],[54.5,15.1],[45.5,17.3],[47.3,25.8],[49.8,25.1],[49.8,26.8],[52.0,26.3],[53.3,31.6],[51.5,32.3],[51.5,33.3],[49.8,34.1],[50.8,40.1],[59.8,37.6]]},{"o":"-","h":50.7,"b":6.6,"r":[[-99.5,-32.4],[-98.5,-27.2],[-96.5,-27.2],[-96.5,-25.2],[-93.5,-25.9],[-93.0,-23.4],[-87.0,-25.2],[-85.7,-19.4],[-91.2,-18.2],[-90.7,-14.7],[-92.5,-13.9],[-90.0,-5.7],[-82.2,-8.2],[-83.5,-12.9],[-81.0,-13.4],[-81.7,-16.9],[-79.2,-18.2],[-81.0,-22.9],[-79.2,-23.4],[-76.2,-12.9],[-67.2,-15.2],[-68.5,-20.4],[-66.2,-21.2],[-65.0,-16.4],[-62.0,-17.7],[-61.5,-14.7],[-52.5,-16.9],[-54.2,-22.9],[-52.5,-23.4],[-53.0,-26.4],[-60.7,-24.7],[-62.5,-29.9],[-58.5,-31.2],[-59.0,-33.7],[-54.2,-34.7],[-55.5,-39.4],[-57.7,-38.9],[-58.5,-42.4],[-67.2,-40.2],[-64.2,-28.9],[-66.2,-28.9],[-68.5,-39.4],[-84.0,-35.4],[-82.2,-28.9],[-84.0,-28.2],[-83.0,-24.2],[-84.7,-23.4],[-87.7,-35.9]]},{"o":"-","h":50.7,"b":6.6,"r":[[-33.2,-34.7],[-31.5,-35.4],[-28.0,-23.4],[-23.7,-24.7],[-24.2,-27.7],[-15.5,-29.4],[-15.5,-27.7],[-11.7,-28.9],[-12.5,-31.7],[-11.2,-32.4],[-12.5,-37.2],[-17.2,-35.9],[-17.7,-38.4],[-22.0,-37.2],[-22.5,-38.9],[-17.7,-40.2],[-18.5,-42.4],[-14.2,-43.7],[-16.0,-51.9],[-26.7,-48.9],[-25.5,-44.2],[-26.7,-43.7],[-28.0,-48.4],[-37.0,-45.9],[-34.5,-36.4],[-35.7,-35.9],[-38.7,-45.9],[-48.7,-43.2],[-47.0,-35.9],[-42.2,-37.2],[-41.7,-34.2],[-37.5,-35.4],[-37.5,-33.7],[-41.7,-32.4],[-41.0,-29.9],[-44.7,-28.9],[-43.0,-21.2],[-32.7,-24.2],[-34.0,-28.9],[-31.5,-29.4]]},{"o":"-","h":50.7,"b":6.6,"r":[[6.0,-44.9],[7.8,-45.4],[11.5,-32.9],[15.8,-34.2],[15.0,-37.2],[27.0,-40.7],[27.5,-37.2],[31.3,-38.4],[29.3,-44.2],[31.3,-44.2],[30.0,-47.9],[24.0,-45.9],[23.5,-48.9],[17.5,-47.2],[16.8,-48.9],[23.5,-50.7],[22.8,-52.7],[27.0,-53.7],[24.5,-61.9],[12.8,-59.2],[13.8,-53.7],[12.8,-53.7],[10.8,-58.4],[2.5,-56.2],[5.0,-46.7],[3.0,-45.9],[0.8,-56.2],[-9.5,-53.2],[-7.7,-45.4],[-3.5,-46.7],[-2.2,-44.2],[1.3,-45.4],[2.0,-43.7],[-6.5,-41.2],[-4.0,-31.2],[6.8,-34.2],[5.0,-38.9],[7.8,-39.4]]},{"o":"-","h":8.1,"b":0.0,"r":[[-48.2,-49.7],[-50.0,-58.4],[-51.7,-57.9],[-52.5,-59.2],[-60.2,-56.2],[-58.5,-47.2]]},{"o":"-","h":8.5,"b":0.0,"r":[[-11.7,-54.9],[-12.5,-59.2],[-6.5,-59.7],[-6.5,-62.7],[-8.2,-61.9],[-8.7,-66.7],[-20.2,-65.7],[-19.0,-58.4],[-17.2,-58.4],[-16.5,-54.4]]},{"o":"-","h":50.7,"b":6.6,"r":[[48.5,-61.9],[50.3,-62.7],[53.3,-50.7],[57.5,-51.4],[56.8,-54.4],[61.5,-54.9],[62.8,-48.4],[70.5,-50.2],[68.8,-59.2],[65.8,-58.4],[64.5,-64.9],[59.8,-63.9],[59.3,-66.7],[64.5,-67.9],[62.8,-73.9],[65.3,-74.4],[63.5,-83.4],[55.8,-81.7],[57.5,-74.4],[55.8,-73.9],[56.8,-70.9],[55.0,-70.4],[53.8,-76.2],[45.0,-73.9],[47.3,-63.9],[46.0,-63.2],[43.0,-73.9],[39.0,-72.7],[38.3,-75.2],[34.3,-73.9],[35.3,-70.4],[32.3,-69.7],[34.3,-63.2],[39.0,-64.4],[39.5,-61.9],[43.8,-62.7],[44.3,-60.9],[40.0,-59.7],[40.8,-57.2],[36.5,-56.7],[38.3,-48.9],[48.5,-51.4],[47.3,-56.2],[49.8,-56.2]]},{"o":"w540022408","h":3.7,"b":0.0,"r":[[-7.0,66.6],[-7.0,70.8],[-5.7,72.1],[-4.0,72.1],[20.5,66.6],[95.8,56.1],[99.8,53.6],[101.5,50.1],[101.5,46.6],[100.5,42.8],[99.3,47.6],[90.8,45.8],[85.5,48.8],[76.0,50.6],[55.0,51.3],[42.5,53.6],[-1.7,66.1]]},{"o":"-","h":4.7,"b":0.0,"r":[[-58.5,-47.2],[-60.2,-56.2],[-71.0,-53.7],[-68.5,-44.9]]}]};
D.trm = {"A":[1.345614,103.944627],"B":[{"o":"w101682936","h":4.1,"b":0.0,"r":[[37.7,-8.4],[34.7,-17.4],[29.2,-25.1],[25.2,-29.1],[18.0,-33.9],[12.0,-36.4],[6.0,-38.1],[-2.8,-38.1],[-8.8,-37.6],[-17.3,-34.6],[-25.0,-29.1],[-29.3,-25.1],[-34.5,-17.4],[-37.0,-12.1],[-38.0,-6.1],[-38.8,2.9],[-37.5,8.6],[-34.5,17.6],[-31.5,22.4],[-25.5,29.4],[-20.3,33.1],[-12.5,36.6],[-3.5,38.4],[3.0,38.4],[9.0,37.9],[17.5,34.1],[22.7,31.4],[29.2,25.4],[33.0,20.6],[36.5,12.4],[38.2,6.4],[39.0,-2.6]],"p":[]}]};
D.jcc = {"A":[1.315903,103.898385],"B":[{"o":"w201904038","h":15.3,"b":0.0,"r":[[-30.2,-21.7],[-39.7,5.8],[-36.7,8.6],[-38.7,13.3],[-17.2,36.1],[21.8,28.8],[42.0,-14.4],[23.5,-33.9],[-24.2,-25.7],[-25.5,-22.7]],"p":[]}]};
D.kit = {"A":[1.312455,103.901122],"B":[{"o":"w189211485","h":17.7,"b":0.0,"r":[[-22.1,7.6],[-14.8,18.3],[22.2,-7.9],[14.9,-18.4]],"p":[]}]};
D.mk = {"A":[1.318696,103.912243],"B":[{"o":"w306119361","h":10.5,"b":0.0,"r":[[-31.7,-7.4],[-3.4,-12.4],[-0.4,4.2],[5.1,3.2],[2.1,-12.8],[5.1,-15.7],[26.4,-19.9],[29.7,-0.8],[32.4,2.0],[25.3,10.2],[23.5,8.3],[19.1,10.1],[14.2,10.1],[1.0,12.0],[1.3,13.4],[-27.0,18.5]],"p":[{"r":[[-3.5,-12.1],[-31.8,-7.3],[-27.0,18.7],[1.2,13.4]],"b":0.0,"t":10.5,"o":"w817798822"},{"r":[[9.0,-10.3],[6.0,-6.8],[4.7,-2.8],[5.2,1.4],[7.2,5.7],[10.0,8.7],[14.2,10.4],[19.0,10.4],[23.2,7.9],[26.7,4.9],[28.5,1.4],[28.5,-2.8],[27.5,-6.8],[24.5,-10.3],[20.7,-12.8],[16.7,-13.3],[12.5,-12.1]],"b":0.0,"t":10.5,"o":"w817798820"},{"r":[[1.2,12.2],[19.0,10.4],[23.2,7.9],[25.7,10.4],[32.2,1.9],[29.7,-0.8],[26.2,-19.8],[5.2,-15.8],[2.2,-12.8],[5.2,3.2],[-0.8,4.4]],"b":0.0,"t":7.2,"o":"w817798821"}]}]};
D.hm = {"A":[1.372456,103.893773],"B":[{"o":"w32774665","h":18.9,"b":0.0,"r":[[-41.2,15.4],[-17.2,39.1],[-10.2,39.1],[-2.5,33.1],[32.3,33.1],[32.3,-29.1],[26.8,-33.4],[18.5,-36.4],[-28.7,-36.4],[-28.7,3.4]],"p":[]}]};
D.prsc = {"A":[1.408568,103.906851],"B":[{"o":"w1226134817","h":10.3,"b":0.0,"r":[[9.1,144.4],[12.1,136.2],[21.6,139.7],[17.3,148.7],[47.8,164.7],[93.8,44.2],[87.8,41.9],[95.1,18.2],[95.6,5.7],[83.1,0.9],[80.1,6.9],[53.8,-3.8],[51.3,-6.8],[50.1,-29.3],[53.1,-37.1],[73.6,-63.8],[75.3,-69.1],[75.3,-76.8],[66.3,-98.1],[59.8,-112.3],[46.1,-135.6],[32.3,-154.6],[16.1,-172.8],[12.6,-169.8],[7.8,-175.3],[5.3,-174.1],[3.1,-177.1],[1.3,-175.8],[-4.2,-180.6],[-54.2,-111.8],[-48.4,-107.1],[-75.2,-69.6],[-75.7,-67.3],[-72.2,-54.8],[-64.9,-56.6],[-72.7,-18.6],[-110.4,79.7],[-83.4,94.7],[-80.4,85.7],[-78.7,89.2],[-38.2,105.2],[-42.9,117.2]],"p":[]}],"X":[{"o":"w1226134813","h":9.0,"b":0.0,"r":[[59.8,-35.3],[60.3,-32.3],[68.1,-32.8],[71.6,-31.1],[76.6,-27.6],[78.8,-30.6],[75.8,-35.8],[74.6,-40.6],[75.3,-47.8],[71.6,-48.3],[68.1,-41.1],[64.6,-37.1]]}]};
D.pls = {"A":[1.318813,103.892601],"B":[{"o":"w218269179","h":43.5,"b":0.0,"r":[[-52.8,-48.9],[5.3,-59.2],[26.3,-63.0],[32.4,-64.1],[35.6,-46.0],[52.8,48.9],[52.6,49.0],[-17.4,61.4],[-27.0,63.1],[-32.4,64.1],[-45.3,-6.8],[-49.6,-30.9]],"p":[{"r":[[-17.5,61.1],[52.7,48.6],[35.5,-45.9],[-49.8,-30.6],[-45.0,-7.1],[16.5,-17.6],[24.7,27.4],[-21.8,36.1]],"b":0.0,"t":9.9,"o":"w463063311"},{"r":[[-17.5,61.1],[52.7,48.9],[35.5,-46.1],[-49.8,-30.6],[-45.0,-6.9],[16.5,-17.6],[24.7,27.4],[-21.8,35.6]],"b":9.9,"t":43.5,"o":"w463063311"}]}]};
D.sit = {"A":[1.4123,103.9091],"B":[{"o":"w1161271358","h":34.2,"b":0.0,"r":[[-72.2,-32.4],[-77.0,-38.4],[-73.5,-80.4],[-95.5,-82.1],[-95.0,-88.1],[-111.2,-89.4],[-117.2,-18.1],[-99.2,3.4],[-27.5,9.9],[-25.2,-28.4]],"p":[]},{"o":"w1283901251","h":17.7,"b":0.0,"r":[[-14.5,-12.6],[7.8,-10.9],[7.0,-6.9],[16.0,-6.1],[16.5,-10.4],[28.5,-9.1],[37.5,-0.9],[59.0,1.4],[59.5,-2.6],[39.3,-3.9],[31.0,-12.6],[26.3,-12.6],[26.3,-16.9],[17.3,-17.4],[16.5,-13.9],[7.8,-14.6],[8.3,-18.1],[-10.2,-19.9],[-11.0,-16.4],[-15.7,-16.4],[-25.2,-10.4],[-26.5,-10.4],[-26.5,-6.9],[-24.0,-6.9]],"p":[]},{"o":"w1161271359","h":40.8,"b":0.0,"r":[[163.5,28.1],[193.3,-73.1],[157.0,-83.9],[140.3,-28.9],[136.5,-26.4],[134.3,-17.4],[133.0,-16.4],[121.8,-16.9],[118.8,-14.6],[60.8,-18.6],[57.3,18.6]],"p":[]}],"X":[{"o":"w1283901252","h":17.7,"b":0.0,"r":[[-76.5,-80.4],[-66.5,-91.1],[-68.2,-91.6],[-67.5,-93.9],[-78.2,-83.4],[-89.0,-83.9],[-89.0,-81.6]]},{"o":"-","h":19.9,"b":0.0,"r":[[92.5,-31.1],[75.8,-32.4],[74.5,-21.6],[91.3,-19.9]]}]};
D.ep = {"A":[1.342713,103.953008],"B":[{"o":"w46821373","h":50.0,"b":0.0,"r":[[-59.3,-18.4],[10.7,62.8],[54.2,25.3],[23.2,-10.9],[35.2,-20.9],[-3.3,-66.2]],"p":[]}],"X":[{"o":"-","h":8.0,"b":0.0,"r":[[47.7,-7.9],[38.7,-16.7],[33.2,-11.4],[42.2,-2.4]]}]};
D.sm = {"A":[1.39145,103.876092],"B":[{"o":"w233150122","h":14.4,"b":0.0,"r":[[51.3,15.1],[31.5,-5.6],[-13.7,-71.4],[-18.0,-72.6],[-23.2,-70.9],[-24.5,-67.9],[-34.0,32.4],[-30.5,39.4],[-25.0,47.1],[-18.5,51.4],[-10.2,50.6],[48.3,27.6],[53.0,27.1],[55.0,25.1],[56.0,20.4],[53.8,16.4]],"p":[]}],"X":[{"o":"w233149517","h":11.1,"b":0.0,"r":[[6.0,-48.9],[15.0,-37.6],[22.8,-30.4],[38.3,-41.1],[27.5,-61.9],[18.0,-71.4],[2.3,-61.9]]},{"o":"w1353298825","h":4.0,"b":0.0,"r":[[-12.5,-76.9],[-16.7,-77.9],[-21.0,-72.1],[-18.0,-72.6],[-13.7,-71.4],[-10.2,-66.1]]}]};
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
// ---- lm50/sg50h helpers ----
// pointed (two-centred) arch outline: half width hw, height ht, n points per side
const ptArch = (hw, ht, n) => { n = n || 5; const hs = Math.max(0.1, ht - hw*1.3), P = [[-hw, 0], [hw, 0], [hw, hs]];
  for (let i = 1; i < n; i++){ const t = i/n, a = t*HP; P.push([hw*(1 - Math.sin(a)*Math.sin(a)*0.98)*Math.cos(a*0.35), hs + (ht - hs)*Math.sin(a)]); }
  P.push([0, ht]); for (let i = n - 1; i >= 1; i--){ const t = i/n, a = t*HP; P.push([-hw*(1 - Math.sin(a)*Math.sin(a)*0.98)*Math.cos(a*0.35), hs + (ht - hs)*Math.sin(a)]); }
  P.push([-hw, hs]); return P; };
// residential tower rebuilt from data (towers that a key's hull hides): light walls, balcony ledges, glass ribbons, roof plant
function resX(B, P, b, h){ if (b > 0.6) capDn(B.p(STs('#e6e2d8', 0.5)), P, b); else foundP(B.p(FOUND50), P);
  resT50(B, P, Math.max(0.3, b), h, {wall:STs('#e6e2d8', 0.5), gl:GLs('#3e4c55', 3.0, 2.0), ledge:STs('#cfcabe', 0.45), fh:3.0}); }
// the app buildings a key hides (D.<k>.X), rebuilt: towers above 30 m as residential towers, the rest plainly
function plainX2(B, k, C0){ const L = D[k].X || []; for (const x of L){ const P = shP(x.r, C0[0], C0[1]); if (x.h > 30) resX(B, P, x.b, x.h); }
  const keep = D[k].X; D[k].X = L.filter(x => x.h <= 30); plainX(B, k, C0); D[k].X = keep; }
// ================= SingPost Centre, 10 Eunos Road 8, Paya Lebar (sgsingpost, hero) =================
// Verified: Singapore Post Centre, RDC Architects (design developed from Kumpulan Akitek's competition scheme; RDC lists it under 1999;
// 2001 SIA Facade Design Excellence Gold) - a high-tech, structural-expressionist mail and office complex, glass panels and metallic
// cladding, a circular (curved) facade, an articulated external staircase, 14 storeys above ground (stateofbuildings.sg, rdca.sg). A photo
// (singmalls.app) shows the curved blue glass drum banded by silver ribbons and crowned by a ring of radial fins, silver service cores and a
// round stair tower banded by horizontal rings. 2017 retail wing by DP Architects: a modernist glass-and-steel extension with exposed steel
// girders in neutral tones and a public roof garden with restaurant pavilions (dpa.com.sg; mall reopened April 2017, singmalls.app).
// Plan: OSM w463063306 (building outline, metal, #c6d1d7, 8 levels), the upper blocks w231917893 (west, rounded ends) and w231917970 (east,
// rounded ends), the four service cores w463063307..310 (all OSM building:part, 14 levels) and the retail wing w529686661 (west).
// Heights: the app's (podium 27 m, blocks and cores 46.8 m, retail wing 19.6 m) - data, not verified. Estimates: the drum glass reaching
// down the curved west end, the crown ring (3.5 m out), the cores rising 3.6 m above the blocks, the stair cylinders at the cores' outer
// ends (satellite), the east block's roof skylight, the roof-garden pavilions' sizes and positions. No logos or text.
// Night: lit office windows, the crown ring lit cool white.
{
const C0 = pcen(D.sp.B[1].r), L = PD('sp', C0);
const OUT = L[1].r, WB = L[2].r, EB = L[3].r, CORES = [L[4].r, L[5].r, L[6].r, L[7].r], RW = L[8].r;
K50('sgsingpost', '新加坡邮政中心', 'SingPost Centre', D.sp.A, C0, {r:rOf([OUT, RW]) + 6, h:52, lt:{m:1, c:'#eef4ff', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const MET = {c:'#c6d1d7', m:0, lk:0.75}, GLB = GLs('#2f5f8f', 3.4, 2.2), GLP = GLs('#3d5868', 4.5, 2.6),
    CROWN = {c:'#e3e8ea', m:0, lk:0.8, glow:'#dfefff', gk:0.6}, STEEL = {c:'#8e979c', m:0, lk:0.7},
    GLR = {c:'#7f9aa8', m:0, lk:0.9, glow:'#fff1d8', gk:0.35}, RF = ROOF50, MET2 = STEEL, RIB = CROWN;
  const YP = 27, YT = 46.8, YC = 50.4;
  // ---- podium (whole outline, silver metal, glass ribbons, shopfront) ----
  foundP(B.p(FOUND50), OUT); lobby50(B, OUT, 0.3, 5.5, 0.8); capDn(B.p(MET), offP(OUT, 0.8), 5.5);
  wallP(B.p(MET), OUT, 5.5, YP); capP(B.p(RF), OUT, YP);
  for (let y = 8.5; y < YP - 2; y += 4.5) bandAtP(B.p(GLP), OUT, y, 2.1, 0.05);
  finsP(B.p(MET2), OUT, 5.5, YP, 9, 0.5, 0.45);
  // ---- west block: blue glass, silver ribbons every two floors, rounded ends; the curved west end a glass drum from 9 m up ----
  const isArc = p => p[0] < pcen(WB)[0] - 44 || p[0] > pcen(WB)[0] + 30;
  wallP(B.p(GLB), WB, YP, YT); capP(B.p(RF), WB, YT);
  for (let y = YP + 3.4; y < YT - 0.5; y += 6.8) bandAtP(B.p(RIB), WB, y, 0.9, 0.18);
  facadeP(B, WB, YP, YT, {mul:STEEL, bay:3.2, fd:0.15, fw:0.05, fh:3.4, bands:false});
  { const E = edgesF(WB).filter(e => isArc(e.a) && isArc(e.b) && pcen(WB)[0] - 44 > e.a[0]);
    for (const e of E){ shapeP(B.p(GLB), rectO(0, e.L, 9, YP), e.F, 0.35); for (let y = 12.4; y < YP; y += 6.8) shapeP(B.p(RIB), rectO(0, e.L, y, y + 0.9), e.F, 0.5); } }
  // crown halo on both curved ends: a ring 3.5 m out with radial fins
  for (const e of edgesF(WB)){ if (!(isArc(e.a) && isArc(e.b))) continue;
    const n = Math.max(1, Math.round(e.L/3.2));
    for (let k = 0; k <= n; k++){ const p = e.F(k*e.L/n, 0, 0), q = e.F(k*e.L/n, 0, 3.5); segP(B.p(CROWN), [p[0], YT - 1.5, p[2]], [q[0], YT + 2.6, q[2]], 0.14, 4); segP(B.p(CROWN), [p[0], YT + 0.4, p[2]], [q[0], YT + 2.6, q[2]], 0.1, 4); }
    shapeP(B.p(CROWN), rectO(0, e.L, YT + 2.2, YT + 3.0), e.F, 3.5); quadP(B.p(CROWN), e.F(0, YT + 3.0, 3.5), e.F(e.L, YT + 3.0, 3.5), e.F(e.L, YT + 3.0, 0), e.F(0, YT + 3.0, 0)); }
  wallP(B.p(MET), offP(WB, -0.1), YT, YT + 1.2);
  plantP(B, scP(WB, 0.55), YT, 0.3, 2.6);
  // ---- east block: silver frame, glass, rounded glass-fin ends, a long glazed skylight on the roof ----
  wallP(B.p(GLB), EB, YP, YT); capP(B.p(RF), EB, YT);
  for (let y = YP + 3.4; y < YT - 0.5; y += 3.4) bandAtP(B.p(MET), EB, y, 0.7, 0.1);
  finsP(B.p(RIB), EB, YP, YT + 1.5, 2.4, 0.9, 0.18, e => { const m = [(e.a[0] + e.b[0])/2, (e.a[1] + e.b[1])/2]; return Math.abs(m[0] - pcen(EB)[0]) < 30; });
  wallP(B.p(MET), offP(EB, -0.1), YT, YT + 1.2);
  { const Y = obb50(EB), f = Y.f, u0 = Y.u0 + 14, u1 = Y.u1 - 14, v0 = Y.v0 + 8, v1 = Y.v1 - 8;
    for (let u = u0; u < u1 - 0.1; u += 5){ const a = f(u, YT + 0.4, v0), b = f(Math.min(u1, u + 5), YT + 0.4, v0), c = f(Math.min(u1, u + 5), YT + 0.4, v1), d = f(u, YT + 0.4, v1), m1 = f(u, YT + 3.2, (v0 + v1)/2), m2 = f(Math.min(u1, u + 5), YT + 3.2, (v0 + v1)/2);
      quadP(B.p(GLR), a, b, m2, m1); quadP(B.p(GLR), d, m1, m2, c); }
    for (let u = u0; u <= u1 + 0.01; u += 5) segP(B.p(STEEL), f(u, YT + 0.4, v0), f(u, YT + 3.2, (v0 + v1)/2), 0.12, 4), segP(B.p(STEEL), f(u, YT + 0.4, v1), f(u, YT + 3.2, (v0 + v1)/2), 0.12, 4); }
  // ---- four silver service cores, each with a round stair tower banded by rings at its outer end ----
  const cO = pcen(OUT);
  for (const Q of CORES){
    wallP(B.p(MET), Q, YP, YC); capP(B.p(RF), Q, YC); finsP(B.p(MET2), Q, YP, YC, 2.5, 0.35, 0.3);
    for (const e of edgesF(Q)) if (e.L < 14) for (let y = YP + 2; y < YC; y += 3.4) shapeP(B.p(GLP), rectO(e.L*0.3, e.L*0.7, y, y + 1.6), e.F, 0.05);
    // outer short edge = the one farthest from the building centre
    let best = null, bd = -1; for (const e of edgesF(Q)){ if (e.L > 14) continue; const m = [(e.a[0] + e.b[0])/2, (e.a[1] + e.b[1])/2], d = Math.hypot(m[0] - cO[0], m[1] - cO[1]); if (d > bd){ bd = d; best = e; } }
    const c = best.F(best.L/2, 0, 2.6), rr = 2.9;
    latheP(B.p(MET), [[rr - 0.4, YP - 6], [rr - 0.4, YC - 2]], c[0], c[2], 16);
    for (let y = YP - 5; y < YC - 2.5; y += 1.7) latheP(B.p(RIB), [[rr, y], [rr, y + 0.75], [rr - 0.4, y + 0.75]], c[0], c[2], 16);
    latheP(B.p(MET), [[rr + 0.1, YC - 2], [rr + 0.1, YC - 0.6], [rr*0.6, YC + 0.4], [0.01, YC + 0.5]], c[0], c[2], 16);
  }
  // ---- 2017 retail wing (west): glass and steel, exposed steel girders, roof garden with two pavilions and trees ----
  { const YR = 19.6; foundP(B.p(FOUND50), RW); wallP(B.p(GLP), RW, 0.3, YR); capP(B.p(RF), RW, YR);
    finsP(B.p(STEEL), RW, 0.3, YR + 1.2, 6, 0.7, 0.45); for (let y = 5.2; y < YR; y += 4.8) bandAtP(B.p(STEEL), RW, y, 0.6, 0.25);
    wallP(B.p(STEEL), offP(RW, -0.1), YR, YR + 1.2);
    capP(B.p(GRN50), offP(RW, 3), YR + 0.15);
    const c = pcen(RW); for (const [dx, dz] of [[-12, 4], [10, -6]]){ const Q = rectA(c[0] + dx, c[1] + dz, 6, 4, 0.2); wallP(B.p(GLP), Q, YR, YR + 4); capP(B.p(MET), offP(Q, -1.2), YR + 4.2); wallP(B.p(MET), offP(Q, -1.2), YR + 4, YR + 4.4); }
    for (const [x, z] of alongP(offP(RW, 5), 9)) if (R() < 0.7) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, YR + 0.2, z, 0.7, R); }
  plainX(B, 'sp', C0);
  B.flush(g); return g; }});
}
// ================= Church of the Holy Family, 6 Chapel Road / East Coast Road, Katong (sgholyfamily, hero; place of worship) =================
// Verified: the present church was rebuilt from December 1997 and consecrated on 26 December 1999 (NLB Infopedia, Wikipedia); a modern
// four-storey concrete building (OSM: 5 levels) with the church hall on the second and third storeys (about 2,400 seated), a car park
// under it, the kindergarten and function rooms on the top storey and a columbarium in the basement; its roof is shaped to simulate hands
// in prayer pointing toward heaven (Wikipedia); a white-painted, square-based building (waymarking.com). Interior photos (Wikimedia
// Commons) show tall narrow louvred windows. Plan: OSM w187944713 (L-shaped: the hall wing along East Coast Road and a wing running
// south-west). Estimates: the eaves height (the app's 17.7 m), the roof read as two curved shells meeting at a ridge that rises towards the
// north-west end (the satellite view shows a white curved roof sweeping up there), ridge heights (25-33 m), window rhythm, the open car
// park storey. No cross or text is modelled (not verified from exterior photos). No figures.
// Night: warm floodlight on the white walls, the louvred windows glowing.
{
const C0 = pcen(D.hf.B[0].r), [M] = PD('hf', C0), P = M.r;
K50('sgholyfamily', '圣家堂', 'Church of the Holy Family', D.hf.A, C0, {r:rOf([P]) + 3, h:34, lt:{m:0, c:'#fff1dc', k:0.45, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WH = STs('#f2f0ea', 0.6), WH2 = STs('#dcd9d1', 0.5), RFs = {c:'#e9ebea', m:0, lk:0.75}, RFu = STs('#c9cbc9', 0.5),
    WIN = {c:'#4a5a62', m:0, lk:0.6, glow:'#ffd9a0', gk:0.7}, COL = STs('#e6e3db', 0.5), DK = STs('#5d6266', 0.3);
  const YE = 17.7, Y1 = 5.0;
  // the hall wing: longest edge of the plan and its frame (u along the wing from the north-west end, v across)
  let bi = 0, bl = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > bl){ bl = l; bi = i; } }
  const ang = edgeAng(P, bi);
  // hall wing rectangle = the part of P within the wing's width from the long edge
  const X = uvBox([P], P[bi][0], P[bi][1], ang), f = X.f;
  const vIn = f.L(...pcen(P))[1] > 0 ? 1 : -1, WW = 19.3;
  const HW = [f.P(0, 0), f.P(bl, 0), f.P(bl, vIn*WW), f.P(0, vIn*WW)];
  // ---- base: car-park storey open on columns (inset glazed core), white upper storeys with louvred slit windows ----
  foundP(B.p(FOUND50), P); capP(B.p(WH2), P, 0.3);
  wallP(B.p(DK), offP(P, 4), 0.3, Y1); capDn(B.p(WH), P, Y1);
  for (const [x, z] of alongP(offP(P, 0.8), 7.5)) boxP(B.p(COL), 0.8, Y1 - 0.3, 0.8, x, 0.3, z);
  wallP(B.p(WH), P, Y1, YE); capP(B.p(RFu), P, YE);
  for (const e of edgesF(P)){ if (e.L < 6) continue; const n = Math.max(1, Math.round(e.L/4.2));
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(WIN), rectO(u - 0.45, u + 0.45, Y1 + 1.2, YE - 1.6), e.F, 0.05);
      for (let y = Y1 + 1.6; y < YE - 1.8; y += 0.7) shapeP(B.p(WH2), rectO(u - 0.5, u + 0.5, y, y + 0.12), e.F, 0.1); }
    shapeP(B.p(WH2), rectO(0, e.L, YE - 0.6, YE), e.F, 0.15); }
  wallP(B.p(WH), offP(P, -0.1), YE, YE + 1.0);
  // ---- the praying-hands roof over the hall wing: two curved shells rising from the long eaves to a ridge that climbs to the north-west ----
  { const n = 14, m = 8, hR = u => lerp(33, 25, Math.pow(Math.min(1, Math.max(0, u/bl)), 0.8)), eav = 1.2;
    const S = (side, i, j) => { const u = -0.8 + (bl + 1.6)*i/n, t = j/m, v0 = side < 0 ? -eav : WW + eav, vm = WW/2;
      const v = lerp(v0, vm, t), y = YE + 0.6 + (hR(u) - YE - 0.6)*Math.pow(t, 1.8); return f(u, y, v*vIn); };
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) for (let j = 0; j < m; j++){ const a = S(side, i, j), b = S(side, i + 1, j), c = S(side, i + 1, j + 1), d = S(side, i, j + 1);
      quadP(B.p(RFs), a, b, c, d); const dn = p => [p[0], p[1] - 0.35, p[2]]; quadP(B.p(RFu), dn(a), dn(d), dn(c), dn(b)); }
    // gable ends: white walls filling the shell profile, with a tall glazed slot at the north-west end
    for (const ui of [0, n]){ const L0 = []; for (let j = 0; j <= m; j++) L0.push(S(-1, ui, j)); for (let j = m; j >= 0; j--) L0.push(S(1, ui, j));
      for (let j = 1; j < L0.length - 1; j++) triP(B.p(WH), L0[0], L0[j], L0[j + 1]); }
    const u0 = -0.9, top = hR(0); shapeP(B.p(WIN), rectO(WW/2 - 1.1, WW/2 + 1.1, YE + 1.0, top - 3.0), (u, v, w) => f(u0 - (w || 0), v, u*vIn), 0.05);
    segP(B.p(WH2), f(-0.8, hR(0) + 0.2, WW/2*vIn), f(bl + 0.8, hR(bl) + 0.2, WW/2*vIn), 0.35, 6); }
  // the south-west wing: flat roof with a low parapet and rooftop plant
  { const SW = [P[4], P[5], P[6], P[7]], c = pcen(SW); blkP(B, rectA(c[0], c[1], 5, 3, edgeAng(SW, 0)), YE, YE + 2.4, MECH50, ROOF50); }
  B.flush(g); return g; }});
}
// ================= Loyang Tua Pek Kong Temple, 20 Loyang Way (sgloyangtpk, hero; place of worship) =================
// Verified: a multi-faith temple - Taoist main hall with Tua Pek Kong, Buddhist, Hindu and Datuk Kong sections, the Datuk Kong keramat in an
// onion-dome structure; at 20 Loyang Way since August 2007 (Roots.sg NHB, Wikipedia). The Roots.sg photo shows, under a large steel-framed
// open canopy, the main hall front: a golden-ochre tiled roof with upswept eave corners and a richly ornamented ridge, dark carved stone
// dragon columns and red columns, gilded carved panels and red doors; beside it a golden Hindu shrine tower and a small golden onion dome.
// Plan: OSM w454001453 (the hall, "Loyang Tua Pek Kong Temple") and w454001424 (building=temple: the forecourt canopy, its roof seen green
// from the air). The shrine tower and the dome stand on the hall's south side (satellite view: two gilded structures there; no footprint
// in the data). Estimates: hall eaves 6.2 m and ridge 10.7 m (the app's top), canopy roof 7-8.3 m, the shrine tower (5 m square, 9.5 m
// high) and the dome (3.4 m across) and their positions, column counts. No figures, no deity images, no script.
// Night: warm floodlight with the hall front glowing.
{
const C0 = pcen(D.ltpk.B[0].r), L = PD('ltpk', C0), H = L[0].r, CN = L[1].r;
const sh = p => [p[0] - C0[0], p[1] - C0[1]];
K50('sgloyangtpk', '洛阳大伯公宫', 'Loyang Tua Pek Kong Temple', D.ltpk.A, C0, {r:rOf([H, CN, rectA(...sh([-11.5, 26.5]), 3.5, 3.5, 0)]) + 3, h:12, lt:{m:0, c:'#ffe2b0', k:0.55, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const GOLD = {c:'#d4a23a', m:0, lk:0.85, glow:'#ffcf70', gk:0.35}, OCH = STs('#c8963e', 0.55), RED = STs('#a3241c', 0.4), STN = STs('#45403b', 0.35),
    WALL = STs('#e6dccb', 0.45), PAVE = STs('#b9b2a6', 0.4), STEEL = {c:'#8d969a', m:0, lk:0.6}, CANR = {c:'#6f9a83', m:0, lk:0.6, ds:true}, DOORS = {c:'#8e1f17', m:0, lk:0.5, glow:'#ffb060', gk:0.5}, LANT = {c:'#d6281e', m:0, lk:0.6, glow:'#ff5a30', gk:0.9};
  // ---- main hall: frame along its long south-west front (u along the front, v inwards) ----
  let fi = 0, fl = 0; for (let i = 0; i < H.length; i++){ const a = H[i], b = H[(i + 1) % H.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > fl){ fl = l; fi = i; } }
  const ang = edgeAng(H, fi), X = uvBox([H], 0, 0, ang), f = X.f, cen = pcen(H), cv = f.L(...cen)[1];
  const dirV = cv > (X.v0 + X.v1)/2 ? 1 : -1;     // not used for geometry; front = the long edge farthest from the canopy is the back
  const cc = pcen(CN), vc = f.L(...cc)[1], front = vc < cv ? X.v0 : X.v1, back = vc < cv ? X.v1 : X.v0, sv = Math.sign(back - front);
  const u0 = X.u0, u1 = X.u1, um = (u0 + u1)/2;
  foundP(B.p(FOUND50), H); capP(B.p(PAVE), offP(H, -0.6), 0.6); wallP(B.p(PAVE), offP(H, -0.6), 0.3, 0.6);
  // walls set back 3 m behind a front colonnade
  const fv = front + sv*3.0, Wq = rectF(f, u0 + 0.6, u1 - 0.6, Math.min(fv, back - sv*0.6), Math.max(fv, back - sv*0.6));
  wallP(B.p(RED), Wq, 0.6, 6.2); capP(B.p(OCH), Wq, 6.2);
  // gilded carved frieze and doors on the front wall
  const Ff = (u, v, w) => f(u, v, fv - sv*(w || 0));
  shapeP(B.p(GOLD), rectO(u0 + 1, u1 - 1, 4.4, 6.0), Ff, 0.06);
  for (const du of [-7, 0, 7]) shapeP(B.p(DOORS), rectO(um + du - 1.6, um + du + 1.6, 0.6, 3.9), Ff, 0.05);
  for (const du of [-11, -3.5, 3.5, 11]) shapeP(B.p(GOLD), rectO(um + du - 1.3, um + du + 1.3, 1.4, 3.6), Ff, 0.05);
  // colonnade: stone dragon columns in the middle bays, red columns outside, on a stepped plinth
  const cols = [-12.6, -8.2, -3.2, 3.2, 8.2, 12.6];
  for (const du of cols){ const p = f(um + du, 0, front + sv*0.9), dragon = Math.abs(du) < 5;
    latheP(B.p(STN), [[0.55, 0.6], [0.55, 1.0], [0.38, 1.1]], p[0], p[2], 8);
    latheP(B.p(dragon ? STN : RED), [[0.36, 1.1], [0.36, 5.9]], p[0], p[2], 10);
    if (dragon) for (let y = 1.4; y < 5.8; y += 0.55) latheP(B.p(STN), [[0.36, y], [0.47, y + 0.18], [0.36, y + 0.36]], p[0], p[2], 8, y*1.7); }
  // red lanterns hung along the front eave (photo)
  for (const du of [-10.4, -5.7, 5.7, 10.4]){ const p = f(um + du, 0, front + sv*0.9); segP(B.p(STN), [p[0], 5.0, p[2]], [p[0], 5.9, p[2]], 0.03, 3); latheP(B.p(LANT), [[0.05, 4.1], [0.45, 4.3], [0.55, 4.6], [0.45, 4.9], [0.05, 5.05]], p[0], p[2], 10); }
  bxF(B.p(GOLD), f, u0 + 0.3, u1 - 0.3, 5.9, 6.4, Math.min(front + sv*0.3, front + sv*1.6), Math.max(front + sv*0.3, front + sv*1.6));
  // ---- roof: hip-and-gable, golden-ochre tiles, upswept corners, ornamented ridge with a central crest ----
  const rc = f(um, 0, (front + back)/2), a0 = (u1 - u0)/2 + 1.0, b0 = Math.abs(back - front)/2 + 1.0;
  roofP(B.p(OCH), rc[0], rc[2], a0, b0, a0*0.55, 0, 6.3, 3.9, {ry:-ang, lift:0.9, pw:1.5, gab:0.62, gcol:B.p(RED), fas:0.35, fo:B.p(GOLD), hips:B.p(GOLD), ridge:B.p(GOLD), rr:0.32, n:7, nt:6});
  // the front eave sits above the lanterns
  { const y = 10.45; for (const s of [-1, 1]){ const p = f(um + s*a0*0.55, 0, (front + back)/2); chiweiP(B.p(GOLD), p[0], y, p[2], ang + (s > 0 ? 0 : PI), 1.4); }
    const p = f(um, 0, (front + back)/2); latheP(B.p(GOLD), [[0.01, y], [0.9, y + 0.3], [1.0, y + 1.1], [0.6, y + 1.7], [0.01, y + 1.9]], p[0], p[2], 10);
    for (const du of [-4.5, 4.5]){ const q = f(um + du, 0, (front + back)/2); latheP(B.p(GOLD), [[0.25, y], [0.35, y + 0.6], [0.05, y + 1.2]], q[0], q[2], 6); } }
  // ---- the forecourt canopy: steel columns and trusses, low-pitched green-tinted roof ----
  { const Y = obb50(CN), fc = Y.f, n = 4;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++){ if (i > 0 && i < n && j > 0 && j < n) continue; const p = fc.P(lerp(Y.u0 + 0.6, Y.u1 - 0.6, i/n), lerp(Y.v0 + 0.6, Y.v1 - 0.6, j/n)); segP(B.p(STEEL), [p[0], 0.3, p[1]], [p[0], 7.0, p[1]], 0.18, 6); }
    for (let i = 0; i <= n; i++){ const ua = lerp(Y.u0 + 0.6, Y.u1 - 0.6, i/n); trussP(B.p(STEEL), fc.P(ua, Y.v0 + 0.6), fc.P(ua, Y.v1 - 0.6), 6.0, 6.7, 2.5, 0.08); }
    hipF(B.p(CANR), fc, Y.u0, Y.u1, Y.v0, Y.v1, 7.05, 1.2, 0.6, true);
    capP(B.p(PAVE), CN, 0.35); }
  // ---- golden Hindu shrine tower (tiers of cornices and miniature pavilion blocks, barrel top, finials) and the onion-dome shrine ----
  { const p = sh([-11.5, 26.5]); bxF(B.p(WALL), frame(p[0], p[1], ang), -2.5, 2.5, 0.3, 2.2, -2.5, 2.5); gopuram50(B, p[0], p[1], 2.3, 2.3, 2.2, 7.3, 5, ang, GOLD, GOLD, GOLD); }
  { const p = sh([0.5, 20]); bxF(B.p(WALL), frame(p[0], p[1], ang), -1.9, 1.9, 0.3, 3.0, -1.9, 1.9); bxF(B.p(GOLD), frame(p[0], p[1], ang), -2.1, 2.1, 3.0, 3.4, -2.1, 2.1);
    domeP(B.p(GOLD), B.p(GOLD), p[0], p[1], 1.7, 3.4, 1.45); }
  B.flush(g); return g; }});
}
// ================= Wisma Geylang Serai, 1 Engku Aman Turn (sgwismags, hero) =================
// Verified: civic and cultural centre of the People's Association, completed 2018, by Design-Environment Group Architects (Chan Seng Kee):
// massing likened to a ketupat and interwoven serai leaves, hovering masses with cut-away windows, two-tiered pitched-roofed serambi on the
// upper levels fronted by latticed doors, inclined "stilts" running down in front of the lower storeys, elements of the Malay house and the
// shophouse, a public plaza at the junction (archnet.org); its double-pitched roofs recall the traditional Malay kampung house (Time Out);
// it houses the Geylang Serai Community Club with badminton courts. Plan: OSM w427563005 "Wisma Geylang Serai". Roof layout from the
// satellite view: four large gabled roofs along the north side and five narrower gabled serambi along the south side, all with ridges
// running across the building, flat planted terraces between them. Estimates: all heights (body 9 m; north halls' eaves 15 m and ridges
// 21 m; serambi lower tier at 10.2-11.6 m, upper eaves 13.6 m, ridges 18.2 m), roof positions and sizes (measured on the satellite view), the
// lattice pattern, the stilt spacing, colours (dark grey roofs from the satellite; timber-toned lattice and light walls).
// Night: warm light behind the lattice screens, lit windows.
{
const C0 = pcen(D.wgs.B[0].r), [M] = PD('wgs', C0), P = M.r;
const sh = p => [p[0] - C0[0], p[1] - C0[1]], A = -0.177;
const NR = [[-46.8, -7.8, 15, 31], [-13.3, -12.5, 20, 31], [21.0, -19.5, 14, 30], [41.3, -23.7, 20, 26]];
const SR = [[-42.4, 23.4, 11, 25], [-27.3, 21.8, 8, 22], [-12.2, 17.9, 12, 20], [6.6, 14.8, 9, 20], [25.3, 10.9, 12, 19]];
K50('sgwismags', '芽笼士乃文化馆', 'Wisma Geylang Serai', D.wgs.A, C0, {r:rOf([P]) + 4, h:22, lt:{m:1, c:'#ffe7c4', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const WL = STs('#e9e4d8', 0.5), WL2 = STs('#c9c2b3', 0.45), RF = STs('#4e5357', 0.35), RF2 = STs('#62676b', 0.35), TMB = {c:'#a0723f', m:0, lk:0.45, glow:'#ffcf8a', gk:0.45},
    GL = GLs('#3d4c55', 4.2, 2.6), COLc = STs('#d8d3c8', 0.5);
  const YB = 9;
  // ---- body: three storeys over the whole plan, recessed glazed ground floor, planted roof terraces ----
  foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 4.5, 1.2); capDn(B.p(WL), offP(P, 1.2), 4.5);
  wallP(B.p(WL), P, 4.5, YB); capP(B.p(GRN50), offP(P, 0.6), YB + 0.05); capP(B.p(ROOF50), P, YB); wallP(B.p(WL2), offP(P, -0.1), YB, YB + 1.1);
  bandAtP(B.p(GL), P, 5.6, 2.2, 0.05);
  // ---- north halls: gabled roofs over raised blocks (cut-away windows) ----
  for (const [x, z, w, d] of NR){ const c = sh([x, z]), f = frame(c[0], c[1], A + HP), Q = rectF(f, -d/2, d/2, -w/2, w/2);
    wallP(B.p(WL), Q, YB, 15); capP(B.p(ROOF50), Q, 15);
    for (const e of edgesF(Q)){ if (e.L < 8) continue; for (let u = 2; u < e.L - 3; u += 4.5) shapeP(B.p(GL), rectO(u, u + 2.6, YB + 1.4, 14), e.F, 0.05); }
    hipF(B.p(RF), f, -d/2, d/2, -w/2, w/2, 15, 6, 1.0, true);
    shapeP(B.p(TMB), [[-w/2 + 1.5, 15.3], [w/2 - 1.5, 15.3], [0, 20.2]], (u, v, ww) => f(d/2 + 0.9 + (ww || 0), v, u), 0.05); }
  // ---- south serambi: two-tier pitched roofs, latticed gable fronts, inclined stilts down to the ground ----
  for (const [x, z, w, d] of SR){ const c = sh([x, z]), f = frame(c[0], c[1], A + HP), Q = rectF(f, -d/2, d/2, -w/2, w/2);
    // lower tier: a skirt roof round the serambi box just above the body's roof line; the serambi box a full storey above it
    hipF(B.p(RF2), f, -d/2 - 1.4, d/2 + 1.4, -w/2 - 1.4, w/2 + 1.4, YB + 1.2, 1.4, 0, false);
    wallP(B.p(WL2), Q, YB, 13.6); capP(B.p(ROOF50), Q, 13.6);
    hipF(B.p(RF), f, -d/2, d/2, -w/2, w/2, 13.6, 4.6, 0.9, true);
    // latticed doors on the south (outer) end and along the sides: a timber grid over glass
    const Fs = (u, v, ww) => f(d/2 + (ww || 0), v, u);
    shapeP(B.p(GL), rectO(-w/2 + 0.5, w/2 - 0.5, YB + 2.7, 13.3), Fs, 0.05);
    for (let u = -w/2 + 0.5; u <= w/2 - 0.45; u += 0.6) shapeP(B.p(TMB), rectO(u - 0.07, u + 0.07, YB + 2.7, 13.3), Fs, 0.12);
    for (let v = YB + 2.7; v <= 13.35; v += 0.6) shapeP(B.p(TMB), rectO(-w/2 + 0.5, w/2 - 0.5, v - 0.05, v + 0.05), Fs, 0.12);
    for (const sd of [-1, 1]){ const Fd = (u, v, ww) => f(u, v, sd*(w/2 + (ww || 0))); for (let u = -d/2 + 2; u < d/2 - 2; u += 3.2){ shapeP(B.p(GL), rectO(u, u + 2.2, YB + 2.9, 13.0), Fd, 0.05); for (let k = 1; k < 4; k++) shapeP(B.p(TMB), rectO(u + k*0.55 - 0.05, u + k*0.55 + 0.05, YB + 2.9, 13.0), Fd, 0.1); } }
    shapeP(B.p(TMB), [[-w/2 + 1.0, 13.9], [w/2 - 1.0, 13.9], [0, 17.6]], Fs, 0.95);
    // inclined stilts: pairs leaning out from the serambi floor to the ground in front of the lower storeys
    for (const s of [-1, 1]){ const top = f(d/2 - 0.3, YB, s*(w/2 - 0.8)), bot = f(d/2 + 2.4, 0.3, s*(w/2 + 0.4)); segP(B.p(COLc), bot, top, 0.3, 6); const mid = f(d/2 + 0.4, YB*0.62, s*(w/2 - 0.1)); segP(B.p(COLc), mid, f(d/2 - 0.2, YB*0.62, s*(w/2 - 0.8)), 0.16, 4); } }
  // rooftop trees on the terraces between the roofs
  for (const [x, z] of alongP(offP(P, 5), 10)) if (R() < 0.35) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, YB + 0.1, z, 0.55, R);
  plainX(B, 'wgs', C0);
  B.flush(g); return g; }});
}
// ================= Katong, Joo Chiat, Marine Parade and Paya Lebar (medium detail) =================

// ---- Parkway Parade, 80 Marine Parade Road (sgparkway): OSM w44121572 "Parkway Parade" with the app's parts - the mall podium w561552045
// (0-23.7 m) and the office tower w561552049 (23.1-79.8 m) at its north-west corner; two raised link pieces (4.2-23.7 m). Heights are the
// app's (data, not verified). Estimates: facade rhythm and colours (light podium with glass ribbons, tower in dark glass with light
// spandrels), roof plant. Night: lit windows.
{
const C0 = pcen(D.pk.B[0].r), [M] = PD('pk', C0), POD = PO(M.p, 'w561552045'), TW = PO(M.p, 'w561552049'), LK = M.p.filter(q => q.o === '-');
K50('sgparkway', '百汇广场', 'Parkway Parade', D.pk.A, C0, {r:rOf([M.r]) + 3, h:83, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e3ded2', 0.5), W2 = STs('#a9a49a', 0.45), GL = GLs('#3e5664', 4.6, 2.6), GLt = GLs('#2f4552', 3.6, 2.4), FR = STs('#d8dbd8', 0.55);
  mall50(B, POD.r, 0, 23.7, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.4, par:1.0, fb:8});
  plantP(B, scP(POD.r, 0.5), 23.7, 0.4, 3);
  for (const q of LK) raisedP(B, q.r, q.b, q.t, W, ROOF50);
  capDn(B.p(W), TW.r, 23.1); tw50(B, TW.r, 23.7, 79.8, {sty:'rib', gl:GLt, fr:FR, mul:FR, fh:3.6, bay:3.2, sh:1.1});
  wallP(B.p(FR), offP(TW.r, -0.1), 79.8, 81.4); plantP(B, TW.r, 79.8, 0.4, 3); lavP(B.p(LAV50), [TW.r[0], TW.r[4]], 83);
  plainX(B, 'pk', C0);
  B.flush(g); return g; }});
}

// ---- i12 Katong, 112 East Coast Road (sgi12katong): OSM w44121574 "i12 Katong" with the app's parts (mall body w561552015 0-13.8 m, upper
// block w561552014 13.2-20.4 m, a raised piece 4.2-13.8 m). Heights: data. Estimates: glass ribbon facade with vertical fins, light grey
// cladding, rooftop plant and solar rows (the satellite view shows a roof covered in panels). Night: lit windows.
{
const C0 = pcen(D.i12.B[0].r), [M] = PD('i12', C0), BODY = PO(M.p, 'w561552015'), UP = PO(M.p, 'w561552014'), RS = M.p.filter(q => q.o === '-');
K50('sgi12katong', 'i12 Katong', 'i12 Katong', D.i12.A, C0, {r:rOf([M.r]) + 3, h:22, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#dcdcd8', 0.5), W2 = STs('#7f878b', 0.45), GL = GLs('#3b5563', 4.4, 2.6);
  mall50(B, BODY.r, 0, 13.8, {wall:W, wall2:W2, gl:GL, fh:4.4, gk:0.45, par:0.8, fb:4});
  capDn(B.p(W), UP.r, 13.2); wallP(B.p(W2), UP.r, 13.8, 20.4); capP(B.p(ROOF50), UP.r, 20.4); bandAtP(B.p(GL), UP.r, 15, 3.6, 0.05); finsP(B.p(W), UP.r, 13.8, 20.4, 3.5, 0.5, 0.3);
  solarP(B.p({c:'#3a4656', m:0, lk:0.7}), UP.r, 20.4, edgeAng(UP.r, 0), 2.6, 1.8, 1.5);
  for (const q of RS) raisedP(B, q.r, q.b, q.t, W, ROOF50);
  B.flush(g); return g; }});
}

// ---- Katong Antique House, 208 East Coast Road (sgkatongac): OSM w561551904 (addr:housenumber 208 East Coast Road, the museum's address in
// OSM n10992282619 "Katong Antique House"); a two-storey Peranakan shophouse in the terrace 204-220 East Coast Road. Estimates: the facade
// (five-foot way arcade, two upper windows with shutters, pilasters, cornice), the pastel colour, the clay-tile roof pitched along the
// terrace, the 7 m eaves (app height). Night: warm floodlight.
{
const C0 = pcen(D.kah.B[0].r), [M] = PD('kah', C0), P = M.r;
const road = [[-11, 23], [29, -2]].map(p => [p[0] - C0[0], p[1] - C0[1]]);
K50('sgkatongac', '加东古董屋', 'Katong Antique House', D.kah.A, C0, {r:rOf([P]) + 2, h:10, lt:{m:0, c:'#ffe2b8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const FAC = STs('#cfe0d2', 0.5), TRIM = STs('#f4f1e8', 0.55), TILE = STs('#b4553a', 0.35), SHUT = STs('#3f6b57', 0.4), WIN = {c:'#4b3a2e', m:0, lk:0.4, glow:'#ffcf90', gk:0.5}, SIDE = STs('#e8e2d4', 0.45);
  // front = the edge whose midpoint is nearest East Coast Road
  const E = edgesF(P), dl = p => { const [a, b] = road, L = Math.hypot(b[0] - a[0], b[1] - a[1]); return Math.abs((b[0] - a[0])*(a[1] - p[1]) - (a[0] - p[0])*(b[1] - a[1]))/L; };
  let fe = E[0]; for (const e of E){ const m = [(e.a[0] + e.b[0])/2, (e.a[1] + e.b[1])/2]; if (dl(m) < dl([(fe.a[0] + fe.b[0])/2, (fe.a[1] + fe.b[1])/2])) fe = e; }
  foundP(B.p(FOUND50), P); wallP(B.p(SIDE), P, 0.3, 7.0);
  const F = fe.F, Lw = fe.L;
  // five-foot way: arcade piers in front of a recessed shopfront
  shapeP(B.p(WIN), rectO(1.0, Lw - 1.0, 0.3, 3.0), F, -1.8);
  for (const u of [0.35, Lw - 0.35]) slabP(B.p(FAC), rectO(u - 0.35, u + 0.35, 0.3, 3.6), F, -2.0, 0.05);
  shapeP(B.p(FAC), rectO(0, Lw, 3.0, 7.0), F, 0.04); quadP(B.p(TRIM), F(0, 3.0, 0), F(Lw, 3.0, 0), F(Lw, 3.0, -2.0), F(0, 3.0, -2.0));
  for (const k of [0.3, 0.7]){ const u = Lw*k; shapeP(B.p(WIN), rectO(u - 0.6, u + 0.6, 3.9, 6.0), F, 0.08); for (const s of [-1, 1]) shapeP(B.p(SHUT), rectO(u + s*0.6 - (s > 0 ? 0 : 0.5), u + s*0.6 + (s > 0 ? 0.5 : 0), 3.9, 6.0), F, 0.1); }
  for (const u of [0.15, Lw/2, Lw - 0.15]) slabP(B.p(TRIM), rectO(u - 0.15, u + 0.15, 3.0, 7.0), F, 0.04, 0.2);
  slabP(B.p(TRIM), rectO(-0.1, Lw + 0.1, 6.6, 7.2), F, 0.04, 0.35); slabP(B.p(TRIM), rectO(-0.1, Lw + 0.1, 3.4, 3.65), F, 0.04, 0.25);
  // clay-tile roof pitched to front and back (ridge along the terrace)
  const Y = uvBox([P], F(0, 0, 0)[0], F(0, 0, 0)[2], fe.ang); hipF(B.p(TILE), Y.f, Y.u0, Y.u1, Y.v0, Y.v1, 7.2, 2.2, 0, true);
  B.flush(g); return g; }});
}

// ---- Chinese Swimming Club, 21 Amber Road (sgchineseswim): OSM w334113473 inside the club's OSM land-use area w44133231 "Chinese Swimming
// Club" (the club occupies three plots with two Olympic-size pools and a baby pool, NLB Infopedia). OSM tags its parts: a concrete block
// w805199565 (4 levels, #D3D0C9, roof #C4BAB8; app 13.8 m) and a glass part w805199564 (#668587, curved west end); the two pools next to
// it are OSM w376921503 / w376921504. Estimates: the glass part's height (8 m), window rhythm, pool coping. Night: lit windows.
{
const C0 = pcen(D.csc.B[0].r), L = PD('csc', C0), M = L[0], CON = M.p[0].r, POOLS = [L[1].r, L[2].r];
K50('sgchineseswim', '中华游泳会', 'Chinese Swimming Club', D.csc.A, C0, {r:rOf([M.r].concat(POOLS)) + 3, h:15, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const CONc = STs('#d3d0c9', 0.5), RFc = STs('#c4bab8', 0.45), GLc = GLs('#668587', 3.6, 2.4), CP = STs('#ece8de', 0.5);
  // glass part: the whole outline to 8 m (the concrete block rises through it)
  foundP(B.p(FOUND50), M.r); wallP(B.p(GLc), M.r, 0.3, 8); capP(B.p(RFc), M.r, 8); bandAtP(B.p(CONc), M.r, 3.9, 0.5, 0.08); wallP(B.p(CONc), offP(M.r, -0.1), 8, 8.8);
  wallP(B.p(CONc), CON, 8, 13.8); capP(B.p(RFc), CON, 13.8); winP(B, CON, 8.6, 13.4, 3.6, 3.0, 1.8, 1.7, GLc, {minL:3}); wallP(B.p(CONc), offP(CON, -0.1), 13.8, 14.8);
  for (const Q of POOLS){ capP(B.p(WATER50), Q, 0.38); const R2 = offP(Q, -1.2); for (const e of edgesF(R2)) shapeP(B.p(CP), rectO(0, e.L, 0.3, 0.45), e.F, 0); capHoleP(B.p(CP), R2, [Q.slice().reverse()], 0.42); }
  B.flush(g); return g; }});
}

// ---- Paya Lebar Square, 60 Paya Lebar Road (sgplsquare): OSM w218269179 "Paya Lebar Square" (retail podium, 3 levels) with the office
// block w463063311 (app 0-9.9 / 9.9-43.5 m). Heights: data. Estimates: the podium height over the rest of the outline (9.9 m), the office
// curtain wall (blue-grey glass, aluminium mullions and spandrels), the planted roof. Night: lit windows.
{
const C0 = pcen(D.pls.B[0].r), [M] = PD('pls', C0), T = M.p[1].r;
K50('sgplsquare', '巴耶利峇广场', 'Paya Lebar Square', D.pls.A, C0, {r:rOf([M.r]) + 3, h:47, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d6d6d2', 0.5), W2 = STs('#8b9296', 0.45), GL = GLs('#3f5868', 4.5, 2.6), GLt = GLs('#4c6676', 3.8, 2.4), FR = STs('#c8cdcf', 0.6);
  mall50(B, M.r, 0, 9.9, {wall:W, wall2:W2, gl:GL, fh:4.5, gk:0.45, par:0.9, fb:6});
  capP(B.p(GRN50), offP(M.r, 4), 10.0);
  tw50(B, T, 9.9, 43.5, {sty:'cw', gl:GLt, fr:FR, mul:FR, band:FR, fh:3.8, bay:3.0});
  wallP(B.p(FR), offP(T, -0.1), 43.5, 45.0); plantP(B, T, 43.5, 0.35, 3);
  B.flush(g); return g; }});
}

// ---- Joo Chiat Complex, 1 Joo Chiat Road (sgjoochiatcx): OSM w201904038 "Joo Chiat Complex" (HDB shopping complex, 5 levels; app 15.3 m).
// Estimates: a two-storey shop and market podium with a dark grey low hipped roof over it (satellite view) and the upper storeys stepped
// in, facade colours, window rhythm. Night: lit windows.
{
const C0 = pcen(D.jcc.B[0].r), [M] = PD('jcc', C0), P = M.r;
K50('sgjoochiatcx', '如切坊', 'Joo Chiat Complex', D.jcc.A, C0, {r:rOf([P]) + 3, h:20, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e1d2', 0.5), W2 = STs('#b9533e', 0.4), GL = GLs('#3e4a52', 3.2, 2.0), RF = STs('#4f5559', 0.35);
  foundP(B.p(FOUND50), P); shopP(B, P, 4.6, 0.8, 4.6, 2.0, W);
  wallP(B.p(W), P, 4.9, 8.6); bandAtP(B.p(GL), P, 5.6, 2.0, 0.05); bandAtP(B.p(W2), P, 8.0, 0.6, 0.1);
  const Q = offP(P, 4); wallP(B.p(W), Q, 8.6, 15.3); capP(B.p(ROOF50), Q, 15.3); winP(B, Q, 9.0, 15.0, 3.2, 3.2, 1.6, 1.6, GL, {minL:3});
  hipLoft(B.p(RF), Q, 15.3, 3.2, Math.min(9, Math.sqrt(areaP(Q))/5), 0.8);
  { const t = []; capHoleP(t, P, [Q.slice().reverse()], 8.6); for (const v of t) B.p(RF).push(v); }
  B.flush(g); return g; }});
}

// ---- Kuan Im Tng Temple, 62 Tembeling Road (sgkuanimtng; place of worship): OSM w189211485 "Kuan Im Tng Temple" (5 levels; app 17.7 m).
// Estimates: a multi-storey temple block with cream walls, red columns on the entrance front and a Chinese hip-and-gable roof of orange
// glazed tiles on top (the satellite view shows orange tiled roofs over the building), eaves 13.5 m, ridge 18 m, the entrance side (the
// edge nearest the road to the west). No figures, no script. Night: warm floodlight.
{
const C0 = pcen(D.kit.B[0].r), [M] = PD('kit', C0), P = M.r;
K50('sgkuanimtng', '观音堂', 'Kuan Im Tng Temple', D.kit.A, C0, {r:rOf([P]) + 4, h:20, lt:{m:0, c:'#ffdcae', k:0.5, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WL = STs('#efe6d2', 0.5), RED = STs('#a8281e', 0.4), TILE = STs('#d9772e', 0.5), GOLD = {c:'#c9a04a', m:0, lk:0.8, glow:'#ffd080', gk:0.3}, WIN = {c:'#5a3a2a', m:0, lk:0.4, glow:'#ffc880', gk:0.5};
  const Y = obb50(P), f = Y.f, Q = rectF(f, Y.u0 + 1, Y.u1 - 1, Y.v0 + 1, Y.v1 - 1);
  foundP(B.p(FOUND50), P); capP(B.p(STs('#c9c0b0', 0.4)), P, 0.5); wallP(B.p(STs('#c9c0b0', 0.4)), P, 0.3, 0.5);
  wallP(B.p(WL), Q, 0.5, 13.5); capP(B.p(ROOF50), Q, 13.5);
  for (const e of edgesF(Q)){ const n = Math.max(1, Math.round(e.L/4.5)); for (let y = 1.0; y < 12.5; y += 4.2) for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(WIN), rectO(u - 0.8, u + 0.8, y + 1.0, y + 3.0), e.F, 0.05); }
    for (let y = 4.6; y < 13; y += 4.2) shapeP(B.p(RED), rectO(0, e.L, y, y + 0.4), e.F, 0.08); }
  // entrance colonnade on the west-facing long side
  const E = edgesF(Q); let fe = E[0]; for (const e of E){ const m = (e.a[0] + e.b[0])/2; if (e.L > 15 && m < (fe.a[0] + fe.b[0])/2) fe = e; }
  for (let k = 1; k < 6; k++){ const p = fe.F(k*fe.L/6, 0, 2.2); segP(B.p(RED), [p[0], 0.5, p[2]], [p[0], 4.4, p[2]], 0.3, 8); }
  { const a = fe.F(0, 4.4, 0), b = fe.F(fe.L, 4.4, 0), c = fe.F(fe.L, 4.4, 2.8), d = fe.F(0, 4.4, 2.8); quadP(B.p(TILE), a, b, [c[0], c[1] - 0.8, c[2]], [d[0], d[1] - 0.8, d[2]]); }
  const rc = f.P((Y.u0 + Y.u1)/2, (Y.v0 + Y.v1)/2), a0 = (Y.u1 - Y.u0)/2 + 0.2, b0 = (Y.v1 - Y.v0)/2 + 0.2;
  roofP(B.p(TILE), rc[0], rc[1], a0, b0, a0*0.6, 0, 13.5, 4.3, {ry:-Y.f.a, lift:1.1, pw:1.5, gab:0.65, gcol:B.p(RED), fas:0.4, fo:B.p(RED), hips:B.p(GOLD), ridge:B.p(GOLD), rr:0.3});
  for (const s of [-1, 1]){ const p = f((Y.u0 + Y.u1)/2 + s*a0*0.6, 0, (Y.v0 + Y.v1)/2); chiweiP(B.p(GOLD), p[0], 17.9, p[2], f.a + (s > 0 ? 0 : PI), 1.3); }
  B.flush(g); return g; }});
}

// ---- Masjid Kassim, 450 Changi Road (sgmasjidkassim; place of worship): OSM w306119361 "Masjid Kassim" with its parts w817798822 (west
// block, app 10.5 m), w817798820 (east, app 10.5 m) and w817798821 (east, app 7.2 m). The satellite view shows a large green ribbed dome
// over the east part (about 24 m across) and a flat-roofed block on the west. Estimates: dome size, rise (7.5 m) and rib count (14), wall
// colours (white with green trim), window arches. No script. Night: soft warm floodlight, the dome lit green-white.
{
const C0 = pcen(D.mk.B[0].r), [M] = PD('mk', C0), WB = PO(M.p, 'w817798822').r, E1 = PO(M.p, 'w817798820').r, E2 = PO(M.p, 'w817798821').r;
K50('sgmasjidkassim', '卡辛回教堂', 'Masjid Kassim', D.mk.A, C0, {r:rOf([M.r]) + 3, h:20, lt:{m:0, c:'#f0fff0', k:0.45, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB();
  const WH = STs('#f1efe8', 0.55), GR = {c:'#3f8a5a', m:0, lk:0.55, glow:'#c8ffd8', gk:0.25}, GRT = STs('#2f6e48', 0.4), WIN = {c:'#3c4a4f', m:0, lk:0.6, glow:'#ffe6b0', gk:0.5};
  for (const [Q, h] of [[WB, 10.5], [E2, 7.2], [E1, 10.5]]){ foundP(B.p(FOUND50), Q); wallP(B.p(WH), Q, 0.3, h); capP(B.p(ROOF50), Q, h); bandAtP(B.p(GRT), Q, h - 0.8, 0.5, 0.1);
    for (const e of edgesF(Q)){ if (e.L < 4) continue; const n = Math.max(1, Math.round(e.L/3.6)); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(WIN), mv(ptArch(0.7, 3.2, 5), u, 1.4), e.F, 0.05); if (h > 9) shapeP(B.p(WIN), mv(ptArch(0.6, 2.2, 5), u, 5.8), e.F, 0.05); } } }
  wallP(B.p(WH), offP(WB, -0.1), 10.5, 11.6); plantP(B, WB, 10.5, 0.35, 2.4);
  // the ribbed dome over the east part
  const c = pcen(E1.concat(E2)), r = 12, n = 14;
  latheP(B.p(WH), [[r + 0.3, 10.5], [r + 0.3, 11.4], [r, 11.4]], c[0], c[1], 28);
  for (let i = 0; i < n; i++){ const a0 = i/n*TAU, a1 = (i + 1)/n*TAU, am = (a0 + a1)/2, S = [];
    for (let j = 0; j <= 6; j++){ const t = j/6, rr = r*Math.cos(t*HP), y = 11.4 + 7.5*Math.sin(t*HP), bulge = 1 + 0.06*Math.sin(t*PI);
      S.push([[c[0] + Math.cos(a0)*rr, y, c[1] + Math.sin(a0)*rr], [c[0] + Math.cos(am)*rr*bulge, y + 0.25*Math.sin(t*PI), c[1] + Math.sin(am)*rr*bulge], [c[0] + Math.cos(a1)*rr, y, c[1] + Math.sin(a1)*rr]]); }
    sheetP(B.p(GR), S); for (let j = 0; j < 6; j++) segP(B.p(GRT), S[j][0], S[j + 1][0], 0.12, 4); }
  latheP(B.p(GRT), [[0.4, 18.8], [0.5, 19.3], [0.05, 20.4]], c[0], c[1], 8);
  B.flush(g); return g; }});
}
// ================= Bedok, Tampines, Simei, Changi and Loyang (medium detail) =================

// ---- Bedok Mall, 311 New Upper Changi Road (sgbedokmall): OSM w675585724 "Bedok Mall"; the app has the mall outline only through its tower
// parts (Bedok Residences, eight blocks from 6.6 m to 50.1-50.7 m, standing on the mall) - the towers are rebuilt from the app's own
// pieces (heights: data). Estimates: the mall podium over the whole outline at 6.6 m (the towers' base in the data), its facade (glass
// ribbons, light cladding), the residential facade rhythm. Night: lit windows.
{
const C0 = pcen(D.bm.B[0].r), [M] = PD('bm', C0);
K50('sgbedokmall', '勿洛购物中心', 'Bedok Mall', D.bm.A, C0, {r:rOf([M.r]) + 3, h:53, lt:{m:1, c:'#fff3dc', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e2ddd2', 0.5), W2 = STs('#8c8a84', 0.45), GL = GLs('#3e5664', 4.0, 2.6);
  mall50(B, M.r, 0, 6.6, {wall:W, wall2:W2, gl:GL, fh:4.0, gk:0.4, par:0.9, fb:7, can:'#cfcac0'});
  capP(B.p(GRN50), offP(M.r, 3), 6.7);
  plainX2(B, 'bm', C0);
  B.flush(g); return g; }});
}

// ---- Tampines Mall, 4 Tampines Central 5 (sgtampinesmall): OSM w166194030 "Tampines Mall" (4 levels); the app draws only two corner pieces
// (w320763916 / w320763917, 0-23.7 m). Estimates: the whole outline at 23.7 m (the pieces' top), facade (light cladding, glass ribbons,
// vertical fins), the corner blocks a shade darker, roof plant. Night: lit windows.
{
const C0 = pcen(D.tm.B[0].r), [M] = PD('tm', C0), K1 = PBT(M.p, 13.2, 23.7, 0), K2 = PBT(M.p, 13.2, 23.7, 1);
K50('sgtampinesmall', '淡滨尼广场', 'Tampines Mall', D.tm.A, C0, {r:rOf([M.r]) + 3, h:26, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e6e2d8', 0.5), W2 = STs('#9aa2a6', 0.45), GL = GLs('#3d5563', 4.6, 2.6), W3 = STs('#c7c2b6', 0.5);
  mall50(B, M.r, 0, 23.7, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.4, par:1.0, fb:8});
  for (const K of [K1, K2]) if (K){ wallP(B.p(W3), offP(K.r, -0.2), 5.6, 25.2); capP(B.p(ROOF50), offP(K.r, -0.2), 25.2); bandAtP(B.p(GL), offP(K.r, -0.2), 9, 10, 0.06); }
  plantP(B, scP(M.r, 0.45), 23.7, 0.4, 3);
  B.flush(g); return g; }});
}

// ---- Century Square, 2 Tampines Central 5 (sgcenturysq): OSM w166194031 "Century Square" (5 levels; app 17.7 m). Estimates: facade (light
// cladding with glass ribbons and a glazed corner), the roof plant (the satellite view shows a red-tiled plant enclosure and a domed
// skylight on the roof). Night: lit windows.
{
const C0 = pcen(D.cs.B[0].r), [M] = PD('cs', C0), P = M.r;
K50('sgcenturysq', '世纪广场', 'Century Square', D.cs.A, C0, {r:rOf([P]) + 3, h:22, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ecebe6', 0.5), W2 = STs('#7f8b92', 0.45), GL = GLs('#3e5868', 4.2, 2.6);
  mall50(B, P, 0, 17.7, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.45, par:1.0, fb:6});
  const c = pcen(P); latheP(B.p({c:'#9fb4bd', m:0, lk:0.85, glow:'#fff0d0', gk:0.3}), [[7, 17.7], [6.6, 19.2], [4.8, 20.6], [0.01, 21.4]], c[0] + 6, c[1] - 6, 18);
  blkP(B, rectA(c[0] - 14, c[1] - 10, 6, 5, edgeAng(P, 0)), 17.7, 20.5, STs('#b5573f', 0.4), STs('#b5573f', 0.4));
  B.flush(g); return g; }});
}

// ---- Tampines 1, 10 Tampines Central 1 (sgtampines1): OSM w166194476 "Tampines 1" (6 levels; app 21 m). Estimates: the glass facade with
// vertical fins on the street fronts, planted roof terraces and rooftop trees (satellite view), colours. Night: lit windows.
{
const C0 = pcen(D.t1.B[0].r), [M] = PD('t1', C0), P = M.r;
K50('sgtampines1', 'Tampines 1', 'Tampines 1', D.t1.A, C0, {r:rOf([P]) + 3, h:24, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#d9dcdc', 0.5), GL = GLs('#40606e', 4.2, 2.6), FIN = STs('#f0f0ec', 0.6);
  foundP(B.p(FOUND50), P); shopP(B, P, 5.2, 0.8, 5.2, 1.8, W);
  wallP(B.p(GL), P, 5.6, 21); capP(B.p(ROOF50), P, 21); finsP(B.p(FIN), P, 5.6, 21.6, 2.4, 0.8, 0.22); bandAtP(B.p(W), P, 12.8, 0.8, 0.1);
  wallP(B.p(W), offP(P, -0.1), 21, 22.2); capP(B.p(GRN50), offP(P, 3), 21.1);
  for (const [x, z] of alongP(offP(P, 6), 9)) if (R() < 0.6) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 21.2, z, 0.8, R);
  B.flush(g); return g; }});
}

// ---- Tampines Round Market & Food Centre, 137 Tampines Street 11 (sgtampinesrm): OSM w101682936 "Round Market & Food Centre" (1 level;
// app 4.1 m) - a round building round a central courtyard; the satellite view shows its roof stepping up in concentric rings towards the
// courtyard (outer radius ~38 m, courtyard ~12 m). Estimates: ring tier heights (4.1 / 5.6 / 7.0 m), the clerestory bands, colours.
// Night: lit stalls.
{
const C0 = pcen(D.trm.B[0].r), [M] = PD('trm', C0), P = M.r;
K50('sgtampinesrm', '淡滨尼圆形巴刹', 'Tampines Round Market & Food Centre', D.trm.A, C0, {r:rOf([P]) + 2, h:8, lt:{m:1, c:'#fff0d0', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const RF = STs('#cbb48c', 0.45), RF2 = STs('#b9a27a', 0.45), W = STs('#ece6d8', 0.5), GL = {c:'#5d5246', m:0, lk:0.5, glow:'#ffe2a8', gk:0.6}, POST = STs('#d8d2c4', 0.5);
  const R0 = Math.sqrt(areaP(P)/PI), n = 48, ring = r => ringPts(0, 0, r, n, 0);
  foundP(B.p(FOUND50), P);
  for (let i = 0; i < n; i++){ const a = i/n*TAU; segP(B.p(POST), [Math.cos(a)*(R0 - 1.0), 0.3, Math.sin(a)*(R0 - 1.0)], [Math.cos(a)*(R0 - 1.0), 3.6, Math.sin(a)*(R0 - 1.0)], 0.18, 4); }
  wallP(B.p(GL), ring(R0 - 4), 0.3, 3.3);
  const T = [[R0, 3.6, 4.1], [R0 - 9, 5.0, 5.6], [R0 - 17, 6.4, 7.0]];
  for (let k = 0; k < T.length; k++){ const [ro, y0, y1] = T[k], ri = k < T.length - 1 ? T[k + 1][0] : 12;
    wallP(B.p(RF2), ring(ro), y0, y1); ringCapP(B.p(k % 2 ? RF2 : RF), ring(ro), ring(ri), y1);
    if (k > 0) wallP(B.p(GL), ring(ro), T[k - 1][2], y0); }
  wallP(B.p(W), ring(12), 0.3, 7.0); capP(B.p(GRN50), ring(11.6), 0.35);
  B.flush(g); return g; }});
}

// ---- Changi General Hospital, 2 Simei Street 3 (sgcgh): OSM w320764872 (hospital, 4 levels; app 14.4 m) inside the OSM hospital area
// w34403524 "Changi General Hospital"; the cross-shaped ward tower of four octagonal wings is the OSM building:part w320764873 (levels 9,
// min level 4: not in the app data) - the satellite view confirms the four-winged tower on the podium. Estimates: tower top 32.4 m (five
// storeys of 3.6 m over the podium), facade (white walls, blue-grey window ribbons), the wings' roof plant. Night: lit windows.
{
const C0 = pcen(D.cgh.B[0].r), L = PD('cgh', C0), M = L[0].r, T = L[1].r;
K50('sgcgh', '樟宜综合医院', 'Changi General Hospital', D.cgh.A, C0, {r:rOf([M]) + 3, h:36, lt:{m:1, c:'#fff4e0', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#efece4', 0.55), W2 = STs('#b9b6ac', 0.45), GL = GLs('#41606e', 3.6, 2.2), GRN = GRN50;
  mall50(B, M, 0, 14.4, {wall:W, wall2:W2, gl:GL, fh:3.6, gk:0.5, par:1.0, fin:false});
  capP(B.p(GRN), offP(M, 5), 14.5);
  wallP(B.p(W), T, 14.4, 32.4); capP(B.p(ROOF50), T, 32.4); ribP(B.p(GL), T, 15.4, 32, 3.6, 1.6, 0.05);
  ledgeP(B.p(W2), T, 18.0, 32.4, 3.6, 0.6, 0.2); wallP(B.p(W), offP(T, -0.1), 32.4, 33.6);
  for (const c of [[45, -3], [42, 42], [-32, 37], [-28, -9]]) blkP(B, rectA(c[0] - C0[0], c[1] - C0[1], 6, 4, 0.1), 32.4, 34.8, MECH50, ROOF50);
  B.flush(g); return g; }});
}

// ---- Eastpoint Mall, 3 Simei Street 6 (sgeastpoint): OSM w46821373 "East Point" (6 levels, height 50 m in OSM). The satellite view shows
// a large white ribbed dome (about 38 m across) over the middle of the roof. Estimates: the block's roof at 33 m (six levels), the dome
// rising to the OSM height of 50 m, rib count, facade. Night: lit windows, the dome glowing softly.
{
const C0 = pcen(D.ep.B[0].r), [M] = PD('ep', C0), P = M.r;
const dc = [-1 - C0[0], 0 - C0[1]];
K50('sgeastpoint', '东方广场', 'Eastpoint Mall', D.ep.A, C0, {r:rOf([P]) + 3, h:50, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e4e0d6', 0.5), W2 = STs('#8e9599', 0.45), GL = GLs('#3d5664', 5.0, 2.6), DOME = {c:'#f2f1ec', m:0, lk:0.7, glow:'#fff4dc', gk:0.35}, RIB = STs('#d6d4cc', 0.5);
  mall50(B, P, 0, 33, {wall:W, wall2:W2, gl:GL, fh:5.0, gk:0.4, par:1.0, fb:8});
  const r = 19, n = 24; latheP(B.p(W), [[r + 0.6, 33], [r + 0.6, 34.5], [r, 34.5]], dc[0], dc[1], 32);
  const prof = []; for (let j = 0; j <= 8; j++){ const t = j/8; prof.push([r*Math.cos(t*HP), 34.5 + 15.5*Math.sin(t*HP)]); } prof[8][0] = 0.01;
  latheP(B.p(DOME), prof, dc[0], dc[1], n);
  for (let i = 0; i < n; i++){ const a = i/n*TAU; for (let j = 0; j < 8; j++){ const p = prof[j], q = prof[j + 1]; segP(B.p(RIB), [dc[0] + Math.cos(a)*(p[0] + 0.1), p[1], dc[1] + Math.sin(a)*(p[0] + 0.1)], [dc[0] + Math.cos(a)*(q[0] + 0.1), q[1], dc[1] + Math.sin(a)*(q[0] + 0.1)], 0.15, 4); } }
  plainX(B, 'ep', C0);
  B.flush(g); return g; }});
}

// ---- Changi City Point, 5 Changi Business Park Central 1 (sgchangicitypt): OSM w830592799 "Changi City Point" (app 20.4 m). The satellite
// view shows a planted roof with a curving open court and pools in the middle; the app pieces under its hull (incl. the Dorsett hotel
// block w397426412, 20.2 m) are rebuilt plainly. Estimates: facade, roof garden layout. Night: lit windows.
{
const C0 = pcen(D.ccp.B[0].r), [M] = PD('ccp', C0), P = M.r;
K50('sgchangicitypt', '樟宜城点', 'Changi City Point', D.ccp.A, C0, {r:rOf([P]) + 3, h:23, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#e8e6df', 0.5), W2 = STs('#8b969b', 0.45), GL = GLs('#3d5866', 4.6, 2.6);
  mall50(B, P, 0, 20.4, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.4, par:1.0, fb:8});
  capP(B.p(GRN50), offP(P, 4), 20.5);
  for (const [x, z] of alongP(offP(P, 8), 10)) if (R() < 0.5) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 20.6, z, 0.8, R);
  plainX(B, 'ccp', C0);
  B.flush(g); return g; }});
}

// ---- Changi Prison Gate, Wall and Turrets - the preserved monument on Upper Changi Road North (sgchangiprison; national monument): the
// entrance gate and a 180 m stretch of the 1936 prison wall (over 6 m high, steel and concrete), gazetted as Singapore's 72nd National
// Monument in 2016 (Roots.sg NHB, which gives 1.356417, 103.969628; URA). Only the monument as a passer-by sees it from the forecourt is
// modelled - nothing of the working prison complex. Placement: the gate sits at the NHB point, where the satellite view shows the gate
// projecting from the wall behind a symmetric chevron lawn; the wall face is traced on the satellite view (straight, running 14 deg west
// of south). Form from a 2016 Straits Times photo: two tall white cylinders flanking a grey double-leaf steel gate under a white stepped
// entablature, small ribbed domes on the cylinders; the wall in weathered grey concrete. Estimates: wall height 6.5 m, the 180 m laid
// centred on the gate (the ends' positions are not verified), gate dimensions. The two corner turrets are NOT modelled: their form and
// exact positions could not be verified. No text or signs. Night: soft floodlight.
{
const A0 = [1.356417, 103.969628], C0 = [-5.0, 0];
const dir = [-0.252, 0.968], nrm = [-0.968, -0.252];      // wall direction (north to south) and its outward normal (west, to the forecourt)
K50('sgchangiprison', '樟宜监狱大门与围墙', 'Changi Prison Gate and Wall', A0, C0, {r:93, h:13, lt:{m:0, c:'#fff2dc', k:0.35}, build(){
  const g = new THREE.Group(), B = mkB();
  const CON = STs('#8d8c86', 0.3), CON2 = STs('#77766f', 0.3), WH = STs('#f1efe9', 0.6), STL = {c:'#9aa0a2', m:0, lk:0.55}, STL2 = STs('#7d8386', 0.4);
  const ang = Math.atan2(dir[1], dir[0]), f = frame(0, 0, ang);       // u along the wall (south +), v outward (v > 0 is the forecourt side)
  const HW = 90, YW = 6.5, T = 0.7;
  // wall: two runs either side of the gate opening (centre line through the gate), a slightly thicker coping, faint vertical joints
  for (const [a, b] of [[-HW, -5.4], [5.4, HW]]){
    bxF(B.p(CON), f, a, b, -5, YW, -T/2, T/2, true); bxF(B.p(CON2), f, a, b, YW, YW + 0.35, -T/2 - 0.15, T/2 + 0.15);
    for (let u = a + 3; u < b; u += 6) bxF(B.p(CON2), f, u - 0.04, u + 0.04, 0.2, YW, T/2, T/2 + 0.03); }
  // gate: two white cylinders, the steel double-leaf gate between them, white entablature with a stepped top, small ribbed domes
  for (const s of [-1, 1]){ const c = f(s*4.1, 0, 0.2);
    latheP(B.p(WH), [[1.35, -5], [1.35, 10.2], [1.6, 10.4], [1.6, 10.9], [1.2, 11.0]], c[0], c[2], 18);
    latheP(B.p(WH), [[1.2, 11.0], [1.15, 11.6], [0.85, 12.2], [0.4, 12.55], [0.01, 12.6]], c[0], c[2], 12);
    for (let k = 0; k < 12; k++){ const a = k/12*TAU; segP(B.p(WH), [c[0] + Math.cos(a)*1.2, 11.0, c[2] + Math.sin(a)*1.2], [c[0] + Math.cos(a)*0.35, 12.5, c[2] + Math.sin(a)*0.35], 0.05, 3); }
    segP(B.p(STL2), [c[0], 12.6, c[2]], [c[0], 13.2, c[2]], 0.04, 4); }
  bxF(B.p(WH), f, -4.1, 4.1, 7.6, 9.4, -1.0, 1.4); bxF(B.p(WH), f, -4.6, 4.6, 9.4, 9.9, -1.3, 1.7); bxF(B.p(WH), f, -3.4, 3.4, 9.9, 10.5, -0.9, 1.3);
  bxF(B.p(WH), f, -2.75, -2.4, 0, 7.6, -0.6, 1.0); bxF(B.p(WH), f, 2.4, 2.75, 0, 7.6, -0.6, 1.0);
  bxF(B.p(STL), f, -2.4, 0, 0.2, 7.6, 0.25, 0.45); bxF(B.p(STL), f, 0, 2.4, 0.2, 7.6, 0.25, 0.45);
  for (let y = 1.2; y < 7.5; y += 1.25) bxF(B.p(STL2), f, -2.35, 2.35, y, y + 0.08, 0.45, 0.5);
  for (const u of [-1.2, 1.2]) bxF(B.p(STL2), f, u - 0.03, u + 0.03, 0.2, 7.6, 0.45, 0.5);
  bxF(B.p(STL2), f, -0.04, 0.04, 0.2, 7.6, 0.44, 0.52);
  B.flush(g); return g; }});
}
// ================= Punggol, Sengkang, Hougang and Serangoon (medium detail) =================

// ---- Waterway Point, 83 Punggol Central (sgwaterwaypt): OSM w301736937 "Waterway Point" (2 levels; app 7 m); the Watertown condominium
// towers stand on the mall (app pieces from 6.6 m to 44.1 m) and are rebuilt from the app's own pieces under the key's hull. Heights: data.
// Estimates: mall facade (glass shopfronts, light cladding, canopy), roof gardens between the towers. Night: lit windows.
{
const C0 = pcen(D.wwp.B[0].r), [M] = PD('wwp', C0), P = M.r;
K50('sgwaterwaypt', 'Waterway Point', 'Waterway Point', D.wwp.A, C0, {r:rOf([P]) + 3, h:46, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e9e6dd', 0.5), W2 = STs('#7f8c8f', 0.45), GL = GLs('#3e5866', 3.5, 2.6);
  mall50(B, P, 0, 7.0, {wall:W, wall2:W2, gl:GL, fh:3.5, gk:0.4, par:0.9, fin:false, can:'#d6d2c6'});
  capP(B.p(GRN50), offP(P, 3), 7.1);
  plainX2(B, 'wwp', C0);
  B.flush(g); return g; }});
}

// ---- Sengkang General Hospital, 110 Sengkang East Way (sgskgh): OSM w547096807 "Sengkang General Hospital" (10 levels; app 34.2 m, data).
// Estimates: white facade with deep horizontal sun-shading ledges and green planter bands, a recessed glazed ground storey, roof plant.
// Night: lit windows.
{
const C0 = pcen(D.skgh.B[0].r), [M] = PD('skgh', C0), P = M.r;
K50('sgskgh', '盛港综合医院', 'Sengkang General Hospital', D.skgh.A, C0, {r:rOf([P]) + 3, h:38, lt:{m:1, c:'#fff4e0', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#f0eee8', 0.55), W2 = STs('#c3c0b6', 0.45), GL = GLs('#3f5a66', 3.4, 2.2);
  foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 5.0, 1.0); capDn(B.p(W), offP(P, 1.0), 5.0);
  wallP(B.p(W), P, 5.0, 34.2); capP(B.p(ROOF50), P, 34.2); ribP(B.p(GL), P, 5.8, 33.8, 3.4, 1.7, 0.05);
  ledgeP(B.p(W2), P, 8.4, 34.2, 3.4, 0.9, 0.2); for (let y = 11.8; y < 33; y += 10.2) ledgeP(B.p(GRN50), P, y, y + 0.5, 99, 0.7, 0.5);
  wallP(B.p(W), offP(P, -0.1), 34.2, 35.6); plantP(B, scP(P, 0.5), 34.2, 0.3, 2.8);
  plainX(B, 'skgh', C0);
  B.flush(g); return g; }});
}

// ---- Compass One, 1 Sengkang Square (sgcompassone): OSM w32774292 "Compass One" (4 levels; app 14.4 m). The satellite view shows a large
// oval dark roof over the middle of the mall. Estimates: the oval's size and position (~44 x 28 m), its height, the facade.
// Night: lit windows.
{
const C0 = pcen(D.c1.B[0].r), [M] = PD('c1', C0), P = M.r;
const oc = [-6.3 - C0[0], -22 - C0[1]];
K50('sgcompassone', 'Compass One', 'Compass One', D.c1.A, C0, {r:rOf([P]) + 3, h:20, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e4e1d9', 0.5), W2 = STs('#86939a', 0.45), GL = GLs('#3d5867', 3.6, 2.6), OV = STs('#5a6268', 0.4);
  mall50(B, P, 0, 14.4, {wall:W, wall2:W2, gl:GL, fh:3.6, gk:0.45, par:1.0, fb:7});
  latheP(B.p(OV), [[22, 14.4], [22, 15.4], [19, 17.6], [12, 19.2], [0.01, 19.8]], oc[0], oc[1], 28, 0, 1, 0.64);
  plainX(B, 'c1', C0);
  B.flush(g); return g; }});
}

// ---- NEX, 23 Serangoon Central (sgnex): OSM w174035941 "nex" (7 levels; app 24.3 m) with the app's other mall pieces at 24.3 m. Heights:
// data. Estimates: facade (light cladding, glass ribbons, fins), the planted roof terraces and rooftop trees. Night: lit windows.
{
const C0 = pcen(D.nex.B[0].r), L = PD('nex', C0);
K50('sgnex', 'NEX', 'NEX', D.nex.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:27, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#e3e0d8', 0.5), W2 = STs('#818c92', 0.45), GL = GLs('#3d5664', 4.6, 2.6);
  for (const b of L){ if (b.b > 0.6){ raisedP(B, b.r, b.b, b.h, W, ROOF50); continue; } mall50(B, b.r, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:4.6, gk:0.4, par:1.0, fb:8}); }
  capP(B.p(GRN50), offP(L[0].r, 6), 24.4);
  for (const [x, z] of alongP(offP(L[0].r, 9), 12)) if (R() < 0.5) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 24.5, z, 0.8, R);
  plainX(B, 'nex', C0);
  B.flush(g); return g; }});
}

// ---- Hougang Mall, 90 Hougang Avenue 10 (sghougangmall): OSM w32774665 "Hougang Mall" (5 levels; app 18.9 m). The satellite view shows two
// round towers with ring roofs at the north-east and south-west corners and a glass skylight over the north-west part. Estimates: the
// towers (radius 12 m, 22 m high) and the skylight, facade. Night: lit windows.
{
const C0 = pcen(D.hm.B[0].r), [M] = PD('hm', C0), P = M.r;
const T = [[6.2, -28.3], [-21.8, 19.8]].map(p => [p[0] - C0[0], p[1] - C0[1]]);
K50('sghougangmall', '后港购物中心', 'Hougang Mall', D.hm.A, C0, {r:rOf([P].concat(T.map(c => ringPts(c[0], c[1], 13, 8)))) + 3, h:24, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e6e2d8', 0.5), W2 = STs('#8a8f8f', 0.45), GL = GLs('#3d5664', 3.8, 2.6), RR = STs('#9b6a45', 0.4), SKY = {c:'#a9c4cc', m:0, lk:0.85, glow:'#fff0d0', gk:0.3};
  mall50(B, P, 0, 18.9, {wall:W, wall2:W2, gl:GL, fh:3.8, gk:0.45, par:1.0, fb:7});
  for (const c of T){ foundP(B.p(FOUND50), ringPts(c[0], c[1], 12, 24)); latheP(B.p(W), [[12, 0.3], [12, 21]], c[0], c[1], 28);
    for (let y = 3; y < 20; y += 3.8) latheP(B.p(GL), [[12.06, y], [12.06, y + 1.6]], c[0], c[1], 28);
    ringCapP(B.p(RR), ringPts(c[0], c[1], 12.6, 28), ringPts(c[0], c[1], 6.5, 28), 21.6); wallP(B.p(RR), ringPts(c[0], c[1], 12.6, 28), 20.8, 21.6);
    blkP(B, rectA(c[0], c[1], 5, 5, 0.1), 18.9, 22.4, W2, ROOF50); }
  { const c = pcen(P); latheP(B.p(SKY), [[9, 18.9], [7.8, 21.2], [4.5, 22.6], [0.01, 23.2]], c[0] - 14, c[1] - 14, 16); }
  B.flush(g); return g; }});
}

// ---- Punggol Regional Sports Centre, Punggol (sgpunggolrsc): OSM w1226134817 "Punggol Regional Sports Centre" (app 10.3 m, data). The
// satellite view shows a large block with two synthetic-turf pitches on its roof. Estimates: the pitches' sizes and positions (laid along
// the block's long axis), the facade (light cladding, glass bands), fence posts. Night: lit windows, pitch floodlights not modelled.
{
const C0 = pcen(D.prsc.B[0].r), [M] = PD('prsc', C0), P = M.r;
K50('sgpunggolrsc', '榜鹅区域体育中心', 'Punggol Regional Sports Centre', D.prsc.A, C0, {r:rOf([P]) + 3, h:16, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e5de', 0.5), W2 = STs('#8b9599', 0.45), GL = GLs('#3d5866', 5.0, 2.6), TURF = {c:'#3f8a3c', m:0, lk:0.15}, LINE = STs('#e8efe6', 0.5), POST = STs('#8a9093', 0.5);
  mall50(B, P, 0, 10.3, {wall:W, wall2:W2, gl:GL, fh:5.0, gk:0.4, par:1.2, fb:8});
  const Y = obb50(P), f = Y.f, um = (Y.u0 + Y.u1)/2, vm = (Y.v0 + Y.v1)/2;
  for (const s of [-1, 1]){ const c = f.P(um + s*(Y.u1 - Y.u0)/4.2, vm), Q = rectA(c[0], c[1], Math.min(48, (Y.u1 - Y.u0)/4.8), Math.min(30, (Y.v1 - Y.v0)/2.6), f.a);
    if (!Q.every(p => inPolyS(P, p[0], p[1]))) continue;
    capP(B.p(TURF), Q, 10.4); for (const e of edgesF(Q)) shapeP(B.p(LINE), rectO(0, e.L, 10.42, 10.5), e.F, -1.5);
    for (const [x, z] of alongP(Q, 6)) segP(B.p(POST), [x, 10.3, z], [x, 15.5, z], 0.08, 4); }
  plainX(B, 'prsc', C0);
  B.flush(g); return g; }});
}

// ---- SIT Punggol Campus, 1 Punggol Coast Road (sgsitpunggol): the OSM footprint under the target point (w1283901251) is the W4 link of the
// "Collaboration Loop" (OSM: 5th-floor link bridge, building:colour #D88A43), between Block W5 (OSM w1161271358, 10 levels; app 34.2 m) and
// Block W3 (OSM w1161271359, 12 levels; app 40.8 m) - so the key models these two blocks of the west campus and the bridge between them
// (corrected ref SC/lm50/sg50h/ref_sg50h_2.json). The app draws the bridge as a solid block from the ground; it is raised here (OSM
// min_level 4: 13.6-17.7 m). Heights: data. Estimates: facades (light walls, horizontal sun-shading bands, glass), green roof terraces,
// the bridge's section. Night: lit windows.
{
const C0 = pcen(D.sit.B[1].r), L = PD('sit', C0), [W5, BR, W3] = L;
K50('sgsitpunggol', '新加坡理工大学榜鹅校区', 'SIT Punggol Campus', D.sit.A, C0, {r:rOf([W5.r, W3.r]) + 3, h:44, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), R = LMCTX.rng;
  const W = STs('#ecebe6', 0.55), W2 = STs('#b8bab6', 0.45), GL = GLs('#3e5a68', 3.4, 2.4), ORG = STs('#d88a43', 0.45);
  for (const b of [W5, W3]){ const P = b.r; foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 5.0, 1.2); capDn(B.p(W), offP(P, 1.2), 5.0);
    wallP(B.p(GL), P, 5.0, b.h); capP(B.p(ROOF50), P, b.h); ledgeP(B.p(W), P, 6.7, b.h, 3.4, 1.0, 0.3); finsP(B.p(W2), P, 5.0, b.h, 6.0, 0.6, 0.35);
    wallP(B.p(W), offP(P, -0.1), b.h, b.h + 1.3); capP(B.p(GRN50), offP(P, 4), b.h + 0.1);
    for (const [x, z] of alongP(offP(P, 6), 12)) if (R() < 0.4) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, b.h + 0.2, z, 0.6, R); }
  raisedP(B, BR.r, 13.6, 17.7, ORG, ROOF50); bandAtP(B.p(GL), BR.r, 14.4, 2.4, 0.05);
  plainX(B, 'sit', C0);
  B.flush(g); return g; }});
}

// ---- The Seletar Mall, 33 Sengkang West Avenue (sgseletarmall): OSM w233150122 "The Seletar Mall" (4 levels; app 14.4 m). The satellite
// view shows a large light roof with a long glazed ridge skylight. Estimates: the skylight's size, facade (light cladding, glass ribbons,
// fins). Night: lit windows.
{
const C0 = pcen(D.sm.B[0].r), [M] = PD('sm', C0), P = M.r;
K50('sgseletarmall', '实里达购物中心', 'The Seletar Mall', D.sm.A, C0, {r:rOf([P]) + 3, h:19, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e6e4dd', 0.5), W2 = STs('#7e8a90', 0.45), GL = GLs('#3d5866', 3.6, 2.6), SKY = {c:'#a9c4cc', m:0, lk:0.85, glow:'#fff0d0', gk:0.3};
  mall50(B, P, 0, 14.4, {wall:W, wall2:W2, gl:GL, fh:3.6, gk:0.45, par:1.0, fb:7});
  const Y = obb50(P), f = Y.f, um = (Y.u0 + Y.u1)/2, vm = (Y.v0 + Y.v1)/2, a = (Y.u1 - Y.u0)*0.3, b = Math.min(9, (Y.v1 - Y.v0)*0.18);
  hipF(B.p(SKY), f, um - a, um + a, vm - b, vm + b, 14.5, 3.5, 0, true);
  plainX(B, 'sm', C0);
  B.flush(g); return g; }});
}
}
