// ===== nyc/ny50b: Midtown West landmarks (City Brush round lm50, New York 1:1) — group ny50b.
// Worldwide Plaza, the Paramount Building, the W. R. Grace Building and the American Radiator Building (heroes) and 24 more
// towers, hotels and institutions of Times Square, the Theater District, Sixth Avenue, West 57th Street, Hell's Kitchen and
// Columbus Circle. Every model is built in a frame aligned with its real footprint (the Midtown street grid): local +x = along
// the cross streets toward the East River ("east"), local -z = up the avenues ("north"), +z = downtown; rot ~ -0.50 (the grid is
// ~29 deg clockwise of true north). Footprints and setback tiers are the app's own building parts (R/lm50/ref_ny50b.json: app
// records + OSM building:part base/top heights) transformed into that frame (PD below), placed at the lot centroid; heights are
// the verified ones where the data differ. Manhattan Plaza uses its two OSM tower outlines (w159912554 / w159912559), which the
// app does not draw (it draws only their core parts). The Times Square screens of nymidtown2 (nytsq1-7) stay where they are: the
// podium walls here stand on the real facade lines behind them. Signs are abstract colour fields: no text, logos or brand colours.
// Block-scoped: only LANDMARKS and SG_PLACES are touched.
{
const PI = Math.PI, HP = PI/2, TAU = PI*2;
// ---- triangle batches: every part of one colour spec goes into one LTris call (one material, one draw call)
const mkB = () => { const M = new Map(); return {
  p(col){ const k = typeof col === 'string' ? col : JSON.stringify(col); let e = M.get(k); if (!e){ e = {col, a:[]}; M.set(k, e); } return e.a; },
  flush(g){ for (const e of M.values()) if (e.a.length) LTris(g, e.a, e.col); M.clear(); } }; };
const quadP = (o, a, b, c, d) => o.push(...a, ...b, ...c, ...a, ...c, ...d);
const triP = (o, a, b, c) => o.push(...a, ...b, ...c);
const lerp = (a, b, t) => a + (b - a)*t;
// cylinder segment a -> b of radius r with n sides
function segP(o, a, b, r, n, r2){
  n = n || 4; r2 = r2 === undefined ? r : r2; const dx = b[0]-a[0], dy = b[1]-a[1], dz = b[2]-a[2], L = Math.hypot(dx, dy, dz); if (L < 1e-4) return;
  const d = [dx/L, dy/L, dz/L], up = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  let ux = d[1]*up[2]-d[2]*up[1], uy = d[2]*up[0]-d[0]*up[2], uz = d[0]*up[1]-d[1]*up[0]; const ul = Math.hypot(ux, uy, uz); ux /= ul; uy /= ul; uz /= ul;
  const vx = d[1]*uz-d[2]*uy, vy = d[2]*ux-d[0]*uz, vz = d[0]*uy-d[1]*ux;
  const ring = (p, rr) => { const R = []; for (let i = 0; i < n; i++){ const t = (i + 0.5)/n*TAU, c = Math.cos(t)*rr, s = Math.sin(t)*rr; R.push([p[0]+ux*c+vx*s, p[1]+uy*c+vy*s, p[2]+uz*c+vz*s]); } return R; };
  const A = ring(a, r), Bq = ring(b, r2);
  for (let i = 0; i < n; i++){ const j = (i+1) % n; quadP(o, A[i], A[j], Bq[j], Bq[i]); }
}
const rotQ = (cx, cz, ry) => { const c = Math.cos(ry || 0), s = Math.sin(ry || 0); return (x, y, z) => [cx + x*c + z*s, y, cz - x*s + z*c]; };
function boxP(o, w, h, d, x, y, z, ry){
  const R = rotQ(x, z, ry), hw = w/2, hd = d/2;
  const P = [R(-hw, y, -hd), R(hw, y, -hd), R(hw, y, hd), R(-hw, y, hd), R(-hw, y+h, -hd), R(hw, y+h, -hd), R(hw, y+h, hd), R(-hw, y+h, hd)];
  for (const [a, b, c, e] of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]) quadP(o, P[a], P[b], P[c], P[e]);
}
const abox = (o, x0, x1, y0, y1, z0, z1) => boxP(o, x1 - x0, y1 - y0, z1 - z0, (x0 + x1)/2, y0, (z0 + z1)/2, 0);
function loftP(o, secs, cap){
  const n = secs[0].length;
  for (let s = 0; s < secs.length - 1; s++) for (let i = 0; i < n; i++){ const j = (i+1) % n; quadP(o, secs[s][i], secs[s][j], secs[s+1][j], secs[s+1][i]); }
  if (cap){ const t = secs[secs.length - 1], c = [0, 0, 0]; for (const p of t){ c[0] += p[0]/n; c[1] += p[1]/n; c[2] += p[2]/n; } for (let i = 0; i < n; i++) o.push(...c, ...t[i], ...t[(i+1) % n]); }
}
// frustum / cylinder about a vertical axis, n sides, radii r0 (bottom) r1 (top)
function cylP(o, x, z, r0, r1, y0, y1, n, cap, rot){
  const a = [], b = []; rot = rot === undefined ? PI/n : rot;
  for (let i = 0; i < n; i++){ const t = rot + i/n*TAU, c = Math.cos(t), s = Math.sin(t); a.push([x + c*r0, y0, z + s*r0]); b.push([x + c*r1, y1, z + s*r1]); }
  loftP(o, [a, b], cap);
}
// ---- plan polygons ([x, z])
const area2 = P => { let s = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length]; s += a[0]*b[1] - b[0]*a[1]; } return s/2; };
const outN = (P, i) => { const s = area2(P) > 0 ? 1 : -1, a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], l = Math.hypot(ex, ez) || 1; return [ez/l*s, -ex/l*s]; };
const triang = P => THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []);
const rectP = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const chamf = (hx, hz, c, cx, cz) => { cx = cx || 0; cz = cz || 0; return [[cx-hx+c, cz-hz], [cx+hx-c, cz-hz], [cx+hx, cz-hz+c], [cx+hx, cz+hz-c], [cx+hx-c, cz+hz], [cx-hx+c, cz+hz], [cx-hx, cz+hz-c], [cx-hx, cz-hz+c]]; };
const flatP = (o, P, y) => { for (const t of triang(P)) for (const k of t){ const p = P[k]; o.push(p[0], y, p[1]); } };
function wallsP(o, P, y0, y1, edges){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue; const a = P[i], b = P[(i+1) % P.length]; quadP(o, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]); }
}
// a horizontal band round a polygon standing `off` proud of the walls (y .. y + h)
function bandP(o, P, y, h, off, edges){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const a = P[i], b = P[(i+1) % P.length]; if (Math.hypot(b[0]-a[0], b[1]-a[1]) < 0.2) continue; const [nx, nz] = outN(P, i);
    const A = [a[0]+nx*off, a[1]+nz*off], Bb = [b[0]+nx*off, b[1]+nz*off];
    quadP(o, [A[0], y, A[1]], [Bb[0], y, Bb[1]], [Bb[0], y+h, Bb[1]], [A[0], y+h, A[1]]);
    if (off > 0.05) quadP(o, [a[0], y+h, a[1]], [b[0], y+h, b[1]], [Bb[0], y+h, Bb[1]], [A[0], y+h, A[1]]);
  }
}
// vertical strips (window bays) centred in bays of about `sp` along every edge, `w` wide, `off` proud of the wall
function stripsP(o, P, y0, y1, sp, w, off, edges, minL){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], L = Math.hypot(ex, ez); if (L < (minL || sp*0.9)) continue;
    const [nx, nz] = outN(P, i), n = Math.max(1, Math.round(L/sp)), ux = ex/L, uz = ez/L, st = L/n;
    for (let k = 0; k < n; k++){ const s = st*(k + 0.5), x = a[0] + ux*s + nx*off, z = a[1] + uz*s + nz*off;
      quadP(o, [x - ux*w/2, y0, z - uz*w/2], [x + ux*w/2, y0, z + uz*w/2], [x + ux*w/2, y1, z + uz*w/2], [x - ux*w/2, y1, z - uz*w/2]); }
  }
}
// window panes in the strips of stripsP: one quad per floor (fh) of height wh, `off` proud of the wall
function panesP(o, P, y0, y1, sp, w, off, fh, wh, edges, minL){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], L = Math.hypot(ex, ez); if (L < (minL || sp*0.9)) continue;
    const [nx, nz] = outN(P, i), n = Math.max(1, Math.round(L/sp)), ux = ex/L, uz = ez/L, st = L/n;
    for (let k = 0; k < n; k++){ const s = st*(k + 0.5), x = a[0] + ux*s + nx*off, z = a[1] + uz*s + nz*off;
      for (let y = y0; y + wh <= y1 + 0.01; y += fh) quadP(o, [x - ux*w/2, y, z - uz*w/2], [x + ux*w/2, y, z + uz*w/2], [x + ux*w/2, y + wh, z + uz*w/2], [x - ux*w/2, y + wh, z - uz*w/2]); }
  }
}
// projecting fins (perpendicular to the wall) every ~sp along every edge
function finsP(o, P, y0, y1, sp, d, edges){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], L = Math.hypot(ex, ez); if (L < sp*0.7) continue;
    const [nx, nz] = outN(P, i), n = Math.max(1, Math.round(L/sp)), ux = ex/L, uz = ez/L, st = L/n;
    for (let k = 1; k < n; k++){ const x = a[0] + ux*st*k, z = a[1] + uz*st*k;
      quadP(o, [x, y0, z], [x + nx*d, y0, z + nz*d], [x + nx*d, y1, z + nz*d], [x, y1, z]); }
  }
}
// flat shape (2-D points [u, v]) in a vertical plane: origin p0, u along (ux, uz), v up, pushed `off` along the plane normal
const convex = P => { let sg = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length], c = P[(i+2) % P.length], cr = (b[0]-a[0])*(c[1]-b[1]) - (b[1]-a[1])*(c[0]-b[0]);
  if (Math.abs(cr) < 1e-9) continue; if (!sg) sg = Math.sign(cr); else if (Math.sign(cr) !== sg) return false; } return true; };
function shapeP(o, pts, p0, ux, uz, off){
  const nx = uz, nz = -ux, T = convex(pts) ? pts.slice(2).map((q, i) => [0, i + 1, i + 2]) : triang(pts);
  const M = q => [p0[0] + ux*q[0] + nx*(off || 0), p0[1] + q[1], p0[2] + uz*q[0] + nz*(off || 0)];
  for (const t of T) triP(o, M(pts[t[0]]), M(pts[t[1]]), M(pts[t[2]]));
}
// round-headed opening outline (width w, total height h) as [u, v] points from its bottom centre
const archPts = (w, h, n) => { const r = w/2, P = [[-r, 0], [r, 0], [r, h - r]]; n = n || 8; for (let i = 1; i < n; i++){ const a = PI*i/n; P.push([Math.cos(a)*r, h - r + Math.sin(a)*r]); } P.push([-r, h - r]); return P; };
// a face of an edge of polygon P: returns (s, v, off) -> point, s along the edge from its start, v = height, off outward
const edgeF = (P, i) => { const a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], L = Math.hypot(ex, ez), ux = ex/L, uz = ez/L, [nx, nz] = outN(P, i);
  return {L, ux, uz, nx, nz, at:(s, v, off) => [a[0] + ux*s + nx*(off || 0), v, a[1] + uz*s + nz*(off || 0)]}; };
// low-poly tree into batches
function treeP(B, x, y, z, s, crown, trunk){
  const th = 2.8*s; segP(B.p(trunk), [x, y, z], [x, y + th, z], 0.22*s, 4);
  const c = B.p(crown), R = 2.4*s, cy = y + th + R*0.45, top = [x, cy + R*0.9, z], bot = [x, cy - R*0.55, z], ring = [];
  for (let i = 0; i < 6; i++){ const a = i/6*TAU + s*3.1; ring.push([x + Math.cos(a)*R, cy + ((i & 1) ? 0.3 : -0.2)*s, z + Math.sin(a)*R]); }
  for (let i = 0; i < 6; i++){ const j = (i+1) % 6; triP(c, top, ring[j], ring[i]); triP(c, bot, ring[i], ring[j]); }
}
const RED = {c:'#c22222', glow:'#ff2a1a', gk:2.4};

// ---- ny42 additions -------------------------------------------------------------------------------------------------
const pip = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++){ const a = P[i], b = P[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0])*(z - a[1])/(b[1] - a[1]) + a[0]) c = !c; } return c; };
// visible edges of part i among the parts [[base, top, ring], ...]: an edge is dropped when, all along it, a part at least
// as tall lies just outside it (internal wall) or a taller part covers it from inside (shared / hidden facade)
function visEdges(parts, i){
  const [b0, t0, P] = parts[i], out = [];
  for (let k = 0; k < P.length; k++){
    const a = P[k], b = P[(k+1) % P.length], L = Math.hypot(b[0]-a[0], b[1]-a[1]); if (L < 0.25){ out.push(false); continue; }
    const [nx, nz] = outN(P, k); let all = true;
    for (const f of [0.12, 0.5, 0.88]){
      const mx = a[0] + (b[0]-a[0])*f, mz = a[1] + (b[1]-a[1])*f; let cov = false;
      for (let j = 0; j < parts.length && !cov; j++){ if (j === i) continue; const [b1, t1, Q] = parts[j]; if (b1 > b0 + 0.3) continue;
        if (t1 >= t0 - 0.3 && pip(Q, mx + nx*0.35, mz + nz*0.35)) cov = true;
        else if (t1 > t0 + 0.3 && pip(Q, mx - nx*0.35, mz - nz*0.35)) cov = true; }
      if (!cov){ all = false; break; }
    }
    out.push(!all);
  }
  return k => out[k];
}
// generic setback tiers with a facade of vertical window bays (strips = spandrels, panes = glass per floor)
// S: {W wall, SP spandrel strip, GL glass, R roof, C coping, SH shop fronts, sp bay, ww bay width, fh floor, wh pane height,
//     gh ground storey, top (no windows in the top m), minL, cop:false, noWin(i) skip windows on part i}
function tiers(B, parts, S){
  for (let i = 0; i < parts.length; i++){
    const [b0, t0, P] = parts[i], ed = visEdges(parts, i), y0 = b0 > 0.1 ? b0 : (S.fy || -9);
    const Wi = S.Wf ? S.Wf(i, t0) : S.W; wallsP(B.p(Wi), P, y0, t0, ed); flatP(B.p(S.R), P, t0 - 0.02);
    if (S.cop !== false) bandP(B.p(S.C || Wi), P, t0 - (S.ch || 0.8), (S.ch || 0.8) + 0.25, S.co || 0.22, ed);
    const ya = Math.max(b0 + 0.6, (S.gh || 0) + 0.8), yb = t0 - (S.top || 1.5);
    if (yb - ya > 2.5 && !(S.noWin && S.noWin(i))){
      stripsP(B.p(S.SP), P, ya, yb, S.sp, S.ww, 0.05, ed, S.minL);
      if (S.GL) panesP(B.p(S.GL), P, ya + (S.po || 0.5), yb, S.sp, S.ww - (S.pw || 0.24), 0.08, S.fh, S.wh, ed, S.minL);
    }
    if (b0 <= 0.1 && S.SH) stripsP(B.p(S.SH), P, 0.35, (S.gh || 5) - 0.7, S.ssp || 6, S.sw || 4.4, 0.06, ed, 3);
    if (S.bands && b0 <= 0.1) for (const [y, h, off, col] of S.bands) if (t0 > y + h + 1) bandP(B.p(col), P, y, h, off, ed);
  }
}
// pyramid / hip roof over a rectangle x0..x1, z0..z1 from y0 rising to y1 (ridge along the longer side, inset `ri`)
function hipP(o, x0, x1, z0, z1, y0, y1, ri){
  const cx = (x0 + x1)/2, cz = (z0 + z1)/2, lx = (x1 - x0)/2, lz = (z1 - z0)/2, r = Math.max(0, Math.abs(lx - lz)) * (ri === undefined ? 1 : ri);
  const A = [x0, y0, z0], Bp = [x1, y0, z0], C = [x1, y0, z1], D = [x0, y0, z1];
  const R1 = lx >= lz ? [cx - r, y1, cz] : [cx, y1, cz - r], R2 = lx >= lz ? [cx + r, y1, cz] : [cx, y1, cz + r];
  if (lx >= lz){ quadP(o, A, Bp, R2, R1); quadP(o, C, D, R1, R2); triP(o, Bp, C, R2); triP(o, D, A, R1); }
  else { quadP(o, Bp, C, R2, R1); quadP(o, D, A, R1, R2); triP(o, A, Bp, R1); triP(o, C, D, R2); }
}
// buttress fins along the faces of a rectangle (x0..x1, z0..z1): every ~sp, d proud, t thick, from y0 to a top given by top(f)
// (f = 0..1 position along the face)
function buttRect(o, x0, x1, z0, z1, y0, sp, d, t, top){
  const faces = [[x0, z0, x1, z0, 0, -1], [x1, z0, x1, z1, 1, 0], [x1, z1, x0, z1, 0, 1], [x0, z1, x0, z0, -1, 0]];
  for (const [ax, az, bx, bz, nx, nz] of faces){
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L/sp)), ux = (bx - ax)/L, uz = (bz - az)/L;
    for (let k = 0; k <= n; k++){ const f = k/n, x = ax + ux*L*f, z = az + uz*L*f, yt = top(f);
      if (yt <= y0) continue;
      const cx = x + nx*d/2, cz = z + nz*d/2, w = Math.abs(nx) > 0 ? d : t, dd = Math.abs(nx) > 0 ? t : d;
      boxP(o, w, yt - y0, dd, cx, y0, cz, 0);
      // pointed cap
      const hw = w/2, hd = dd/2, ap = [cx, yt + Math.min(w, dd)*1.4, cz];
      triP(o, [cx - hw, yt, cz - hd], [cx + hw, yt, cz - hd], ap); triP(o, [cx + hw, yt, cz - hd], [cx + hw, yt, cz + hd], ap);
      triP(o, [cx + hw, yt, cz + hd], [cx - hw, yt, cz + hd], ap); triP(o, [cx - hw, yt, cz + hd], [cx - hw, yt, cz - hd], ap);
    }
  }
}
const SHOPG = {c:'#3a434b', glow:'#ffd9a2', gk:0.55};

// ---- more helpers (crowns, arches, gothic detail) ----------------------------------------------------------------------
// pointed (gothic) arch outline, width w, total height h, from its bottom centre
const pointPts = (w, h, n) => { const r = w/2, s = h - r*1.25, P = [[-r, 0], [r, 0], [r, s]]; n = n || 4;
  for (let i = 1; i < n; i++){ const t = i/n; P.push([r*Math.cos(t*HP)*(1 - t*0.15), s + r*1.25*Math.sin(t*HP)]); } P.push([0, h]);
  for (let i = n - 1; i >= 1; i--){ const t = i/n; P.push([-r*Math.cos(t*HP)*(1 - t*0.15), s + r*1.25*Math.sin(t*HP)]); } P.push([-r, s]); return P; };
// openings (any outline pts) along the 4 faces of a rectangle, centred in bays of ~sp, `off` proud of the wall
function openRect(o, x0, x1, z0, z1, y0, pts, sp, off, faces){
  const F = [[x0, z0, x1, z0, 0, -1], [x1, z0, x1, z1, 1, 0], [x1, z1, x0, z1, 0, 1], [x0, z1, x0, z0, -1, 0]];
  F.forEach(([ax, az, bx, bz, nx, nz], fi) => { if (faces && !faces[fi]) return;
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L/sp)), ux = (bx - ax)/L, uz = (bz - az)/L, st = L/n;
    for (let k = 0; k < n; k++){ const s = st*(k + 0.5); shapeP(o, pts, [ax + ux*s + nx*off, y0, az + uz*s + nz*off], -nz, nx, 0); }
  });
}
// openings along every edge of polygon P (edge filter ed), outline pts, bays ~sp, from y0
function openPoly(o, P, y0, pts, sp, off, ed, minL){
  for (let i = 0; i < P.length; i++){ if (ed && !ed(i)) continue; const f = edgeF(P, i); if (f.L < (minL || sp*0.8)) continue;
    const n = Math.max(1, Math.round(f.L/sp)), st = f.L/n;
    for (let k = 0; k < n; k++){ const p = f.at(st*(k + 0.5), y0, off); shapeP(o, pts, p, -f.nz, f.nx, 0); } }
}
// square pier (w x w) from y0 to y1 with a pyramid cap of height cap
function pierP(o, x, z, y0, y1, w, cap){
  boxP(o, w, y1 - y0, w, x, y0, z, 0); if (!cap) return; const h = w/2, ap = [x, y1 + cap, z];
  triP(o, [x - h, y1, z - h], [x + h, y1, z - h], ap); triP(o, [x + h, y1, z - h], [x + h, y1, z + h], ap);
  triP(o, [x + h, y1, z + h], [x - h, y1, z + h], ap); triP(o, [x - h, y1, z + h], [x - h, y1, z - h], ap);
}
// piers along the faces of a rectangle every ~sp (corners included), standing `d` proud
function piersRect(o, x0, x1, z0, z1, y0, y1, sp, w, cap, d){
  d = d || 0; const F = [[x0, z0, x1, z0, 0, -1], [x1, z0, x1, z1, 1, 0], [x1, z1, x0, z1, 0, 1], [x0, z1, x0, z0, -1, 0]];
  for (const [ax, az, bx, bz, nx, nz] of F){ const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L/sp));
    for (let k = 0; k < n; k++){ const f = k/n; pierP(o, ax + (bx - ax)*f + nx*d, az + (bz - az)*f + nz*d, y0, y1, w, cap); } }
}
// hollow box shell (4 walls of thickness t) — parapets, screens
function shellRect(o, x0, x1, z0, z1, y0, y1, t){
  abox(o, x0, x1, y0, y1, z0, z0 + t); abox(o, x0, x1, y0, y1, z1 - t, z1); abox(o, x0, x0 + t, y0, y1, z0 + t, z1 - t); abox(o, x1 - t, x1, y0, y1, z0 + t, z1 - t);
}
// crenellated parapet along polygon edges: merlons of width mw every sp, height mh, on top of a parapet wall y0..y1
function crenelPoly(o, P, y0, y1, mh, sp, t, ed){
  for (let i = 0; i < P.length; i++){ if (ed && !ed(i)) continue; const f = edgeF(P, i); if (f.L < 0.5) continue;
    const a = f.at(0, 0, 0), b = f.at(f.L, 0, 0), ai = f.at(0, 0, -t), bi = f.at(f.L, 0, -t);
    quadP(o, [a[0], y0, a[2]], [b[0], y0, b[2]], [b[0], y1, b[2]], [a[0], y1, a[2]]);
    quadP(o, [ai[0], y1, ai[2]], [bi[0], y1, bi[2]], [b[0], y1, b[2]], [a[0], y1, a[2]]);
    const n = Math.max(1, Math.round(f.L/sp));
    for (let k = 0; k <= n; k += 2){ const s = Math.min(f.L - sp*0.5, Math.max(sp*0.5, k*f.L/n)), p = f.at(s, 0, -t/2);
      boxP(o, Math.abs(f.ux) > Math.abs(f.uz) ? sp*0.9 : t, mh, Math.abs(f.ux) > Math.abs(f.uz) ? t : sp*0.9, p[0], y1, p[2], 0); }
  }
}
// pyramid over a polygon (convex), from y0 up to the apex height y1 at its centroid
function pyrPoly(o, P, y0, y1){ let cx = 0, cz = 0; for (const p of P){ cx += p[0]/P.length; cz += p[1]/P.length; }
  for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length]; triP(o, [a[0], y0, a[1]], [b[0], y0, b[1]], [cx, y1, cz]); } }
// octagon plan points (radius r to the flats' corners), centre cx, cz
const octP = (cx, cz, r, n) => { n = n || 8; const P = []; for (let i = 0; i < n; i++){ const a = PI/n + i/n*TAU; P.push([cx + Math.cos(a)*r, cz + Math.sin(a)*r]); } return P; };
const LAMPW = {c:'#fff1cf', glow:'#ffe4a8', gk:1.6};
// plain neighbour blocks that the app hides under a model's hull (re-modelled so no hole is left): neutral brick, windows
const FILLS = {W:{c:'#a39484', m:0, lk:0.1}, SP:{c:'#6e665e', m:1, fh:3.5, cw:2.2}, GL:{c:'#41474c', m:1, fh:3.5, cw:2.2}, R:{c:'#77736d', m:0, lk:0.05}};
function fillB(B, parts, S){ S = Object.assign({}, FILLS, S || {});
  tiers(B, parts, {W:S.W, SP:S.SP, GL:S.GL, R:S.R, C:S.W, SH:SHOPG, sp:2.2, ww:1.2, fh:3.5, wh:2.0, gh:4.6, top:1.0, minL:2.0, co:0.15, ch:0.6}); }
// windows punched through a stone base band (drawn proud of the band): every ground part's visible edges, y0..y1
function basePanes(B, parts, y0, y1, sp, w, fh, wh, col, minL){
  for (let i = 0; i < parts.length; i++){ const [b0, t0, P] = parts[i]; if (b0 > 0.1 || t0 < y1) continue;
    panesP(B.p(col), P, y0, y1, sp, w, 0.2, fh, wh, visEdges(parts, i), minL || 3); } }

// ---- ny50a helpers -----------------------------------------------------------------------------------------------------
const bbox = P => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of P){ x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return [x0, x1, z0, z1]; };
const cent = P => { let cx = 0, cz = 0; for (const p of P){ cx += p[0]/P.length; cz += p[1]/P.length; } return [cx, cz]; };
// ellipse (polygon with n facets) centre cx, cz, semi-axes ax (x), az (z)
const ellP = (cx, cz, ax, az, n) => { const P = []; for (let i = 0; i < n; i++){ const t = (i + 0.5)/n*TAU; P.push([cx + Math.cos(t)*ax, cz + Math.sin(t)*az]); } return P; };
// scale a polygon about its centroid by s (or sx, sz)
const scaleP = (P, sx, sz) => { const [cx, cz] = cent(P); sz = sz === undefined ? sx : sz; return P.map(([x, z]) => [cx + (x - cx)*sx, cz + (z - cz)*sz]); };
// curtain wall over setback tiers: glass walls (lit-window shader), vertical mullions centred in bays of sp, a floor band every fh
// S: {G glass, M mullion, R roof, C coping, sp, mw, fh, bh band height (0 none), SB band colour, gh lobby height, LB lobby glass,
//     ch coping height, fy foundation, noBand(i)}
function curtain(B, parts, S){
  for (let i = 0; i < parts.length; i++){
    const [b0, t0, P] = parts[i], ed = visEdges(parts, i), y0 = b0 > 0.1 ? b0 : (S.fy || -6), ch = S.ch === undefined ? 1.0 : S.ch;
    wallsP(B.p(b0 <= 0.1 && S.LB ? S.G : S.G), P, y0, t0, ed); flatP(B.p(S.R), P, t0 - 0.02);
    if (ch > 0) bandP(B.p(S.C || S.M), P, t0 - ch, ch + 0.15, S.co || 0.12, ed);
    const ya = Math.max(b0 + 0.2, b0 <= 0.1 ? (S.gh || 0) : 0), yb = t0 - ch;
    if (S.mw && yb - ya > 2) stripsP(B.p(S.M), P, ya, yb, S.sp, S.mw, 0.06, ed, S.minL || 1.2);
    if (S.bh && !(S.noBand && S.noBand(i))) for (let y = Math.ceil((ya + 0.5)/S.fh)*S.fh; y < yb - 0.3; y += S.fh) bandP(B.p(S.SB || S.M), P, y - S.bh, S.bh, 0.05, ed);
    if (b0 <= 0.1 && S.LB && S.gh) bandP(B.p(S.LB), P, 0.0, S.gh, 0.03, ed);
  }
}
// rectangle-based loft between two rectangles [x0, x1, z0, z1] at y0 / y1 (sloped faces), with an optional diagrid on the
// faces whose edge moves (members of radius r, n panels per face)
function rectLoft(B, A, Bq, y0, y1, col, dg, r, n){
  const ca = [[A[0], A[2]], [A[1], A[2]], [A[1], A[3]], [A[0], A[3]]], cb = [[Bq[0], Bq[2]], [Bq[1], Bq[2]], [Bq[1], Bq[3]], [Bq[0], Bq[3]]];
  const o = B.p(col);
  for (let i = 0; i < 4; i++){ const j = (i + 1) % 4; quadP(o, [ca[i][0], y0, ca[i][1]], [ca[j][0], y0, ca[j][1]], [cb[j][0], y1, cb[j][1]], [cb[i][0], y1, cb[i][1]]);
    if (!dg) continue; const mv = Math.hypot(ca[i][0] - cb[i][0], ca[i][1] - cb[i][1]) + Math.hypot(ca[j][0] - cb[j][0], ca[j][1] - cb[j][1]); if (mv < 1.0) continue;
    const d = B.p(dg);
    for (let k = 0; k <= n; k++){ const t = k/n, tb = (k + 0.5)/n;
      const p0 = [lerp(ca[i][0], ca[j][0], t), y0, lerp(ca[i][1], ca[j][1], t)];
      if (k < n){ const p1 = [lerp(cb[i][0], cb[j][0], tb), y1, lerp(cb[i][1], cb[j][1], tb)]; const p2 = [lerp(ca[i][0], ca[j][0], (k + 1)/n), y0, lerp(ca[i][1], ca[j][1], (k + 1)/n)];
        segP(d, p0, p1, r, 4); segP(d, p1, p2, r, 4); }
    }
    segP(d, [ca[i][0], y0, ca[i][1]], [ca[j][0], y0, ca[j][1]], r*1.4, 4); segP(d, [cb[i][0], y1, cb[i][1]], [cb[j][0], y1, cb[j][1]], r*1.4, 4);
  }
}
// small low-poly flag-free tree for terraces
const TLEAF = {c:'#4f7a3e', m:0, lc:'#ffe6b0', lk:0.3}, TTRUNK = {c:'#5a4836', m:0};
// a band of facade "glow" for a lit lobby
const LOBBY = {c:'#3c4248', glow:'#ffe2b0', gk:0.6};
// stone cornice/balustrade on the visible edges of a part's top
function balP(B, P, y, h, col, ed){ bandP(B.p(col), P, y, 0.25, 0.25, ed); for (let i = 0; i < P.length; i++){ if (ed && !ed(i)) continue; const f = edgeF(P, i); if (f.L < 1) continue;
  const n = Math.max(1, Math.round(f.L/0.9)); for (let k = 0; k <= n; k++){ const p = f.at(f.L*k/n, y + 0.25, -0.1); boxP(B.p(col), 0.22, h - 0.4, 0.22, p[0], p[1], p[2], 0); }
  const a = f.at(0, 0, -0.1), b = f.at(f.L, 0, -0.1); abox(B.p(col), Math.min(a[0], b[0]) - 0.15, Math.max(a[0], b[0]) + 0.15, y + h - 0.2, y + h, Math.min(a[2], b[2]) - 0.15, Math.max(a[2], b[2]) + 0.15); } }
const place = (key, rot) => { const p = PL[key]; SG_PLACES.push({type:key, lat:p[0], lon:p[1], rot:rot === undefined ? p[2] : rot}); };
// ---- footprint data: app building parts of each lot (ref_ny50b.json, app records + OSM building:part tiers), grid frame
// [base, top, [[x, z], ...]] in metres, local +x = toward the East River along the cross streets, -z = uptown, origin = lot centroid
const PD = {
  ny1166:[[0,175,[[27.3,27.1],[27.3,-27.3],[-27.1,-27.1],[-27.2,27.2]]],[175,180,[[6.3,10.2],[6.1,-10.9],[-11.8,-10.7],[-11.9,10.3]]]],
  ny1211:[[0,181.8,[[53.5,19.6],[53.7,-20.1],[-24.3,-20.0],[-24.3,19.7]]],[0,60,[[-24.5,17.7],[-24.3,-17.4],[-53.3,-17.3],[-53.7,18.0]]],[0,40,[[-24.3,-17.4],[-24.3,-20.0],[11.9,-20.0],[11.8,-30.6],[-53.2,-30.7],[-53.3,-17.3]]],[0,25,[[73.9,29.5],[74.0,14.4],[53.6,14.2],[53.5,19.6],[27.9,19.7],[27.6,28.6]]],[0,40,[[-35.1,28.1],[-34.9,18.0],[-53.7,18.0],[-53.4,5.0],[-59.9,4.9],[-60.3,27.9]]]],
  ny1221:[[0,205,[[67.3,15.5],[67.7,-19.2],[-37.3,-19.7],[-37.5,15.1]]],[0,40,[[38.9,27.5],[39.2,15.4],[-37.5,15.1],[-37.3,-19.7],[-7.4,-19.5],[-7.1,-32.3],[-54.2,-32.4],[-55.0,27.4]]]],
  ny1251:[[0,229,[[62.5,14.8],[62.7,-19.0],[-29.5,-19.0],[-29.7,14.8]]],[0,40,[[-11.7,26.9],[-11.6,14.9],[-29.7,14.8],[-29.5,-19.0],[-17.2,-19.1],[-17.4,-30.8],[-39.0,-30.6],[-39.1,-1.8],[-57.1,-1.8],[-57.3,26.9]]]],
  ny1290:[[0,40,[[-4.2,30.0],[-4.1,27.1],[50.2,27.2],[50.4,23.7],[66.0,23.6],[66.2,-24.0],[57.7,-23.8],[57.5,-27.2],[-4.1,-27.3],[-4.0,-30.2],[-68.8,-30.2],[-69.0,-15.5],[-62.4,-15.5],[-62.6,16.1],[-69.1,16.3],[-69.1,30.0]]],[0,60,[[-37.7,30.0],[-37.7,23.7],[66.0,23.6],[66.2,-24.0],[-37.6,-23.8],[-37.4,-30.2],[-68.8,-30.2],[-69.0,-15.5],[-62.4,-15.5],[-62.6,16.1],[-69.1,16.3],[-69.1,30.0]]],[0,64,[[-53.2,16.1],[-53.2,23.7],[-4.0,23.6],[-4.2,20.3],[53.8,20.3],[53.8,16.1],[65.7,16.0],[65.9,-15.6],[60.5,-15.7],[60.5,-20.2],[-4.1,-20.1],[-4.1,-23.8],[-53.1,-23.8],[-53.0,-15.5],[-62.4,-15.5],[-62.6,16.1]]],[0,70,[[65.7,16.0],[65.9,-15.6],[-62.4,-15.5],[-62.6,16.1]]],[0,174,[[4.4,16.1],[4.5,9.2],[11.9,9.1],[11.9,-8.4],[4.4,-8.5],[4.6,-15.5],[-62.4,-15.5],[-62.6,16.1]]]],
  ny3ts:[[0,134,[[-12.6,28.6],[-12.8,29.3],[8.3,29.4],[14.0,32.9],[17.5,24.4],[19.6,16.7],[20.6,11.3],[21.3,5.2],[21.8,-10.1],[21.8,-20.1],[15.5,-20.1],[15.6,-19.5],[14.8,-19.3],[14.8,-26.2],[-16.8,-26.0],[-17.0,9.6],[-15.2,22.3],[-14.2,26.9],[-13.2,29.0]]],[0,142.3,[[8.7,29.5],[13.1,18.8],[14.6,11.7],[15.2,6.6],[15.6,-19.5],[-10.6,-19.5],[-10.7,3.9],[-11.1,7.3],[-11.9,10.6],[-14.6,16.1]]],[134,153,[[14.0,32.9],[16.0,29.0],[19.1,19.9],[20.6,11.3],[21.3,5.2],[21.8,-20.1],[15.5,-20.1],[15.0,9.3],[14.6,11.7],[13.1,18.8],[8.7,29.5]]],[0,88,[[-16.9,2.5],[-16.8,-26.0],[-27.1,-26.1],[-27.2,2.4]]],[0,95.3,[[14.8,-26.2],[14.8,-19.3],[15.6,-19.5],[15.5,-20.1],[21.8,-20.1],[21.8,-10.1],[22.8,-10.4],[22.9,-24.9],[19.7,-28.0],[-10.0,-28.1],[-10.0,-26.1]]],[0,37.5,[[3.0,32.1],[7.9,33.9],[11.5,34.3],[14.5,33.4],[16.5,32.3],[20.6,28.4],[23.1,24.5],[23.7,21.6],[23.6,19.9],[22.9,17.5],[21.7,15.3],[20.3,13.8],[17.5,24.4],[14.0,32.9],[8.3,29.4],[0.2,29.6]]],[132,169.2,[[26.2,18.8],[26.2,16.2],[4.8,11.4],[4.8,18.2]]],[0,121.5,[[-12.8,29.3],[-12.6,28.6],[-13.2,29.0],[-13.7,27.7],[-14.6,25.4],[-17.0,9.6],[-17.0,29.3]]],[0,25.8,[[-10.0,-26.1],[-10.0,-28.1],[-22.1,-28.0],[-22.0,-26.1]]],[0,200.9,[[9.6,15.0],[6.2,13.5],[6.1,17.0]]]],
  ny4ts:[[0,200,[[-18.0,29.6],[-14.7,30.6],[34.7,29.3],[33.6,-21.4],[-22.1,-20.3],[-21.6,21.8],[-21.5,23.9],[-20.2,27.2]]],[0,220,[[-16.5,25.2],[-15.0,26.1],[-13.5,26.7],[24.3,25.5],[27.1,24.2],[28.8,22.3],[29.8,20.9],[29.9,19.1],[29.1,-11.8],[28.7,-13.3],[27.3,-15.7],[25.1,-17.5],[23.5,-17.8],[-13.8,-17.0],[-15.4,-16.3],[-17.6,-14.7],[-19.4,-12.2],[-19.6,-10.7],[-19.0,20.3],[-17.9,23.2]]],[0,35,[[-25.5,30.9],[-23.5,32.0],[-20.1,32.9],[-5.1,33.6],[13.2,33.2],[13.4,32.5],[2.0,32.9],[2.0,30.0],[-14.7,30.6],[-18.0,29.6],[-20.2,27.2],[-21.5,23.9],[-21.7,14.7],[-24.5,14.9],[-24.6,7.9],[-27.3,7.8],[-27.8,-18.6],[-29.6,-15.8],[-32.4,-14.2],[-35.6,-13.7],[-37.5,-14.0],[-40.4,-15.3],[-42.2,-17.3],[-43.2,-19.1],[-31.2,20.9],[-27.4,28.7]]],[0,35,[[-31.5,-29.4],[-29.9,-28.6],[-27.6,-25.7],[2.9,-26.3],[2.7,-23.5],[10.8,-23.6],[10.8,-20.7],[33.6,-21.4],[34.1,-5.8],[36.9,-5.9],[36.4,-30.4],[-34.4,-30.4]]],[0,245,[[16.4,14.0],[16.0,-7.0],[-5.7,-6.3],[-5.4,14.4]]],[200,225,[[34.4,13.5],[33.9,-7.4],[16.0,-7.0],[16.4,14.0]]],[200,225,[[16.7,29.8],[16.4,14.0],[-5.4,14.4],[-5.1,30.1]]],[200,225,[[-5.4,14.4],[-5.7,-6.3],[-21.8,-6.1],[-21.7,14.7]]],[200,225,[[16.0,-7.0],[15.9,-20.8],[-5.9,-20.5],[-5.7,-6.3]]],[10,40,[[-39.4,-14.7],[-35.6,-13.7],[-32.4,-14.2],[-29.6,-15.8],[-27.8,-18.6],[-27.6,-25.7],[-27.9,-26.3],[-29.9,-28.6],[-33.0,-30.0],[-36.2,-30.5],[-39.8,-29.2],[-42.4,-26.5],[-43.2,-24.6],[-43.7,-20.9],[-42.2,-17.3]]],[0,120,[[-21.7,14.7],[-22.1,-20.3],[10.8,-20.7],[10.8,-23.6],[-25.2,-23.1],[-24.5,14.9]]],[0,160,[[37.9,31.2],[36.9,-5.9],[34.1,-5.8],[34.7,29.3],[2.0,30.0],[2.0,32.9]]],[0,80,[[-24.6,7.9],[-25.2,-23.1],[2.7,-23.5],[2.9,-26.3],[-27.6,-25.7],[-27.3,7.8]]],[0,10,[[-38.8,-15.6],[-35.5,-14.9],[-32.8,-15.3],[-30.4,-16.7],[-28.8,-19.2],[-28.1,-21.0],[-28.5,-24.3],[-29.1,-25.7],[-30.8,-27.6],[-33.3,-28.9],[-36.0,-29.1],[-39.2,-28.1],[-41.4,-25.9],[-42.2,-24.3],[-42.5,-20.9],[-41.3,-17.9]]],[0,252,[[5.3,12.3],[14.0,3.5],[5.3,-4.7],[-3.1,4.0]]],[0,341,[[5.4,6.5],[8.3,3.6],[5.6,0.9],[2.7,4.0]]]],
  nyamradiator:[[0,13,[[-17.5,16.9],[-17.5,8.1],[3.8,8.0],[3.9,-13.2],[5.7,-15.0],[20.2,-15.1],[22.2,-13.1],[22.3,-16.0],[-21.3,-15.8],[-21.3,14.2],[-22.1,14.1],[-22.2,17.0]]],[0,17,[[-17.5,16.9],[-17.5,8.1],[3.8,8.0],[3.9,-13.2],[5.7,-15.0],[22.3,-15.1],[22.3,-15.4],[-21.4,-15.5],[-21.3,14.2],[-22.1,14.1],[-22.2,17.0]]],[0,26,[[-17.5,16.9],[-17.5,8.1],[3.8,8.0],[3.9,-11.5],[-21.3,-11.2],[-21.3,14.2],[-22.1,14.1],[-22.2,17.0]]],[0,103,[[22.3,0.9],[22.4,-11.1],[20.1,-12.2],[5.6,-12.1],[3.9,-11.5],[3.9,0.8]]],[0,25,[[22.2,14.3],[22.3,8.3],[3.8,8.0],[3.9,14.2]]],[0,68,[[22.3,8.3],[22.2,5.0],[3.9,5.0],[3.8,8.0]]],[0,70,[[22.2,5.0],[22.2,1.8],[3.9,2.0],[3.9,5.0]]],[0,68,[[20.4,-13.3],[20.2,-15.1],[5.7,-15.0],[5.6,-13.2]]],[13,14,[[22.3,-15.4],[22.3,-16.0],[-21.3,-15.8],[-21.4,-15.5]]],[17,18,[[22.3,-15.1],[22.3,-15.4],[-21.4,-15.5],[-21.1,-15.0]]],[0,80,[[19.3,-12.3],[19.3,-13.2],[6.4,-13.1],[6.5,-12.0]]],[0,80,[[19.4,2.0],[19.3,0.8],[6.8,0.9],[6.7,1.8]]],[26,26.6,[[3.9,-11.5],[-21.3,-11.2],[3.9,-11.2]]]],
  nyastorplaza:[[0,205,[[-36.4,29.5],[-36.3,25.4],[3.9,25.7],[3.9,28.8],[9.2,29.0],[9.3,16.7],[5.8,16.6],[6.2,-23.2],[8.3,-23.2],[8.3,-28.9],[-2.7,-28.8],[-2.8,-25.7],[-42.8,-26.1],[-42.6,-28.7],[-47.7,-28.7],[-47.7,-17.3],[-44.7,-17.3],[-45.3,24.3],[-48.4,24.3],[-48.5,29.2]]],[208,216,[[-36.5,16.4],[-36.3,25.4],[-8.1,25.6],[-2.8,31.1],[-3.0,16.6],[5.8,16.6],[6.1,-10.6],[12.6,-16.7],[-2.8,-16.8],[-2.8,-25.7],[-32.4,-26.1],[-36.3,-29.8],[-36.3,-17.3],[-44.7,-17.3],[-45.1,11.1],[-50.3,16.2]]],[0,216,[[-3.0,16.6],[-2.8,-16.8],[-36.3,-17.3],[-36.5,16.4]]],[0,29,[[24.6,25.4],[25.0,9.0],[31.6,8.5],[31.5,-29.7],[14.2,-25.9],[13.7,22.0]]],[0,32,[[39.9,30.5],[39.7,29.1],[35.9,28.9],[13.7,22.0],[14.2,-25.9],[36.1,-30.7],[36.1,-31.8],[-0.8,-31.9],[-2.8,-31.1],[-2.7,-28.8],[8.3,-28.9],[8.3,-23.2],[6.2,-23.2],[5.7,13.3],[12.2,16.8],[9.3,16.7],[9.2,29.0],[3.9,28.8],[3.9,25.7],[-8.1,25.6],[-7.7,30.9]]],[0,25,[[44.9,25.5],[45.0,-22.2],[39.3,-20.8],[36.1,-31.8],[36.1,-30.7],[35.8,23.6]]],[0,27,[[35.9,28.9],[36.1,-30.7],[31.5,-29.7],[31.6,8.5],[25.0,9.0],[24.6,25.4]]],[0,227,[[9.3,16.7],[12.2,16.8],[-5.0,7.2],[-5.2,16.6]]],[0,227,[[-47.9,-15.5],[-34.1,-8.0],[-34.0,-17.2],[-51.1,-17.6]]],[0,227,[[-33.2,25.5],[-27.1,14.1],[-36.3,14.0],[-36.4,31.2]]],[0,227,[[-3.0,-15.0],[-2.8,-31.1],[-5.7,-25.9],[-11.2,-15.4]]]],
  nyaxa:[[0,55,[[24.7,27.8],[24.9,-27.9],[-29.1,-27.7],[-29.4,27.8]]],[55,160,[[24.6,21.8],[24.8,-21.8],[-29.1,-21.8],[-29.2,21.8]]],[160,215,[[24.7,16.3],[25.0,-16.2],[-29.2,-16.3],[-29.4,16.3]]],[0,35,[[-29.4,27.8],[-29.1,-27.7],[-61.8,-27.6],[-61.8,-10.3],[-58.3,-10.1],[-58.6,10.8],[-62.0,10.7],[-62.1,27.8]]],[25,35,[[43.5,27.8],[43.7,-27.9],[24.9,-27.9],[24.7,27.8]]],[215,229,[[24.7,9.0],[24.7,-8.7],[-29.1,-8.9],[-29.2,8.7]]],[0,35,[[60.6,27.8],[60.8,-27.8],[43.7,-27.9],[43.5,27.8]]],[0,25,[[43.0,-27.5],[25.7,-27.8],[25.4,27.4],[42.7,27.3]]],[35,38,[[41.3,13.8],[41.2,4.2],[26.5,4.3],[26.5,13.7]]],[35,38,[[41.3,-5.2],[41.2,-14.6],[26.6,-14.6],[26.5,-5.1]]],[35,38,[[41.2,4.2],[41.3,-5.2],[26.5,-5.1],[26.5,4.3]]]],
  nybertelsmann:[[0,20,[[24.3,30.2],[24.3,22.1],[-13.2,21.9],[-13.1,13.1],[-18.0,12.9],[-17.9,8.9],[-22.6,4.3],[-18.1,0.7],[-17.8,-3.1],[-13.0,-3.1],[-13.0,-11.6],[-8.2,-11.6],[-7.8,-24.3],[35.7,-23.5],[35.5,-30.2],[-0.3,-30.3],[-0.3,-24.3],[-32.0,-24.4],[-32.4,30.2]]],[0,155,[[24.3,22.1],[24.6,-11.3],[-13.0,-11.6],[-13.0,-3.1],[-3.8,-2.9],[-4.1,13.1],[-13.1,13.1],[-13.2,21.9]]],[155,178,[[24.3,22.1],[24.6,-11.3],[-4.2,-11.5],[-4.4,-2.9],[-3.8,-2.9],[-4.1,13.1],[-5.0,13.0],[-5.1,21.9]]],[0,132,[[24.6,-11.3],[24.3,0.5],[35.4,0.5],[35.7,-23.5],[-7.8,-24.3],[-8.2,-11.6]]],[0,188,[[-4.1,13.1],[-3.8,-2.9],[-17.8,-3.1],[-18.0,12.9]]],[168,223,[[-17.9,8.9],[-10.3,8.8],[-10.3,0.8],[-18.1,0.7],[-22.6,4.3]]],[155,168,[[-4.4,-2.9],[-4.2,-11.5],[-13.0,-11.6],[-13.0,-3.1]]],[155,168,[[-5.1,21.9],[-5.0,13.0],[-13.1,13.1],[-13.2,21.9]]],[0,168,[[-17.9,8.9],[-18.1,0.7],[-22.6,4.3]]]],
  nycityspire:[[0,90,[[-24.7,3.8],[-22.5,3.7],[-18.3,8.6],[29.6,7.5],[32.4,4.4],[32.4,-8.9],[29.7,-12.2],[-17.9,-11.1],[-22.6,-7.3],[-24.7,-7.3],[-26.1,-6.3],[-25.9,2.2]]],[22,150,[[-20.6,5.0],[-19.1,5.0],[-17.7,7.1],[29.8,6.2],[31.9,3.8],[31.7,-8.1],[29.6,-10.7],[-17.3,-9.5],[-19.4,-7.8],[-20.9,-7.7],[-22.3,-6.7],[-22.0,3.5]]],[150,200,[[-16.9,5.5],[29.6,4.5],[31.0,3.2],[30.8,-7.6],[29.7,-9.3],[-16.8,-8.1],[-17.9,-7.1],[-17.7,4.5]]],[0,226,[[2.2,11.9],[13.7,11.8],[21.8,3.8],[21.7,-8.2],[14.0,-15.7],[2.5,-15.7],[-5.6,-7.7],[-5.5,4.3]]],[0,22,[[-2.1,11.8],[-5.5,8.3],[-18.3,8.6],[-22.5,3.7],[-24.7,3.8],[-25.9,2.2],[-26.1,-6.3],[-24.7,-7.3],[-22.6,-7.3],[-17.9,-11.1],[-6.3,-11.4],[-1.5,-15.8],[-4.3,-18.0],[-35.9,-18.0],[-35.8,12.1]]],[226,230,[[2.9,10.1],[12.9,9.9],[20.2,3.0],[19.9,-7.6],[13.2,-14.1],[3.1,-14.1],[-3.8,-7.0],[-4.0,3.4]]],[230,234,[[3.6,8.3],[12.1,8.1],[18.1,2.4],[18.2,-6.6],[12.5,-12.2],[3.9,-12.3],[-2.0,-6.3],[-2.1,2.6]]],[234,238,[[4.4,6.7],[11.7,6.6],[16.5,1.6],[16.6,-5.9],[11.7,-10.6],[4.7,-10.7],[-0.5,-5.8],[-0.5,2.0]]],[0,22,[[17.9,42.1],[17.7,11.8],[10.0,11.8],[10.1,42.2]]],[238,245,[[4.6,6.0],[11.3,5.9],[16.1,1.3],[15.9,-5.5],[11.5,-9.9],[4.8,-9.9],[0.0,-5.2],[0.2,1.6]]],[0,22,[[22.0,-12.1],[29.7,-12.2],[32.4,-8.9],[32.6,-18.4],[21.2,-18.2],[18.3,-15.5]]],[0,22,[[32.5,11.7],[32.4,4.4],[29.6,7.5],[22.0,7.7],[17.7,11.8]]],[0,15,[[-1.5,-15.8],[18.3,-15.5],[21.2,-18.2],[16.9,-18.1],[-4.3,-18.0]]],[238,246,[[16.3,-5.5],[15.9,-6.1],[-0.2,1.5],[0.2,2.2]]],[238,246,[[16.3,1.7],[16.5,1.0],[0.1,-5.8],[-0.1,-5.1]]],[238,246,[[4.6,6.3],[12.0,-10.0],[11.4,-10.2],[4.1,6.0]]],[0,200,[[-4.9,-8.5],[2.5,-15.7],[1.2,-15.9],[-6.6,-8.4]]],[0,90,[[-7.7,-8.3],[-0.2,-15.7],[-1.5,-15.8],[-8.6,-8.9],[-8.6,-8.3]]],[0,200,[[15.1,11.8],[22.1,4.8],[20.6,4.7],[13.7,11.8]]],[238,246,[[11.6,6.1],[5.0,-10.3],[4.6,-10.0],[11.0,6.4]]],[0,90,[[-0.7,11.9],[0.8,11.8],[-5.6,5.5],[-7.2,5.4]]],[0,200,[[20.9,-8.9],[22.4,-8.9],[15.4,-15.6],[14.0,-15.7]]],[0,90,[[23.5,-9.0],[24.6,-9.1],[24.7,-9.3],[18.3,-15.5],[16.9,-15.6]]],[0,90,[[0.8,11.8],[2.2,11.9],[-4.4,5.3],[-5.6,5.5]]],[0,150,[[22.4,-8.9],[23.5,-9.0],[16.9,-15.6],[15.4,-15.6]]],[0,90,[[17.7,11.8],[24.6,4.7],[23.5,4.8],[16.4,11.6]]],[0,150,[[16.4,11.6],[23.5,4.8],[22.1,4.8],[15.1,11.8]]],[0,90,[[-2.1,11.8],[-0.7,11.9],[-7.2,5.4],[-8.6,5.4]]],[0,150,[[-6.6,-8.4],[1.2,-15.9],[-0.2,-15.7],[-7.7,-8.3]]]],
  nygracebldg:[[0,192,[[30.9,18.0],[31.2,-18.9],[-33.7,-19.1],[-33.9,17.8]]],[0,70,[[30.9,28.7],[30.9,18.0],[-33.9,17.8],[-33.7,28.5]]],[0,70,[[31.2,-18.9],[31.2,-29.2],[-33.6,-29.2],[-33.7,-19.1]]]],
  nyknickerbocker:[[0,67,[[8.3,11.8],[8.1,22.8],[17.8,22.8],[17.9,41.6],[23.4,41.8],[23.4,-18.2],[-33.7,-19.2],[-24.3,11.8]]]],
  nymad:[[45,49,[[15.0,8.5],[7.4,-9.7],[4.7,-7.8],[-5.6,-3.2],[-11.8,-1.4],[-12.0,8.5]]],[0,45,[[14.9,8.3],[7.2,-9.5],[-5.6,-3.2],[-11.8,-1.4],[-11.6,8.5]]]],
  nymanhattanplaza:[[0,121,[[-1.0,17.7],[1.0,17.7],[1.0,23.0],[-1.0,23.0],[-0.9,31.0],[-1.0,33.7],[-22.5,33.8],[-22.5,19.9],[-24.5,20.0],[-24.5,15.4],[-22.5,15.4],[-22.5,8.0],[-24.5,8.0],[-24.5,3.5],[-22.5,3.5],[-22.5,-7.6],[-12.8,-7.6],[-10.8,-9.6],[-10.8,-12.3],[-10.4,-24.8],[-12.6,-25.0],[-12.3,-29.3],[10.2,-29.3],[10.8,-17.4],[12.2,-15.6],[20.7,-15.6],[20.7,-17.7],[33.3,-17.4],[33.6,2.9],[17.7,4.2],[17.7,6.0],[12.7,6.0],[12.7,1.8],[-1.1,1.8],[-3.0,3.6],[-3.0,9.4],[-1.0,9.4]]],[0,130.5,[[9.9,-12.4],[-10.8,-12.3],[-10.8,-9.6],[-10.8,-0.1],[-5.2,-0.1],[-5.2,-3.2],[9.9,-3.3]]]],
  nymanhattanplaza_b:[[0,121,[[18.7,-2.1],[18.7,-0.1],[24.0,-0.1],[24.0,-2.1],[34.8,-2.2],[34.8,-23.6],[20.9,-23.6],[20.9,-25.6],[16.4,-25.5],[16.4,-23.5],[8.9,-23.5],[8.9,-25.5],[4.4,-25.5],[4.4,-23.5],[-6.7,-23.5],[-6.7,-13.8],[-8.7,-11.8],[-11.4,-11.8],[-25.2,-11.7],[-25.2,-14.0],[-30.5,-14.0],[-30.5,9.9],[-16.4,9.8],[-14.6,11.1],[-14.6,19.7],[-16.7,19.7],[-16.7,34.9],[5.3,34.8],[5.3,16.6],[7.1,16.6],[7.0,11.6],[2.8,11.6],[2.8,-2.2],[4.6,-4.1],[10.4,-4.1],[10.4,-2.1]]],[0,133.7,[[-11.4,8.9],[-11.4,-11.8],[-8.7,-11.8],[0.8,-11.8],[0.8,-6.3],[-2.3,-6.3],[-2.3,8.8]]]],
  nymarquis:[[0,130,[[15.2,15.7],[15.2,-20.2],[-20.4,-20.1],[-20.4,15.9]]],[130,170,[[15.2,15.7],[15.2,-20.2],[-20.4,-20.1],[-20.4,15.9]]],[0,160,[[14.7,28.2],[14.7,13.7],[-56.7,14.1],[-56.6,28.3]]],[0,160,[[14.8,-18.3],[14.8,-31.9],[-39.4,-31.9],[-39.5,-17.9]]],[0,160,[[19.8,28.3],[50.8,28.2],[50.9,13.9],[19.8,13.8]]],[0,175,[[-9.5,6.7],[-5.8,8.6],[-1.3,9.1],[2.9,7.9],[4.8,6.6],[6.6,4.7],[8.3,0.7],[8.7,-3.5],[7.4,-7.3],[4.4,-10.6],[1.1,-12.5],[-3.7,-13.0],[-8.2,-11.4],[-10.9,-9.1],[-12.1,-7.5],[-13.1,-4.7],[-13.4,-0.5],[-11.9,3.8]]],[0,163,[[-20.4,13.8],[-20.3,-17.8],[-30.6,-17.9],[-30.9,13.8]]],[0,160,[[19.9,-31.9],[20.0,-18.2],[43.9,-18.2],[43.9,-31.9]]],[0,40,[[49.2,9.1],[52.5,7.5],[54.9,5.6],[57.6,1.1],[58.2,-2.7],[57.3,-7.3],[54.6,-11.3],[50.8,-13.4],[49.3,-14.1],[42.5,-14.6],[42.5,9.3]]],[0,67,[[42.7,13.8],[42.4,-18.3],[33.2,-18.4],[33.5,13.7]]],[0,67,[[33.5,13.7],[33.2,-18.4],[24.2,-18.3],[24.3,13.6]]],[80,107,[[33.5,13.7],[33.2,-18.4],[24.2,-18.3],[24.3,13.6]]],[80,110,[[24.3,13.6],[24.2,-18.3],[15.1,-18.2],[15.2,13.7]]],[130,157,[[24.3,13.6],[24.2,-18.3],[15.1,-18.2],[15.2,13.7]]],[0,165,[[-30.9,11.6],[-30.8,-2.1],[-38.9,-2.3],[-38.6,11.8]]],[0,35,[[59.7,26.7],[56.6,13.8],[50.9,13.9],[50.8,26.5]]],[4.2,160,[[14.7,13.7],[14.7,28.2],[19.8,28.3],[19.8,13.8]]],[4.2,160,[[14.8,-31.9],[14.8,-18.3],[20.0,-18.2],[19.9,-31.9]]],[0,35,[[49.8,-18.0],[46.8,-31.8],[43.9,-31.9],[43.9,-18.2]]]],
  nymcgrawhill:[[0,130,[[14.2,5.5],[14.3,-14.6],[-16.1,-14.6],[-16.3,5.4]]],[0,138,[[18.1,2.2],[18.2,-11.2],[-21.7,-11.3],[-21.6,2.0]]],[0,40,[[25.3,22.2],[25.3,2.3],[18.1,2.2],[18.1,15.6],[-21.7,15.4],[-21.7,22.0]]],[0,20,[[25.3,28.8],[25.3,22.2],[-21.7,22.0],[-21.7,28.9]]],[0,60,[[18.3,-17.8],[18.3,-24.7],[-21.6,-24.5],[-21.7,-17.9]]],[0,120,[[18.0,8.8],[18.1,2.2],[-21.6,2.0],[-21.5,8.8]]],[0,40,[[18.3,-24.7],[18.3,-31.2],[-21.6,-31.3],[-21.6,-24.5]]],[0,60,[[18.1,15.6],[18.0,8.8],[-21.5,8.8],[-21.7,15.4]]],[0,120,[[18.2,-11.2],[18.3,-17.8],[-21.7,-17.9],[-21.7,-11.3]]],[0,148,[[18.2,-2.4],[18.1,-6.6],[-21.6,-6.9],[-21.7,-2.3]]]],
  nymettower:[[0,218,[[6.2,20.1],[6.4,18.9],[13.0,19.0],[12.9,12.7],[16.6,12.6],[-11.6,-22.0],[-13.4,-21.8],[-13.5,20.2]]],[0,60,[[-5.8,-14.6],[11.9,6.7],[12.0,-19.7],[-9.7,-19.7]]],[0,65,[[6.5,0.2],[6.8,-14.8],[-5.8,-14.6]]],[0,40,[[12.0,-19.7],[11.9,-22.0],[-7.3,-22.1],[-7.5,-19.8]]],[0,65,[[16.5,20.1],[16.6,12.6],[12.9,12.7],[13.0,19.0],[6.4,18.9],[6.2,20.1]]]],
  nyparamount:[[0,40,[[8.7,30.5],[8.8,15.0],[14.3,15.2],[14.3,0.3],[10.1,0.3],[9.9,-6.7],[14.5,-6.6],[14.6,-13.3],[1.0,-13.5],[1.0,-30.6],[-32.5,-30.8],[-32.4,-18.8],[-27.8,-18.7],[-28.2,-13.7],[-28.2,-8.0],[-29.3,-2.2],[-29.5,20.2],[-32.6,20.1],[-32.7,30.4]]],[40,97,[[24.4,19.0],[24.3,-16.4],[14.6,-16.4],[14.4,19.1]]],[0,40,[[14.7,19.0],[24.3,18.8],[24.3,-16.4],[14.4,-16.1],[14.4,-14.0],[15.2,-13.3],[15.0,-6.7],[14.4,-5.8],[14.5,-0.4],[15.0,0.5],[15.2,15.3],[14.4,15.9]]],[0,59,[[30.2,30.6],[30.4,-30.6],[1.0,-30.6],[1.0,-28.7],[28.7,-28.5],[28.7,28.9],[8.8,29.0],[8.7,30.5]]],[40,65,[[28.7,28.9],[28.7,-28.5],[1.0,-28.7],[1.0,-26.6],[26.9,-26.6],[26.9,27.3],[8.7,27.4],[8.8,29.0]]],[40,74,[[26.9,27.3],[26.9,-26.6],[1.0,-26.6],[1.1,-24.4],[25.0,-24.4],[25.1,25.4],[8.7,25.7],[8.7,27.4]]],[40,80,[[25.1,25.4],[25.0,-24.4],[1.1,-24.4],[1.0,-13.5],[3.9,-13.4],[4.1,-21.4],[24.3,-21.5],[24.5,23.3],[11.0,23.3],[11.0,15.3],[8.8,15.0],[8.7,25.7]]],[40,119,[[24.1,9.2],[24.0,-6.5],[14.9,-6.6],[14.7,9.2]]],[40,88,[[14.6,-13.3],[14.6,-16.4],[24.3,-16.4],[24.3,-21.5],[4.1,-21.4],[3.9,-13.4]]],[0,40,[[1.7,-26.4],[2.0,-24.8],[25.0,-25.0],[25.6,-24.5],[25.5,25.8],[24.9,26.1],[9.5,26.1],[9.5,27.2],[26.8,27.1],[26.7,-26.5]]],[0,40,[[13.7,-13.9],[13.9,-16.6],[14.4,-16.8],[23.6,-17.1],[23.8,-20.9],[4.7,-21.0],[4.8,-13.9]]],[0,40,[[24.3,-21.5],[24.4,-17.2],[25.1,-17.0],[24.8,-24.3],[1.9,-24.3],[1.9,-14.0],[4.0,-14.3],[4.1,-21.4]]],[40,88,[[24.5,23.3],[24.4,19.0],[14.4,19.1],[14.5,15.1],[11.0,15.3],[11.0,23.3]]],[0,40,[[28.2,-27.9],[1.9,-28.0],[1.9,-27.1],[26.9,-27.2],[27.3,-26.8],[27.5,27.3],[26.9,28.2],[28.0,28.2]]],[40,108,[[24.2,-6.6],[24.2,-11.4],[14.8,-11.3],[14.9,-6.6]]],[40,108,[[24.1,14.0],[24.1,9.2],[14.7,9.2],[14.8,14.0]]],[0,40,[[13.8,16.0],[11.7,15.7],[11.7,22.5],[23.7,22.5],[23.5,19.5],[14.5,19.6],[13.7,18.9]]],[40,85,[[14.3,0.3],[14.5,-6.6],[9.9,-6.7],[10.1,0.3]]],[40,100,[[24.4,16.5],[24.4,13.8],[14.4,14.0],[14.4,16.5]]],[40,100,[[24.5,-11.3],[24.3,-13.7],[14.5,-13.8],[14.4,-11.5]]]],
  nyparamountplaza:[[0,202.8,[[-35.9,24.3],[-35.7,25.7],[38.2,25.6],[38.4,-25.6],[-35.9,-25.6],[-35.9,-24.2],[-38.3,-24.3],[-38.5,24.4]]]],
  nyrandomhouse:[[0,118,[[18.8,25.1],[18.8,11.4],[-14.6,11.0],[-14.6,24.7]]],[0,118,[[10.3,-16.4],[10.3,-30.4],[-21.9,-30.7],[-22.3,-16.7]]],[0,20,[[30.1,28.3],[25.6,11.4],[18.8,11.4],[18.8,25.1],[-22.5,24.8],[-22.7,28.3]]],[0,208,[[14.8,11.3],[15.0,1.6],[-14.4,1.6],[-14.6,11.0]]],[0,200,[[5.7,-7.1],[5.9,-16.6],[-22.3,-16.7],[-22.3,-7.2]]],[0,204,[[10.1,1.6],[10.2,-7.2],[-18.6,-7.3],[-18.6,1.6]]],[0,25,[[25.6,11.4],[18.0,-16.3],[10.3,-16.4],[10.2,-7.2],[15.1,-7.0],[15.0,1.6],[19.0,1.7],[18.8,11.4]]],[0,20,[[10.3,-30.4],[10.3,-16.4],[18.0,-16.3],[13.3,-32.3],[-22.0,-32.4],[-21.9,-30.7]]],[0,118,[[-14.6,11.0],[-14.4,1.6],[-18.6,1.6],[-18.6,-7.3],[-22.3,-7.2],[-22.5,11.1]]],[0,110,[[-14.6,17.9],[-14.6,11.0],[-22.5,11.1],[-22.6,18.0]]],[0,102,[[-14.6,24.7],[-14.6,17.9],[-22.6,18.0],[-22.5,24.8]]],[0,115,[[15.0,1.6],[15.1,-7.0],[12.5,-7.1],[12.5,1.8]]],[0,193,[[12.5,1.8],[12.5,-7.1],[10.2,-7.2],[10.1,1.6]]],[0,193,[[8.0,-7.1],[8.1,-16.3],[5.9,-16.6],[5.7,-7.1]]],[0,115,[[10.2,-7.2],[10.3,-16.4],[8.1,-16.3],[8.0,-7.1]]],[0,193,[[16.9,11.3],[16.9,1.6],[15.0,1.6],[14.8,11.3]]],[0,115,[[18.8,11.4],[19.0,1.7],[16.9,1.6],[16.9,11.3]]]],
  nysalesforce:[[0,181,[[-10.6,21.9],[-10.5,30.1],[22.6,30.6],[22.7,-30.3],[-9.9,-30.6],[-10.1,-21.6],[-22.4,-21.7],[-22.9,21.8]]],[0,192,[[11.8,22.3],[12.5,-21.4],[-22.4,-21.7],[-22.9,21.8]]],[0,12,[[-10.1,-21.6],[-9.9,-30.6],[-22.2,-30.7],[-22.4,-21.7]]],[0,12,[[-10.5,30.1],[-10.6,21.9],[-22.9,21.8],[-23.2,30.2]]]],
  nysilvertowers:[[0,25,[[-0.4,-31.6],[-0.4,-18.1],[0.7,-18.1],[0.7,-23.7],[2.3,-23.6],[2.3,-27.6],[10.0,-27.6],[10.1,-29.0],[26.5,-29.2],[26.6,-26.0],[29.5,-25.9],[29.4,-23.4],[33.3,-23.5],[33.3,-2.3],[31.7,-2.4],[31.4,24.5],[17.4,24.6],[17.6,4.0],[15.1,4.1],[15.1,1.9],[9.1,2.0],[9.0,17.4],[-0.7,17.6],[-0.9,28.5],[35.6,28.5],[35.9,4.2],[34.2,4.2],[34.3,0.2],[35.8,0.2],[35.8,-31.4]]],[0,25,[[-6.2,-18.2],[-6.1,-31.5],[-26.1,-31.8],[-26.0,-6.4],[-23.6,-6.6],[-23.5,-4.4],[-17.8,-4.4],[-17.6,-18.2]]],[0,205,[[27.7,-6.2],[27.9,-25.1],[11.7,-25.1],[11.5,-6.1]]],[0,199,[[-20.3,22.6],[-20.5,3.7],[-36.6,3.9],[-36.6,22.7]]],[0,43.6,[[31.4,24.5],[31.6,2.0],[25.5,1.9],[25.6,4.1],[17.6,4.0],[17.4,24.6]]],[0,186,[[-19.5,23.7],[-19.5,22.2],[-12.6,22.2],[-12.7,4.2],[-14.1,4.4],[-14.0,-0.2],[-18.8,-0.1],[-18.6,14.3],[-20.3,14.4],[-20.3,22.6],[-36.6,22.7],[-36.5,10.4],[-38.3,10.2],[-38.3,23.7]]],[0,186,[[10.0,-2.2],[10.0,-16.7],[11.4,-16.6],[11.7,-25.1],[27.9,-25.1],[27.8,-12.8],[29.5,-12.8],[29.5,-25.9],[10.5,-26.2],[10.5,-24.1],[3.9,-24.2],[3.8,-6.5],[5.4,-6.5],[5.4,-2.3]]],[0,189,[[-36.5,10.4],[-36.6,3.9],[-20.5,3.7],[-20.3,14.4],[-18.6,14.3],[-18.9,-3.2],[-38.8,-3.2],[-38.8,10.3]]],[0,189,[[30.1,0.8],[30.0,-12.9],[27.8,-12.8],[27.7,-6.2],[11.5,-6.1],[11.4,-16.6],[10.0,-16.7],[10.0,0.7]]],[0,25,[[-6.3,28.4],[-6.3,17.6],[-9.4,17.6],[-9.5,21.6],[-11.2,21.6],[-11.2,25.4],[-19.2,25.4],[-19.0,26.8],[-35.5,26.7],[-35.6,23.6],[-38.3,23.7],[-38.2,20.8],[-41.9,20.7],[-42.0,28.5]]],[4.2,25,[[-6.1,-31.5],[-6.2,-18.2],[-0.4,-18.1],[-0.4,-31.6]]],[0,170,[[3.8,-6.5],[3.9,-24.2],[10.5,-24.1],[10.5,-26.2],[17.7,-26.1],[17.8,-27.5],[2.3,-27.6],[2.2,-6.4]]],[0,170,[[-11.2,25.4],[-11.3,4.4],[-12.7,4.2],[-12.6,22.2],[-19.5,22.2],[-19.5,23.7],[-26.7,23.6],[-26.8,25.4]]],[4.2,25,[[-6.3,17.6],[-6.3,28.4],[-0.9,28.5],[-0.7,17.6]]],[0,170,[[31.6,2.0],[31.7,-14.6],[29.4,-14.5],[29.5,-12.8],[30.0,-12.9],[30.1,0.8],[10.0,0.7],[10.0,-2.2],[9.0,-2.2],[9.1,2.0]]],[0,150,[[33.3,-2.3],[33.3,-23.5],[29.4,-23.4],[29.4,-14.5],[31.7,-14.6],[31.7,-2.4]]],[0,150,[[-38.2,20.8],[-38.4,12.0],[-40.2,11.9],[-40.3,-0.3],[-42.0,-0.3],[-41.9,20.7]]],[0,170,[[-38.4,12.0],[-38.3,10.2],[-38.8,10.3],[-38.8,-3.2],[-18.9,-3.2],[-18.8,-0.1],[-17.7,-0.1],[-17.8,-4.4],[-40.2,-4.3],[-40.2,11.9]]],[0,150,[[17.8,-27.5],[17.7,-26.1],[26.6,-26.0],[26.5,-29.2],[10.1,-29.0],[10.0,-27.6]]],[0,150,[[-19.0,26.8],[-19.2,25.4],[-26.8,25.4],[-26.7,23.6],[-35.6,23.6],[-35.5,26.7]]],[0,150,[[25.6,4.1],[25.5,1.9],[15.1,1.9],[15.1,4.1]]],[0,150,[[-23.5,-4.4],[-23.6,-6.6],[-33.9,-6.4],[-33.9,-4.3]]],[0,140,[[-9.5,21.6],[-9.6,8.5],[-11.3,8.6],[-11.2,21.6]]],[0,140,[[2.3,-10.5],[2.3,-23.6],[0.7,-23.7],[0.8,-10.6]]]],
  nysky:[[0,12,[[-35.4,8.7],[-35.1,16.0],[-26.2,15.9],[-26.4,0.2],[-34.9,0.4],[-34.9,-19.1],[29.1,-19.4],[29.4,-12.9],[44.8,-12.9],[44.9,5.3],[16.4,5.5],[16.4,19.8],[22.1,19.8],[21.6,37.9],[49.7,37.9],[49.3,-21.2],[-85.9,-21.2],[-85.8,9.2]]],[0,206,[[16.4,19.8],[16.4,5.5],[44.9,5.3],[44.8,-12.9],[3.4,-12.6],[3.5,-0.1],[-26.4,0.2],[-26.4,20.2]]],[0,15,[[3.5,-0.1],[3.4,-12.6],[29.4,-12.9],[29.1,-19.4],[-34.9,-19.1],[-34.9,0.4]]]],
  nytstower:[[0,218,[[16.6,32.2],[16.7,-28.0],[-21.4,18.6],[-23.6,21.4]]],[208,221,[[15.7,31.2],[15.8,-25.2],[-22.2,20.9]]],[0,201,[[15.7,-26.5],[-7.1,-32.5],[-21.4,18.6]]],[0,185,[[-21.4,18.6],[-7.1,-32.5],[5.2,-29.4],[5.6,-31.0],[-8.4,-34.8],[-23.6,21.4]]],[0,40,[[15.7,-26.5],[16.7,-28.0],[5.6,-31.0],[5.2,-29.4]]]],
  nyvia57:[[0,142.3,[[56.3,-9.2],[55.7,8.5],[75.4,9.0],[76.2,-29.0],[-41.0,-30.0],[-41.8,-11.8]]],[0,15,[[75.0,29.6],[75.4,9.0],[55.7,8.5],[-56.0,10.2],[-47.1,29.5]]],[0,55,[[6.9,21.9],[75.0,29.6],[75.4,9.0],[55.7,8.5],[-56.0,10.2],[-75.2,9.9]]],[0,36,[[-56.3,-12.2],[-41.8,-11.8],[-41.0,-30.0],[-74.8,-30.3],[-56.0,10.2]]],[0,14,[[-47.1,29.5],[-56.0,10.2],[-75.2,9.9],[-75.3,29.6]]],[0,13,[[-56.0,10.2],[-74.8,-30.3],[-75.2,9.9]]]],
  nyworldwideplaza:[[0,165,[[-23.7,27.0],[23.3,26.8],[26.3,23.7],[26.2,-23.7],[23.3,-26.9],[-17.2,-26.3],[-24.6,-26.5],[-26.7,-24.2],[-26.7,24.5]]],[0,190,[[-17.5,26.9],[17.1,26.6],[26.5,16.9],[26.3,-16.5],[16.6,-26.9],[-17.2,-26.3],[-26.8,-16.9],[-26.8,17.3]]],[0,235,[[-15.5,22.4],[15.1,22.2],[21.9,14.9],[21.7,-14.8],[14.6,-22.3],[-15.5,-21.6],[-22.4,-15.1],[-22.2,15.2]]],[0,55,[[38.4,19.1],[38.0,-19.5],[26.1,-19.3],[26.4,19.3]]],[0,55,[[-26.5,18.1],[-26.8,-20.3],[-38.1,-20.6],[-38.2,18.4]]],[0,68,[[36.4,17.1],[36.1,-17.5],[26.3,-17.5],[26.5,17.3]]],[0,68,[[-26.8,16.1],[-26.7,-18.7],[-36.1,-18.5],[-36.2,16.3]]],[0,237,[[-7.1,9.3],[6.6,9.2],[8.7,6.9],[8.6,-6.5],[6.4,-9.0],[-7.1,-8.9],[-9.0,-6.8],[-8.9,7.1]]],[0,20,[[-12.7,30.3],[-12.8,28.7],[-17.5,26.9],[-23.7,27.0],[-26.7,24.5],[-26.5,18.1],[-38.2,18.4],[-38.1,16.0],[-41.8,11.4],[-43.9,11.4],[-44.0,30.5]]],[0,20,[[16.6,-26.9],[23.3,-26.9],[26.2,-23.7],[26.1,-19.3],[38.0,-19.5],[38.0,-17.2],[41.5,-12.3],[44.2,-12.3],[44.1,-30.7],[13.8,-30.5],[13.8,-28.4]]],[0,20,[[44.5,29.7],[44.2,10.7],[41.7,10.6],[38.3,15.8],[38.4,19.1],[26.4,19.3],[26.3,23.7],[23.3,26.8],[17.1,26.6],[13.9,28.5],[13.9,30.2]]],[0,20,[[-41.9,-11.5],[-40.2,-14.5],[-38.2,-17.1],[-38.1,-20.6],[-26.8,-20.3],[-26.7,-24.2],[-24.6,-26.5],[-17.2,-26.3],[-13.8,-28.3],[-14.0,-30.2],[-44.3,-29.9],[-44.2,-11.4]]],[0,76,[[33.9,14.8],[33.5,-14.9],[26.3,-14.8],[26.4,14.7]]],[0,76,[[-26.6,13.5],[-26.8,-15.7],[-33.7,-15.8],[-33.6,13.7]]],[0,30,[[-38.1,16.0],[-38.2,-17.1],[-40.2,-14.5],[-41.9,-11.5],[-44.2,-3.9],[-44.3,-0.0],[-44.0,5.2],[-41.8,11.4]]],[0,30,[[40.6,12.7],[42.8,8.2],[43.9,4.5],[44.2,0.5],[43.9,-4.7],[42.7,-9.8],[40.5,-14.2],[38.0,-17.2],[38.3,15.8]]],[0,30,[[16.6,-26.9],[13.8,-28.4],[9.0,-29.7],[1.0,-30.7],[-2.5,-30.7],[-9.1,-29.6],[-13.8,-28.3],[-17.2,-26.3]]],[0,30,[[-6.7,30.4],[-0.3,31.0],[6.1,30.6],[10.6,29.4],[13.9,28.5],[17.1,26.6],[-17.5,26.9]]]],
};
const PL = {ny1166:[40.7568781, -73.9820037, -0.5030], ny1211:[40.7587118, -73.9824935, -0.4997], ny1221:[40.7594422, -73.9823174, -0.4965], ny1251:[40.7600564, -73.9818293, -0.5033], ny1290:[40.7604641, -73.9788577, -0.5071], ny3ts:[40.7565798, -73.9870667, -0.4996], ny4ts:[40.7560149, -73.9857684, -0.5332], nyamradiator:[40.7528293, -73.9839372, -0.5063], nyastorplaza:[40.7579041, -73.9864088, -0.5004], nyaxa:[40.7616912, -73.9817915, -0.4992], nybertelsmann:[40.7580662, -73.9848305, -0.4905], nycityspire:[40.7642378, -73.9797589, -0.5133], nygracebldg:[40.7546810, -73.9826644, -0.5037], nyknickerbocker:[40.7553078, -73.9860407, -0.5047], nymad:[40.7674186, -73.9819809, -0.5118], nymanhattanplaza:[40.7590166, -73.9928736, -0.5045], nymanhattanplaza_b:[40.7598466, -73.9947283, -0.5085], nymarquis:[40.7586220, -73.9861943, -0.5011], nymcgrawhill:[40.7575056, -73.9915790, -0.5008], nymettower:[40.7647999, -73.9792383, -0.5087], nyparamount:[40.7572222, -73.9867023, -0.5039], nyparamountplaza:[40.7620872, -73.9846591, -0.5058], nyrandomhouse:[40.7652510, -73.9825037, -0.4975], nysalesforce:[40.7546626, -73.9848001, -0.4988], nysilvertowers:[40.7606888, -73.9991448, -0.5004], nysky:[40.7615396, -73.9986842, -0.5100], nytstower:[40.7555096, -73.9868840, -0.2392], nyvia57:[40.7714646, -73.9930331, -0.5017], nyworldwideplaza:[40.7622349, -73.9869508, -0.5161]};

// ---- ny50b helpers -----------------------------------------------------------------------------------------------------
const RF = {c:'#6c6a67', m:0, lk:0.05};
// polygon scaled toward a point (cx, cz) by f
const toward = (P, cx, cz, f) => P.map(([x, z]) => [cx + (x - cx)*f, cz + (z - cz)*f]);
// loft between two plan rings (same vertex count) at y0 / y1
const ringLoft = (o, A, Bq, y0, y1) => loftP(o, [A.map(p => [p[0], y0, p[1]]), Bq.map(p => [p[0], y1, p[1]])], false);
// abstract sign / screen panel: a flat colour field on a dark cabinet, on the face of edge i of P between s0..s1 (along the edge)
// and y0..y1, `off` proud of the wall; col = a soft-glow spec (no text, no imagery)
function signP(B, P, i, s0, s1, y0, y1, off, col, cab){
  const f = edgeF(P, i), a = f.at(s0, y0, off), b = f.at(s1, y0, off), a2 = f.at(s0, y0, off - 0.35), b2 = f.at(s1, y0, off - 0.35);
  quadP(B.p(col), [a[0], y0, a[2]], [b[0], y0, b[2]], [b[0], y1, b[2]], [a[0], y1, a[2]]);
  const C = B.p(cab || '#1c1d20');
  quadP(C, [a2[0], y0 - 0.2, a2[2]], [a[0], y0 - 0.2, a[2]], [a[0], y1 + 0.2, a[2]], [a2[0], y1 + 0.2, a2[2]]);
  quadP(C, [b[0], y0 - 0.2, b[2]], [b2[0], y0 - 0.2, b2[2]], [b2[0], y1 + 0.2, b2[2]], [b[0], y1 + 0.2, b[2]]);
  quadP(C, [a2[0], y1 + 0.2, a2[2]], [b2[0], y1 + 0.2, b2[2]], [b[0], y1 + 0.2, b[2]], [a[0], y1 + 0.2, a[2]]);
}
// sub-keys of a split target: geometry shifted to its own centroid (cx, cz in the parent's frame) and placed there, so that r / the
// terrain sampling stay local; same rotation as the parent
const shiftP = (P, cx, cz) => P.map(([x, z]) => [x - cx, z - cz]);
function subPlace(key, parent, cx, cz){ const p = PL[parent], c = Math.cos(p[2]), s = Math.sin(p[2]);
  SG_PLACES.push({type:key, lat:p[0] + (cx*s - cz*c)/111048, lon:p[1] + (cx*c + cz*s)/84516, rot:p[2]}); }
// soft-lit abstract sign colours (plain fields; low glow so they read as signs at night without imagery)
const SGN = [{c:'#3a5f8a', glow:'#6fa8ff', gk:0.55}, {c:'#8a3a44', glow:'#ff7a88', gk:0.5}, {c:'#7a6a2e', glow:'#ffd870', gk:0.5},
             {c:'#2f6e5c', glow:'#6fffd0', gk:0.45}, {c:'#5c3f82', glow:'#c49bff', gk:0.5}, {c:'#d8dde2', glow:'#ffffff', gk:0.35}];
// circle points (u, v) of radius r for shapeP
const circPts = (r, n) => { const P = []; for (let i = 0; i < n; i++){ const a = i/n*TAU; P.push([Math.cos(a)*r, Math.sin(a)*r]); } return P; };
// a clock face on edge i of polygon P: disc of radius r centred s along the edge at height y, hands at a fixed hour, `off` proud
function clockP(B, P, i, s, y, r, face, rim, hand){
  const f = edgeF(P, i), c = f.at(s, y, 0.18), u = [f.ux, f.uz];
  shapeP(B.p(rim), circPts(r + 0.35, 24).map(q => [q[0], q[1]]), [c[0], c[1], c[2]], u[0], u[1], 0.0);
  shapeP(B.p(face), circPts(r, 24), [c[0] + f.nx*0.08, c[1], c[2] + f.nz*0.08], u[0], u[1], 0.0);
  const p0 = [c[0] + f.nx*0.16, c[1], c[2] + f.nz*0.16];
  // hour markers (12 small squares) and two hands (10:10)
  for (let k = 0; k < 12; k++){ const a = k/12*TAU, q = [Math.cos(a)*r*0.82, Math.sin(a)*r*0.82];
    shapeP(B.p(hand), [[q[0] - 0.22, q[1] - 0.22], [q[0] + 0.22, q[1] - 0.22], [q[0] + 0.22, q[1] + 0.22], [q[0] - 0.22, q[1] + 0.22]], p0, u[0], u[1], 0); }
  for (const [ang, len, w] of [[PI*0.5 + PI/6*2, 0.55, 0.22], [PI*0.5 - PI/6*2, 0.78, 0.16]]){ const dx = Math.cos(ang), dy = Math.sin(ang);
    shapeP(B.p(hand), [[-dy*w, dx*w], [dy*w, -dx*w], [dx*r*len + dy*w*0.5, dy*r*len - dx*w*0.5], [dx*r*len - dy*w*0.5, dy*r*len + dx*w*0.5]], p0, u[0], u[1], 0); }
}

// =====================================================================================================================
// ★ Worldwide Plaza (One Worldwide Plaza, 825 Eighth Avenue; David Childs / SOM, 1989), the east (Eighth Avenue) end of the block of
// Eighth / Ninth Avenues and 49th / 50th Streets. 237.1 m roof, 50 floors (enwiki infobox, city list 237 m). enwiki: floor plates
// 165 x 165 ft; several shallow setbacks clad in white brick; base, shaft and capital; a three-storey base of grey-purple granite
// with outwardly curved entrances on all four sides (colonnades of granite pilasters in front of the storefronts); the shaft of
// maize-coloured brick with vertical strips of rust-coloured brick at the central window bays; the capital an eight-sided copper
// pyramid 150 ft (46 m) tall with round dormer windows, crowned by a pyramidal glass lantern. Plan and tiers: the OSM parts — the
// 165 m chamfered square, the 190 m octagon (shallow setback), the pyramid on the 235 m octagon from 191 m (237.1 - 46), the
// lantern on the 237 m octagon; the stepped wings at 55 / 68 / 76 m east and west, the 20 m corner blocks and the four curved 30 m
// entrance colonnades. Copper colour: dark weathered copper (photos; not verified). Night: lit offices; the lantern glows.
LANDMARKS.nyworldwideplaza = {zh:'环球广场', en:'Worldwide Plaza', cat:'new', r:55, h:237,
  lt:{m:1, c:'#ffe6c2', k:0.7, e:0.55, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nyworldwideplaza;
  const BR = {c:'#cdb07a', m:0, lk:0.12}, RU = {c:'#8f4e30', m:0, lk:0.1}, WB = {c:'#e4ded2', m:0, lk:0.18};
  const SPm = {c:'#b39563', m:1, fh:3.96, cw:1.6}, GL = {c:'#3c4146', m:1, fh:3.96, cw:1.6, lc:'#ffe6c2', lk:0.45};
  const GR = {c:'#6f6672', m:0, lk:0.1}, GRL = {c:'#857b88', m:0, lk:0.15}, CU = {c:'#5b7466', m:0, lc:'#cfe8d8', lk:0.35};
  const CUD = {c:'#43584c', m:0}, LAN = {c:'#dfe6e4', m:0, glow:'#fff4dc', gk:0.9}, DORM = {c:'#2a3238', m:0, glow:'#ffe4b0', gk:0.35};
  const parts = D.filter(p => p[1] !== 235 && p[1] !== 237 && p[1] !== 30);
  // shaft and wings: maize brick with window bays; the wings and the 165-190 setback in white brick
  tiers(B, parts, {W:BR, Wf:(i, t) => (t === 190 || (t > 30 && t < 100)) ? WB : BR, SP:SPm, GL, R:RF, C:WB, sp:1.6, ww:1.05, fh:3.96, wh:2.3,
    gh:15.5, top:2.0, minL:1.5, co:0.18, ch:1.0});
  // granite base (three storeys) round the 165 m shaft and the corner blocks
  for (let i = 0; i < parts.length; i++){ const [b0, t0, P] = parts[i]; if (t0 < 19) continue; if (t0 > 100) bandP(B.p(GR), P, -2, 15.5, 0.25, visEdges(parts, i)); }
  for (let i = 0; i < parts.length; i++){ const [b0, t0, P] = parts[i]; if (t0 !== 20) continue; const ed = visEdges(parts, i);
    bandP(B.p(GR), P, -2, 15.5, 0.25, ed); bandP(B.p(GRL), P, 15.5, 1.0, 0.4, ed); basePanes(B, [[0, 20, P]], 1.0, 14.5, 3.2, 2.2, 4.8, 3.6, GL, 2); }
  // rust-brick strips at the central window bays of the four shaft faces (16 m to 160 m)
  const S165 = D.find(p => p[1] === 165)[2];
  for (let i = 0; i < S165.length; i++){ const f = edgeF(S165, i); if (f.L < 30) continue;
    for (const ds of [-3.2, -1.6, 0, 1.6, 3.2]){ const a = f.at(f.L/2 + ds - 0.3, 0, 0.09), b = f.at(f.L/2 + ds + 0.3, 0, 0.09);
      quadP(B.p(RU), [a[0], 16, a[2]], [b[0], 16, b[2]], [b[0], 162, b[2]], [a[0], 162, a[2]]); } }
  // the curved entrance colonnades (30 m parts): granite drum segments with pilasters in front of glass
  for (const [b0, t0, P] of D.filter(p => p[1] === 30)){
    wallsP(B.p(GL), P, -2, 15.5); flatP(B.p(RF), P, t0 - 0.05); wallsP(B.p(GR), P, 15.5, t0); bandP(B.p(GRL), P, t0 - 1.2, 1.4, 0.3);
    for (let i = 0; i < P.length; i++){ const f = edgeF(P, i); if (f.L < 2.5 || f.L > 32) continue; const n = Math.max(1, Math.round(f.L/3.2));
      for (let k = 0; k <= n; k++){ const p = f.at(f.L*k/n, 0, 0.35); boxP(B.p(GR), 0.9, 15.6, 0.9, p[0], -1, p[2], Math.atan2(-f.uz, f.ux)); } } }
  // the copper pyramid (eight sides) from 191 m on the 235 m octagon, with two rows of round dormers, and the glass lantern
  const O = D.find(p => p[1] === 235)[2], [ox, oz] = cent(O), yP = 191, yT = 226.5, fT = 0.26;
  flatP(B.p(RF), D.find(p => p[1] === 190)[2], 190.9); bandP(B.p(WB), D.find(p => p[1] === 190)[2], 189.2, 2.0, 0.25);
  wallsP(B.p(WB), O, 186, yP); bandP(B.p(CUD), O, yP - 0.6, 0.8, 0.3);
  ringLoft(B.p(CU), O, toward(O, ox, oz, fT), yP, yT);
  for (let i = 0; i < O.length; i++){ const a = O[i], b = O[(i + 1) % O.length];
    for (const [t, rr, nn] of [[0.22, 1.25, 3], [0.5, 0.95, 2]]){
      const y = lerp(yP, yT, t), sc = lerp(1, fT, t), A = [ox + (a[0] - ox)*sc, oz + (a[1] - oz)*sc], Bq = [ox + (b[0] - ox)*sc, oz + (b[1] - oz)*sc];
      const ex = Bq[0] - A[0], ez = Bq[1] - A[1], L = Math.hypot(ex, ez), ux = ex/L, uz = ez/L, nx = uz*(area2(O) > 0 ? 1 : -1), nz = -ux*(area2(O) > 0 ? 1 : -1);
      for (let k = 0; k < nn; k++){ const s = L*(k + 0.5)/nn, px = A[0] + ux*s + nx*0.9, pz = A[1] + uz*s + nz*0.9;
        boxP(B.p(CUD), rr*2.6, rr*2.6, 1.6, px - nx*0.6, y - rr*1.3, pz - nz*0.6, Math.atan2(-uz, ux));
        shapeP(B.p(DORM), circPts(rr, 12), [px + nx*0.25, y, pz + nz*0.25], ux, uz, 0); } } }
  const OT = toward(O, ox, oz, fT); flatP(B.p(CUD), OT, yT);
  // lantern: a pyramid of frosted glass over a short glazed drum, steel ribs
  wallsP(B.p(LAN), toward(OT, ox, oz, 0.92), yT, yT + 2.2); pyrPoly(B.p(LAN), toward(OT, ox, oz, 0.92), yT + 2.2, 237.1);
  for (const p of toward(OT, ox, oz, 0.93)) segP(B.p(CUD), [p[0], yT + 2.2, p[1]], [ox, 237.1, oz], 0.12, 4);
  cylP(B.p(CUD), ox, oz, 0.08, 0.02, 237.0, 239.5, 4, true);
  B.flush(g); return g; }};
place('nyworldwideplaza');

// =====================================================================================================================
// ★ Paramount Building (1501 Broadway; Rapp and Rapp, 1927), west side of Broadway between 43rd and 44th Streets. Roof 119.2 m,
// top floor 100.6 m, architectural 138.7 m, 33 storeys (enwiki infobox). enwiki: the office tower fronts Broadway, the shorter
// former theatre wing behind; eight setbacks placed on all sides — on the north, east and south six setbacks from above the
// 18th storey, every two or three storeys, so that the massing resembles a pyramid; the first five storeys limestone, brick above;
// a four-faced clock above the 30th storey (east and west faces limestone, ~7.6 m wide, twelve 1.2 m round glass hour panels;
// the smaller north and south faces on setback pavilions); a copper pedestal carrying a 5.8 m copper-and-glass sphere, lit white
// after dusk. Tiers: the 20 OSM parts (the 59 / 65 / 74 / 80 m terraces open to the west, the 88-119 m top, the 40 m theatre wing).
// The Broadway base is behind the existing Times Square screens (nytsq1), so no arch / marquee is drawn there. Brick colour: buff
// (photos; not verified). Night: lit offices, the setbacks washed warm white, the clock faces and the globe glowing.
LANDMARKS.nyparamount = {zh:'派拉蒙大厦', en:'Paramount Building', cat:'old', r:46, h:139,
  lt:{m:1, c:'#ffe4b8', k:0.85, e:0.55, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nyparamount;
  const BR = {c:'#c7b08a', m:0, lc:'#ffe2b0', lk:0.3}, LS = {c:'#d9d1c0', m:0, lc:'#ffe6c0', lk:0.35};
  const SP = {c:'#8f7c63', m:1, fh:3.35, cw:1.7}, GL = {c:'#41464b', m:1, fh:3.35, cw:1.7, lc:'#ffe4b8', lk:0.45};
  const CU = {c:'#5d6e63', m:0, lc:'#d8f0e0', lk:0.3}, CUD = {c:'#3f4a44', m:0}, FACE = {c:'#e9e4d6', m:0, glow:'#fff2d6', gk:0.6};
  const HAND = '#26292c', GLOBE = {c:'#d7dde0', m:0, glow:'#ffffff', gk:0.9};
  tiers(B, D, {W:BR, SP, GL, R:RF, C:LS, SH:SHOPG, sp:1.7, ww:1.0, fh:3.35, wh:2.0, gh:5.5, top:1.2, minL:1.6, co:0.2, ch:0.9,
    bands:[[-5, 22.5, 0.12, LS], [22.5, 1.0, 0.35, LS]]});
  // terrace parapets: a limestone coping on every setback (the floodlit edges)
  for (const [b0, t0, P] of D) if (t0 > 50) bandP(B.p(LS), P, t0 - 0.3, 1.1, 0.12);
  // the clock: east and west faces on the 119 m top block (7.6 m wide), the smaller north and south faces on the 108 m pavilions
  const T = D.find(p => p[1] === 119)[2];
  for (let i = 0; i < T.length; i++){ const f = edgeF(T, i); if (Math.abs(f.nx) < 0.7) continue;   // the east / west faces
    const a = f.at(f.L/2 - 4.6, 0, 0.1), b = f.at(f.L/2 + 4.6, 0, 0.1); quadP(B.p(LS), [a[0], 101, a[2]], [b[0], 101, b[2]], [b[0], 113, b[2]], [a[0], 113, a[2]]);
    clockP(B, T, i, f.L/2, 107, 3.8, FACE, LS, HAND); }
  for (const P of D.filter(p => p[1] === 108).map(p => p[2])) for (let i = 0; i < P.length; i++){ const f = edgeF(P, i); if (Math.abs(f.nz) < 0.7) continue;
    const [cx, cz] = cent(P); const m = f.at(f.L/2, 0, 0); if ((m[2] - cz)*f.nz < 0) continue; if (Math.abs(m[2]) < 10) continue;
    clockP(B, P, i, f.L/2, 103.5, 2.2, FACE, CUD, HAND); }
  // roof: stepped copper pedestal on the 119 m block and the globe (top 138.7 m)
  const [tx, tz] = cent(T); let w = 7.6, d = 11.0, y = 119;
  for (const [h, s] of [[3.2, 1], [3.0, 0.78], [2.8, 0.58], [2.6, 0.42]]){ abox(B.p(s === 1 ? LS : CU), tx - w*s/2, tx + w*s/2, y, y + h, tz - d*s/2, tz + d*s/2); y += h; }
  cylP(B.p(CUD), tx, tz, 1.6, 1.0, y, y + 1.4, 12, true); y += 1.4;
  const gy = 138.7 - 2.9, r = 2.9, Gs = B.p(GLOBE), Gr = B.p(CUD);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 7; j++){ const t0 = i/12*TAU, t1 = (i + 1)/12*TAU, p0 = j/7*PI, p1 = (j + 1)/7*PI;
    const P = (t, p) => [tx + Math.sin(p)*Math.cos(t)*r, gy - Math.cos(p)*r, tz + Math.sin(p)*Math.sin(t)*r]; quadP(Gs, P(t0, p0), P(t0, p1), P(t1, p1), P(t1, p0)); }
  for (let i = 0; i < 6; i++){ const t = i/6*PI; const ring = []; for (let j = 0; j <= 12; j++){ const p = j/12*PI; ring.push([tx + Math.sin(p)*Math.cos(t)*(r + 0.05), gy - Math.cos(p)*(r + 0.05), tz + Math.sin(p)*Math.sin(t)*(r + 0.05)]); }
    for (let j = 0; j < 12; j++) segP(Gr, ring[j], ring[j + 1], 0.06, 3); }
  segP(Gr, [tx, gy - r - 0.3, tz], [tx, y, tz], 0.5, 6);
  // the 3 m structure on the Broadway sidewalk in front of the building (app record w1117866997, under this hull)
  fillB(B, [[0, 3, [[35.1, 23.9], [35.2, 11.6], [30.3, 11.7], [30.3, 24.1]]]], {W:{c:'#5b5f63', m:0}});
  B.flush(g); return g; }};
place('nyparamount');
// the Times Square Building (229 West 43rd Street, app record w266149338, 81 m in the data) shares the Paramount's west lot line, so
// the Paramount hull takes in most of its outline vertices and the app would hide it: it is re-drawn here as a plain block on its
// data footprint and height (two unlabelled keys, the L split in two so that each hull stays on the footprint). Neutral brick and
// windows; its real facade is not modelled.
const TSB = [[[-32.7, 30.4], [-32.6, 20.1], [-29.5, 20.2], [-29.3, -2.2], [-28.2, -8.0], [-28.2, -13.7], [-27.8, -18.7], [-32.4, -18.8], [-32.5, -28.7], [-52.0, -28.8],
  [-51.8, -30.6], [-70.7, -30.8], [-70.5, -28.9], [-86.2, -28.8], [-86.0, -0.1], [-86.0, 30.4]], [[-86.0, -0.1], [-128.9, -0.1], [-128.9, 30.4], [-86.0, 30.4]]];
TSB.forEach((P0, i) => { const k = 'nyparamount_' + 'bc'[i], [cx, cz] = cent(P0), P = shiftP(P0, cx, cz), r = Math.ceil(Math.max(...P.map(q => Math.hypot(q[0], q[1])))) + 1;
  LANDMARKS[k] = {zh:'时代广场大楼', en:'Times Square Building (block)', cat:'old', r, h:81, label:false, lt:{m:1, c:'#ffe4c0', k:0.6, e:0.55, anim:'none'},
    build(){ const g = new THREE.Group(), B = mkB(); fillB(B, [[0, 81, P]], {W:{c:'#b9a990', m:0, lk:0.1}}); B.flush(g); return g; }};
  subPlace(k, 'nyparamount', cx, cz); });

// =====================================================================================================================
// ★ W. R. Grace Building (1114 Avenue of the Americas; Gordon Bunshaft / SOM, 1971-74), between 42nd and 43rd Streets east of Sixth
// Avenue, on Bryant Park. 192.0 m roof, 50 floors (enwiki infobox). enwiki: the north and south facades, on 43rd and 42nd Streets,
// sweep down in a concave vertical slope; the exterior is white travertine contrasting with black windows. Plan and slope: the OSM
// parts — the 192 m tower block (65 x 37 m) and the two 70 m slope parts that run out ~10.5 m to the street lines on both long sides,
// so the slope is drawn from the sidewalk to the tower faces at 70 m, flaring out at the foot. Facade: continuous travertine piers
// between black window strips, following the curve. Night: lit offices; the travertine catches the street light.
LANDMARKS.nygracebldg = {zh:'格雷斯大厦', en:'W. R. Grace Building', cat:'new', r:47, h:192,
  lt:{m:1, c:'#fff0dc', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nygracebldg;
  const TR = {c:'#e6e0d2', m:0, lc:'#fff2dc', lk:0.25}, GL = {c:'#22262a', m:1, fh:3.75, cw:1.52, lc:'#fff0dc', lk:0.45};
  const TRD = {c:'#d2cbbb', m:0, lk:0.12};
  const [x0, x1, z0, z1] = bbox(D[0][2]), zN = bbox(D.find(p => p[1] === 70 && cent(p[2])[1] < 0)[2])[2], zS = bbox(D.find(p => p[1] === 70 && cent(p[2])[1] > 0)[2])[3];
  const H = 192, YS = 70, sp = 1.52, n = 16;
  // slope profile: offset from the tower face as a function of height (concave: steep at the top, flaring at the foot)
  const off = (y, d) => d*Math.pow(1 - y/YS, 1.8);
  const zAt = (y, side) => side < 0 ? z0 - off(y, z0 - zN) : z1 + off(y, zS - z1);
  // tower block: black glass with travertine piers on the east / west faces full height and the north / south faces above 70 m
  const P = rectP(x0, x1, z0, z1);
  wallsP(B.p(GL), P, YS, H, i => i === 0 || i === 2); wallsP(B.p(GL), P, -5, H, i => i === 1 || i === 3); flatP(B.p(RF), P, H - 0.05);
  stripsP(B.p(TR), P, YS, H - 3.5, sp, 0.62, 0.12, i => i === 0 || i === 2); stripsP(B.p(TR), P, -5, H - 3.5, sp, 0.62, 0.12, i => i === 1 || i === 3);
  bandP(B.p(TR), P, H - 3.5, 3.6, 0.15);
  // the end walls under the slopes (east / west): glass between the curved edges, piers continue
  for (const [xx, sgn] of [[x0, -1], [x1, 1]]) for (const side of [-1, 1]){ const zc = side < 0 ? z0 : z1;
    for (let k = 0; k < n; k++){ const ya = YS*k/n, yb = YS*(k + 1)/n, za = zAt(ya, side), zb = zAt(yb, side);
      const o = B.p(GL); quadP(o, [xx, ya, zc], [xx, ya, za], [xx, yb, zb], [xx, yb, zc]); quadP(o, [xx, ya, za], [xx, ya, zc], [xx, yb, zc], [xx, yb, zb]); } }
  // the two concave slopes: glass skin plus travertine piers that follow the curve
  for (const side of [-1, 1]){
    const o = B.p(GL), zc = side < 0 ? z0 : z1;
    for (let k = 0; k < n; k++){ const ya = YS*k/n, yb = YS*(k + 1)/n, za = zAt(ya, side), zb = zAt(yb, side);
      if (side < 0) quadP(o, [x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb]); else quadP(o, [x1, ya, za], [x0, ya, za], [x0, yb, zb], [x1, yb, zb]); }
    const m = Math.round((x1 - x0)/sp);
    for (let j = 0; j <= m; j++){ const x = x0 + (x1 - x0)*j/m, w = (j === 0 || j === m) ? 0.9 : 0.31;
      for (let k = 0; k < n; k++){ const ya = YS*k/n, yb = YS*(k + 1)/n, za = zAt(ya, side) + side*0.12, zb = zAt(yb, side) + side*0.12;
        if (side < 0) quadP(B.p(TR), [x - w, ya, za], [x + w, ya, za], [x + w, yb, zb], [x - w, yb, zb]); else quadP(B.p(TR), [x + w, ya, za], [x - w, ya, za], [x - w, yb, zb], [x + w, yb, zb]); } }
    // the foot: a low travertine plinth along the sidewalk and the lobby glass on 42nd Street (south)
    abox(B.p(TRD), x0, x1, -2, 0.6, Math.min(zc, zAt(0, side)) - 0.2, Math.max(zc, zAt(0, side)) + 0.2);
  }
  // the lobby on 42nd Street (south): a glazed recess under the foot of the slope, lit
  abox(B.p(LOBBY), x0 + 14, x1 - 14, 0.6, 6.5, zAt(0, 1) - 0.5, zAt(0, 1) + 0.05);
  // roof: low travertine-faced mechanical screen set back on the tower
  const Pr = rectP(x0 + 6, x1 - 6, z0 + 5, z1 - 5); wallsP(B.p(TRD), Pr, H, H + 4.5); flatP(B.p(RF), Pr, H + 4.5);
  B.flush(g); return g; }};
place('nygracebldg');

// =====================================================================================================================
// ★ American Radiator Building (now Bryant Park Hotel; Raymond Hood with J. André Fouilhoux, 1924), 40 West 40th Street, facing Bryant
// Park. 103.0 m roof, 23 floors (enwiki infobox). enwiki: an eighteen-storey tower above a five-storey base; setbacks at the 4th,
// 12th, 17th, 22nd and 23rd floors; indented corners above the 15th storey, the northern ones bevelled so the tower reads as a shaft;
// the tower ~24 x 19 m; the base clad in polished black granite with thin bronze mullions in the old showroom windows; black brick
// from the third floor; pinnacles and peaks clad in gold (gilded terracotta / bronze powder on cast stone); at night the gold crown
// is lit "like a heated radiator" while the middle storeys stay dark; a five-storey annex to the west (1936-37). Footprint and
// tiers: the OSM parts of the hotel outline (w283346493) — base 13 / 17 m, tower 103 m (with the 80 m bay slivers and the 68 / 70 m
// rear wing), the 26 m annex on the west. Storey heights from 103 m / 23 floors. Night: the gold crown glows, windows dim.
LANDMARKS.nyamradiator = {zh:'美国散热器大厦', en:'American Radiator Building', cat:'old', r:34, h:103,
  lt:{m:1, c:'#ffcf7a', k:0.55, e:0.4, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nyamradiator;
  const BK = {c:'#1f1d1c', m:0, lk:0.05}, BKS = {c:'#2b2826', m:1, fh:4.3, cw:1.4}, GL = {c:'#33373a', m:1, fh:4.3, cw:1.4, lc:'#ffe2b0', lk:0.3};
  const GN = {c:'#151617', m:0, lk:0.15}, BZ = {c:'#6b5530', m:0, lc:'#ffd9a0', lk:0.5};
  const GOLD = {c:'#c9a046', m:0, lc:'#ffc860', lk:0.9, glow:'#ffb347', gk:0.35}, GOLD2 = {c:'#b08a38', m:0, lc:'#ffc860', lk:0.8, glow:'#ff9e30', gk:0.25};
  const ANX = {c:'#3a3633', m:0, lk:0.08};
  // tower volumes (frame: 40th Street = north, z -16): shaft x 3.9..22.4, z -12.2..0.9 to 86 m; front bay to z -15.1 up to 68 m;
  // rear wing z 0.9..8.3 to 70 m; base x 3.9..22.3, z -15.5..14.3 to 17 m (the 25 m rear part)
  const X0 = 3.9, X1 = 22.35, ZF = -12.2, ZB = 0.9;
  const shaft = (y0, y1, ins, bev) => { const b = bev || 0;
    return [[X0 + ins + b, ZF + ins], [X1 - ins - b, ZF + ins], [X1 - ins, ZF + ins + b], [X1 - ins, ZB - ins], [X0 + ins, ZB - ins], [X0 + ins, ZF + ins + b]]; };
  const parts = [
    [0, 17.4, rectP(X0, X1, -15.5, 14.3)],
    [0, 25, rectP(X0, X1, 8.0, 14.3)],
    [0, 68, rectP(5.6, 20.4, -15.1, ZF)],
    [0, 69.5, rectP(X0, X1, ZB, 8.3)],
    [0, 58.5, shaft(0, 58.5, 0, 0)],
    [58.5, 86, shaft(58.5, 86, 0.0, 3.2)],
  ];
  tiers(B, parts, {W:BK, SP:BKS, GL, R:RF, C:BK, sp:2.05, ww:1.15, fh:4.3, wh:2.4, gh:9, top:1.0, minL:2, co:0.12, ch:0.6, cop:true});
  // polished black granite base with bronze mullions (old showroom windows) on 40th Street
  bandP(B.p(GN), rectP(X0, X1, -15.5, 14.3), -3, 9.5, 0.2, i => i === 0);
  { const f = edgeF(rectP(X0, X1, -15.5, 14.3), 0); for (let k = 0; k <= 14; k++){ const p = f.at(1.5 + (f.L - 3)*k/14, 0, 0.32); abox(B.p(BZ), p[0] - 0.06, p[0] + 0.06, 0.3, 8.6, p[2] - 0.05, p[2] + 0.05); }
    const a = f.at(1.2, 0, 0.27), b = f.at(f.L - 1.2, 0, 0.27); quadP(B.p({c:'#2a2e31', m:0, glow:'#ffd9a2', gk:0.5}), [a[0], 0.4, a[2]], [b[0], 0.4, b[2]], [b[0], 8.4, b[2]], [a[0], 8.4, a[2]]);
    // gothic tracery band of the base (gold) at the 2nd-3rd floor
    for (let k = 0; k < 7; k++){ const p = f.at(1.3 + (f.L - 2.6)*(k + 0.5)/7, 9.5, 0.35); shapeP(B.p(GOLD2), pointPts(2.2, 3.4, 3), p, f.ux, f.uz, 0); } }
  // the crown (86-103 m): stepped gothic tower of black brick with gold pinnacles, piers and gables
  const C0 = shaft(86, 92, 1.4, 3.0), C1 = shaft(92, 97, 3.0, 2.4);
  wallsP(B.p(BK), C0, 86, 92); flatP(B.p(RF), C0, 92); wallsP(B.p(BK), C1, 92, 97); flatP(B.p(RF), C1, 97);
  const [cx, cz] = cent(C1); abox(B.p(BK), cx - 3.2, cx + 3.2, 97, 100.5, cz - 2.6, cz + 2.6); pyrPoly(B.p(GOLD), rectP(cx - 3.2, cx + 3.2, cz - 2.6, cz + 2.6), 100.5, 103);
  // gold pinnacles at every corner of the 86 / 92 / 97 m stages and on the bevels below, gold vertical piers on the crown faces
  for (const [Pq, y0, y1, w] of [[shaft(0, 0, 0, 3.2), 82, 89.5, 0.9], [C0, 89, 95.5, 0.75], [C1, 94.5, 100.5, 0.6]])
    for (const p of Pq) pierP(B.p(GOLD), p[0], p[1], y0, y1, w, w*2.2);
  for (const [Pq, y0, y1] of [[shaft(0, 0, 0, 3.2), 70, 86], [C0, 86, 92], [C1, 92, 97]]){
    for (let i = 0; i < Pq.length; i++){ const f = edgeF(Pq, i); if (f.L < 3) continue; const nn = Math.max(1, Math.round(f.L/2.6));
      for (let k = 1; k < nn; k++){ const p = f.at(f.L*k/nn, 0, 0.25); boxP(B.p(GOLD2), 0.35, y1 - y0 - 0.3, 0.35, p[0], y0, p[2], 0); } }
    bandP(B.p(GOLD), Pq, y1 - 0.5, 0.6, 0.3); }
  // gold-trimmed setback copings and small gables at the 68 / 70 m setbacks
  for (const [b0, t0, Pq] of parts) if (t0 > 60 && t0 < 80) bandP(B.p(GOLD2), Pq, t0 - 0.4, 0.5, 0.2);
  // the 1937 annex to the west (x -22..3.9): five storeys, dark brick, its own windows
  fillB(B, D.filter(p => p[1] === 26).concat([[0, 17, rectP(-21.3, X0, -15.5, -11.3)]]), {W:ANX});
  B.flush(g); return g; }};
place('nyamradiator');

// =====================================================================================================================
// Times Square and the Theater District (medium detail). The screens on the podium facades that face the square are the existing
// nytsq1-7 keys (nymidtown2); the walls here stand on the real facade lines ~0.7 m behind them.
// edge-selective tiers: like tiers() / curtain() but only on the visible edges whose outward normal passes sel(nx, nz); roof once
const edSel = (parts, i, sel) => { const P = parts[i][2], ve = visEdges(parts, i); return k => { if (!ve(k)) return false; const [nx, nz] = outN(P, k); return sel(nx, nz); }; };
function tiersSel(B, parts, S, sel, roof){
  for (let i = 0; i < parts.length; i++){
    const [b0, t0, P] = parts[i], ed = edSel(parts, i, sel), y0 = b0 > 0.1 ? b0 : (S.fy || -6);
    wallsP(B.p(S.W), P, y0, t0, ed); if (roof) flatP(B.p(S.R), P, t0 - 0.02);
    bandP(B.p(S.C || S.W), P, t0 - (S.ch || 0.8), (S.ch || 0.8) + 0.25, S.co || 0.15, ed);
    const ya = Math.max(b0 + 0.6, (S.gh || 0) + 0.8), yb = t0 - (S.top || 1.5);
    if (yb - ya > 2.5){ stripsP(B.p(S.SP), P, ya, yb, S.sp, S.ww, 0.05, ed, S.minL); if (S.GL) panesP(B.p(S.GL), P, ya + 0.5, yb, S.sp, S.ww - 0.24, 0.08, S.fh, S.wh, ed, S.minL); }
  }
}
function curtainSel(B, parts, S, sel, roof){
  for (let i = 0; i < parts.length; i++){
    const [b0, t0, P] = parts[i], ed = edSel(parts, i, sel), y0 = b0 > 0.1 ? b0 : (S.fy || -6), ch = S.ch === undefined ? 1.0 : S.ch;
    wallsP(B.p(S.G), P, y0, t0, ed); if (roof) flatP(B.p(S.R), P, t0 - 0.02);
    if (ch > 0) bandP(B.p(S.C || S.M), P, t0 - ch, ch + 0.15, S.co || 0.12, ed);
    const ya = b0 + 0.2, yb = t0 - ch;
    if (S.mw && yb - ya > 2) stripsP(B.p(S.M), P, ya, yb, S.sp, S.mw, 0.06, ed, S.minL || 1.2);
    if (S.bh) for (let y = Math.ceil((ya + 0.5)/S.fh)*S.fh; y < yb - 0.3; y += S.fh) bandP(B.p(S.SB || S.M), P, y - S.bh, S.bh, 0.05, ed);
  }
}
// a lattice mast: square section of side w0 at y0 tapering to w1 at y1, legs + rings + diagonals, then a thin spike to y2
function mastP(o, x, z, y0, y1, y2, w0, w1, n){
  const leg = t => { const w = lerp(w0, w1, t)/2; return [[-w, -w], [w, -w], [w, w], [-w, w]]; };
  for (let k = 0; k < 4; k++){ const a = leg(0)[k], b = leg(1)[k]; segP(o, [x + a[0], y0, z + a[1]], [x + b[0], y1, z + b[1]], 0.18, 4); }
  for (let s = 0; s < n; s++){ const t0 = s/n, t1 = (s + 1)/n, ya = lerp(y0, y1, t0), yb = lerp(y0, y1, t1), A = leg(t0), Bq = leg(t1);
    for (let k = 0; k < 4; k++){ const j = (k + 1) % 4; segP(o, [x + A[k][0], ya, z + A[k][1]], [x + A[j][0], ya, z + A[j][1]], 0.08, 3); segP(o, [x + A[k][0], ya, z + A[k][1]], [x + Bq[j][0], yb, z + Bq[j][1]], 0.06, 3); } }
  segP(o, [x, y1, z], [x, y2, z], 0.12, 4);
}

// 4 Times Square (Condé Nast Building; Fox & Fowle, 1999), Broadway / Sixth Avenue at 42nd-43rd Streets: roof 246.6 m, antenna
// 340.8 m, 48 floors (enwiki infobox). Glass and stone tower with a mast (target note). Tiers from the OSM parts: the rounded
// 220 m shaft inside the 200 m block, the square core to 245 m with the four 200-225 m crown boxes that carry the crown signs, the
// diamond 252 m base of the mast and the 341 m mast; setbacks at 80 / 120 / 160 m; the 35 m podium on Broadway and 42nd Street; the
// 10-40 m drum at the Broadway / 43rd Street corner (a cylindrical screen in reality: an abstract lit colour field here). Glass on
// the Times Square (north / west) faces, light stone with punched windows on the 42nd Street and east faces (photos; not verified).
// The existing screens nytsq2 run along the Broadway podium. Night: lit offices, soft crown sign fields, red aviation light; the
// crown light drifts in colour ('cycle': the mast is LED-lit in reality; colours not verified).
LANDMARKS.ny4ts = {zh:'时代广场四号', en:'4 Times Square', cat:'new', r:52, h:341,
  lt:{m:1, c:'#e6efff', k:0.65, e:0.5, anim:'cycle', c2:'#7fb2ff'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.ny4ts.filter(p => !(p[1] >= 225 && p[1] < 260 && p[0] === 0 && p[1] !== 245) && p[1] !== 341 && p[1] !== 225 && p[1] !== 40 && p[1] !== 10);
  const G = {c:'#58718a', m:1, fh:4.2, cw:1.52, lc:'#e6efff', lk:0.5}, M = {c:'#aeb5bb', m:0, lk:0.15}, SB = {c:'#8d969e', m:0};
  const W = {c:'#cfc6b4', m:0, lk:0.12}, SP = {c:'#a99f8c', m:1, fh:4.2, cw:1.6}, GL = {c:'#3c444b', m:1, fh:4.2, cw:1.6, lc:'#e6efff', lk:0.4};
  const stone = (nx, nz) => nz > 0.5 || nx > 0.5, glass = (nx, nz) => !stone(nx, nz);
  curtainSel(B, D, {G, M, R:RF, C:M, SB, sp:1.52, mw:0.12, fh:4.2, bh:0.35, ch:1.0}, glass, true);
  tiersSel(B, D, {W, SP, GL, R:RF, C:W, sp:1.6, ww:1.0, fh:4.2, wh:2.3, gh:6, top:1.2, minL:1.5, co:0.15, ch:0.9}, stone, false);
  // crown: the four boxes (200-225 m) with one abstract sign field on the outer face of each, around the 245 m core
  const crown = PD.ny4ts.filter(p => p[0] === 200);
  curtain(B, crown, {G, M, R:RF, C:M, SB, sp:1.52, mw:0.12, fh:4.2, bh:0, ch:0.8});
  crown.forEach(([b0, t0, P], j) => { const [cx, cz] = cent(P); let best = 0, bd = -1;
    for (let i = 0; i < P.length; i++){ const m = edgeF(P, i).at(edgeF(P, i).L/2, 0, 0); const d = Math.hypot(m[0] - 5.3, m[2] - 3.6); if (d > bd){ bd = d; best = i; } }
    const f = edgeF(P, best); signP(B, P, best, 1.5, f.L - 1.5, 207, 221, 0.4, SGN[[0, 5, 2, 3][j]]); });
  const core = PD.ny4ts.find(p => p[1] === 245)[2]; curtain(B, [[0, 245, core]], {G, M, R:RF, C:M, sp:1.52, mw:0.12, fh:4.2, bh:0, ch:1.0, fy:200});
  // the mast on the diamond base (252 m) up to 340.8 m
  const dia = PD.ny4ts.find(p => p[1] === 252)[2]; wallsP(B.p(M), dia, 245, 252); flatP(B.p(RF), dia, 252);
  const [mx, mz] = cent(PD.ny4ts.find(p => p[1] === 341)[2]); mastP(B.p({c:'#9aa0a6', m:0, lk:0.2}), mx, mz, 252, 318, 340.8, 4.6, 1.2, 9);
  cylP(B.p(RED), mx, mz, 0.35, 0.35, 340.8, 341.4, 6, true);
  // the corner drum at Broadway / 43rd Street: dark lobby below 10 m, a curved abstract screen 10-40 m
  const dr = PD.ny4ts.find(p => p[1] === 40)[2], dl = PD.ny4ts.find(p => p[1] === 10)[2];
  wallsP(B.p(LOBBY), dl, -3, 10); wallsP(B.p({c:'#2b2f35', m:0, glow:'#7fb8ff', gk:0.55}), dr, 10, 40); flatP(B.p(RF), dr, 40); bandP(B.p(M), dr, 39.4, 0.8, 0.2);
  B.flush(g); return g; }};
place('ny4ts');

// the 1540 Broadway parts split in two keys so that neither convex hull takes in the Lyceum Theatre (east) or the corner building at
// 46th Street / Broadway (north-west): main = the podium west of the tower + the tower; _b = the 132 m north-east wing + the podium
// strip along 46th Street
const B1540 = (() => { const D = PD.nybertelsmann, pod = D.find(p => p[1] === 20)[2], i0 = pod.findIndex(q => q[0] === -7.8), i1 = pod.findIndex(q => q[0] === -0.3 && q[1] > -25);
  const podW = pod.slice(0, i0 + 1).concat(pod.slice(i1)), strip = pod.slice(i0, i1 + 1);
  return {main:[[0, 20, podW]].concat(D.filter(p => p[1] !== 20 && p[1] !== 132 && p[0] !== 168)), b:[[0, 20, strip], D.find(p => p[1] === 132)]}; })();
const G1540 = {c:'#3f6688', m:1, fh:4.1, cw:1.52, lc:'#dfeaff', lk:0.5}, M1540 = {c:'#c9d2da', m:0, lk:0.2};
// 1540 Broadway (Bertelsmann Building; Skidmore, Owings & Merrill, 1990), Broadway between 45th and 46th Streets: roof 187.8 m,
// antenna 223.4 m, top floor 171.9 m, 44 floors (enwiki infobox). Stepped blue-glass tower on Times Square (target note). Tiers from
// the OSM parts: the 20 m podium (the existing screens nytsq4 cover its Broadway face), the 132 m south wing, the 155 m shaft
// stepping to 168 / 178 / 188 m, and the 168-223 m spire frame on the west. Night: lit offices, a cool-lit spire.
LANDMARKS.nybertelsmann = {zh:'百老汇1540号', en:'1540 Broadway', cat:'new', r:50, h:223,
  lt:{m:1, c:'#dfeaff', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = B1540.main;
  curtain(B, D, {G:G1540, M:M1540, R:RF, C:M1540, SB:{c:'#9fb0c0', m:0}, sp:1.52, mw:0.12, fh:4.1, bh:0.3, ch:1.0, gh:6, LB:LOBBY});
  const G = G1540;
  // the spire: a tapering glass-and-steel frame on the 168 m wing (west), lit cool white
  const S = PD.nybertelsmann.find(p => p[0] === 168)[2], [sx, sz] = cent(S), ST = {c:'#d5dde4', m:0, lc:'#e8f2ff', lk:0.9};
  flatP(B.p(RF), S, 168); wallsP(B.p(G), S, 168, 176); flatP(B.p(RF), S, 176);
  mastP(B.p(ST), sx, sz, 176, 214, 223.4, 6.5, 1.4, 6);
  B.flush(g); return g; }};
place('nybertelsmann');
LANDMARKS.nybertelsmann_b = {zh:'百老汇1540号北翼', en:'1540 Broadway (north-east wing)', cat:'new', r:47, h:132, label:false,
  lt:{m:1, c:'#dfeaff', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB();
  curtain(B, B1540.b, {G:G1540, M:M1540, R:RF, C:M1540, SB:{c:'#9fb0c0', m:0}, sp:1.52, mw:0.12, fh:4.1, bh:0.3, ch:1.0, gh:6, LB:LOBBY});
  B.flush(g); return g; }};
SG_PLACES.push({type:'nybertelsmann_b', lat:PL.nybertelsmann[0], lon:PL.nybertelsmann[1], rot:PL.nybertelsmann[2]});

// Times Square Tower (7 Times Square; David Childs / SOM, 2004), Broadway / Seventh Avenue at 41st-42nd Streets: roof 220.7 m, top
// floor 208.8 m, 48 floors (enwiki infobox). Glass tower with a framed crown (target note). Tiers from the OSM parts: the quadrilateral
// plan split along its diagonal into a 218 m and a 201 m half, the 185 m sliver on the west, and the open crown frame (208-221 m)
// over the taller half; abstract soft-lit sign fields on the base faces toward the square (the real base carries large signs).
// Night: lit offices, the crown frame edged in light.
LANDMARKS.nytstower = {zh:'时代广场大厦', en:'Times Square Tower', cat:'new', r:41, h:221,
  lt:{m:1, c:'#e9f1ff', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nytstower.filter(p => p[0] === 0).map(p => [p[0], p[1] === 218 ? 208.8 : p[1], p[2]]);
  const G = {c:'#5e7a92', m:1, fh:4.3, cw:1.52, lc:'#e9f1ff', lk:0.5}, M = {c:'#c7cdd2', m:0, lk:0.2}, SB = {c:'#a3acb4', m:0};
  curtain(B, D, {G, M, R:RF, C:M, SB, sp:1.52, mw:0.14, fh:4.3, bh:0.32, ch:0.8, gh:7, LB:LOBBY});
  // the crown: open steel frame on the 218 m triangle (208.8 - 220.7 m): posts every ~4 m, top and mid rails, a lit top edge
  const T = PD.nytstower.find(p => p[1] === 218)[2], F = {c:'#d9dee2', m:0, lc:'#eef5ff', lk:0.9};
  for (let i = 0; i < T.length; i++){ const f = edgeF(T, i); if (f.L < 1) continue; const n = Math.max(1, Math.round(f.L/4));
    for (let k = 0; k <= n; k++){ const p = f.at(f.L*k/n, 0, -0.3); segP(B.p(F), [p[0], 208.8, p[2]], [p[0], 220.7, p[2]], 0.22, 4); }
    const a = f.at(0, 0, -0.3), b = f.at(f.L, 0, -0.3); for (const y of [214.5, 220.5]) segP(B.p(F), [a[0], y, a[2]], [b[0], y, b[2]], 0.25, 4); }
  // abstract sign fields on the base facing the square (north faces, 8-30 m): plain soft colour panels, no text
  const S0 = PD.nytstower.find(p => p[1] === 185)[2], S1 = PD.nytstower.find(p => p[1] === 201)[2]; let n = 0;
  for (const P of [S0, S1]) for (let i = 0; i < P.length; i++){ const f = edgeF(P, i); if (f.L < 8 || f.nz > -0.45) continue;
    signP(B, P, i, 1.0, f.L*0.48, 8, 30, 0.5, SGN[n++ % 6]); signP(B, P, i, f.L*0.52, f.L - 1.0, 12, 30, 0.5, SGN[n++ % 6]); }
  B.flush(g); return g; }};
place('nytstower');

// 3 Times Square (Fox & Fowle, 2001), Seventh Avenue at 42nd Street: architectural 169.2 m, roof 148.1 m, antenna 200.9 m, top floor
// 136.6 m, 30 floors (enwiki infobox). Glass tower with a rounded corner on 42nd Street / Seventh Avenue and a crown frame (target
// note). Tiers from the OSM parts (134 / 142 m shaft, the rounded 134-153 m top, the 88 / 95 / 121 m wings, the rounded 37.5 m corner
// podium) — the data tops are scaled so the roof is the verified 148.1 m; the 132-169.2 m crown frame and the 200.9 m mast. The
// corner podium carries a large curved screen in reality: an abstract soft colour band here (the existing screens nytsq1 cover the
// Seventh Avenue face). Night: lit offices, the crown frame lit.
LANDMARKS.ny3ts = {zh:'时代广场三号', en:'3 Times Square', cat:'new', r:42, h:201,
  lt:{m:1, c:'#e3eeff', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), sc = t => t <= 134 ? t : 134 + (t - 134)*(148.1 - 134)/(153 - 134);
  const D = PD.ny3ts.filter(p => p[1] !== 169.2 && p[1] !== 200.9).map(p => [p[0] > 0 ? sc(p[0]) : 0, sc(p[1]), p[2]]);
  const G = {c:'#4f6d86', m:1, fh:4.5, cw:1.52, lc:'#e3eeff', lk:0.5}, M = {c:'#c3cbd2', m:0, lk:0.2}, SB = {c:'#97a4ae', m:0};
  curtain(B, D, {G, M, R:RF, C:M, SB, sp:1.52, mw:0.13, fh:4.5, bh:0.3, ch:0.9, gh:7, LB:LOBBY});
  // curved screen band round the corner podium (37.5 m part: its outer, curved edges)
  const C = PD.ny3ts.find(p => p[1] === 37.5)[2], SC = {c:'#2a3550', m:0, glow:'#86a8ff', gk:0.6};
  for (let i = 0; i < C.length; i++){ const f = edgeF(C, i); const m = f.at(f.L/2, 0, 0); if (Math.hypot(m[0] - 12, m[2] - 22) < 9 || f.L > 9) continue;
    const a = f.at(0, 0, 0.45), b = f.at(f.L, 0, 0.45); quadP(B.p(SC), [a[0], 6, a[2]], [b[0], 6, b[2]], [b[0], 34, b[2]], [a[0], 34, a[2]]); }
  // crown frame (132 - 169.2 m): a rectangular steel frame standing on the roof, and the mast
  const F = PD.ny3ts.find(p => p[1] === 169.2)[2], [x0, x1, z0, z1] = bbox(F), FR = {c:'#d3d8dc', m:0, lc:'#eef5ff', lk:0.85};
  for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) segP(B.p(FR), [x, sc(134), z], [x, 169.2, z], 0.35, 4);
  for (const y of [152, 160.5, 169]) { segP(B.p(FR), [x0, y, z0], [x1, y, z0], 0.3, 4); segP(B.p(FR), [x0, y, z1], [x1, y, z1], 0.3, 4); segP(B.p(FR), [x0, y, z0], [x0, y, z1], 0.3, 4); segP(B.p(FR), [x1, y, z0], [x1, y, z1], 0.3, 4); }
  for (let k = 1; k < 6; k++){ const x = lerp(x0, x1, k/6); segP(B.p(FR), [x, sc(134), z0], [x, 169, z0], 0.15, 4); segP(B.p(FR), [x, sc(134), z1], [x, 169, z1], 0.15, 4); }
  const [mx, mz] = cent(PD.ny3ts.find(p => p[1] === 200.9)[2]); mastP(B.p({c:'#9aa0a6', m:0, lk:0.2}), mx, mz, sc(142.3), 185, 200.9, 2.4, 0.8, 5);
  cylP(B.p(RED), mx, mz, 0.3, 0.3, 200.9, 201.4, 6, true);
  B.flush(g); return g; }};
place('ny3ts');

// New York Marriott Marquis (John Portman, 1985), 1535 Broadway between 45th and 46th Streets: height 175.0 m, 51 floors (enwiki
// infobox). A concrete hotel tower over a theatre base (target note). Tiers from the OSM parts: the two long 160 m slabs on 45th and
// 46th Streets with the 163 / 165 m west blocks, the central block (130 m, its top section to 170 m), the round 175 m core in the
// middle, the east (Broadway) side open between bridges at 67 / 80-110 / 130-157 m, the curved 40 m podium front on Broadway (behind
// the existing screens nytsq5). Concrete colour and window pattern from photos (light precast, punched windows; not verified).
LANDMARKS.nymarquis = {zh:'纽约万豪侯爵酒店', en:'New York Marriott Marquis', cat:'new', r:72, h:175,
  lt:{m:1, c:'#ffe6c4', k:0.7, e:0.55, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nymarquis;
  const W = {c:'#cdc5b6', m:0, lk:0.12}, SP = {c:'#a69d8d', m:1, fh:3.4, cw:1.9}, GL = {c:'#3e4449', m:1, fh:3.4, cw:1.9, lc:'#ffe6c4', lk:0.45};
  tiers(B, D.filter(p => p[1] !== 175), {W, SP, GL, R:RF, C:W, SH:SHOPG, sp:1.9, ww:1.2, fh:3.4, wh:1.9, gh:6, top:1.0, minL:1.5, co:0.15, ch:0.8});
  // the round core: glazed lift shafts and the drum on top
  const C = D.find(p => p[1] === 175)[2], [cx, cz] = cent(C);
  wallsP(B.p({c:'#59636b', m:1, fh:3.4, cw:1.4, lc:'#ffe6c4', lk:0.55}), C, 120, 175); flatP(B.p(RF), C, 175); bandP(B.p(W), C, 173.8, 1.4, 0.2);
  B.flush(g); return g; }};
place('nymarquis');

// One Astor Plaza (Kahn & Jacobs, 1972), 1515 Broadway between 44th and 45th Streets: roof 227.1 m, top floor 199.6 m, 54 floors
// (enwiki infobox). White tower on Times Square with a fin-shaped crown (target note). Tiers from the OSM parts: the 205 m tower, the
// 216 m core and the 208-216 m crown band, the four 227 m fins (triangular in plan, one on each side, turning round the top like a
// pinwheel), and the 25-32 m theatre podium (its Broadway face behind the existing screens nytsq3). Facade: white vertical piers and
// dark windows (photos; not verified). Night: lit offices, the fins washed in light.
LANDMARKS.nyastorplaza = {zh:'阿斯特广场一号', en:'One Astor Plaza', cat:'new', r:60, h:227,
  lt:{m:1, c:'#fff0de', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nyastorplaza;
  const W = {c:'#e4e1da', m:0, lc:'#fff2e0', lk:0.3}, SP = {c:'#b9b5ac', m:1, fh:3.7, cw:1.5}, GL = {c:'#3b4146', m:1, fh:3.7, cw:1.5, lc:'#fff0de', lk:0.45};
  const body = D.filter(p => p[1] < 220);
  tiers(B, body.map(p => p[1] === 216 && p[0] === 208 ? [208, 216, p[2]] : p), {W, SP, GL, R:RF, C:W, SH:SHOPG, sp:1.5, ww:0.9, fh:3.7, wh:2.4, gh:6, top:1.0, minL:1.5, co:0.15, ch:0.8,
    noWin:i => body[i][0] >= 200});
  // the four fins: thin white blades on the triangular plans, from 186 m (rising behind the tower walls) to 227.1 m, sloped tops
  // each fin: a 1.2 m blade on the long side of its triangle, its top rising from 210 m at the inner end to 227.1 m at the outer end
  const [tcx, tcz] = cent(D.find(p => p[1] === 216 && p[0] === 0)[2]), FW = B.p(W);
  for (const [b0, t0, P] of D.filter(p => p[1] === 227)){
    let bi = 0, bl = 0; for (let i = 0; i < P.length; i++){ const L = edgeF(P, i).L; if (L > bl){ bl = L; bi = i; } }
    let a = P[bi], b = P[(bi + 1) % P.length]; if (Math.hypot(a[0] - tcx, a[1] - tcz) > Math.hypot(b[0] - tcx, b[1] - tcz)) [a, b] = [b, a];
    const ux = (b[0] - a[0])/bl, uz = (b[1] - a[1])/bl, nx = uz*0.6, nz = -ux*0.6, y0 = 188, ya = 210, yb = 227.1;
    const A1 = [a[0] + nx, a[1] + nz], A2 = [a[0] - nx, a[1] - nz], B1 = [b[0] + nx, b[1] + nz], B2 = [b[0] - nx, b[1] - nz];
    quadP(FW, [A1[0], y0, A1[1]], [B1[0], y0, B1[1]], [B1[0], yb, B1[1]], [A1[0], ya, A1[1]]); quadP(FW, [B2[0], y0, B2[1]], [A2[0], y0, A2[1]], [A2[0], ya, A2[1]], [B2[0], yb, B2[1]]);
    quadP(FW, [A1[0], ya, A1[1]], [B1[0], yb, B1[1]], [B2[0], yb, B2[1]], [A2[0], ya, A2[1]]);
    quadP(FW, [B1[0], y0, B1[1]], [B2[0], y0, B2[1]], [B2[0], yb, B2[1]], [B1[0], yb, B1[1]]); quadP(FW, [A2[0], y0, A2[1]], [A1[0], y0, A1[1]], [A1[0], ya, A1[1]], [A2[0], ya, A2[1]]); }
  B.flush(g); return g; }};
place('nyastorplaza');

// the hotel outline (one L-shaped record that wraps round its 57 m neighbour on 42nd Street) split in three keys so that no convex hull
// takes in that neighbour: the main block on 42nd Street / Broadway, the rear block and the narrow rear wing (both label:false)
const KNK = [[[23.4, 11.8], [23.4, -18.2], [-33.7, -19.2], [-24.3, 11.8]], rectP(8.1, 17.8, 11.8, 22.8), [[17.8, 11.8], [17.9, 41.6], [23.4, 41.8], [23.4, 11.8]]];
const KBR = {c:'#9a4a36', m:0, lc:'#ffd6b0', lk:0.3}, KLS = {c:'#d6ccb8', m:0, lc:'#ffe6c4', lk:0.35};
function knkRear(P){ return function(){ const g = new THREE.Group(), B = mkB();
  tiers(B, [[0, 47.5, P]], {W:KBR, SP:{c:'#7d3c2c', m:1, fh:3.5, cw:1.8}, GL:{c:'#3c4044', m:1, fh:3.5, cw:1.8, lc:'#ffe2b4', lk:0.45}, R:RF, C:KLS, sp:2.1, ww:1.2, fh:3.5, wh:2.0, gh:5.5, top:1.5, minL:2, co:0.3, ch:1.0});
  const [cx, cz] = cent(P); ringLoft(B.p({c:'#55796a', m:0, lc:'#d8f0e0', lk:0.3}), P, toward(P, cx, cz, 0.8), 47.5, 56); flatP(B.p({c:'#3d564b', m:0}), toward(P, cx, cz, 0.8), 56);
  B.flush(g); return g; }; }
// Knickerbocker Hotel (Marvin & Davis with Bruce Price, 1906), 6 Times Square, south-east corner of Broadway and 42nd Street: height
// 59.4 m, 15 floors (enwiki infobox). Red-brick Beaux-Arts hotel with a copper mansard roof (target note). Footprint: the app record
// w265302168 (its 67 m height replaced by the verified 59.4 m). The split between the brick walls (to ~47 m) and the mansard is an
// estimate from the 15 floors; limestone base storeys and the dormer rhythm from photos (not verified).
LANDMARKS.nyknickerbocker = {zh:'尼克博克酒店', en:'Knickerbocker Hotel', cat:'old', r:52, h:59.4,
  lt:{m:1, c:'#ffe2b4', k:0.8, e:0.55, anim:'breathe'}, build(){
  const g = new THREE.Group(), B = mkB(), P = KNK[0], YM = 47.5, H = 59.4;
  const BR = {c:'#9a4a36', m:0, lc:'#ffd6b0', lk:0.3}, LS = {c:'#d6ccb8', m:0, lc:'#ffe6c4', lk:0.35}, SP = {c:'#7d3c2c', m:1, fh:3.5, cw:1.8};
  const GL = {c:'#3c4044', m:1, fh:3.5, cw:1.8, lc:'#ffe2b4', lk:0.45}, CU = {c:'#55796a', m:0, lc:'#d8f0e0', lk:0.3}, CUD = {c:'#3d564b', m:0};
  tiers(B, [[0, YM, P]], {W:BR, SP, GL, R:RF, C:LS, SH:SHOPG, sp:2.1, ww:1.2, fh:3.5, wh:2.0, gh:5.5, top:1.5, minL:2, co:0.4, ch:1.2,
    bands:[[-5, 10.5, 0.15, LS], [10.5, 0.8, 0.35, LS], [38.5, 0.7, 0.3, LS]]});
  // copper mansard: walls lean in from 47.5 to 57.5 m, flat top to 59.4 m, dormers on every face
  const [cx, cz] = cent(P), Pt = toward(P, cx, cz, 0.86);
  ringLoft(B.p(CU), P, Pt, YM, H - 1.9); flatP(B.p(CUD), Pt, H - 1.9); wallsP(B.p(CUD), toward(P, cx, cz, 0.8), H - 1.9, H); flatP(B.p(CUD), toward(P, cx, cz, 0.8), H);
  for (let i = 0; i < P.length; i++){ const f = edgeF(P, i); if (f.L < 6) continue; const n = Math.max(1, Math.round(f.L/4.2));
    for (let k = 0; k < n; k++){ const p = f.at(f.L*(k + 0.5)/n, YM + 1.2, 0.0);
      boxP(B.p(CUD), 1.5, 3.0, 2.2, p[0] - f.nx*0.6, YM + 1.2, p[2] - f.nz*0.6, Math.atan2(-f.uz, f.ux));
      shapeP(B.p(GL), archPts(1.0, 2.2, 5), [p[0] + f.nx*0.52, YM + 1.6, p[2] + f.nz*0.52], f.ux, f.uz, 0); } }
  B.flush(g); return g; }};
place('nyknickerbocker');
[['nyknickerbocker_b', '尼克博克酒店后楼', 'Knickerbocker Hotel (rear block)', KNK[1]], ['nyknickerbocker_c', '尼克博克酒店后翼', 'Knickerbocker Hotel (rear wing)', KNK[2]]].forEach(([k, zh, en, P0]) => {
  const [cx, cz] = cent(P0), P = shiftP(P0, cx, cz), r = Math.ceil(Math.max(...P.map(q => Math.hypot(q[0], q[1])))) + 1;
  LANDMARKS[k] = {zh, en, cat:'old', r, h:56, label:false, lt:{m:1, c:'#ffe2b4', k:0.8, e:0.55, anim:'none'}, build:knkRear(P)}; subPlace(k, 'nyknickerbocker', cx, cz); });

// McGraw-Hill Building (Raymond Hood, 1931), 330 West 42nd Street between Eighth and Ninth Avenues. Blue-green terracotta Art Deco
// setbacks (target note); no height in the enwiki infobox: the OSM part tops (20 / 40 / 60 / 120 / 130 / 138 m and the 148 m crown
// slab) are used as they are (not verified). Horizontal bands of blue-green terracotta between continuous window strips (photos;
// not verified); the crown slab (once carrying the company name in large letters) is drawn plain, without letters.
LANDMARKS.nymcgrawhill = {zh:'麦格劳-希尔大厦', en:'McGraw-Hill Building', cat:'old', r:42, h:148,
  lt:{m:1, c:'#e9fff6', k:0.65, e:0.55, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nymcgrawhill.filter(p => p[1] !== 148);
  const TC = {c:'#4f8f86', m:0, lc:'#e0fff4', lk:0.25}, TCd = {c:'#3d756e', m:0}, GL = {c:'#3a4347', m:1, fh:3.75, cw:1.3, lc:'#e9fff6', lk:0.45};
  const GLD = {c:'#b39a5a', m:0, lk:0.3};
  for (let i = 0; i < D.length; i++){ const [b0, t0, P] = D[i], ed = visEdges(D, i);
    wallsP(B.p(GL), P, b0 > 0.1 ? b0 : -6, t0, ed); flatP(B.p(RF), P, t0 - 0.02);
    // the bands: terracotta spandrel band on every floor, the window strip between, piers every ~4.5 m
    for (let y = 5.5; y < t0 - 1.0; y += 3.75) bandP(B.p(TC), P, y, 1.6, 0.18, ed);
    stripsP(B.p(TCd), P, 0, t0 - 0.8, 4.6, 0.55, 0.12, ed, 3);
    bandP(B.p(TCd), P, t0 - 1.2, 1.5, 0.3, ed); }
  bandP(B.p({c:'#1d3a37', m:0}), D.find(p => p[1] === 40 && cent(p[2])[1] > 0)[2], -3, 5.5, 0.25);
  // the crown slab (138 - 148 m): a plain terracotta screen with gold-toned trim lines, no letters
  const S = PD.nymcgrawhill.find(p => p[1] === 148)[2]; wallsP(B.p(TC), S, 136, 148); flatP(B.p(TCd), S, 148);
  for (const y of [139, 147]) bandP(B.p(GLD), S, y, 0.35, 0.15);
  B.flush(g); return g; }};
place('nymcgrawhill');

// Paramount Plaza (Uris Building; Emery Roth & Sons, 1970), 1633 Broadway between 50th and 51st Streets: roof 203.9 m, top floor 192.0 m,
// 48 floors (enwiki infobox). A dark office slab with theatres in its base (target note). Footprint: the app record w137874157 (one
// outline, 202.8 m in the data; drawn to the verified 203.9 m). Dark glass between dark metal mullions, a two-storey glazed base
// (photos; not verified). Night: lit offices.
LANDMARKS.nyparamountplaza = {zh:'派拉蒙广场', en:'Paramount Plaza', cat:'new', r:50, h:204,
  lt:{m:1, c:'#ffeedd', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), P = PD.nyparamountplaza[0][2];
  const G = {c:'#2f3438', m:1, fh:3.8, cw:1.52, lc:'#ffeedd', lk:0.45}, M = {c:'#4d5358', m:0, lk:0.08}, SB = {c:'#3a3f43', m:0};
  curtain(B, [[0, 203.9, P]], {G, M, R:RF, C:M, SB, sp:1.52, mw:0.2, fh:3.8, bh:0.6, ch:1.5, gh:9, LB:LOBBY});
  B.flush(g); return g; }};
place('nyparamountplaza');

// =====================================================================================================================
// Sixth Avenue, Seventh Avenue and West 57th Street (medium detail).
// slab with continuous vertical piers (the XYZ buildings): piers of colour PC every sp on the visible edges over dark glass
function ribSlab(B, parts, S){
  for (let i = 0; i < parts.length; i++){ const [b0, t0, P] = parts[i], ed = visEdges(parts, i), y0 = b0 > 0.1 ? b0 : -6;
    wallsP(B.p(S.G), P, y0, t0, ed); flatP(B.p(RF), P, t0 - 0.02);
    if (t0 > 100){ for (let k = 0; k < P.length; k++){ if (!ed(k)) continue; const f = edgeF(P, k); if (f.L < 3) continue;
        const n = Math.max(1, Math.round(f.L/S.sp));
        for (let j = 0; j <= n; j++){ const p = f.at(f.L*j/n, 0, S.d/2); boxP(B.p(S.PC), Math.abs(f.ux) > Math.abs(f.uz) ? S.w : S.d, t0 - Math.max(y0, b0) - 0.3, Math.abs(f.ux) > Math.abs(f.uz) ? S.d : S.w, p[0], Math.max(y0, b0), p[2], 0); } }
      if (S.SB) for (let y = Math.max(b0, S.gh || 0) + S.fh; y < t0 - 2; y += S.fh) bandP(B.p(S.SB), P, y - 0.9, 0.9, 0.04, ed); }
    bandP(B.p(S.PC), P, t0 - 1.6, 1.8, S.d, ed);
    if (b0 <= 0.1 && S.gh) bandP(B.p(LOBBY), P, 0, S.gh, 0.02, ed);
  }
}

// AXA Equitable Center (787 Seventh Avenue; Edward Larrabee Barnes, 1985), Seventh Avenue between 51st and 52nd Streets: roof 229.2 m,
// 54 floors (enwiki infobox). Granite tower with an arched crown (target note). Tiers from the OSM parts: 55 / 160 / 215 m setbacks on
// the north and south and the 215-229 m crown block (54 x 18 m), drawn as a barrel vault whose arched ends face east and west; the
// 25-38 m low wings east and west of the tower. Granite colour and window grid from photos (warm grey; not verified).
LANDMARKS.nyaxa = {zh:'AXA公平中心', en:'AXA Equitable Center', cat:'new', r:69, h:229,
  lt:{m:1, c:'#fff0dc', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nyaxa.filter(p => p[1] !== 229);
  const W = {c:'#b9aa9a', m:0, lk:0.12}, SP = {c:'#8a7d70', m:1, fh:3.9, cw:1.6}, GL = {c:'#3b4247', m:1, fh:3.9, cw:1.6, lc:'#fff0dc', lk:0.45};
  tiers(B, D, {W, SP, GL, R:RF, C:W, SH:SHOPG, sp:1.6, ww:1.05, fh:3.9, wh:2.4, gh:7, top:1.5, minL:1.5, co:0.15, ch:1.0});
  // the barrel-vaulted crown: x along the long side, semicircular section in z from 220 m to 229.2 m
  const [x0, x1, z0, z1] = bbox(PD.nyaxa.find(p => p[1] === 229)[2]), zc = (z0 + z1)/2, r = (z1 - z0)/2, yb = 229.2 - r, n = 12;
  abox(B.p(W), x0, x1, 215, yb, z0, z1);
  const V = B.p({c:'#a8998a', m:0, lc:'#fff0dc', lk:0.45});
  for (let k = 0; k < n; k++){ const a0 = PI*k/n, a1 = PI*(k + 1)/n, za = zc - Math.cos(a0)*r, zb = zc - Math.cos(a1)*r, ya = yb + Math.sin(a0)*r, yb2 = yb + Math.sin(a1)*r;
    quadP(V, [x0, ya, za], [x0, yb2, zb], [x1, yb2, zb], [x1, ya, za]);
    for (const [x, s] of [[x0, -1], [x1, 1]]) triP(B.p(W), [x, yb, zc], s < 0 ? [x, ya, za] : [x, yb2, zb], s < 0 ? [x, yb2, zb] : [x, ya, za]); }
  // the arched end windows (lunettes) east and west
  for (const [x, s] of [[x0 - 0.12, -1], [x1 + 0.12, 1]]) shapeP(B.p(GL), archPts(r*1.1, r*1.4, 8), [x, yb - 4, zc], 0, -s, 0);
  B.flush(g); return g; }};
place('nyaxa');

// 1251 Avenue of the Americas (Exxon Building; Harrison, Abramovitz & Harris, 1972), Sixth Avenue between 49th and 50th Streets: roof
// 228.6 m, top floor 217.9 m, 54 floors (enwiki infobox). A slab with white vertical ribs (target note: one of the XYZ group) over a
// plaza with a pool. Tiers from the OSM parts (the 229 m slab, the 40 m west wing). Rib colour and spacing from photos (light
// limestone-coloured piers, dark glass; not verified).
LANDMARKS.ny1251 = {zh:'美洲大道1251号', en:'1251 Avenue of the Americas', cat:'new', r:79, h:229,
  lt:{m:1, c:'#fff2de', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.ny1251.map(p => [p[0], p[1] === 229 ? 228.6 : p[1], p[2]]);
  ribSlab(B, D, {G:{c:'#2e3438', m:1, fh:3.96, cw:1.5, lc:'#fff2de', lk:0.45}, PC:{c:'#ddd8cc', m:0, lk:0.15}, sp:1.55, w:0.5, d:0.9, fh:3.96, gh:7});
  // the plaza pool on Sixth Avenue (east of the slab), a low granite rim
  const [x0, x1, z0, z1] = bbox(D[0][2]); abox(B.p({c:'#a49e94', m:0}), x1 + 2, x1 + 14, -0.6, 0.45, z0 + 4, z1 - 4); abox(B.p({c:'#3c5868', m:0, lk:0.3}), x1 + 2.6, x1 + 13.4, 0.2, 0.5, z0 + 4.6, z1 - 4.6);
  B.flush(g); return g; }};
place('ny1251');

// 1221 Avenue of the Americas (McGraw-Hill Building; Harrison, Abramovitz & Harris, 1972), Sixth Avenue between 48th and 49th Streets:
// roof 205.4 m, top floor 195.1 m, 51 floors (enwiki infobox). The XYZ tower with red-granite ribs (target note). Tiers from the OSM
// parts (the 205 m slab and the 40 m wing round it).
LANDMARKS.ny1221 = {zh:'美洲大道1221号', en:'1221 Avenue of the Americas', cat:'new', r:72, h:205,
  lt:{m:1, c:'#fff2de', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.ny1221.map(p => [p[0], p[1] === 205 ? 205.4 : p[1], p[2]]);
  ribSlab(B, D, {G:{c:'#2c3135', m:1, fh:3.96, cw:1.5, lc:'#fff2de', lk:0.45}, PC:{c:'#8a4c42', m:0, lk:0.12}, sp:1.55, w:0.5, d:0.9, fh:3.96, gh:7});
  B.flush(g); return g; }};
place('ny1221');

// 1211 Avenue of the Americas (Celanese Building; Harrison, Abramovitz & Harris, 1973), Sixth Avenue between 47th and 48th Streets:
// roof 180.4 m, top floor 170.1 m, 45 floors (enwiki infobox). The third XYZ tower (target note). Tiers from the OSM parts (181.8 m slab
// drawn to the verified 180.4 m, the 60 / 40 / 25 m wings). Rib colour from photos (light grey limestone; not verified).
LANDMARKS.ny1211 = {zh:'美洲大道1211号', en:'1211 Avenue of the Americas', cat:'new', r:82, h:180.4,
  lt:{m:1, c:'#fff2de', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.ny1211.map(p => [p[0], p[1] === 181.8 ? 180.4 : p[1], p[2]]);
  ribSlab(B, D, {G:{c:'#2e3337', m:1, fh:3.96, cw:1.5, lc:'#fff2de', lk:0.45}, PC:{c:'#c9c6bd', m:0, lk:0.15}, sp:1.55, w:0.5, d:0.9, fh:3.96, gh:7});
  B.flush(g); return g; }};
place('ny1211');

// 1290 Avenue of the Americas (Emery Roth & Sons with Harrison & Abramovitz, 1963), Sixth Avenue between 51st and 52nd Streets: 174 m,
// 43 floors (CTBUH Skyscraper Center). Dark glass slab north of Radio City (target note). Tiers from the OSM parts: the 174 m slab on
// the west half of the lot over the stepped full-block base (40 / 60 / 64 / 70 m). Dark glass and dark mullions (photos; not
// verified).
LANDMARKS.ny1290 = {zh:'美洲大道1290号', en:'1290 Avenue of the Americas', cat:'new', r:78, h:174,
  lt:{m:1, c:'#ffeedd', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.ny1290;
  const G = {c:'#2d3337', m:1, fh:3.9, cw:1.5, lc:'#ffeedd', lk:0.45}, M = {c:'#454c51', m:0}, SB = {c:'#383e43', m:0};
  curtain(B, D, {G, M, R:RF, C:M, SB, sp:1.5, mw:0.18, fh:3.9, bh:0.9, ch:1.2, gh:7, LB:LOBBY});
  B.flush(g); return g; }};
place('ny1290');

// 1166 Avenue of the Americas (Skidmore, Owings & Merrill, 1974), Sixth Avenue at 45th-46th Streets: roof 182.9 m, top floor 170.1 m,
// 44 floors (enwiki infobox). Dark glass tower (target note). Tiers from the OSM parts (the 175 m square tower drawn to the verified
// 182.9 m roof, the 175-180 m penthouse scaled with it). Dark glass in a dark grid (photos; not verified).
LANDMARKS.ny1166 = {zh:'美洲大道1166号', en:'1166 Avenue of the Americas', cat:'new', r:42, h:183,
  lt:{m:1, c:'#ffeedd', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.ny1166.map(p => p[1] === 175 ? [0, 176.5, p[2]] : [176.5, 182.9, p[2]]);
  const G = {c:'#2a2f33', m:1, fh:3.9, cw:1.5, lc:'#ffeedd', lk:0.45}, M = {c:'#1a1d20', m:0}, SB = {c:'#22262a', m:0};
  curtain(B, D, {G, M, R:RF, C:M, SB, sp:1.5, mw:0.22, fh:3.9, bh:0.8, ch:1.2, gh:8, LB:LOBBY});
  B.flush(g); return g; }};
place('ny1166');

// Salesforce Tower (1095 Avenue of the Americas; Kahn & Jacobs 1974, reclad 2008), Sixth Avenue between 41st and 42nd Streets on
// Bryant Park: roof 192.0 m, 41 floors (enwiki infobox). Reclad glass tower (target note). Tiers from the OSM parts (the 181 m block, the
// 192 m west section, the 12 m corner wings). Clear blue-grey glass (photos; not verified). Night: lit offices.
LANDMARKS.nysalesforce = {zh:'纽约Salesforce大厦', en:'Salesforce Tower (New York)', cat:'new', r:42, h:192,
  lt:{m:1, c:'#e6f0ff', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nysalesforce;
  const G = {c:'#6a8296', m:1, fh:4.2, cw:1.52, lc:'#e6f0ff', lk:0.5}, M = {c:'#c7ced4', m:0, lk:0.2}, SB = {c:'#a2adb6', m:0};
  curtain(B, D, {G, M, R:RF, C:M, SB, sp:1.52, mw:0.1, fh:4.2, bh:0.25, ch:0.9, gh:7, LB:LOBBY});
  B.flush(g); return g; }};
place('nysalesforce');

// Random House Tower (1745 Broadway; David Childs / SOM, 2003), Broadway between 55th and 56th Streets: roof 208.5 m, top floor 192.6 m
// (enwiki infobox). Glass tower with stepped vertical fins (target note). Tiers from the OSM parts: the 200 / 204 / 208 m stepped
// slabs, the 102-118 m west and end blocks, the thin 115 / 193 m fins at the steps, the 20-25 m base. Night: lit offices.
LANDMARKS.nyrandomhouse = {zh:'兰登书屋大厦', en:'Random House Tower', cat:'new', r:45, h:208.5,
  lt:{m:1, c:'#e8f0ff', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nyrandomhouse.map(p => [p[0], p[1] === 208 ? 208.5 : p[1], p[2]]);
  const G = {c:'#5d7487', m:1, fh:4.0, cw:1.52, lc:'#e8f0ff', lk:0.5}, M = {c:'#c3c9ce', m:0, lk:0.2}, SB = {c:'#9aa5ae', m:0};
  const fin = p => (bbox(p[2])[1] - bbox(p[2])[0]) < 3;
  curtain(B, D.filter(p => !fin(p)), {G, M, R:RF, C:M, SB, sp:1.52, mw:0.12, fh:4.0, bh:0.3, ch:0.9, gh:7, LB:LOBBY});
  for (const [b0, t0, P] of D.filter(fin)){ wallsP(B.p(M), P, -2, t0); flatP(B.p(M), P, t0); }
  B.flush(g); return g; }};
place('nyrandomhouse');

// CitySpire (150 West 56th Street; Helmut Jahn, 1987): antenna 248.1 m, 73 floors (enwiki infobox). Slim stepped tower with an
// octagonal copper dome (target note). Tiers from the OSM parts: the 226 m octagonal shaft with its chamfered corner notches (90 / 150 /
// 200 m pieces), the long east-west wings stepping 90 / 150 / 200 m, the 15-22 m base; the dome on the 226-245 m octagon rings with the
// eight ribs (238-246 m) and the spire to 248.1 m. Cladding colour from photos (light stone-coloured; not verified).
LANDMARKS.nycityspire = {zh:'城市尖顶大厦', en:'CitySpire', cat:'new', r:49, h:248,
  lt:{m:1, c:'#fff0dc', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nycityspire.filter(p => (p[0] === 0 || p[0] === 22 || p[0] === 150) && bbox(p[2])[3] < 30);
  const W = {c:'#cfc7b8', m:0, lc:'#fff0dc', lk:0.25}, SP = {c:'#a49b8b', m:1, fh:3.3, cw:1.5}, GL = {c:'#3e4549', m:1, fh:3.3, cw:1.5, lc:'#fff0dc', lk:0.45};
  const CU = {c:'#6c8a78', m:0, lc:'#d8f0e2', lk:0.45}, CUD = {c:'#4c6457', m:0};
  tiers(B, D, {W, SP, GL, R:RF, C:W, SH:SHOPG, sp:1.5, ww:0.95, fh:3.3, wh:2.0, gh:6, top:1.0, minL:1.2, co:0.12, ch:0.6});
  // dome: smooth loft through the octagon rings 226 / 230 / 234 / 238 / 245 m, ribs and the spire
  const R = [226, 230, 234, 238].map(t => PD.nycityspire.find(p => p[0] === t)[2]);
  const top = PD.nycityspire.find(p => p[0] === 238 && p[1] === 245)[2], [cx, cz] = cent(top);
  const rings = [...R, top].map(P => P.length === 8 ? P : P.slice(0, 8));
  const ys = [226, 230, 234, 238, 243];
  for (let k = 0; k < rings.length - 1; k++) ringLoft(B.p(CU), rings[k], rings[k + 1], ys[k], ys[k + 1]);
  ringLoft(B.p(CU), rings[4], toward(rings[4], cx, cz, 0.35), 243, 246.2); flatP(B.p(CUD), toward(rings[4], cx, cz, 0.35), 246.2);
  for (const p of rings[0]) segP(B.p(CUD), [p[0], 226, p[1]], [cx + (p[0] - cx)*0.35, 246.2, cz + (p[1] - cz)*0.35], 0.25, 4);
  cylP(B.p(CUD), cx, cz, 0.35, 0.05, 246.2, 248.1, 6, true);
  B.flush(g); return g; }};
place('nycityspire');
// the through-block arcade wing of CitySpire to 55th Street (OSM part w266804737, 22 m), its own key so that the tower's hull keeps
// clear of the 55 m neighbour beside it
const CSB = PD.nycityspire.filter(p => p[1] === 22 && bbox(p[2])[3] > 30), CSC = cent(CSB[0][2]);
LANDMARKS.nycityspire_b = {zh:'城市尖顶大厦南翼', en:'CitySpire (south wing)', cat:'new', r:17, h:22, label:false,
  lt:{m:1, c:'#fff0dc', k:0.65, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = CSB.map(p => [p[0], p[1], shiftP(p[2], CSC[0], CSC[1])]);
  tiers(B, D, {W:{c:'#cfc7b8', m:0, lk:0.12}, SP:{c:'#a49b8b', m:1, fh:3.3, cw:1.5}, GL:{c:'#3e4549', m:1, fh:3.3, cw:1.5, lc:'#fff0dc', lk:0.45}, R:RF, sp:1.5, ww:0.95, fh:3.3, wh:2.0, gh:6, top:1.0, minL:1.2, co:0.12, ch:0.6});
  B.flush(g); return g; }};
subPlace('nycityspire_b', 'nycityspire', CSC[0], CSC[1]);

// Metropolitan Tower (146 West 57th Street; Schuman, Lichtenstein, Claman & Efron, 1985): roof 218.2 m, 68 floors (enwiki infobox).
// Black-glass tower on 57th Street, a triangle above a rectangular base (target note). Tiers from the OSM parts: the 218 m triangular
// tower (west and south faces square to the grid, the long face on the north-east diagonal), the 60 / 65 m base filling the rest of
// the rectangle and the 40 m strip on 57th Street. Night: lit apartments.
LANDMARKS.nymettower = {zh:'大都会大厦', en:'Metropolitan Tower', cat:'new', r:31, h:218,
  lt:{m:1, c:'#ffe8cc', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nymettower.map(p => [p[0], p[1] === 218 ? 218.2 : p[1], p[2]]);
  const G = {c:'#1f2326', m:1, fh:3.2, cw:1.5, lc:'#ffe8cc', lk:0.45}, M = {c:'#111315', m:0}, SB = {c:'#181b1d', m:0};
  curtain(B, D, {G, M, R:RF, C:M, SB, sp:1.5, mw:0.08, fh:3.2, bh:0.25, ch:1.2, gh:7, LB:LOBBY});
  B.flush(g); return g; }};
place('nymettower');

// Museum of Arts and Design (2 Columbus Circle; Edward Durell Stone 1964, reclad by Allied Works 2008). No height in the enwiki infobox:
// the OSM part tops (45 m, 49 m penthouse) are used (not verified). Reclad slab of white tile and glass on Columbus Circle (target
// note): pale glazed terracotta walls cut by thin glass slots running across the faces and turning the corners (photos; not
// verified), a glazed ground floor. Footprint: the two OSM parts w259889020 (the curved Columbus Circle face as polygon edges).
LANDMARKS.nymad = {zh:'艺术与设计博物馆', en:'Museum of Arts and Design', cat:'new', r:22, h:49,
  lt:{m:0, c:'#fff2de', k:0.6, e:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), P = PD.nymad.find(p => p[1] === 45)[2], T = PD.nymad.find(p => p[1] === 49)[2];
  const TI = {c:'#e8e4da', m:0, lc:'#fff4e2', lk:0.4}, SL = {c:'#33393e', m:0, glow:'#ffe6c0', gk:0.45}, GLB = {c:'#3a4248', m:0, glow:'#ffe6c0', gk:0.5};
  wallsP(B.p(TI), P, 4.5, 45); flatP(B.p(RF), P, 45); wallsP(B.p(GLB), P, -3, 4.5); bandP(B.p(TI), P, 44.2, 0.8, 0.15);
  wallsP(B.p(TI), toward(T, ...cent(T), 0.82), 45, 49); flatP(B.p(RF), toward(T, ...cent(T), 0.82), 49);
  // the glass slots: thin horizontal bands at a few levels and short vertical slots linking them, on every face
  for (let i = 0; i < P.length; i++){ const f = edgeF(P, i); if (f.L < 2) continue;
    for (const [y, h, s0, s1] of [[12, 0.6, 0.0, 0.65], [21.5, 0.6, 0.3, 1.0], [30, 0.6, 0.0, 0.55], [38.5, 0.6, 0.4, 1.0]]){
      const a = f.at(f.L*s0, 0, 0.06), b = f.at(f.L*s1, 0, 0.06); quadP(B.p(SL), [a[0], y, a[2]], [b[0], y, b[2]], [b[0], y + h, b[2]], [a[0], y + h, a[2]]); }
    for (const [s, y0, y1] of [[0.6, 12, 22.1], [0.35, 21.5, 30.6], [0.5, 30, 39.1]]){ const a = f.at(f.L*s - 0.3, 0, 0.06), b = f.at(f.L*s + 0.3, 0, 0.06);
      quadP(B.p(SL), [a[0], y0, a[2]], [b[0], y0, b[2]], [b[0], y1, b[2]], [a[0], y1, a[2]]); } }
  B.flush(g); return g; }};
place('nymad');

// =====================================================================================================================
// Hell's Kitchen and the Hudson side (medium detail): residential towers.
// Sky (605 West 42nd Street; Goldstein, Hill & West, 2015), 42nd Street at Eleventh Avenue: roof 206.0 m, 70 floors (enwiki infobox).
// Tall glass residential tower (target note). Tiers from the OSM parts: the 206 m tower (two offset slabs joined in an S / Z plan) on the
// 12 / 15 m podium. Glass colours from photos (dark blue-grey with lighter grey bands; not verified). Night: lit apartments.
LANDMARKS.nysky = {zh:'天空大厦', en:'Sky', cat:'new', r:89, h:206,
  lt:{m:1, c:'#ffe6c8', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nysky;
  const G = {c:'#3f5363', m:1, fh:3.0, cw:1.5, lc:'#ffe6c8', lk:0.45}, M = {c:'#9ea8b0', m:0, lk:0.15}, SB = {c:'#7f8b95', m:0};
  curtain(B, D, {G, M, R:RF, C:M, SB, sp:1.5, mw:0.1, fh:3.0, bh:0.35, ch:1.0, gh:6, LB:LOBBY});
  // a lighter vertical band at the junction of the two slabs (the re-entrant corners), full height
  const T = D.find(p => p[1] === 206)[2];
  for (let i = 0; i < T.length; i++){ const f = edgeF(T, i); if (f.L > 18 || f.L < 8) continue; const a = f.at(0.5, 0, 0.1), b = f.at(f.L - 0.5, 0, 0.1);
    quadP(B.p({c:'#b9c2c8', m:0, lk:0.2}), [a[0], 16, a[2]], [b[0], 16, b[2]], [b[0], 204, b[2]], [a[0], 204, a[2]]); }
  B.flush(g); return g; }};
place('nysky');

// Silver Towers (600 West 42nd Street; Costas Kondylis, 2009), 42nd Street between Eleventh and Twelfth Avenues: roof 199.0 m, 57 floors
// (enwiki infobox; city list "Silver Towers I and II", 199 m). Twin silver-glass residential towers (target note). Tiers from the OSM
// parts of the relation r2438875: each tower a stepped cluster (140 / 150 / 170 / 186 / 189 m wings round the 199 m core; the east
// core's 205 m data top is drawn at the verified 199 m), on the 25 m podium with the 43.6 m block. Night: lit apartments.
LANDMARKS.nysilvertowers = {zh:'银塔', en:'Silver Towers', cat:'new', r:54, h:199,
  lt:{m:1, c:'#ffe8cc', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = PD.nysilvertowers.map(p => [p[0], p[1] === 205 ? 199 : p[1], p[2]]);
  const G = {c:'#8e9aa3', m:1, fh:3.3, cw:1.5, lc:'#ffe8cc', lk:0.45}, M = {c:'#c9d0d5', m:0, lk:0.2}, SB = {c:'#aab3ba', m:0};
  curtain(B, D, {G, M, R:RF, C:M, SB, sp:1.5, mw:0.1, fh:3.3, bh:0.3, ch:0.9, gh:6, LB:LOBBY});
  B.flush(g); return g; }};
place('nysilvertowers');

// Via 57 West (625 West 57th Street; BIG, 2016), between 57th and 58th Streets by the West Side Highway: architectural / tip 142.3 m,
// top floor 108.2 m, 34 floors (enwiki infobox). Architectural Record: a rectangular base whose walls rise to an apex of 467 ft at the
// north-east corner; three walls instead of a pyramid's four; the largest wall faces south-west as a hyperbolic paraboloid; a
// landscaped courtyard scooped out of the middle, the apartments over it with terraces or balconies; 1,200 curved, abrasive-blasted
// stainless-steel cladding panels. Drawn as a bilinear (hyperbolic-paraboloid) roof over the lot rectangle (OSM r4463147 outline:
// x -75..76 along the streets, z -30..30): corners NE 142.3 m, SE 55 m, NW / SW 13 m — the SE and the low west corners are the
// OSM part tops (55 / 13-15 m); the surface steps down in storey-high terraces (glass risers, pale terraces) toward the south-west,
// the north and east walls vertical in steel. A simplification: the courtyard is not carved out (its shape is not in the data).
LANDMARKS.nyvia57 = {zh:'西57街VIA', en:'Via 57 West', cat:'new', r:86, h:142,
  lt:{m:1, c:'#ffe8cc', k:0.6, e:0.5, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB();
  const XW = -75.2, XE = 76.0, ZN = -30.2, ZS = 29.6, hNW = 13, hNE = 142.3, hSW = 13, hSE = 55, FH = 3.2, NZ = 24;
  const H = (x, z) => { const u = (x - XW)/(XE - XW), v = (z - ZN)/(ZS - ZN); return lerp(lerp(hNW, hNE, u), lerp(hSW, hSE, u), v); };
  const RG = {c:'#5d6b75', m:1, fh:3.2, cw:1.5, lc:'#ffe8cc', lk:0.45}, TER = {c:'#c4c0b6', m:0, lk:0.1};
  const ST = {c:'#a7aeb2', m:1, fh:3.2, cw:2.2, lc:'#ffe8cc', lk:0.35}, STB = {c:'#c3c8cb', m:0, lk:0.15}, BASE = {c:'#7c858b', m:0, lk:0.1};
  const dz = (ZS - ZN)/NZ, xs = [];   // xs[j][k] = west end of floor k in strip j (XE + 1 when the strip has no such floor)
  const nF = Math.ceil(hNE/FH);
  for (let j = 0; j < NZ; j++){ const zm = ZN + dz*(j + 0.5), a = H(XW, zm), b = H(XE, zm), row = [];
    for (let k = 0; k < nF; k++){ const yt = Math.min((k + 1)*FH, Math.max(a, b)); const need = (k + 1)*FH;
      let x0 = need <= a ? XW : need <= b ? XW + (need - a)/(b - a)*(XE - XW) : XE + 1;
      if (k === 0) x0 = XW; row.push(x0); void yt; }
    xs.push(row); }
  for (let j = 0; j < NZ; j++){ const z0 = ZN + dz*j, z1 = z0 + dz;
    for (let k = 0; k < nF; k++){ const x0 = xs[j][k]; if (x0 >= XE) break; const y0 = k*FH, y1 = (k + 1)*FH;
      const xn = k + 1 < nF ? Math.min(XE, xs[j][k + 1]) : XE;
      // riser (west face of this floor), glass; tread (top) from x0 to the next floor's start
      quadP(B.p(k === 0 ? BASE : RG), [x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1]);
      if (xn > x0 + 0.05) { quadP(B.p(TER), [x0, y1, z0], [xn, y1, z0], [xn, y1, z1], [x0, y1, z1]); abox(B.p(STB), x0, x0 + 0.25, y1, y1 + 1.0, z0, z1); }
      // east wall (boundary)
      quadP(B.p(ST), [XE, y0, z0], [XE, y0, z1], [XE, y1, z1], [XE, y1, z0]);
      // north / south faces where the neighbouring strip is lower (or the lot edge)
      const xN = j === 0 ? XE : Math.min(XE, xs[j - 1][k]), xS = j === NZ - 1 ? XE : Math.min(XE, xs[j + 1][k]);
      if (xN > x0) quadP(B.p(j === 0 ? ST : RG), [xN, y0, z0], [x0, y0, z0], [x0, y1, z0], [xN, y1, z0]);
      if (xS > x0) quadP(B.p(j === NZ - 1 ? ST : RG), [x0, y0, z1], [xS, y0, z1], [xS, y1, z1], [x0, y1, z1]);
    }
  }
  // foundations, the steel coping along the north and east edges of the sloping roof line
  abox(B.p(BASE), XW, XE, -5, 0, ZN, ZS);
  for (let j = 0; j < NZ; j++){ const z0 = ZN + dz*j, z1 = z0 + dz; abox(B.p(STB), XE - 0.6, XE + 0.2, H(XE, (z0 + z1)/2) - 0.4, H(XE, (z0 + z1)/2) + 0.6, z0, z1); }
  // trees on the low south-west terraces (the courtyard side)
  const rng = LMCTX.rng;
  for (let i = 0; i < 14; i++){ const x = lerp(XW + 6, XW + 60, rng()), z = lerp(5, ZS - 4, rng()); const k = Math.floor(H(x, z)/FH); const y = Math.max(FH, k*FH);
    if (xs[Math.min(NZ - 1, Math.floor((z - ZN)/dz))][k] <= x) treeP(B, x, y, z, 0.8, TLEAF, TTRUNK); }
  B.flush(g); return g; }};
place('nyvia57');

// Manhattan Plaza (David Todd & Associates, 1977), the block of 42nd / 43rd Streets and Ninth / Tenth Avenues: height 130.5 m, 46 floors
// (enwiki infobox). Twin brick residential towers at the two ends of the block (target note). The app draws only their 130.5 / 133.7 m
// core parts; the towers are drawn on their OSM outlines (w159912554 "Manhattan Plaza Apartments I" at Ninth Avenue, w159912559
// "Apartments II" at Tenth Avenue; pinwheel plans with stepped wings), the slabs to the OSM height 121 m (not verified) with the cores to
// 130.5 / 133.7 m; the 3.5 m low structure in the re-entrant corner of the east tower (app record w458692427, under its hull) is
// re-drawn as a plain block. Tan brick (OSM building:colour #B5A17C, not verified). Two keys, one hull each: the recreation deck between them stays.
function mpTower(D, low){ return function(){
  const g = new THREE.Group(), B = mkB();
  const W = {c:'#b5a17c', m:0, lk:0.12}, SP = {c:'#8f7d5f', m:1, fh:2.75, cw:1.6}, GL = {c:'#3e4246', m:1, fh:2.75, cw:1.6, lc:'#ffe4c0', lk:0.45};
  tiers(B, D, {W, SP, GL, R:RF, C:W, SH:SHOPG, sp:2.4, ww:1.3, fh:2.75, wh:1.6, gh:5, top:1.0, minL:1.8, co:0.15, ch:0.7});
  if (low) fillB(B, [[0, 3.5, low]], {W:{c:'#8f8a80', m:0, lk:0.1}});
  B.flush(g); return g; }; }
LANDMARKS.nymanhattanplaza = {zh:'曼哈顿广场', en:'Manhattan Plaza', cat:'new', r:44, h:130.5,
  lt:{m:1, c:'#ffe4c0', k:0.6, e:0.55, anim:'none'}, build:mpTower(PD.nymanhattanplaza, [[30.4,30.8],[34.2,25.3],[33.7,3.0],[17.8,4.1],[17.6,5.9],[12.7,6.0],[12.7,1.8],[-1.3,1.7],[-3.1,3.7],[-3.1,9.4],[-1.0,9.4],[-1.1,17.6],[0.9,17.7],[1.0,23.1],[-0.9,23.0],[-0.9,31.0]])};
place('nymanhattanplaza');
LANDMARKS.nymanhattanplaza_b = {zh:'曼哈顿广场二号楼', en:'Manhattan Plaza (west tower)', cat:'new', r:42, h:133.7, label:false,
  lt:{m:1, c:'#ffe4c0', k:0.6, e:0.55, anim:'none'}, build:mpTower(PD.nymanhattanplaza_b)};
place('nymanhattanplaza_b');
}
