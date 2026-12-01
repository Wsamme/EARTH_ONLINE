#!/bin/bash
# concatenates src/*.js into sg50f.js (one block)
D=/home/claude/earth_online/src/lm50/sg50f
{ echo "// ===== lm50/sg50f: Singapore - Telok Blangah, Alexandra, Queenstown, one-north, Buona Vista, Holland, Clementi and Jurong (City Brush lm50, real Singapore 1:1)"
  echo "// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50f.json (+ corrected refs and cached OSM ways, see 05_data.js)."
  echo "// Only LANDMARKS and SG_PLACES are touched; helpers live inside this block (shared kit copied from lm50/sg50a / sg50b)."
  echo "{"; cat $D/src/*.js; echo "}"; } > $D/sg50f.js
node -e "new Function(require('fs').readFileSync('$D/sg50f.js','utf8'))" && echo built $(wc -c < $D/sg50f.js)
