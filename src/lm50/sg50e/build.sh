#!/bin/bash
# concatenates src/*.js into sg50e.js (one block)
D=/home/claude/earth_online/src/lm50/sg50e
{ echo "// ===== lm50/sg50e: Singapore - Orchard Road, Scotts Road, Tanglin, Newton, River Valley, inner Bukit Timah (City Brush lm50, real Singapore 1:1)"
  echo "// Built in the map frame (local +x = east, +z = south, rot 0) on the real OSM footprints of R/lm50/ref_sg50e.json (+ corrected refs in SC/lm50/sg50e/)."
  echo "// Only LANDMARKS and SG_PLACES are touched; helpers live inside this block (shared kit copied from lm50/sg50a / sg50b)."
  echo "{"; cat $D/src/*.js; echo "}"; } > $D/sg50e.js
node -e "new Function(require('fs').readFileSync('$D/sg50e.js','utf8'))" && echo built $(wc -c < $D/sg50e.js)
