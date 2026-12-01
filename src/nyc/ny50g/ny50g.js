// ===== nyc/ny50g: Brooklyn and Queens (City Brush lm50 / v48, New York 1:1): Downtown Brooklyn, DUMBO, Fulton Ferry, Williamsburg,
// Greenpoint, Red Hook, Coney Island, Floyd Bennett Field, Prospect Heights, Long Island City, Hunters Point, Astoria, Flushing Meadows
// and Forest Hills.
// Heroes: the Brooklyn Municipal Building (McKenzie, Voorhees & Gmelin, 1923-26), the Clock Tower Building at 1 Main Street (William
// Higginson, 1914), the Newtown Creek digester eggs (Ennead / Polshek Partnership) and Ravenswood Generating Station; then Brooklyn
// Point, the Watchtower buildings (two keys), the Brooklyn General Post Office, Empire Stores, the Eagle Warehouse, the Cathedral of
// the Transfiguration, the Red Hook Grain Terminal, the New York Aquarium (Ocean Wonders), Maimonides Park, Stillwell Avenue station,
// the Floyd Bennett Field terminal, the Steinhardt Conservatory, the Long Island City Courthouse, Tower 28, Jackson Park (three keys),
// Louis Armstrong Stadium, Terrace on the Park, Forest Hills Stadium, the Museum of the Moving Image, Sven, Gotham Point North Tower,
// 5203 Center Boulevard, the Austin Nichols House and One South First.
// Each model is built in its own frame aligned with its real OSM footprint: FD = the OSM footprint ring (r, rs, holes h), the app's
// OSM building:part tiers (p = [base, top, ring]) and their setback stack (st), PL = the placements (anchor = the footprint centroid,
// rot from the minimum-area rectangle); generated from R/lm50/ref_ny50g.json + the lm50 OSM geometry by SC/lm50/ny50g/gen.py + emb.py
// (the ny50c / ny50d / ny50f method). PL[k].dy = the app's base height minus the lowest ground under the footprint: walls go down that
// far (and 5 m more) so no key floats on a slope.
// Heights: verified values (enwiki / city lists / LPC designation reports, read 1 Dec 2026) where known; OSM / app values otherwise
// (labelled in the comments). Block-scoped: only LANDMARKS and SG_PLACES are touched. No names, logos, signs, numerals or text anywhere.
{
const PI = Math.PI, HP = PI/2, TAU = PI*2;
const FD = {"nybkmunicipal":{"r":[[41.8,28.0],[24.1,28.0],[24.2,14.8],[16.0,14.8],[16.0,23.2],[-13.1,23.1],[-13.1,15.4],[-26.2,15.4],[-26.2,23.1],[-34.1,23.1],[-35.0,31.0],[-44.7,29.5],[-46.3,29.3],[-39.3,-24.2],[42.7,-24.2],[42.6,-17.2],[42.2,3.2],[41.8,25.6]]},"nyclocktowerdumbo":{"r":[[14.3,-21.8],[11.1,-21.8],[11.1,-17.5],[24.1,-17.5],[24.1,16.9],[20.8,16.9],[20.8,30.2],[-21.3,30.2],[-21.3,-32.2],[14.3,-32.2],[14.3,-30.1]],"nb":[[26.4,[[46.8,30.1],[46.8,-17.4],[23.9,-17.4],[24.1,16.8],[20.9,16.9],[20.8,30.2]],[]],[19.5,[[46.8,-17.4],[46.8,-30.1],[14.3,-30.1],[14.3,-21.9],[11.1,-21.8],[10.9,-17.5]],[]]]},"nybkpoint":{"r":[[-27.8,-16.3],[-27.8,16.1],[-20.1,16.1],[-20.1,13.1],[-0.1,13.1],[9.9,13.1],[9.9,16.5],[31.1,16.5],[34.0,16.5],[20.1,-16.1],[13.5,-14.4],[13.5,-16.3]],"p":[[0.0,32.0,[[-19.9,16.1],[-20.1,13.1],[10.0,13.1],[9.8,16.6],[34.1,16.5],[19.9,-16.0],[13.5,-14.6],[13.4,-16.3],[-27.9,-16.3],[-27.8,16.2]]],[0.0,227.1,[[28.1,9.7],[18.6,-12.3],[-22.8,-12.3],[-22.7,9.5]]]],"st":[[-5.0,32.0,[[[[-20.1,13.1],[10.0,13.1],[9.8,16.6],[34.1,16.5],[19.9,-16.0],[13.5,-14.6],[13.4,-16.3],[-27.9,-16.3],[-27.8,16.2],[-19.9,16.1]],[]]]],[32.0,227.1,[[[[28.1,9.7],[18.6,-12.3],[-22.8,-12.3],[-22.7,9.5]],[]]]]]},"nybkpost":{"r":[[34.8,9.1],[35.4,9.1],[35.6,18.5],[34.5,18.5],[34.5,31.4],[35.9,31.4],[36.1,49.7],[26.5,49.8],[26.4,48.3],[7.1,48.4],[7.2,49.2],[7.0,49.7],[6.8,50.1],[6.6,50.5],[6.2,50.8],[5.7,51.0],[5.1,51.1],[4.5,51.0],[4.0,50.7],[3.6,50.4],[3.4,50.1],[3.2,49.7],[3.1,49.4],[-0.7,49.4],[-4.6,49.4],[-4.6,49.8],[-4.8,50.2],[-5.1,50.6],[-5.5,51.0],[-6.0,51.2],[-6.5,51.2],[-7.1,51.2],[-7.7,50.9],[-8.1,50.5],[-8.4,50.0],[-8.5,49.5],[-8.6,48.5],[-18.2,48.6],[-27.9,48.7],[-27.9,50.0],[-35.9,50.0],[-35.8,42.2],[-34.5,42.1],[-34.5,30.4],[-34.4,18.5],[-35.8,18.5],[-35.9,8.6],[-35.0,8.6],[-35.1,0.8],[-35.5,-35.1],[-35.6,-46.9],[-28.6,-47.1],[-12.5,-50.1],[34.4,-49.9],[34.4,-46.5],[34.4,-45.9],[34.4,-43.0],[34.5,-39.6],[34.5,-38.9],[34.5,-33.5],[34.5,-32.5],[34.6,-6.9],[34.7,-1.4],[34.7,3.0],[34.7,6.4],[34.7,7.0]]},"nyempirestores":{"r":[[40.5,28.8],[31.3,28.8],[-40.5,28.8],[-40.5,-15.8],[-40.5,-28.9],[1.6,-28.8],[19.2,-28.9],[21.8,-28.9],[40.5,-28.9]]},"nyeaglewarehouse":{"r":[[25.2,8.8],[20.6,8.1],[18.9,18.6],[-24.0,19.4],[-24.0,-19.7],[16.4,-16.6],[23.4,-15.5],[28.8,-14.1]],"nb":[[14.0,[[34.5,18.4],[40.9,-10.5],[28.8,-13.9],[25.2,8.9],[20.7,8.2],[19.1,18.7]],[]]]},"nytransfiguration":{"r":[[-9.3,-6.3],[-9.2,-10.0],[-5.8,-10.0],[-5.8,-10.8],[7.4,-10.8],[7.4,-10.0],[10.7,-10.0],[10.7,-8.5],[11.5,-8.5],[12.7,-7.8],[12.6,7.8],[11.5,8.8],[10.7,8.8],[10.7,10.1],[7.3,10.1],[7.3,10.8],[-5.9,10.8],[-5.9,10.1],[-9.3,10.1],[-9.3,6.1],[-14.0,6.2],[-13.9,-6.2]],"p":[[0.0,20.0,[[-2.3,5.2],[-0.3,6.2],[1.8,6.1],[3.8,5.4],[5.4,4.1],[6.7,2.1],[7.0,0.0],[6.5,-2.2],[5.6,-4.0],[3.8,-5.5],[1.7,-6.0],[-0.3,-6.1],[-2.3,-5.4],[-4.0,-4.0],[-5.1,-2.2],[-5.6,0.1],[-5.2,2.1],[-4.0,4.0]]],[20.0,32.4,[[-2.3,5.2],[-0.3,6.2],[1.8,6.1],[3.8,5.4],[5.6,3.9],[6.7,2.1],[7.0,0.0],[6.5,-2.2],[5.6,-4.0],[3.8,-5.5],[1.9,-6.2],[-0.3,-6.1],[-2.3,-5.4],[-4.0,-4.0],[-5.1,-2.2],[-5.6,0.1],[-5.2,2.1],[-4.0,4.0]]]],"st":[[-5.0,20.0,[[[[-4.0,4.0],[-0.3,6.2],[1.8,6.1],[3.8,5.4],[5.4,4.1],[6.7,2.1],[7.0,0.0],[6.5,-2.2],[5.6,-4.0],[3.8,-5.5],[-0.3,-6.1],[-2.3,-5.4],[-4.0,-4.0],[-5.1,-2.2],[-5.6,0.1],[-5.2,2.1]],[]]]],[20.0,32.4,[[[[-4.0,4.0],[-0.3,6.2],[1.8,6.1],[3.8,5.4],[5.6,3.9],[6.7,2.1],[7.0,0.0],[6.5,-2.2],[5.6,-4.0],[3.8,-5.5],[1.9,-6.2],[-0.3,-6.1],[-2.3,-5.4],[-4.0,-4.0],[-5.1,-2.2],[-5.6,0.1],[-5.2,2.1]],[]]]]]},"nyredhookgrain":{"r":[[14.3,-70.5],[11.5,-70.4],[11.6,-66.0],[6.7,-65.8],[10.3,-20.3],[18.1,-20.9],[18.9,-11.4],[15.7,-11.1],[16.0,-7.5],[11.0,-7.1],[14.7,37.8],[22.1,37.2],[22.8,46.8],[19.1,47.1],[19.4,50.8],[10.3,51.5],[11.7,68.1],[0.1,69.0],[0.7,79.3],[-14.2,80.2],[-14.9,70.1],[-10.1,69.8],[-14.7,-1.9],[-10.2,-2.2],[-14.9,-75.9],[-14.4,-76.8],[-13.8,-77.6],[-12.9,-78.2],[-12.0,-78.5],[3.7,-79.5],[4.5,-79.2],[5.5,-78.5],[14.1,-78.7]]},"nystillwell":{"r":[[22.8,-41.4],[27.1,-41.4],[31.4,-41.4],[31.4,68.3],[12.2,68.3],[1.0,68.3],[-3.2,68.3],[-14.6,68.4],[-32.6,68.3],[-32.6,-41.4],[-28.1,-41.4],[-25.6,-41.4],[-25.5,-67.5],[-21.8,-67.5],[-21.8,-49.8],[-18.0,-49.7],[-12.6,-49.7],[-12.6,-79.9],[15.7,-79.9],[24.3,-79.9],[24.3,-49.4],[22.8,-49.4]]},"nyfloydbennett":{"r":[[-10.7,-9.5],[-13.9,-9.6],[-13.9,9.2],[-11.0,9.3],[-11.0,27.4],[11.9,27.2],[11.9,5.2],[14.2,2.9],[14.3,-3.3],[11.7,-5.8],[11.8,-25.1],[8.2,-25.2],[8.0,-28.0],[-10.7,-27.9]]},"nysteinhardt":{"r":[[-9.1,47.0],[-11.8,45.0],[-11.9,41.5],[-12.1,38.1],[-9.5,36.2],[-10.7,4.2],[-5.3,4.0],[-5.5,0.1],[-5.6,-3.7],[-0.4,-3.9],[-1.7,-34.4],[-9.1,-34.1],[-9.2,-36.2],[-10.6,-36.2],[-12.5,-36.5],[-13.6,-36.9],[-14.5,-37.4],[-15.5,-38.1],[-16.2,-38.9],[-16.6,-39.5],[-17.0,-40.1],[-17.3,-40.9],[-20.3,-40.9],[-20.3,-42.9],[-20.3,-45.0],[-17.5,-45.1],[-17.4,-46.0],[-16.8,-47.0],[-16.1,-48.0],[-15.3,-48.9],[-14.2,-49.6],[-13.1,-50.2],[-11.4,-50.5],[-9.6,-50.5],[-9.7,-52.4],[-11.4,-52.4],[-13.0,-82.8],[-3.9,-83.1],[-4.0,-85.8],[-4.1,-88.8],[1.6,-89.0],[1.7,-85.9],[1.8,-83.3],[4.8,-83.5],[6.5,-52.8],[5.2,-52.8],[5.2,-51.2],[7.6,-51.4],[8.9,-51.1],[10.1,-50.6],[11.2,-49.9],[12.2,-49.0],[13.0,-48.0],[13.6,-46.8],[13.9,-45.5],[14.0,-44.8],[13.9,-43.5],[13.9,-42.0],[13.6,-41.3],[13.1,-40.2],[12.5,-39.4],[11.7,-38.7],[10.7,-38.1],[9.8,-37.6],[8.6,-37.1],[7.3,-36.9],[5.9,-36.8],[6.0,-34.8],[7.2,-34.9],[8.8,-4.2],[4.8,-4.0],[5.0,-0.2],[5.1,3.7],[10.5,3.6],[13.6,77.6],[-7.9,78.5]],"nb":[[7.0,[[-9.8,-3.5],[-0.4,-4.0],[-1.6,-34.5],[-10.7,-33.9]],[]]]},"nyqueenscourthouse":{"r":[[3.2,30.9],[-3.6,30.9],[-3.6,28.6],[-14.1,28.6],[-14.1,5.7],[-12.6,5.7],[-12.6,-3.8],[-16.8,-3.8],[-16.9,17.5],[-30.5,17.5],[-30.5,-1.1],[-30.5,-21.5],[-17.0,-21.5],[-17.0,-6.8],[-12.6,-6.8],[-12.6,-9.8],[-14.6,-9.8],[-14.6,-21.8],[0.1,-21.8],[29.9,-21.8],[29.9,-3.6],[29.9,17.4],[3.2,17.4],[3.2,19.2]]},"nytower28":{"r":[[23.7,-15.8],[23.7,21.5],[13.6,21.5],[3.5,21.6],[3.7,6.0],[-28.0,5.6],[-36.2,5.5],[-35.7,-10.7],[-5.3,-9.8],[-4.9,-16.3]],"nb":[[13.0,[[-28.2,12.6],[-28.1,5.6],[-36.1,5.5],[-36.3,12.5]],[]]]},"nylouisarmstrong":{"r":[[55.1,-44.6],[3.9,-44.8],[0.2,-44.8],[-55.6,-45.0],[-55.4,27.7],[-55.3,45.1],[-38.2,45.1],[37.2,45.1],[54.7,45.1],[54.7,39.1],[55.0,-17.0],[63.0,-16.9],[63.1,-23.7],[55.0,-23.7],[55.0,-24.5],[55.0,-24.9],[55.0,-26.9],[55.0,-31.1]]},"nyterracepark":{"r":[[-23.3,31.7],[-23.9,31.1],[-24.3,30.3],[-24.4,29.9],[-26.1,10.3],[-27.1,0.1],[-25.9,-12.3],[-24.3,-30.2],[-24.0,-30.9],[-23.8,-31.3],[-23.1,-31.8],[-22.3,-32.1],[-21.9,-32.1],[22.1,-32.1],[23.0,-31.9],[23.8,-31.5],[24.4,-30.8],[24.8,-30.0],[26.6,-0.2],[24.7,29.9],[24.6,30.3],[24.2,31.1],[23.6,31.7],[22.8,32.0],[22.4,32.1],[-21.7,32.1],[-22.6,32.0]],"nb":[[3.3,[[-36.8,9.4],[-26.1,10.4],[-26.9,0.1],[-25.9,-12.1],[-37.1,-10.9]],[]]]},"nyforesthills":{"r":[[55.1,-23.0],[54.4,-23.2],[52.4,-23.7],[46.7,-25.2],[42.3,-25.3],[39.0,-25.3],[31.2,-25.5],[25.6,-23.7],[23.5,-23.0],[20.2,-22.0],[16.2,-18.0],[12.1,-14.0],[10.7,-9.3],[13.4,-8.9],[14.3,-8.8],[16.9,-8.6],[16.8,-7.8],[16.5,1.7],[16.5,2.4],[14.1,2.4],[13.2,2.4],[10.3,3.1],[11.5,8.1],[15.8,12.2],[19.8,16.0],[23.1,16.9],[25.4,17.6],[26.8,18.0],[31.2,19.0],[38.7,19.1],[46.6,19.1],[49.8,18.3],[52.1,17.7],[54.3,17.1],[54.7,17.0],[62.2,42.7],[46.7,46.6],[30.6,46.9],[6.0,39.9],[-11.7,21.5],[-18.3,-2.9],[-11.4,-27.3],[-11.2,-27.6],[-8.6,-30.2],[6.5,-45.8],[31.2,-52.2],[47.1,-52.1],[62.2,-48.3],[58.2,-34.3]],"nb":[[2.7,[[59.0,14.3],[77.0,10.5],[75.2,-15.6],[59.6,-20.2],[52.5,-20.4],[52.0,14.6]],[]]]},"nykaufman":{"r":[[30.2,18.7],[-30.2,18.7],[-30.2,-1.4],[-30.2,-16.7],[-28.5,-18.1],[-23.3,-18.9],[23.6,-18.9],[28.6,-17.8],[29.8,-17.0],[30.2,-12.7],[30.2,-3.9]]},"nysven":{"r":[[-15.0,38.9],[-21.8,15.3],[-30.6,-15.3],[-33.2,-24.4],[35.5,-24.4],[32.3,-15.0],[22.4,14.0],[11.7,45.1],[10.5,44.9],[11.6,14.3],[-3.5,13.5],[-5.0,41.2]],"p":[[0.0,7.0,[[-14.7,-13.4],[-6.8,-12.7],[2.9,-12.7],[21.0,-13.6],[32.3,-14.9],[35.3,-24.4],[-33.1,-24.4],[-30.6,-15.1]]],[0.0,7.0,[[-5.0,41.2],[-3.5,13.3],[11.5,14.3],[10.6,44.9],[11.7,45.0],[22.4,14.0],[17.1,11.4],[11.7,9.7],[6.1,8.9],[0.0,8.5],[-5.9,9.2],[-11.6,10.3],[-17.0,12.3],[-21.8,15.2],[-15.0,38.8]]],[0.0,230.0,[[-17.0,12.3],[-11.6,10.3],[-5.9,9.2],[0.0,8.5],[6.1,8.9],[11.7,9.7],[17.1,11.4],[22.4,14.0],[32.3,-14.9],[21.0,-13.6],[2.9,-12.7],[-6.8,-12.7],[-14.7,-13.4],[-30.6,-15.1],[-21.8,15.2]]]],"st":[[-5.0,7.0,[[[[-33.1,-24.4],[-15.0,38.8],[-5.0,41.2],[-3.5,13.3],[11.5,14.3],[10.6,44.9],[11.7,45.0],[35.3,-24.4]],[]]]],[7.0,230.0,[[[[-17.0,12.3],[-11.6,10.3],[0.0,8.5],[11.7,9.7],[17.1,11.4],[22.4,14.0],[32.3,-14.9],[21.0,-13.6],[2.9,-12.7],[-6.8,-12.7],[-30.6,-15.1],[-21.8,15.2]],[]]]]],"nb":[[63.0,[[10.6,44.9],[11.5,14.3],[-3.5,13.3],[-5.0,41.2]],[]]]},"nygothampoint":{"r":[[12.9,-31.9],[42.1,22.6],[36.8,22.6],[16.3,22.6],[0.8,22.6],[-27.4,22.6],[-32.7,22.6],[-32.1,8.1],[-31.0,-17.2],[-26.2,-16.9],[-25.5,-16.8],[-25.3,-21.6],[-20.0,-21.4],[-20.0,-21.9],[-19.9,-25.4],[-11.3,-26.3],[1.6,-28.6]],"p":[[0.0,9.0,[[-32.6,22.6],[-27.6,22.6],[-26.9,8.4],[-32.0,8.1]]],[0.0,9.0,[[0.7,22.7],[16.3,22.6],[7.0,5.9],[4.7,5.7],[4.8,4.3],[1.2,4.2]]],[0.0,14.0,[[-19.9,-22.0],[-10.4,-21.4],[-10.0,-23.2],[10.0,-27.4],[36.8,22.4],[42.0,22.6],[13.0,-31.9],[1.6,-28.6],[-11.3,-26.3],[-19.9,-25.3]]],[0.0,14.0,[[-27.6,22.6],[0.7,22.7],[1.2,4.2],[0.4,4.1],[0.3,8.8],[-3.9,8.7],[-3.9,9.4],[-26.9,8.4]]],[0.0,14.0,[[-32.0,8.1],[-26.9,8.4],[-26.3,-17.0],[-30.9,-17.1]]],[0.0,35.0,[[-10.4,-21.4],[2.5,-20.9],[1.2,4.2],[4.8,4.3],[4.7,5.7],[7.0,5.9],[16.3,22.6],[36.8,22.4],[10.0,-27.4],[-10.0,-23.2]]],[0.0,154.0,[[-26.9,8.4],[-3.9,9.4],[-3.9,8.7],[-11.0,8.5],[-23.8,4.9],[-25.8,-9.5],[-25.4,-16.9],[-26.3,-17.0]]],[0.0,154.0,[[-20.1,-21.5],[-13.8,-21.2],[-1.0,-17.8],[1.0,-2.6],[0.4,4.1],[1.2,4.2],[2.5,-20.9],[-19.9,-22.0]]],[0.0,185.6,[[-25.8,-9.5],[-23.8,4.9],[-11.0,8.5],[0.3,8.8],[1.0,-2.6],[-1.0,-17.8],[-13.8,-21.2],[-25.4,-21.6]]]],"st":[[-5.0,9.0,[[[[-30.9,-17.1],[-32.6,22.6],[42.0,22.6],[13.0,-31.9],[1.6,-28.6],[-11.3,-26.3],[-19.9,-25.3],[-19.9,-22.0],[-20.2,-21.4],[-25.4,-21.6],[-25.5,-16.9]],[]]]],[9.0,14.0,[[[[-25.5,-16.9],[-30.9,-17.1],[-32.0,8.1],[-26.9,8.4],[-27.6,22.6],[0.7,22.7],[1.2,4.2],[4.8,4.3],[4.7,5.7],[7.0,5.9],[16.3,22.6],[42.0,22.6],[13.0,-31.9],[1.6,-28.6],[-11.3,-26.3],[-19.9,-25.3],[-19.9,-22.0],[-20.2,-21.4],[-25.4,-21.6]],[]]]],[14.0,35.0,[[[[0.6,4.1],[4.8,4.3],[4.7,5.7],[7.0,5.9],[16.3,22.6],[36.8,22.4],[10.0,-27.4],[-10.0,-23.2],[-10.3,-21.5],[-19.9,-22.0],[-20.2,-21.4],[-25.4,-21.6],[-25.5,-16.9],[-26.3,-17.0],[-26.9,8.4],[-3.9,9.4],[-3.9,8.7],[0.3,8.8]],[]]]],[35.0,154.0,[[[[1.2,4.2],[2.5,-20.9],[-19.9,-22.0],[-20.2,-21.4],[-25.4,-21.6],[-25.5,-16.9],[-26.3,-17.0],[-26.9,8.4],[-3.9,9.4],[-3.9,8.7],[0.3,8.8],[0.6,4.1]],[]]]],[154.0,185.6,[[[[-25.8,-9.5],[-23.8,4.9],[-11.0,8.5],[0.3,8.8],[1.0,-2.6],[-1.0,-17.8],[-13.8,-21.2],[-25.4,-21.6]],[]]]]]},"ny5203center":{"r":[[35.8,-21.0],[35.7,13.3],[35.7,20.4],[-16.5,20.4],[-16.5,22.1],[-25.2,22.1],[-25.2,23.2],[-35.0,23.2],[-34.9,-21.0]]},"nyaustinnichols":{"r":[[66.5,26.9],[31.2,26.9],[-62.8,26.8],[-65.2,26.8],[-67.3,26.9],[-67.2,-13.5],[-67.2,-17.6],[-67.2,-23.1],[-46.1,-27.2],[66.5,-27.2],[66.5,14.8]]},"nyonesouthfirst":{"r":[[20.1,26.7],[-29.0,26.8],[-16.7,-10.4],[-10.7,-28.3],[-9.6,-31.6],[20.1,-31.4]],"p":[[0.0,10.2,[[20.0,26.8],[20.2,-31.3],[-9.7,-31.5],[-10.7,-28.3],[16.9,-27.8],[16.7,-9.7],[14.8,-9.9],[14.7,22.6],[-5.4,22.5],[-5.3,-10.2],[-16.8,-10.4],[-29.1,26.8]]],[0.0,80.6,[[-5.3,-10.2],[-5.2,-25.4],[14.9,-25.3],[14.8,-9.9],[16.7,-9.7],[16.9,-27.8],[-10.7,-28.3],[-16.8,-10.4]]],[0.0,133.0,[[14.8,-9.9],[14.9,-25.3],[-5.2,-25.4],[-5.3,-10.2]]],[0.0,133.0,[[14.7,22.6],[14.8,2.5],[-5.3,2.4],[-5.4,22.5]]],[80.0,133.0,[[14.8,2.5],[14.8,-9.9],[-5.3,-10.2],[-5.3,2.4]]]],"st":[[-5.0,10.2,[[[[-9.7,-31.5],[-29.1,26.8],[20.0,26.8],[20.2,-31.3]],[[[14.8,-9.9],[14.8,2.5],[-5.4,2.4],[-5.3,-10.2]]]]]],[10.2,80.6,[[[[14.7,22.6],[14.8,-9.9],[16.7,-9.7],[16.9,-27.8],[-10.7,-28.3],[-16.8,-10.4],[-5.3,-10.2],[-5.4,22.5]],[]]]],[80.6,133.0,[[[[-5.2,-25.4],[-5.4,22.5],[14.7,22.6],[14.9,-25.3]],[]]]]]},"nynewtown":{"r":[[-25.9,-21.8],[-23.7,-23.3],[-20.9,-24.1],[-16.6,-23.9],[-10.9,-21.1],[-7.8,-16.4],[-6.6,-11.0],[-7.3,-8.5],[-9.0,-4.7],[-11.7,-1.8],[-15.5,0.3],[-17.7,0.7],[-22.2,0.4],[-26.0,-1.4],[-26.1,6.7],[-22.2,4.4],[-19.4,3.8],[-15.2,4.0],[-9.8,6.8],[-6.5,11.2],[-5.5,16.9],[-5.8,19.2],[-7.5,23.0],[-10.8,26.1],[-10.7,36.2],[-7.3,40.7],[-6.5,46.3],[-6.8,48.8],[-8.6,52.6],[-10.9,54.8],[-10.9,60.6],[-19.3,60.8],[-19.3,76.4],[18.0,76.4],[18.0,60.8],[10.5,60.8],[10.6,55.6],[9.3,54.4],[7.0,50.6],[6.3,46.0],[7.4,41.6],[10.5,37.1],[10.7,26.4],[9.3,25.2],[7.3,21.4],[6.6,19.3],[6.7,14.7],[9.1,9.0],[12.8,6.0],[15.0,4.9],[19.3,4.3],[22.8,4.9],[25.1,6.0],[25.4,-1.5],[20.7,-0.1],[16.4,-0.4],[11.9,-2.5],[9.7,-4.5],[7.6,-8.3],[6.9,-12.9],[7.8,-17.4],[10.8,-21.3],[14.9,-24.0],[17.5,-24.7],[22.0,-24.4],[25.7,-23.1],[25.6,-30.0],[21.4,-28.7],[17.1,-29.1],[12.8,-31.1],[10.4,-33.2],[8.3,-37.0],[7.6,-41.6],[8.5,-45.8],[11.2,-50.0],[11.3,-62.1],[8.3,-66.7],[7.7,-71.3],[8.8,-75.7],[11.6,-79.7],[11.5,-84.8],[-10.1,-85.0],[-10.2,-79.2],[-7.4,-75.3],[-6.3,-69.9],[-6.9,-67.5],[-8.7,-63.4],[-10.4,-61.9],[-10.3,-48.8],[-8.4,-46.2],[-7.3,-40.5],[-8.0,-38.1],[-9.7,-34.3],[-12.3,-31.6],[-16.1,-29.6],[-18.4,-28.9],[-22.9,-29.2],[-26.1,-30.6]]},"nyravenswood":{"r":[[47.3,-90.0],[47.3,-87.3],[74.1,-87.3],[74.0,-12.8],[70.1,-12.8],[70.1,-9.7],[60.5,-9.7],[60.5,-12.8],[46.2,-12.8],[46.2,-13.9],[30.4,-13.9],[30.3,107.1],[6.8,107.1],[-1.2,107.1],[-1.2,116.1],[-13.7,116.1],[-13.7,114.4],[-16.9,114.4],[-16.9,117.7],[-26.8,117.7],[-26.8,114.5],[-29.8,114.4],[-29.8,117.7],[-37.9,117.7],[-37.9,114.3],[-53.3,114.2],[-53.3,106.5],[-52.4,106.5],[-52.5,52.8],[-40.8,52.7],[-40.8,-1.7],[-47.3,-1.7],[-47.2,-4.8],[-40.7,-4.9],[-40.7,-14.7],[-59.4,-14.7],[-59.4,-44.5],[-57.4,-44.5],[-57.4,-52.1],[-60.5,-52.1],[-60.5,-58.2],[-57.7,-58.2],[-53.8,-55.5],[-53.8,-67.3],[-57.7,-65.4],[-60.5,-65.4],[-60.5,-71.7],[-57.4,-71.7],[-57.4,-78.4],[-44.6,-78.4],[-44.6,-90.0],[-30.7,-90.0]],"p":[[0.0,152.0,[[25.1,15.5],[27.0,15.4],[28.3,13.7],[28.1,11.8],[26.7,10.4],[24.7,10.6],[23.3,12.1],[23.3,14.2]]],[0.0,152.0,[[24.5,81.4],[26.5,81.4],[28.0,79.9],[27.8,77.7],[26.3,76.6],[24.2,76.7],[22.9,78.3],[23.2,80.2]]],[0.0,152.0,[[36.0,-48.1],[37.4,-47.4],[38.7,-47.1],[40.3,-47.4],[41.5,-48.2],[42.4,-49.7],[42.7,-51.2],[42.3,-52.8],[41.3,-53.9],[40.0,-54.6],[38.6,-55.0],[37.1,-54.6],[35.8,-53.9],[34.9,-52.4],[34.7,-50.9],[35.0,-49.3]]]],"st":[[-5.0,152.0,[[[[36.0,-48.1],[38.7,-47.1],[40.3,-47.4],[41.5,-48.2],[42.4,-49.7],[42.7,-51.2],[42.3,-52.8],[40.0,-54.6],[38.6,-55.0],[37.1,-54.6],[35.8,-53.9],[34.9,-52.4],[34.7,-50.9],[35.0,-49.3]],[]],[[[28.3,13.7],[28.1,11.8],[26.7,10.4],[24.7,10.6],[23.3,12.1],[23.3,14.2],[25.1,15.5],[27.0,15.4]],[]],[[[28.0,79.9],[27.8,77.7],[26.3,76.6],[24.2,76.7],[22.9,78.3],[23.2,80.2],[24.5,81.4],[26.5,81.4]],[]]]]],"nb":[[9.8,[[22.7,116.1],[22.9,108.7],[17.5,108.4],[17.7,116.5]],[]],[11.8,[[6.8,116.9],[6.7,107.1],[-1.2,107.2],[-1.1,117.3]],[]]]},"nyravenswood_b":{"r":[[-0.5,2.6],[0.5,2.6],[1.5,2.2],[2.2,1.5],[2.6,0.5],[2.6,-0.5],[2.2,-1.5],[1.5,-2.2],[0.5,-2.6],[-0.5,-2.6],[-1.5,-2.2],[-2.2,-1.5],[-2.6,-0.5],[-2.6,0.5],[-2.2,1.5],[-1.5,2.2]]},"nywatchtower":{"r":[[-48.3,-1.1],[-48.3,-7.7],[-49.6,-7.7],[-49.6,-12.7],[51.0,-12.7],[51.0,-0.4],[52.1,-0.4],[52.1,9.5],[51.0,9.5],[51.0,11.5],[37.4,11.5],[37.4,9.0],[35.4,9.0],[35.4,12.9],[31.1,12.9],[31.1,11.5],[-12.2,11.5],[-12.2,14.4],[-49.6,14.4],[-49.6,9.1],[-48.3,9.0],[-48.3,2.8]]},"nywatchtower_b":{"r":[[22.0,-35.5],[21.6,14.0],[15.8,14.0],[15.8,21.9],[10.9,22.0],[6.2,22.1],[4.2,22.1],[4.1,26.4],[4.1,27.1],[4.1,41.0],[1.8,41.1],[1.8,52.4],[5.2,52.4],[6.7,47.2],[8.8,47.8],[9.9,44.7],[21.3,44.8],[21.7,44.9],[22.0,68.0],[-0.6,68.0],[-0.8,59.7],[-3.6,59.6],[-3.7,42.8],[-23.8,43.0],[-24.1,14.4],[-23.3,14.3],[-23.4,8.0],[-22.6,8.0],[-22.6,1.6],[-21.7,1.6],[-21.6,-10.9],[-20.4,-11.0],[-20.6,-18.1],[-19.2,-32.7],[-17.3,-54.2],[21.8,-53.6],[21.9,-39.4]],"nb":[[13.8,[[-3.5,68.0],[-3.7,42.7],[-23.8,43.1],[-23.6,68.4]],[]]]},"nyjacksonpark":{"r":[[28.5,-9.0],[28.5,0.4],[21.0,0.4],[21.0,9.7],[-25.0,9.7],[-25.1,-9.0]]},"nyjacksonpark_b":{"r":[[-11.2,-28.7],[18.3,-28.6],[18.3,-14.0],[8.7,-14.0],[8.7,29.7],[-2.0,29.7],[-2.0,37.4],[-11.2,37.4]]},"nyjacksonpark_c":{"r":[[9.2,-31.5],[-1.9,-31.6],[-1.9,-23.0],[-9.8,-23.1],[-9.8,28.9],[9.2,27.6]]},"nyaquarium":{"r":[[-41.1,-5.9],[-38.1,-1.4],[-35.3,0.5],[-32.4,18.0],[-27.7,15.7],[-19.4,14.7],[-10.9,17.6],[-0.9,18.3],[11.1,18.4],[23.8,15.9],[36.6,9.4],[39.9,-0.2],[39.7,-6.5],[34.2,-12.8],[25.0,-17.3],[13.8,-17.3],[-1.8,-15.9],[-13.1,-13.5],[-20.6,-10.5],[-22.2,-15.8],[-27.2,-15.5],[-30.2,-17.3],[-34.2,-17.3],[-37.8,-15.6],[-41.6,-12.6]]},"nymaimonides":{"r":[[-36.5,52.7],[-40.7,53.6],[-36.3,72.6],[-31.1,71.5],[-26.9,89.0],[-2.8,84.1],[-16.3,12.7],[-15.9,7.5],[-13.9,2.7],[-10.8,-1.9],[-6.5,-5.9],[-1.4,-8.0],[4.5,-9.0],[67.8,2.7],[77.0,-42.7],[-36.9,-42.7],[-37.0,-30.9],[-53.8,-27.6]]},"nysteinhardt_b":{"r":[[-13.0,17.7],[1.8,17.7],[6.4,13.0],[6.3,-2.0],[1.9,-6.5],[-13.3,-6.2],[-17.9,-1.5],[-17.6,13.4]],"rs":[[[13.7,16.0],[24.4,16.0],[27.6,12.9],[27.6,1.8],[24.6,-1.1],[13.4,-0.8],[10.3,2.2],[10.4,13.0]],[[-13.3,-10.4],[-2.7,-10.5],[0.6,-13.6],[0.4,-24.6],[-2.8,-27.4],[-13.4,-27.3],[-16.6,-24.2],[-16.5,-13.2]],[[-13.0,17.7],[1.8,17.7],[6.4,13.0],[6.3,-2.0],[1.9,-6.5],[-13.3,-6.2],[-17.9,-1.5],[-17.6,13.4]]],"nb":[[3.8,[[23.8,-2.4],[23.6,-6.0],[13.7,-5.8],[13.8,-2.1]],[]]]}};
const PL = {"nybkmunicipal":{"lat":40.692142,"lon":-73.9904843,"rot":-0.21664,"r":58,"dy":2.4,"dyc":1.5},"nyclocktowerdumbo":{"lat":40.7035468,"lon":-73.9902235,"rot":-0.03275,"r":57,"dy":4.9,"dyc":3.2},"nybkpoint":{"lat":40.6917846,"lon":-73.9829786,"rot":-0.0351,"r":41,"dy":1.2,"dyc":0.8},"nybkpost":{"lat":40.6955763,"lon":-73.98951,"rot":-0.05098,"r":65,"dy":5.3,"dyc":3.1},"nyempirestores":{"lat":40.7036265,"lon":-73.9919851,"rot":-0.03865,"r":53,"dy":3.6,"dyc":2.6},"nyeaglewarehouse":{"lat":40.7022694,"lon":-73.9936706,"rot":-0.36544,"r":44,"dy":7.5,"dyc":3.7},"nytransfiguration":{"lat":40.719506,"lon":-73.9533881,"rot":-0.6802,"r":18,"dy":0.6,"dyc":0.6},"nyredhookgrain":{"lat":40.6692754,"lon":-74.0064763,"rot":-0.42112,"r":84,"dy":2.0,"dyc":2.0},"nystillwell":{"lat":40.5773463,"lon":-73.9812027,"rot":0.14126,"r":86,"dy":1.2,"dyc":0.8},"nyfloydbennett":{"lat":40.5881632,"lon":-73.8969199,"rot":0.70632,"r":33,"dy":0.7,"dyc":0.6},"nysteinhardt":{"lat":40.666428,"lon":-73.9619344,"rot":0.10711,"r":92,"dy":7.1,"dyc":4.3},"nyqueenscourthouse":{"lat":40.7459037,"lon":-73.9430513,"rot":0.48282,"r":40,"dy":0.9,"dyc":0.8},"nytower28":{"lat":40.7496088,"lon":-73.9397151,"rot":-0.58274,"r":40,"dy":1.2,"dyc":1.0},"nylouisarmstrong":{"lat":40.7509907,"lon":-73.8453958,"rot":0.41096,"r":75,"dy":1.4,"dyc":1.1},"nyterracepark":{"lat":40.7445364,"lon":-73.850749,"rot":0.37477,"r":42,"dy":1.8,"dyc":1.6},"nyforesthills":{"lat":40.7196981,"lon":-73.8501815,"rot":-0.18122,"r":82,"dy":1.5,"dyc":1.2},"nykaufman":{"lat":40.7563037,"lon":-73.9239121,"rot":-0.55069,"r":39,"dy":0.8,"dyc":0.8},"nysven":{"lat":40.750262,"lon":-73.9362744,"rot":-0.36244,"r":50,"dy":1.5,"dyc":1.0},"nygothampoint":{"lat":40.7393497,"lon":-73.9612543,"rot":0.46193,"r":51,"dy":0.9,"dyc":0.8},"ny5203center":{"lat":40.7419872,"lon":-73.9595283,"rot":-0.24508,"r":45,"dy":1.7,"dyc":1.0},"nyaustinnichols":{"lat":40.7187412,"lon":-73.9645713,"rot":-0.6868,"r":75,"dy":4.3,"dyc":3.5},"nyonesouthfirst":{"lat":40.7159463,"lon":-73.9666173,"rot":-0.32559,"r":42,"dy":4.5,"dyc":3.5},"nynewtown":{"lat":40.7331659,"lon":-73.944329,"rot":0.12901,"r":89,"dy":1.0,"dyc":0.7},"nyravenswood":{"lat":40.7595366,"lon":-73.9459023,"rot":-0.54261,"r":129,"dy":4.4,"dyc":2.7},"nyravenswood_b":{"lat":40.7605299,"lon":-73.9450944,"rot":-0.28295,"r":6,"dy":1.0,"dyc":0.8},"nywatchtower":{"lat":40.7019521,"lon":-73.993869,"rot":-0.34059,"r":56,"dy":8.5,"dyc":3.4},"nywatchtower_b":{"lat":40.7018945,"lon":-73.9950048,"rot":-0.35022,"r":74,"dy":11.5,"dyc":7.5},"nyjacksonpark":{"lat":40.7484749,"lon":-73.9379419,"rot":0.44498,"r":33,"dy":1.5,"dyc":1.0},"nyjacksonpark_b":{"lat":40.7480887,"lon":-73.938475,"rot":0.43785,"r":42,"dy":1.4,"dyc":1.1},"nyjacksonpark_c":{"lat":40.7483803,"lon":-73.9372793,"rot":0.66705,"r":36,"dy":1.7,"dyc":1.1},"nyaquarium":{"lat":40.5740257,"lon":-73.9739823,"rot":0.00417,"r":46,"dy":0.7,"dyc":0.6},"nymaimonides":{"lat":40.5746263,"lon":-73.9843872,"rot":0.13197,"r":96,"dy":1.1,"dyc":0.9},"nysteinhardt_b":{"lat":40.6660146,"lon":-73.9622657,"rot":-0.65073,"r":33,"dy":2.2,"dyc":1.5}};
const place = k => SG_PLACES.push({type:k, lat:PL[k].lat, lon:PL[k].lon, rot:PL[k].rot});
// every batch material is double-sided (LTris), helpers below write triangles into colour batches
const dsS = c => typeof c === 'string' ? {c, ds:true} : Object.assign({ds:true}, c);
const lerp = (a, b, t) => a + (b - a)*t, cl01 = t => t < 0 ? 0 : t > 1 ? 1 : t;
const mkB = () => { const M = new Map(); return {
  p(col){ const k = typeof col === 'string' ? col : JSON.stringify(col); let e = M.get(k); if (!e){ e = {col, a:[]}; M.set(k, e); } return e.a; },
  flush(g){ for (const e of M.values()) if (e.a.length) LTris(g, e.a, e.col); M.clear(); } }; };
const quadP = (o, a, b, c, d) => o.push(...a, ...b, ...c, ...a, ...c, ...d);
const triP = (o, a, b, c) => o.push(...a, ...b, ...c);
function segP(o, a, b, r, n, r2){
  n = n || 4; const dx = b[0]-a[0], dy = b[1]-a[1], dz = b[2]-a[2], L = Math.hypot(dx, dy, dz); if (L < 1e-4) return;
  const d = [dx/L, dy/L, dz/L], up = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  let ux = d[1]*up[2]-d[2]*up[1], uy = d[2]*up[0]-d[0]*up[2], uz = d[0]*up[1]-d[1]*up[0]; const ul = Math.hypot(ux, uy, uz); ux /= ul; uy /= ul; uz /= ul;
  const vx = d[1]*uz-d[2]*uy, vy = d[2]*ux-d[0]*uz, vz = d[0]*uy-d[1]*ux;
  const ring = (p, rr) => { const R = []; for (let i = 0; i < n; i++){ const t = (i + 0.5)/n*TAU, c = Math.cos(t)*rr, s = Math.sin(t)*rr; R.push([p[0]+ux*c+vx*s, p[1]+uy*c+vy*s, p[2]+uz*c+vz*s]); } return R; };
  const A = ring(a, r), Bq = ring(b, r2 === undefined ? r : r2);
  for (let i = 0; i < n; i++){ const j = (i+1) % n; quadP(o, A[i], A[j], Bq[j], Bq[i]); }
}
const rotQ = (cx, cz, ry) => { const c = Math.cos(ry || 0), s = Math.sin(ry || 0); return (x, y, z) => [cx + x*c + z*s, y, cz - x*s + z*c]; };
function boxP(o, w, h, d, x, y, z, ry){
  const R = rotQ(x, z, ry), hw = w/2, hd = d/2;
  const P = [R(-hw, y, -hd), R(hw, y, -hd), R(hw, y, hd), R(-hw, y, hd), R(-hw, y+h, -hd), R(hw, y+h, -hd), R(hw, y+h, hd), R(-hw, y+h, hd)];
  for (const [a, b, c, e] of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]) quadP(o, P[a], P[b], P[c], P[e]);
}
function loftP(o, secs, cap){
  const n = secs[0].length;
  for (let s = 0; s < secs.length - 1; s++) for (let i = 0; i < n; i++){ const j = (i+1) % n; quadP(o, secs[s][i], secs[s][j], secs[s+1][j], secs[s+1][i]); }
  if (cap){ const t = secs[secs.length - 1], c = [0, 0, 0]; for (const p of t){ c[0] += p[0]/n; c[1] += p[1]/n; c[2] += p[2]/n; } for (let i = 0; i < n; i++) o.push(...c, ...t[i], ...t[(i+1) % n]); }
}
// ---- plan polygons ([x, z] points)
const area2 = P => { let s = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length]; s += a[0]*b[1] - b[0]*a[1]; } return s/2; };
const bbP = P => { let a = [1e9, 1e9, -1e9, -1e9]; for (const p of P){ a[0] = Math.min(a[0], p[0]); a[1] = Math.min(a[1], p[1]); a[2] = Math.max(a[2], p[0]); a[3] = Math.max(a[3], p[1]); } return a; };
const rectP = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const cenP = P => P.reduce((s, p) => [s[0] + p[0]/P.length, s[1] + p[1]/P.length], [0, 0]);
// offset a polygon: d > 0 insets, d < 0 grows it (mitred, mitre length clamped)
function offP(P, d){
  const n = P.length, s = area2(P) > 0 ? 1 : -1, L = [];
  for (let i = 0; i < n; i++){ const a = P[i], b = P[(i+1) % n], ex = b[0]-a[0], ez = b[1]-a[1], l = Math.hypot(ex, ez) || 1; L.push([a[0] - ez/l*s*d, a[1] + ex/l*s*d, ex, ez]); }
  const out = [];
  for (let i = 0; i < n; i++){ const p = L[(i + n - 1) % n], q = L[i], den = p[2]*q[3] - p[3]*q[2];
    if (Math.abs(den) < 1e-6){ out.push([q[0], q[1]]); continue; }
    const t = ((q[0]-p[0])*q[3] - (q[1]-p[1])*q[2])/den; let x = p[0] + p[2]*t, z = p[1] + p[3]*t;
    const ox = P[i][0], oz = P[i][1], dd = Math.hypot(x - ox, z - oz), mx = Math.abs(d)*2.5;
    if (dd > mx){ x = ox + (x - ox)/dd*mx; z = oz + (z - oz)/dd*mx; }
    out.push([x, z]); }
  return out;
}
const outN = (P, i) => { const s = area2(P) > 0 ? 1 : -1, a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], l = Math.hypot(ex, ez) || 1; return [ez/l*s, -ex/l*s]; };
const triang = P => THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []);
// clean a ring: drop near-duplicate and collinear vertices (OSM rings carry many)
function cleanP(P, tol){
  tol = tol || 0.25; let Q = P.filter((p, i) => Math.hypot(p[0] - P[(i + 1) % P.length][0], p[1] - P[(i + 1) % P.length][1]) > 0.05);
  let ch = true;
  while (ch && Q.length > 3){ ch = false;
    for (let i = 0; i < Q.length; i++){ const a = Q[(i + Q.length - 1) % Q.length], b = Q[i], c = Q[(i + 1) % Q.length];
      const ex = c[0] - a[0], ez = c[1] - a[1], L = Math.hypot(ex, ez) || 1, d = Math.abs((b[0] - a[0])*ez - (b[1] - a[1])*ex)/L;
      if (d < tol){ Q.splice(i, 1); ch = true; break; } } }
  return Q;
}
function prismP(o, P, y0, ytop, noTop){
  const f = typeof ytop === 'function' ? ytop : () => ytop;
  for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length]; quadP(o, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], f(b[0], b[1]), b[1]], [a[0], f(a[0], a[1]), a[1]]); }
  if (!noTop) for (const t of triang(P)) for (const k of t){ const p = P[k]; o.push(p[0], f(p[0], p[1]), p[1]); }
}
const flatP = (o, P, y) => { for (const t of triang(P)) for (const k of t){ const p = P[k]; o.push(p[0], y, p[1]); } };
// floor bands round a plan polygon every `step` m between y0 and y1 (vertical quads just proud of the wall)
function bandsP(o, P, y0, y1, step, bh, off, edges){
  off = off || 0.12;
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const a = P[i], b = P[(i+1) % P.length]; if (Math.hypot(b[0]-a[0], b[1]-a[1]) < 0.3) continue; const [nx, nz] = outN(P, i);
    for (let y = y0 + step; y < y1 - 0.3; y += step) quadP(o, [a[0]+nx*off, y, a[1]+nz*off], [b[0]+nx*off, y, b[1]+nz*off], [b[0]+nx*off, y+bh, b[1]+nz*off], [a[0]+nx*off, y+bh, a[1]+nz*off]);
  }
}
// vertical strips standing `off` proud of the walls, about `sp` apart, `w` wide (dep > 0: little fins of that depth)
function mullP(o, P, y0, y1, sp, w, off, edges, dep){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], L = Math.hypot(ex, ez); if (L < sp*0.6) continue;
    const [nx, nz] = outN(P, i), n = Math.max(1, Math.round(L/sp)), ux = ex/L, uz = ez/L;
    for (let k = 0; k <= n; k++){
      const t = k/n, x = a[0] + ex*t + nx*off, z = a[1] + ez*t + nz*off, p = [x - ux*w/2, z - uz*w/2], q = [x + ux*w/2, z + uz*w/2];
      if (dep){ const P2 = [[p[0], p[1]], [q[0], q[1]], [q[0] + nx*dep, q[1] + nz*dep], [p[0] + nx*dep, p[1] + nz*dep]]; prismP(o, P2, y0, y1, true); }
      else quadP(o, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]); }
  }
}
// window slots centred in bays along every edge (bay `sp`), rows every `fh`
function winsP(o, P, y0, y1, fh, sp, ww, wh, off, edges){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], L = Math.hypot(ex, ez); if (L < sp) continue;
    const [nx, nz] = outN(P, i), n = Math.floor(L/sp), ux = ex/L, uz = ez/L, s0 = (L - n*sp)/2 + sp/2;
    for (let y = y0; y + wh <= y1 + 0.01; y += fh) for (let k = 0; k < n; k++){
      const s = s0 + k*sp, x = a[0] + ux*s + nx*off, z = a[1] + uz*s + nz*off;
      quadP(o, [x - ux*ww/2, y, z - uz*ww/2], [x + ux*ww/2, y, z + uz*ww/2], [x + ux*ww/2, y + wh, z + uz*ww/2], [x - ux*ww/2, y + wh, z - uz*ww/2]); }
  }
}
// vertical window strips (piers between): one dark strip per bay from y0 to y1, `ww` wide
function stripsP(o, P, y0, y1, sp, ww, off, edges){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const a = P[i], b = P[(i+1) % P.length], ex = b[0]-a[0], ez = b[1]-a[1], L = Math.hypot(ex, ez); if (L < sp*0.9) continue;
    const [nx, nz] = outN(P, i), n = Math.max(1, Math.floor(L/sp)), ux = ex/L, uz = ez/L, s0 = (L - n*sp)/2 + sp/2;
    for (let k = 0; k < n; k++){ const s = s0 + k*sp, x = a[0] + ux*s + nx*off, z = a[1] + uz*s + nz*off;
      quadP(o, [x - ux*ww/2, y0, z - uz*ww/2], [x + ux*ww/2, y0, z + uz*ww/2], [x + ux*ww/2, y1, z + uz*ww/2], [x - ux*ww/2, y1, z - uz*ww/2]); }
  }
}
// edge frame: f(u, y, d) = point at distance u along edge i of P, height y, d proud of the wall (outwards)
function edgeF(P, i, off){
  const a = P[i], b = P[(i+1) % P.length], L = Math.hypot(b[0]-a[0], b[1]-a[1]) || 1, ux = (b[0]-a[0])/L, uz = (b[1]-a[1])/L, [nx, nz] = outN(P, i);
  off = off || 0;
  return {L, ux, uz, nx, nz, f:(u, y, d) => [a[0] + ux*u + nx*(off + (d || 0)), y, a[1] + uz*u + nz*(off + (d || 0))]};
}
const longest = P => { let bi = 0, bl = 0; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length], l = Math.hypot(b[0]-a[0], b[1]-a[1]); if (l > bl){ bl = l; bi = i; } } return bi; };
// the edge of P whose outward normal points most along (dx, dz)
const edgeTo = (P, dx, dz) => { let bi = 0, bv = -1e9; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i+1) % P.length], l = Math.hypot(b[0]-a[0], b[1]-a[1]), n = outN(P, i), v = (n[0]*dx + n[1]*dz)*Math.min(1, l/6); if (v > bv){ bv = v; bi = i; } } return bi; };
// a round-headed opening on an edge frame: rectangle to hs, semicircle above
function archP(o, F, u, y0, w, hs, d){
  const hw = w/2; quadP(o, F.f(u - hw, y0, d), F.f(u + hw, y0, d), F.f(u + hw, y0 + hs, d), F.f(u - hw, y0 + hs, d));
  for (let k = 0; k < 6; k++){ const t0 = PI*k/6, t1 = PI*(k+1)/6;
    triP(o, F.f(u, y0 + hs, d), F.f(u + Math.cos(t0)*hw, y0 + hs + Math.sin(t0)*hw, d), F.f(u + Math.cos(t1)*hw, y0 + hs + Math.sin(t1)*hw, d)); }
}
// a pointed (Gothic) opening on an edge frame
function gothP(o, F, u, y0, w, hs, d){
  const hw = w/2, ht = hw*1.25; quadP(o, F.f(u - hw, y0, d), F.f(u + hw, y0, d), F.f(u + hw, y0 + hs, d), F.f(u - hw, y0 + hs, d));
  triP(o, F.f(u - hw, y0 + hs, d), F.f(u + hw, y0 + hs, d), F.f(u, y0 + hs + ht, d));
}
// engaged / free columns along edge frame F from u0 to u1 (n columns), standing `d` proud, shafts y0..y1 with base and capital blocks
function colsP(oS, oT, F, u0, u1, n, d, y0, y1, r, seg){
  for (let k = 0; k < n; k++){ const u = n === 1 ? (u0 + u1)/2 : lerp(u0, u1, k/(n - 1)), p = F.f(u, 0, d);
    segP(oS, [p[0], y0 + r*0.5, p[2]], [p[0], y1 - r*0.6, p[2]], r, seg || 8, r*0.88);
    boxP(oT, r*2.6, r*0.5, r*2.6, p[0], y0, p[2], Math.atan2(-F.uz, F.ux)); boxP(oT, r*2.5, r*0.6, r*2.5, p[0], y1 - r*0.6, p[2], Math.atan2(-F.uz, F.ux)); }
}
// cornice: a slab grown `out` beyond P from y to y + h (top capped)
const corP = (o, P, y, h, out) => prismP(o, offP(P, -out), y, y + h);
// a roof rising from P at y0 to P inset by `ins` at y1 (hip / pyramid frustum), capped
function hipP(o, P, y0, y1, ins){ const Q = offP(P, ins); loftP(o, [P.map(p => [p[0], y0, p[1]]), Q.map(p => [p[0], y1, p[1]])], true); }
// a stepped pyramid: n steps of height dh, each inset by dIn; returns the top ring
function stepPyrP(o, P, y0, n, dh, dIn){ let Q = P; for (let i = 0; i < n; i++){ prismP(o, Q, y0 + i*dh, y0 + (i + 1)*dh); Q = offP(Q, dIn); } return Q; }
// a masonry / curtain-wall block: walls, windows, optional piers, floor bands and a coping
function blockP(B, P, y0, y1, o){
  prismP(B.p(o.wall), P, y0, y1, o.noTop);
  const wy0 = Math.max(y0, o.wy0 === undefined ? y0 : o.wy0) + (o.wd === undefined ? 1.0 : o.wd), wy1 = y1 - (o.wt === undefined ? 1.6 : o.wt);
  if (o.win && wy1 - wy0 > 2) winsP(B.p(o.win), P, wy0, wy1, o.fh, o.sp, o.ww, o.wh, 0.06, o.edges);
  if (o.strip && wy1 - wy0 > 2) stripsP(B.p(o.strip), P, wy0, wy1, o.sp, o.ww, 0.06, o.edges);
  if (o.pier) mullP(B.p(o.pier), P, Math.max(y0, o.py0 === undefined ? y0 : o.py0), y1 - (o.pt || 0.6), o.psp || o.sp, o.pw || 0.5, 0, o.edges, o.pd || 0.3);
  if (o.band) bandsP(B.p(o.band), P, Math.max(y0, o.by0 === undefined ? y0 : o.by0), y1 - 1, o.bstep || o.fh, o.bh || 0.35, o.bo || 0.08, o.edges);
  if (o.cop) corP(B.p(o.cop), P, y1 - (o.ch || 0.8), o.ch || 0.8, o.co === undefined ? 0.3 : o.co);
}
// low-poly lamp (wrought-iron lantern) on a bracket: a dark cage with a glowing core
function lanternP(B, cage, glow, p, h){ boxP(B.p(cage), 0.9, h*0.12, 0.9, p[0], p[1], p[2]); boxP(B.p(glow), 0.7, h*0.7, 0.7, p[0], p[1] + h*0.12, p[2]); boxP(B.p(cage), 1.1, h*0.1, 1.1, p[0], p[1] + h*0.82, p[2]); segP(B.p(cage), [p[0], p[1] + h*0.92, p[2]], [p[0], p[1] + h*1.2, p[2]], 0.12, 4, 0.02); }
const ring3 = (P, y) => P.map(p => [p[0], y, p[1]]);
// real neighbours the app would hide under a model's hull (their outlines share many vertices with the model's lot line):
// rebuilt plainly at their app heights / OSM part tiers so no hole opens in the street wall (FD[k].nb = [h, ring, parts])
function nbP(B, list){
  const wall = {c:'#c3bcae', m:1, fh:3.6, cw:1.8}, win = {c:'#4b5156', m:1, fh:3.6, cw:1.8}, roof = {c:'#7a7874', m:0, lk:0.2};
  for (const [h, R, parts] of list || []){
    const P = parts && parts.length ? parts : [[0, h, R]];
    for (const [b, t, Q] of P){ prismP(B.p(wall), Q, b > 1 ? b : -5, t); flatP(B.p(roof), Q, t + 0.02); if (t - b > 6) winsP(B.p(win), Q, Math.max(b, 0) + 3, t - 1, 3.6, 1.8, 1.1, 2.0, 0.05); }
  }
}
const refL = (k, e, s) => { const r = PL[k].rot, c = Math.cos(r), sn = Math.sin(r); return [e*c - s*sn, e*sn + s*c]; };
// scale a ring towards its centroid
const shrinkP = (P, k) => { const c = cenP(P); return P.map(p => [c[0] + (p[0] - c[0])*k, c[1] + (p[1] - c[1])*k]); };
// thin finial / pinnacle
const pinP = (o, x, y, z, w, h) => { loftP(o, [ring3(rectP(x - w/2, x + w/2, z - w/2, z + w/2), y), ring3(rectP(x - 0.02, x + 0.02, z - 0.02, z + 0.02), y + h)], false); };
// ---- ny50c helpers
// parts of FD[k] with top t (and base b when given), cleaned
const partsT = (D, t, b) => D.p.filter(p => Math.abs(p[1] - t) < 0.05 && (b === undefined || Math.abs(p[0] - b) < 0.05)).map(p => cleanP(p[2], 0.2));
const partT = (D, t, b) => partsT(D, t, b)[0];
// a curtain-wall block: glass walls (lit windows at night), vertical mullions every sp, floor bands every fh, coping
function curtP(B, P, y0, y1, o){
  prismP(B.p(o.gl), P, y0, y1, o.noTop);
  if (o.mul){ mullP(B.p(o.mul), P, y0, y1 - 0.3, o.sp || 1.5, o.mw || 0.1, 0.02, o.edges, o.md === undefined ? 0.15 : o.md);
    if (o.fh) bandsP(B.p(o.mul), P, y0, y1 - 0.3, o.fh, o.bh || 0.16, 0.03, o.edges); }
  if (o.cop) prismP(B.p(o.cop), offP(P, -0.12), y1 - (o.ch || 1.0), y1 + (o.cu || 0.3), true);
  if (!o.noTop && o.roof) flatP(B.p(o.roof), offP(P, 0.3), y1 + 0.03);
}
// glazed lobby band at the foot of a tower: recessed glass, piers in front
function lobbyP(B, P, y1, lob, pier, sp, rec){
  prismP(B.p(lob), offP(P, rec === undefined ? 0.8 : rec), -5, y1 + 0.1);
  if (pier) mullP(B.p(pier), offP(P, 0.3), -5, y1, sp || 6, 0.7, -0.35, null, 0.45);
}
// barrel vault along local x from x0 to x1, centred on z = zc, half-span hw, springing at ys, crown at yt (n segments), walls not included
function vaultP(o, x0, x1, zc, hw, ys, yt, n, ends){
  n = n || 12; const rise = yt - ys, pts = [];
  for (let i = 0; i <= n; i++){ const a = PI*i/n; pts.push([zc - Math.cos(a)*hw, ys + Math.sin(a)*rise]); }
  for (let i = 0; i < n; i++){ const a = pts[i], b = pts[i + 1]; quadP(o, [x0, a[1], a[0]], [x1, a[1], a[0]], [x1, b[1], b[0]], [x0, b[1], b[0]]); }
  if (ends) for (const x of [x0, x1]) for (let i = 0; i < n; i++){ const a = pts[i], b = pts[i + 1]; triP(o, [x, ys, zc], [x, a[1], a[0]], [x, b[1], b[0]]); }
}
// vertical cylinder / cone frustum (n sides) from (cx, y0, cz) radius r0 to y1 radius r1, capped top
function cylP(o, cx, cz, y0, y1, r0, r1, n, cap){
  n = n || 16; const R = (y, r) => { const a = []; for (let i = 0; i < n; i++){ const t = TAU*i/n; a.push([cx + Math.cos(t)*r, y, cz + Math.sin(t)*r]); } return a; };
  loftP(o, [R(y0, r0), R(y1, r1)], cap !== false);
}
// arc polyline in plan: centre (cx, cz), radius r, angles a0..a1 (radians, 0 = +x, pi/2 = +z), n segments
const arcP = (cx, cz, r, a0, a1, n) => { const a = []; for (let i = 0; i <= n; i++){ const t = a0 + (a1 - a0)*i/n; a.push([cx + Math.cos(t)*r, cz + Math.sin(t)*r]); } return a; };
// a rectangle in the frame of an edge: along edge i of P from u0 to u1, from the wall out to depth d (d < 0 = inwards)
function edgeRect(P, i, u0, u1, d0, d1){ const F = edgeF(P, i, 0); return [F.f(u0, 0, d0), F.f(u1, 0, d0), F.f(u1, 0, d1), F.f(u0, 0, d1)].map(p => [p[0], p[2]]); }
// plain signage panel (no letters): a flat coloured panel standing off a wall
function panelP(o, F, u, y, w, h, d){ quadP(o, F.f(u - w/2, y, d), F.f(u + w/2, y, d), F.f(u + w/2, y + h, d), F.f(u - w/2, y + h, d)); }
// clip polygon P (convex or not) to the half-plane a*x + b*z <= c (Sutherland-Hodgman, one plane)
function clipHP(P, a, b, c){
  const out = [], n = P.length;
  for (let i = 0; i < n; i++){ const p = P[i], q = P[(i + 1) % n], fp = a*p[0] + b*p[1] - c, fq = a*q[0] + b*q[1] - c;
    if (fp <= 0) out.push(p);
    if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)){ const t = fp/(fp - fq); out.push([p[0] + (q[0] - p[0])*t, p[1] + (q[1] - p[1])*t]); } }
  return out;
}
const clipX = (P, x0, x1) => clipHP(clipHP(P, -1, 0, -x0), 1, 0, x1);
const clipZ = (P, z0, z1) => clipHP(clipHP(P, 0, -1, -z0), 0, 1, z1);
// cap a ring with holes at height y
function capH(o, R, H, y){
  if (!H || !H.length) return flatP(o, R, y);
  const V = R.concat(...H), T = THREE.ShapeUtils.triangulateShape(R.map(p => new THREE.Vector2(p[0], p[1])), H.map(h => h.map(p => new THREE.Vector2(p[0], p[1]))));
  for (const t of T) for (const k of t){ const p = V[k]; o.push(p[0], y, p[1]); }
}
// draw a setback stack (FD[k].st): walls of every tier ring (and its holes), the tier caps, and the facade treatment per tier:
//   o.wall (wall material), o.win {fh, sp, ww, wh} punched windows (o.winM material), o.strip {sp, ww} window strips (o.stripM),
//   o.mul {sp, w, d, fh} curtain mullions (o.mulM), o.cop {h, out} coping per tier (o.copM), o.roof (cap material), o.y0 (lowest y),
//   o.from / o.to (tier y range to treat), o.minE (shortest edge that gets windows), o.f(tierIndex, y0, y1) -> per-tier overrides
function stackP(B, st, o){
  st.forEach(([y0, y1, rings], ti) => {
    const q = o.f ? Object.assign({}, o, o.f(ti, y0, y1) || {}) : o; if (q.skip) return;
    const ya = ti === 0 ? (q.y0 === undefined ? -5 : q.y0) : y0, wy0 = Math.max(ya, q.wy0 === undefined ? 0 : q.wy0);
    for (const [R, H] of rings){
      prismP(B.p(q.wall), R, ya, y1, true); for (const h of H) prismP(B.p(q.wall), h, ya, y1, true);
      capH(B.p(q.roof || q.wall), R, H, y1 + 0.02);
      const edges = i => { const a = R[i], b = R[(i + 1) % R.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]) >= (q.minE || 3); };
      const top = y1 - (q.cop ? q.cop.h : 0.6);
      if (top - wy0 > 2.4){
        if (q.win) winsP(B.p(q.winM), R, wy0 + (q.win.y0 || 1.0), top - 0.4, q.win.fh, q.win.sp, q.win.ww, q.win.wh, 0.06, edges);
        if (q.strip) stripsP(B.p(q.stripM), R, wy0 + (q.strip.y0 || 1.0), top - (q.strip.yt || 0.8), q.strip.sp, q.strip.ww, 0.06, edges);
        if (q.mul){ mullP(B.p(q.mulM), R, wy0, top, q.mul.sp, q.mul.w || 0.12, 0.02, edges, q.mul.d === undefined ? 0.15 : q.mul.d);
          if (q.mul.fh) bandsP(B.p(q.mulM), R, wy0, top, q.mul.fh, q.mul.bh || 0.16, 0.03, edges); }
        if (q.band) bandsP(B.p(q.bandM || q.wall), R, wy0, top, q.band.fh, q.band.bh, q.band.off || 0.09, edges);
      }
      if (q.cop) corP(B.p(q.copM), R, y1 - q.cop.h, q.cop.h, q.cop.out);
    }
  });
}
// the longest edge of P whose outward normal points along (dx, dz) within cos > mn
const edgeBy = (P, dx, dz, mn) => { let bi = -1, bl = 0; for (let i = 0; i < P.length; i++){ const n = outN(P, i), a = P[i], b = P[(i+1) % P.length], l = Math.hypot(b[0]-a[0], b[1]-a[1]); if (n[0]*dx + n[1]*dz > (mn === undefined ? 0.7 : mn) && l > bl){ bl = l; bi = i; } } return bi < 0 ? edgeTo(P, dx, dz) : bi; };
// ---- ny50d helpers
// a vertical disc (clock face, oculus) on an edge frame: centre at u, y, d proud of the wall, radius r
function discP(o, F, u, y, r, d, n){ n = n || 16; const c = F.f(u, y, d);
  for (let i = 0; i < n; i++){ const a0 = TAU*i/n, a1 = TAU*(i + 1)/n; triP(o, c, F.f(u + Math.cos(a0)*r, y + Math.sin(a0)*r, d), F.f(u + Math.cos(a1)*r, y + Math.sin(a1)*r, d)); } }
// a ring band round a disc (clock surround)
function ringBandP(o, F, u, y, r0, r1, d, n){ n = n || 16;
  for (let i = 0; i < n; i++){ const a0 = TAU*i/n, a1 = TAU*(i + 1)/n;
    quadP(o, F.f(u + Math.cos(a0)*r0, y + Math.sin(a0)*r0, d), F.f(u + Math.cos(a1)*r0, y + Math.sin(a1)*r0, d), F.f(u + Math.cos(a1)*r1, y + Math.sin(a1)*r1, d), F.f(u + Math.cos(a0)*r1, y + Math.sin(a0)*r1, d)); } }
// gable roof over the rectangle x0..x1, z0..z1 (ridge along x when alongX, else along z), eaves at y0, ridge at y0 + rh, with
// gable-end triangles; ov = eave overhang
function gableP(oR, oW, x0, x1, z0, z1, y0, rh, alongX, ov){
  ov = ov || 0;
  if (alongX){ const zc = (z0 + z1)/2, a = [x0 - ov, y0, z0 - ov], b = [x1 + ov, y0, z0 - ov], c = [x1 + ov, y0 + rh, zc], d = [x0 - ov, y0 + rh, zc], e = [x1 + ov, y0, z1 + ov], f = [x0 - ov, y0, z1 + ov];
    quadP(oR, a, b, c, d); quadP(oR, f, d, c, e); triP(oW, [x0, y0, z0], [x0, y0 + rh, zc], [x0, y0, z1]); triP(oW, [x1, y0, z0], [x1, y0, z1], [x1, y0 + rh, zc]); }
  else { const xc = (x0 + x1)/2, a = [x0 - ov, y0, z0 - ov], b = [x0 - ov, y0, z1 + ov], c = [xc, y0 + rh, z1 + ov], d = [xc, y0 + rh, z0 - ov], e = [x1 + ov, y0, z1 + ov], f = [x1 + ov, y0, z0 - ov];
    quadP(oR, a, b, c, d); quadP(oR, f, d, c, e); triP(oW, [x0, y0, z0], [xc, y0 + rh, z0], [x1, y0, z0]); triP(oW, [x0, y0, z1], [x1, y0, z1], [xc, y0 + rh, z1]); }
}
// pyramid (square or any convex ring) from ring P at y0 to an apex at (cx, y1, cz)
function pyrP(o, P, y0, y1, cx, cz){ const c = cx === undefined ? cenP(P) : [cx, cz]; for (let i = 0; i < P.length; i++){ const a = P[i], b = P[(i + 1) % P.length]; triP(o, [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y1, c[1]]); } }
// a dome (half-ellipsoid of revolution) at (cx, cz): base radius r at y0, apex at y1; n sides, m rings; ribs (optional material o2)
function domeP(o, cx, cz, y0, y1, r, n, m, o2, nr){
  n = n || 16; m = m || 6; const secs = [];
  for (let j = 0; j <= m; j++){ const t = j/m*HP, rr = Math.max(0.05, r*Math.cos(t)), y = y0 + (y1 - y0)*Math.sin(t), s = []; for (let i = 0; i < n; i++){ const a = TAU*i/n; s.push([cx + Math.cos(a)*rr, y, cz + Math.sin(a)*rr]); } secs.push(s); }
  loftP(o, secs, true);
  if (o2) for (let i = 0; i < (nr || 8); i++){ const a = TAU*i/(nr || 8); for (let j = 0; j < m; j++){ const t0 = j/m*HP, t1 = (j + 1)/m*HP;
    segP(o2, [cx + Math.cos(a)*(r*Math.cos(t0) + 0.08), y0 + (y1 - y0)*Math.sin(t0), cz + Math.sin(a)*(r*Math.cos(t0) + 0.08)], [cx + Math.cos(a)*(r*Math.cos(t1) + 0.08), y0 + (y1 - y0)*Math.sin(t1), cz + Math.sin(a)*(r*Math.cos(t1) + 0.08)], 0.14, 4); } }
}
// columns standing on a circle (cx, cz, R): n columns (pairs when pair > 0: two columns pair m apart), shafts y0..y1
function colRingP(oS, oT, cx, cz, R, n, y0, y1, r, pair, a0){
  for (let i = 0; i < n; i++){ const a = (a0 || 0) + TAU*i/n, offs = pair ? [-pair/2, pair/2] : [0];
    for (const dd of offs){ const ux = -Math.sin(a), uz = Math.cos(a), x = cx + Math.cos(a)*R + ux*dd, z = cz + Math.sin(a)*R + uz*dd;
      segP(oS, [x, y0 + r*0.5, z], [x, y1 - r*0.6, z], r, 8, r*0.88); boxP(oT, r*2.5, r*0.5, r*2.5, x, y0, z, -a); boxP(oT, r*2.4, r*0.6, r*2.4, x, y1 - r*0.6, z, -a); } }
}
// a brick / stone wall in height bands of different materials (colour gradient by height): mats = list, band height bh
function gradWallP(B, P, y0, y1, mats, bh, H){
  let y = y0; while (y < y1 - 0.01){ const yb = Math.min(y1, (Math.floor(Math.max(0, y)/bh) + 1)*bh), m = mats[Math.min(mats.length - 1, Math.floor(Math.max(0, y + 0.01)/bh))];
    prismP(B.p(m), P, y, yb, true); if (H) for (const h of H) prismP(B.p(m), h, y, yb, true); y = yb; } }
// bounding box of a ring in the local frame, as {x0, x1, z0, z1, cx, cz, w, d}
const bbO = P => { const b = bbP(P); return {x0:b[0], z0:b[1], x1:b[2], z1:b[3], cx:(b[0] + b[2])/2, cz:(b[1] + b[3])/2, w:b[2] - b[0], d:b[3] - b[1]}; };
// a church / campanile belfry stage: square shaft (w) from y0 to y1 at (cx, cz) with round-headed openings on all four faces
function belfryP(B, wallM, openM, cx, cz, w, y0, y1, nOpen, gothic){
  const P = rectP(cx - w/2, cx + w/2, cz - w/2, cz + w/2); prismP(B.p(wallM), P, y0, y1, true);
  for (let i = 0; i < 4; i++){ const F = edgeF(P, i, 0.05), n = nOpen || 1, ow = Math.min(F.L*0.8/n - 0.3, F.L*0.4);
    for (let k = 0; k < n; k++){ const u = F.L*(k + 0.5)/n; (gothic ? gothP : archP)(B.p(openM), F, u, y0 + (y1 - y0)*0.2, ow, (y1 - y0)*0.5, 0); } }
  return P;
}
// seeded per-key jitter (never Math.random)
const jit = (rng, a) => (rng() - 0.5)*2*a;
// ---- ny50f helpers
// one horizontal band round P from y to y + bh, standing `off` proud of the walls (negative = into a court), on edges(i) only
function band1(o, P, y, bh, off, edges){
  off = off === undefined ? 0.1 : off;
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue; const a = P[i], b = P[(i+1) % P.length]; if (Math.hypot(b[0]-a[0], b[1]-a[1]) < 0.3) continue;
    const [nx, nz] = outN(P, i); quadP(o, [a[0]+nx*off, y, a[1]+nz*off], [b[0]+nx*off, y, b[1]+nz*off], [b[0]+nx*off, y+bh, b[1]+nz*off], [a[0]+nx*off, y+bh, a[1]+nz*off]); }
}
// ---- ny50g helpers
// surface of revolution round (cx, cz): prof = [[r, y], ...] bottom to top, n sides; caps a closed top when the last r > 0.05
function latheP(o, cx, cz, prof, n, cap){
  n = n || 24; const secs = prof.map(([r, y]) => { const s = []; for (let i = 0; i < n; i++){ const a = TAU*i/n; s.push([cx + Math.cos(a)*r, y, cz + Math.sin(a)*r]); } return s; });
  loftP(o, secs, cap !== false && prof[prof.length - 1][0] > 0.05);
}
// a horizontal band of a lathe (rings y0..y1 only) for colour stripes: same profile function f(y) -> r
function latheBand(o, cx, cz, f, y0, y1, n, steps){ const P = []; steps = steps || 2; for (let i = 0; i <= steps; i++){ const y = lerp(y0, y1, i/steps); P.push([f(y), y]); } latheP(o, cx, cz, P, n, false); }
// a modern glass tower block: glass prism (lit windows), mullions / spandrel bands, a coping; o.gl glass, o.mul frame, o.sp, o.fh
function glassT(B, P, y0, y1, o){
  prismP(B.p(o.gl), P, y0, y1, true); flatP(B.p(o.roof || o.mul), P, y1 + 0.02);
  const edges = i => edgeF(P, i).L >= (o.minE || 2.5);
  if (o.mul) mullP(B.p(o.mul), P, y0, y1 - 0.2, o.sp || 1.5, o.mw || 0.12, 0.02, edges, o.md === undefined ? 0.12 : o.md);
  if (o.band) bandsP(B.p(o.band), P, y0, y1 - 0.2, o.fh || 3.2, o.bh || 0.35, 0.04, edges);
  if (o.cop) prismP(B.p(o.cop), offP(P, -0.1), y1 - (o.ch || 1.2), y1 + (o.cu || 0.4), true);
}
// a masonry block with punched windows (one material set): o = {wall, win, fh, sp, ww, wh, band, cop}
function masonB(B, P, y0, y1, o){ blockP(B, P, y0, y1, Object.assign({edges:i => edgeF(P, i).L >= (o.minE || 3)}, o)); }
// a rectangle in local frame from its centre (cx, cz), width w (x), depth d (z), turned ry
function rectR(cx, cz, w, d, ry){ const c = Math.cos(ry || 0), s = Math.sin(ry || 0); return [[-w/2, -d/2], [w/2, -d/2], [w/2, d/2], [-w/2, d/2]].map(([x, z]) => [cx + x*c + z*s, cz - x*s + z*c]); }
// stadium seating: a raked surface between an inner ring Pi (low, yi) and an outer ring Po (high, yo), equal vertex counts, n rows of risers
function rakeP(oS, oR, Pi, yi, Po, yo, rows){
  const n = Pi.length; rows = rows || 10;
  for (let r = 0; r < rows; r++){ const t0 = r/rows, t1 = (r + 1)/rows;
    const A = Pi.map((p, i) => [lerp(p[0], Po[i][0], t0), lerp(p[1], Po[i][1], t0)]), C = Pi.map((p, i) => [lerp(p[0], Po[i][0], t1), lerp(p[1], Po[i][1], t1)]);
    const ya = lerp(yi, yo, t0), yb = lerp(yi, yo, t1);
    for (let i = 0; i < n - 1; i++){ quadP(oR, [A[i][0], ya, A[i][1]], [A[i+1][0], ya, A[i+1][1]], [A[i+1][0], yb, A[i+1][1]], [A[i][0], yb, A[i][1]]);
      quadP(oS, [A[i][0], yb, A[i][1]], [A[i+1][0], yb, A[i+1][1]], [C[i+1][0], yb, C[i+1][1]], [C[i][0], yb, C[i][1]]); } }
}
// a polyline in plan offset sideways by d (positive = left of travel)
function sideL(L, d){ return L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [p[0] - dz/l*d, p[1] + dx/l*d]; }); }
// lattice mast / light tower: four legs with x bracing from y0 to y1, square base w0 tapering to w1
function latticeP(o, cx, cz, y0, y1, w0, w1, n, r){
  const C = (y, w) => [[cx - w/2, y, cz - w/2], [cx + w/2, y, cz - w/2], [cx + w/2, y, cz + w/2], [cx - w/2, y, cz + w/2]];
  const A = C(y0, w0), Bq = C(y1, w1); for (let i = 0; i < 4; i++) segP(o, A[i], Bq[i], r, 4);
  for (let k = 0; k < n; k++){ const t0 = k/n, t1 = (k + 1)/n, y0k = lerp(y0, y1, t0), y1k = lerp(y0, y1, t1), P0 = C(y0k, lerp(w0, w1, t0)), P1 = C(y1k, lerp(w0, w1, t1));
    for (let i = 0; i < 4; i++){ const j = (i + 1) % 4; segP(o, P0[i], P1[j], r*0.6, 3); segP(o, P0[j], P1[i], r*0.6, 3); } }
}
// ---- paired punched windows along every edge of P: bays of `bay` m, two windows `ww` wide `gap` apart, rows every fh from y0 to y1
function pairWinP(o, P, y0, y1, fh, bay, ww, wh, gap, edges){
  for (let i = 0; i < P.length; i++){ if (edges && !edges(i)) continue;
    const F = edgeF(P, i, 0.06); if (F.L < bay*0.9) continue; const n = Math.floor(F.L/bay), s0 = (F.L - n*bay)/2 + bay/2;
    for (let y = y0; y + wh <= y1 + 0.01; y += fh) for (let k = 0; k < n; k++) for (const sg of [-1, 1]){ const u = s0 + k*bay + sg*(gap + ww)/2;
      quadP(o, F.f(u - ww/2, y, 0), F.f(u + ww/2, y, 0), F.f(u + ww/2, y + wh, 0), F.f(u - ww/2, y + wh, 0)); } }
}
// modillion row under a cornice: little blocks every sp round P at height y
function modP(o, P, y, sp, out){ for (let i = 0; i < P.length; i++){ const F = edgeF(P, i, 0); if (F.L < sp) continue; const n = Math.floor(F.L/sp);
  for (let k = 0; k <= n; k++){ const p = F.f(k*F.L/n, y, out*0.5); boxP(o, 0.35, 0.45, out, p[0], y, p[2], Math.atan2(-F.uz, F.ux)); } } }

// ===== Justice Ruth Bader Ginsburg Municipal Building (the Brooklyn Municipal Building), 210 Joralemon Street (McKenzie, Voorhees &
// Gmelin, 1923-26; Borough Hall Skyscraper Historic District, LPC LP-2449): Neo-Classical, 14 storeys, limestone on a granite base
// (LPC). "Recessed central tower flanked by shorter projecting wings; rusticated limestone base with Tuscan-order colonnade in front of
// main entrance; rusticated piers; paired window openings; modillioned cornice; hipped copper-clad roofs; cupola" (LPC); bronze
// entrance enframement and subway entrances inside the colonnade; the colonnade carries a raised parapet over its central bays (LPC
// history). Footprint = the OSM outline w245113449 (Joralemon Street front straight along z = -24.2, Court Street on the slanted west
// side). Estimates (no published height; OSM 71.3 m unverified): ground storey 6 m, upper storeys 3.9 m, wings 12 storeys (49 m, from
// photos), tower 14 storeys (57.5 m) + hipped roof + cupola to the OSM 71.3 m; the 12 Tuscan columns (photos), the colonnade depth
// 6 m, the rear blocks at base height (dark low roofs in aerial photos). Night: floodlit limestone, lit office windows.
// Frame: rot -12.4 deg; -z = Joralemon Street (north), -x = Court Street (west), +z = the rear driveway (Livingston Street).
LANDMARKS.nybkmunicipal = {zh:'布鲁克林市政大楼', en:'Brooklyn Municipal Building', cat:'old', r:PL.nybkmunicipal.r, h:71.3,
  lt:{m:0, c:'#ffe3bc', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nybkmunicipal, Y0 = -PL.nybkmunicipal.dy - 5;
  const lime = {c:'#cfc6b2', m:0, lk:0.55}, lime2 = {c:'#c2b8a2', m:0, lk:0.5}, gran = {c:'#9c968c', m:0, lk:0.4}, cop = {c:'#6f9c8c', m:0, lk:0.3};
  const win = {c:'#353d45', m:1, fh:3.9, cw:1.4}, bron = {c:'#4a3c2c', glow:'#ffd9a0', gk:0.35}, roofF = {c:'#77736b', m:0, lk:0.2};
  const R0 = cleanP(D.r, 0.2), ZF = -24.2, XA = -16, XB = 19, ZC = -18.2, YB = 15.5, YW = 49, YT = 57.5;
  const fl = n => n <= 1 ? 0 : 6 + (n - 2)*3.9;
  // base mass (3 storeys of rusticated limestone over a granite water table) round the whole lot, the colonnade bay cut out of the front
  const iF = R0.findIndex((p, i) => Math.abs(p[1] - ZF) < 0.3 && Math.abs(R0[(i + 1) % R0.length][1] - ZF) < 0.3);
  const PB = R0.slice(0, iF + 1).concat([[XA, ZF], [XA, ZC], [XB, ZC], [XB, ZF]], R0.slice(iF + 1));
  prismP(B.p(gran), offP(PB, -0.15), Y0, 1.0, true); prismP(B.p(lime2), PB, 1.0, YB, true); flatP(B.p(roofF), PB, YB + 0.02);
  bandsP(B.p(lime), PB, 1.0, YB - 1.2, 0.85, 0.12, 0.05, i => edgeF(PB, i).L > 2);
  corP(B.p(lime), PB, YB - 0.9, 0.9, 0.45);
  winsP(B.p(win), PB, 1.3, 4.9, 30, 5.2, 2.8, 3.4, 0.08, i => edgeF(PB, i).L > 8);
  pairWinP(B.p(win), PB, 7.4, YB - 1.4, 3.9, 5.2, 1.15, 2.1, 0.45, i => edgeF(PB, i).L > 8);
  // the wings (12 storeys, paired windows, rusticated corner piers, modillioned cornice, hipped copper roofs)
  const wings = [clipZ(clipX(R0, -60, XA), ZF - 1, 15.4), clipZ(clipX(R0, XB, 60), ZF - 1, 14.8)].map(P => cleanP(P, 0.2));
  for (const W of wings){
    prismP(B.p(lime), W, YB, YW, true);
    pairWinP(B.p(win), W, YB + 1.2, YW - 1.6, 3.9, 5.2, 1.15, 2.1, 0.45, i => edgeF(W, i).L > 6);
    for (let i = 0; i < W.length; i++){ const F = edgeF(W, i, 0); if (F.L < 6) continue;
      for (const u of [1.2, F.L - 1.2]) for (let y = YB; y < YW - 1; y += 0.9){ const p = F.f(u, y, 0.12); boxP(B.p(lime2), 2.4, 0.78, 0.25, p[0], y, p[2], Math.atan2(-F.uz, F.ux)); } }
    corP(B.p(lime), W, YW - 0.2, 1.1, 0.9); modP(B.p(lime2), W, YW - 0.65, 1.2, 0.8);
    const b = bbO(W); hipP(B.p(cop), offP(W, -0.6), YW + 0.9, YW + 7.5, Math.min(b.w, b.d)*0.42);
  }
  // the recessed central tower (14 storeys), its hipped copper roof and cupola
  const T = rectP(XA + 2, XB - 2, ZC + 2.6, 23.1), tb = bbO(T);
  prismP(B.p(lime), T, YB, YT, true);
  pairWinP(B.p(win), T, YB + 1.2, YT - 1.6, 3.9, 5.0, 1.15, 2.1, 0.45, null);
  bandsP(B.p(lime2), T, YB, YT - 1, 7.8, 0.3, 0.06, null);
  // bronze balconettes in three bays of the central front (third and fourth storeys above the colonnade)
  for (const u of [0.3, 0.5, 0.7]){ const F = edgeF(T, 0, 0); const p = F.f(F.L*u, 0, 0.5); boxP(B.p(bron), 3.6, 0.9, 0.7, p[0], YB + 4.4, p[2], 0); }
  corP(B.p(lime), T, YT - 0.2, 1.2, 1.0); modP(B.p(lime2), T, YT - 0.7, 1.2, 0.9);
  hipP(B.p(cop), offP(T, -0.7), YT + 1.0, 65.0, Math.min(tb.w, tb.d)*0.36);
  const cx = tb.cx, cz = tb.cz, CQ = offP(T, Math.min(tb.w, tb.d)*0.36 - 0.7);
  flatP(B.p(cop), CQ, 65.02);
  // cupola: an octagonal limestone drum with round-headed openings, a copper dome and finial (OSM top 71.3 m)
  const oct = []; for (let i = 0; i < 8; i++){ const a = TAU*(i + 0.5)/8; oct.push([cx + Math.cos(a)*2.6, cz + Math.sin(a)*2.6]); }
  prismP(B.p(lime), oct, 65.0, 68.4); corP(B.p(lime), oct, 68.2, 0.4, 0.25);
  for (let i = 0; i < 8; i++){ const F = edgeF(oct, i, 0.04); archP(B.p(win), F, F.L/2, 65.7, 1.0, 1.4, 0); }
  domeP(B.p(cop), cx, cz, 68.6, 70.6, 2.5, 12, 4); segP(B.p(cop), [cx, 70.5, cz], [cx, 71.3, cz], 0.12, 4, 0.03);
  // the Tuscan colonnade in front of the main entrance: 12 columns, a plain entablature (no lettering), the raised central parapet
  const FC = {L:XB - XA, ux:1, uz:0, nx:0, nz:-1, f:(u, y, d) => [XA + u, y, ZF + 1.0 - (d || 0)]};
  colsP(B.p(lime), B.p(lime2), FC, 1.4, XB - XA - 1.4, 12, 0, 0.6, 12.6, 0.78, 12);
  prismP(B.p(lime), rectP(XA, XB, ZF - 0.2, ZC), 12.6, YB - 0.3, false); corP(B.p(lime), rectP(XA, XB, ZF - 0.2, ZC), YB - 0.6, 0.6, 0.35);
  prismP(B.p(lime), rectP(XA + 9, XB - 9, ZF - 0.1, ZF + 1.6), YB, YB + 1.6, false);
  flatP(B.p(lime2), rectP(XA, XB, ZF - 0.2, ZC), 12.58);
  prismP(B.p(gran), rectP(XA, XB, ZF - 0.4, ZC), -1, 0.6, false);
  // the bronze entrance enframement (lit at night) and the plain piers of the recessed wall
  quadP(B.p(bron), [XA + 6, 0.6, ZC - 0.1], [XB - 6, 0.6, ZC - 0.1], [XB - 6, 11.2, ZC - 0.1], [XA + 6, 11.2, ZC - 0.1]);
  mullP(B.p(lime2), rectP(XA + 6, XB - 6, ZC - 0.3, ZC - 0.1), 0.6, 11.2, 3.8, 0.5, 0, i => i === 0, 0.25);
  B.flush(g);
  return g; }};
place('nybkmunicipal');

// ===== Clock Tower Building, 1 Main Street, DUMBO (William Higginson, Turner Construction builder, 1914, for Robert Gair; DUMBO Historic
// District, LPC LP-2279): Industrial Neo-Classical reinforced concrete factory, 12 and 16 storeys, "the tallest reinforced concrete
// building in the world" when built. Eleven bays on Main Street, six on Plymouth Street, seven on Water Street; wide segmental-arch
// openings on the ground floor; concrete poured in imitation of rusticated stone on the lower two storeys, a cornice above the second
// storey; the facade reads as a series of eleven-storey segmental arches with three windows per wide bay and incised spandrels;
// segmental-arch windows on the 11th storey; a modest cornice above the 11th and a bolder one above the 12th, brackets either side of
// the tower; "four-story, free-standing, central tower with round arches at the fifteenth story on all four facades; four restored
// round clock faces set into ornate foliate frames on sixteen; hip roof on tower"; E-shaped eastern elevation; a two-storey power-house
// extension on Water Street and a one-storey extension on Plymouth Street (LPC). 216 ft (66 m), 16 floors (city list).
// Footprint = OSM w250402641. From the aerial photo (ESRI imagery): the 12-storey mass spans x -21.3..9.7 with three short branches to
// x 13.5..14.3 (the E), the tower roof is an 18 m square flush with Main Street (z -11..7) and carries a small glass lantern; the east
// strip x 13..24 is low (annex). Estimates: storey heights (5.4 / 4.6 / 4.0 m: 66 m at the 16th-storey cornice), the hip roof (6 m,
// photo proportions) and the lantern (modern, 2.5 m), the annex at two storeys. Clock faces: plain dials with hands, no numerals.
// Night: lit windows, the clock dials glowing, a warm wash on the tower.
// Frame: rot -1.9 deg; -x = Main Street (west, toward the river), -z = Plymouth Street (north), +z = Water Street.
LANDMARKS.nyclocktowerdumbo = {zh:'丹波钟楼大楼', en:'Clock Tower Building', cat:'old', r:PL.nyclocktowerdumbo.r, h:75,
  lt:{m:1, c:'#ffe6c4', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyclocktowerdumbo, Y0 = -PL.nyclocktowerdumbo.dy - 5;
  const conc = {c:'#ddd7c8', m:0, lk:0.55}, conc2 = {c:'#cec7b5', m:0, lk:0.5}, roofF = {c:'#7a766f', m:0, lk:0.2}, roofT = {c:'#5a3f30', m:0, lk:0.3};
  const win = {c:'#3a4148', m:1, fh:4.0, cw:1.5}, lob = {c:'#3a3633', glow:'#ffdcae', gk:0.4}, frame = {c:'#8fb9ad', m:0, lk:0.4};
  const dial = {c:'#f2efe6', glow:'#fff4d8', gk:0.55}, hand = {c:'#23272b'}, glass = {c:'#5d7480', m:1, fh:2.5, cw:1.2}, rail = {c:'#2e3236'};
  const XW = -21.3, XE = 9.7, ZN = -32.2, ZS = 30.2, Y2 = 10.0, Y11 = 46.0, Y12 = 50.0, YT = 66.0;
  // the low annex along the east (power house / extensions): two storeys
  const ann = [rectP(XE, 24.1, -17.5, 16.9), rectP(XE, 20.8, 16.9, ZS)];
  for (const P of ann){ prismP(B.p(conc2), P, Y0, 9.6, true); flatP(B.p(roofF), P, 9.62); corP(B.p(conc), P, 9.0, 0.6, 0.25);
    winsP(B.p(lob), P, 1.0, 4.4, 10, 6.5, 4.6, 3.4, 0.06, i => edgeF(P, i).L > 6 && outN(P, i)[0] > 0.5); }
  // the 12-storey E-shaped mass: main block + the three short eastern branches
  const M = rectP(XW, XE, ZN, ZS), BR = [rectP(XE - 0.5, 14.3, ZN, -21.8), rectP(XE - 0.5, 13.5, -7.2, -0.3), rectP(XE - 0.5, 14.0, 19.5, ZS)];
  for (const P of [M].concat(BR)){ prismP(B.p(conc), P, Y0, Y12, true); flatP(B.p(roofF), P, Y12 + 0.02); }
  // lower two storeys: rusticated concrete (bands), wide segmental-arch openings on the ground floor, cornice over the second storey
  bandsP(B.p(conc2), M, 0.5, Y2 - 0.8, 0.75, 0.1, 0.06, null);
  for (let i = 0; i < 4; i++){ const F = edgeF(M, i, 0.08), n = i % 2 === 0 ? (i === 0 ? 6 : 7) : 11, bw = F.L/n;
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*bw; archP(B.p(lob), F, u, 0.4, bw*0.62, 3.2, 0); archP(B.p(win), F, u, 5.9, bw*0.62, 1.9, 0); } }
  corP(B.p(conc), M, Y2 - 0.5, 0.7, 0.45);
  // storeys 3-11: wide bays of three windows between plain piers, incised spandrels, joined at the 11th storey by segmental arches
  for (let i = 0; i < 4; i++){ const F = edgeF(M, i, 0.07), n = i % 2 === 0 ? (i === 0 ? 6 : 7) : 11, bw = F.L/n;
    if (i === 1) continue;                                 // east: E branches carry their own windows below
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*bw, narrow = i === 3 && k === 5, ww = narrow ? bw*0.4 : bw*0.74, nw = narrow ? 1 : 3;
      for (let fl = 0; fl < 9; fl++){ const y = Y2 + fl*4.0 + 0.9;
        for (let j = 0; j < nw; j++){ const uu = u - ww/2 + ww*(j + 0.5)/nw; quadP(B.p(win), F.f(uu - ww/nw*0.42, y, 0), F.f(uu + ww/nw*0.42, y, 0), F.f(uu + ww/nw*0.42, y + 2.5, 0), F.f(uu - ww/nw*0.42, y + 2.5, 0)); } }
      // segmental arch head of the bay at the 11th storey
      for (let j = 0; j < 6; j++){ const a0 = PI*j/6, a1 = PI*(j + 1)/6, hw = ww/2, ys = Y11 - 3.6;
        triP(B.p(win), F.f(u, ys, 0), F.f(u + Math.cos(a0)*hw, ys + Math.sin(a0)*1.6, 0), F.f(u + Math.cos(a1)*hw, ys + Math.sin(a1)*1.6, 0)); }
      quadP(B.p(win), F.f(u - ww/2, Y11 - 3.6 - 2.6, 0), F.f(u + ww/2, Y11 - 3.6 - 2.6, 0), F.f(u + ww/2, Y11 - 3.6, 0), F.f(u - ww/2, Y11 - 3.6, 0)); }
    mullP(B.p(conc2), [F.f(0, 0, -0.07), F.f(F.L, 0, -0.07)].map(p => [p[0], p[2]]).concat([F.f(F.L, 0, -2, ), F.f(0, 0, -2)].map(p => [p[0], p[2]])), Y2, Y11 - 0.6, bw, 0.9, 0, j => j === 0, 0.28);
    // 12th storey: square windows over the modest cornice
    winsP(B.p(win), [F.f(0, 0, -0.07), F.f(F.L, 0, -0.07), F.f(F.L, 0, -2), F.f(0, 0, -2)].map(p => [p[0], p[2]]), Y11 + 0.8, Y12 - 0.9, 4, bw/3, bw/3*0.7, 2.0, 0.07, j => j === 0); }
  // east: the branches' windows (five / three per opening) and plain court walls
  for (const P of BR) winsP(B.p(win), P, Y2 + 0.9, Y12 - 1.4, 4.0, 1.4, 1.0, 2.4, 0.06, i => outN(P, i)[0] > 0.5);
  winsP(B.p(win), M, Y2 + 0.9, Y12 - 1.4, 4.0, 3.0, 1.6, 2.4, 0.06, i => outN(M, i)[0] > 0.5);
  corP(B.p(conc), M, Y11 - 0.2, 0.4, 0.3); corP(B.p(conc), M, Y12 - 0.3, 1.0, 0.95);
  for (const P of BR) corP(B.p(conc), P, Y12 - 0.3, 1.0, 0.6);
  // the clock tower: 18 m square flush with Main Street, storeys 13-16 (rectangular windows, round arches on 15, clocks on 16)
  const T = rectP(XW, XW + 18, -11, 7), tb = bbO(T), tc = [tb.cx, tb.cz];
  prismP(B.p(conc), T, Y12, YT, true);
  for (const z of [-11, 7]){ const p = [XW + 0.1, Y12 - 1.4, z + (z < 0 ? -1.4 : 1.4)]; boxP(B.p(conc2), 0.9, 1.6, 0.7, p[0] - 0.3, p[1], p[2]); }   // cornice brackets
  // raised roundels flanking the tower on the Main Street front (12th storey)
  { const FW = {f:(u, y, d) => [XW - 0.05 - (d || 0), y, u]}; for (const z of [-15.2, 11.2]){ ringBandP(B.p(conc2), FW, z, Y11 + 2.0, 0.9, 1.25, 0.1, 14); discP(B.p(conc), FW, z, Y11 + 2.0, 0.9, 0.16, 14); } }
  for (let i = 0; i < 4; i++){ const F = edgeF(T, i, 0.06);
    for (const yy of [Y12 + 0.9, Y12 + 4.9]) for (const u of [3.2, 6.6, F.L - 6.6, F.L - 3.2]) quadP(B.p(win), F.f(u - 0.8, yy, 0), F.f(u + 0.8, yy, 0), F.f(u + 0.8, yy + 2.4, 0), F.f(u - 0.8, yy + 2.4, 0));
    [[2.9, 2.0], [6.2, 1.2], [9, 2.2], [11.8, 1.2], [15.1, 2.0]].forEach(([u, w]) => archP(B.p(win), F, u, Y12 + 8.6, w, 1.8, 0));
    band1(B.p(conc2), T, Y12 + 8.0, 0.35, 0.12, j => j === i);
    // roundels flanking, the clock face in its foliate frame, small windows either side
    const cy = YT - 2.3; ringBandP(B.p(frame), F, F.L/2, cy, 2.25, 2.85, 0.12, 24); discP(B.p(dial), F, F.L/2, cy, 2.25, 0.1, 24);
    quadP(B.p(hand), F.f(F.L/2 - 0.08, cy, 0.16), F.f(F.L/2 + 0.08, cy, 0.16), F.f(F.L/2 + 0.08, cy + 1.7, 0.16), F.f(F.L/2 - 0.08, cy + 1.7, 0.16));
    quadP(B.p(hand), F.f(F.L/2, cy - 0.08, 0.17), F.f(F.L/2 + 1.25, cy - 0.5, 0.17), F.f(F.L/2 + 1.25, cy - 0.34, 0.17), F.f(F.L/2, cy + 0.08, 0.17));
    for (const u of [3.4, F.L - 3.4]) quadP(B.p(win), F.f(u - 0.8, cy - 1.0, 0), F.f(u + 0.8, cy - 1.0, 0), F.f(u + 0.8, cy + 1.2, 0), F.f(u - 0.8, cy + 1.2, 0)); }
  corP(B.p(conc), T, YT - 0.5, 0.7, 0.55);
  // hip roof (dark brown) with small dormers, the modern glass lantern and railing on top
  const RT = offP(T, -0.5); hipP(B.p(roofT), RT, YT + 0.2, YT + 6.0, 5.3); const L = offP(T, 5.8);
  flatP(B.p(roofT), L, YT + 6.02);
  for (let i = 0; i < 4; i++){ const F = edgeF(RT, i, 0); for (const u of [F.L*0.33, F.L*0.67]){ const p = F.f(u, 0, -1.6); boxP(B.p(roofT), 1.4, 1.2, 1.2, p[0], YT + 1.6, p[2], Math.atan2(-F.uz, F.ux)); const q = F.f(u, 0, -1.0); boxP(B.p(win), 0.9, 0.7, 0.1, q[0], YT + 1.85, q[2], Math.atan2(-F.uz, F.ux)); } }
  prismP(B.p(glass), offP(L, 0.4), YT + 6.0, YT + 8.4, true); flatP(B.p(rail), offP(L, 0.4), YT + 8.42);
  prismP(B.p(rail), offP(L, 0.2), YT + 8.4, YT + 9.0, true);
  nbP(B, D.nb); B.flush(g);
  return g; }};
place('nyclocktowerdumbo');

// ===== Newtown Creek Wastewater Treatment Plant: the digester eggs (Polshek Partnership / Ennead Architects with Greeley and Hansen,
// Hazen and Sawyer, Malcolm Pirnie; in service since 2010): "eight metallic digester eggs, which are 140 feet (43 meters) tall and
// dramatically illuminated with blue light at night" (enwiki); clad in stainless steel, diameters of 84 ft, "crowned and linked" by
// steel-and-glass aerial walkways and turrets (Metals in Construction, 2008).
// Positions: the plant polygon (210 000 m2) is far too big for one model, so the key is anchored on the digester complex instead: the
// app building w1310654034 (the 8 m base the tanks stand in). OSM maps ten round tanks here (building=storage_tank, content=sewage,
// D 24.6-24.8 m, w447214686 / w447214776 / w447215044-51). The ESRI aerial photo shows which ten are which: eight eggs in two 2 x 2
// blocks, each block crowned by a ring of four glass walkways joining the egg-top turrets, and in the middle row two flat-roofed
// cylindrical tanks (w447215050, w447215051). Egg and tank centres = the OSM tank centroids; radius = the OSM ring (12.3 m).
// Estimates: the egg profile (widest at about a third of the height, from photos), the top at 43 m above grade (enwiki height taken
// as above grade), walkway section 3 x 3.4 m at the egg tops, the two flat tanks 12 m, the base at its app height 8 m, a support
// shaft under the middle of each north-south walkway. Night: the blue wash on the eggs (enwiki), white-lit walkways.
// Frame: rot +7.4 deg; -z = north (Newtown Creek side), +x = east.
const NT_EGG = [[-18.93, 45.53], [18.87, 46.47], [-18.05, 16.13], [18.94, 16.85], [-19.94, -41.32], [20.08, -41.16], [-18.9, -70.58], [20.17, -70.74]];
const NT_FLAT = [[-19.25, -11.66], [19.38, -12.39]];
LANDMARKS.nynewtown = {zh:'纽敦溪污水处理厂（消化蛋）', en:'Newtown Creek Digester Eggs', cat:'new', r:PL.nynewtown.r, h:46.5,
  lt:{m:0, c:'#4a74ff', k:1.15, e:0.75, anim:'none'}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nynewtown, Y0 = -PL.nynewtown.dy - 5;
  const steel = {c:'#c8cfd3', m:0, lk:1.15}, conc = {c:'#cfcfca', m:0, lk:0.45, lc:'#fff1dc'}, roofF = {c:'#8a8a86', m:0, lk:0.15};
  const frame = {c:'#4f8577', m:0, lk:0.25, lc:'#ffffff'}, glass = {c:'#8fb0aa', glow:'#e6f0ff', gk:0.32}, tank = {c:'#d9d9d4', m:0, lk:0.35, lc:'#fff1dc'};
  // the base the tanks stand in (app height 8 m)
  const R0 = cleanP(D.r, 0.15); prismP(B.p(conc), R0, Y0, 8.0, true); flatP(B.p(roofF), R0, 8.02); corP(B.p(conc), R0, 7.4, 0.6, 0.15);
  winsP(B.p({c:'#3c4247', m:1, fh:4, cw:1.6}), R0, 1.2, 6.8, 4.0, 4.0, 2.2, 1.6, 0.05, i => edgeF(R0, i).L > 6);
  // the eggs: stainless-steel surfaces of revolution with vertical seams
  const prof = [[5.6, 0], [8.6, 4], [11.2, 9], [12.3, 14], [12.1, 19], [11.0, 24], [9.2, 29], [6.8, 34], [4.6, 38], [3.0, 41], [2.2, 42.2]];
  const rAt = y => { for (let i = 0; i < prof.length - 1; i++){ const a = prof[i], b = prof[i + 1]; if (y <= b[1]) return lerp(a[0], b[0], (y - a[1])/(b[1] - a[1])); } return 2.2; };
  for (const [x, z] of NT_EGG){
    latheP(B.p(steel), x, z, prof, 28, false);
    for (let k = 0; k < 14; k++){ const a = TAU*k/14, c = Math.cos(a), s = Math.sin(a), P = [];
      for (let y = 2; y <= 40; y += 4) P.push([x + c*(rAt(y) + 0.06), y, z + s*(rAt(y) + 0.06)]);
      for (let i = 0; i < P.length - 1; i++) segP(B.p(frame), P[i], P[i + 1], 0.07, 3); }
    // the glass turret on the crown, its steel cap and vent
    const oct = []; for (let i = 0; i < 8; i++){ const a = TAU*(i + 0.5)/8; oct.push([x + Math.cos(a)*3.3, z + Math.sin(a)*3.3]); }
    prismP(B.p(glass), oct, 40.6, 44.6, true); prismP(B.p(frame), offP(oct, -0.15), 44.6, 45.3); prismP(B.p(frame), offP(oct, -0.1), 40.2, 40.8, true);
    mullP(B.p(frame), oct, 40.8, 44.6, 100, 0.15, 0.02, null, 0.1);
    segP(B.p(steel), [x, 45.3, z], [x, 46.5, z], 0.28, 6, 0.28);
  }
  // the aerial walkways: a ring of four per block (east-west at each egg row, north-south along each column), glass with steel frames
  const walk = (a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ux = dx/L, uz = dz/L, nx = -uz, nz = ux, w = 1.5;
    const s0 = 3.1, s1 = L - 3.1, P = [[a[0] + ux*s0 + nx*w, a[1] + uz*s0 + nz*w], [a[0] + ux*s1 + nx*w, a[1] + uz*s1 + nz*w], [a[0] + ux*s1 - nx*w, a[1] + uz*s1 - nz*w], [a[0] + ux*s0 - nx*w, a[1] + uz*s0 - nz*w]];
    prismP(B.p(glass), P, 41.0, 44.2, true); prismP(B.p(frame), offP(P, -0.12), 44.2, 44.7); prismP(B.p(frame), offP(P, -0.12), 40.4, 41.0, true);
    mullP(B.p(frame), P, 41.0, 44.2, 2.4, 0.14, 0.03, i => i % 2 === 0, 0.12);
    for (const sg of [1, -1]) for (let k = 0; k < Math.floor((s1 - s0)/2.4); k++){ const t0 = s0 + k*2.4, t1 = t0 + 2.4, o = sg*(w + 0.05);
      segP(B.p(frame), [a[0] + ux*t0 + nx*o, 41.0, a[1] + uz*t0 + nz*o], [a[0] + ux*t1 + nx*o, 44.2, a[1] + uz*t1 + nz*o], 0.07, 3); } };
  for (const blk of [[0, 1, 2, 3], [4, 5, 6, 7]]){ const [p, q, r, s] = blk.map(i => NT_EGG[i]);
    walk(p, q); walk(r, s); walk(p, r); walk(q, s);
    for (const [a, b] of [[p, r], [q, s]]){ const mx = (a[0] + b[0])/2, mz = (a[1] + b[1])/2; prismP(B.p(conc), rectR(mx, mz, 3.6, 3.6, 0), 8, 40.4); } }
  // the two flat-roofed cylindrical tanks of the middle row
  for (const [x, z] of NT_FLAT){ latheP(B.p(tank), x, z, [[12.3, 0], [12.3, 12.0], [11.9, 12.6], [6, 13.6], [0.01, 13.9]], 28, false);
    for (let k = 0; k < 20; k++){ const a = TAU*k/20; segP(B.p(roofF), [x + Math.cos(a)*12.36, 8, z + Math.sin(a)*12.36], [x + Math.cos(a)*12.36, 12, z + Math.sin(a)*12.36], 0.06, 3); } }
  B.flush(g);
  return g; }};
place('nynewtown');

// ===== Ravenswood Generating Station, Vernon Boulevard, Long Island City: "three 499-foot-tall (152 m) smokestacks and one
// 400-foot-tall (120 m) smokestack" (enwiki); the four red-and-white stacks still stand (Urban Omnibus, Nov 2025). Two keys:
// nyravenswood = the main hall (OSM w280642174, app height 52.6 m) with the three 152 m stacks standing in it (OSM man_made=chimney
// building:parts w351669970-72, 152 m); nyravenswood_b (label:false) = the standalone shorter stack w351669969 at the north (OSM height
// 122 m = 400 ft; the shorter stack stands apart at the north in photos from the river).
// Paint (photos): from the top a red band, white, red, a narrow white band, the rest bare concrete grey; band lengths read off photos.
// Estimates: the hall's tiers (a 30 m river-side bay west of x -41, the main hall under the three stacks to the app's 52.6 m), stack base
// radius (the OSM rings are 5-7.5 m across; photos read about 8.5 m at the base: base radius max(ring, 4.0 m; 3.6 m for the short stack),
// tapering 15 %), the obstruction lights. Night: hall windows and a
// faint wash; red obstruction lights on the stacks.
// Frame: rot -31.1 deg; +x = inland (east-south-east), -x = the East River front, -z = north-north-east.
const ravStack = (B, x, z, r0, H, col) => {
  const r1 = r0*0.85, f = y => lerp(r0, r1, y/H), grey = {c:'#a8a6a0', m:0, lk:0.25}, red = {c:'#b8332c', m:0, lk:0.3}, wht = {c:'#ece9e2', m:0, lk:0.35};
  const L = H/152, bands = [[0, H - 67*L, grey], [H - 67*L, H - 59*L, wht], [H - 59*L, H - 40*L, red], [H - 40*L, H - 22*L, wht], [H - 22*L, H, red]];
  for (const [a, b, m] of bands) latheBand(B.p(m), x, z, f, a, b, 16, 2);
  latheP(B.p({c:'#2c2a28'}), x, z, [[r1, H], [r1*0.8, H + 0.3]], 16, true);
  for (const y of [H - 1.0, H*0.55]) for (let k = 0; k < 4; k++){ const a = TAU*k/4 + 0.4, rr = f(y) + 0.25; boxP(B.p(col), 0.45, 0.45, 0.45, x + Math.cos(a)*rr, y, z + Math.sin(a)*rr); }
};
LANDMARKS.nyravenswood = {zh:'雷文斯伍德发电站', en:'Ravenswood Generating Station', cat:'new', r:PL.nyravenswood.r, h:152,
  lt:{m:1, c:'#ffe2b0', k:0.3}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyravenswood, Y0 = -PL.nyravenswood.dy - 5;
  const clad = {c:'#a9a8a2', m:0, lk:0.3}, clad2 = {c:'#8f8e89', m:0, lk:0.25}, roofF = {c:'#6f6d68', m:0, lk:0.15}, win = {c:'#3b4045', m:1, fh:4.5, cw:2.0};
  const obs = {c:'#ff3a2a', glow:'#ff2a1a', gk:1.2};
  const R0 = cleanP(D.r, 0.3);
  prismP(B.p(clad2), R0, Y0, 30, true); flatP(B.p(roofF), R0, 30.02); corP(B.p(clad), R0, 29.2, 0.8, 0.1);
  mullP(B.p(clad), R0, 0, 29, 6.0, 0.3, 0, i => edgeF(R0, i).L > 10, 0.15);
  winsP(B.p(win), R0, 3, 27, 9, 12, 7, 2.0, 0.05, i => edgeF(R0, i).L > 20);
  const H = cleanP(clipX(R0, -41, 80), 0.3);
  prismP(B.p(clad), H, 30, 52.6, true); flatP(B.p(roofF), H, 52.62); corP(B.p(clad2), H, 51.8, 0.8, 0.1);
  mullP(B.p(clad2), H, 30, 52, 6.0, 0.3, 0, i => edgeF(H, i).L > 10, 0.12);
  for (const [x, z, y] of [[-25, 20, 52.6], [-10, 70, 52.6], [-30, 90, 52.6]]) prismP(B.p(clad2), rectR(x, z, 9, 6, 0), y, y + 4);
  // cladding: horizontal panel joints, darker weathering bands under the roof edges, ribbon windows of the turbine hall
  bandsP(B.p(clad2), H, 30, 52, 2.4, 0.12, 0.05, i => edgeF(H, i).L > 10); bandsP(B.p(clad), R0, 0, 29, 2.4, 0.12, 0.05, i => edgeF(R0, i).L > 10);
  for (const P of [H, R0]){ const yt = P === H ? 52.6 : 30; band1(B.p({c:'#77756f', m:0, lk:0.2}), P, yt - 4.5, 3.2, 0.06, i => edgeF(P, i).L > 10); }
  winsP(B.p(win), H, 40, 47, 20, 6.0, 4.6, 1.6, 0.07, i => edgeF(H, i).L > 20);
  // rooftop plant: ducts and housings between the stacks
  for (const p of D.p.filter(p => p[1] > 100)){ const c = cenP(p[2]); prismP(B.p(clad2), rectR(c[0] - 8, c[1], 10, 12, 0), 52.6, 58); prismP(B.p(clad), rectR(c[0] - 2.5, c[1], 5, 6, 0), 52.6, 61); }
  // the three 152 m stacks on the OSM chimney parts
  for (const p of D.p.filter(p => p[1] > 100)){ const c = cenP(p[2]), r = Math.max(4.0, Math.sqrt(Math.abs(area2(p[2]))/PI)); ravStack(B, c[0], c[1], r, 152, obs); }
  nbP(B, D.nb); B.flush(g);
  return g; }};
place('nyravenswood');
LANDMARKS.nyravenswood_b = {zh:'雷文斯伍德发电站（北烟囱）', en:'Ravenswood Generating Station (north stack)', label:false, cat:'new', r:PL.nyravenswood_b.r, h:122,
  lt:{m:0, c:'#ffe2b0', k:0.2}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyravenswood_b, Y0 = -PL.nyravenswood_b.dy - 5;
  const c = cenP(D.r), r = Math.max(3.6, Math.sqrt(Math.abs(area2(D.r))/PI));
  latheP(B.p({c:'#a8a6a0', m:0, lk:0.25}), c[0], c[1], [[r*1.05, Y0], [r, 0]], 16, false);
  ravStack(B, c[0], c[1], r, 122, {c:'#ff3a2a', glow:'#ff2a1a', gk:1.2});
  B.flush(g);
  return g; }};
place('nyravenswood_b');

// ---- modern towers: a generic curtain-wall tower on the real footprint / OSM part tiers. o: {gl, mul, band, cop, roof, sp, fh, pod
// (podium material), podTop, crown [y0, y1, inset, material]}; tiers = [[y0, y1, ring], ...] (the setback stack, heights overridden)
function towerB(key, tiers, o){
  const g = new THREE.Group(), B = mkB(), Y0 = -PL[key].dy - 5;
  tiers.forEach(([y0, y1, P], ti) => {
    const ya = ti === 0 ? Y0 : y0, pod = o.pod && y1 <= (o.podTop || 0) + 0.01;
    if (pod){ prismP(B.p(o.pod), P, ya, y1, true); flatP(B.p(o.roof), P, y1 + 0.02);
      if (y1 - Math.max(0, ya) > 4) winsP(B.p(o.podWin || o.gl), P, 0.6, Math.min(y1 - 1.0, 9), 4.5, 4.0, 3.4, 3.6, 0.06, i => edgeF(P, i).L > 5);
      if (y1 > 12) winsP(B.p(o.gl), P, 10.5, y1 - 1.2, o.fh || 3.2, 3.0, 2.2, 2.0, 0.06, i => edgeF(P, i).L > 5);
      corP(B.p(o.cop || o.pod), P, y1 - 0.6, 0.6, 0.15); return; }
    glassT(B, P, ya, y1, {gl:o.gl, mul:o.mul, band:o.band, cop:o.cop, roof:o.roof, sp:o.sp, fh:o.fh, mw:o.mw, md:o.md, bh:o.bh});
    if (ti === 0 && o.lobby) lobbyP(B, P, 6.0, o.lobby, o.mul, 5.0, 0.6);
  });
  if (o.crown){ const [c0, c1, ins, m] = o.crown, P = tiers[tiers.length - 1][2]; prismP(B.p(m), offP(P, ins), c0, c1, false); }
  if (o.mech){ const P = tiers[tiers.length - 1][2], yt = tiers[tiers.length - 1][1], b = bbO(P); prismP(B.p(o.roof), rectR(b.cx, b.cz, b.w*0.45, b.d*0.45, 0), yt, yt + o.mech); }
  if (FD[key].nb) nbP(B, FD[key].nb);
  B.flush(g); return g;
}
const stT = (k, map) => FD[k].st.map(([a, b, rs]) => [map && map[a] !== undefined ? map[a] : a, map && map[b] !== undefined ? map[b] : b, cleanP(rs[0][0], 0.2)]);

// ===== Brooklyn Point, 138 Willoughby Street (City Point Tower III; Kohn Pedersen Fox, 2019): 723 ft (220.3 m), 57 floors (city
// list), on the City Point retail podium. KPF: the facade is "designed as two folded sheets" with reveals at the north-east and
// south-west corners, a curtain wall of stacked double-height frames emphasising the verticals, the podium continuing the framed
// glazing, and a "crown [that] angles up to a point"; the city's highest rooftop infinity pool (kpf.com). Footprint = OSM w700241901
// with its OSM building:parts: the podium (w1523838440, 32 m OSM) and the tower (w1523838441, 227.1 m OSM, taken as the crown's
// point). Estimates: glass and frame colours, frame spacing (1.6 m, bands every two floors), the crown sloping from the 220.3 m
// roof up to the point at the north-east corner, the corner reveals as dark recessed strips. Night: lit windows, a light crown.
LANDMARKS.nybkpoint = {zh:'布鲁克林角', en:'Brooklyn Point', cat:'new', r:PL.nybkpoint.r, h:227.1,
  lt:{m:1, c:'#dbe8ff', k:0.55}, build(){
  const T = stT('nybkpoint', {227.1:220.3});
  const g = towerB('nybkpoint', T, {gl:{c:'#5c7286', m:1, fh:3.4, cw:1.6}, mul:{c:'#d9dde0', m:0, lk:0.3}, band:{c:'#c9ced2', m:0, lk:0.3},
    roof:{c:'#7d7f80', m:0, lk:0.2}, sp:1.6, fh:6.8, md:0.3, bh:0.5, pod:{c:'#b9b4aa', m:0, lk:0.4}, podTop:32, podWin:{c:'#4b5560', glow:'#ffe6c0', gk:0.3},
    lobby:{c:'#3d4650', glow:'#ffe6c0', gk:0.35}});
  const B = mkB(), P = T[T.length - 1][2], b = bbO(P), dn = Math.hypot(b.w, b.d);
  const f = (x, z) => 220.3 + 6.8*Math.max(0, ((x - b.x0) + (b.z1 - z))/dn - 0.0)*(dn/(b.w + b.d));
  prismP(B.p({c:'#9fb4c4', m:0, lk:0.6, op:0.8}), offP(P, -0.05), 220.3, f, true);
  for (const p of P) segP(B.p({c:'#d9dde0', m:0, lk:0.3}), [p[0], 220.3, p[1]], [p[0], f(p[0], p[1]), p[1]], 0.15, 4);
  // corner reveals (north-east and south-west): dark recessed strips up the tower
  for (const [x, z] of [[b.x1, b.z0], [b.x0, b.z1]]){ let q = P[0], dq = 1e9; for (const p of P){ const d = Math.hypot(p[0] - x, p[1] - z); if (d < dq){ dq = d; q = p; } }
    prismP(B.p({c:'#2c3238'}), rectR(q[0], q[1], 1.6, 1.6, 0), 32, 220.3, false); }
  B.flush(g); return g; }};
place('nybkpoint');

// ===== Tower 28, 42-12 28th Street, Queens Plaza (Hill West Architects, 2017): 637 ft (194.2 m), 57 storeys (enwiki / city list);
// "spandrel glass and fritted glass panels in a variety of different colors and patterns" rising up the tower, its mass "broken into
// lighter volumes" (hillwest.com). Footprint = OSM w281343099 (one outline, no parts). Photo (enwiki lead image): blue-green reflective glass, a
// lower and a taller volume, a stack of balconies up one face. Estimates: the lower volume (the west wing) at 160 m, floor 3.4 m, the
// panel colours (greys and pale blues) and their pattern (a fixed hash per floor and bay), mullions 1.5 m. Night: lit windows.
LANDMARKS.nytower28 = {zh:'28号塔', en:'Tower 28', cat:'new', r:PL.nytower28.r, h:194.2,
  lt:{m:1, c:'#dbe8ff', k:0.5}, build(){
  const P = cleanP(FD.nytower28.r, 0.3), Ph = cleanP(clipX(P, -5.2, 40), 0.3);
  const g = towerB('nytower28', [[-5, 160, P], [160, 194.2, Ph]], {gl:{c:'#5b8594', m:1, fh:3.4, cw:1.5}, mul:{c:'#c8ccd0', m:0, lk:0.3},
    roof:{c:'#7d7f80', m:0, lk:0.2}, sp:1.5, fh:3.4, lobby:{c:'#3d4650', glow:'#ffe6c0', gk:0.35}, cop:{c:'#c8ccd0', m:0, lk:0.3}});
  const B = mkB(), M = [{c:'#9aa7b1', m:0, lk:0.3}, {c:'#c4ccd2', m:0, lk:0.3}, {c:'#7f93a3', m:0, lk:0.3}];
  for (const [Q, f0, f1] of [[P, 2, 46], [Ph, 47, 56]]) for (let i = 0; i < Q.length; i++){ const F = edgeF(Q, i, 0.05); if (F.L < 4) continue; const n = Math.floor(F.L/3.0);
    for (let fl = f0; fl < f1; fl++){ const y = fl*3.4; for (let k = 0; k < n; k++){ const hsh = ((fl*73856093) ^ (k*19349663) ^ (i*83492791)) >>> 0, c = hsh % 7; if (c > 2) continue;
      const u = (k + 0.5)*F.L/n; quadP(B.p(M[c]), F.f(u - 1.45, y, 0), F.f(u + 1.45, y, 0), F.f(u + 1.45, y + (hsh % 3 ? 1.1 : 3.3), 0), F.f(u - 1.45, y + (hsh % 3 ? 1.1 : 3.3), 0)); } } }
  // the stack of balconies up the middle of the tall block's long face
  { const i = longest(Ph), F = edgeF(Ph, i, 0); for (let fl = 3; fl < 56; fl++) { const p = F.f(F.L/2, 0, 0.9); boxP(B.p({c:'#c8ccd0', m:0, lk:0.3}), 3.2, 0.25, 1.8, p[0], fl*3.4, p[2], Math.atan2(-F.uz, F.ux)); } }
  B.flush(g); return g; }};
place('nytower28');

// ===== Jackson Park, Long Island City (Tishman Speyer, 2018): three towers on separate footprints, one key each (the brief's split):
// nyjacksonpark = 2 Jackson Park, 28-30 Jackson Avenue, 581 ft (177.1 m), 54 floors (OSM w679250139); nyjacksonpark_b = 3 Jackson Park,
// 28-10 Jackson Avenue, 501 ft (152.6 m), 45 floors (w679250144); nyjacksonpark_c = 1 Jackson Park, 28-40 Jackson Avenue, 470 ft
// (143.4 m), 43 floors (w679250137): heights and addresses from the city list, matched to the OSM outlines by address (the OSM
// alt_name tags disagree with the list and were not used). Facade (photo, 2023): reflective blue-grey glass curtain walls (OSM material=glass); dark brick piers at the base left out. Estimates:
// floor 3.2 m, grid spacing. Night: lit windows.
for (const [k, h, lab] of [['nyjacksonpark', 177.1, true], ['nyjacksonpark_b', 152.6, false], ['nyjacksonpark_c', 143.4, false]]){
  LANDMARKS[k] = {zh:'杰克逊公园', en:'Jackson Park' + (lab ? '' : (k.endsWith('_b') ? ' (3 Jackson Park)' : ' (1 Jackson Park)')), cat:'new', r:PL[k].r, h:h,
    lt:{m:1, c:'#e2ecff', k:0.45}, build(){
    return towerB(k, [[-5, h, cleanP(FD[k].r, 0.3)]], {gl:{c:'#62798c', m:1, fh:3.2, cw:1.5}, mul:{c:'#9aa5ad', m:0, lk:0.3}, band:{c:'#7e8a93', m:0, lk:0.3},
      roof:{c:'#7d7f80', m:0, lk:0.2}, sp:1.5, fh:3.2, mw:0.1, md:0.12, bh:0.25, lobby:{c:'#3d4650', glow:'#ffe6c0', gk:0.35}, cop:{c:'#9aa5ad', m:0, lk:0.3}, mech:3.5}); }};
  if (!lab) LANDMARKS[k].label = false;
  place(k);
}

// ===== Sven, 29-59 Northern Boulevard (Handel Architects, Durst, 2021): 737 ft (224.6 m), 67 floors (city list; enwiki gives 762 ft /
// 232 m to the top); "The entire facade is made of glass. The concave southern facade, facing Queens Plaza, curves inward" round the
// 1927 Chase Manhattan Bank Building (a separate footprint, not part of this key) (enwiki). Footprint = OSM w700372474 with its parts:
// the 7 m podium pieces (w1471510173 / w1471510174) and the tower (w1471510172). Estimates: floor 3.3 m, the glass screen from 224.6 m
// to 232 m. Night: lit windows, a light crown.
LANDMARKS.nysven = {zh:'斯文大厦', en:'Sven', cat:'new', r:PL.nysven.r, h:232,
  lt:{m:1, c:'#dbe8ff', k:0.55}, build(){
  return towerB('nysven', stT('nysven', {230:224.6}), {gl:{c:'#5d7487', m:1, fh:3.3, cw:1.5}, mul:{c:'#b7c0c8', m:0, lk:0.3}, band:{c:'#95a2ad', m:0, lk:0.3},
    roof:{c:'#7d7f80', m:0, lk:0.2}, sp:1.5, fh:3.3, bh:0.3, pod:{c:'#6b7682', m:0, lk:0.4}, podTop:7, podWin:{c:'#3d4650', glow:'#ffe6c0', gk:0.35},
    crown:[224.6, 232, -0.05, {c:'#8ea4b6', m:0, lk:0.6}]}); }};
place('nysven');

// ===== Gotham Point North Tower, 1-15 57th Avenue, Hunters Point South (Parcel F, 2023): 612 ft (186.5 m), 57 floors (city list).
// Footprint = OSM w1132080797 with its OSM building:parts (podium tiers 9 / 14 / 35 m, the two wings to 154 m and the tower to
// 185.6 m OSM, raised to the list's 186.5 m). Facade (photos, 2022 / 2026): dark glass in a dark bronze frame, the top tier above the
// wings in lighter blue glass. Estimates: mullion spacing.
// Night: lit windows.
LANDMARKS.nygothampoint = {zh:'哥谭角北塔', en:'Gotham Point North Tower', cat:'new', r:PL.nygothampoint.r, h:186.5,
  lt:{m:1, c:'#e2ecff', k:0.45}, build(){
  const T = stT('nygothampoint', {185.6:186.5}), lo = T.filter(t => t[1] <= 154.01), hi = T.filter(t => t[1] > 154.01);
  const g = towerB('nygothampoint', lo, {gl:{c:'#3d434b', m:1, fh:3.2, cw:1.6}, mul:{c:'#5a4c40', m:0, lk:0.3}, band:{c:'#4a4440', m:0, lk:0.3},
    roof:{c:'#d8cebe', m:0, lk:0.2}, sp:1.6, fh:3.2, bh:0.4, pod:{c:'#5d5a57', m:0, lk:0.4}, podTop:14, cop:{c:'#5a4c40', m:0, lk:0.3}});
  const g2 = towerB('nygothampoint', hi, {gl:{c:'#7c98ab', m:1, fh:3.2, cw:1.6}, mul:{c:'#b9c6cf', m:0, lk:0.4}, roof:{c:'#d8cebe', m:0, lk:0.2}, sp:1.6, fh:3.2,
    cop:{c:'#b9c6cf', m:0, lk:0.4}});
  g.add(g2); return g; }};
place('nygothampoint');

// ===== 5203 Center Boulevard, Hunters Point South (Phase 2 Tower A, 2022): 586 ft (178.6 m), 55 floors (city list). Footprint = OSM
// w1097337646 (one outline, no parts). Photos: slender slabs stepping up toward the centre from the long ends, charcoal frame with
// light-framed glass window walls. Estimates: the step heights and insets (62 / 102 / 140 m; 8 / 16 / 23 m along, 2 / 5 / 8 m across),
// floor 3.25 m. Night: lit windows.
LANDMARKS.ny5203center = {zh:'中心大道5203号', en:'5203 Center Boulevard', cat:'new', r:PL.ny5203center.r, h:178.6,
  lt:{m:1, c:'#e2ecff', k:0.45}, build(){
  const R = cleanP(FD.ny5203center.r, 0.3), b = bbO(R);
  const T = [[-5, 62, R], [62, 102, rectP(b.x0 + 8, b.x1 - 8, b.z0 + 2, b.z1 - 2)], [102, 140, rectP(b.x0 + 16, b.x1 - 16, b.z0 + 5, b.z1 - 5)], [140, 178.6, rectP(b.x0 + 23, b.x1 - 23, b.z0 + 8, b.z1 - 8)]];
  return towerB('ny5203center', T, {gl:{c:'#6f7d87', m:1, fh:3.25, cw:1.6}, mul:{c:'#4a4a4d', m:0, lk:0.3}, band:{c:'#4a4a4d', m:0, lk:0.3},
    roof:{c:'#7d7f80', m:0, lk:0.2}, sp:3.4, fh:3.25, mw:0.9, md:0.25, bh:0.5, cop:{c:'#4a4a4d', m:0, lk:0.3}, mech:4}); }};
place('ny5203center');

// ---- an industrial loft: brick (or concrete) walls from Y0 to y1, a wide grid of large windows between piers, floor bands, coping
function loftB(B, P, Y0, y1, o){
  prismP(B.p(o.wall), P, Y0, y1, true); flatP(B.p(o.roof), P, y1 + 0.02);
  const E = i => edgeF(P, i).L >= (o.minE || 4);
  winsP(B.p(o.win), P, (o.wy0 === undefined ? 1.2 : o.wy0), y1 - 1.4, o.fh, o.sp, o.ww, o.wh, 0.06, E);
  if (o.pier) mullP(B.p(o.pier), P, Math.max(Y0, 0), y1 - 0.8, o.sp, o.pw || 0.7, 0, E, 0.22);
  if (o.band) bandsP(B.p(o.band), P, Math.max(Y0, 0), y1 - 1.0, o.fh, 0.3, 0.07, E);
  corP(B.p(o.cop || o.wall), P, y1 - 0.7, 0.9, 0.3);
}

// ===== The Watchtower buildings, Brooklyn Heights (early-1900s manufacturing buildings, later the Jehovah's Witnesses' headquarters,
// converted to offices in the 2010s): two buildings joined by a skybridge, 25 Columbia Heights (12 storeys) and 30
// Columbia Heights (13 storeys); both stood vacant in Feb 2026 with a residential conversion (17 / 14 storeys, skybridge removed) only
// planned, construction from 2027 at the earliest (CityRealty, Feb 2026) - so modelled as they stand. Footprints matched by address:
// nywatchtower = 25 Columbia Heights (OSM w245118692, app height 43.7 m), nywatchtower_b (label:false) = 30 Columbia Heights (OSM
// w245118694, app height 37.5 m above the Columbia Heights level; its west front stands on Furman Street about 11 m lower: walls go
// down the slope). Left out: the skybridge (its level and position not verified), the former rooftop sign (text). Estimates: storey
// heights from the OSM heights, the brick and concrete colours and the window grid (industrial loft). Night: lit windows.
// Frames: 25 CH rot -19.5 deg, -x = Columbia Heights (west), -z = Doughty Street; 30 CH rot -20.1 deg, -x = Furman Street.
for (const [k, h, n] of [['nywatchtower', 43.7, 12], ['nywatchtower_b', 37.5, 13]]){
  LANDMARKS[k] = {zh:'守望台大楼', en:'Watchtower Building' + (k.endsWith('_b') ? ' (30 Columbia Heights)' : ''), cat:'old', r:PL[k].r, h:h,
    lt:{m:1, c:'#ffe2b8', k:0.35}, build(){
    const g = new THREE.Group(), B = mkB(), D = FD[k], Y0 = -PL[k].dy - 5, P = cleanP(D.r, 0.3);
    const fh = (h + PL[k].dy*(k.endsWith('_b') ? 1 : 0.4))/n;
    loftB(B, P, Y0, h, {wall:{c:'#8d5a45', m:0, lk:0.4}, roof:{c:'#77736d', m:0, lk:0.15}, win:{c:'#39414a', m:1, fh:fh, cw:1.6}, pier:{c:'#9a6650', m:0, lk:0.4},
      band:{c:'#cbc3b3', m:0, lk:0.45}, cop:{c:'#cbc3b3', m:0, lk:0.45}, fh:fh, sp:3.4, ww:2.6, wh:fh*0.62, wy0:1.2 - PL[k].dy*0.0});
    const b = bbO(P); prismP(B.p({c:'#77736d', m:0, lk:0.15}), rectR(b.cx, b.cz, Math.min(14, b.w*0.3), Math.min(9, b.d*0.3), 0), h, h + 4.5);
    nbP(B, D.nb); B.flush(g); return g; }};
  if (k.endsWith('_b')) LANDMARKS[k].label = false;
  place(k);
}

// ===== Brooklyn General Post Office (now the Conrad B. Duberstein U.S. Bankruptcy Courthouse), 271-301 Cadman Plaza East (Mifflin E.
// Bell, revised by William A. Freret, 1885-91; north addition by the Office of the Supervising Architect under James A. Wetmore,
// 1930-33, in a compatible style): Romanesque Revival; "the original portion of the building is four stories in height and the 1933 addition is seven
// stories tall"; round arches of polished granite on the first storey, rectangular windows on the second, round-arch openings on
// the third, steeply pitched dormers on the fourth in a slate-covered mansard with iron cresting; semicircular tourelles; "the square
// corner tower rises above the roofline of the original building ... topped by an ornate cornice surmounted by a steeply pitched
// pyramidal roof" (enwiki); granite and terracotta facades, slate roof (GSA restoration 2010-13). Footprint = OSM r3262986.
// From the aerial photo: the original block is the south part (Johnson Street) with pavilions at the corners, two tourelles on the
// Johnson Street front, a glazed roof over the old work floor. Photo (enwiki lead image): light grey granite, the tower about three
// times the eaves height with tiers of arched openings, a big balconied arch under the cornice and a steep pyramid with pinnacles,
// standing at the corner of the long front and the short front with the tourelles (Johnson Street), the long front on the left: the
// tower is placed at the south-west corner (Cadman Plaza East / Johnson Street), where the OSM outline has a square corner projection
// (8 x 8 m). (The aerial photo alone was ambiguous between the SW and SE corners: reported as uncertain.) Estimates: storey heights,
// the mansard (7 m), the tower (9.6 m square, cornice at 44.5 m, pyramid to the OSM
// 53.9 m, finial), the addition's walls at 21.5 m with a dormered mansard to 30.5 m (its seven storeys partly in the roof;
// the photo shows one continuous eave and dormer line). Night: floodlit granite, lit windows.
// Frame: rot -2.9 deg; -x = Cadman Plaza East, +x = Adams Street, +z = Johnson Street (south), -z = Tillary Street.
LANDMARKS.nybkpost = {zh:'布鲁克林邮政总局', en:'Brooklyn General Post Office', cat:'old', r:PL.nybkpost.r, h:53.9,
  lt:{m:0, c:'#ffe0b4', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nybkpost, Y0 = -PL.nybkpost.dy - 5;
  const gran = {c:'#bdb8ae', m:0, lk:0.5}, gran2 = {c:'#a29d93', m:0, lk:0.45}, tc = {c:'#c9c2b4', m:0, lk:0.5}, slate = {c:'#4a4d52', m:0, lk:0.15};
  const win = {c:'#353b42', m:1, fh:4.5, cw:1.6}, iron = {c:'#2a2c2e'}, glz = {c:'#8aa2a8', m:0, lk:0.3};
  const R0 = cleanP(D.r, 0.3), ZB = 9.0, YW = 17.5, YM = 25.0;
  const S = cleanP(clipZ(R0, ZB, 60), 0.3), N = cleanP(clipZ(R0, -60, ZB), 0.3);
  // the 1933 north addition: 7 storeys, granite, a slate mansard
  prismP(B.p(gran), N, Y0, 21.5, true);
  for (let i = 0; i < N.length; i++){ const F = edgeF(N, i, 0.07); if (F.L < 8) continue; const n = Math.floor(F.L/4.2);
    for (let k2 = 0; k2 < n; k2++){ const u = (k2 + 0.5)*F.L/n; archP(B.p(win), F, u, 1.0, 2.4, 3.0, 0);
      for (const y of [6.6, 10.6]) quadP(B.p(win), F.f(u - 0.8, y, 0), F.f(u + 0.8, y, 0), F.f(u + 0.8, y + 2.4, 0), F.f(u - 0.8, y + 2.4, 0)); archP(B.p(win), F, u, 15.2, 1.6, 2.6, 0); } }
  for (const y of [5.6, 14.4]) band1(B.p(tc), N, y, 0.45, 0.1, i => edgeF(N, i).L > 6); corP(B.p(tc), N, 20.9, 0.8, 0.5);
  const Nr = cleanP(N, 1.5); hipP(B.p(slate), offP(Nr, 0.2), 21.7, 30.5, 5.5); flatP(B.p(slate), offP(Nr, 5.7), 30.52);
  for (let i = 0; i < N.length; i++){ const F = edgeF(N, i, 0); if (F.L < 10) continue; const n = Math.floor(F.L/6);
    for (let k2 = 0; k2 < n; k2++){ const u = (k2 + 0.5)*F.L/n, p = F.f(u, 0, -1.6), ry = Math.atan2(-F.uz, F.ux);
      boxP(B.p(gran), 2.2, 3.4, 2.0, p[0], 21.8, p[2], ry); pyrP(B.p(slate), rectR(p[0], p[2], 2.4, 2.2, ry), 25.2, 27.6); } }
  // the original south block: 4 storeys under a steep slate mansard with dormers
  prismP(B.p(gran), S, Y0, YW, true);
  for (let i = 0; i < S.length; i++){ const F = edgeF(S, i, 0.07); if (F.L < 8) continue; const n = Math.floor(F.L/5.2);
    for (let k2 = 0; k2 < n; k2++){ const u = (k2 + 0.5)*F.L/n; archP(B.p(win), F, u, 0.6, 3.4, 3.4, 0); quadP(B.p(win), F.f(u - 0.9, 7.6, 0), F.f(u + 0.9, 7.6, 0), F.f(u + 0.9, 10.2, 0), F.f(u - 0.9, 10.2, 0));
      archP(B.p(win), F, u, 12.0, 1.8, 2.2, 0); } }
  for (const y of [6.8, 11.4]) band1(B.p(tc), S, y, 0.45, 0.1, i => edgeF(S, i).L > 6);
  corP(B.p(tc), S, YW - 0.6, 0.8, 0.5);
  const Sr = cleanP(S, 1.5); hipP(B.p(slate), offP(Sr, 0.2), YW + 0.2, YM, 5.5); flatP(B.p(glz), offP(Sr, 5.4), YM + 0.08);
  for (let i = 0; i < S.length; i++){ const F = edgeF(S, i, 0); if (F.L < 10) continue; const n = Math.floor(F.L/6);
    for (let k2 = 0; k2 < n; k2++){ const u = (k2 + 0.5)*F.L/n, p = F.f(u, 0, -1.6), ry = Math.atan2(-F.uz, F.ux);
      boxP(B.p(gran), 2.2, 3.0, 2.0, p[0], YW + 0.3, p[2], ry); pyrP(B.p(slate), rectR(p[0], p[2], 2.4, 2.2, ry), YW + 3.3, YW + 5.6);
      const q = F.f(u, 0, -0.55); archP(B.p(win), {f:(uu, y, d) => [q[0] + F.ux*(uu - u), y, q[2] + F.uz*(uu - u)]}, u, YW + 0.8, 1.1, 1.3, 0); } }
  // iron cresting along the ridge
  const C = offP(Sr, 5.5); for (let i = 0; i < C.length; i++){ const a = C[i], b = C[(i + 1) % C.length]; quadP(B.p(iron), [a[0], YM, a[1]], [b[0], YM, b[1]], [b[0], YM + 0.9, b[1]], [a[0], YM + 0.9, a[1]]); }
  // the two semicircular tourelles on the Johnson Street front
  const zs = bbO(S).z1;
  for (const x of [-9, 3]){ latheP(B.p(gran), x, zs - 0.4, [[2.8, Y0], [2.8, YW + 1.5]], 14, false); latheP(B.p(slate), x, zs - 0.4, [[3.0, YW + 1.5], [0.02, YW + 7.5]], 14, false); }
  // the square corner tower at Adams / Johnson Streets
  const b = bbO(S), T = rectP(b.x0, b.x0 + 9.6, b.z1 - 9.6, b.z1);
  prismP(B.p(gran), T, Y0, 44.5, true); corP(B.p(tc), T, 43.6, 1.2, 0.7); band1(B.p(tc), T, 30.0, 0.6, 0.25); band1(B.p(tc), T, 37.0, 0.5, 0.2);
  for (let i = 0; i < 4; i++){ const F = edgeF(T, i, 0.07);
    for (const u of [F.L*0.33, F.L*0.67]){ archP(B.p(win), F, u, 19.8, 1.6, 2.8, 0); archP(B.p(win), F, u, 25.2, 1.6, 3.0, 0); }
    for (const u of [F.L*0.3, F.L*0.7]) archP(B.p(win), F, u, 31.0, 2.2, 3.4, 0);
    archP(B.p(win), F, F.L/2, 38.0, 4.4, 2.8, 0);
    const p = F.f(F.L/2, 0, 0.9); latheP(B.p(gran), p[0], p[2], [[1.9, 37.4], [1.9, 38.3]], 12, false); }
  pyrP(B.p(slate), offP(T, -0.5), 44.6, 53.9); segP(B.p(iron), [b.x0 + 4.8, 53.8, b.z1 - 4.8], [b.x0 + 4.8, 56.0, b.z1 - 4.8], 0.15, 6, 0.04);
  for (const [x, z] of [[b.x0 + 0.8, b.z1 - 0.8], [b.x0 + 8.8, b.z1 - 0.8], [b.x0 + 0.8, b.z1 - 8.8], [b.x0 + 8.8, b.z1 - 8.8]]) pinP(B.p(slate), x, 44.6, z, 1.0, 3.0);
  B.flush(g); return g; }};
place('nybkpost');

// ===== Empire Stores, 55 Water Street, DUMBO / Fulton Ferry (1869, additions 1885; converted 2016-17 by Studio V Architecture and S9
// Architecture): "seven buildings", 5 floors (enwiki infobox), schist walls, iron hoisting wheels kept; a public central passageway,
// courtyard and rooftop (enwiki). Footprint = OSM r9710630 (81 x 58 m). Photo (enwiki lead image): red-brown brick walls with tiers of
// round-arched openings closed by iron shutters, a corbelled brick cornice; aerial photo: rooftop structures (the rooftop addition). Estimates: the seven party-wall divisions (equal
// widths along Water Street), storey heights to the OSM 18.6 m, the rooftop pavilion (4 m, set back 6 m). Night: lit windows, warm wash.
// Frame: rot -2.2 deg; +z = Water Street (south), -z = the park / river (north).
LANDMARKS.nyempirestores = {zh:'帝国仓库', en:'Empire Stores', cat:'old', r:PL.nyempirestores.r, h:22.6,
  lt:{m:0, c:'#ffd9a8', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyempirestores, Y0 = -PL.nyempirestores.dy - 5, P = cleanP(D.r, 0.3), b = bbO(P);
  const brick = {c:'#7f4b3b', m:0, lk:0.45}, schist = {c:'#5e5850', m:0, lk:0.4}, shut = {c:'#2f2a27'}, win = {c:'#3a3f44', m:1, fh:3.4, cw:1.4}, roofF = {c:'#6c665f', m:0, lk:0.15};
  const glass = {c:'#9aaab2', m:1, fh:4, cw:1.6}, frame = {c:'#3c3f41'};
  prismP(B.p(schist), offP(P, -0.05), Y0, 0.5, true); prismP(B.p(brick), P, 0.5, 18.6, true); flatP(B.p(roofF), P, 18.62);
  for (let i = 0; i < 4; i++){ const F = edgeF(P, i, 0.07), n = Math.floor(F.L/4.6);
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*F.L/n; archP(B.p(shut), F, u, 0.4, 2.4, 2.4, 0);
      for (const y of [5.4, 8.8, 12.2, 15.4]){ archP(B.p(win), F, u, y, 1.5, 1.7, 0); quadP(B.p(shut), F.f(u - 1.45, y, 0.03), F.f(u - 0.8, y, 0.03), F.f(u - 0.8, y + 2.2, 0.03), F.f(u - 1.45, y + 2.2, 0.03)); } }
    // party walls of the seven stores rise a little above the roof line on the long fronts
    if (i % 2 === 0) for (let k = 0; k <= 7; k++){ const p = F.f(F.L*k/7, 0, 0.1); boxP(B.p(brick), 0.9, 19.6 - 4.2, 0.5, p[0], 4.2, p[2], Math.atan2(-F.uz, F.ux)); } }
  band1(B.p(brick), P, 17.6, 0.9, 0.18); for (let i = 0; i < 4; i++){ const F = edgeF(P, i, 0.2); const n = Math.floor(F.L/0.9); for (let k = 0; k < n; k++){ const p = F.f((k + 0.5)*F.L/n, 0, 0.05); boxP(B.p(brick), 0.35, 0.5, 0.3, p[0], 17.1, p[2], Math.atan2(-F.uz, F.ux)); } }
  // the set-back glass rooftop addition
  const RP = rectP(b.x0 + 12, b.x1 - 12, b.z0 + 12, b.z1 - 10); prismP(B.p(glass), RP, 18.6, 22.6, true); flatP(B.p(frame), RP, 22.62); mullP(B.p(frame), RP, 18.6, 22.5, 2.5, 0.12, 0.02, null, 0.1);
  B.flush(g); return g; }};
place('nyempirestores');

// ===== Eagle Warehouse & Storage Company, Old Fulton Street, Fulton Ferry (Frank Freeman, 1893-94; seven-storey east extension 1906; condominiums
// since 1980 by Bernard Rothzeid): a brick "medieval brick fortress" (NYT); the ground floor dominated by a bold Roman-arch entrance
// (its bronze lettering left out), small windows with iron grilles either side, a belt course, four recessed upper floors with
// crowned-arch windows, then a row of small attic windows between brick corbels supporting a crenellated parapet, "a large clock set
// in the center" of the parapet - the penthouse's clock-face window (enwiki; drawn as a plain round dial, no numerals or lettering).
// Photo (enwiki lead image): red brick, the arched entrance with the clock above it in the lettered parapet band, a corbelled
// arcade under the parapet, narrow paired windows in recessed panels, the corner with Elizabeth Place. Footprint = OSM r3314082. Estimates: OSM height 36.2 m, storey heights, the main front on Old Fulton Street (-z, the nearest named
// street), window counts. Night: floodlit brick, the clock window glowing.
// Frame: rot -20.9 deg; -z = Old Fulton Street, +x = Front Street end (the 1906 extension).
LANDMARKS.nyeaglewarehouse = {zh:'鹰牌仓库', en:'Eagle Warehouse', cat:'old', r:PL.nyeaglewarehouse.r, h:37.4,
  lt:{m:0, c:'#ffd9a8', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyeaglewarehouse, Y0 = -PL.nyeaglewarehouse.dy - 5, P = cleanP(D.r, 0.3);
  const brick = {c:'#9c5440', m:0, lk:0.5}, brick2 = {c:'#86452f', m:0, lk:0.45}, stone = {c:'#c2b49c', m:0, lk:0.5}, win = {c:'#353a40', m:1, fh:3.8, cw:1.5};
  const iron = {c:'#26282a'}, dial = {c:'#efe8d8', glow:'#fff0cc', gk:0.6}, roofF = {c:'#6b665f', m:0, lk:0.15}, YT = 36.2;
  prismP(B.p(brick), P, Y0, YT, true); flatP(B.p(roofF), P, YT - 1.5);
  band1(B.p(stone), P, 5.8, 0.5, 0.12); band1(B.p(stone), P, 26.0, 0.4, 0.12);
  for (let i = 0; i < P.length; i++){ const F = edgeF(P, i, 0.07); if (F.L < 6) continue; const n = Math.max(1, Math.round(F.L/5.0));
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*F.L/n;
      for (let fl = 0; fl < 5; fl++){ const y = 7.4 + fl*3.75; quadP(B.p(win), F.f(u - 0.85, y, 0), F.f(u + 0.85, y, 0), F.f(u + 0.85, y + 2.2, 0), F.f(u - 0.85, y + 2.2, 0)); archP(B.p(brick2), F, u, y + 2.25, 2.2, 0.01, 0.02); }
      quadP(B.p(win), F.f(u - 0.5, 27.4, 0), F.f(u + 0.5, 27.4, 0), F.f(u + 0.5, 29.0, 0), F.f(u - 0.5, 29.0, 0));
      if (i !== 7) { quadP(B.p(win), F.f(u - 0.5, 2.0, 0), F.f(u + 0.5, 2.0, 0), F.f(u + 0.5, 4.2, 0), F.f(u - 0.5, 4.2, 0)); mullP(B.p(iron), [F.f(u - 0.5, 0, 0.04), F.f(u + 0.5, 0, 0.04), F.f(u + 0.5, 0, -0.2), F.f(u - 0.5, 0, -0.2)].map(p => [p[0], p[2]]), 2.0, 4.2, 0.25, 0.04, 0, j => j === 0, 0); } } }
  // corbel table and crenellated parapet
  for (let i = 0; i < P.length; i++){ const F = edgeF(P, i, 0); if (F.L < 3) continue; const n = Math.floor(F.L/1.2);
    for (let k = 0; k < n; k++){ const p = F.f((k + 0.5)*F.L/n, 0, 0.25); boxP(B.p(brick2), 0.45, 0.8, 0.5, p[0], 30.0, p[2], Math.atan2(-F.uz, F.ux)); }
    const m = Math.floor(F.L/2.4); for (let k = 0; k < m; k += 2){ const u0 = k*F.L/m, u1 = (k + 1)*F.L/m; quadP(B.p(brick), F.f(u0, YT, 0.3), F.f(u1, YT, 0.3), F.f(u1, YT + 1.2, 0.3), F.f(u0, YT + 1.2, 0.3)); } }
  prismP(B.p(brick), offP(P, -0.3), 30.8, YT, true);
  // the Roman-arch entrance and the clock window, centred on the Old Fulton Street front
  const iN = edgeBy(P, 0, -1, 0.8), F = edgeF(P, iN, 0.36); archP(B.p({c:'#2c2724', glow:'#ffd9a0', gk:0.35}), F, F.L/2, 0.0, 4.2, 3.0, 0); ringBandP(B.p(stone), F, F.L/2, 3.0, 2.1, 2.8, -0.02, 16);
  ringBandP(B.p(stone), F, F.L/2, 32.6, 2.0, 2.5, 0.02, 20); discP(B.p(dial), F, F.L/2, 32.6, 2.0, 0.0, 20);
  quadP(B.p(iron), F.f(F.L/2 - 0.07, 32.6, 0.05), F.f(F.L/2 + 0.07, 32.6, 0.05), F.f(F.L/2 + 0.07, 34.1, 0.05), F.f(F.L/2 - 0.07, 34.1, 0.05));
  quadP(B.p(iron), F.f(F.L/2, 32.53, 0.06), F.f(F.L/2 + 1.1, 32.2, 0.06), F.f(F.L/2 + 1.1, 32.36, 0.06), F.f(F.L/2, 32.67, 0.06));
  nbP(B, D.nb); B.flush(g); return g; }};
place('nyeaglewarehouse');

// ===== Russian Orthodox Cathedral of the Transfiguration of Our Lord, 228 North 12th Street, Williamsburg (OSM address): a Greek-cross
// church of yellow brick with a central drum and copper-coloured onion domes with Orthodox crosses, big round-arched windows in the
// pedimented arms (photo, Commons): the central dome on its drum and smaller domes on the corner towers (the central drum is OSM building:part w333931155, 20 m wall / 32.4 m top).
// Footprint = OSM w280079027 (the cross plan with corner towers). Estimates: wall height 10 m, corner towers to 15 m, the dome profiles
// (onion shape), the corner-tower domes (photo shows small domes at the corners), crosses as simple bars. Respectful, no people. Night: warm floodlight.
// Frame: rot -39.0 deg; -z = North 12th Street, -x = Driggs Avenue.
LANDMARKS.nytransfiguration = {zh:'俄罗斯东正教主显圣容大教堂', en:'Cathedral of the Transfiguration', cat:'old', r:PL.nytransfiguration.r, h:36.6,
  lt:{m:0, c:'#ffe0b0', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nytransfiguration, Y0 = -PL.nytransfiguration.dy - 5, P = cleanP(D.r, 0.2);
  const yb = {c:'#d8c27e', m:0, lk:0.55}, trim = {c:'#ece4cc', m:0, lk:0.55}, cu = {c:'#b27b4c', m:0, lk:0.45}, gold = {c:'#d4b062', m:0, lk:0.5}, win = {c:'#3a3f46', m:0, lk:0.2};
  const roofF = {c:'#7e8a84', m:0, lk:0.2};
  prismP(B.p(yb), P, Y0, 10.0, true); flatP(B.p(roofF), P, 10.02); corP(B.p(trim), P, 9.4, 0.6, 0.3);
  for (let i = 0; i < P.length; i++){ const F = edgeF(P, i, 0.07); if (F.L < 4) continue;
    if (F.L > 11){ archP(B.p(win), F, F.L/2, 3.2, 4.2, 3.6, 0); const p0 = F.f(0, 10, 0.1), p1 = F.f(F.L, 10, 0.1), pc = F.f(F.L/2, 13.0, 0.1); triP(B.p(yb), p0, p1, pc); continue; }
    const n = Math.max(1, Math.floor(F.L/3.2)); for (let k = 0; k < n; k++) archP(B.p(win), F, (k + 0.5)*F.L/n, 3.0, 1.2, 3.2, 0); }
  // the central drum (OSM part) and its onion dome
  const dr = cenP(D.p[0][2]), R = 5.8;
  latheP(B.p(yb), dr[0], dr[1], [[R, 9.9], [R, 20.0]], 16, false); corP(B.p(trim), D.p[0][2].map(p => [p[0], p[1]]), 19.5, 0.5, 0.25);
  for (let k = 0; k < 8; k++){ const a = TAU*k/8, F = {f:(u, y, d) => [dr[0] + Math.cos(a)*(R + 0.05) - Math.sin(a)*(u - 0), y, dr[1] + Math.sin(a)*(R + 0.05) + Math.cos(a)*(u - 0)]}; archP(B.p(win), F, 0, 13.0, 1.2, 3.0, 0); }
  const onion = (x, z, r, y0, h, o) => { latheP(B.p(o), x, z, [[r*0.9, y0], [r*1.18, y0 + h*0.28], [r*1.12, y0 + h*0.45], [r*0.7, y0 + h*0.7], [r*0.22, y0 + h*0.9], [0.06, y0 + h]], 16, false);
    segP(B.p(gold), [x, y0 + h - 0.1, z], [x, y0 + h + 2.0, z], 0.07, 4); segP(B.p(gold), [x - 0.6, y0 + h + 1.4, z], [x + 0.6, y0 + h + 1.4, z], 0.06, 4); };
  latheP(B.p(cu), dr[0], dr[1], [[R + 0.2, 20.0], [R*0.85, 21.2]], 16, false); onion(dr[0], dr[1], R*0.85, 21.0, 12.4, cu);
  // the four corner towers with small onion domes
  const b = bbO(P);
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]){ const x = sx < 0 ? -7.5 : 9.0, z = sz*8.3;
    const T = rectR(x, z, 3.4, 3.4, 0); prismP(B.p(yb), T, 9.9, 15.0, true); corP(B.p(trim), T, 14.6, 0.4, 0.2);
    for (let i = 0; i < 4; i++) archP(B.p(win), edgeF(T, i, 0.06), 1.8, 11.2, 0.9, 1.8, 0);
    onion(x, z, 1.5, 15.0, 4.4, cu); }
  B.flush(g); return g; }};
place('nytransfiguration');

// ===== Red Hook Grain Terminal, Gowanus Bay / Erie Basin (Office of the State Engineer, 1922; abandoned): "12 stories tall, 70 feet
// (21 m) wide, and 429 feet (131 m) long, containing sixty 120-foot-tall (37 m) cement silos" (enwiki; a 54-bin elevator in the
// original design; the building "remains abandoned"). Footprint = OSM w248168048 (app height 58.7 m). Photo (enwiki lead image, from
// the ballfields to the west): the bins expressed as a long row of half-cylinders from the ground up, pale concrete streaked dark, a
// dark gallery band with small windows along the whole top, a big dark headhouse rising over the southern part, a small square tower
// at the north end. Estimates: the bins' top 34 m and the gallery to 38 m (photo proportions), the headhouse (z 18-62, full width) to
// the OSM 58.7 m, the north tower to 46 m, the flute pitch 5.9 m. Night: dark, a faint wash.
// Frame: rot -24.1 deg; the long axis along z, -z = north end, -x = the ballfields (west), +x = the water.
LANDMARKS.nyredhookgrain = {zh:'红钩谷物码头', en:'Red Hook Grain Terminal', cat:'old', r:PL.nyredhookgrain.r, h:58.7,
  lt:{m:0, c:'#ffe2b8', k:0.25}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyredhookgrain, Y0 = -PL.nyredhookgrain.dy - 5, P = cleanP(D.r, 0.3), pb = bbO(P);
  const conc = {c:'#c9c3b5', m:0, lk:0.3}, stain = {c:'#9a9386', m:0, lk:0.25}, dark = {c:'#4d4842', m:0, lk:0.2}, win = {c:'#26292c', m:0, lk:0.1}, roofF = {c:'#6f6b64', m:0, lk:0.1};
  const XW = -12.4, XE = 10.8, Z0 = -76, Z1 = 76, YB = 34, YG = 38;
  // the bin block: core prism + half-cylinder flutes along both long walls, weathering streaks
  prismP(B.p(conc), rectP(XW, XE, Z0, Z1), Y0, YB, true); prismP(B.p(conc), P, Y0, 6, true); flatP(B.p(roofF), P, 6.02);
  const pit = 5.9, nb = Math.floor((Z1 - Z0)/pit);
  for (const [x, sg] of [[XW, -1], [XE, 1]]) for (let k = 0; k < nb; k++){ const zc = Z0 + (k + 0.5)*(Z1 - Z0)/nb, r = pit/2;
    const pts = []; for (let a = 0; a <= 6; a++){ const t = -HP + PI*a/6; pts.push([x + sg*Math.cos(t)*r*0.55, zc + Math.sin(t)*r]); }
    for (let a = 0; a < 6; a++){ const p = pts[a], q = pts[a + 1]; quadP(B.p((k*5 + a) % 7 === 0 ? stain : conc), [p[0], Y0, p[1]], [q[0], Y0, q[1]], [q[0], YB, q[1]], [p[0], YB, p[1]]); } }
  for (let k = 0; k < 18; k++){ const z = Z0 + 4 + k*8.3 + ((k*37) % 5); quadP(B.p(stain), [XW - 1.7, 8 + (k % 3)*4, z], [XW - 1.7, 8 + (k % 3)*4, z + 1.4], [XW - 1.7, YB, z + 1.4], [XW - 1.7, YB, z]); }
  // the dark gallery band along the top, with small windows
  const Gp = rectP(XW - 1.0, XE + 1.0, Z0 - 1, Z1 + 1); prismP(B.p(dark), Gp, YB, YG, true); flatP(B.p(roofF), Gp, YG + 0.02);
  winsP(B.p(win), Gp, YB + 1.2, YG - 0.8, 4, 4.5, 1.2, 1.4, 0.06, null);
  // the headhouse over the southern part and the north-end tower
  const H = rectP(XW - 1.0, XE + 1.0, 18, 62); prismP(B.p(dark), H, YG, 58.7, true); flatP(B.p(roofF), H, 58.72); winsP(B.p(win), H, YG + 1.5, 57.5, 3.8, 4.0, 1.4, 1.8, 0.06, null);
  corP(B.p(dark), H, 58.2, 0.5, 0.3);
  const T = rectP(XW + 1, XW + 9, Z0, Z0 + 8); prismP(B.p(dark), T, YG, 46, true); flatP(B.p(roofF), T, 46.02); winsP(B.p(win), T, YG + 1.5, 45, 3.5, 2.6, 1.0, 1.6, 0.06, null);
  // the remaining parts of the footprint (the bulges on the water side and the ends): low dark sheds
  for (const Q of [clipZ(P, -90, Z0 - 1), clipZ(P, Z1 + 1, 90), clipX(P, XE + 1, 40)]){ if (Q.length < 3) continue; const R = cleanP(Q, 0.3); prismP(B.p(dark), R, Y0, 12, true); flatP(B.p(roofF), R, 12.02); }
  B.flush(g); return g; }};
place('nyredhookgrain');

// ===== Austin, Nichols and Company Warehouse (the Austin Nichols House), Kent Avenue, Williamsburg (Cass Gilbert, structural
// engineer Gunvald Aus, 1914-15): Egyptian Revival reinforced concrete, 179 x 440 ft (55 x 134 m); "the facade rises to a height of
// 80 feet (24 m) on Kent Avenue and 92 feet (28 m) on the river"; painted in shades of white; bays of three narrow, slightly recessed
// windows on each floor (nine bays on Kent Avenue, the end bays with two windows); a concrete cornice, inward-sloping walls and long
// uninterrupted wall sections; condominiums since the 2000s with an enclosed courtyard inside (enwiki). Footprint = OSM r8810249.
// Estimates: six storeys (4 m), the batter of the walls (0.6 m over the height), the cavetto cornice profile, the courtyard left out
// (its outline is not mapped). Night: lit windows, a soft wash. Frame: rot -39.4 deg; +x = Kent Avenue (east), -x = the river.
LANDMARKS.nyaustinnichols = {zh:'奥斯汀尼科尔斯仓库', en:'Austin Nichols House', cat:'old', r:PL.nyaustinnichols.r, h:29.6,
  lt:{m:1, c:'#ffe6c8', k:0.3}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyaustinnichols, Y0 = -PL.nyaustinnichols.dy - 5, P = cleanP(D.r, 0.3), b = bbO(P);
  const wht = {c:'#e7e3da', m:0, lk:0.45}, wht2 = {c:'#d6d1c6', m:0, lk:0.4}, win = {c:'#3a4047', m:1, fh:4.0, cw:1.2}, roofF = {c:'#8a877f', m:0, lk:0.15};
  const H = (x) => lerp(28, 24, (x - b.x0)/b.w);        // 92 ft on the river (-x) to 80 ft on Kent Avenue (+x)
  const Pt = offP(P, 0.6);
  loftP(B.p(wht), [ring3(P, Y0), ring3(P, 0), Pt.map(p => [p[0], H(p[0]) - 1.6, p[1]])], false);
  flatP(B.p(roofF), offP(P, 0.6), 22.0);
  for (let i = 0; i < P.length; i++){ const F = edgeF(P, i, 0.0); if (F.L < 10) continue; const nb = Math.round(F.L/6.1);
    for (let k = 0; k < nb; k++){ const u = (k + 0.5)*F.L/nb, nw = (k === 0 || k === nb - 1) && nb > 6 ? 2 : 3, yt = H(F.f(u, 0, 0)[0]) - 3.4;
      for (let y = 1.5; y < yt - 2; y += 4.0){ const ins = 0.6*y/24; for (let j = 0; j < nw; j++){ const uu = u + (j - (nw - 1)/2)*1.6;
        quadP(B.p(win), F.f(uu - 0.55, y, 0.06 - ins), F.f(uu + 0.55, y, 0.06 - ins), F.f(uu + 0.55, y + 2.6, 0.06 - ins - 0.07), F.f(uu - 0.55, y + 2.6, 0.06 - ins - 0.07)); } }
      const p0 = F.f(u - 3.2, 0, 0), p1 = F.f(u + 3.2, 0, 0); } }
  // the Egyptian cavetto cornice (flaring out) and the roof parapet
  const Pc = offP(P, 0.6); loftP(B.p(wht2), [Pc.map(p => [p[0], H(p[0]) - 1.6, p[1]]), offP(P, -0.5).map(p => [p[0], H(p[0]) + 0.2, p[1]]), offP(P, -0.5).map(p => [p[0], H(p[0]) + 0.5, p[1]])], false);
  loftP(B.p(wht2), [offP(P, -0.5).map(p => [p[0], H(p[0]) + 0.5, p[1]]), offP(P, 0.2).map(p => [p[0], H(p[0]) + 0.5, p[1]]), offP(P, 0.2).map(p => [p[0], 22, p[1]])], false);
  B.flush(g); return g; }};
place('nyaustinnichols');

// ===== One South First (260 Kent Avenue) and Ten Grand, Domino site, Williamsburg (COOKFOX, 2019): "The 45-story One South First
// tower ... and the 24-story Ten Grand tower ... comprise a single structure; the massing is designed so that the upper stories of One
// South First are carried over the top of Ten Grand upon a glass-clad structure. The facade is made of precast concrete, which the
// architects stated is based on sugar crystals' molecular structure" (enwiki). Footprint = OSM w988038378 with its building:parts
// (podium 10.2 m, Ten Grand 80.6 m, the tower 133 m and the bridge storeys 80-133 m over Ten Grand). Photo (Commons): a deep white precast frame round
// every window (staggered on the upper tower, a plain square grid on Ten Grand), the glass-clad bridge storeys over Ten Grand.
// Estimates: frame depths, the glass-clad carrying storeys at 80-84 m. Night: lit windows.
// Frame: rot -18.7 deg; -x = the river / Domino Park, +x = Kent Avenue.
LANDMARKS.nyonesouthfirst = {zh:'南一街一号', en:'One South First', cat:'new', r:PL.nyonesouthfirst.r, h:133,
  lt:{m:1, c:'#e8eefc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyonesouthfirst, Y0 = -PL.nyonesouthfirst.dy - 5;
  const pc = {c:'#e6e2d9', m:0, lk:0.4}, gl = {c:'#5c6c78', m:1, fh:3.2, cw:1.4}, roofF = {c:'#8a877f', m:0, lk:0.15}, gl2 = {c:'#7d93a2', m:1, fh:3.2, cw:1.4};
  for (const [b0, t, R] of D.p){ const P = cleanP(R, 0.2), ya = b0 < 1 ? Y0 : b0;
    if (b0 > 50){ prismP(B.p(gl2), P, b0, b0 + 4, true); glassT(B, P, b0 + 4, t, {gl, mul:pc, band:pc, sp:1.75, fh:2.97, mw:0.35, md:0.35, bh:0.45, roof:roofF}); continue; }
    if (t < 15){ prismP(B.p(pc), P, ya, t, true); flatP(B.p(roofF), P, t + 0.02); winsP(B.p(gl), P, 0.8, t - 1.2, 4.6, 3.8, 3.2, 3.4, 0.06, i => edgeF(P, i).L > 4); continue; }
    glassT(B, P, ya, t, {gl, mul:pc, band:pc, sp:t > 100 ? 1.75 : 3.79, fh:t > 100 ? 2.97 : 3.05, mw:t > 100 ? 0.5 : 0.7, md:0.55, bh:t > 100 ? 0.7 : 0.9, roof:roofF});
  }
  B.flush(g); return g; }};
place('nyonesouthfirst');

// ---- resample an open polyline to n points by arc length
function resampL(L, n){ const d = [0]; for (let i = 1; i < L.length; i++) d.push(d[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]));
  const T = d[d.length - 1], out = []; let j = 0;
  for (let k = 0; k < n; k++){ const s = T*k/(n - 1); while (j < L.length - 2 && d[j + 1] < s) j++; const t = (s - d[j])/((d[j + 1] - d[j]) || 1); out.push([lerp(L[j][0], L[j + 1][0], t), lerp(L[j][1], L[j + 1][1], t)]); }
  return out; }

// ===== New York Aquarium: Ocean Wonders: Sharks! (ESKW Architects; opened 2018), Coney Island boardwalk: the exhibition building is
// wrapped by Ned Kahn's "shimmer wall" - "over 33,000 aluminum flappers which wrap the building's exterior", about 1,000 ft long,
// lit at night by a programme of scenes inspired by ocean life (Focus Lighting). The aquarium site polygon (OSM w118767087) is far too
// big for one hull, so the key is anchored on the Ocean Wonders building itself (OSM w604729335, app height 20.6 m). Estimates: the
// wall height 15 m with the roof deck pavilions set back to the app height, the flappers drawn as a grid of small askew plates (0.7 x 0.9 m).
// Night: colour scenes on the wall ('cycle'). Frame: rot +0.2 deg; +z = the boardwalk (south).
LANDMARKS.nyaquarium = {zh:'纽约水族馆', en:'New York Aquarium', cat:'new', r:PL.nyaquarium.r, h:20.6,
  lt:{m:0, c:'#3fb8ff', k:0.9, anim:'cycle', c2:'#2e6bff', e:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyaquarium, Y0 = -PL.nyaquarium.dy - 5, P = cleanP(D.r, 0.3);
  const alu = {c:'#c3c9cc', m:0, lk:0.9}, alu2 = {c:'#a9b3b8', m:0, lk:0.9}, conc = {c:'#bdb8ae', m:0, lk:0.3, lc:'#fff0dc'}, roofF = {c:'#7a7a76', m:0, lk:0.15};
  const glass = {c:'#4f6470', glow:'#ffe6c0', gk:0.25};
  prismP(B.p(conc), P, Y0, 1.0, true); prismP(B.p(alu), offP(P, -0.05), 1.0, 15.0, true); flatP(B.p(roofF), P, 15.02);
  for (let i = 0; i < P.length; i++){ const F = edgeF(P, i, 0.08); const n = Math.floor(F.L/0.9);
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*F.L/n;
      for (let r = 0; r < 13; r++){ const y = 1.4 + r*1.02, t = ((k*7 + r*3) % 5)*0.06;   // the flappers: small plates hanging a little askew
        quadP(B.p((k + r) % 3 ? alu : alu2), F.f(u - 0.36, y + 0.9, 0), F.f(u + 0.36, y + 0.9, 0), F.f(u + 0.36, y, 0.05 + t), F.f(u - 0.36, y, 0.05 + t)); } } }
  corP(B.p(conc), P, 14.6, 0.6, 0.2);
  const b = bbO(P), RP = rectP(b.x0 + 14, b.x1 - 12, b.z0 + 9, b.z1 - 9); prismP(B.p(conc), RP, 15, 20.6, true); flatP(B.p(roofF), RP, 20.62);
  winsP(B.p(glass), RP, 15.8, 19.8, 4, 3.0, 2.4, 3.2, 0.06, null);
  B.flush(g); return g; }};
place('nyaquarium');

// ===== Maimonides Park (opened 2001 as KeySpan Park), Coney Island: home of the Brooklyn Cyclones, 7,000 seats (enwiki); a concourse
// with free-standing concession buildings (enwiki). The grandstand = OSM w266063810 (app height 8.4 m), the L-shaped stand wrapping
// home plate between the lines (the field outline OSM w266063817; aerial photo: blue / yellow seat blocks, a press / suite level along
// the top behind home plate). Estimates: the seating rake (1.5 to 8.4 m), the suite level (2 storeys to 15 m) and its canopy roof
// behind home plate, seat colours from the aerial photo. Light towers left out (positions not mapped). Night: lit concourse.
// Frame: rot +7.6 deg; the field lies to +x / +z of the stand's inner edge.
LANDMARKS.nymaimonides = {zh:'迈蒙尼德球场', en:'Maimonides Park', cat:'new', r:PL.nymaimonides.r, h:16,
  lt:{m:0, c:'#fff2d8', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nymaimonides, Y0 = -PL.nymaimonides.dy - 5, R = D.r;
  const conc = {c:'#bdb7ab', m:0, lk:0.5}, seatB = {c:'#2d5f9a', m:0, lk:0.3}, seatY = {c:'#d8b23a', m:0, lk:0.3}, riser = {c:'#9a958b', m:0, lk:0.3};
  const suite = {c:'#4d5760', glow:'#ffe6c0', gk:0.3}, roofW = {c:'#e8e6e0', m:0, lk:0.4}, roofF = {c:'#8a8680', m:0, lk:0.15};
  // inner (field-side) edge = ring vertices from (-2.8, 84.1) round home plate to (67.8, 2.7); outer edge = the back of the stand
  const iA = R.findIndex(p => Math.abs(p[0] + 2.8) < 0.5 && Math.abs(p[1] - 84.1) < 0.5), iB = R.findIndex(p => Math.abs(p[0] - 67.8) < 0.5 && Math.abs(p[1] - 2.7) < 0.5);
  const inner = R.slice(iA, iB + 1), N = 24, Pi = resampL(inner, N);
  // outer polyline: offset the inner edge 16 m away from the field (clipped to the ring by eye: the stand is 16-40 m deep)
  const Po = sideL(Pi, -16);
  // the stand's structure (concourse level 7.8 m) between the back of the rake and the outer walls of the ring
  const outer = R.slice(iB + 1).concat(R.slice(0, iA)), BK = Po.slice().reverse().concat(outer.slice().reverse());
  const BKc = area2(BK) > 0 ? BK : BK.slice().reverse();
  prismP(B.p(conc), BKc, Y0, 7.8, false); flatP(B.p(roofF), BKc, 7.82);
  prismP(B.p(conc), Pi.concat(Po.slice().reverse()), Y0, 1.5, false);
  rakeP(B.p(riser), B.p(seatB), Pi, 1.5, Po, 8.4, 12);
  for (let i = 0; i < N - 1; i += 6) rakeP(B.p(riser), B.p(seatY), Pi.slice(i, i + 2).map(p => [p[0], p[1]]), 1.52, Po.slice(i, i + 2), 8.42, 12);
  // press / suite level behind home plate (middle third of the arc) with its canopy roof
  const m0 = Math.floor(N*0.33), m1 = Math.floor(N*0.67), Si = sideL(Pi.slice(m0, m1 + 1), -16), So = sideL(Pi.slice(m0, m1 + 1), -22);
  const SP = Si.concat(So.slice().reverse()); prismP(B.p(conc), SP, 7.8, 15.0, false); winsP(B.p(suite), SP, 9.0, 14.4, 3.2, 2.2, 1.9, 2.4, 0.06, null);
  const Ci = sideL(Pi.slice(m0, m1 + 1), -12); prismP(B.p(roofW), Ci.concat(So.slice().reverse()), 15.0, 16.0, false);
  B.flush(g); return g; }};
place('nymaimonides');

// ===== Coney Island-Stillwell Avenue station (rebuilt 2001-04, roof by Kiss and Cathcart Architects): "The roof is glazed with
// photovoltaic (solar electric) panels" (2,730 thin-film modules), arches "reminiscent of grand European railway stations", eight tracks
// and four island platforms; the three-floor Portal Building on Surf Avenue with a terracotta facade imitating the former terminal and a
// semicircular window above the entrance (enwiki; its signs and lettering left out). Aerial photo: four longitudinal vaults.
// Footprint = OSM w248496231 (app height 19.9 m). Estimates: the vault springing (12 m) and crown (the OSM 19.9 m), steel columns,
// platforms 1.1 m high, the Portal Building at 14 m. Night: lit platforms.
// Frame: rot +8.1 deg; -z = Surf Avenue (south end... the head house), tracks along z.
LANDMARKS.nystillwell = {zh:'康尼岛-斯蒂尔韦尔大道站', en:'Coney Island–Stillwell Avenue station', cat:'new', r:PL.nystillwell.r, h:19.9,
  lt:{m:0, c:'#fff0d0', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nystillwell, Y0 = -PL.nystillwell.dy - 5;
  const pv = {c:'#2d3a4a', m:0, lk:0.25}, glz = {c:'#9db3bf', m:0, lk:0.4}, stl = {c:'#7f878d', m:0, lk:0.3}, plat = {c:'#a8a49b', m:0, lk:0.35}, conc = {c:'#c9c0ad', m:0, lk:0.45};
  const win = {c:'#3b4148', glow:'#ffe6c0', gk:0.3}, roofF = {c:'#7c7872', m:0, lk:0.15};
  const X0 = -32.6, X1 = 31.4, Z0 = -41.4, Z1 = 68.3, w = (X1 - X0)/4;
  for (let k = 0; k < 4; k++){ const xa = X0 + k*w, xc = xa + w/2;
    for (let j = 0; j < 10; j++){ const a0 = PI*j/10, a1 = PI*(j + 1)/10, x0 = xc - Math.cos(a0)*w/2, x1 = xc - Math.cos(a1)*w/2, y0 = 12 + Math.sin(a0)*7.9, y1 = 12 + Math.sin(a1)*7.9;
      quadP(B.p(j === 4 || j === 5 ? glz : pv), [x0, y0, Z0], [x1, y1, Z0], [x1, y1, Z1], [x0, y0, Z1]); }
    for (let z = Z0; z <= Z1 + 0.1; z += (Z1 - Z0)/9){ segP(B.p(stl), [xa + 0.3, 0, z], [xa + 0.3, 12, z], 0.3, 6); }
    // arched end ribs
    for (const z of [Z0, Z1]) for (let j = 0; j < 10; j++){ const a0 = PI*j/10, a1 = PI*(j + 1)/10; segP(B.p(stl), [xc - Math.cos(a0)*w/2, 12 + Math.sin(a0)*7.9, z], [xc - Math.cos(a1)*w/2, 12 + Math.sin(a1)*7.9, z], 0.22, 4); }
  }
  for (let z = Z0; z <= Z1 + 0.1; z += (Z1 - Z0)/9) segP(B.p(stl), [X1 - 0.3, 0, z], [X1 - 0.3, 12, z], 0.3, 6);
  for (const x of [X0, X1]) segP(B.p(stl), [x, 12, Z0], [x, 12, Z1], 0.3, 4);
  for (let k = 0; k < 4; k++){ const xc = X0 + (k + 0.5)*w; prismP(B.p(plat), rectP(xc - 4, xc + 4, Z0, Z1), Y0, 1.1, false); }
  // the Portal Building on Surf Avenue (south part of the footprint): three floors, terracotta facade, semicircular window over the entrance
  const H = cleanP(clipZ(D.r, -90, Z0 + 0.5), 0.3), tcot = {c:'#d9b892', m:0, lk:0.5};
  prismP(B.p(tcot), H, Y0, 14, true); flatP(B.p(roofF), H, 14.02); corP(B.p(conc), H, 13.2, 0.8, 0.4); band1(B.p(conc), H, 4.6, 0.5, 0.1);
  winsP(B.p(win), H, 5.6, 12.6, 3.8, 3.6, 2.0, 2.4, 0.06, i => edgeF(H, i).L > 5);
  { const iS = edgeBy(H, 0, -1, 0.8), F = edgeF(H, iS, 0.07); quadP(B.p(win), F.f(F.L/2 - 4, 0.3, 0), F.f(F.L/2 + 4, 0.3, 0), F.f(F.L/2 + 4, 4.2, 0), F.f(F.L/2 - 4, 4.2, 0));
    archP(B.p(win), F, F.L/2, 5.4, 7.0, 0.01, 0.02); ringBandP(B.p(conc), F, F.L/2, 5.4, 3.5, 4.0, 0.05, 12); }
  B.flush(g); return g; }};
place('nystillwell');

// ===== Floyd Bennett Field: the Administration Building (now the William Fitts Ryan Visitor Center), 1930-31: "a two-story
// neo-Georgian building set back from Flatbush Avenue with a four-story observation tower" (enwiki). Footprint = OSM w285107139 (app
// height 16.1 m, taken as the tower top). Photo (Commons): dark red brick over a white raised basement, round-arched first-storey and
// rectangular second-storey windows in white surrounds, a white frieze band (its lettering left out), a white two-column entrance
// pavilion with steps. Estimates: the entrance on the -x projection, the tower (7 x 7 m) over the airfield-side bay to 16.1 m with a
// glazed top storey, wall height 9.6 m, window rhythm.
// Night: warm wash, lit windows. Frame: rot +40.5 deg; the long axis along z; +x = the airfield side bay.
LANDMARKS.nyfloydbennett = {zh:'弗洛伊德·贝内特机场航站楼', en:'Floyd Bennett Field', cat:'old', r:PL.nyfloydbennett.r, h:17.5,
  lt:{m:0, c:'#ffe0b0', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyfloydbennett, Y0 = -PL.nyfloydbennett.dy - 5, P = cleanP(D.r, 0.3);
  const brick = {c:'#7c3f30', m:0, lk:0.45}, wht = {c:'#ece8de', m:0, lk:0.55}, win = {c:'#3a4046', m:1, fh:4.2, cw:1.4}, roofF = {c:'#d9d7d0', m:0, lk:0.2}, glz = {c:'#6f8794', glow:'#ffe6c0', gk:0.35};
  prismP(B.p(wht), offP(P, -0.05), Y0, 1.6, true); prismP(B.p(brick), P, 1.6, 9.6, true); flatP(B.p(roofF), P, 9.62);
  band1(B.p(wht), P, 7.7, 1.0, 0.1); corP(B.p(wht), P, 9.2, 0.5, 0.25);
  // first storey: round-arched windows in white surrounds; second storey: rectangular windows (photo)
  for (let i = 0; i < P.length; i++){ const F = edgeF(P, i, 0.07); if (F.L < 3) continue; const n = Math.max(1, Math.floor(F.L/3.4)), s0 = (F.L - n*3.4)/2 + 1.7;
    for (let k = 0; k < n; k++){ const u = s0 + k*3.4; archP(B.p(wht), F, u, 2.0, 1.8, 2.0, 0.02); archP(B.p(win), F, u, 2.15, 1.4, 1.9, 0.05);
      quadP(B.p(wht), F.f(u - 0.85, 4.9, 0.02), F.f(u + 0.85, 4.9, 0.02), F.f(u + 0.85, 7.3, 0.02), F.f(u - 0.85, 7.3, 0.02)); quadP(B.p(win), F.f(u - 0.7, 5.05, 0.05), F.f(u + 0.7, 5.05, 0.05), F.f(u + 0.7, 7.15, 0.05), F.f(u - 0.7, 7.15, 0.05)); } }
  // the white entrance pavilion with two columns in antis and steps (the -x projection), a raised parapet over it
  const iE = edgeBy(P, -1, 0, 0.8), FE = edgeF(P, iE, 0), uc = FE.L/2;
  prismP(B.p(wht), [FE.f(uc - 5, 0, 0.05), FE.f(uc + 5, 0, 0.05), FE.f(uc + 5, 0, -0.5), FE.f(uc - 5, 0, -0.5)].map(p => [p[0], p[2]]), 1.6, 10.6, false);
  for (const du of [-1.6, 1.6]){ const p = FE.f(uc + du, 0, 0.9); segP(B.p(wht), [p[0], 1.6, p[2]], [p[0], 8.0, p[2]], 0.38, 10, 0.34); }
  quadP(B.p(glz), FE.f(uc - 3.8, 1.7, 0.08), FE.f(uc + 3.8, 1.7, 0.08), FE.f(uc + 3.8, 4.4, 0.08), FE.f(uc - 3.8, 4.4, 0.08));
  for (let k = 0; k < 6; k++){ const d = 1.0 + k*0.45; prismP(B.p(wht), [FE.f(uc - 4.5, 0, 0.05), FE.f(uc + 4.5, 0, 0.05), FE.f(uc + 4.5, 0, d), FE.f(uc - 4.5, 0, d)].map(p => [p[0], p[2]]), Y0, 1.6 - k*0.27, false); }
  // the observation tower over the airfield-side bay: white, four storeys, a glazed top storey
  const T = rectR(5.5, 0, 7, 7, 0); prismP(B.p(wht), T, 9.6, 13.4, true); corP(B.p(wht), T, 13.0, 0.4, 0.3);
  winsP(B.p(win), T, 10.2, 12.8, 3, 2.2, 1.1, 2.0, 0.06, null);
  const C = offP(T, 0.6); prismP(B.p(glz), C, 13.4, 15.9, true); prismP(B.p(wht), offP(C, -0.4), 15.9, 16.4, false); flatP(B.p(roofF), offP(C, -0.4), 16.42);
  segP(B.p({c:'#3a3d40'}), [5.5, 16.4, 0], [5.5, 17.5, 0], 0.06, 4);
  B.flush(g); return g; }};
place('nyfloydbennett');

// ===== Steinhardt Conservatory, Brooklyn Botanic Garden (Davis, Brody & Associates, 1984-88; enwiki): the glass conservatory complex.
// Two keys: nysteinhardt = the main building (OSM w250230005, app height 12.8 m): from the aerial photo a long glass-roofed hall at the
// south, a narrow link, a round glass dome at the bulge and a two-storey north wing; nysteinhardt_b (label:false) = the three glass
// pavilions to the west (OSM w250229993 Desert 14.7 m, w250230006 Warm Temperate 12.8 m, w250230007 Tropical 18.4 m: OSM / app heights,
// unverified), octagonal plans with glass pyramid roofs in the photo. Estimates: wall heights, roof pitches, the dome profile.
// Night: glowing glass. Frame (main): rot +6.1 deg, long axis along z, -z = north.
LANDMARKS.nysteinhardt = {zh:'斯坦哈特温室', en:'Steinhardt Conservatory', cat:'new', r:PL.nysteinhardt.r, h:12.8,
  lt:{m:0, c:'#fff0d0', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nysteinhardt, Y0 = -PL.nysteinhardt.dy - 5, R0 = cleanP(D.r, 0.3);
  const glass = {c:'#a9c2c6', glow:'#fff2d6', gk:0.22}, frame = {c:'#e3e6e4', m:0, lk:0.3}, conc = {c:'#c9c3b6', m:0, lk:0.4}, roofF = {c:'#868680', m:0, lk:0.15}, win = {c:'#3e454b', m:1, fh:4, cw:1.6};
  prismP(B.p(conc), R0, Y0, 0.6, true);
  // south hall z 4..78: glass walls and three glazed gable roofs along z
  const S = cleanP(clipZ(R0, 4, 80), 0.3), sb = bbO(S); prismP(B.p(glass), S, 0.6, 7.5, true); mullP(B.p(frame), S, 0.6, 7.4, 2.5, 0.12, 0.02, null, 0.15);
  for (let k = 0; k < 3; k++){ const x0 = sb.x0 + k*sb.w/3, x1 = x0 + sb.w/3; gableP(B.p(glass), B.p(glass), x0, x1, sb.z0, sb.z1, 7.5, 5.3, false, 0.1);
    for (let z = sb.z0; z <= sb.z1; z += 3){ segP(B.p(frame), [x0, 7.5, z], [(x0 + x1)/2, 12.8, z], 0.08, 3); segP(B.p(frame), [x1, 7.5, z], [(x0 + x1)/2, 12.8, z], 0.08, 3); } }
  // the link and the north wing (masonry, glazed roof)
  const L = cleanP(clipZ(R0, -34.6, 4), 0.3); prismP(B.p(conc), L, 0.6, 5.0, true); flatP(B.p(glass), L, 5.02); winsP(B.p(win), L, 1.0, 4.4, 4, 3.0, 2.2, 2.6, 0.06, null);
  const Nw = cleanP(clipZ(R0, -95, -52.5), 0.3); prismP(B.p(conc), Nw, 0.6, 9.0, true); flatP(B.p(roofF), Nw, 9.02); corP(B.p(conc), Nw, 8.5, 0.5, 0.2);
  winsP(B.p(win), Nw, 1.0, 8.4, 4, 3.0, 1.6, 2.6, 0.06, i => edgeF(Nw, i).L > 4);
  // the round glass dome over the bulge
  const M = cleanP(clipZ(R0, -52.5, -34.6), 0.3), mb = bbO(M), cx = mb.cx + 1.5, cz = mb.cz, rr = Math.min(mb.w, mb.d)/2 - 0.5;
  prismP(B.p(conc), M, 0.6, 4.0, true); flatP(B.p(roofF), M, 4.02);
  latheP(B.p(glass), cx, cz, [[rr, 4.0], [rr, 6.0], [rr*0.86, 9.0], [rr*0.55, 11.5], [0.05, 12.8]], 16, false);
  for (let k = 0; k < 16; k++){ const a = TAU*k/16, P3 = [[rr, 4.0], [rr, 6.0], [rr*0.86, 9.0], [rr*0.55, 11.5], [0.05, 12.8]].map(([r, y]) => [cx + Math.cos(a)*(r + 0.05), y, cz + Math.sin(a)*(r + 0.05)]);
    for (let i = 0; i < 4; i++) segP(B.p(frame), P3[i], P3[i + 1], 0.07, 3); }
  nbP(B, D.nb); B.flush(g); return g; }};
place('nysteinhardt');
LANDMARKS.nysteinhardt_b = {zh:'斯坦哈特温室（展馆）', en:'Steinhardt Conservatory (pavilions)', label:false, cat:'new', r:PL.nysteinhardt_b.r, h:18.4,
  lt:{m:0, c:'#fff0d0', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nysteinhardt_b, Y0 = -PL.nysteinhardt_b.dy - 5;
  const glass = {c:'#a9c2c6', glow:'#fff2d6', gk:0.22}, frame = {c:'#e3e6e4', m:0, lk:0.3}, conc = {c:'#c9c3b6', m:0, lk:0.4};
  const H = [14.7, 12.8, 18.4];
  (D.rs || [D.r]).forEach((R, i) => { const P = cleanP(R, 0.3), c = cenP(P), h = H[i] || 12.8;
    prismP(B.p(conc), P, Y0, 1.2, true); prismP(B.p(glass), P, 1.2, h*0.42, true); mullP(B.p(frame), P, 1.2, h*0.42, 2.2, 0.12, 0.02, null, 0.12);
    pyrP(B.p(glass), P, h*0.42, h, c[0], c[1]); for (const p of P) segP(B.p(frame), [p[0], h*0.42, p[1]], [c[0], h, c[1]], 0.12, 4); });
  nbP(B, D.nb); B.flush(g); return g; }};
place('nysteinhardt_b');

// ===== Long Island City Courthouse, 25-10 Court Square (George Hathorne, 1874; remodelled and enlarged by Peter M. Coco, 1904, after a fire): "raised
// from two stories to four stories"; "Neo-English Renaissance, neoclassical, or Beaux Arts" in stone, ceramic tile, limestone and
// metal; brick exterior; a third-floor courtroom with a two-storey stained-glass ceiling (enwiki). Footprint = OSM w281342577 (app height
// 26.1 m). Photo (Commons): red brick with limestone dressings, the entrance under a tall arched window between paired columns carrying
// balconies, a dormered attic. Aerial photo: a raised glazed roof over the courtroom, lower wings. Estimates: the main block walls to
// 22 m and the slate attic to 25 m, the glazed ridge to the OSM 26.1 m, the west wing and rear parts at 15 m, the entrance on the
// Court Square (-z) front.
// Night: floodlit stone. Frame: rot +27.7 deg; -x = Court Square West, +x = Court Square East, -z = Jackson Avenue side.
LANDMARKS.nyqueenscourthouse = {zh:'长岛市法院', en:'Long Island City Courthouse', cat:'old', r:PL.nyqueenscourthouse.r, h:26.1,
  lt:{m:0, c:'#ffe2b8', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyqueenscourthouse, Y0 = -PL.nyqueenscourthouse.dy - 5, R0 = cleanP(D.r, 0.3);
  const brick = {c:'#9a4632', m:0, lk:0.5}, stone = {c:'#ddd5c2', m:0, lk:0.55}, win = {c:'#383e45', m:1, fh:4.8, cw:1.5}, roofF = {c:'#7a776f', m:0, lk:0.15}, glz = {c:'#8fb6b4', m:0, lk:0.4}, slate = {c:'#55575a', m:0, lk:0.15};
  prismP(B.p(stone), R0, Y0, 1.2, true); prismP(B.p(brick), R0, 1.2, 15, true); flatP(B.p(roofF), R0, 15.02); corP(B.p(stone), R0, 14.4, 0.8, 0.45);
  winsP(B.p(win), R0, 2.0, 14.0, 4.6, 3.6, 1.5, 2.8, 0.06, i => edgeF(R0, i).L > 4);
  const M = rectP(-14.6, 29.9, -21.8, 17.4); prismP(B.p(brick), M, 15, 22, true); flatP(B.p(roofF), M, 22.02); corP(B.p(stone), M, 21.2, 1.0, 0.6);
  winsP(B.p(win), M, 15.8, 20.8, 4.6, 3.6, 1.5, 2.6, 0.06, null);
  mullP(B.p(stone), M, 1.2, 21.2, 7.2, 0.9, 0, null, 0.3);
  for (let i = 0; i < 4; i++){ const F = edgeF(M, i, 0); for (const u of [0.6, F.L - 0.6]) for (let y = 1.2; y < 21; y += 0.9){ const p = F.f(u, y, 0.15); boxP(B.p(stone), 1.6, 0.75, 0.3, p[0], y, p[2], Math.atan2(-F.uz, F.ux)); } }
  // the entrance on the Court Square front (-z): paired columns either side of a tall arched window, balconies over them (photo)
  { const FN = edgeF(M, 0, 0), uc = FN.L/2; archP(B.p(win), {f:(u, y, d) => FN.f(u, y, 0.08 + (d || 0))}, uc, 1.4, 4.6, 6.0, 0); ringBandP(B.p(stone), FN, uc, 7.4, 2.3, 2.9, 0.1, 12);
    for (const du of [-5.6, -4.0, 4.0, 5.6]){ const p = FN.f(uc + du, 0, 1.6); segP(B.p(stone), [p[0], 1.2, p[2]], [p[0], 10.2, p[2]], 0.45, 10, 0.4); boxP(B.p(stone), 1.3, 0.8, 1.3, p[0], 10.2, p[2]); }
    for (const sg of [-1, 1]) prismP(B.p(stone), [FN.f(uc + sg*3.2, 0, 0), FN.f(uc + sg*6.4, 0, 0), FN.f(uc + sg*6.4, 0, 2.6), FN.f(uc + sg*3.2, 0, 2.6)].map(p => [p[0], p[2]]), 11.0, 12.4, false);
    const p = FN.f(uc, 0, 0.3); boxP(B.p(stone), 4.4, 3.0, 0.6, p[0], 21.0, p[2], Math.atan2(-FN.uz, FN.ux)); }
  // attic: a slate mansard with dormers above the main cornice
  hipP(B.p(slate), offP(M, 0.6), 22.0, 25.0, 2.2);
  for (let i = 0; i < 4; i++){ const F = edgeF(M, i, 0); const n = Math.floor(F.L/6); for (let k = 0; k < n; k++){ const p = F.f((k + 0.5)*F.L/n, 0, -1.6); boxP(B.p(stone), 1.8, 2.2, 1.2, p[0], 22.2, p[2], Math.atan2(-F.uz, F.ux)); } }
  const L = rectP(-2, 18, -11, 7); prismP(B.p(stone), L, 24.9, 25.0, true); gableP(B.p(glz), B.p(stone), -2, 18, -11, 7, 25.0, 1.1, true, 0.2);
  B.flush(g); return g; }};
place('nyqueenscourthouse');

// ===== Louis Armstrong Stadium, USTA Billie Jean King National Tennis Center (Rossetti Architects, opened for the 2018 US Open): 14,053
// seats, a terra cotta facade ("the terra cotta material contextually relates to the traditional brick buildings on the site") and a
// retractable roof (enwiki); aerial photo: a white roof of two long panels over the square bowl. Footprint = OSM w840573223 (app height 19.2 m). Estimates: the terra cotta drawn as vertical fins (red-brown),
// the bowl inside (blue seats, a blue court on a green surround: photo 2018), the roof at 19.2-23 m with the two panels and the open slot between them.
// Night: lit louvres and bowl. Frame: rot +23.5 deg; the stadium square along x / z.
LANDMARKS.nylouisarmstrong = {zh:'路易斯·阿姆斯特朗球场', en:'Louis Armstrong Stadium', cat:'new', r:PL.nylouisarmstrong.r, h:23,
  lt:{m:0, c:'#fff0d8', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nylouisarmstrong, Y0 = -PL.nylouisarmstrong.dy - 5, R0 = cleanP(D.r, 0.3);
  const lou = {c:'#a5583f', m:0, lk:0.5}, lou2 = {c:'#8e4934', m:0, lk:0.45}, conc = {c:'#c8c2b6', m:0, lk:0.4}, seat = {c:'#2f5d8c', m:0, lk:0.3};
  const roofW = {c:'#efeeea', m:0, lk:0.35}, stl = {c:'#9aa0a4', m:0, lk:0.3}, court = {c:'#3b6ea5', m:0, lk:0.3};
  const S = rectP(-55.4, 54.9, -44.8, 45.1), b = bbO(S);
  prismP(B.p(conc), R0, Y0, 2.0, true); prismP(B.p(conc), cleanP(clipX(R0, 54.9, 70), 0.3), 2, 9, true);
  // the louvred skin: vertical louvres on a dark frame, 2-19 m
  prismP(B.p(lou2), offP(S, 0.8), 2.0, 19.2, true);
  for (let i = 0; i < 4; i++){ const F = edgeF(S, i, 0.0), n = Math.floor(F.L/1.1);
    for (let k = 0; k < n; k++){ const u = (k + 0.5)*F.L/n; prismP(B.p(lou), [F.f(u - 0.12, 0, 0), F.f(u + 0.12, 0, 0), F.f(u + 0.32, 0, -0.5), F.f(u + 0.08, 0, -0.5)].map(p => [p[0], p[2]]), 2.5, 19.0, true); } }
  // the bowl: seats rising from the court (1 m) to the top tier under the roof edge (17 m)
  const Ci = rectP(-18, 18, -11, 11), Co = offP(S, 3.5);
  const ring = P => [P[0], [(P[0][0] + P[1][0])/2, P[0][1]], P[1], [P[1][0], (P[1][1] + P[2][1])/2], P[2], [(P[2][0] + P[3][0])/2, P[2][1]], P[3], [P[3][0], (P[3][1] + P[0][1])/2], P[0]];
  rakeP(B.p(conc), B.p(seat), ring(Ci), 1.0, ring(Co), 17.0, 14);
  flatP(B.p({c:'#3f7a4e', m:0, lk:0.3}), Ci, 1.0); flatP(B.p(court), rectP(-12, 12, -5.5, 5.5), 1.03);
  // the roof: two white panels along x with the opening between them, on a steel frame
  for (const [z0, z1] of [[b.z0 - 0.5, -9], [9, b.z1 + 0.5]]){ const P = rectP(b.x0 - 0.5, b.x1 + 0.5, z0, z1); prismP(B.p(roofW), P, 20.6, 21.6, false);
    const zc = (z0 + z1)/2; vaultP(B.p(roofW), b.x0 - 0.5, b.x1 + 0.5, zc, (z1 - z0)/2, 21.6, 23.0, 8, false); }
  for (let x = b.x0; x <= b.x1 + 0.1; x += b.w/8) for (const z of [b.z0, b.z1]) segP(B.p(stl), [x, 19.2, z], [x, 20.6, z], 0.3, 4);
  prismP(B.p(stl), rectP(b.x0, b.x1, -9.5, -8.5), 19.6, 20.6, false); prismP(B.p(stl), rectP(b.x0, b.x1, 8.5, 9.5), 19.6, 20.6, false);
  B.flush(g); return g; }};
place('nylouisarmstrong');

// ===== Terrace on the Park, Flushing Meadows-Corona Park (Port Authority Pavilion for the 1964-65 World's Fair; chief architect Allan
// Gordon Lorimer, built 1961-63): 120 ft (37 m) tall, about 160 by 210 ft (49 x 64 m); "four stilts, each 120 feet (37 m) tall, placed
// at the center of each side", holding the stairs and elevators, their tops linked by a ring-shaped girder near the top, so each
// facade reads as a "T"; an exhibit floor at ground level, the glass-walled restaurant on the upper levels, the roof built as a heliport
// and now an outdoor terrace (enwiki; infobox 36.6 m, 3 floors). Footprint = OSM w284860789. Photo (Commons): wide concrete stilts with a
// dark glazed strip, the cantilevered box with a recessed glass storey under a dark window band and a solid fascia, a rooftop block.
// Estimates: the stilt section 12 x 5.2 m, the box levels (soffit 21.6 m, recessed storey 23-27.6 m, window band 28.4-33 m), the low
// ground hall (inset 14 m), the rooftop block.
// Night: lit glazed restaurant storeys. Frame: rot +21.5 deg.
LANDMARKS.nyterracepark = {zh:'公园露台', en:'Terrace on the Park', cat:'old', r:PL.nyterracepark.r, h:36.6,
  lt:{m:1, c:'#ffe6c0', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyterracepark, Y0 = -PL.nyterracepark.dy - 5, R0 = cleanP(D.r, 0.3), b = bbO(R0);
  const conc = {c:'#cdbfa2', m:0, lk:0.5}, conc2 = {c:'#b9ab8f', m:0, lk:0.45}, gl = {c:'#2f3a42', m:1, fh:5.5, cw:1.6}, roofF = {c:'#7f7c75', m:0, lk:0.15}, lob = {c:'#3a3f44', glow:'#ffe6c0', gk:0.3};
  // low ground hall under the open space between the stilts
  const core = offP(R0, 14); prismP(B.p(conc2), core, Y0, 6, true); winsP(B.p(lob), core, 0.5, 5.5, 9, 3.6, 3.0, 4.6, 0.06, null); flatP(B.p(roofF), core, 6.02);
  // the four wide stilts at the middle of each side (stairs and elevators), a dark glazed strip down the middle of each
  for (const [x, z, w, d, ax] of [[b.cx, b.z0 + 2.6, 12, 5.2, 0], [b.cx, b.z1 - 2.6, 12, 5.2, 0], [b.x0 + 2.6, b.cz, 5.2, 12, 1], [b.x1 - 2.6, b.cz, 5.2, 12, 1]]){
    const P = rectR(x, z, w, d, 0); prismP(B.p(conc), P, Y0, 36.6, false); flatP(B.p(roofF), P, 36.62);
    const o = ax ? [x + (x < b.cx ? -2.65 : 2.65), z] : [x, z + (z < b.cz ? -2.65 : 2.65)];
    prismP(B.p(gl), ax ? rectR(o[0], o[1], 0.2, 2.2, 0) : rectR(o[0], o[1], 2.2, 0.2, 0), 0.5, 22.0, false); }
  // the cantilevered box: soffit slab, the recessed curved glass storey, the window band and the solid fascia
  prismP(B.p(conc), R0, 21.6, 23.2, false); flatP(B.p(conc2), R0, 21.58);
  const Rin = offP(cleanP(R0, 1.0), 5.5); prismP(B.p(gl), Rin, 23.2, 27.6, false); mullP(B.p(conc2), Rin, 23.2, 27.6, 2.4, 0.12, 0.02, null, 0.1);
  flatP(B.p(conc2), R0, 27.58); prismP(B.p(conc), R0, 27.6, 28.4, false); prismP(B.p(gl), offP(R0, 0.3), 28.4, 33.2, true);
  mullP(B.p(conc2), offP(R0, 0.3), 28.4, 33.2, 1.6, 0.1, 0.02, null, 0.08);
  prismP(B.p(conc), offP(R0, -0.1), 33.2, 36.6, false); flatP(B.p(roofF), R0, 35.6); prismP(B.p(conc2), offP(R0, 0.2), 36.6, 37.4, true);
  prismP(B.p(conc), rectR(b.cx - 6, b.cz - 8, 18, 14, 0), 35.6, 39.6); winsP(B.p(gl), rectR(b.cx - 6, b.cz - 8, 18, 14, 0), 36.2, 39.0, 3, 2.6, 2.0, 1.8, 0.06, null);
  nbP(B, D.nb); B.flush(g); return g; }};
place('nyterracepark');

// ===== Forest Hills Stadium, West Side Tennis Club (1923): "a 14,000 seat outdoor tennis stadium and concert venue" (enwiki), a
// horseshoe-shaped concrete stadium (target note; the OSM outline w250538373 is the horseshoe, open to the east). App height 16 m.
// Photo (enwiki lead image): a low podium wall round the field, the bowl rising behind it. Estimates: the rake from the 3 m podium wall to 14 m, the outer wall to 16 m with a band of arched openings, seat colour (bare
// concrete / green bench rows from the aerial photo). Night: floodlit concrete. Frame: rot -10.4 deg; the open end at +x.
LANDMARKS.nyforesthills = {zh:'森林山球场', en:'Forest Hills Stadium', cat:'old', r:PL.nyforesthills.r, h:16,
  lt:{m:0, c:'#fff0d8', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyforesthills, Y0 = -PL.nyforesthills.dy - 5, R = D.r;
  const conc = {c:'#cfc8b8', m:0, lk:0.5}, conc2 = {c:'#b4ad9e', m:0, lk:0.45}, seat = {c:'#8d9a87', m:0, lk:0.3}, dark = {c:'#3c3a37', m:0, lk:0.1};
  // inner chain: ring start (inner south end) to the inner north end; outer chain: from the outer north end round to the outer south end
  const iN = R.findIndex(p => Math.abs(p[0] - 54.7) < 0.6 && Math.abs(p[1] - 17.0) < 0.6);
  const inner = R.slice(0, iN + 1), outer = R.slice(iN + 1).reverse(), N = 30, Pi = resampL(inner, N), Po = resampL(outer, N);
  rakeP(B.p(conc2), B.p(seat), Pi, 3.0, Po.map((p, i) => [lerp(Pi[i][0], p[0], 0.94), lerp(Pi[i][1], p[1], 0.94)]), 14.0, 16);
  for (let i = 0; i < N - 1; i++){ const a = Pi[i], c = Pi[i + 1]; quadP(B.p(conc), [a[0], Y0, a[1]], [c[0], Y0, c[1]], [c[0], 3.0, c[1]], [a[0], 3.0, a[1]]); }
  // outer wall with arched openings, the solid ends of the horseshoe
  for (let i = 0; i < N - 1; i++){ const a = Po[i], c = Po[i + 1]; quadP(B.p(conc), [a[0], Y0, a[1]], [c[0], Y0, c[1]], [c[0], 16, c[1]], [a[0], 16, a[1]]);
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > 3){ const F = {f:(u, y, d) => { const t = u/L, x = lerp(a[0], c[0], t), z = lerp(a[1], c[1], t), nx = (c[1] - a[1])/L, nz = -(c[0] - a[0])/L; return [x + nx*(d + 0.06), y, z + nz*(d + 0.06)]; }};
      archP(B.p(dark), F, L/2, 4.0, Math.min(2.4, L*0.5), 2.6, 0); archP(B.p(dark), F, L/2, 0.3, Math.min(2.4, L*0.5), 1.8, 0); } }
  for (let i = 0; i < N - 1; i++){ const a = Po[i], c = Po[i + 1], a2 = [lerp(Pi[i][0], a[0], 0.94), lerp(Pi[i][1], a[1], 0.94)], c2 = [lerp(Pi[i + 1][0], c[0], 0.94), lerp(Pi[i + 1][1], c[1], 0.94)];
    quadP(B.p(conc), [a[0], 16, a[1]], [c[0], 16, c[1]], [c2[0], 16, c2[1]], [a2[0], 16, a2[1]]); quadP(B.p(conc), [a2[0], 14, a2[1]], [c2[0], 14, c2[1]], [c2[0], 16, c2[1]], [a2[0], 16, a2[1]]); }
  for (const [p, q] of [[Pi[0], Po[0]], [Pi[N - 1], Po[N - 1]]]){ const d = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(d[0], d[1]), nx = -d[1]/L*0.6, nz = d[0]/L*0.6;
    prismP(B.p(conc), [[p[0] - nx, p[1] - nz], [q[0] - nx, q[1] - nz], [q[0] + nx, q[1] + nz], [p[0] + nx, p[1] + nz]], Y0, 16, false); }
  nbP(B, D.nb); B.flush(g); return g; }};
place('nyforesthills');

// ===== Museum of the Moving Image, 36-01 35th Avenue, Astoria (opened 1988 in the former East Coast home of Paramount Pictures, enwiki;
// expansion by Leeser Architecture, 2011): "This rear façade was clad with 1,067 light-blue aluminum plate triangle wall panels"
// (BD+C). Footprint = OSM w280571506 (app height 19.5 m). Photo (Commons): the old studio building painted white, three storeys of large multi-pane windows between piers, a
// grey / dark-green rooftop volume set back. Estimates: the old building to 16 m on
// the 35th Avenue side, the rear strip (z < -6) as the light-blue triangle-clad expansion to the OSM 19.5 m, the glazed entrance on
// 35th Avenue (+z). Night: soft lit entrance.
// Frame: rot -31.6 deg; +z = 35th Avenue, -x = 36th Street, +x = 37th Street.
LANDMARKS.nykaufman = {zh:'动态影像博物馆', en:'Museum of the Moving Image', cat:'old', r:PL.nykaufman.r, h:19.5,
  lt:{m:0, c:'#e8f0ff', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nykaufman, Y0 = -PL.nykaufman.dy - 5, R0 = cleanP(D.r, 0.3);
  const buff = {c:'#ebe9e3', m:0, lk:0.45}, wht = {c:'#c3d9ea', m:0, lk:0.6, lc:'#dce8ff'}, wht2 = {c:'#a9c6dc', m:0, lk:0.55, lc:'#dce8ff'}, win = {c:'#3a4047', m:1, fh:4.8, cw:1.6};
  const lob = {c:'#5d6e78', glow:'#e6f0ff', gk:0.35}, roofF = {c:'#85827a', m:0, lk:0.15};
  const W = cleanP(clipZ(R0, -6, 40), 0.3), E = cleanP(clipZ(R0, -40, -6), 0.3);
  prismP(B.p(buff), W, Y0, 16, true); flatP(B.p(roofF), W, 16.02); corP(B.p(buff), W, 15.4, 0.6, 0.25);
  winsP(B.p(win), W, 1.2, 15, 4.9, 3.4, 2.6, 3.6, 0.06, i => edgeF(W, i).L > 5);
  mullP(B.p(buff), W, 0, 15.4, 3.4, 0.5, 0, i => edgeF(W, i).L > 5, 0.18);
  { const wb = bbO(W); const M = rectP(wb.x0 + 6, wb.x1 - 6, wb.z0 + 1, wb.z1 - 6); prismP(B.p({c:'#9ea3a6', m:0, lk:0.3}), M, 16, 19.5, true); flatP(B.p(roofF), M, 19.52);
    prismP(B.p({c:'#2f5a46', m:0, lk:0.3}), rectP(wb.x0 + 6, wb.x0 + 22, wb.z0 + 1, wb.z1 - 6), 16, 19.6, true); }
  prismP(B.p(wht), E, Y0, 19.5, true); flatP(B.p(roofF), E, 19.52);
  for (let i = 0; i < E.length; i++){ const F = edgeF(E, i, 0.05); if (F.L < 5) continue; const n = Math.floor(F.L/3.2);
    for (let y = 0.5; y < 18.5; y += 3.2) for (let k = 0; k < n; k++){ const u = (k + 0.5)*F.L/n, up = ((k + Math.round(y/3.2)) % 2) === 0;
      triP(B.p(up ? wht2 : wht), F.f(u - 1.55, y, 0), F.f(u + 1.55, y, 0), F.f(u, y + 3.1, up ? 0.12 : 0.04)); } }
  const iS = edgeBy(W, 0, 1, 0.8), F = edgeF(W, iS, 0.08); quadP(B.p(lob), F.f(F.L*0.55, 0.2, 0), F.f(F.L*0.95, 0.2, 0), F.f(F.L*0.95, 5.0, 0), F.f(F.L*0.55, 5.0, 0));
  B.flush(g); return g; }};
place('nykaufman');
}
