#!/bin/bash
# concatenates src/*.js into sg50g.js (one block)
D=/home/claude/earth_online/src/lm50/sg50g
{ echo "// ===== lm50/sg50g: Singapore - Bishan, Ang Mo Kio, Thomson, Yishun, Sembawang, Seletar, Woodlands, Choa Chu Kang and Bukit Panjang (City Brush lm50, real Singapore 1:1)"
  echo "// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50g.json (+ corrected refs and cached OSM ways, see 05_data.js)."
  echo "// Only LANDMARKS and SG_PLACES are touched; helpers live inside this block (shared kit copied from lm50/sg50f)."
  echo "{"; cat $D/src/*.js; echo "}"; } > $D/sg50g.js
node -e "new Function(require('fs').readFileSync('$D/sg50g.js','utf8'))" && echo built $(wc -c < $D/sg50g.js)
