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
