#!/bin/bash
# concatenates src/*.js into sg50h.js (one block)
D=/home/claude/earth_online/src/lm50/sg50h
{ echo "// ===== lm50/sg50h: Singapore - Paya Lebar, Geylang Serai, Katong / Joo Chiat, Marine Parade, Bedok, Tampines, Simei, Changi, Loyang, Punggol, Sengkang, Hougang and Serangoon (City Brush lm50, real Singapore 1:1)"
  echo "// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50h.json (+ corrected refs and cached OSM ways, see 05_data.js)."
  echo "// Only LANDMARKS and SG_PLACES are touched; helpers live inside this block (shared kit copied from lm50/sg50g / sg50f)."
  echo "{"; cat $D/src/*.js; echo "}"; } > $D/sg50h.js
node -e "new Function(require('fs').readFileSync('$D/sg50h.js','utf8'))" && echo built $(wc -c < $D/sg50h.js)
