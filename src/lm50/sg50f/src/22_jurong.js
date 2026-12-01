// ================= Jurong East, Jurong Gateway, Clementi, Bukit Timah, Boon Lay and Upper Jurong (medium detail) =================

// ---- JEM, 50 Jurong Gateway Road (sgjem): OSM r13156866 "JEM" (Jurong East Mall, 6 levels; app 21 m) with OSM w368005256 "JEM Tower"
// (office, 11 levels from level 6; the app's 19.8-37.5 m is far too low for 11 storeys). Estimates: the office tower top (~62 m from its
// levels), facade rhythm, the planted roof terraces (seen in the satellite view). Night: lit windows.
{
const C0 = pcen(D.jem.B[0].r), L = PD('jem', C0), [M, T] = L;
K50('sgjem', 'JEM', 'JEM', D.jem.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:62, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#d9d6cd', 0.5), W2 = STs('#8f969a', 0.45), GL = GLs('#3f5866', 4.2, 2.6), GLt = GLs('#506c78', 3.8, 2.4), FR = STs('#d3d7d9', 0.6);
  mall50(B, M.r, 0, 21, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.4, par:1.0, fb:7});
  capP(B.p(GRN50), offP(M.r, 6), 21.2);
  const R = LMCTX.rng; for (const [x, z] of alongP(offP(M.r, 4), 11)) if (!inPolyS(offP(T.r, -3), x, z)) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 21.2, z, 0.9, R);
  capDn(B.p(W), T.r, 19.8); tw50(B, T.r, 21, 62, {sty:'rib', gl:GLt, fr:FR, mul:FR, fh:3.8, bay:3.0, sh:1.0});
  wallP(B.p(FR), offP(T.r, -0.1), 62, 63.4); plantP(B, T.r, 62, 0.35, 2.8);
  B.flush(g); return g; }});
}

// ---- Westgate, 3 Gateway Drive (sgwestgate): the mall, OSM w158234014 "Westgate" (5 levels, building:colour #8b7f79, stone) - not in the app
// data, so the model stands on open ground there - and Westgate Tower, OSM w368005268 (office; glass part w679781363, building:colour
// #5e6f7d, 28 levels from level 5, plus a 2-level crown part; app 93 / 99.6 m kept). Estimates: mall height (~26 m for 5 levels), facade
// rhythm. Night: lit windows.
{
const C0 = pcen(D.wg.B[0].r), L = PD('wg', C0), [M, TC, TS] = L;
K50('sgwestgate', '西城', 'Westgate', D.wg.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:100, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#8b7f79', 0.4), W2 = STs('#b9b0a7', 0.45), GL = GLs('#3f5866', 5, 2.6), GLt = GLs('#5e6f7d', 3.8, 2.4), FR = STs('#cdd2d4', 0.6);
  mall50(B, M.r, 0, 26, {wall:W, wall2:W2, gl:GL, fh:5, gk:0.35, par:1.0, fb:8});
  plantP(B, scP(M.r, 0.6), 26, 0.5, 3);
  const S = TS.p[0].r, C = TC.p[0].r;
  foundP(B.p(FOUND50), TS.r); wallP(B.p(LOB50), offP(TS.r, 1), 0.3, 16.5); capDn(B.p(FR), S, 16.5);
  tw50(B, S, 16.5, 93, {sty:'cw', gl:GLt, fr:FR, mul:FR, band:FR, fh:3.8, bay:3.0});
  wallP(B.p(FR), C, 92.4, 99.6); capP(B.p(ROOF50), C, 99.6); lavP(B.p(LAV50), [C[0], C[8]], 99.8);
  B.flush(g); return g; }});
}

// ---- Ng Teng Fong General Hospital, 1 Jurong East Street 21 (sgntfgh): OSM w368005263 (hospital) with the app's ward-block parts
// w368005261 (13.2-53.4 m) and w368005262 (13.2-33.6 m) on a podium (data heights, not verified). Estimates: podium height (13.2 m, the parts'
// base), window rhythm, planter ledges on the ward blocks. Night: lit windows.
{
const C0 = pcen(D.ntf.B[0].r), L = PD('ntf', C0), [M, M2] = L;
K50('sgntfgh', '黄廷方综合医院', 'Ng Teng Fong General Hospital', D.ntf.A, C0, {r:rOf([M.r]) + 2, h:56, lt:{m:1, c:'#fff2dc', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#ece8de', 0.55), W2 = STs('#b7b1a3', 0.45), GL = GLs('#3e4b54', 3.4, 2.0), GRN = GRN50;
  mall50(B, M.r, 0, 13.2, {wall:W, wall2:W2, gl:GL, fh:4.4, gk:0.45, par:1.0, fin:false});
  for (const [Q, yt] of [[M.p[0].r, 53.4], [M2.p[0].r, 33.6]]){
    wallP(B.p(W), Q, 13.2, yt); capP(B.p(ROOF50), Q, yt); winP(B, Q, 13.6, yt - 0.4, 3.4, 2.6, 1.6, 1.9, GL, {minL:3});
    ledgeP(B.p(W2), Q, 16.6, yt, 3.4, 0.7, 0.2); for (let y = 17.0; y < yt - 1; y += 6.8) ledgeP(B.p(GRN), Q, y, y + 0.5, 99, 0.6, 0.5);
    wallP(B.p(W2), offP(Q, -0.1), yt, yt + 1.2); plantP(B, Q, yt, 0.25, 2.6); }
  B.flush(g); return g; }});
}

// ---- Vision Exchange, 2 Venture Drive (sgvisionexchange): OSM w368005267 "Vision Exchange" (25 levels; app 83.7 m = OSM levels, kept).
// The satellite view shows a long slab tower on a landscaped podium filling the plot; the slab's exact position on the plot is an estimate
// (centred, 30 m deep). Estimates: podium height, facade. Night: lit windows.
{
const C0 = pcen(D.vx.B[0].r), [M] = PD('vx', C0);
K50('sgvisionexchange', 'Vision Exchange', 'Vision Exchange', D.vx.A, C0, {r:rOf([M.r]) + 2, h:86, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const W = STs('#d4d4ce', 0.5), GL = GLs('#3c5160', 3.4, 2.4), FR = STs('#b8bfc3', 0.6);
  mall50(B, P, 0, 9, {wall:W, wall2:FR, gl:GLs('#3f5866', 4.5, 2.6), fh:4.5, par:1.0, fin:false}); capP(B.p(GRN50), offP(P, 2), 9.2);
  const X = obb50(P), um = (X.u0 + X.u1)/2, vm = (X.v0 + X.v1)/2, T = rectF(X.f, X.u0 + 10, X.u1 - 16, vm - 15, vm + 15).filter(Boolean);
  void um; tw50(B, T, 9, 83.7, {sty:'cw', gl:GL, fr:FR, mul:FR, band:FR, fh:3.0, bay:3.0}); capDn(B.p(W), T, 9.0);
  wallP(B.p(FR), offP(T, -0.1), 83.7, 85.5); plantP(B, T, 83.7, 0.35, 2.8);
  B.flush(g); return g; }});
}

// ---- IMM, 2 Jurong East Street 21 (sgimm): OSM w33543880 "IMM" (5 levels; app 17.7 m kept). The IMM car park (app 15.7 m) lies under the hull of the concave
// plan and is rebuilt plainly at its data height.
// Estimates: shopfront and facade bands, roof plant. Night: warm shop glow.
{
const C0 = pcen(D.imm.B[0].r), [M] = PD('imm', C0);
K50('sgimm', 'IMM', 'IMM', D.imm.A, C0, {r:rOf([M.r]) + 3, h:19, lt:{m:1, c:'#ffecc8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 17.7, {wall:STs('#d8d2c4', 0.45), wall2:STs('#9a9c98', 0.4), gl:GLs('#3f5866', 4, 2.6), fh:4, gk:0.3, par:1.0, fb:9});
  for (const s of [0.25, 0.5]) plantP(B, scP(M.r, s), 17.7, 0.6, 2.8);
  plainX(B, 'imm', C0);
  B.flush(g); return g; }});
}

// ---- JTC Summit, 8 Jurong Town Hall Road (sgcpfjurong): 142 m (Wikipedia list text), completed 2000. OSM w33738028 "JTC Summit" (4-level
// glass base, building:colour #6b8f92) with the tower parts w463193388 (concrete, #bebdb0) and w368005257 (glass, #6b8f92), both 32 levels
// from level 4, height 142; the app's tower parts stop at 106.2 m. Estimates: storey rhythm, crown. Night: lit windows.
{
const C0 = pcen(D.jtc.B[0].r), [M] = PD('jtc', C0), P = M.p;
K50('sgcpfjurong', '裕廊集团大厦', 'JTC Summit', D.jtc.A, C0, {r:rOf([M.r]) + 2, h:142, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#6b8f92', 4.0, 2.4), CON = STs('#bebdb0', 0.5), FR = STs('#d6d8d4', 0.6);
  mall50(B, M.r, 0, 13.2, {wall:FR, wall2:CON, gl:GLs('#6b8f92', 4.4, 2.6), fh:4.4, par:0.8, fin:false});
  const tw = P.filter(q => q.b > 13);
  tw.forEach((q, i) => { const big = q.r.length > 5;
    if (big) tw50(B, q.r, 13.2, 138, {sty:'cw', gl:GL, fr:FR, mul:FR, band:FR, fh:3.9, bay:2.6});
    else tw50(B, q.r, 13.2, 142, {sty:'punch', fr:CON, gl:GLs('#2e3b40', 3.9, 1.6), fh:3.9, bay:2.4, ww:0.9, wh:2.2}); });
  const G = tw.filter(q => q.r.length > 5)[0]; if (G){ crown50(B, G.r, 138, 142, FR, 3); plantP(B, G.r, 138, 0.35, 3); lavP(B.p(LAV50), [G.r[0], G.r[4]], 142.4); }
  B.flush(g); return g; }});
}

// ---- Jurong Regional Library, 21 Jurong East Central 1 (sgjurongeastst): OSM w103751890 "Jurong Regional Library" (4 levels; app 14.4 m).
// Estimates: glazing bands, sun-shading fins, roof. Night: warm glow.
{
const C0 = pcen(D.jrl.B[0].r), [M] = PD('jrl', C0);
K50('sgjurongeastst', '裕廊区域图书馆', 'Jurong Regional Library', D.jrl.A, C0, {r:rOf([M.r]) + 2, h:16, lt:{m:1, c:'#ffecc8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 16.2, {wall:STs('#e6e2d8', 0.55), wall2:STs('#a59f92', 0.45), gl:GLs('#405866', 4, 2.6), fh:4, gk:0.55, par:0.9, fb:3.2, can:false});
  plainX(B, 'jrl', C0);
  B.flush(g); return g; }});
}

// ---- The Clementi Mall, 3155 Commonwealth Avenue West (sgclementimall): OSM w118994815 "The Clementi Mall" (5 levels) with the residential
// tower part w445015400 rising above it (app 16.5-139.2 m, data). The app stores only the tower part, so the mall body is added here.
// Estimates: mall height (16.5 m, the tower part's base), facade, the tower's ledges. Night: lit windows, warm shop glow.
{
const C0 = pcen(D.cm.B[0].r), [M] = PD('cm', C0);
K50('sgclementimall', '金文泰广场', 'The Clementi Mall', D.cm.A, C0, {r:rOf([M.r]) + 3, h:140, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e2ddd2', 0.5), W2 = STs('#9c9a95', 0.4), GL = GLs('#3e4b54', 3.0, 1.8), LED = STs('#f0ede6', 0.55);
  mall50(B, M.r, 0, 16.5, {wall:W, wall2:W2, gl:GLs('#3f5866', 4, 2.6), fh:4, gk:0.35, par:1.0, fb:8});
  const T = M.p.filter(q => q.b > 10)[0]; if (T){ resT50(B, T.r, 16.5, 139.2, {wall:W, gl:GL, ledge:LED, fh:2.95, ld:0.8}); plantP(B, T.r, 139.2, 0.35, 2.4); }
  plainX(B, 'cm', C0);
  B.flush(g); return g; }});
}

// ---- Singapore Discovery Centre, 510 Upper Jurong Road (sgsdc): OSM w238927124 "Singapore Discovery Centre" (app 10.3 m). The satellite view
// shows a triangular main hall whose roof is covered by rows of solar panels on a light frame. Estimates: wall colours, glazing, panel rows. Night: warm glow.
{
const C0 = pcen(D.sdc.B[0].r), [M] = PD('sdc', C0);
K50('sgsdc', '新加坡探索中心', 'Singapore Discovery Centre', D.sdc.A, C0, {r:rOf([M.r]) + 2, h:12, lt:{m:0, c:'#ffecc8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 10.3, {wall:STs('#d9d5cb', 0.5), wall2:STs('#8e9599', 0.45), gl:GLs('#405866', 5, 2.6), fh:5, gk:0.4, par:0.9, fin:false, can:false});
  { const PV = {c:'#27303a', m:0, lk:0.9}, FRm = STs('#c9ccc8', 0.55), Q = offP(M.r, 2.0), X = obb50(Q);
    for (let v = X.v0 + 1; v < X.v1 - 1; v += 3.4){ const a = X.f.P(X.u0, v), b = X.f.P(X.u1, v); clipSeg(B.p(FRm), Q, a, b, 10.9, 0.12);
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L/2);
      for (let k = 0; k < n; k++){ const t0 = k/n, t1 = (k + 1)/n, p = [lerp(a[0], b[0], (t0 + t1)/2), lerp(a[1], b[1], (t0 + t1)/2)];
        if (inPolyS(Q, p[0], p[1])) boxP(B.p(PV), L/n, 0.12, 2.6, p[0], 11.0, p[1], -X.ang); } } }
  plainX(B, 'sdc', C0);
  B.flush(g); return g; }});
}

// ---- Jurong Point, 1 Jurong West Central 2 (sgjurongpoint): OSM r21400876 "Jurong Point" (mall, building:colour #c3c3c1, metal) with 12
// apartment parts (w4631917xx: 16 levels from level 3, #efefe3 concrete) on it; the app draws only the apartment parts (9.9-53.4 m) plus six
// unmatched pieces at the same heights, so the mall body (to 9.9 m, the parts' base) is added and every apartment block is rebuilt from the
// data. Estimates: mall facade, apartment window rhythm. Night: lit windows, warm shop glow.
{
const C0 = pcen(D.jp.B[0].r), L = PD('jp', C0), M = L[0];
K50('sgjurongpoint', '裕廊坊', 'Jurong Point', D.jp.A, C0, {r:rOf([M.r]) + 3, h:56, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#c3c3c1', 0.6), W2 = STs('#8f9497', 0.45), AW = STs('#efefe3', 0.55), GL = GLs('#3e4b54', 3.0, 1.8), LED = STs('#d9d8cf', 0.5);
  mall50(B, M.r, 0, 9.9, {wall:W, wall2:W2, gl:GLs('#3f5866', 4.5, 2.6), fh:4.5, gk:0.35, par:0.8, fb:9});
  const T = L[0].p.concat(L[1].p).map(q => ({r:q.r, b:q.b, t:q.t}));
  for (const x of L.slice(2)){ const c = pcen(x.r); if (!T.some(q => inPolyS(q.r, c[0], c[1]))) T.push({r:x.r, b:x.b, t:x.h}); }
  for (const q of T){ capDn(B.p(AW), q.r, q.b); slab50(B, q.r, q.b, q.t, {wall:AW, gl:GL, ledge:LED, fh:2.75}); }
  plainX(B, 'jp', C0);
  B.flush(g); return g; }});
}

// ---- Beauty World Centre, 144 Upper Bukit Timah Road (sgbeautyworld): OSM w117450954 "Beauty World Centre" (4 levels, building:colour
// #b3bfc0, concrete) with two tower parts (one OSM w464130154, 26 levels from level 4; app 13.2-86.4 m, data). The app stores only the
// parts, so the mall body (to 13.2 m) is added. Estimates: facade, ledges. Night: lit windows.
{
const C0 = pcen(D.bw.B[0].r), [M] = PD('bw', C0);
K50('sgbeautyworld', '美世界中心', 'Beauty World Centre', D.bw.A, C0, {r:rOf([M.r]) + 3, h:88, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#b3bfc0', 0.5), W2 = STs('#7f898b', 0.4), AW = STs('#e4e2da', 0.5), GL = GLs('#3e4b54', 3.0, 1.8), LED = STs('#cfcfc8', 0.5);
  mall50(B, M.r, 0, 13.2, {wall:W, wall2:W2, gl:GLs('#3f5866', 4.4, 2.6), fh:4.4, gk:0.35, par:0.9, fb:8});
  for (const q of M.p.filter(q => q.b > 10)){ resT50(B, q.r, 13.2, q.t, {wall:AW, gl:GL, ledge:LED, fh:2.8, ld:0.8}); plantP(B, q.r, q.t, 0.35, 2.4); }
  B.flush(g); return g; }});
}

// ---- SAFRA Jurong, 333 Boon Lay Way (sgsafrajurong): OSM w95656886 "SAFRA Jurong" (app 10.5 m). Estimates: facade, roof. Night: warm glow.
{
const C0 = pcen(D.saf.B[0].r), [M] = PD('saf', C0);
K50('sgsafrajurong', 'SAFRA裕廊', 'SAFRA Jurong', D.saf.A, C0, {r:rOf([M.r]) + 2, h:12, lt:{m:1, c:'#ffecc8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 10.5, {wall:STs('#e4e0d6', 0.5), wall2:STs('#8a9396', 0.45), gl:GLs('#405866', 4.5, 2.6), fh:4.5, gk:0.4, par:0.9, fb:7});
  plainX(B, 'saf', C0);
  B.flush(g); return g; }});
}
