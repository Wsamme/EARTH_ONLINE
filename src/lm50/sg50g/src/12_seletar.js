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
