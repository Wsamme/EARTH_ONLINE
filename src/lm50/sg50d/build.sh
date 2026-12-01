#!/bin/bash
# concatenates src/*.js into sg50d.js (one block)
D=/home/claude/earth_online/src/lm50/sg50d
{ echo "// ===== lm50/sg50d: Singapore - Rochor, Little India, Farrer Park, Jalan Besar, Kallang, Geylang, Novena, Balestier, Toa Payoh (City Brush lm50, real Singapore 1:1)"
  echo "// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50d.json (+ corrected refs in SC/lm50/sg50d/)."
  echo "// Only LANDMARKS and SG_PLACES are touched; helpers live inside this block (shared kit copied from lm50/sg50a / sg50b)."
  echo "{"; cat $D/src/*.js; echo "}"; } > $D/sg50d.js
node -e "new Function(require('fs').readFileSync('$D/sg50d.js','utf8'))" && echo built $(wc -c < $D/sg50d.js)
