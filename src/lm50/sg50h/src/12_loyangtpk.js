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
