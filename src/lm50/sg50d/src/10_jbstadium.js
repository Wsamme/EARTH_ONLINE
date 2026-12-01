// ================= Jalan Besar Stadium, 100 Tyrwhitt Road (sgjbstadium, hero) =================
// Verified: opened 26 Dec 1929, closed Dec 1999 for rebuilding, reopened June 2003 with 6,000 seats (6,500 today), the pitch kept in its
// original position, 98 x 63.5 m (Wikipedia; roots.gov.sg); the Grandstand and the Gallery stand, with screens at the Grandstand's two
// ends and an LED scoreboard on the Gallery stand (2012, Wikipedia); "the defining feature is an arched steel roof that resembles a
// suspension bridge", curving over the south-west grandstand (wonderwall.sg, 2022).
// Plan: anchor = OSM leisure=stadium w420392222 (target row). The grandstand is the curved OSM w407288204 on the south-west side (the
// unnamed footprint 30 m from the anchor that the row's `unc` points to), the gallery stand OSM w407288206 (building=stadium) on the
// north-east side, the pitch OSM w433784770 between them; the block behind the north-west goal (OSM w420392225, app 17.5 m) and the
// low structure behind the south-east goal (app 6.3 m) stand inside the stadium hull and are modelled plainly at their data heights.
// The pitch: OSM w433784770 outline, markings to the Laws of the Game, mowing stripes (estimate).
// Estimates (not published): stand section (rake, 11 m top row, 14.9 m back block = app height), roof height ~18 m, the arch's rise
// (~34 m) and hanger spacing, the open (unroofed) gallery terrace, seat and steel colours, floodlight rows on the roof edge. The screens
// and scoreboard show plain dark panels (no text).
{
const C0 = [0, 0], L = PD('jbs', C0), [GS, GA, NB] = L;
K50('sgjbstadium', '惹兰勿刹体育场', 'Jalan Besar Stadium', D.jbs.A, C0, {r:rOf(L.map(b => b.r)), h:36, lt:{m:0, c:'#f2f6ff', k:1.1}, build(){
  const g = new THREE.Group(), B = mkB();
  const CON = {c:'#d7d4cc', m:0, lk:0.7}, CON2 = {c:'#bdb9b0', m:0, lk:0.6}, SEAT = {c:'#3f5f86', m:0, lk:0.2}, SEAT2 = {c:'#5d7da3', m:0, lk:0.2},
    STEEL = {c:'#eef0f1', m:0, lc:'#f4f8ff', lk:0.9}, ROOFS = {c:'#e4e7e8', m:0, lc:'#f4f8ff', lk:0.8}, CAB = '#9aa0a4', GLA = GLs('#47555e', 3.6, 2.4),
    SCR = {c:'#16191c', m:0, glow:'#3a4a66', gk:0.6}, FL = {c:'#fffbe8', glow:'#fff6d8', gk:1.6}, DOOR = '#5c6166';
  // ---- grandstand: sections lofted between the pitch-side front edge and the curved back edge of OSM w407288204 ----
  const FR = [[31.9, 82.9], [-11.6, 28.9], [-62.3, -16.9], [-78.6, -32.9]], BK = [[16.9, 98.4], [-20.1, 71.6], [-39.8, 55.6], [-54.1, 40.1], [-72.6, 18.1], [-88.6, -7.9], [-96.3, -15.6]];
  const arcL = P => { const s = [0]; for (let i = 1; i < P.length; i++) s.push(s[i-1] + Math.hypot(P[i][0] - P[i-1][0], P[i][1] - P[i-1][1])); return s; };
  const at = (P, S, t) => { const d = t*S[S.length - 1]; let i = 1; while (i < S.length - 1 && S[i] < d) i++; const k = (d - S[i-1])/((S[i] - S[i-1]) || 1); return [P[i-1][0] + (P[i][0] - P[i-1][0])*k, P[i-1][1] + (P[i][1] - P[i-1][1])*k]; };
  const SF = arcL(FR), SB = arcL(BK), N = 28;
  const sec = []; for (let i = 0; i <= N; i++){ const t = i/N, a = at(FR, SF, t), b = at(BK, SB, t); sec.push({a, b, t}); }
  const P3 = (s, w, y) => [s.a[0] + (s.b[0] - s.a[0])*w, y, s.a[1] + (s.b[1] - s.a[1])*w];
  foundP(B.p(FOUND50), GS.r, 0.3);
  // seating rake: front wall 0.3-1.6 m, 18 stepped rows rising to 11 m at w = 0.6
  const NR = 18, W1 = 0.6, YF = 1.6, YR = 11.0;
  for (let i = 0; i < N; i++){ const s0 = sec[i], s1 = sec[i+1];
    quadP(B.p(CON2), P3(s0, 0, 0.3), P3(s1, 0, 0.3), P3(s1, 0, YF), P3(s0, 0, YF));
    for (let r = 0; r < NR; r++){ const wa = r/NR*W1, wb = (r + 1)/NR*W1, ya = YF + (YR - YF)*r/NR, yb = YF + (YR - YF)*(r + 1)/NR, C = r % 6 === 5 ? CON : (r < 9 ? SEAT : SEAT2);
      quadP(B.p(CON), P3(s0, wa, ya), P3(s1, wa, ya), P3(s1, wa, yb), P3(s0, wa, yb));
      quadP(B.p(C), P3(s0, wa, yb), P3(s1, wa, yb), P3(s1, wb, yb), P3(s0, wb, yb));
      if (C !== CON) quadP(B.p(C), P3(s0, wa + 0.004, yb), P3(s1, wa + 0.004, yb), P3(s1, wa + 0.004, yb + 0.45), P3(s0, wa + 0.004, yb + 0.45)); }
    // back block (concourse, offices) from the top row to the back edge, to the app height 14.9 m; glazed back wall
    quadP(B.p(CON), P3(s0, W1, YR), P3(s1, W1, YR), P3(s1, W1, 14.9), P3(s0, W1, 14.9));
    quadP(B.p(ROOF50), P3(s0, W1, 14.9), P3(s1, W1, 14.9), P3(s1, 1, 14.9), P3(s0, 1, 14.9));
    quadP(B.p(CON), P3(s0, 1, 0.3), P3(s1, 1, 0.3), P3(s1, 1, 14.9), P3(s0, 1, 14.9));
    for (const y of [4.2, 7.8, 11.4]){ const F = (u, v, w) => { const a = P3(s0, 1 + (w || 0)*0.004, v), b = P3(s1, 1 + (w || 0)*0.004, v); return [a[0] + (b[0] - a[0])*u, v, a[2] + (b[2] - a[2])*u]; };
      quadP(B.p(GLA), F(0.08, y - 2.6, 1), F(0.92, y - 2.6, 1), F(0.92, y, 1), F(0.08, y, 1)); }
  }
  // end walls of the stand
  for (const s of [sec[0], sec[N]]){ const P = [[0, 0.3], [0, YF], [W1, YR], [W1, 14.9], [1, 14.9], [1, 0.3]].map(([w, y]) => P3(s, w, y)); for (let i = 1; i < P.length - 1; i++) triP(B.p(CON2), P[0], P[i], P[i+1]); }
  // the two screens at the grandstand's ends (dark panels on posts)
  for (const s of [sec[1], sec[N - 1]]){ const p = P3(s, -0.06, 0), q = [s.b[0] - s.a[0], s.b[1] - s.a[1]], ang = Math.atan2(q[1], q[0]) + HP;
    for (const d of [-2.2, 2.2]) boxP(B.p(CAB), 0.3, 6, 0.3, p[0] + Math.cos(ang)*d, 0.3, p[2] + Math.sin(ang)*d); boxP(B.p(SCR), 5.6, 3.2, 0.4, p[0], 5.5, p[2], -ang); }
  // ---- roof: a light deck over the seating, from the back block (18.5 m) to just beyond the front edge (17.2 m) ----
  const YRB = 18.5, YRF = 17.2, WF = -0.08;
  for (let i = 0; i < N; i++){ const s0 = sec[i], s1 = sec[i+1];
    quadP(B.p(ROOFS), P3(s0, WF, YRF), P3(s1, WF, YRF), P3(s1, 0.78, YRB), P3(s0, 0.78, YRB));
    quadP(B.p(STEEL), P3(s0, WF, YRF - 0.9), P3(s1, WF, YRF - 0.9), P3(s1, WF, YRF), P3(s0, WF, YRF));
    quadP(B.p(ROOFS), P3(s0, WF, YRF - 0.9), P3(s1, WF, YRF - 0.9), P3(s1, 0.78, YRB - 0.6), P3(s0, 0.78, YRB - 0.6));
    if (i % 2 === 0){ segP(B.p(STEEL), P3(s0, 0.78, 14.9), P3(s0, 0.78, YRB), 0.22, 6);
      for (let k = 0; k < 3; k++){ const p = P3(s0, WF + 0.02, YRF - 1.0); boxP(B.p(FL), 0.9, 0.45, 0.5, p[0] + (s1.a[0] - s0.a[0])*(k + 0.5)/3, YRF - 1.45, p[2] + (s1.a[1] - s0.a[1])*(k + 0.5)/3); } } }
  // ---- the arch: a triangular steel truss springing from the ground beyond both stand ends, peaking ~34 m over the roof's middle line ----
  const WA = 0.42, ends = [P3(sec[0], WA, 0), P3(sec[N], WA, 0)], e0 = [ends[0][0] + (ends[0][0] - ends[1][0])*0.05, ends[0][2] + (ends[0][2] - ends[1][2])*0.05], e1 = [ends[1][0] + (ends[1][0] - ends[0][0])*0.05, ends[1][2] + (ends[1][2] - ends[0][2])*0.05];
  const arch = []; const NA = 40; for (let i = 0; i <= NA; i++){ const t = i/NA, s = sec[Math.round(t*N)], m = P3(s, WA, 0), k = Math.min(1, Math.abs(t - 0.5)*2);
    const x = t < 0.03 ? e0[0] + (m[0] - e0[0])*t/0.03 : t > 0.97 ? m[0] + (e1[0] - m[0])*(t - 0.97)/0.03 : m[0], z = t < 0.03 ? e0[1] + (m[2] - e0[1])*t/0.03 : t > 0.97 ? m[2] + (e1[1] - m[2])*(t - 0.97)/0.03 : m[2];
    arch.push([x, 0.3 + 33.7*Math.sin(PI*t)*(1 - 0.12*k*k), z]); }
  for (const [dw, dy] of [[-1.1, 0], [1.1, 0], [0, 1.6]]){ const A = arch.map((p, i) => { const s = sec[Math.round(i/NA*N)], n = [s.b[0] - s.a[0], s.b[1] - s.a[1]], l = Math.hypot(...n); return [p[0] + n[0]/l*dw, p[1] + dy*Math.sin(PI*i/NA), p[2] + n[1]/l*dw]; });
    for (let i = 0; i < NA; i++) segP(B.p(STEEL), A[i], A[i+1], 0.35, 6); }
  for (let i = 1; i < NA; i++){ const p = arch[i]; segP(B.p(STEEL), [p[0], p[1], p[2]], [p[0], p[1] + 1.6*Math.sin(PI*i/NA), p[2]], 0.12, 4); }
  // hangers: from the arch to the roof's front and back edges (cables)
  for (let i = 3; i < NA - 2; i += 2){ const t = i/NA, s = sec[Math.round(t*N)], p = arch[i]; if (p[1] < YRB + 1) continue;
    segP(B.p(CAB), p, P3(s, WF + 0.02, YRF), 0.06, 4); segP(B.p(CAB), p, P3(s, 0.76, YRB), 0.06, 4); }
  // ---- gallery stand (OSM w407288206): an open raked terrace facing the pitch, the LED scoreboard on a frame at its middle ----
  { const fa = [-1.8, -74.6], fb = [81.0, 13.5], ba = [6.7, -82.5], bb = [89.5, 5.7], P = (u, w, y) => [fa[0] + (fb[0] - fa[0])*u + (ba[0] - fa[0])*w, y, fa[1] + (fb[1] - fa[1])*u + (ba[1] - fa[1])*w];
    foundP(B.p(FOUND50), GA.r, 0.3); const NG = 10, YG = 7.0;
    for (let r = 0; r < NG; r++){ const wa = r/NG, wb = (r + 1)/NG, ya = 1.2 + (YG - 1.2)*r/NG, yb = 1.2 + (YG - 1.2)*(r + 1)/NG;
      quadP(B.p(CON), P(0, wa, ya), P(1, wa, ya), P(1, wa, yb), P(0, wa, yb)); quadP(B.p(r % 5 === 4 ? CON : SEAT), P(0, wa, yb), P(1, wa, yb), P(1, wb, yb), P(0, wb, yb)); }
    quadP(B.p(CON2), P(0, 0, 0.3), P(1, 0, 0.3), P(1, 0, 1.2), P(0, 0, 1.2)); quadP(B.p(CON2), P(0, 1, 0.3), P(1, 1, 0.3), P(1, 1, YG + 1.1), P(0, 1, YG + 1.1));
    for (const u of [0, 1]){ const Q = [P(u, 0, 0.3), P(u, 0, 1.2), P(u, 1, YG), P(u, 1, YG + 1.1), P(u, 1, 0.3)]; for (let i = 1; i < Q.length - 1; i++) triP(B.p(CON2), Q[0], Q[i], Q[i+1]); }
    for (let u = 0.04; u < 1; u += 0.07){ const a = P(u, 1, YG + 1.1); segP(B.p(CAB), a, [a[0], YG + 2.1, a[2]], 0.04, 3); }
    const m = P(0.5, 1.02, 0), ang = Math.atan2(fb[1] - fa[1], fb[0] - fa[0]);
    for (const d of [-4.5, 4.5]) boxP(B.p(CAB), 0.5, 13, 0.5, m[0] + Math.cos(ang)*d, 0.3, m[2] + Math.sin(ang)*d);
    boxP(B.p(SCR), 11, 5.2, 0.6, m[0], 8.2, m[2], -ang); boxP(B.p(CAB), 11.6, 0.4, 0.8, m[0], 13.4, m[2], -ang); }
  // ---- the pitch (OSM w433784770 field, 115 x 74 m with run-offs; the playing area 98 x 63.5 m, natural grass since 2025): turf with
  // mowing stripes and the standard white markings, on a thin skirt so it never floats over lower ground ----
  { const pc = [12.9, -4.0], pa = Math.atan2(62.7 - -19.0, 26.9 - -54.1), f = frame(pc[0], pc[1], pa), GR = {c:'#5f8f48', m:0, lk:0.15}, GR2 = {c:'#6a9a52', m:0, lk:0.15}, LN = {c:'#f4f4ee', m:0, lk:0.3}, Y = 0.08;
    const FLD = polyF(f, rectO(-57, 57, -36.5, 36.5)); capP(B.p(GR), FLD, Y - 0.01); wallP(B.p(GR), FLD, -2, Y - 0.01);
    for (let i = 0; i < 14; i += 2){ const u = -49 + i*7; capP(B.p(GR2), polyF(f, rectO(u, u + 7, -31.75, 31.75)), Y); }
    const ln = (u0, u1, v0, v1) => capP(B.p(LN), polyF(f, rectO(u0, u1, v0, v1)), Y + 0.01), w = 0.12;
    ln(-49, 49, -31.75, -31.75 + w); ln(-49, 49, 31.75 - w, 31.75); ln(-49, -49 + w, -31.75, 31.75); ln(49 - w, 49, -31.75, 31.75); ln(-w/2, w/2, -31.75, 31.75);
    for (const s of [-1, 1]){ const ug = s*49; ln(Math.min(ug, ug - s*16.5), Math.max(ug, ug - s*16.5), -20.16, -20.16 + w); ln(Math.min(ug, ug - s*16.5), Math.max(ug, ug - s*16.5), 20.16 - w, 20.16);
      ln(Math.min(ug - s*16.5, ug - s*16.5 + s*w), Math.max(ug - s*16.5, ug - s*16.5 + s*w), -20.16, 20.16);
      ln(Math.min(ug, ug - s*5.5), Math.max(ug, ug - s*5.5), -9.16, -9.16 + w); ln(Math.min(ug, ug - s*5.5), Math.max(ug, ug - s*5.5), 9.16 - w, 9.16);
      ln(Math.min(ug - s*5.5, ug - s*5.5 + s*w), Math.max(ug - s*5.5, ug - s*5.5 + s*w), -9.16, 9.16);
      // goals: posts and crossbar 7.32 x 2.44 m
      for (const v of [-3.66, 3.66]){ const p = f(ug + s*0.1, 0, v); segP(B.p(LN), [p[0], Y, p[2]], [p[0], Y + 2.44, p[2]], 0.06, 6); }
      segP(B.p(LN), f(ug + s*0.1, Y + 2.44, -3.66), f(ug + s*0.1, Y + 2.44, 3.66), 0.06, 6); }
    { const C = []; for (let i = 0; i <= 32; i++){ const a = i/32*TAU; C.push(f(Math.cos(a)*9.15, Y + 0.012, Math.sin(a)*9.15)); } for (let i = 0; i < 32; i++){ const a = C[i], b = C[i+1], ia = f(Math.cos(i/32*TAU)*9.03, Y + 0.012, Math.sin(i/32*TAU)*9.03), ib = f(Math.cos((i+1)/32*TAU)*9.03, Y + 0.012, Math.sin((i+1)/32*TAU)*9.03); quadP(B.p(LN), ia, a, b, ib); } } }
  // ---- the block behind the north-west goal (OSM w420392225, app 17.5 m) and the low structure behind the south-east goal (app 6.3 m) ----
  foundP(B.p(FOUND50), NB.r, 0.3); wallP(B.p(CON), NB.r, 0.3, 17.5); capP(B.p(ROOF50), NB.r, 17.5); winP(B, NB.r, 1.0, 17, 3.6, 3.0, 1.8, 1.6, GLA, {minL:5}); wallP(B.p(CON), offP(NB.r, -0.1), 17.5, 18.4);
  { const S = [[69.4, 26.6], [67.2, 23.6], [25.9, 65.1], [28.4, 67.4]]; foundP(B.p(FOUND50), S, 0.3); wallP(B.p(CON2), S, 0.3, 6.3); capP(B.p(ROOF50), S, 6.3);
    for (const e of edgesF(S)) if (e.L > 20) for (let u = 3; u < e.L - 2; u += 6) shapeP(B.p(DOOR), rectO(u - 1.2, u + 1.2, 0.3, 3.0), e.F, 0.05); }
  B.flush(g); return g; }});
}
