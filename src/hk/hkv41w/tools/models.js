// ---- hkv41w models. Data: FD[key] = {lat, lon, r, base, G (ground minus base, local grid), parts:[[base_m, height_m, ring, wall]]}
// heights and footprints are the map's OSM-derived building data; massing / colour / facade details are approximations from
// general knowledge of each building (style only, no measured facts).
const PL = {}; for (const k in FD) PL['hk41w_' + k] = {lat:FD[k].lat, lon:FD[k].lon, rot:0};
const gK = k => gL(k);
const partsOf = k => FD[k].parts.map(p => ({b:p[0], h:p[1], P:clean(p[2]), wall:p[3]}));
const gAt = (gf, P) => { const c = cenP(P); return gf(c[0], c[1]); };
const hexOf = w => '#' + w.map(v => Math.max(0, Math.min(255, v | 0)).toString(16).padStart(2, '0')).join('');
const WIN = {c:'#33404a', glow:'#ffdcae', gk:0.55};
const avl = (g, P, y) => { const c = cenP(P); avLights(g, [[c[0], y + 0.6, c[1]]], 0.45); };
// a generic stepped / plain shaft: body prism from y0 to y1, spandrel bands every fh, optional vertical piers, a parapet
function shaft(B, P, y0, y1, o){
  prismP(B.p(o.body), P, y0, y1, false, true);
  if (o.band) bandsP(B.p(o.band), P, y0 + (o.fh || 3.6), y1 - 1.5, o.fh || 3.6, o.bh || 0.7, 0.1);
  if (o.pier) mullP(B.p(o.pier), P, y0, y1 - 0.5, o.psp || 3, o.pw || 0.5, 0.06, o.pd || 0.3);
  if (o.par) edgeP(B.p(o.par), P, y1, 0.5, o.parh || 1.2, 0);
}

// ===== Standard Chartered Bank Building (Des Voeux Road Central, west of the HSBC Main Building). The OSM building parts give a
// tower stepping back in tiers (75, 97, 119, 141, 163 m) with a small top part to 185 m. Polished grey-pink granite with vertical
// strip windows of dark glass; each setback finished by a lit parapet (approximate styling).
LANDMARKS.hk41w_stanchart = {zh:'渣打银行大厦', en:'Standard Chartered Bank Building', cat:'new', r:40, h:185,
  lt:{m:1, c:'#ffe6c2', k:0.5, fh:3.8, cw:1.5}, build(){
  const g = new THREE.Group(), B = mkB(), gf = gK('stanchart'), Ps = partsOf('stanchart');
  const out = Ps.find(p => p.h < 20), g0 = gAt(gf, out.P);
  const GR = {c:'#a99a92', m:1, fh:3.8, cw:2.2}, GRL = {c:'#c9bdb4', m:0, lk:0.3}, PAR = {c:'#ddd3c9', glow:'#fff1d8', gk:0.7};
  // podium: the whole plot, stone with a glazed ground floor
  prismP(B.p({c:'#9c8f87', m:0, lk:0.3}), out.P, (x, z) => gf(x, z) - 2, g0 + out.h, false, true);
  winsP(B.p(WIN), out.P, g0 + 0.8, g0 + 5.8, 6, 3.2, 2.6, 4.6, 0.08);
  const tiers = Ps.filter(p => p.h >= 20).sort((a, b) => a.h - b.h);
  let prev = g0 + out.h;
  for (const t of tiers){
    const P = t.P, top = g0 + t.h, lo = prev; prev = top;
    if (t.h >= 180){ // the top part: a slim lantern and mast
      prismP(B.p(GRL), P, lo - 1, top - 3, false, true); prismP(B.p({c:'#e8e0d6', glow:'#fff4dc', gk:0.9}), clean(offP(P, -0.4)), top - 3, top);
      const c = cenP(P); LCylD(g, 0.25, 0.4, 8, c[0], top, c[1], '#bfc4c8', 6); avl(g, P, top + 8); continue; }
    shaft(B, P, g0 + out.h - 0.5, top, {body:GR, pier:GRL, psp:2.6, pw:0.55, pd:0.35, par:PAR, parh:1.4});
  }
  B.flush(g); return g; }};

// ===== The Landmark: Gloucester Tower (Des Voeux Road / Pedder Street corner) and Edinburgh Tower (Queen's Road Central, with
// the hotel) on the stone podium of the Landmark mall. Both towers 159 m in the map data, standing on a 12.4 m podium. Gloucester
// Tower in pale blue-grey glass with a fine grid, Edinburgh Tower in darker bronze glass with light horizontal spandrels
// (approximate styling).
LANDMARKS.hk41w_landmark = {zh:'置地广场（告罗士打大厦、公爵大厦）', en:'The Landmark (Gloucester Tower, Edinburgh Tower)', cat:'new', r:60, h:159,
  lt:{m:1, c:'#fff0d8', k:0.55, fh:3.8, cw:1.6}, build(){
  const g = new THREE.Group(), B = mkB(), gf = gK('landmark'), Ps = partsOf('landmark');
  const pod = Ps.find(p => p.h < 20), towers = Ps.filter(p => p.h > 100);
  const POD = {c:'#c8c0b4', m:0, lk:0.35}, PODR = {c:'#b1aa9f', m:0, lk:0.2};
  for (const t of towers){
    const P = t.P, g0 = gAt(gf, P), yP = g0 + t.b, top = g0 + t.h;
    const isG = t.P.length > 6;   // the 8-point outline is Gloucester Tower (north), the 4-point one Edinburgh Tower (south)
    // the podium under this tower
    prismP(B.p(POD), P, (x, z) => gf(x, z) - 2, yP, false, true);
    winsP(B.p(WIN), P, g0 + 0.8, g0 + 5.6, 6, 4.2, 3.4, 4.4, 0.08);
    bandsP(B.p(PODR), P, yP - 1.2, yP, 9, 1.2, 0.12);
    const Q = clean(offP(P, -1.2));
    if (isG){
      skinP(B, Q, yP, top - 6, {glass:{c:'#8fa6b6', m:1, fh:3.8, cw:1.5}, mull:'#d7dfe4', sp:1.6, mw:0.14, band:'#c3ccd2', fh:3.8, bh:0.35});
      prismP(B.p({c:'#c9d3da', m:0, lk:0.3, glow:'#eaf2ff', gk:0.6}), clean(offP(Q, -1.5)), top - 6, top, false, true);
      edgeP(B.p({c:'#e6edf2', glow:'#f2f7ff', gk:0.9}), Q, top - 6.4, 0.4, 0.8, 0.05);
    } else {
      skinP(B, Q, yP, top - 4, {glass:{c:'#5e5348', m:1, fh:3.8, cw:1.8}, band:'#bfae98', fh:3.8, bh:1.1, pier:'#4a4038', psp:4.5, pw:0.4, pd:0.25});
      prismP(B.p({c:'#a8987f', m:0, lk:0.25}), Q, top - 4, top, false, true);
      edgeP(B.p({c:'#e2d4bf', glow:'#fff0d4', gk:0.8}), Q, top, 0.4, 1.0, 0);
    }
    avl(g, Q, top);
  }
  if (pod){ const g0 = gAt(gf, pod.P); prismP(B.p(POD), pod.P, (x, z) => gf(x, z) - 2, g0 + pod.h, false, true); edgeP(B.p(PODR), pod.P, g0 + pod.h, 0.5, 1.0, 0); }
  B.flush(g); return g; }};

// ===== The Belcher's (Pok Fu Lam Road / Belcher's Street, Sai Wan): six residential towers (171.5-196.3 m in the map data) on a
// 32 m podium stepping down the hillside. Pale cream and beige walls with rows of windows and bay windows, the tops finished with
// lighter crowns and lit rims (approximate styling).
LANDMARKS.hk41w_belchers = {zh:'宝翠园', en:'The Belcher\'s', cat:'new', r:128, h:196,
  lt:{m:1, c:'#ffd9a4', k:0.55, fh:3, cw:1.4}, build(){
  const g = new THREE.Group(), B = mkB(), gf = gK('belchers'), Ps = partsOf('belchers');
  const pod = Ps.reduce((a, p) => (area2(p.P) ** 2 > area2(a.P) ** 2 ? p : a)), towers = Ps.filter(p => p.h > 100);
  const gP = gMin(gf, pod.P), yP = gP + pod.h;
  prismP(B.p({c:'#b9b1a4', m:0, lk:0.3}), pod.P, (x, z) => gf(x, z) - 2, yP, false, true);
  bandsP(B.p('#8f877c'), pod.P, gP + 4, yP - 1, 4.5, 0.8, 0.1);
  winsP(B.p(WIN), pod.P, gP + 1, yP - 2, 4.5, 6, 4, 1.6, 0.12);
  edgeP(B.p({c:'#ddd6ca', m:0, lk:0.3}), pod.P, yP, 0.5, 1.1, 0);
  // podium roof garden: green patches
  flatP(B.p({c:'#7d9a5c', m:0, lk:0.1}), clean(offP(pod.P, -4)), yP + 0.15);
  for (const t of towers){
    const P = t.P, top = gAt(gf, P) + t.h, y0 = yP - 0.5, col = towers.indexOf(t) % 2 ? '#d6ccbb' : '#cdc2b0';
    prismP(B.p({c:col, m:1, fh:3, cw:1.4}), P, y0, top - 7, false, true);
    bandsP(B.p('#9a9488'), P, y0 + 6, top - 8, 6, 0.45, 0.08);
    const Q = clean(offP(P, -1.2));
    prismP(B.p({c:'#efe9dd', m:0, lk:0.35}), Q, top - 7, top - 1.2, false, true);
    edgeP(B.p({c:'#f6f1e6', glow:'#fff1d6', gk:0.8}), P, top - 7.4, 0.5, 0.9, 0.05);
    prismP(B.p({c:'#d9d2c4', m:0, lk:0.2}), clean(offP(Q, -3)), top - 1.2, top, false, true);
    avl(g, Q, top);
  }
  B.flush(g); return g; }};

// ===== Four Seasons Place and the Four Seasons Hotel (8 Finance Street, Central reclamation; the western end of the IFC complex,
// north of One IFC). Rebuilt 2 Dec 2026 (lm50/fsp). Sources:
//  - plans and heights: Lands Department Building layer (ld_idx.json, matched by ring): Four Seasons Place tower 3423516385T
//    (38.4 - 210.2 mPD), Four Seasons Hotel tower 3418416414T (29.7 - 167.3 mPD), the hotel podium 3417916354P (5.7 - 15.0 mPD)
//    and the IFC podium 3428516348P (5.8 - 46.4 mPD; here only its piece under the two towers, cut where the hkifcmall model
//    starts). Heights above ground = mPD - 5.7: Place roof 204.5 m (CTBUH: 205 m, 55 floors), hotel 161.6 m (CTBUH: 165 m;
//    45 storeys per the hotel and Wikipedia), hotel tower from 24.0 m (the pool deck "off the sixth-floor roof deck", Four
//    Seasons press facts), Place tower from 32.7 m, hotel podium 9.3 m.
//  - the crown box over the Place's core: OSM building:part w1323984380 (footprint); its height here (~6.5 m over the roof) is an
//    ESTIMATE from photo proportions (Commons "HK Four Seasons Hotel 2008.jpg"); OSM gives 214 m.
//  - architect Rocco Design (Four Seasons press facts); IFC complex: Pelli Clarke Pelli design architect, Rocco Design architect
//    of record (pcparch.com). Opened 2005.
//  - look (Commons photos "HK Four Seasons Hotel 2008.jpg", "HK International Finance Centre 200809.jpg", "2016 - Four Seasons
//    Hotel Hong Kong (Ank Kumar) 02.jpg"): the Place is a thick crescent round the hotel's round forecourt, a deep dark slot (the
//    notch in its plan) between the north and east wings, pale grey-blue glass in a white / pearl frame grid, a beige two-storey
//    band about two thirds up (~131 - 138 m, ESTIMATE from the photo) and another under the roof of the east wing (~188 - 194 m,
//    ESTIMATE), a white parapet and the white crown box; the hotel is grey-blue glass with fine silver mullions (vertical
//    emphasis), a solid light-grey band at the top (its sign band - left blank here), solid white end faces and a dark recessed
//    band at the pool-deck level; the podium has light-grey fins and fascias over dark glass. Bay spacings, band depths and
//    colours are estimates from the photos. No signs, logos or text. Night: lit windows only (no crown lighting: no source shows it).
LANDMARKS.hk41w_fourseasons = {zh:'四季汇及四季酒店', en:'Four Seasons Place and Four Seasons Hotel', cat:'new', r:72, h:207,
  lt:{m:0, c:'#ffe9c8', k:0}, build(){
  const g = new THREE.Group(), B = mkB(), F = FD.fourseasons, gf = gK('fourseasons'), H = F.H, C = F.C;
  const Pp = clean(F.P.place), Ph = clean(F.P.hotel), Pc = clean(F.P.crown), Pd = clean(F.P.hpod), Pw = clean(F.P.stripW), Pe = clean(F.P.stripE);
  // the page's night window grid is in world metres (floor = worldY / fh, lit above 0.28 fh): spandrels are put on that grid
  const WB = (LMCTX && LMCTX.u && LMCTX.u.base) ? LMCTX.u.base.value : 0, up = (y, fh) => Math.ceil((y + WB)/fh - 1e-6)*fh - WB;
  // ---- colours (estimates from the photos)
  const GLP = {c:'#8ea3b4', m:1, lk:0, fh:3.3, cw:1.65}, GLH = {c:'#7c93a7', m:1, lk:0, fh:3.45, cw:1.5}, GLD = {c:'#55616b', m:1, lk:0, fh:3.3, cw:1.65};
  const FRW = '#dedcd5', FRS = '#c9ced2', FRD = '#5d666e', BEI = '#cdbfae', CRN = '#e9e7e1', ROOF = '#b9bcbc';
  const PDB = '#c4c7c7', PDG = {c:'#404c55', m:1, lk:0, fh:4.5, cw:1.8}, PDL = {c:'#33404a', glow:'#ffdcae', gk:0.5}, PDF = '#e1e2df', DK = {c:'#27313a', m:1, lk:0, fh:3.45, cw:1.5};
  // ---- edge tools (local to this model)
  const edges = Q => Q.map((a, i) => { const b = Q[(i + 1) % Q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.05) return null; const [nx, nz] = outN(Q, i);
    return {a, b, L, nx, nz, ux:(b[0] - a[0])/L, uz:(b[1] - a[1])/L, m:[(a[0] + b[0])/2, (a[1] + b[1])/2]}; }).filter(Boolean);
  const wq = (o, e, y0, y1, off) => quadP(o, [e.a[0] + e.nx*off, y0, e.a[1] + e.nz*off], [e.b[0] + e.nx*off, y0, e.b[1] + e.nz*off], [e.b[0] + e.nx*off, y1, e.b[1] + e.nz*off], [e.a[0] + e.nx*off, y1, e.a[1] + e.nz*off]);
  // a proud horizontal strip on an edge: front face `d` out and its top / bottom faces
  const slab = (o, e, y0, y1, d) => { wq(o, e, y0, y1, d); const A = [e.a[0] + e.nx*d, e.a[1] + e.nz*d], Bq = [e.b[0] + e.nx*d, e.b[1] + e.nz*d];
    quadP(o, [e.a[0], y1, e.a[1]], [e.b[0], y1, e.b[1]], [Bq[0], y1, Bq[1]], [A[0], y1, A[1]]); quadP(o, [e.a[0], y0, e.a[1]], [A[0], y0, A[1]], [Bq[0], y0, Bq[1]], [e.b[0], y0, e.b[1]]); };
  // vertical fins every sp m along the chosen edges, continuous round corners: w wide, d deep (front + two sides)
  const fins = (o, Q, sel, y0, y1, sp, w, d) => { let s = sp/2;
    for (const e of edges(Q)){ if (!sel(e)){ s = sp/2; continue; }
      for (; s < e.L; s += sp){ const x = e.a[0] + e.ux*s, z = e.a[1] + e.uz*s, p = [x - e.ux*w/2, z - e.uz*w/2], q = [x + e.ux*w/2, z + e.uz*w/2], p2 = [p[0] + e.nx*d, p[1] + e.nz*d], q2 = [q[0] + e.nx*d, q[1] + e.nz*d];
        quadP(o, [p2[0], y0, p2[1]], [q2[0], y0, q2[1]], [q2[0], y1, q2[1]], [p2[0], y1, p2[1]]); quadP(o, [p[0], y0, p[1]], [p2[0], y0, p2[1]], [p2[0], y1, p2[1]], [p[0], y1, p[1]]); quadP(o, [q2[0], y0, q2[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [q2[0], y1, q2[1]]); }
      s -= e.L; } };
  // glass walls of chosen edges, one quad per storey
  const glassW = (o, E, sel, y0, y1, fh) => { for (const e of E) if (sel(e)) for (let y = y0; y < y1 - 0.01; y += fh) wq(o, e, y, Math.min(y1, y + fh), 0); };
  // ---- podium blocks: light-grey walls, a dark glazed street level, dark glass storeys between white fins and fascias, a parapet
  function podium(Q, yTop, lvl){
    const y0 = gMin(gf, Q);
    prismP(B.p(PDB), Q, (x, z) => gf(x, z) - 2, yTop, false, true);
    const E = edges(Q).filter(e => e.L > 0.4);
    for (const e of E){ wq(B.p(PDL), e, y0 + 0.3, y0 + 5.4, 0.05); for (let y = y0 + 6.5; y < yTop - 3; y += lvl) wq(B.p(PDG), e, y + 0.9, Math.min(yTop - 2.2, y + lvl - 0.4), 0.05);
      slab(B.p(PDF), e, y0 + 5.4, y0 + 6.5, 0.35); slab(B.p(PDF), e, yTop - 1.8, yTop + 0.4, 0.3); }
    fins(B.p(PDF), Q, e => e.L > 0.4, y0 + 6.5, yTop - 1.8, 1.8, 0.28, 0.32);
    edgeP(B.p(PDF), Q, yTop, 0.4, 1.0, 0);
  }
  // the hotel podium (to 9.3 m), the IFC podium piece under the hotel (the pool deck at 24 m) and under the Place (32.7 m)
  podium(Pd, gAt(gf, Pd) + H.hpod, 4.4);
  podium(Pw, gAt(gf, Pw) + H.hotelBase, 4.5);
  podium(Pe, gAt(gf, Pe) + H.placeBase, 4.5);
  // ---- Four Seasons Place: the crescent tower
  { const g0 = gAt(gf, Pp), yB = g0 + H.placeBase, yR = g0 + H.place, yP = yR - 3.3, fh = 3.3;
    podium(Pp, yB, 4.5);                                                  // its base storeys where it stands outside the podium piece
    const E = edges(Pp), rad = e => { const dx = e.m[0] - C[0], dz = e.m[1] - C[1], l = Math.hypot(dx, dz) || 1; return Math.abs(e.ux*dx/l + e.uz*dz/l) > 0.6; };
    // the notch between the north and east wings (the stepped edges of the LandsD ring round local (34.5, -19.5), where the
    // thinner north wing meets the deeper east wing): its faces are the dark slot of the photos
    const NC = [34.5, -19.5], notch = e => Math.hypot(e.m[0] - NC[0], e.m[1] - NC[1]) < 6 && (rad(e) || e.L < 4.5);
    glassW(B.p(GLP), E, e => !notch(e), yB, yR, fh); glassW(B.p(GLD), E, notch, yB, yR, fh);
    const yb0 = up(yB + 1, fh);
    for (const e of E){ if (rad(e) && !notch(e)) continue; const col = notch(e) ? FRD : FRW;
      for (let y = yb0; y < yP - 0.5; y += fh){ if (y > 130.5 + g0 && y < 138 + g0) continue; if (!notch(e) && y > 187.5 + g0 && y < 195 + g0) continue;
        slab(B.p(col), e, y, y + 1.2, notch(e) ? 0.35 : 0.16); } }
    fins(B.p(FRW), Pp, e => !rad(e) && !notch(e), yB, yP, 1.65, 0.42, 0.18);            // the curved faces: a fine white grid
    for (const e of E) if (rad(e) && !notch(e)) wq(B.p(FRW), e, yB, yP, 0.08);            // the wing ends: solid white walls
    fins(B.p(GLD), Pp, e => rad(e) && !notch(e), yB + 1.5, yP - 1, 5.0, 0.8, 0.12);       // with columns of slit windows
    fins(B.p(FRD), Pp, notch, yB, yP, 2.2, 0.4, 0.4);                                    // the slot: dark grey ribs
    // the beige bands (two storeys each; heights estimated from the 2008 and 2015 photos): all round at ~131 - 138 m and ~188 - 194.6 m
    for (const e of E){ slab(B.p(BEI), e, g0 + 131.1, g0 + 137.7, 0.2); if (!notch(e)) slab(B.p(BEI), e, g0 + 188, g0 + 194.6, 0.2); }
    // parapet: a white storey-high band round the roof, a coping; the crown box over the core and the inner north wing (est. ~6.5 m)
    for (const e of E) slab(B.p(CRN), e, yP, yR + 0.9, 0.2);
    flatP(B.p(ROOF), Pp, yR + 0.05);
    const Qc = clean(offP(Pc, -0.4)), yC = yR + 6.5;
    prismP(B.p(CRN), Qc, yR, yC, false, true); for (const e of edges(Qc)) slab(B.p(FRS), e, yC - 0.9, yC, 0.12);
    flatP(B.p(ROOF), clean(offP(Qc, -0.8)), yC + 0.02);
  }
  // ---- the Four Seasons Hotel: the long wedge tower on the north-west
  { const g0 = gAt(gf, Ph), yB = g0 + H.hotelBase, yR = g0 + H.hotel, yS = yR - 6.9, fh = 3.45, rf = rectOf(Ph);
    podium(Ph, yB, 4.5);
    const E = edges(Ph), xw = Math.min(...Ph.map(p => p[0])) + 19;
    // the glazed long north / south faces vs the solid ends: the short cross edges and the curved west end (2015 / 2016 photos)
    const longF = e => Math.abs(e.ux*rf.f.c + e.uz*rf.f.s) > 0.64 && !(e.m[0] < xw && e.nz > -0.6), north = e => longF(e) && e.nz < -0.3;
    prismP(B.p(DK), clean(offP(Ph, -1.0)), yB, yB + 3.6, true);                           // the dark recessed storey over the pool deck
    glassW(B.p(GLH), E, longF, yB + 3.6, yS, fh);
    const yb0 = up(yB + 4, fh);
    for (const e of E) if (longF(e)) for (let y = yb0; y < yS - 0.5; y += fh) slab(B.p(FRS), e, y, y + 0.55, 0.12);
    fins(B.p(FRS), Ph, longF, yB + 3.6, yS, 1.5, 0.26, 0.22);                            // fine silver mullions
    fins(B.p(FRW), Ph, longF, yB + 3.6, yS, 6.0, 0.55, 0.36);                            // and a heavier one every fourth bay
    for (const e of E) if (!longF(e)){ wq(B.p(FRW), e, yB + 3.6, yS, 0.06); }               // the solid white ends
    fins(B.p(GLD), Ph, e => !longF(e) && e.L > 5, yB + 4.5, yS - 1, 9.0, 0.7, 0.12);     // with a column of slit windows
    // the top two storeys: the solid band of the north face (its sign band: blank), glass on the south face, white ends; roof
    for (const e of E) wq(B.p(north(e) ? FRS : longF(e) ? GLH : FRW), e, yS, yR, north(e) ? 0.15 : longF(e) ? 0 : 0.06);
    for (const e of E) if (longF(e) && !north(e)) slab(B.p(FRS), e, yS + 3.45, yS + 4.0, 0.12);
    for (const e of E) slab(B.p(FRW), e, yR - 0.6, yR + 0.5, 0.15); flatP(B.p(ROOF), Ph, yR);
    flatP(B.p(ROOF), clean(offP(Ph, -0.5)), yR + 0.52);
  }
  B.flush(g); return g; }};

// ===== Central Market (Queen's Road Central / Des Voeux Road Central): the long market hall, here at its map-data height of
// 10.3 m; pale cream walls with long horizontal window bands and a flat roof with a parapet (approximate styling of the
// streamlined facade).
LANDMARKS.hk41w_centralmkt = {zh:'中环街市', en:'Central Market', cat:'heritage', r:54, h:10,
  lt:{m:0, c:'#fff0d6', k:0.45, e:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), gf = gK('centralmkt'), P = partsOf('centralmkt')[0].P, g0 = gMin(gf, P), top = g0 + 10.3;
  prismP(B.p({c:'#e8e1cf', m:0, lk:0.4}), P, (x, z) => gf(x, z) - 2, top, false, true);
  bandsP(B.p({c:'#4a5a5c', glow:'#ffe6bf', gk:0.5}), P, g0 + 1.2, top - 1.2, 4.4, 2.2, 0.08);
  bandsP(B.p('#cfc6b0'), P, g0 + 3.6, top - 1, 4.4, 0.35, 0.16);
  edgeP(B.p({c:'#f2ecdc', m:0, lk:0.4}), P, top, 0.5, 0.9, 0);
  const Q = clean(offP(P, -6)); prismP(B.p({c:'#c9c2b0', m:0, lk:0.25}), Q, top, top + 0.6, false, true);
  B.flush(g); return g; }};

// ===== Sheung Wan Municipal Services Building (Queen Street / Morrison Street, Sheung Wan; it houses the Sheung Wan Civic Centre
// named on the map): a broad block at its map-data height of 38.2 m. Grey-white concrete with long horizontal window bands, a
// glazed ground floor and rooftop plant (approximate styling).
LANDMARKS.hk41w_swmsb = {zh:'上环市政大厦', en:'Sheung Wan Municipal Services Building', cat:'new', r:40, h:38,
  lt:{m:1, c:'#fff0d8', k:0.45, fh:4.2, cw:2}, build(){
  const g = new THREE.Group(), B = mkB(), gf = gK('swmsb'), t = partsOf('swmsb')[0], P = t.P, g0 = gMin(gf, P), top = g0 + t.h;
  prismP(B.p({c:'#c9c7bf', m:1, fh:4.2, cw:2.2}), P, (x, z) => gf(x, z) - 2, top - 3, false, true);
  winsP(B.p(WIN), P, g0 + 0.8, g0 + 5, 5, 4, 3.4, 4, 0.08);
  bandsP(B.p('#e4e2da'), P, g0 + 6, top - 4, 4.2, 1.4, 0.14);
  edgeP(B.p({c:'#e8e6de', m:0, lk:0.35}), P, top - 3, 0.5, 1.0, 0);
  const c = cenP(P), RP = B.p({c:'#a9a79f', m:0, lk:0.2}); boxP(RP, 14, 3, 9, c[0] - 6, top - 3, c[1], 0); boxP(RP, 8, 4.5, 8, c[0] + 8, top - 3, c[1] + 2, 0);
  B.flush(g); return g; }};

// ===== Three Pacific Place (Queen's Road East, at the eastern edge of Admiralty, linked to Pacific Place): an office tower of
// 182 m in the map data on its 20-point footprint. Blue-grey glass curtain wall with fine vertical mullions and heavier piers,
// a recessed glazed top with a lit rim; a stone-clad lobby base (approximate styling).
LANDMARKS.hk41w_threepp = {zh:'太古广场三座', en:'Three Pacific Place', cat:'new', r:34, h:182,
  lt:{m:1, c:'#e4ecff', k:0.55, fh:4, cw:1.5}, build(){
  const g = new THREE.Group(), B = mkB(), gf = gK('threepp'), t = partsOf('threepp')[0], P = t.P, g0 = gAt(gf, P), top = g0 + t.h;
  prismP(B.p({c:'#bdb8ae', m:0, lk:0.3}), P, (x, z) => gf(x, z) - 2, g0 + 12, false, true);
  winsP(B.p(WIN), P, g0 + 0.8, g0 + 9, 9, 4.5, 3.8, 7.5, 0.08);
  skinP(B, P, g0 + 12, top - 8, {glass:{c:'#7d93a6', m:1, fh:4, cw:1.5}, mull:'#c9d3db', sp:1.5, mw:0.12, pier:'#9fb0bd', psp:6, pw:0.5, pd:0.3});
  const Q = clean(offP(P, -1.5));
  prismP(B.p({c:'#8ea3b4', m:0, lk:0.2, glow:'#eaf1ff', gk:0.5}), Q, top - 8, top, false, true);
  edgeP(B.p({c:'#e8eef3', glow:'#f3f8ff', gk:0.9}), P, top - 8.4, 0.5, 0.9, 0.05);
  avl(g, Q, top);
  B.flush(g); return g; }};

for (const k in PL) SG_PLACES.push({type:k, lat:PL[k].lat, lon:PL[k].lon, rot:PL[k].rot});
