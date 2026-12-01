// ---- lm50/sg50h helpers ----
// pointed (two-centred) arch outline: half width hw, height ht, n points per side
const ptArch = (hw, ht, n) => { n = n || 5; const hs = Math.max(0.1, ht - hw*1.3), P = [[-hw, 0], [hw, 0], [hw, hs]];
  for (let i = 1; i < n; i++){ const t = i/n, a = t*HP; P.push([hw*(1 - Math.sin(a)*Math.sin(a)*0.98)*Math.cos(a*0.35), hs + (ht - hs)*Math.sin(a)]); }
  P.push([0, ht]); for (let i = n - 1; i >= 1; i--){ const t = i/n, a = t*HP; P.push([-hw*(1 - Math.sin(a)*Math.sin(a)*0.98)*Math.cos(a*0.35), hs + (ht - hs)*Math.sin(a)]); }
  P.push([-hw, hs]); return P; };
// residential tower rebuilt from data (towers that a key's hull hides): light walls, balcony ledges, glass ribbons, roof plant
function resX(B, P, b, h){ if (b > 0.6) capDn(B.p(STs('#e6e2d8', 0.5)), P, b); else foundP(B.p(FOUND50), P);
  resT50(B, P, Math.max(0.3, b), h, {wall:STs('#e6e2d8', 0.5), gl:GLs('#3e4c55', 3.0, 2.0), ledge:STs('#cfcabe', 0.45), fh:3.0}); }
// the app buildings a key hides (D.<k>.X), rebuilt: towers above 30 m as residential towers, the rest plainly
function plainX2(B, k, C0){ const L = D[k].X || []; for (const x of L){ const P = shP(x.r, C0[0], C0[1]); if (x.h > 30) resX(B, P, x.b, x.h); }
  const keep = D[k].X; D[k].X = L.filter(x => x.h <= 30); plainX(B, k, C0); D[k].X = keep; }
