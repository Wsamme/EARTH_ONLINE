// ================= Choa Chu Kang and Bukit Panjang (medium detail) =================

// ---- Lot One Shoppers' Mall, 21 Choa Chu Kang Avenue 4 (sglotone): OSM w173131856 (5 levels; app 17.7 m). Estimates: facade, colours.
// Night: lit windows.
{
const C0 = pcen(D.lot.B[0].r), [M] = PD('lot', C0);
K50('sglotone', 'Lot One', "Lot One Shoppers' Mall", D.lot.A, C0, {r:rOf([M.r]) + 3, h:19, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 17.7, {wall:STs('#e9e5dc', 0.55), wall2:STs('#b44a36', 0.4), gl:GLs('#3d5868', 4.2, 2.6), fh:4.2, gk:0.4, par:1.0, fb:7});
  plantP(B, scP(M.r, 0.55), 17.7, 0.4, 2.8);
  B.flush(g); return g; }});
}

// ---- Bukit Panjang Plaza, 1 Jelebu Road (sgbpplaza): OSM w173144799 (4 levels; app 14.4 m). Estimates: facade, colours. Night: lit windows.
{
const C0 = pcen(D.bpp.B[0].r), [M] = PD('bpp', C0);
K50('sgbpplaza', '武吉班让广场', 'Bukit Panjang Plaza', D.bpp.A, C0, {r:rOf([M.r]) + 3, h:16, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  mall50(B, M.r, 0, 14.4, {wall:STs('#ebe7de', 0.55), wall2:STs('#5f7d8c', 0.4), gl:GLs('#3d5868', 4.2, 2.6), fh:4.2, gk:0.4, par:1.0, fb:7});
  plantP(B, scP(M.r, 0.55), 14.4, 0.4, 2.6);
  B.flush(g); return g; }});
}

// ---- Hillion Mall and Hillion Residences, 17 Petir Road (sghillion): OSM w364073828 "Hillion Mall" (4 levels; app 14.4 m) with the app's
// other mall pieces (14.4 m, one raised from 4.2 m) and the three Hillion Residences towers w364075080 / w464123053 / w464123054 (OSM 23 levels
// from level 4; app 13.2-77.1 m) on the podium; the small canopy pieces. Estimates: facades, colours, tower balcony rhythm. Night: lit windows.
{
const C0 = pcen(D.hil.B[0].r), L = PD('hil', C0);
K50('sghillion', 'Hillion Mall', 'Hillion Mall', D.hil.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:79, lt:{m:1, c:'#f4f7ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#e8e6e0', 0.55), W2 = STs('#7a8f9a', 0.4), GL = GLs('#3d5868', 4.2, 2.6), RW = STs('#efece6', 0.55), RL = STs('#cdc8bd', 0.45), RG = GLs('#4a5a62', 2.85, 2.4);
  for (const b of L){ const P = b.r;
    if (b.b > 10){ capDn(B.p(RW), P, b.b); resT50(B, P, b.b, b.h, {wall:RW, gl:RG, ledge:RL, fh:2.78, par:2.0}); }
    else if (b.b > 0.6) raisedP(B, P, b.b, b.h, W, ROOF50, 0);
    else if (areaP(P) < 80){ foundP(B.p(FOUND50), P); hallP(B, P, b.h - 0.6, 0.6, 5, ROOF50, STs('#cfd1cf', 0.5)); }
    else mall50(B, P, 0, b.h, {wall:W, wall2:W2, gl:GL, fh:4.2, gk:0.4, par:1.0, fb:7}); }
  B.flush(g); return g; }});
}

// ---- ITE College West, 1 Choa Chu Kang Grove (sgitewest): OSM r15741385 (the central school building, no name tag; app 15.8 m) with Blocks 1-6
// round it (OSM names, 7 levels; app 24.3 / 30.9 m). Estimates: facades (white with window rows, coloured spandrels), roofs. Night: lit windows.
{
const C0 = pcen(D.itew.B[0].r), L = PD('itew', C0);
K50('sgitewest', '工艺教育学院西区学院', 'ITE College West', D.itew.A, C0, {r:rOf(L.map(b => b.r)) + 3, h:32, lt:{m:1, c:'#f4f7ff', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB();
  const W = STs('#eeede8', 0.55), W2 = STs('#4f7aa0', 0.4), GL = GLs('#3f5662', 3.5, 2.4);
  for (const b of L){ const P = b.r, y1 = b.h; foundP(B.p(FOUND50), P); lobby50(B, P, 0.3, 4.0, 0.9); capDn(B.p(W), P, 4.0);
    wallP(B.p(W), P, 4.0, y1); capP(B.p(ROOF50), P, y1); wallP(B.p(W2), offP(P, -0.1), y1, y1 + 1.0);
    for (let y = 4.0 + 3.5; y < y1 - 0.5; y += 3.5){ bandAtP(B.p(GL), P, y - 2.6, 2.0, 0.06); }
    ribP(B.p(W2), P, 4.0, y1, 3.5, 0.5, 0.08); plantP(B, P, y1, 0.25, 2.4); }
  B.flush(g); return g; }});
}
