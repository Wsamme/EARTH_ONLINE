// ================= Merdeka Bridge, Nicoll Highway over the Kallang Basin river mouths (sgmerdekabr, hero) =================
// Verified (Wikipedia "Merdeka Bridge, Singapore"; NLB Infopedia SIP_493): pre-stressed concrete beam bridge by R. J. Hollis-Bee (PWD),
// built Jan 1955 - Aug 1956, opened 17 Aug 1956; 2,000 ft (609.6 m) long in 25 spans of 80 ft (24.4 m), 65 ft (19.8 m) wide as built,
// 10 ft headroom at high tide; widened by three lanes in 1966, made a dual three-lane carriageway in 1992 with wider walkways on both
// sides. The pair of stone "Merdeka Lions" and the blue mosaic monuments at the two ends stood there only from 1956 to 1966 (the lions
// were moved to Stadium Walk in 1966 and are at SAFTI Military Institute since 1995) - they are NOT on today's bridge and are not modelled.
// Plan: OSM man_made=bridge r18007978 (outline), the Nicoll Highway carriageways and the two walkways that the app draws as bridge decks
// (refs: carriageways at 7.2 m, walkways at 6.6 m, the north-east carriageway ramping down from x = 115 m); water from the Marina
// Reservoir multipolygon r9542146 (the line crosses open water for ~160 m in the middle; the rest stands over the riverside parks).
// The 25 spans are set out from the south-west end of the OSM outline along the carriageway direction (610 m reaches the outline's
// north-east edge). Deck heights: the app's elev - LMCTX.u.base (as the lm50 sg50c river bridges).
// Estimates: pier form (crosshead on round columns), slab depth, fascia, parapet and railing form, lamp spacing, colours.
// Night: lamps along both walkways, soft light on the fascia.
let MBR_EL = 0.6;
const mbBase = () => { MBR_EL = (LMCTX && LMCTX.u && LMCTX.u.base && isFinite(LMCTX.u.base.value) && LMCTX.u.base.value > 0.05) ? LMCTX.u.base.value : 0.6; };
function mbFr(L){ const out = []; for (let i = 0; i < L.length; i++){ const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; out.push({p:L[i], d:[dx/l, dz/l], n:[-dz/l, dx/l]}); } return out; }
function mbRib(o, L, o0, o1, dy0, dy1){ const F = mbFr(L);
  for (let i = 0; i < F.length - 1; i++){ const A = F[i], C = F[i+1], P = (f, off, dy) => [f.p[0] + f.n[0]*off, f.p[2] + dy, f.p[1] + f.n[1]*off];
    const a0 = P(A, o0, dy0), a1 = P(A, o1, dy0), a2 = P(A, o1, dy1), a3 = P(A, o0, dy1), c0 = P(C, o0, dy0), c1 = P(C, o1, dy0), c2 = P(C, o1, dy1), c3 = P(C, o0, dy1);
    quadP(o, a3, a2, c2, c3); quadP(o, a0, c0, c1, a1); quadP(o, a0, a3, c3, c0); quadP(o, a1, c1, c2, a2); } }
function mbRes(L, step){ const out = [L[0]]; for (let i = 0; i < L.length - 1; i++){ const a = L[i], b = L[i+1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l/step)); for (let k = 1; k <= n; k++){ const t = k/n; out.push([a[0] + (b[0] - a[0])*t, a[1] + (b[1] - a[1])*t, a[2] + (b[2] - a[2])*t]); } } return out; }
{
const C0 = [0, 0];
K50('sgmerdekabr', '独立桥', 'Merdeka Bridge', D.mdk.A, C0, {r:312, h:12, lt:{m:0, c:'#fff0d6', k:0.6, e:0.7}, build(){
  mbBase(); const g = new THREE.Group(), B = mkB();
  const SLAB = {c:'#b9b4aa', m:0, lk:0.4}, FAS = {c:'#d8d4ca', m:0, lk:0.55}, PIER = {c:'#aaa499', m:0, lk:0.35}, PAR = {c:'#e2ded4', m:0, lk:0.5},
    RAIL = '#7b8186', POST = '#5b6064', LAMP = {c:'#fff2cc', glow:'#ffe6b0', gk:1.6};
  // deck lines from the refs, [x, z, elev] -> model y = elev - base; only the raised parts (elev > 1.5 m) get structure
  const lines = D.mdk.L.map(([cls, name, P]) => ({cls, P:P.map(p => [p[0], p[1], p[2] - MBR_EL]), raw:P}));
  const CW = lines.filter(l => l.cls === 2), WK = lines.filter(l => l.cls === 12 && l.raw.length > 6);
  const raisedRuns = L => { const runs = []; let cur = []; for (const p of L.raw) if (p[2] > 1.5) cur.push([p[0], p[1], p[2] - MBR_EL]); else { if (cur.length > 1) runs.push(cur); cur = []; } if (cur.length > 1) runs.push(cur); return runs; };
  // ---- deck structure: slab + edge girders under every carriageway (half-width 6.2 m) and walkway (2.6 m) ----
  for (const l of CW) for (const R of raisedRuns(l)){ const S = mbRes(R, 4); mbRib(B.p(SLAB), S, -6.2, 6.2, -1.6, -0.15); for (const s of [-1, 1]) mbRib(B.p(FAS), S, s*6.2 - 0.25, s*6.2 + 0.25, -1.8, 0.05); }
  for (const l of WK) for (const R of raisedRuns(l)){ const S = mbRes(R, 4); mbRib(B.p(SLAB), S, -2.6, 2.6, -1.4, -0.1);
    // which side is outer: away from the carriageway pair's middle
    const F = mbFr(S), mid = [0, 0]; const m0 = F[Math.floor(F.length/2)]; const s = (m0.n[0]*(mid[0] - m0.p[0]) + m0.n[1]*(mid[1] - m0.p[1])) > 0 ? -1 : 1;
    mbRib(B.p(FAS), S, s*2.6 - 0.3, s*2.6 + 0.3, -1.9, 0.0); mbRib(B.p(PAR), S, s*2.6 - 0.15, s*2.6 + 0.15, 0.0, 0.55);
    mbRib(B.p(RAIL), S, s*2.6 - 0.05, s*2.6 + 0.05, 1.05, 1.15); mbRib(B.p(PAR), S, -s*2.6 - 0.15, -s*2.6 + 0.15, 0.0, 0.8);
    for (let i = 0; i < F.length; i++){ const q = [F[i].p[0] + F[i].n[0]*s*2.6, F[i].p[1] + F[i].n[1]*s*2.6]; segP(B.p(RAIL), [q[0], F[i].p[2] + 0.55, q[1]], [q[0], F[i].p[2] + 1.1, q[1]], 0.035, 3);
      if (i % 8 === 4){ const x = q[0] - F[i].n[0]*s*0.3, z = q[1] - F[i].n[1]*s*0.3, y = F[i].p[2]; segP(B.p(POST), [x, y, z], [x, y + 8.5, z], 0.1, 6); segP(B.p(POST), [x, y + 8.5, z], [x - F[i].n[0]*s*1.6, y + 8.9, z - F[i].n[1]*s*1.6], 0.06, 4); boxP(B.p(LAMP), 0.7, 0.25, 0.4, x - F[i].n[0]*s*1.7, y + 8.65, z - F[i].n[1]*s*1.7); } } }
  // ---- 25 spans of 24.4 m: pier bents (crosshead on round columns) at the 24 inner supports, abutments at the two ends ----
  const S0 = [(-212.4 + -224.2)/2, (145.6 + 126.8)/2], dir = (() => { const a = D.mdk.L.find(l => l[0] === 2)[2], p = a[0], q = a[a.length - 1]; const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz); return [dx/l, dz/l]; })();
  const nrm = [-dir[1], dir[0]];
  // the deck elevation and lateral extent of every raised line crossing the station's cross-line
  const cross = st => { const hits = []; for (const l of lines){ const R = l.raw; for (let i = 0; i < R.length - 1; i++){ const a = R[i], b = R[i+1];
        const sa = (a[0] - st[0])*dir[0] + (a[1] - st[1])*dir[1], sb = (b[0] - st[0])*dir[0] + (b[1] - st[1])*dir[1];
        if ((sa <= 0) !== (sb <= 0)){ const t = sa/(sa - sb), y = a[2] + (b[2] - a[2])*t; if (y < 1.5) continue;
          const x = a[0] + (b[0] - a[0])*t, z = a[1] + (b[1] - a[1])*t, off = (x - st[0])*nrm[0] + (z - st[1])*nrm[1]; if (Math.abs(off) > 24) continue; hits.push({off, y: y - MBR_EL, hw:l.cls === 2 ? 6.2 : 2.6}); } } } return hits; };
  for (let k = 0; k <= 25; k++){
    const st = [S0[0] + dir[0]*24.4*k, S0[1] + dir[1]*24.4*k], H = cross(st); if (!H.length) continue;
    const o0 = Math.min(...H.map(h => h.off - h.hw)), o1 = Math.max(...H.map(h => h.off + h.hw)), yb = Math.min(...H.map(h => h.y)) - 1.6;
    const P = (o, y) => [st[0] + nrm[0]*o, y, st[1] + nrm[1]*o];
    if (k === 0 || k === 25){ const Q = [[o0 - 0.5, -1.2], [o1 + 0.5, -1.2], [o1 + 0.5, 1.2], [o0 - 0.5, 1.2]].map(([o, s]) => [st[0] + nrm[0]*o + dir[0]*s, st[1] + nrm[1]*o + dir[1]*s]); prismP(B.p(PIER), Q, -9, yb, false); continue; }
    // crosshead
    { const Q = [[o0 + 0.3, -0.9], [o1 - 0.3, -0.9], [o1 - 0.3, 0.9], [o0 + 0.3, 0.9]].map(([o, s]) => [st[0] + nrm[0]*o + dir[0]*s, st[1] + nrm[1]*o + dir[1]*s]); prismP(B.p(PIER), Q, yb - 1.2, yb, true); }
    const nc = Math.max(2, Math.round((o1 - o0)/7.5)); for (let i = 0; i <= nc; i++){ const o = o0 + 1.2 + (o1 - o0 - 2.4)*i/nc, p = P(o, 0); latheP(B.p(PIER), [[0.55, -9], [0.55, yb - 1.2]], p[0], p[2], 10); }
  }
  // ---- the building under the south-west approach (OSM w981901833, app pieces 6.4 / 12.2-15.5 m are estimates): a plain low block
  // kept 2 m below the deck (estimate) ----
  { const U = [[-11.6, 22.2], [24.7, -1.8], [9.3, -24.8], [-27.0, -0.9]].map(([x, z]) => [x - 95 + 0.0, z + 65]);
    const W = {c:'#cfc9bd', m:0, lk:0.3}, YT = Math.max(2.8, 7.2 - MBR_EL - 2.0); foundP(B.p(FOUND50), U, 0.3); wallP(B.p(W), U, 0.3, YT); capP(B.p(ROOF50), U, YT);
    winP(B, U, 0.6, YT - 0.4, 4.0, 3.5, 2.0, 2.0, {c:'#3e4a52', m:0, glow:'#ffe2b0', gk:0.6}, {minL:6}); }
  B.flush(g); return g; }});
}
