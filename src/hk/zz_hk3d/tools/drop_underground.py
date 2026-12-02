# v48 (2 Dec 2026): take the underground / underwater parts out of the official infrastructure models in hkdata/hk3d.bin.
# The Lands Department packs a district's road structures into one model per map sheet: flyovers, ramps and the tunnels (the
# Cross-Harbour Tunnel, the Central-Wan Chai Bypass, the Eastern Harbour Crossing approaches ...). build3d.py stores each model
# with its lowest point as z = 0 and the page stands that point on the ground, so a model reaching 52 m below sea level showed its
# tunnel tubes lying on Victoria Harbour and its flyovers floating up to ~45 m too high.
# Here, for every model whose original base (survey z0 + zmin, metres HKPD) is below BASE_MAX: triangles whose three corners are all
# below KEEP_ABOVE metres HKPD (tunnels, submerged parts), and triangles with an edge over LONG_EDGE m, are dropped, and the index records 'base' (the model's z = 0 in metres
# HKPD) so zz_hk3d.js places those models at their real height instead of on the ground. Other models are copied unchanged.
# usage: python3 -I drop_underground.py survey45.json in.bin out.bin
import sys, json, struct
import numpy as np
BASE_MAX, KEEP_ABOVE, LONG_EDGE = -5.0, 2.0, 200.0   # only models reaching 5 m+ below datum (road tunnels); shallow subways and stair feet stay as they were
S = {b['id']: b for b in json.load(open(sys.argv[1]))}
raw = open(sys.argv[2], 'rb').read()
assert struct.unpack('<I', raw[:4])[0] == 0x44334b48, 'not an HK3D file'
n = struct.unpack('<I', raw[4:8])[0]; J = json.loads(raw[8:8 + n]); q = J['q']; off0 = (8 + n + 3) & ~3
chunks, off, stats = [], 0, []
for e in J['b']:
    pos = np.frombuffer(raw, dtype='<i2', count=e['nv'] * 3, offset=off0 + e['off']).reshape(-1, 3)
    idx = np.frombuffer(raw, dtype='<u2', count=e['nt'] * 3, offset=off0 + e['off'] + e['nv'] * 6).reshape(-1, 3)
    s = S[e['id']]; base = s['z0'] + s['zmin']
    if base < BASE_MAX:
        za = base + pos[:, 2] * q                       # absolute height of each vertex, metres HKPD
        keep = za[idx].max(axis=1) >= KEEP_ABOVE
        # the simplified tunnel meshes also hold a few huge sheets and walls (edges of 200 m to 1.8 km: a 1.3 km square over the West
        # Kowloon waterfront, kilometre-long walls along the Central Kowloon Route) whose corners sit at portal height: drop them too
        P2 = pos[idx][:, :, :2].astype(np.float64) * q
        edge = np.max(np.stack([np.hypot(*(P2[:, i] - P2[:, (i + 1) % 3]).T) for i in range(3)]), axis=0)
        keep &= edge <= LONG_EDGE
        nt0 = len(idx); idx = idx[keep]
        if len(idx) == 0:
            stats.append((e['id'], round(base, 1), nt0, 0)); continue      # wholly underground: left out
        used = np.unique(idx); remap = np.full(len(pos), -1, dtype=np.int64); remap[used] = np.arange(len(used))
        pos = pos[used]; idx = remap[idx].astype('<u2')
        e = dict(e, nv=len(pos), nt=len(idx), base=round(float(base), 2), h=round(float(pos[:, 2].max() * q), 1))
        stats.append((e['id'], round(base, 1), nt0, len(idx)))
    blob = pos.astype('<i2').tobytes() + idx.astype('<u2').tobytes()
    blob += b'\0' * ((-len(blob)) % 4)
    e = dict(e, off=off); off += len(blob); chunks.append((e, blob))
J2 = dict(J, b=[e for e, _ in chunks], n=len(chunks))
hdr = json.dumps(J2, separators=(',', ':')).encode()
out = struct.pack('<II', 0x44334b48, len(hdr)) + hdr
out += b'\0' * (((8 + len(hdr) + 3) & ~3) - len(out))
out += b''.join(b for _, b in chunks)
open(sys.argv[3], 'wb').write(out)
print('models', len(J['b']), '->', len(chunks), '| changed', len(stats))
for i, b, t0, t1 in stats: print('  %s base %.1f m: %d -> %d triangles' % (i, b, t0, t1))
