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
