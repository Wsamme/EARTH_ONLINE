// ================= one-north, Buona Vista and Holland (medium detail) =================

// ---- The Metropolis, 9-11 North Buona Vista Drive (sgmetropolis): two office towers completed November 2013 (Ho Bee), Tower 1 113 m,
// 23 floors, DCA Architects (skyscrapercenter). Anchor confirmed: OSM w1563020891 "The Metropolis Tower 2" (parts w1563020897, 21 levels,
// and w1563020896, 20 levels) and w1563020894 "The Metropolis Tower 1" (part w1563020898, 23 levels), the 2-storey retail part w1563020895 and
// the glass canopies w1563020892 / w1563020893 (OSM roof height 5), inside the OSM landuse w159814821 "The Metropolis". The app stores the
// complex as one 66 m footprint, which this key replaces. Estimates: Tower 2's height (scaled from Tower 1's 113 m by its 21 levels: ~103 m),
// retail height, facade rhythm. Night: lit windows.
{
const C0 = pcen(D.met.B[0].r), L = PD('met', C0), [T2, T2a, T2b, CAN1, RET, CAN2, T1, T1a] = L;
K50('sgmetropolis', '达都汇', 'The Metropolis', D.met.A, C0, {r:rOf(L.slice(0, 8).map(b => b.r)) + 2, h:113, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#557080', 4.9, 2.4), FR = STs('#d4d9dc', 0.6), MUL = STs('#aeb6bb', 0.55), W = STs('#dcdad3', 0.5), CAN = {c:'#a9c1c8', m:0, lk:0.8, op:0.6};
  // podium / retail (Tower 1's outline minus its shaft; the retail part) at ~10 m
  foundP(B.p(FOUND50), T1.r); mall50(B, T1.r, 0, 10, {wall:W, wall2:FR, gl:GLs('#3f5866', 5, 2.6), fh:5, par:0.8, fin:false});
  mall50(B, RET.r, 0, 10.2, {wall:W, wall2:FR, gl:GLs('#3f5866', 5, 2.6), fh:5, par:0.8, fin:false});
  // Tower 1 (113 m) and Tower 2 (two parts, ~103 m / ~98 m)
  for (const [P, yt] of [[T1a.r, 109], [T2a.r, 99], [T2b.r, 94]]){
    shaft50(B, P, yt, {sty:'cw', gl:GL, fr:FR, mul:MUL, band:FR, fh:4.9, bay:3.0, lob:8, par:0, plant:false});
    crown50(B, P, yt, yt + 4.2, FR, 3.2); plantP(B, P, yt, 0.35, 3.0); lavP(B.p(LAV50), [P[0], P[Math.floor(P.length/2)]], yt + 4.4); }
  // glass canopies on slender posts at 5 m
  for (const Q of [CAN1.r, CAN2.r]){ capP(B.p(CAN), Q, 5); capDn(B.p(CAN), Q, 4.8); for (const [x, z] of alongP(offP(Q, 0.6), 8)) segP(B.p(MUL), [x, 0.3, z], [x, 4.8, z], 0.15, 6); }
  B.flush(g); return g; }});
}

// ---- One Holland Village Residences, Holland Road (sgonehollandv): 154 m, 33 floors, 2024 (Wikipedia list). Anchor corrected: the targets row
// sat on the One Holland Village mall (w1226724186); the residences lie in the OSM landuse w1115510660 "One Holland Village Residences" ~130 m
// north (refs SC/lm50/sg50f/ref_sg50f_2.json). The key stands on the tallest block, OSM w1115524529 (34 levels; app 113.4 m), with the
// serviced-apartment / residential block w1115524527 (parts 7 levels, 19 levels from level 1, 28 levels; app 23.7 / 63.3 / 93 m) and the
// 3-storey blocks w1115524518; a small app house north of the tower (8.3 m) lies under the hull and is rebuilt plainly. Only the 154 m of the tallest block is verified; the other blocks keep their app (OSM-level) heights.
// Estimates: facade rhythm, ledges, crown. Night: lit windows.
{
const C0 = pcen(D.ohv.B[0].r), L = PD('ohv', C0), [T, S, LOW] = L;
K50('sgonehollandv', '荷兰村一号', 'One Holland Village Residences', D.ohv.A, C0, {r:rOf(L.map(b => b.r)) + 2, h:154, lt:{m:1, c:'#fff0d8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e9e3d6', 0.55), W2 = STs('#c9b9a0', 0.45), GL = GLs('#33434c', 3.3, 2.0), LED = STs('#f3efe6', 0.55);
  baseP(B, T.r, 6); resT50(B, T.r, 6, 150, {wall:W, gl:GLs('#33434c', 4.3, 2.0), ledge:LED, fh:4.3, ld:1.1, fin:W2, fb:6});
  wallP(B.p(W2), offP(T.r, 0.5), 150, 154); plantP(B, T.r, 150, 0.4, 3); lavP(B.p(LAV50), [T.r[0], T.r[26]], 154.2);
  for (const q of S.p){ const yb = q.b < 0.6 ? 0 : q.b;
    if (yb < 0.6) foundP(B.p(FOUND50), q.r); else capDn(B.p(W), q.r, yb);
    resT50(B, q.r, Math.max(0.3, yb), q.t, {wall:q.t < 30 ? W2 : W, gl:GL, ledge:LED, fh:3.3, ld:0.9}); }
  for (const q of LOW.p){ foundP(B.p(FOUND50), q.r); low50(B, q.r, 0.3, q.t, {wall:W2, gl:GL, fh:3.4, par:0.9}); }
  plainX(B, 'ohv', C0);
  B.flush(g); return g; }});
}

// ---- Rochester Commons, 1 Rochester Park (sgrochester): CapitaLand integrated development completed 2021-22 (Gensler design architect, DCA
// Architects architect of record): a 17-storey tower with a 135-unit hotel on level 2 and levels 4-7, a learning centre on parts of levels 2-3,
// offices on levels 8-17, a sky garden on a green trail (CapitaLand release; e-architect); ~75 m (skyscrapercenter, an estimate from the
// floor count; used here as an estimate). Anchor corrected: the targets row sat on the old Rochester Mall (w167472305); the key stands on OSM
// w1165661049 (building=commercial, 17 levels; app 12.1 m) inside the OSM landuse w712978795 "Rochester Commons" (refs
// SC/lm50/sg50f/ref_sg50f_1.json). The heritage bungalows of the development stay app buildings, except two that the hull of the concave plan would hide (8.1 / 14.5 m with a raised piece, rebuilt plainly at their data heights). Estimates: the hotel / office facade change,
// floor heights, sky-garden form. Night: lit windows.
{
const C0 = pcen(D.roc.B[0].r), [M] = PD('roc', C0);
K50('sgrochester', 'Rochester Commons', 'Rochester Commons', D.roc.A, C0, {r:rOf([M.r]) + 2, h:75, lt:{m:1, c:'#f6f4ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = M.r;
  const GL = GLs('#4b6470', 4.2, 2.6), FR = STs('#e3e1da', 0.6), W = STs('#d6d2c8', 0.5), GLh = GLs('#3a4a52', 3.6, 1.8);
  baseP(B, P, 6);
  tw50(B, P, 6, 31, {sty:'punch', fr:W, gl:GLh, fh:3.6, bay:3.0, ww:1.6, wh:2.0});
  ledgeP(B.p(FR), P, 31, 32.5, 9, 0.8, 0.4); capP(B.p(GRN50), offP(P, -0.8), 31.6);
  tw50(B, offP(P, 1.2), 32, 72, {sty:'fin', gl:GL, fr:FR, mul:FR, fh:4.2, bay:3.0, fd:0.6, fw:0.25});
  wallP(B.p(FR), offP(P, 1.15), 72, 75); plantP(B, offP(P, 1.2), 72, 0.35, 2.6);
  const R = LMCTX.rng; for (const [x, z] of alongP(offP(P, 2.2), 9)) treeP(B.p('#5b4a3a'), B.p(GRN50b), x, 72.2, z, 0.8, R);
  plainX(B, 'roc', C0);
  B.flush(g); return g; }});
}

// ---- Galaxis, 1 Fusionopolis Place (sggalaxis): OSM w175841412 "Galaxis" (17 levels) plus two app pieces on its east side (one raised from
// 4.2 m); app top 44.1 m kept (data, not verified; OSM's 17 levels suggest more). The 19 m app block in the bend of the plan (OSM w1079064058,
// building=yes, layer=-1: an underground structure the app extrudes above ground) is left hidden under the hull. Estimates: facade, atrium skylight, roof. Night: lit windows.
{
const C0 = pcen(D.gal.B[0].r), L = PD('gal', C0), [M, X1, X2] = L;
K50('sggalaxis', 'Galaxis', 'Galaxis', D.gal.A, C0, {r:rOf(L.map(b => b.r)) + 2, h:46, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#4a6672', 4.0, 2.6), FR = STs('#d7dbdc', 0.6), MUL = STs('#9fa9ad', 0.55), SKY = {c:'#a8c3cb', m:0, lk:0.8, glow:'#ffe6c0', gk:0.3};
  shaft50(B, M.r, 44.1, {sty:'rib', gl:GL, fr:FR, mul:MUL, fh:4.0, bay:3.0, sh:1.0, lob:5, par:1.4, plant:false});
  capP(B.p(SKY), scP(M.r, 0.45), 44.3); plantP(B, scP(M.r, 0.8), 44.1, 0.3, 2.6);
  partP(B, X2.r, 0, 44.1, {sty:'rib', gl:GL, fr:FR, mul:MUL, fh:4.0, bay:3.0});
  partP(B, X1.r, 4.2, 44.1, {sty:'rib', gl:GL, fr:FR, mul:MUL, fh:4.0, bay:3.0});
  B.flush(g); return g; }});
}

// ---- Nucleos, 21 Biopolis Road (sgnucleos): OSM r21450449 "Nucleos" (7 levels; app 30.9 m) plus two app pieces on its west side (one raised
// from 4.2 m: a link). Estimates: facade, fins, roof plant. Night: lit windows.
{
const C0 = pcen(D.nuc.B[0].r), L = PD('nuc', C0), [M, X1, X2] = L;
K50('sgnucleos', 'Nucleos', 'Nucleos', D.nuc.A, C0, {r:rOf(L.map(b => b.r)) + 2, h:33, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const GL = GLs('#4f6b74', 4.2, 2.6), FR = STs('#e2e0d9', 0.6), FIN = STs('#c6c2b8', 0.5);
  shaft50(B, M.r, 30.9, {sty:'fin', gl:GL, fr:FR, mul:FIN, fh:4.2, bay:2.4, fd:0.8, fw:0.3, lob:5, par:1.2, ps:0.3});
  partP(B, X2.r, 0, 30.9, {sty:'fin', gl:GL, fr:FR, mul:FIN, fh:4.2, bay:2.4});
  partP(B, X1.r, 4.2, 30.9, {sty:'fin', gl:GL, fr:FR, mul:FIN, fh:4.2, bay:2.4});
  B.flush(g); return g; }});
}
