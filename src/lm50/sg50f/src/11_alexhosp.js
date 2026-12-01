// ================= Alexandra Hospital, 378 Alexandra Road (sgalexhosp + _b, _c, _d, hero) =================
// Verified: built by the British Armed Forces as the Alexandra Military Hospital (URA conservation portal: built 1938; NLB Roots: opened 1940);
// "a simplified neo-Classical style typical of 1930s military buildings", reinforced concrete with infill local brick, pre-cast concrete vents
// and balustrades, high ceilings, large windows, overhanging eaves and generously shaded corridors, a carefully proportioned roof profile; five
// linked buildings set in generous grounds (URA); Blocks 1, 2 and 6 were gazetted for conservation in 2014 (Roots); the main block was "long,
// with three storeys and a basement" (postcolonialweb, after the Straits Times 1940). Anchor corrected: the targets row sat on the modern
// Block 26A (w109100986); the keys stand on the OSM historic blocks: sgalexhosp = Block 1 (w601862370, the long main block), sgalexhosp_b =
// Block 6 (w601450356), sgalexhosp_c = Block 2 (w601554083), sgalexhosp_d = Block 7 (w600053576, L-shaped, same roof and walls in the
// satellite view; not in the 2014 gazette list). Block 26A, Block 5 (red-tiled, later) and the small blocks between stay app buildings.
// The satellite view shows dark brown tiled hip roofs over white walls and flat-roofed white stair / entrance bays on Block 1.
// Estimates: storey height (3 storeys at ~4.3 m), roof pitch, verandah depth and pier rhythm, the bays' heights. Night: warm floodlight on
// the white walls, lit verandahs.
{
const AH_W = STs('#f2efe6', 0.6), AH_TR = STs('#dcd6c8', 0.5), AH_RF = {c:'#6e3b2c', m:0, lk:0.22}, AH_IN = {c:'#4b4a44', m:0, glow:'#ffe2b0', gk:0.55},
  AH_GL = GLs('#2f3a40', 4.3, 1.6), AH_BAL = STs('#e6e1d4', 0.55);
const AH_Y = 13.2, AH_FH = 4.3;
// one verandah block: frame f, rectangle u0..u1 x v0..v1; sides 'n','s','w','e' with verandahs (n: v = v0, s: v = v1, w: u = u0, e: u = u1)
function ahBlock(B, f, u0, u1, v0, v1, ver, roof, yTop){
  const yt = yTop || AH_Y, d = 2.4;
  const O = rectF(f, u0, u1, v0, v1);
  foundP(B.p(FOUND50), O); deepF(B, O); bandAtP(B.p(AH_TR), O, 0.3, 0.9, 0.1);
  // inner wall line (set back behind the verandahs)
  const iu0 = u0 + (ver.includes('w') ? d : 0), iu1 = u1 - (ver.includes('e') ? d : 0), iv0 = v0 + (ver.includes('n') ? d : 0), iv1 = v1 - (ver.includes('s') ? d : 0);
  const I = rectF(f, iu0, iu1, iv0, iv1);
  wallP(B.p(AH_W), I, 0.3, yt); capP(B.p(AH_W), O, yt);
  winP(B, I, 1.2, yt - 0.4, AH_FH, 3.6, 1.5, 2.6, AH_GL, {minL:3});
  // verandah floors, outer piers every ~3.6 m, pre-cast balustrades, a deep cornice band
  for (const s of ver){
    const R = s === 'n' ? [u0, u1, v0, v0 + d] : s === 's' ? [u0, u1, v1 - d, v1] : s === 'w' ? [u0, u0 + d, v0, v1] : [u1 - d, u1, v0, v1];
    const along = (s === 'n' || s === 's'), L = along ? u1 - u0 : v1 - v0, n = Math.max(2, Math.round(L/3.6));
    for (let y = AH_FH; y < yt - 1; y += AH_FH){ bxF(B.p(AH_TR), f, R[0], R[1], y - 0.3, y, R[2], R[3]); }
    for (let k = 0; k <= n; k++){ const t = k/n;
      const u = along ? lerp(u0 + 0.3, u1 - 0.3, t) : (s === 'w' ? u0 + 0.3 : u1 - 0.3), v = along ? (s === 'n' ? v0 + 0.3 : v1 - 0.3) : lerp(v0 + 0.3, v1 - 0.3, t);
      bxF(B.p(AH_W), f, u - 0.35, u + 0.35, 0.3, yt, v - 0.35, v + 0.35); }
    for (let y = AH_FH; y < yt - 1; y += AH_FH){ const b = along ? [u0, u1, s === 'n' ? v0 + 0.1 : v1 - 0.25, s === 'n' ? v0 + 0.25 : v1 - 0.1] : [s === 'w' ? u0 + 0.1 : u1 - 0.25, s === 'w' ? u0 + 0.25 : u1 - 0.1, v0, v1];
      bxF(B.p(AH_BAL), f, b[0], b[1], y, y + 1.05, b[2], b[3]); }
    bxF(B.p(AH_IN), f, R[0] + (along ? 0.4 : 0.5), R[1] - (along ? 0.4 : 0.5), 0.3, 0.32, R[2] + (along ? 0.5 : 0.4), R[3] - (along ? 0.5 : 0.4));
  }
  bandAtP(B.p(AH_TR), O, yt - 0.9, 0.9, 0.18);
  if (roof) hipF(B.p(AH_RF), f, u0, u1, v0, v1, yt, Math.min(5.0, (Math.min(u1 - u0, v1 - v0))*0.3), 1.2);
  else { wallP(B.p(AH_W), offP(O, -0.05), yt, yt + 1.0); capP(B.p(ROOF50), O, yt + 0.1); }
}
// flat-roofed white bay (stair / entrance tower) with vertical window slots
function ahBay(B, f, u0, u1, v0, v1, yt){
  const O = rectF(f, u0, u1, v0, v1); foundP(B.p(FOUND50), O); deepF(B, O); wallP(B.p(AH_W), O, 0.3, yt); capP(B.p(ROOF50), O, yt); wallP(B.p(AH_W), offP(O, -0.05), yt, yt + 0.9);
  for (const e of edgesF(O)) if (e.L > 3) { const n = Math.max(1, Math.round(e.L/3)); for (let k = 0; k < n; k++){ const u = (k + 0.5)*e.L/n; shapeP(B.p(AH_GL), rectO(u - 0.45, u + 0.45, 1.5, yt - 1.5), e.F, 0.06); } }
  bandAtP(B.p(AH_TR), O, yt - 0.7, 0.7, 0.15);
}
const AHK = (key, i, def, fn) => { const P0 = D.ah.B[i].r, C0 = pcen(P0);
  K50(key, '亚历山大医院', 'Alexandra Hospital', D.ah.A, C0, Object.assign({r:rOf([shP(P0, C0[0], C0[1])]) + 3, h:18, lt:{m:0, c:'#fff0d8', k:0.55, anim:'breathe'}, build(){
    const g = new THREE.Group(), B = mkB(); fn(B, C0); B.flush(g); return g; }}, def)); };
// Block 1 (frame along its spine: origin at its north-east corner, u runs south-west, v = 0 on the north-west face)
AHK('sgalexhosp', 0, {}, (B, C0) => {
  const f = frame(29.9 - C0[0], 0.4 - C0[1], -54.977*PI/180);
  ahBlock(B, f, -92.5, -9.2, 0, 17.6, 'ns', true);
  ahBay(B, f, -58.0, -42.3, 16.8, 24.5, 17.2);          // south-east entrance bay
  ahBay(B, f, -54.0, -39.6, -5.8, 0.3, 14.4);           // north-west porch bay
  ahBay(B, f, -9.4, 0.4, 0, 6.0, 15.6);                  // north-east end bay
  ahBay(B, f, -16.6, -7.8, 11.2, 19.4, 16.2);           // north-east stair tower
});
// Block 6 (rectangle 48.7 x 20.6 m)
AHK('sgalexhosp_b', 1, {label:false}, (B, C0) => { const f = frame(10.7 - C0[0], -13.1 - C0[1], 34.70*PI/180); ahBlock(B, f, 0.2, 48.9, -20.8, -0.1, 'ns', true); });
// Block 2 (20.5 x 30 m)
AHK('sgalexhosp_c', 2, {label:false}, (B, C0) => { const f = frame(-53.8 - C0[0], 102.4 - C0[1], 7.055*PI/180); ahBlock(B, f, 0.1, 20.3, -29.8, 0, 'we', true); });
// Block 7 (L: two arms)
AHK('sgalexhosp_d', 3, {label:false}, (B, C0) => { const f = frame(74.7 - C0[0], -29.1 - C0[1], -55.55*PI/180);
  ahBlock(B, f, -19.3, 39.7, -19.2, 0, 'n', true); ahBlock(B, f, -19.4, -0.6, 0, 39.7, 'e', true); });
}
