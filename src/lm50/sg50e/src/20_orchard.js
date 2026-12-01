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
