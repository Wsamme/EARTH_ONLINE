// ================= Kallang Theatre, 1 Stadium Walk (sgkallangtheatre, hero) =================
// Verified: opened 7 April 1978 as a cinema (Chong Gay Theatres), five storeys, then the largest cinema in Southeast Asia (2,000 seats);
// bought by the Government in 1981 and converted by the PWD into a performing-arts theatre (completed May/June 1986, 1,744 seats);
// National Day Rally venue 1986-2000; closed 2007, reopened 2011 (Wikipedia; roots.gov.sg).
// Plan and massing from OSM: w172472786 (4 levels, concrete, building:colour #f1dca8, roof #dae0d2) over the whole 90 x 70 m plan; part
// w530728086 = the auditorium (levels 4-6, roof #aaa7a1) and part w530728085 = the stage / fly tower (levels 4-8, gabled roof along its
// length, roof #878d8f) standing against the south-west face on Stadium Walk. App heights: 13.2 / 20.4 / 27 m (data).
// Estimates: the foyer and entrance canopy on the south-east face (towards the stadium; the stage backs onto Stadium Walk and Leisure
// Park Kallang adjoins the north-east face), pilaster rhythm, bands, glazing, plant. No lettering. Night: warm floodlight.
{
const C0 = pcen(D.kt.B[0].r), [M] = PD('kt', C0), AU = PO(M.p, 'w530728086', 1) || PO(M.p, 'w530728086'), FT = PO(M.p, 'w530728085', 1) || PO(M.p, 'w530728085');
K50('sgkallangtheatre', '加冷剧场', 'Kallang Theatre', D.kt.A, C0, {r:rOf([M.r]), h:30, lt:{m:0, c:'#fff0d8', k:0.7}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = {c:'#f1dca8', m:0, lk:0.55}, W2 = {c:'#dcc590', m:0, lk:0.5}, W3 = {c:'#c9b17c', m:0, lk:0.45}, RF = '#dae0d2', RA = '#aaa7a1', RT = '#878d8f',
    GL = {c:'#3c4a52', m:0, glow:'#ffe1b0', gk:0.9}, GL2 = GLs('#46545c', 3.3, 2.2), CAN = {c:'#efe9dc', m:0, lk:0.6}, STEP = '#cfc8ba', MUL = '#8c8a84';
  const P = M.r, E = edgesF(P);
  // edges: find the south-east face (normal pointing most to +z +x) = the entrance front, the south-west face (Stadium Walk)
  const front = E.slice().sort((a, b) => (b.nx + b.nz) - (a.nx + a.nz))[0], sw = E.slice().sort((a, b) => (b.nz - b.nx) - (a.nz - a.nx))[0];
  // ---- the four-storey base over the whole plan ----
  foundP(B.p(FOUND50), P, 0.3); wallP(B.p(W), P, 0.3, 13.2); capP(B.p(RF), P, 13.2); wallP(B.p(W), offP(P, -0.12), 13.2, 14.2); capP(B.p(W2), offP(P, -0.12), 14.22);
  bandAtP(B.p(W2), P, 0.3, 1.0, 0.08); bandAtP(B.p(W3), P, 12.4, 0.8, 0.2);
  for (const e of E){ if (e === front) continue; const n = Math.round(e.L/6.4), bw = e.L/n;
    for (let k = 1; k < n; k++) slabP(B.p(W2), rectO(k*bw - 0.45, k*bw + 0.45, 1.3, 12.4), e.F, 0, 0.45);
    if (e !== sw) for (let k = 0; k < n; k++) for (const y of [4.6, 8.0]) shapeP(B.p(GL2), rectO(k*bw + 1.4, (k + 1)*bw - 1.4, y, y + 1.6), e.F, 0.05);
    else for (let k = 1; k < n - 1; k += 3) shapeP(B.p('#6e6a60'), rectO(k*bw + 1.6, (k + 1)*bw - 1.6, 0.3, 3.6), e.F, 0.05); }
  // ---- foyer front (south-east): recessed glazed ground floor behind columns, upper foyer glazing, a long entrance canopy, steps ----
  { const F = front.F, L = front.L;
    shapeP(B.p(GL), rectO(3, L - 3, 0.6, 4.4), F, -1.8); for (let u = 3; u <= L - 3; u += 3.2) slabP(B.p(MUL), rectO(u - 0.08, u + 0.08, 0.6, 4.4), F, -1.8, -1.6);
    quadP(B.p(W2), F(3, 4.4, -1.8), F(L - 3, 4.4, -1.8), F(L - 3, 4.4, 0), F(3, 4.4, 0)); quadP(B.p(W2), F(3, 0.3, -1.8), F(3, 4.4, -1.8), F(3, 4.4, 0), F(3, 0.3, 0)); quadP(B.p(W2), F(L - 3, 0.3, 0), F(L - 3, 4.4, 0), F(L - 3, 4.4, -1.8), F(L - 3, 0.3, -1.8));
    for (let u = 6.2; u < L - 3; u += 6.4){ const p = F(u, 0, -0.3); segP(B.p(W), [p[0], 0.3, p[2]], [p[0], 4.4, p[2]], 0.35, 8); }
    shapeP(B.p(GL), rectO(4, L - 4, 5.4, 11.6), F, 0.05); for (let u = 4; u <= L - 4; u += 2.4) slabP(B.p(MUL), rectO(u - 0.07, u + 0.07, 5.4, 11.6), F, 0.05, 0.22);
    slabP(B.p(MUL), rectO(4, L - 4, 8.4, 8.7), F, 0.05, 0.25);
    const cu0 = L*0.25, cu1 = L*0.75; slabP(B.p(CAN), rectO(cu0, cu1, 4.6, 5.3), F, 0, 7.5);
    for (const u of [cu0 + 1, (cu0 + cu1)/2, cu1 - 1]){ const p = F(u, 0, 6.8); segP(B.p(CAN), [p[0], 0.3, p[2]], [p[0], 4.6, p[2]], 0.3, 8); }
    for (let i = 0; i < 3; i++) slabP(B.p(STEP), rectO(2 + i*0.3, L - 2 - i*0.3, 0.3, 0.45 + i*0.2), F, 0, 3.0 - i*0.9); }
  // ---- auditorium box (13.2 - 20.4 m) with a raised rim, and the fly tower (13.2 - 27 m) with its gabled roof ----
  { const A = AU.r; wallP(B.p(W), A, 13.2, 20.4); capP(B.p(RA), A, 20.4); wallP(B.p(W), offP(A, -0.1), 20.4, 21.2); bandAtP(B.p(W2), A, 19.6, 0.8, 0.15);
    for (const e of edgesF(A)){ const n = Math.round(e.L/5.5), bw = e.L/n; for (let k = 1; k < n; k++) slabP(B.p(W2), rectO(k*bw - 0.35, k*bw + 0.35, 13.2, 19.6), e.F, 0, 0.3); }
    plantP(B, A, 20.4, 0.3, 2.4); }
  { const T = FT.r, Es = edgesF(T).sort((a, b) => b.L - a.L), ax = Es[0].ang, c = pcen(T), f = frame(c[0], c[1], ax), loc = T.map(p => f.L(p[0], p[1]));
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [u, v] of loc){ u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    wallP(B.p(W), T, 13.2, 25.0); capP(B.p(RT), T, 25.0); bandAtP(B.p(W2), T, 24.3, 0.7, 0.15);
    hipF(B.p(RT), f, u0, u1, v0, v1, 25.0, 2.6, 0.3, true);
    for (const s of [0, 1]){ const u = s ? u1 : u0, F = (t, y, w) => f(u + (s ? 1 : -1)*(w || 0), y, t); slabP(B.p(W), [[v0, 25.0], [v1, 25.0], [(v0 + v1)/2, 27.6]], F, -0.05, 0.06); }
    for (const e of edgesF(T)){ const n = Math.round(e.L/4.2), bw = e.L/n; for (let k = 1; k < n; k++) slabP(B.p(W2), rectO(k*bw - 0.3, k*bw + 0.3, 13.2, 24.3), e.F, 0, 0.25); } }
  B.flush(g); return g; }});
}
