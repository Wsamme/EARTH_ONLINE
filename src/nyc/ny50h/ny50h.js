// ===== nyc/ny50h: New Jersey and Staten Island (City Brush lm50 / v48, New York 1:1): Journal Square, Downtown Jersey City, Newport,
// Exchange Place, Hoboken, Weehawken, the Meadowlands, Downtown Newark, Elizabeth, Paterson (Garret Mountain), St. George, Richmond
// Town, Lighthouse Hill, Tottenville and Rosebank.
// Heroes: Journal Squared Tower 2 (Handel Architects / Hollwich Kushner, 2021; Towers 1 and 3 as medium keys), the Hudson County
// Courthouse (Hugh Roberts, 1906-10), Newark City Hall (John H. & Wilson C. Ely, 1902-06) and MetLife Stadium (2010); then the Essex
// County Courthouse, the National Newark Building, the Prudential Center, Eleven 80, Jersey City City Hall, the Colgate Clock, Newport
// Tower, Hoboken City Hall, the Weehawken Water Tower, American Dream (several keys), Newark Broad Street station, the Union County
// Courthouse, the Hudson & Manhattan Railroad Powerhouse, Grace Church Van Vorst, Lambert Castle, SIUH Community Park, the Richmond
// County Courthouse, the Third County Courthouse at Historic Richmond Town, the Staten Island Range Light, the Conference House and the
// Alice Austen House.
// Each model is built in its own frame aligned with its real OSM footprint: FD = the OSM footprint ring (r, rs, holes h), the app's
// OSM building:part tiers (p = [base, top, ring]) and their setback stack (st), PL = the placements (anchor = the footprint centroid,
// rot from the minimum-area rectangle); generated from R/lm50/ref_ny50h.json + the lm50 OSM geometry by SC/lm50/ny50h/gen.py + emb.py
// (the ny50f / ny50g method). PL[k].dy = the app's base height minus the lowest ground under the footprint: walls go down that far
// (and 5 m more) so no key floats on a slope.
// Heights: verified values (enwiki / city lists, read 1 Dec 2026) where known; OSM / app values or estimates otherwise (labelled in the
// comments). Block-scoped: only LANDMARKS and SG_PLACES are touched. No names, logos, signs, numerals or text anywhere.
{
const PI = Math.PI, HP = PI/2, TAU = PI*2;
const FD = {"nyjcpowerhouse":{"r":[[-28.7,32.9],[-28.5,-34.1],[20.3,-34.3],[24.1,-30.5],[24.4,-18.8],[29.3,-18.7],[29.4,7.4],[32.2,7.4],[32.2,18.1],[29.5,18.1],[29.7,28.8],[25.9,32.9]]},"nyvanvorst":{"r":[[-16.1,-9.5],[17.3,-9.5],[17.3,-5.6],[19.9,-5.6],[19.9,3.4],[17.2,3.4],[17.2,7.5],[1.1,7.5],[1.1,11.3],[-16.1,11.3],[-16.1,3.8],[-18.0,3.8],[-18.0,-5.2],[-16.1,-5.2]]},"nylambertcastle":{"r":[[11.8,11.8],[-2.3,11.9],[-9.1,7.5],[-9.0,4.9],[-13.0,4.8],[-12.8,-3.0],[-11.8,-2.9],[-11.6,-9.6],[-6.3,-9.5],[-6.2,-11.9],[1.5,-11.7],[1.4,-9.6],[4.2,-9.5],[4.9,-10.8],[6.6,-11.7],[8.7,-11.9],[10.4,-11.1],[11.3,-9.1],[11.3,-7.2],[10.8,-5.7],[9.8,-4.7],[9.8,4.6],[11.8,4.6]]},"nyjsq2":{"r":[[-13.5,14.5],[-6.7,14.5],[-3.5,14.5],[7.6,14.5],[13.4,14.5],[13.5,-9.8],[13.5,-14.5],[0.0,-14.5],[-13.4,-14.5]],"nb":[[17.2,[[-10.2,-46.3],[-10.4,-25.7],[9.8,-25.9],[10.1,-46.5]],[]],[17.2,[[10.1,-46.5],[9.8,-25.9],[-10.4,-25.7],[-10.2,-46.3],[-15.7,-46.1],[-16.1,-23.1],[-15.8,-21.8],[-15.2,-20.9],[-14.4,-20.3],[-13.4,-20.1],[12.4,-20.2],[13.7,-20.4],[14.6,-21.1],[15.2,-22.0],[15.3,-23.0],[15.6,-46.6]],[]],[17.2,[[15.6,-46.6],[15.3,-23.0],[15.2,-22.0],[14.6,-21.1],[13.7,-20.4],[12.4,-20.2],[-13.4,-20.1],[-14.4,-20.3],[-15.2,-20.9],[-15.8,-21.8],[-16.1,-23.1],[-15.7,-46.1],[-32.2,-46.0],[-32.0,-41.8],[-44.6,-41.5],[-44.9,-46.0],[-55.0,-45.9],[-55.3,-13.2],[-23.1,-13.5],[-22.8,19.9],[-6.6,19.8],[-6.8,14.5],[7.7,14.5],[7.7,19.7],[22.7,19.4],[22.6,15.6],[45.5,15.5],[45.5,-6.8],[55.9,-7.0],[55.6,-46.9],[45.6,-46.8],[45.8,-43.1],[33.4,-42.8],[33.3,-46.7]],[]]]},"nyjsq1":{"r":[[-14.9,-13.7],[-15.2,14.1],[-8.8,14.1],[14.8,14.1],[15.1,-10.4],[15.2,-14.3],[4.9,-14.2],[-8.2,-13.9]],"nb":[[17.2,[[-11.5,13.9],[-10.8,-18.6],[-20.7,-18.6],[-20.5,14.0]],[]],[17.2,[[-10.8,-18.6],[-11.5,13.9],[-5.9,14.0],[-5.2,-18.6]],[]]]},"nyjsq3":{"r":[[16.0,13.7],[16.0,-13.7],[6.3,-13.8],[0.2,-13.8],[-6.0,-13.7],[-16.0,-13.6],[-16.0,13.8],[-4.5,13.8]]},"nyhudsoncourthouse":{"r":[[-21.4,-27.4],[20.6,-28.3],[21.4,-13.4],[24.7,-13.4],[24.7,-1.0],[24.7,12.4],[20.5,12.4],[20.4,28.4],[-0.7,28.1],[-21.0,27.8],[-21.1,11.2],[-24.9,11.3],[-25.0,0.3],[-25.1,-11.2],[-21.3,-11.2]]},"nynewarkcityhall":{"r":[[-23.4,36.9],[-23.3,23.2],[-22.3,23.2],[-22.2,11.3],[-24.9,11.3],[-24.9,-11.1],[-22.1,-11.1],[-22.1,-23.0],[-24.0,-23.0],[-24.0,-36.7],[-10.5,-36.7],[-10.5,-35.2],[8.0,-35.2],[8.0,-36.7],[21.8,-36.7],[21.7,-22.7],[19.7,-22.7],[19.6,-9.9],[27.7,-9.9],[27.7,-5.9],[31.5,-5.9],[31.5,-1.6],[31.5,2.1],[31.5,5.9],[27.6,5.9],[27.6,10.0],[19.5,10.0],[19.5,23.6],[21.6,23.6],[21.5,36.9],[7.9,36.9],[7.9,35.5],[-9.9,35.5],[-10.0,36.9]]},"nymetlifestadium":{"r":[[28.0,138.0],[43.5,133.9],[58.8,127.9],[69.5,122.3],[73.9,120.1],[87.7,110.7],[100.6,100.3],[104.8,84.2],[108.0,70.6],[110.9,56.6],[112.7,44.2],[114.2,29.7],[115.0,14.9],[115.2,-1.0],[115.1,-3.3],[114.5,-14.7],[114.5,-15.4],[113.1,-30.0],[111.3,-44.9],[107.7,-61.5],[103.4,-80.2],[99.6,-90.9],[96.2,-100.6],[82.0,-113.7],[65.1,-124.7],[52.8,-131.0],[48.0,-132.3],[31.2,-136.9],[14.0,-140.3],[-1.3,-140.9],[-13.0,-140.7],[-18.2,-140.6],[-18.8,-140.6],[-34.3,-136.6],[-49.2,-132.0],[-65.6,-124.5],[-67.5,-123.7],[-83.8,-113.8],[-99.7,-102.0],[-103.7,-86.6],[-107.8,-69.8],[-110.8,-54.3],[-113.1,-40.1],[-114.2,-26.1],[-114.9,-10.0],[-114.9,-5.2],[-114.9,1.4],[-114.9,6.8],[-113.6,23.9],[-111.7,39.0],[-108.7,56.1],[-104.4,76.8],[-98.5,98.6],[-87.9,110.5],[-75.1,119.1],[-71.6,121.5],[-55.1,129.3],[-35.6,135.9],[-17.2,139.5],[-0.9,140.7],[13.6,140.1]]},"nyessexcourthouse":{"r":[[-28.0,-18.2],[-28.0,19.4],[-0.8,19.4],[-0.8,22.0],[15.8,21.9],[15.8,18.0],[25.3,18.0],[25.3,9.7],[28.7,9.7],[28.7,-10.7],[25.6,-10.7],[25.6,-19.5],[16.5,-19.5],[16.5,-22.2],[-1.7,-22.2],[-1.7,-18.3]]},"nynationalnewark":{"r":[[37.3,-25.2],[27.3,-25.2],[27.1,-25.8],[-30.3,-27.8],[-30.3,29.5],[-10.0,28.9],[-9.8,28.1],[6.8,27.9],[6.8,28.6],[27.6,28.0],[26.9,-7.6],[37.2,-7.5]]},"nyprudentialcenter":{"r":[[-71.4,94.5],[-64.5,94.5],[50.1,94.5],[50.2,62.2],[42.0,62.2],[42.0,58.6],[50.1,58.6],[50.2,50.8],[52.3,50.7],[53.8,53.5],[54.7,54.9],[56.0,56.1],[58.9,57.5],[61.5,58.0],[64.3,58.1],[67.3,57.1],[69.6,55.6],[72.2,53.0],[73.2,51.2],[73.7,49.6],[74.1,46.9],[73.5,43.4],[72.0,40.5],[70.1,38.3],[67.4,36.7],[67.6,34.5],[74.8,34.4],[74.9,-64.5],[74.9,-67.9],[68.1,-67.9],[68.0,-70.2],[70.6,-71.8],[72.6,-74.2],[73.8,-76.7],[74.3,-79.7],[74.0,-82.8],[73.4,-85.3],[71.9,-87.6],[69.2,-89.8],[66.5,-91.1],[63.4,-91.6],[60.2,-91.2],[57.2,-90.0],[54.4,-87.7],[52.8,-85.2],[50.5,-85.1],[50.5,-92.4],[-48.5,-92.2],[-48.5,-72.8],[-71.6,-72.8],[-71.5,-16.4],[-71.6,-12.7],[-71.6,-11.3],[-71.6,-9.8],[-71.6,-7.6],[-71.5,-4.4],[-71.4,2.6],[-71.4,10.3],[-71.4,18.4],[-71.4,26.8],[-71.3,43.3],[-71.3,58.5],[-71.3,75.6]]},"nyeleven80":{"r":[[20.6,14.4],[-21.5,14.4],[-21.4,-9.3],[-21.4,-10.9],[-21.3,-13.1],[21.0,-15.7]]},"nyjcityhall":{"r":[[27.5,8.0],[27.5,18.9],[17.0,18.9],[17.0,24.5],[9.0,24.6],[9.0,22.7],[2.3,22.7],[2.3,23.5],[-11.5,23.5],[-11.5,22.4],[-18.5,22.4],[-18.5,24.8],[-26.2,24.9],[-26.2,17.9],[-25.3,17.9],[-25.3,16.6],[-26.1,16.6],[-26.1,7.8],[-26.1,6.8],[-24.5,6.8],[-24.5,4.4],[-26.8,4.4],[-26.8,-4.7],[-25.3,-4.7],[-25.3,-7.2],[-26.1,-7.2],[-26.1,-14.7],[-26.1,-15.7],[-25.4,-15.7],[-25.4,-17.0],[-26.8,-17.0],[-26.8,-24.7],[-18.5,-24.7],[-18.5,-22.8],[-11.6,-22.8],[-11.6,-23.6],[-5.1,-23.6],[2.1,-23.6],[2.1,-22.5],[9.1,-22.5],[9.1,-24.2],[16.7,-24.3],[16.7,-18.9],[27.5,-18.9],[27.5,-5.6],[29.2,-5.6],[29.2,8.0]]},"nynewporttower":{"r":[[31.6,16.4],[31.5,-17.7],[33.7,-17.9],[35.7,-18.7],[37.6,-20.2],[38.8,-22.1],[39.9,-24.8],[40.1,-27.4],[39.2,-29.8],[37.4,-31.8],[35.6,-33.2],[32.1,-33.7],[31.9,-37.6],[31.6,-47.6],[-32.3,-47.3],[-32.3,-41.1],[-32.3,-16.6],[-23.2,-16.8],[-23.1,-8.0],[-32.0,-8.4],[-31.9,12.1],[-23.2,12.3],[-23.1,14.7],[-23.0,20.7],[-31.5,20.8],[-31.6,51.2],[1.1,51.3],[15.9,51.4],[27.9,51.5],[32.3,38.2],[18.0,38.8],[18.0,25.7],[23.1,25.7],[22.6,17.0]],"p":[[0.0,162.0,[[27.2,11.2],[27.2,-34.0],[-21.6,-33.7],[-21.6,11.1]]]],"st":[[-5.0,162.0,[[[[27.2,11.2],[27.2,-34.0],[-21.6,-33.7],[-21.6,11.1]],[]]]]]},"nyhobokencityhall":{"r":[[-19.8,17.3],[-19.7,6.1],[-9.9,6.1],[-9.8,2.6],[-12.2,2.6],[-12.3,-1.5],[-9.8,-1.6],[-9.8,-5.1],[-19.6,-5.1],[-19.8,-17.2],[-9.0,-17.1],[7.6,-17.1],[7.6,-18.3],[17.1,-18.2],[17.1,-5.4],[16.2,-5.4],[16.2,-3.0],[16.2,3.1],[16.2,3.9],[17.4,4.0],[17.1,18.3],[8.0,18.2],[8.0,17.1],[-0.2,17.2]]},"nyweehawkentower":{"r":[[-5.3,6.2],[-5.3,-6.2],[5.3,-6.2],[5.3,6.2]]},"nynewarkbroad":{"r":[[28.9,-6.0],[29.4,-0.8],[32.9,-1.0],[33.1,1.0],[33.4,3.1],[50.0,2.8],[65.5,4.5],[64.9,10.7],[48.0,8.3],[33.4,8.7],[33.5,10.1],[21.3,10.6],[21.3,9.1],[-18.0,10.7],[-18.0,9.5],[-23.4,9.7],[-23.6,8.3],[-26.2,8.7],[-26.2,7.2],[-27.8,7.2],[-28.1,-3.0],[-55.4,-2.1],[-79.3,-1.6],[-79.2,-6.2],[-34.3,-8.1],[16.8,-9.5],[35.1,-11.2],[41.0,-11.6],[41.0,-8.2],[41.0,-7.1]]},"nyunioncourthouse":{"r":[[17.1,6.2],[17.1,18.7],[44.1,18.7],[44.1,6.4],[55.9,6.4],[55.9,-11.3],[44.1,-11.3],[44.1,-23.4],[17.1,-23.4],[17.2,-11.5],[13.4,-11.5],[13.4,-20.0],[-15.5,-20.0],[-15.5,-4.3],[-6.1,-4.3],[-6.0,0.3],[-22.9,0.3],[-22.9,-30.3],[-45.0,-30.2],[-45.0,15.3],[-33.9,15.3],[-33.9,32.1],[-5.3,32.1],[-5.3,18.9],[11.7,18.9],[11.7,12.3],[13.1,12.3],[13.1,6.2]]},"nysiballpark":{"r":[[62.6,43.7],[71.6,32.1],[78.8,17.0],[81.0,-12.8],[76.6,-34.0],[73.6,-45.2],[68.0,-53.9],[59.6,-64.8],[49.6,-72.4],[41.1,-76.9],[31.2,-80.0],[21.3,-81.3],[10.7,-80.6],[-2.1,-77.7],[-6.4,-89.6],[-73.1,-63.2],[-73.1,75.6],[-17.5,77.2],[-17.1,78.5],[10.0,78.4],[10.0,77.0],[70.4,77.1],[69.8,55.5],[61.4,55.7],[60.9,44.4]]},"nyrichmondcourthouse":{"r":[[-4.6,2.3],[-4.4,37.9],[-20.7,38.0],[-20.7,-23.5],[-4.8,-23.6],[-4.8,-19.2],[34.4,-19.5],[34.5,2.0],[2.0,2.2]]},"nyrichmondtown":{"r":[[6.9,-8.9],[0.0,-8.9],[-6.9,-8.9],[-7.0,-4.7],[-14.0,-4.7],[-14.0,2.7],[-7.0,2.7],[-7.0,9.7],[0.0,9.7],[7.2,9.7],[7.2,2.7],[13.9,2.7],[13.9,-4.8],[7.0,-4.8]],"p":[[0.0,11.3,[[-0.1,9.6],[7.3,9.8],[7.1,2.6],[13.9,2.7],[13.8,-4.6],[7.0,-4.7],[6.9,-9.0],[0.1,-8.8]]],[0.0,11.4,[[-13.9,2.7],[-6.8,2.8],[-6.9,9.6],[-0.1,9.6],[0.1,-8.8],[-7.0,-8.9],[-7.0,-4.6],[-14.0,-4.7]]]],"st":[[-5.0,11.3,[[[[7.3,9.8],[7.1,2.6],[13.9,2.7],[13.8,-4.6],[7.0,-4.7],[6.9,-9.0],[-7.0,-8.9],[-7.0,-4.6],[-14.0,-4.7],[-13.9,2.7],[-6.8,2.8],[-6.9,9.6]],[]]]],[11.3,11.4,[[[[-13.9,2.7],[-6.8,2.8],[-6.9,9.6],[-0.1,9.6],[0.1,-8.8],[-7.0,-8.9],[-7.0,-4.6],[-14.0,-4.7]],[]]]]]},"nysilight":{"r":[[-1.5,3.5],[-3.5,1.5],[-3.5,-1.5],[-1.5,-3.6],[1.5,-3.6],[3.5,-1.5],[3.5,1.5],[1.5,3.5]]},"nyconference":{"r":[[-6.7,7.0],[-6.7,-7.0],[6.7,-7.0],[6.7,7.0]]},"nyaliceausten":{"r":[[6.9,10.2],[4.8,10.2],[-1.7,10.2],[-1.7,9.6],[-2.7,9.6],[-3.5,8.7],[-3.5,7.6],[-2.6,6.6],[-1.7,6.6],[-1.7,5.4],[-4.1,5.4],[-4.1,1.3],[-10.6,1.3],[-10.6,-1.2],[-10.6,-1.7],[-10.6,-2.5],[-10.6,-5.4],[-3.7,-5.4],[-3.7,-9.0],[-1.5,-8.9],[5.0,-9.0],[6.9,-8.9],[6.9,0.6],[6.9,1.7],[6.9,2.8]]},"nyamericandream":{"r":[[-104.9,-117.7],[-101.9,-112.0],[-114.8,-106.0],[-127.9,-99.8],[-130.0,-104.2],[-125.3,-106.5],[-138.0,-136.3],[-139.5,-139.8],[-143.9,-150.1],[-229.3,-150.1],[-210.1,-107.3],[-244.4,-90.9],[-239.4,-79.7],[-218.9,-33.4],[-196.2,-3.3],[-195.3,-2.2],[-177.9,34.5],[-152.1,68.2],[-116.6,51.8],[-106.0,41.2],[-100.1,35.0],[-87.2,38.0],[-75.5,40.5],[-54.8,45.1],[-44.0,47.4],[-33.8,49.6],[-14.0,53.9],[-6.6,55.7],[-36.5,135.6],[54.3,228.9],[62.9,236.2],[72.0,242.6],[81.0,246.0],[89.8,247.9],[99.6,248.8],[110.2,247.3],[121.4,244.3],[128.9,240.4],[135.8,235.3],[142.8,228.2],[149.0,219.9],[153.0,211.7],[155.7,203.5],[157.2,193.0],[156.7,184.9],[154.7,176.2],[153.2,168.8],[148.8,160.1],[150.5,158.5],[134.8,143.0],[132.8,110.6],[114.3,91.7],[113.8,52.0],[167.0,15.8],[166.2,-70.6],[165.8,-97.1],[163.3,-143.7],[163.2,-150.1],[-92.2,-150.1]]},"nyamericandream_b":{"r":[[28.6,54.5],[28.6,13.0],[28.6,8.4],[28.6,-94.3],[-18.9,-93.9],[-18.9,-88.2],[-18.9,-65.7],[-18.9,-58.4],[-19.1,20.4],[-50.1,21.4],[-49.6,56.8],[28.6,90.8]],"nb":[[8.6,[[40.9,27.1],[40.9,36.8],[49.0,36.9],[49.0,27.2]],[]],[8.6,[[32.8,36.7],[32.5,27.1],[28.5,27.1],[28.5,36.7]],[]],[8.6,[[32.5,27.1],[32.8,36.7],[40.9,36.8],[40.9,27.1]],[]]]},"nyamericandream_c":{"r":[[18.3,-110.4],[10.1,-109.3],[-17.6,-105.4],[-17.0,-101.6],[-16.1,-95.9],[-19.9,-95.2],[-27.1,-76.8],[-54.7,-6.6],[-56.1,-3.2],[-57.4,0.1],[-93.6,92.2],[-96.3,98.9],[-104.6,119.9],[56.7,119.9],[56.7,97.5],[47.1,93.7],[55.7,66.6],[56.2,65.3],[56.7,64.0],[56.7,-190.1],[8.5,-190.1]],"nb":[[10.2,[[-47.0,-49.2],[-47.5,-50.9],[-53.1,-53.0],[-53.1,-51.6],[-50.2,-41.5]],[]],[6.1,[[-56.9,-7.3],[-59.4,-0.7],[-57.5,0.2],[-54.7,-6.5]],[]],[5.1,[[-102.9,96.1],[-100.0,89.4],[-102.1,88.7],[-105.1,95.4]],[]],[5.1,[[-95.3,91.4],[-98.1,98.1],[-96.4,98.8],[-93.5,92.2]],[]]]},"nyamericandream_d":{"r":[[10.2,94.9],[17.6,75.4],[38.0,22.2],[44.1,6.3],[42.6,4.2],[42.7,3.1],[55.6,-48.6],[59.3,-63.7],[56.0,-90.1],[33.0,-87.1],[28.6,-86.6],[24.2,-86.2],[-12.2,-82.6],[-14.0,-96.6],[-38.6,-96.6],[-38.6,143.4],[-29.1,143.4],[-7.2,87.8]],"nb":[[7.0,[[33.0,-87.1],[32.4,-93.3],[23.6,-92.3],[24.1,-86.1]],[]]]},"nyamericandream_e":{"r":[[19.5,-27.5],[6.1,-40.9],[-5.6,-40.5],[-8.3,-34.6],[-8.2,-25.2],[-16.3,-25.1],[-21.5,-13.5],[-21.5,33.2],[20.6,33.2]]},"nyamericandream_f":{"r":[[20.2,-10.8],[51.5,-10.2],[54.9,-10.1],[58.2,-10.1],[60.5,-10.0],[83.2,-9.6],[83.3,-14.1],[83.4,-18.4],[96.6,-18.0],[96.4,-24.9],[84.5,-24.8],[84.3,-52.3],[74.3,-76.2],[-52.7,-76.2],[-53.0,-40.7],[-62.5,-41.3],[-62.9,-31.2],[-53.0,-31.3],[-53.6,98.5],[19.9,107.9]],"nb":[[6.3,[[58.1,-4.0],[58.2,-10.1],[51.4,-10.2],[51.3,-4.3]],[]]]}};
const PL = {"nyjcpowerhouse":{"lat":40.7205743,"lon":-74.0358885,"rot":-0.1413,"r":47,"dy":1.1,"dyc":0.8},"nyvanvorst":{"lat":40.7227392,"lon":-74.0444907,"rot":-0.1209,"r":24,"dy":1.1,"dyc":0.8},"nylambertcastle":{"lat":40.9001885,"lon":-74.1728637,"rot":-0.29952,"r":20,"dy":6.6,"dyc":3.7},"nyjsq2":{"lat":40.7322088,"lon":-74.0606924,"rot":-0.15923,"r":75,"dy":1.3,"dyc":1.1},"nyjsq1":{"lat":40.732522,"lon":-74.061219,"rot":-0.14956,"r":29,"dy":1.0,"dyc":0.8},"nyjsq3":{"lat":40.732412,"lon":-74.0601748,"rot":-0.14776,"r":24,"dy":0.8,"dyc":0.7},"nyhudsoncourthouse":{"lat":40.7316267,"lon":-74.0574954,"rot":0.76145,"r":38,"dy":1.8,"dyc":0.8},"nynewarkcityhall":{"lat":40.7317724,"lon":-74.1735817,"rot":-0.42137,"r":47,"dy":0.8,"dyc":0.7},"nymetlifestadium":{"lat":40.8135228,"lon":-74.0743485,"rot":0.21313,"r":146,"dy":1.9,"dyc":1.3},"nyessexcourthouse":{"lat":40.7371971,"lon":-74.1788308,"rot":-0.39494,"r":41,"dy":3.9,"dyc":2.3},"nynationalnewark":{"lat":40.7366836,"lon":-74.1708125,"rot":-0.43543,"r":48,"dy":0.9,"dyc":0.7},"nyprudentialcenter":{"lat":40.7335017,"lon":-74.1711352,"rot":-0.35624,"r":121,"dy":2.0,"dyc":0.9},"nyeleven80":{"lat":40.7370166,"lon":-74.1701199,"rot":-0.44743,"r":29,"dy":0.9,"dyc":0.7},"nyjcityhall":{"lat":40.7177473,"lon":-74.0431032,"rot":-0.15265,"r":39,"dy":1.0,"dyc":0.8},"nynewporttower":{"lat":40.7269343,"lon":-74.0355541,"rot":-0.1183,"r":63,"dy":3.1,"dyc":1.2},"nyhobokencityhall":{"lat":40.7372413,"lon":-74.0313903,"rot":-0.22856,"r":29,"dy":2.0,"dyc":1.0},"nyweehawkentower":{"lat":40.7745523,"lon":-74.0203075,"rot":-0.50764,"r":11,"dy":0.9,"dyc":0.8},"nynewarkbroad":{"lat":40.7474655,"lon":-74.1719466,"rot":-0.3197,"r":82,"dy":6.9,"dyc":4.4},"nyunioncourthouse":{"lat":40.6621807,"lon":-74.2161013,"rot":-0.07932,"r":60,"dy":5.9,"dyc":2.2},"nysiballpark":{"lat":40.6455133,"lon":-74.0764515,"rot":0.52604,"r":114,"dy":9.4,"dyc":8.2},"nyrichmondcourthouse":{"lat":40.6430098,"lon":-74.0765674,"rot":0.51999,"r":48,"dy":7.3,"dyc":3.7},"nyrichmondtown":{"lat":40.5709388,"lon":-74.1456303,"rot":0.15576,"r":18,"dy":1.9,"dyc":1.1},"nysilight":{"lat":40.5760723,"lon":-74.1412475,"rot":0.3111,"r":7,"dy":1.5,"dyc":1.1},"nyconference":{"lat":40.5031291,"lon":-74.25322,"rot":0.37985,"r":13,"dy":3.8,"dyc":2.1},"nyaliceausten":{"lat":40.6151196,"lon":-74.0630252,"rot":0.56363,"r":15,"dy":0.6,"dyc":0.6},"nyamericandream":{"lat":40.8076963,"lon":-74.0703726,"rot":-0.78003,"r":277,"dy":4.4,"dyc":2.2},"nyamericandream_b":{"lat":40.8104238,"lon":-74.070261,"rot":-0.3709,"r":102,"dy":1.0,"dyc":0.9},"nyamericandream_c":{"lat":40.8093464,"lon":-74.0680215,"rot":-0.78003,"r":201,"dy":2.7,"dyc":2.7},"nyamericandream_d":{"lat":40.8094052,"lon":-74.0663586,"rot":-0.78003,"r":152,"dy":4.6,"dyc":3.3},"nyamericandream_e":{"lat":40.8079663,"lon":-74.067648,"rot":-0.78003,"r":44,"dy":1.4,"dyc":1.1},"nyamericandream_f":{"lat":40.8109209,"lon":-74.0651565,"rot":-0.65273,"r":115,"dy":5.5,"dyc":5.4}};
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
// ---- ny50h helpers
// resample a closed ring by angle round (cx, cz): n points where rays from the centre meet the ring (star-shaped rings only)
function rayRing(P, n, cx, cz){
  cx = cx || 0; cz = cz || 0; const out = [];
  for (let i = 0; i < n; i++){ const a = TAU*i/n, dx = Math.cos(a), dz = Math.sin(a); let best = 0;
    for (let j = 0; j < P.length; j++){ const p = P[j], q = P[(j + 1) % P.length], ex = q[0] - p[0], ez = q[1] - p[1], den = dx*ez - dz*ex;
      if (Math.abs(den) < 1e-9) continue; const t = ((p[0] - cx)*ez - (p[1] - cz)*ex)/den, u = ((p[0] - cx)*dz - (p[1] - cz)*dx)/den;
      if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6 && t > best) best = t; }
    out.push([cx + dx*best, cz + dz*best]); }
  return out;
}
// superellipse ring (rounded rectangle): half-widths ax, az, exponent e, n points, starting at angle 0 like rayRing
function supRing(ax, az, e, n, cx, cz){ const out = []; for (let i = 0; i < n; i++){ const a = TAU*i/n, c = Math.cos(a), s = Math.sin(a);
  const r = 1/Math.pow(Math.pow(Math.abs(c)/ax, e) + Math.pow(Math.abs(s)/az, e), 1/e); out.push([(cx || 0) + c*r, (cz || 0) + s*r]); } return out; }
const lerpR = (A, Bq, t) => A.map((p, i) => [lerp(p[0], Bq[i][0], t), lerp(p[1], Bq[i][1], t)]);
// a band of quads between two equal-length rings (closed): A at ya, Bq at yb
function bandR(o, A, ya, Bq, yb){ const n = A.length; for (let i = 0; i < n; i++){ const j = (i + 1) % n; quadP(o, [A[i][0], ya, A[i][1]], [A[j][0], ya, A[j][1]], [Bq[j][0], yb, Bq[j][1]], [Bq[i][0], yb, Bq[i][1]]); } }
// closed-ring version of rakeP (seat rows between ring A at ya and ring Bq at yb, `rows` risers)
function rakeR(oS, oR, A, ya, Bq, yb, rows){ for (let r = 0; r < rows; r++){ const t0 = r/rows, t1 = (r + 1)/rows, P0 = lerpR(A, Bq, t0), P1 = lerpR(A, Bq, t1), y0 = lerp(ya, yb, t0), y1 = lerp(ya, yb, t1);
  bandR(oR, P0, y0, P0, y1); bandR(oS, P0, y1, P1, y1); } }
// a hipped roof over a rectangle x0..x1, z0..z1 from eaves y0 to ridge y0 + rh (ridge along the longer side), ov = overhang
function hipRect(o, x0, x1, z0, z1, y0, rh, ov){
  ov = ov || 0; x0 -= ov; x1 += ov; z0 -= ov; z1 += ov; const w = x1 - x0, d = z1 - z0, h = Math.min(w, d)/2;
  if (w >= d){ const a = [x0 + h, y0 + rh, (z0 + z1)/2], b = [x1 - h, y0 + rh, (z0 + z1)/2];
    quadP(o, [x0, y0, z0], [x1, y0, z0], b, a); quadP(o, [x1, y0, z1], [x0, y0, z1], a, b); triP(o, [x0, y0, z1], [x0, y0, z0], a); triP(o, [x1, y0, z0], [x1, y0, z1], b); }
  else { const a = [(x0 + x1)/2, y0 + rh, z0 + h], b = [(x0 + x1)/2, y0 + rh, z1 - h];
    quadP(o, [x1, y0, z0], [x1, y0, z1], b, a); quadP(o, [x0, y0, z1], [x0, y0, z0], a, b); triP(o, [x0, y0, z0], [x1, y0, z0], a); triP(o, [x1, y0, z1], [x0, y0, z1], b); }
}
// a mansard round a rectangle-ish ring P: steep lower slope from y0 (ring P) to y1 (inset ins), then a flat top
function mansP(o, oTop, P, y0, y1, ins){ const Q = offP(P, ins); loftP(o, [ring3(P, y0), ring3(Q, y1)], false); flatP(oTop, Q, y1); return Q; }
// octagon ring round (cx, cz) with circumradius r (flat side facing +x when rot = PI/8)
const octR = (cx, cz, r, rot) => { const a = []; for (let i = 0; i < 8; i++){ const t = (rot === undefined ? PI/8 : rot) + TAU*i/8; a.push([cx + Math.cos(t)*r, cz + Math.sin(t)*r]); } return a; };
// a classical pediment (triangle prism) on an edge frame: from u0 to u1 at height y, rise h, depth d0..d1 proud of the wall
function pedP(o, F, u0, u1, y, h, d0, d1){ const um = (u0 + u1)/2;
  triP(o, F.f(u0, y, d1), F.f(u1, y, d1), F.f(um, y + h, d1)); triP(o, F.f(u0, y, d0), F.f(um, y + h, d0), F.f(u1, y, d0)); quadP(o, F.f(u0, y, d0), F.f(u0, y, d1), F.f(um, y + h, d1), F.f(um, y + h, d0));
  quadP(o, F.f(um, y + h, d0), F.f(um, y + h, d1), F.f(u1, y, d1), F.f(u1, y, d0)); }
// a slab in an edge frame: from u0 to u1, heights y0..y1, depth d0..d1 proud of the wall (a box aligned with the edge)
function slabF(o, F, u0, u1, y0, y1, d0, d1){ const P = [F.f(u0, 0, d0), F.f(u1, 0, d0), F.f(u1, 0, d1), F.f(u0, 0, d1)].map(p => [p[0], p[2]]); prismP(o, area2(P) < 0 ? P.reverse() : P, y0, y1); }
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

// ===== MetLife Stadium, East Rutherford (opened 2010; 82,500 seats, enwiki): an open-air bowl that completely surrounds the field,
// "The base of the stadium's facade is clad in limestone-like stonework while the rest of the stadium is distinguished by an outer skin
// of aluminum louvers and glass and by interior lighting capable of switching colors" (blue for the Giants, green for the Jets); a
// lighted BIPV "solar ring" on the upper rim (2012; 47 frames, LED-lit in blue / green and other hues); four 30 x 116 ft HD boards hang
// from the corners of the upper deck; the upper bowl is raked so it does not overhang (enwiki). Footprint ~910 x 740 ft (Thornton
// Tomasetti / ICE). Plan = the OSM stadium outline w24221553 (the app draws the relation r8791630 on it).
// Photos (Commons): the louvres are horizontal slats in one continuous band over a dark glazed ground storey; a grey fascia band and
// the rim with the solar-ring frames on steel posts crown it. Estimates (labelled): overall height 54 m (skyscraperpage: roof 177 ft
// "from Google Earth"), the bowl section (field wall, lower bowl
// to 15 m, the suite / club ring 15-26 m, the upper bowl 26-47 m, the concourse roof and rim to 50 m, the solar-ring fascia 50-54 m),
// the field-level ring (from the aerial photo), the ground storey 8 m, louvres every 0.95 m to 42 m, the fascia to 47.4 m. Seats grey (photos). No logos, no field
// markings but the boundary lines, no sponsor names on the boards or gates (the gate buildings stay app blocks).
// Night: the glass behind the louvres and the solar ring glow and cycle blue <-> green (lt cycle); the suite glass is lit.
// Frame: rot +12.2 deg; z = the long axis of the field (end zones at -z NNW and +z SSE).
LANDMARKS.nymetlifestadium = {zh:'大都会人寿体育场', en:'MetLife Stadium', cat:'new', r:PL.nymetlifestadium.r, h:54,
  lt:{m:0, c:'#3a78ff', k:1.0, e:1, anim:'cycle', c2:'#2fcf6a'}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nymetlifestadium, Y0 = -PL.nymetlifestadium.dy - 5, N = 120;
  const stone = {c:'#d8d0c0', m:0, lk:0.12}, alu = {c:'#c9ced2', m:0, lk:0.25}, glow = {c:'#9fb4c8', m:0, lk:1.25}, glass = {c:'#2e3a46', m:1, fh:4.0, cw:3.0};
  const seat = {c:'#5d636b', m:0, lk:0.05}, riser = {c:'#3f444b', m:0, lk:0.05}, conc = {c:'#8d8f8c', m:0, lk:0.05}, dark = {c:'#2b3036', m:0, lk:0.05};
  const turf = {c:'#4c8a3e', m:0, lk:0.15}, line = {c:'#f2f2ee', m:0, lk:0.2}, ring = {c:'#a9b6c4', m:0, lk:1.4}, board = {c:'#1d2228', glow:'#5a7fa8', gk:0.35};
  const Po = rayRing(cleanP(D.r, 0.15), N), Pf = supRing(41, 67, 4.2, N);
  const R = t => lerpR(Pf, Po, t);
  // field and its surround (the field wall ring is the edge of the lower bowl)
  capH(B.p(conc), Pf, [rectP(-34, 34, -60, 60).reverse()], 0.08); for (let x = -34; x < 34; x += 8.5) for (let z = -60; z < 60; z += 10) flatP(B.p(turf), rectP(x, x + 8.5, z, z + 10), 0.1);
  for (const P of [rectP(-24.4, 24.4, -54.9, 54.9)]) for (let i = 0; i < 4; i++){ const a = P[i], b = P[(i + 1) % 4], ux = b[0] - a[0], uz = b[1] - a[1], L = Math.hypot(ux, uz), nx = -uz/L*0.15, nz = ux/L*0.15;
    quadP(B.p(line), [a[0] - nx, 0.16, a[1] - nz], [b[0] - nx, 0.16, b[1] - nz], [b[0] + nx, 0.16, b[1] + nz], [a[0] + nx, 0.16, a[1] + nz]); }
  for (const z of [-45.7, 45.7]) quadP(B.p(line), [-24.4, 0.16, z - 0.15], [24.4, 0.16, z - 0.15], [24.4, 0.16, z + 0.15], [-24.4, 0.16, z + 0.15]);
  bandR(B.p(dark), Pf, 0, Pf, 1.3);
  // lower bowl, the suite / club ring with its glass, the upper bowl, the rear parapet
  rakeR(B.p(seat), B.p(riser), R(0.0), 1.3, R(0.36), 15.0, 22);
  bandR(B.p(dark), R(0.36), 15.0, R(0.36), 16.1); bandR(B.p(conc), R(0.36), 15.0, R(0.40), 15.0);
  bandR(B.p(glass), R(0.40), 15.0, R(0.40), 25.0); bandR(B.p(dark), R(0.395), 25.0, R(0.43), 25.0);
  bandR(B.p(dark), R(0.43), 24.0, R(0.43), 26.2);
  rakeR(B.p(seat), B.p(riser), R(0.43), 26.2, R(0.90), 47.0, 26);
  bandR(B.p(dark), R(0.90), 47.0, R(0.90), 48.6); bandR(B.p(conc), R(0.90), 48.6, Po, 48.6);
  // underside of the upper bowl seen from the suite ring (a plain soffit) and the suite floors' slab edges
  bandR(B.p(conc), R(0.43), 24.0, R(0.90), 46.0);
  // outer skin (photos): a glazed ground storey between limestone-like piers under a canopy, then the continuous band of horizontal
  // aluminium louvres over the glass of the concourses (glowing at night), a grey fascia band, the rim with the lighted solar ring on
  // its steel frames
  const Pg = offP(Po, 1.2), Pb = offP(Po, 0.6);
  bandR(B.p(glass), Pb, Y0, Pb, 8.0); bandR(B.p(stone), offP(Po, -0.1), Y0, offP(Po, -0.1), 0.4);
  for (let i = 0; i < N; i += 3){ const p = Po[i], q = Po[(i + 1) % N], a2 = Math.atan2(q[1] - p[1], q[0] - p[0]); boxP(B.p(stone), 2.0, 8.4 - Y0, 1.2, p[0], Y0, p[1], -a2); }
  bandR(B.p(dark), offP(Po, -1.2), 7.6, offP(Po, -1.2), 8.2); bandR(B.p(dark), offP(Po, -1.2), 8.2, Pg, 8.2);
  bandR(B.p(glow), Pg, 8.2, Pg, 42.0);
  for (let y = 8.6; y < 41.6; y += 0.95) bandR(B.p(alu), offP(Po, -0.15), y, offP(Po, -0.55), y + 0.42);
  for (let i = 0; i < N; i += 2){ const p = offP(Po, 0.3)[i]; segP(B.p(dark), [p[0], 8.2, p[1]], [p[0], 42.0, p[1]], 0.12, 4); }
  bandR(B.p(alu), offP(Po, -0.3), 42.0, offP(Po, -0.3), 47.4); bandR(B.p(alu), offP(Po, -0.3), 47.4, Pg, 47.4);
  bandR(B.p(conc), R(0.90), 48.6, Pg, 48.6);
  // the rim (aerial photo): the lighted solar-ring frames tilt in over the top rows on steel posts standing on the outer wall
  bandR(B.p(alu), offP(Po, 0.4), 47.4, offP(Po, 0.4), 49.0);
  bandR(B.p(ring), offP(Po, 0.6), 53.6, R(0.86), 50.6);
  for (let i = 0; i < N; i += 3){ const p = offP(Po, 0.6)[i], q = R(0.86)[i], m = lerpR([p], [q], 0.5)[0];
    segP(B.p(dark), [p[0], 47.4, p[1]], [p[0], 53.8, p[1]], 0.2, 4); segP(B.p(dark), [q[0], 47.0, q[1]], [q[0], 50.6, q[1]], 0.14, 4); segP(B.p(dark), [p[0], 53.8, p[1]], [q[0], 50.8, q[1]], 0.12, 4); }
  bandR(B.p(dark), offP(Po, 0.6), 53.7, offP(Po, 0.6), 54.1);
  // the four corner HD boards hanging from the upper-deck corners (abstract colour, no images)
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]){ const a = Math.atan2(sz*67, sx*41), i = Math.round(((a + TAU) % TAU)/TAU*N) % N, p = R(0.86)[i];
    const ry = Math.atan2(-p[0], -p[1]) + PI; const W = 35.4, Hb = 9.1;
    boxP(B.p(board), W, Hb, 1.2, p[0], 38.0, p[1], ry + PI/2 * 0);
    segP(B.p(dark), [p[0], 47.1, p[1]], [p[0], 50.0, p[1]], 0.4, 4); }
  B.flush(g);
  return g; }};
place('nymetlifestadium');

// ===== Hudson County Courthouse (Justice William J. Brennan Jr. Courthouse), 583 Newark Avenue, Jersey City (Hugh Roberts, 1906-10):
// Beaux-Arts, "six-story", granite from Hallowell, Maine; "the front of the building is visually dominated by four Corinthian columns
// and a frieze above the main entrance"; a glass dome over a three-storey rotunda (enwiki). Photos (Commons, 2020): a rusticated
// granite ground storey with three round-arched doors behind a broad flight of steps; two main storeys with paired windows in bays
// between pilasters; the central pavilion with four Corinthian columns in antis between solid end piers, a deep entablature, an attic
// with corner blocks and a pediment holding a lunette; the wings end in a modillioned cornice and a plain attic. Aerial photo: copper
// hipped roofs round a flat centre and an octagonal drum with a low copper dome. Plan = OSM w25197377 (pavilions on both long sides).
// Estimates (no published height; proportions from the photos): belt course 6 m, wing cornice 17.6-18.8 m, attic to 20.5 m, central
// attic 22.6 m, corner blocks 23.6 m, pediment apex 27.2 m; drum 22.6-26 m, dome to 29.6 m. No lettering on the frieze.
// Night: floodlit granite (warm), lit windows behind.
// Frame: rot +43.6 deg; +x = the Newark Avenue front (NE, the steps), -x = the rear pavilion (SW), z = the long axis (NW-SE).
LANDMARKS.nyhudsoncourthouse = {zh:'哈德逊县法院', en:'Hudson County Courthouse', cat:'old', r:PL.nyhudsoncourthouse.r, h:29.6,
  lt:{m:0, c:'#ffe1b6', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyhudsoncourthouse, Y0 = -PL.nyhudsoncourthouse.dy - 5;
  const gr = {c:'#d9d3c6', m:0, lk:0.6}, gr2 = {c:'#c8c1b2', m:0, lk:0.5}, win = {c:'#323a42', m:1, fh:5.0, cw:1.6}, spand = {c:'#6f9a8b', m:0, lk:0.2};
  const cop = {c:'#7a998d', m:0, lk:0.25}, roofF = {c:'#9a968e', m:0, lk:0.1}, door = {c:'#3b3326', glow:'#ffd49a', gk:0.4}, lamp = {c:'#2a2a2a'}, lampG = {c:'#fff0c8', glow:'#ffe2a6', gk:0.9};
  const R0 = cleanP(D.r, 0.3), YB = 6.0, YC = 17.6, YW = 20.5, YE = 17.2, YA = 22.6;
  const wing = i => edgeF(R0, i).L > 9;
  // granite plinth, rusticated ground storey (bands), the belt course, the main storeys, cornice with modillions, the wing attic
  prismP(B.p(gr2), offP(R0, -0.2), Y0, 0.9, true);
  prismP(B.p(gr), R0, 0.9, YW, true);
  bandsP(B.p(gr2), R0, 0.9, YB - 0.4, 0.62, 0.1, 0.05, null);
  corP(B.p(gr2), R0, YB, 0.8, 0.25);
  winsP(B.p(win), R0, 2.2, 5.0, 10, 5.4, 1.5, 2.7, 0.07, wing);
  pairWinP(B.p(win), R0, 7.8, 12.0, 10, 5.4, 1.15, 3.6, 0.42, wing);
  pairWinP(B.p(spand), R0, 11.4, 12.4, 10, 5.4, 1.15, 0.9, 0.42, wing);
  pairWinP(B.p(win), R0, 12.4, 16.2, 10, 5.4, 1.15, 3.3, 0.42, wing);
  mullP(B.p(gr2), R0, YB + 0.8, YC, 5.4, 0.9, 0, wing, 0.25);
  corP(B.p(gr2), R0, YC, 1.2, 0.85); modP(B.p(gr2), R0, YC + 0.1, 1.1, 0.7);
  corP(B.p(gr2), R0, YW - 0.35, 0.35, 0.2);
  // roof: copper hips round the flat centre, the octagonal drum and low copper dome with a skylight lantern
  const RI = offP(R0, 0.8); loftP(B.p(cop), [ring3(RI, YW), ring3(offP(R0, 8.5), YW + 2.6)], false); flatP(B.p(roofF), offP(R0, 8.5), YW + 2.6);
  const oc = octR(0, 0, 7.2); prismP(B.p(gr), oc, YW + 2.0, 26.0, true); corP(B.p(gr2), oc, 25.6, 0.5, 0.35);
  for (let i = 0; i < 8; i++){ const F = edgeF(oc, i, 0.05); archP(B.p(win), F, F.L/2, 23.6, 2.2, 1.0, 0); }
  domeP(B.p(cop), 0, 0, 26.1, 29.2, 6.8, 16, 5, B.p(gr2), 8); cylP(B.p(gr2), 0, 0, 29.0, 29.6, 1.2, 1.0, 8);
  // the two central pavilions (front +x with the steps, rear -x): end piers, four Corinthian columns in antis before a recessed loggia,
  // entablature, attic with corner blocks, pediment with a lunette, three arched doors in the rusticated ground storey
  for (const s of [1, -1]){
    const xf = s > 0 ? 24.72 : -25.0, z0 = s > 0 ? -13.4 : -11.2, z1 = s > 0 ? 12.4 : 11.3, L = z1 - z0, zc = (z0 + z1)/2;
    const F = {L, ux:0, uz:s, nx:s, nz:0, f:(u, y, d) => [xf + s*(d || 0), y, s > 0 ? z0 + u : z1 - u]};
    // loggia: the shaded wall between the end piers with its windows, the four columns standing proud on a stylobate
    const shade = {c:'#a8a193', m:0, lk:0.45};
    quadP(B.p(shade), F.f(3.6, YB + 0.8, 0.03), F.f(L - 3.6, YB + 0.8, 0.03), F.f(L - 3.6, YE, 0.03), F.f(3.6, YE, 0.03));
    for (let k = 0; k < 3; k++){ const u = 3.6 + (L - 7.2)*(k + 0.5)/3;
      quadP(B.p(win), F.f(u - 1.2, 7.8, 0.06), F.f(u + 1.2, 7.8, 0.06), F.f(u + 1.2, 11.8, 0.06), F.f(u - 1.2, 11.8, 0.06));
      quadP(B.p(win), F.f(u - 1.0, 12.8, 0.06), F.f(u + 1.0, 12.8, 0.06), F.f(u + 1.0, 15.6, 0.06), F.f(u - 1.0, 15.6, 0.06));
      slabF(B.p(gr2), F, u - 1.5, u + 1.5, YB + 0.8, YB + 1.6, 0, 0.5); }
    slabF(B.p(gr2), F, 3.0, L - 3.0, YB + 0.4, YB + 0.8, 0, 2.0);
    colsP(B.p(gr), B.p(gr2), F, 4.8, L - 4.8, 4, 1.0, YB + 0.8, YE, 0.72, 12);
    for (const u of [1.8, L - 1.8]) for (let y = YB + 1.6; y < YE - 1; y += 3.4){ const p = F.f(u, y, 0.08); boxP(B.p(gr2), 1.6, 1.4, 0.2, p[0], y, p[2], HP); }
    slabF(B.p(gr2), F, -0.4, L + 0.4, YE, YE + 0.5, -0.2, 2.0); slabF(B.p(gr), F, -0.2, L + 0.2, YE + 0.5, YW - 0.6, -0.1, 1.9);
    slabF(B.p(gr2), F, -0.6, L + 0.6, YW - 0.6, YW + 0.4, -0.3, 2.6);
    slabF(B.p(gr), F, 0, L, YW + 0.4, YA, -2.2, 0.1); slabF(B.p(gr2), F, -0.2, L + 0.2, YA - 0.3, YA, -2.3, 0.3);
    slabF(B.p(gr), F, 0, 3.0, YA, YA + 1.0, -2.2, 0.2); slabF(B.p(gr), F, L - 3.0, L, YA, YA + 1.0, -2.2, 0.2);
    pedP(B.p(gr), F, 3.4, L - 3.4, YA, 27.2 - YA, -2.2, 0.15); pedP(B.p(gr2), F, 3.0, L - 3.0, YA - 0.05, 27.6 - YA, 0.15, 0.55);
    archP(B.p(win), F, L/2, YA + 0.4, 3.0, 0.3, 0.17);
    for (const du of [-3.3, 0, 3.3]){ archP(B.p(door), F, L/2 + du, 1.0, 2.3, 3.0, 0.07); archP(B.p(gr2), F, L/2 + du, 0.85, 2.9, 3.0, 0.03); }
    // the broad flight of steps (front only) with its cheek blocks and lanterns
    if (s > 0){ for (let k = 0; k < 6; k++) slabF(B.p(gr2), F, 2.4, L - 2.4, -1.5, 0.15*(k + 1), 0.02, 5.4 - k*0.75);
      for (const u of [1.6, L - 1.6]){ slabF(B.p(gr), F, u - 1.4, u + 1.4, -1.5, 2.0, 0.02, 5.6); const p = F.f(u, 0, 4.6); lanternP(B, lamp, lampG, [p[0], 2.0, p[2]], 1.6); } }
  }
  B.flush(g);
  return g; }};
place('nyhudsoncourthouse');

// ===== Newark City Hall, 920 Broad Street (John H. & Wilson C. Ely, 1902-06; NRHP 1978): "a five-story Beaux Arts style building with a
// golden dome"; the dome was covered in 24-carat gold in 1986 (enwiki). Photos (Commons): white granite; a rusticated base of two storeys
// (raised basement and ground floor); a giant Corinthian order over the next two storeys - columns in antis in the projecting corner
// pavilions, engaged columns along the fronts, the grand stair up to the main floor in the middle of the Broad Street front; an
// entablature, an attic storey with small windows, a cornice and a parapet; low copper roofs; the ribbed gilded dome on a drum over the
// centre with a lantern. Plan = OSM w387208849 (the Broad Street front with its central and corner pavilions on -x; the rear wing on +x).
// Estimates (no published height): base 7 m, giant order 7.6-19.5 m, attic to 24.5 m, parapet 26 m; the drum 26-30 m (r 6.8 m from the
// aerial photo), the dome to 36 m, the lantern to 38.5 m; the rear wing 20 m.
// Night: floodlit granite (warm white), the gilded dome glowing, lit windows.
// Frame: rot -24.1 deg; -x = Broad Street (WNW, the front), +x = the rear wing (ESE), -z = NNE (Green Street side), +z = Franklin Street.
LANDMARKS.nynewarkcityhall = {zh:'纽瓦克市政厅', en:'Newark City Hall', cat:'old', r:PL.nynewarkcityhall.r, h:38.5,
  lt:{m:0, c:'#ffe6c0', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nynewarkcityhall, Y0 = -PL.nynewarkcityhall.dy - 5;
  const gr = {c:'#e1ddd3', m:0, lk:0.6}, gr2 = {c:'#cdc7ba', m:0, lk:0.5}, win = {c:'#343c44', m:1, fh:4.0, cw:1.6};
  const cop = {c:'#6f9488', m:0, lk:0.2}, gold = {c:'#d8a536', m:0, lk:0.8, glow:'#e0a840', gk:0.22}, roofF = {c:'#9d9a93', m:0, lk:0.1}, door = {c:'#3b3326', glow:'#ffd49a', gk:0.4};
  const R0 = cleanP(D.r, 0.3), YB = 7.0, YO = 19.5, YE = 21.5, YA = 24.5, YP = 26.0;
  const main = clipX(R0, -40, 21.9), wing = cleanP(clipX(R0, 19.0, 40), 0.2);
  const big = i => edgeF(main, i).L > 5;
  // rear wing (plain granite, four storeys)
  prismP(B.p(gr2), wing, Y0, 20.0); winsP(B.p(win), wing, 2.0, 18.5, 4.2, 3.4, 1.3, 2.4, 0.06, i => edgeF(wing, i).L > 4); corP(B.p(gr2), wing, 19.4, 0.6, 0.3);
  // main block: plinth, rusticated base, belt, giant-order storeys, entablature, attic, cornice, parapet
  prismP(B.p(gr2), offP(main, -0.2), Y0, 0.8, true); prismP(B.p(gr), main, 0.8, YP, true);
  bandsP(B.p(gr2), main, 0.8, YB - 0.3, 0.7, 0.1, 0.05, null);
  winsP(B.p(win), main, 1.2, 2.6, 10, 4.4, 1.3, 1.3, 0.07, big); winsP(B.p(win), main, 3.6, 6.2, 10, 4.4, 1.4, 2.5, 0.07, big);
  corP(B.p(gr2), main, YB, 0.6, 0.3);
  winsP(B.p(win), main, 8.6, 12.6, 10, 4.4, 1.5, 3.8, 0.07, big); winsP(B.p(win), main, 14.0, 17.8, 10, 4.4, 1.5, 3.6, 0.07, big);
  winsP(B.p(gr2), main, 12.8, 13.6, 10, 4.4, 1.9, 0.6, 0.1, big);
  for (let i = 0; i < main.length; i++){ const F = edgeF(main, i, 0); if (F.L < 8) continue; const n = Math.max(2, Math.round(F.L/4.4) + 1);
    colsP(B.p(gr), B.p(gr2), F, 0.9, F.L - 0.9, n, 0.55, YB + 0.6, YO, 0.6, 10); }
  corP(B.p(gr2), main, YO, 0.5, 0.45); corP(B.p(gr), main, YO + 0.5, YE - YO - 0.5, 0.25); corP(B.p(gr2), main, YE - 0.3, 0.4, 0.55);
  winsP(B.p(win), main, YE + 0.6, YA - 0.8, 10, 4.4, 1.2, 1.5, 0.07, big);
  corP(B.p(gr2), main, YA - 0.2, 0.9, 0.9); modP(B.p(gr2), main, YA - 0.1, 1.1, 0.7);
  corP(B.p(gr), offP(main, 0.4), YA + 0.7, YP - YA - 0.7, 0);
  // low copper roofs and the flat centre
  loftP(B.p(cop), [ring3(offP(main, 0.8), YP), ring3(offP(main, 6.0), YP + 1.6)], false); flatP(B.p(roofF), offP(main, 6.0), YP + 1.6);
  // the drum (columns between round-headed windows), the ribbed gilded dome, the lantern
  const cx = -1.2, cz = 0;
  const C24 = []; for (let i = 0; i < 24; i++){ const a = TAU*i/24; C24.push([cx + Math.cos(a)*6.85, cz + Math.sin(a)*6.85]); }
  cylP(B.p(gr), cx, cz, YP + 1.0, 30.0, 6.8, 6.8, 24); corP(B.p(gr2), C24, 29.5, 0.6, 0.35);
  colRingP(B.p(gr), B.p(gr2), cx, cz, 7.1, 12, YP + 1.2, 29.4, 0.32);
  for (let i = 0; i < 12; i++){ const a = TAU*(i + 0.5)/12, p = [cx + Math.cos(a)*6.85, cz + Math.sin(a)*6.85], F = {L:2, ux:-Math.sin(a), uz:Math.cos(a), nx:Math.cos(a), nz:Math.sin(a), f:(u, y, d) => [p[0] + -Math.sin(a)*(u - 1) + Math.cos(a)*(d || 0), y, p[1] + Math.cos(a)*(u - 1) + Math.sin(a)*(d || 0)]};
    archP(B.p(win), F, 1, 27.6, 1.2, 1.2, 0.03); }
  domeP(B.p(gold), cx, cz, 30.1, 36.2, 6.5, 24, 7, B.p(gold), 12);
  cylP(B.p(gr), cx, cz, 35.8, 37.4, 1.3, 1.3, 12); domeP(B.p(gold), cx, cz, 37.4, 38.2, 1.45, 12, 3); segP(B.p(gold), [cx, 38.1, cz], [cx, 38.5, cz], 0.1, 4, 0.02);
  // the grand stair in the middle of the Broad Street front, with its landing and cheek walls; three doors behind
  const FS = {L:22.4, ux:0, uz:-1, nx:-1, nz:0, f:(u, y, d) => [-24.9 - (d || 0), y, 11.2 - u]};
  for (let k = 0; k < 10; k++) slabF(B.p(gr2), FS, 4.0, 18.4, -1.0, 0.5*(k + 1), 0.02, 7.0 - k*0.62);
  for (const u of [3.2, 19.2]) slabF(B.p(gr), FS, u - 0.8, u + 0.8, -1.0, 5.4, 0.02, 7.2);
  for (const du of [-3.2, 0, 3.2]) archP(B.p(door), FS, 11.2 + du, 5.0, 2.2, 3.0, 0.08);
  B.flush(g);
  return g; }};
place('nynewarkcityhall');

// ===== Journal Squared, Journal Square, Jersey City (Handel Architects with Hollwich Kushner; Kushner Real Estate Group): three point
// towers - Tower 1 (2016) 175 m / 54 floors, Tower 2 (2021) 229.8 m / 68 floors, Tower 3 (2024) 193 m / 60 floors (enwiki + the
// Jersey City tallest list). Architect (handelarchitects.com): "The massing of the towers steps back as it rises"; "Entrances to the
// buildings are marked by massive indents in the towers that taper as they rise"; several large vertical glazing strips break up each
// tower, smaller ones flank the entrances and glow at night; "a grid of white metal panels and punched windows" with "thin metal panels
// in varying shades of blue" marking the windows on alternating sides; an interconnected 8th-floor podium links the three; Dezeen: the
// recessed cuts are in the north and south facades, aligned with the entrances. Plans = the OSM tower outlines w633148077 / w1185956830 /
// w633148079; the shared podium = the OSM / app outline w633148082 (rebuilt with its courtyard pieces in the Tower 2 / Tower 1 keys at the
// app's 17.2 m: their hulls hide it). Estimates (labelled): storey heights (height / floors), window module 3.0 m, the entrance indents (10 m wide at the base,
// tapering to a 4 m glazed strip), the upper step-backs (one side of each tower stops some floors below the roof, from photos).
// Night: lit windows, the glazed strips glow.
// Frame (all three): rot about -8.6 deg; -z = north (Pavonia Avenue side), +z = south (the PATH plaza), +x = east.
const jsqWall = {c:'#eceeec', m:0, lk:0.25}, jsqWin = {c:'#2f3a46', m:1, fh:3.3, cw:1.5}, jsqStrip = {c:'#3a4e62', m:1, fh:3.3, cw:2.0, glow:'#9ec4e8', gk:0.12};
const jsqBlue = [{c:'#7d9cc0', m:0, lk:0.2}, {c:'#a9c3df', m:0, lk:0.2}], jsqLob = {c:'#3b4652', glow:'#ffe2b0', gk:0.3}, jsqRoof = {c:'#8f9396', m:0, lk:0.1};
// one tower: rectangle P (local), roof H, floor height fh; o.step = [side ('e'|'w'), fraction of the width, height where it stops]
function jsqTower(B, P, H, fh, o){
  const b = bbO(P), y0 = 6.0, Y0 = o.y0 === undefined ? -5 : o.y0;
  const tiers = [[Y0, H, b.x0, b.x1]];
  if (o.step){ const [sd, f, ys] = o.step, cut = b.w*f; tiers[0] = sd === 'e' ? [Y0, H, b.x0, b.x1 - cut] : [Y0, H, b.x0 + cut, b.x1]; tiers.push(sd === 'e' ? [Y0, ys, b.x1 - cut, b.x1] : [Y0, ys, b.x0, b.x0 + cut]); }
  for (const [ya, yb, xa, xb] of tiers){ const Q = rectP(xa, xb, b.z0, b.z1);
    prismP(B.p(jsqWall), Q, ya, yb); flatP(B.p(jsqRoof), offP(Q, 0.4), yb + 0.03); prismP(B.p(jsqWall), offP(Q, -0.1), yb - 0.1, yb + 1.4, true);
    for (let i = 0; i < 4; i++){ const F = edgeF(Q, i, 0.06), n = Math.floor(F.L/3.0), s0 = (F.L - n*3.0)/2;
      for (let y = y0 + 0.9, f = 0; y + 1.9 < yb - 0.5; y += fh, f++) for (let k = 0; k < n; k++){ const u = s0 + k*3.0 + 1.5;
        quadP(B.p(jsqWin), F.f(u - 1.0, y, 0), F.f(u + 1.0, y, 0), F.f(u + 1.0, y + 1.9, 0), F.f(u - 1.0, y + 1.9, 0));
        const sg = ((f + k) & 1) ? 1 : -1, ub = u + sg*1.25; if ((f*7 + k*3 + i) % 3 !== 0) quadP(B.p(jsqBlue[(f + i) & 1]), F.f(ub - 0.22, y - 0.1, 0.02), F.f(ub + 0.22, y - 0.1, 0.02), F.f(ub + 0.22, y + 2.0, 0.02), F.f(ub - 0.22, y + 2.0, 0.02)); } } }
  // glazed lobby storey round the foot, the entrance indents on the north and south faces tapering into glazed strips
  prismP(B.p(jsqLob), offP(P, 0.5), Y0, y0, true);
  for (const zf of [b.z0 - 0.08, b.z1 + 0.08]){ const s = zf < b.cz ? -1 : 1;
    for (const [ya, yb, w] of [[0, 22, 10], [22, 44, 8], [44, 66, 6], [66, H - 2, 4]]){
      const x0 = b.cx + (o.dx || 0) - w/2, x1 = b.cx + (o.dx || 0) + w/2; quadP(B.p(jsqStrip), [x0, ya, zf], [x1, ya, zf], [x1, yb, zf], [x0, yb, zf]);
      for (const x of [x0, x1]) boxP(B.p(jsqWall), 0.5, yb - ya, 0.6, x, ya, zf + s*0.25); } }
  // a second glazed strip on the east and west faces (the large strips "break up" the mass)
  for (const xf of [b.x0 - 0.08, b.x1 + 0.08]){ const zc = b.cz + (o.dz || 0); quadP(B.p(jsqStrip), [xf, 8, zc - 1.6], [xf, 8, zc + 1.6], [xf, H*0.92, zc + 1.6], [xf, H*0.92, zc - 1.6]); }
}
LANDMARKS.nyjsq2 = {zh:'Journal Squared 二号塔', en:'Journal Squared Tower 2', cat:'new', r:PL.nyjsq2.r, h:229.8,
  lt:{m:1, c:'#dfe9f5', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyjsq2;
  jsqTower(B, rectP(-13.45, 13.45, -14.5, 14.5), 229.8, 229.8/68, {step:['e', 0.36, 211.0], y0:-PL.nyjsq2.dy - 5});
  // the shared podium (app outline w633148082, app height 17.2 m): white panels, glazed retail along the ground
  for (const [hh, PD] of D.nb || []){ const Q = cleanP(PD, 0.2); prismP(B.p(jsqWall), Q, -PL.nyjsq2.dy - 5, 17.2); flatP(B.p(jsqRoof), Q, 17.23); prismP(B.p(jsqLob), offP(Q, 0.4), -PL.nyjsq2.dy - 5, 5.2, true);
    winsP(B.p(jsqWin), Q, 6.4, 16.2, 3.4, 3.0, 2.0, 1.9, 0.06, i => edgeF(Q, i).L > 4); prismP(B.p(jsqWall), offP(Q, -0.1), 16.4, 18.2, true); }
  B.flush(g);
  return g; }};
place('nyjsq2');
LANDMARKS.nyjsq1 = {zh:'Journal Squared 一号塔', en:'Journal Squared Tower 1', cat:'new', r:PL.nyjsq1.r, h:175,
  lt:{m:1, c:'#dfe9f5', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  jsqTower(B, rectP(-15.1, 15.0, -14.1, 14.1), 175, 175/54, {step:['w', 0.33, 162.0], y0:-PL.nyjsq1.dy - 5});
  for (const [hh, PD] of FD.nyjsq1.nb || []){ const Q = cleanP(PD, 0.2); prismP(B.p(jsqWall), Q, -PL.nyjsq1.dy - 5, hh); flatP(B.p(jsqRoof), Q, hh + 0.03); prismP(B.p(jsqLob), offP(Q, 0.4), -PL.nyjsq1.dy - 5, 5.2, true);
    winsP(B.p(jsqWin), Q, 6.4, hh - 1, 3.4, 3.0, 2.0, 1.9, 0.06, i => edgeF(Q, i).L > 4); }
  B.flush(g);
  return g; }};
place('nyjsq1');
LANDMARKS.nyjsq3 = {zh:'Journal Squared 三号塔', en:'Journal Squared Tower 3', cat:'new', r:PL.nyjsq3.r, h:193,
  lt:{m:1, c:'#dfe9f5', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB();
  jsqTower(B, rectP(-16.0, 16.0, -13.7, 13.75), 193, 193/60, {step:['e', 0.33, 180.0], y0:-PL.nyjsq3.dy - 5});
  B.flush(g);
  return g; }};
place('nyjsq3');

// ===== Essex County Courthouse (Historic Courthouse), Newark (Cass Gilbert, 1904-07; NRHP 1975): "Modern Renaissance", marble from South
// Dover NY on a granite base; "the main front faces east down Market Street" up a broad flight of steps; a pediment (inscription -
// none here) with nine allegorical statues above it; three main entrances; "the facade rises 64 feet above grade on the High Street
// side"; 153 x 189 ft; a four-storey rotunda inside under a Tiffany skylight (NRHP nomination text; Cass Gilbert Society). Plan = OSM
// w310459623. Estimates: storey heights, the front order and pediment, the low skylight lantern over the rotunda (its outside form is
// not described in the sources), the steps. The statues are left out (only their plinths). Night: floodlit marble.
// Frame: rot -22.6 deg; +x = the Market Street front (ESE), -x = High Street (WNW).
LANDMARKS.nyessexcourthouse = {zh:'埃塞克斯县法院', en:'Essex County Courthouse', cat:'old', r:PL.nyessexcourthouse.r, h:24,
  lt:{m:0, c:'#ffe6c4', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyessexcourthouse, Y0 = -PL.nyessexcourthouse.dy - 5;
  const mb = {c:'#e4e0d6', m:0, lk:0.6}, mb2 = {c:'#cfc9bc', m:0, lk:0.5}, gran = {c:'#a39d92', m:0, lk:0.35}, win = {c:'#353c44', m:1, fh:4.2, cw:1.6};
  const roofF = {c:'#8f8d88', m:0, lk:0.1}, glz = {c:'#7d93a0', m:0, lk:0.2, glow:'#ffe2b0', gk:0.15}, door = {c:'#3b3326', glow:'#ffd49a', gk:0.4};
  const R0 = cleanP(D.r, 0.3), YB = 6.5, YO = 16.0, YC = 18.0, YT = 19.5;
  const big = i => edgeF(R0, i).L > 6;
  prismP(B.p(gran), offP(R0, -0.2), Y0, 1.6, true); prismP(B.p(mb), R0, 1.6, YT, true);
  bandsP(B.p(mb2), R0, 1.6, YB - 0.3, 0.7, 0.1, 0.05, null); corP(B.p(mb2), R0, YB, 0.6, 0.3);
  winsP(B.p(win), R0, 2.6, 5.4, 10, 4.2, 1.4, 2.4, 0.07, big);
  winsP(B.p(win), R0, 7.6, 11.2, 4.4, 4.2, 1.5, 3.2, 0.07, big); winsP(B.p(win), R0, 12.0, 15.2, 10, 4.2, 1.4, 2.8, 0.07, big);
  mullP(B.p(mb2), R0, YB + 0.6, YO, 4.2, 0.8, 0, big, 0.3);
  corP(B.p(mb2), R0, YO, YC - YO, 0.35); corP(B.p(mb2), R0, YC, 0.6, 0.8); modP(B.p(mb2), R0, YC + 0.05, 1.1, 0.6);
  corP(B.p(mb), offP(R0, 0.3), YC + 0.6, YT - YC - 0.6, 0);
  flatP(B.p(roofF), offP(R0, 0.5), YT + 0.02);
  // the rotunda skylight lantern in the eastern part (low glazed hip), two small side lights
  const L0 = rectR(6, 0, 16, 16, 0); prismP(B.p(mb2), L0, YT, YT + 1.6, true); hipP(B.p(glz), L0, YT + 1.6, YT + 4.2, 5.5);
  for (const z of [-13, 13]){ const L1 = rectR(6, z, 6, 6, 0); prismP(B.p(mb2), L1, YT, YT + 1.0, true); hipP(B.p(glz), L1, YT + 1.0, YT + 2.4, 2.2); }
  // the Market Street front: a pavilion with six engaged columns, entablature, pediment, statue plinths; three doors; the broad steps
  const F = {L:21.0, ux:0, uz:1, nx:1, nz:0, f:(u, y, d) => [28.9 + (d || 0), y, -11 + u]};
  colsP(B.p(mb), B.p(mb2), F, 1.4, F.L - 1.4, 6, 0.8, YB + 0.6, YO, 0.62, 10);
  slabF(B.p(mb2), F, -0.3, F.L + 0.3, YO, YC + 0.6, -0.1, 1.6);
  pedP(B.p(mb), F, -0.3, F.L + 0.3, YC + 0.6, 4.2, -0.2, 1.4);
  for (let k = 0; k < 9; k++){ const u = 1.5 + k*(F.L - 3)/8, y = k < 4.5 ? YC + 0.6 + (k/4)*4.2*0.0 : YC + 0.6; const p = F.f(u, 0, 0.6); boxP(B.p(mb2), 0.9, 0.7, 0.9, p[0], YT + 0.2, p[2], 0); }
  for (const du of [-4.5, 0, 4.5]) archP(B.p(door), F, F.L/2 + du, 1.7, 2.4, 3.0, 0.07);
  for (let k = 0; k < 8; k++) slabF(B.p(gran), F, 2.0, F.L - 2.0, Y0 + 5, 1.6 - k*0.2, 0.02, 2.0 + k*1.1);
  B.flush(g);
  return g; }};
place('nyessexcourthouse');

// ===== Prudential Center, 25 Lafayette Street, Newark (Populous with Morris Adjmi Architects, 2007; enwiki): an arena box faced in dark grey
// stone / metal with large red-brown panels either side of a central glass curtain wall on the Mulberry Street front, and two tall
// glazed cylinders at its corners (photo, Commons "Prudential Center front"; aerial photo: a white roof over the bowl). Plan = OSM
// w1421198650 (the two drum bulges on the +x front). Estimates: wall height 30 m, cylinders 32.5 m (photo proportions), the roof
// crown 34 m, the panel layout. No logos or names (plain panels).
// Night: the glass cylinders and curtain wall lit, the red panels washed.
// Frame: rot -20.4 deg; +x = the Mulberry Street front (ESE), -z = NNE (Edison Place), +z = Lafayette Street.
LANDMARKS.nyprudentialcenter = {zh:'保德信中心', en:'Prudential Center', cat:'new', r:PL.nyprudentialcenter.r, h:34,
  lt:{m:0, c:'#fff0dc', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyprudentialcenter, Y0 = -PL.nyprudentialcenter.dy - 5;
  const st = {c:'#4c4f53', m:0, lk:0.25}, red = {c:'#8c3a2c', m:0, lk:0.5}, gl = {c:'#3e5262', m:1, fh:4.5, cw:1.8}, cyl = {c:'#6f8a9c', m:1, fh:3.0, cw:1.2};
  const roofW = {c:'#e3e4e0', m:0, lk:0.1}, mul = {c:'#9aa3a8', m:0, lk:0.2}, lob = {c:'#39434c', glow:'#ffe0ae', gk:0.35};
  const R0 = cleanP(D.r.filter(p => !(p[0] > 50.3 && (Math.hypot(p[0] - 62.8, p[1] - 47.0) < 12.5 || Math.hypot(p[0] - 62.9, p[1] + 80.2) < 12.5))), 0.3);
  prismP(B.p(st), R0, Y0, 30.0, true); flatP(B.p(roofW), offP(R0, 0.6), 30.02); prismP(B.p(st), offP(R0, -0.1), 29.6, 31.0, true);
  prismP(B.p(lob), offP(R0, 0.4), 0, 5.0, true);
  // the raised white roof over the bowl
  const Rr = supRing(52, 68, 3.5, 48, 0, -8); loftP(B.p(roofW), [ring3(Rr, 30.0), ring3(offP(Rr, 8), 33.4), ring3(offP(Rr, 20), 34.2)], true);
  // the Mulberry Street front: red panels either side of the glass curtain wall
  const FE = {L:99, ux:0, uz:-1, nx:1, nz:0, f:(u, y, d) => [74.95 + (d || 0), y, 34.4 - u]};
  for (const [u0, u1] of [[6, 32], [64, 92]]) quadP(B.p(red), FE.f(u0, 6, 0.08), FE.f(u1, 6, 0.08), FE.f(u1, 26, 0.08), FE.f(u0, 26, 0.08));
  quadP(B.p(gl), FE.f(35, 5.5, 0.06), FE.f(61, 5.5, 0.06), FE.f(61, 27, 0.06), FE.f(35, 27, 0.06));
  mullP(B.p(mul), [FE.f(35, 0, 0.1), FE.f(61, 0, 0.1), FE.f(61, 0, -1), FE.f(35, 0, -1)].map(p => [p[0], p[2]]), 5.5, 27, 2.0, 0.12, 0.02, i => i === 0, 0.15);
  // the other fronts: red panel bands over the glazed foot
  for (let i = 0; i < R0.length; i++){ const F = edgeF(R0, i, 0); if (F.L < 40 || Math.abs(F.nx - 1) < 0.1) continue;
    for (let u = 8; u + 24 < F.L - 6; u += 34) quadP(B.p(red), F.f(u, 8, 0.08), F.f(u + 24, 8, 0.08), F.f(u + 24, 25, 0.08), F.f(u, 25, 0.08)); }
  // the two glazed corner drums
  for (const [cx, cz] of [[62.8, 47.0], [62.9, -80.2]]){ cylP(B.p(cyl), cx, cz, Y0, 32.5, 11.2, 11.2, 28); flatP(B.p(roofW), (() => { const P = []; for (let i = 0; i < 28; i++){ const a = TAU*i/28; P.push([cx + Math.cos(a)*11.2, cz + Math.sin(a)*11.2]); } return P; })(), 32.52);
    for (let y = 4.5; y < 32; y += 4.5) latheP(B.p(mul), cx, cz, [[11.3, y], [11.3, y + 0.25]], 28, false); }
  B.flush(g);
  return g; }};
place('nyprudentialcenter');

// ===== Richmond County Courthouse, 18 Richmond Terrace, St. George (Carrère & Hastings, 1919; enwiki gives the address): a limestone
// courthouse with a hexastyle Corinthian portico and pediment facing Richmond Terrace and the harbour (photo, Commons 2013) and a long
// hip-roofed wing behind along Stuyvesant Place (aerial photo). Anchor note resolved: OSM names the footprint "Staten Island Supreme
// Courthouse" (the court that sat in it); its address 18 Richmond Terrace is the enwiki location of the 1919 courthouse and the photo
// matches - same building, the OSM outline w241853995 is used. Height: OSM 21.5 m (unverified) taken for the ridge of the hip roof;
// the portico order (columns 2.5-13.5 m), the pediment apex 20.5 m and the storey heights are estimates from the photo.
// Night: floodlit limestone.
// Frame: rot +29.8 deg; +x = Richmond Terrace (ENE, the portico), -z = NNW; the hip-roofed wing = x -21..-5 along z.
LANDMARKS.nyrichmondcourthouse = {zh:'里士满县法院', en:'Richmond County Courthouse', cat:'old', r:PL.nyrichmondcourthouse.r, h:21.5,
  lt:{m:0, c:'#ffe4c0', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyrichmondcourthouse, Y0 = -PL.nyrichmondcourthouse.dy - 5;
  const ls = {c:'#cfc6b3', m:0, lk:0.6}, ls2 = {c:'#bdb3a0', m:0, lk:0.5}, win = {c:'#353c43', m:1, fh:4.0, cw:1.6}, roofM = {c:'#8a9196', m:0, lk:0.15}, door = {c:'#5a3626', glow:'#ffd49a', gk:0.3};
  const W1 = rectP(-21, -5, -24, 38), W2 = rectP(-5, 34.5, -20, 2);
  for (const W of [W1, W2]){ prismP(B.p(ls2), offP(W, -0.15), Y0, 1.2, true); prismP(B.p(ls), W, 1.2, 15.0, true);
    bandsP(B.p(ls2), W, 1.2, 6.0, 0.6, 0.1, 0.05, null); corP(B.p(ls2), W, 6.0, 0.5, 0.25);
    winsP(B.p(win), W, 2.2, 5.2, 10, 3.8, 1.3, 2.4, 0.07, i => edgeF(W, i).L > 6); winsP(B.p(win), W, 7.4, 13.4, 3.4, 3.8, 1.4, 2.4, 0.07, i => edgeF(W, i).L > 6);
    corP(B.p(ls2), W, 14.2, 0.8, 0.6); }
  hipRect(B.p(roofM), -21, -5, -24, 38, 15.0, 6.5, 0.4);
  prismP(B.p(ls), offP(W2, 0.2), 15.0, 16.4, true); flatP(B.p(roofM), offP(W2, 0.6), 16.42);
  // the portico: stylobate and steps, six Corinthian columns between antae, entablature, pediment, the door in the shaded wall
  const F = {L:22, ux:0, uz:1, nx:1, nz:0, f:(u, y, d) => [34.5 + (d || 0), y, -20 + u]};
  slabF(B.p(ls2), F, 0, 22, Y0 + 3, 2.4, -0.1, 4.4); for (let k = 0; k < 5; k++) slabF(B.p(ls2), F, 2, 20, Y0 + 3, 0.45*(k + 1), 4.4, 8.6 - k*0.85);
  quadP(B.p(ls2), F.f(1.6, 2.4, 0.04), F.f(20.4, 2.4, 0.04), F.f(20.4, 13.5, 0.04), F.f(1.6, 13.5, 0.04));
  archP(B.p(door), F, 11, 2.4, 2.6, 4.2, 0.08); for (const u of [5.2, 16.8]) quadP(B.p(win), F.f(u - 0.9, 8.0, 0.08), F.f(u + 0.9, 8.0, 0.08), F.f(u + 0.9, 11.0, 0.08), F.f(u - 0.9, 11.0, 0.08));
  slabF(B.p(ls), F, 0, 1.6, 2.4, 13.5, 0, 4.2); slabF(B.p(ls), F, 20.4, 22, 2.4, 13.5, 0, 4.2);
  colsP(B.p(ls), B.p(ls2), F, 3.6, 18.4, 6, 3.4, 2.4, 13.5, 0.62, 10);
  slabF(B.p(ls2), F, -0.2, 22.2, 13.5, 14.3, -0.1, 4.6); slabF(B.p(ls), F, -0.2, 22.2, 14.3, 15.6, -0.1, 4.5); slabF(B.p(ls2), F, -0.4, 22.4, 15.6, 16.3, -0.1, 4.9);
  pedP(B.p(ls), F, -0.4, 22.4, 16.3, 4.2, -2.0, 4.8); pedP(B.p(roofM), F, -0.6, 22.6, 16.4, 4.3, -2.0, -1.9);
  B.flush(g);
  return g; }};
place('nyrichmondcourthouse');

// ===== Third County Courthouse, Historic Richmond Town (1837, Greek Revival; the centre of the museum village): a cross-shaped brick
// building, a temple front with a pediment on the north (photo-aerial: the portico and a white cupola over the crossing), stucco /
// painted brick walls, a grey metal roof. Plan = OSM w1113769509 (the two building:part halves w248268437 / w248268523, tops 11.3 /
// 11.4 m, taken as the ridge). Estimates: eaves 7.5 m, four portico columns, the cupola (to 15.5 m).
// Night: soft floodlight.
// Frame: rot +8.9 deg; -z = north (Richmond Road / Center Street side, the portico), the arms on +-x.
LANDMARKS.nyrichmondtown = {zh:'第三县法院（里士满历史镇）', en:'Third County Courthouse', cat:'old', r:PL.nyrichmondtown.r, h:15.5,
  lt:{m:0, c:'#ffe6c8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), Y0 = -PL.nyrichmondtown.dy - 5;
  const wl = {c:'#e8e2d4', m:0, lk:0.5}, tr = {c:'#f4f1ea', m:0, lk:0.5}, roofM = {c:'#7c8287', m:0, lk:0.1}, win = {c:'#2f363d', m:1, fh:3.6, cw:1.4}, door = {c:'#4b3a2a'};
  const C = rectP(-7, 7.1, -8.9, 9.7), A = rectP(-14, 13.9, -4.7, 2.7);
  for (const P of [C, A]){ prismP(B.p(wl), P, Y0, 7.5, true); winsP(B.p(win), P, 1.4, 6.6, 3.2, 3.0, 1.1, 2.0, 0.06, i => edgeF(P, i).L > 5); corP(B.p(tr), P, 7.1, 0.5, 0.35); }
  gableP(B.p(roofM), B.p(tr), -7.4, 7.5, -8.9, 9.7, 7.6, 3.8, false, 0.3); gableP(B.p(roofM), B.p(tr), -14.3, 14.2, -4.7, 2.7, 7.6, 3.4, true, 0.3);
  // the north temple front: four columns, entablature and pediment over steps
  const F = {L:14.1, ux:1, uz:0, nx:0, nz:-1, f:(u, y, d) => [-7 + u, y, -8.9 - (d || 0)]};
  slabF(B.p(tr), F, 0, 14.1, Y0 + 3, 1.0, 0, 4.0); colsP(B.p(tr), B.p(tr), F, 1.2, 12.9, 4, 3.3, 1.0, 7.0, 0.4, 8);
  slabF(B.p(tr), F, -0.2, 14.3, 7.0, 7.9, -0.1, 3.9); pedP(B.p(tr), F, -0.2, 14.3, 7.9, 3.4, -0.1, 3.9);
  quadP(B.p(door), F.f(5.9, 1.0, 0.05), F.f(8.2, 1.0, 0.05), F.f(8.2, 4.4, 0.05), F.f(5.9, 4.4, 0.05));
  // the cupola over the crossing
  const Q = rectP(-1.6, 1.6, -1.6, 1.6); prismP(B.p(tr), Q, 10.8, 12.6); for (let i = 0; i < 4; i++){ const E = edgeF(Q, i, 0.04); archP(B.p(win), E, E.L/2, 11.1, 1.2, 0.6, 0); }
  corP(B.p(tr), Q, 12.6, 0.3, 0.2); const O = octR(0, 0, 1.4); prismP(B.p(tr), O, 12.9, 13.9); domeP(B.p(roofM), 0, 0, 13.9, 15.2, 1.4, 8, 3); segP(B.p(roofM), [0, 15.1, 0], [0, 15.5, 0], 0.06, 4);
  B.flush(g);
  return g; }};
place('nyrichmondtown');

// ===== Staten Island Range Light (Ambrose Channel Range Light), Lighthouse Hill (1912): an octagonal buff-brick tower with limestone
// trim, a gallery and a lantern; height 27.4 m (enwiki infobox). Plan = OSM w246244365 (a 7 m octagon). Estimates: the taper, gallery
// at 22 m, the lantern and its red roof (aerial photo: a red cap). Night: the range light glows (it is an active aid).
LANDMARKS.nysilight = {zh:'史泰登岛导航灯塔', en:'Staten Island Range Light', cat:'old', r:PL.nysilight.r, h:27.4,
  lt:{m:0, c:'#fff2d6', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB(), Y0 = -PL.nysilight.dy - 5;
  const br = {c:'#cdb98f', m:0, lk:0.45}, ls = {c:'#e3dccb', m:0, lk:0.5}, blk = {c:'#2a2c2e'}, red = {c:'#9a3a2c', m:0, lk:0.3}, lamp = {c:'#fff6dc', glow:'#ffe9b0', gk:1.2}, win = {c:'#30363c'};
  const O0 = octR(0, 0, 3.75), O1 = octR(0, 0, 3.15);
  loftP(B.p(br), [ring3(O0, Y0), ring3(O0, 1.5), ring3(O1, 21.0)], false); prismP(B.p(ls), offP(O0, -0.15), Y0, 1.5, true);
  for (const y of [7, 14]) prismP(B.p(ls), octR(0, 0, 3.75 - 0.6*y/21 + 0.08), y, y + 0.35, true);
  for (let k = 0; k < 3; k++){ const y = 4 + k*6, r = 3.75 - 0.6*(y + 1)/21; const F = edgeF(octR(0, 0, r), (k*3) % 8, 0.04); quadP(B.p(win), F.f(F.L/2 - 0.35, y, 0), F.f(F.L/2 + 0.35, y, 0), F.f(F.L/2 + 0.35, y + 1.4, 0), F.f(F.L/2 - 0.35, y + 1.4, 0)); }
  prismP(B.p(ls), octR(0, 0, 3.6), 21.0, 22.0); prismP(B.p(blk), octR(0, 0, 3.9), 22.0, 22.25);
  for (let i = 0; i < 16; i++){ const a = TAU*i/16; segP(B.p(blk), [Math.cos(a)*3.8, 22.2, Math.sin(a)*3.8], [Math.cos(a)*3.8, 23.2, Math.sin(a)*3.8], 0.03, 3); }
  latheP(B.p(blk), 0, 0, [[3.8, 23.1], [3.8, 23.2]], 16, false);
  prismP(B.p(blk), octR(0, 0, 1.9), 22.2, 23.1); prismP(B.p(lamp), octR(0, 0, 1.75), 23.1, 25.3, true); for (let i = 0; i < 8; i++){ const a = TAU*(i + 0.5)/8 + PI/8; segP(B.p(blk), [Math.cos(a)*1.8, 23.1, Math.sin(a)*1.8], [Math.cos(a)*1.8, 25.3, Math.sin(a)*1.8], 0.05, 3); }
  pyrP(B.p(red), octR(0, 0, 2.1), 25.3, 26.9); cylP(B.p(blk), 0, 0, 26.8, 27.1, 0.2, 0.2, 6); domeP(B.p(blk), 0, 0, 27.1, 27.4, 0.3, 6, 2);
  B.flush(g);
  return g; }};
place('nysilight');

// ===== Conference House (Billopp House), Tottenville (c. 1680; the 1776 Staten Island Peace Conference): a two-and-a-half-storey
// fieldstone manor house with a gable roof and end chimneys (enwiki). Plan = OSM w241857895 (13.4 x 14 m). Height: OSM 11.8 m
// (unverified) taken for the ridge; eaves 7.0 m, the chimneys and windows are estimates. Night: a soft wash only.
// Frame: rot +21.8 deg; ridge along x.
LANDMARKS.nyconference = {zh:'会议屋', en:'Conference House', cat:'old', r:PL.nyconference.r, h:11.8,
  lt:{m:0, c:'#ffe2b8', k:0.3}, build(){
  const g = new THREE.Group(), B = mkB(), Y0 = -PL.nyconference.dy - 5;
  const stn = {c:'#9b8f7e', m:0, lk:0.35}, stn2 = {c:'#857a6b', m:0, lk:0.3}, roofM = {c:'#4d4a47', m:0, lk:0.1}, win = {c:'#2b3036', m:1, fh:3.4, cw:1.4}, trim = {c:'#e9e4da'};
  const P = rectP(-6.7, 6.7, -7.0, 7.0);
  gradWallP(B, P, Y0, 7.0, [stn2, stn], 0.6); winsP(B.p(win), P, 1.3, 6.3, 3.0, 2.8, 1.0, 1.7, 0.06, null);
  winsP(B.p(trim), P, 1.2, 6.2, 3.0, 2.8, 1.2, 0.12, 0.05, null);
  gableP(B.p(roofM), B.p(stn), -6.7, 6.7, -7.0, 7.0, 7.0, 4.8, true, 0.3);
  for (const x of [-5.8, 5.8]) prismP(B.p(stn2), rectP(x - 0.7, x + 0.7, -1.2, 1.2), 7.0, 12.8);
  B.flush(g);
  return g; }};
place('nyconference');

// ===== Alice Austen House ("Clear Comfort"), Rosebank (a c. 1690s Dutch farmhouse remodelled in the Gothic Revival style; NHL): a white
// clapboard cottage with steep gables and dormers and a porch facing the Narrows (enwiki). Plan = OSM w244060305. Height: OSM 6.8 m
// (unverified) for the main ridge; the gable layout, porch and walls (3.6 m) are estimates. Night: a soft wash.
// Frame: rot +32.3 deg; +x = the Narrows (ESE).
LANDMARKS.nyaliceausten = {zh:'爱丽丝·奥斯汀故居', en:'Alice Austen House', cat:'old', r:PL.nyaliceausten.r, h:7.6,
  lt:{m:0, c:'#ffe6c8', k:0.3}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyaliceausten, Y0 = -PL.nyaliceausten.dy - 5;
  const wh = {c:'#efece4', m:0, lk:0.4}, roofM = {c:'#5d5f5c', m:0, lk:0.1}, win = {c:'#2f353b', m:1, fh:3.0, cw:1.2}, gr = {c:'#3f5a45'};
  const R0 = cleanP(D.r, 0.3); prismP(B.p(wh), R0, Y0, 3.6, true); winsP(B.p(win), R0, 1.0, 3.0, 3.0, 2.6, 0.9, 1.6, 0.06, i => edgeF(R0, i).L > 3);
  gableP(B.p(roofM), B.p(wh), -3.9, 6.9, -9.0, 10.2, 3.6, 3.2, false, 0.35);
  gableP(B.p(roofM), B.p(wh), -10.6, -3.6, -5.4, 1.3, 3.6, 2.8, true, 0.3);
  for (const z of [-5, 0.5, 6]) gableP(B.p(roofM), B.p(wh), 5.2, 7.6, z - 1.0, z + 1.0, 4.2, 2.6, true, 0.1);
  // the porch along the water side: posts, a low shed roof
  for (let z = -8.6; z <= 9.8; z += 2.3) segP(B.p(wh), [8.9, 0, z], [8.9, 2.8, z], 0.08, 4);
  loftP(B.p(roofM), [[[6.9, 3.2, -9.2], [6.9, 3.2, 10.4]], [[9.3, 2.8, -9.2], [9.3, 2.8, 10.4]]], false); flatP(B.p(gr), rectP(6.9, 9.2, -9.0, 10.2), 0.3);
  B.flush(g);
  return g; }};
place('nyaliceausten');

// ===== SIUH Community Park (formerly Richmond County Bank Ballpark), St. George (Populous and Architecture+, opened 2001; 7,171 seats,
// enwiki): "The main entrance to the stadium is located on street level with the seating bowl and field built below street level";
// sails at the entrances; a retractable batter's eye. Plan = the OSM stadium outline w34412409 (no building record in the app); aerial
// photo: home plate in the west corner, stands along both foul lines, a white canopy over the third-base stand. Estimates: field level
// = the lowest ground in the outline (about 9 m below the street), the rake, the canopy at street + 7 m, six light masts of 30 m.
// No team logo on the field. Night: the light masts glow.
// Frame: rot +30.1 deg; +x = ENE (right field / the harbour), -z = NNW (left field), home plate near (-41, 26); the stands follow the app's grandstand outline
// w241853899 (hidden by this key).
LANDMARKS.nysiballpark = {zh:'史泰登岛棒球场', en:'SIUH Community Park', cat:'new', r:PL.nysiballpark.r, h:30,
  lt:{m:0, c:'#fff4e0', k:0.35}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nysiballpark, YF = -PL.nysiballpark.dy, Y0 = YF - 4;
  const grass = {c:'#4f8c40', m:0, lk:0.1}, dirt = {c:'#a87a52', m:0, lk:0.1}, seat = {c:'#2f4f7a', m:0, lk:0.05}, riser = {c:'#3c4248', m:0, lk:0.05}, conc = {c:'#a7a49d', m:0, lk:0.1};
  const wh = {c:'#eeeeea', m:0, lk:0.3}, wall = {c:'#2d4a3a', m:0, lk:0.05}, mast = {c:'#8e9499'}, lamp = {c:'#f4f4f0', glow:'#fff6e0', gk:0.9};
  const R0 = cleanP(D.r, 0.5), hx = -41, hz = 26;
  // the field: grass over the outline (inset), the infield dirt diamond and the outfield wall
  const RF = offP(R0, 1.5); flatP(B.p(grass), RF, YF + 0.05);
  const uX = [0.98, 0.19], uZ = [0.49, -0.87], P = (a, b) => [hx + uX[0]*a + uZ[0]*b, hz + uX[1]*a + uZ[1]*b];
  flatP(B.p(dirt), [P(-2, -2), P(30, -2), P(30, 30), P(-2, 30)], YF + 0.1);
  flatP(B.p(grass), [P(4, 4), P(25, 4), P(25, 25), P(4, 25)], YF + 0.15);
  prismP(B.p(wall), offP(R0, 1.0), Y0, YF + 3.0, true);
  // the two stands along the foul lines and the corner behind home plate: rakes from the field wall up to street level, a concourse
  const stand = (a0, a1, b0, b1, along) => { // along = 'x': rows step in -b direction ... built as quads in the P(a, b) frame
    const rows = 14; for (let r = 0; r < rows; r++){ const t0 = r/rows, t1 = (r + 1)/rows, y0 = lerp(YF + 1.2, -0.6, t0), y1 = lerp(YF + 1.2, -0.6, t1);
      const q = (t) => along === 'x' ? [P(a0, lerp(b0, b1, t)), P(a1, lerp(b0, b1, t))] : [P(lerp(a0, a1, t), b0), P(lerp(a0, a1, t), b1)];
      const [p0, p1] = q(t0), [p2, p3] = q(t1);
      quadP(B.p(riser), [p0[0], y0, p0[1]], [p1[0], y0, p1[1]], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]]);
      quadP(B.p(seat), [p0[0], y1, p0[1]], [p1[0], y1, p1[1]], [p3[0], y1, p3[1]], [p2[0], y1, p2[1]]); } };
  stand(-6, 92, -8, -30, 'x');           // first-base stand (south side, rows rise away from the field)
  stand(-8, -30, -6, 88, 'z');           // third-base stand (west side)
  stand(-8, -30, -8, -30, 'x');          // the corner behind home plate
  flatP(B.p(conc), [P(-30, -30), P(92, -30), P(92, -40), P(-40, -40)], -0.5); flatP(B.p(conc), [P(-30, -30), P(-40, -40), P(-40, 88), P(-30, 88)], -0.5);
  // the canopy over the third-base stand and the stand building behind it (street level + 7 m)
  const SB = [P(-30, -6), P(-30, 70), P(-40, 70), P(-40, -6)]; prismP(B.p(conc), SB, YF, 6.4, true); flatP(B.p(wh), SB, 6.42);
  const CN = [P(-16, -6), P(-16, 70), P(-30, 70), P(-30, -6)]; prismP(B.p(wh), CN, 6.6, 7.1);
  for (let b = -4; b <= 68; b += 12){ const p = P(-17, b); segP(B.p(mast), [p[0], -0.4, p[1]], [p[0], 6.6, p[1]], 0.15, 4); }
  // light masts round the bowl
  for (const [a, b] of [[-34, 8], [8, -34], [45, -34], [-34, 45], [95, -20], [-20, 92]]){ const p = P(a, b); latticeP(B.p(mast), p[0], p[1], YF, 28.5, 1.6, 0.8, 8, 0.12);
    boxP(B.p(mast), 5.0, 1.8, 0.6, p[0], 28.5, p[1], 0); boxP(B.p(lamp), 4.6, 1.4, 0.2, p[0], 28.7, p[1] + 0.35, 0); }
  B.flush(g);
  return g; }};
place('nysiballpark');

// ===== National Newark Building, 744 Broad Street (John H. & Wilson C. Ely, 1931): neo-classical office skyscraper, 35 storeys, 142 m;
// "The exterior is chiefly tan brick and limestone. The top of the building is inspired by the Mausoleum at Halicarnassus"; a steel
// pole added in the 2002 renovation rises 113 ft (34 m) above the roof line (enwiki). Plan = OSM w413341492 (the whole lot, 67 x 58 m;
// no building parts in OSM). Estimates (labelled): the tower occupies the Broad Street half of the lot (x -30..4, the rear filled by a
// six-storey base) - not confirmed from photos; the setbacks at 116 and 126 m, the colonnade 126-134 m and the stepped pyramid to 142 m.
// Night: lit windows, a floodlit crown, the mast tip lit.
// Frame: rot -24.9 deg; -x = Broad Street (WNW).
LANDMARKS.nynationalnewark = {zh:'国民纽瓦克大厦', en:'National Newark Building', cat:'old', r:PL.nynationalnewark.r, h:176,
  lt:{m:1, c:'#ffe2b4', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nynationalnewark, Y0 = -PL.nynationalnewark.dy - 5;
  const brick = {c:'#c8b28c', m:1, fh:3.9, cw:1.6}, ls = {c:'#ddd5c2', m:0, lk:0.55}, win = {c:'#3a4048', m:1, fh:3.9, cw:1.6}, roofF = {c:'#8a877f', m:0, lk:0.1}, mast = {c:'#9a9ea2'}, tip = {c:'#ff4030', glow:'#ff4030', gk:1};
  const R0 = cleanP(D.r, 0.3);
  prismP(B.p(ls), R0, Y0, 8.0, true); prismP(B.p(brick), offP(R0, 0.0), 8.0, 25.0, true); flatP(B.p(roofF), R0, 25.02); corP(B.p(ls), R0, 24.4, 0.8, 0.3);
  winsP(B.p(win), R0, 9.0, 24.0, 3.9, 2.6, 1.4, 2.2, 0.06, i => edgeF(R0, i).L > 8); winsP(B.p(win), R0, 1.6, 6.8, 10, 4.0, 2.6, 5.0, 0.06, i => edgeF(R0, i).L > 8);
  const T = [rectP(-30.3, 4, -22, 22), rectP(-27.5, 1.2, -19, 19), rectP(-24.5, -1.8, -15.5, 15.5)];
  const lev = [[25, 116], [116, 126], [126, 126]];
  for (let k = 0; k < 2; k++){ const P = T[k], [a, b] = lev[k]; prismP(B.p(brick), P, a, b, true); flatP(B.p(roofF), P, b + 0.02);
    stripsP(B.p(win), P, a + 1, b - 1.5, 2.6, 1.3, 0.06, null); mullP(B.p(ls), P, a, b - 0.5, 5.2, 0.7, 0, null, 0.25); corP(B.p(ls), P, b - 0.8, 0.8, 0.4); }
  // the Halicarnassus top: a colonnade round a core, an entablature, a stepped pyramid, the mast
  const C = T[2], cb = bbO(C); prismP(B.p(ls), offP(C, 1.2), 126, 134, true);
  for (let i = 0; i < 4; i++){ const F = edgeF(C, i, 0); colsP(B.p(ls), B.p(ls), F, 0.8, F.L - 0.8, Math.max(3, Math.round(F.L/3.1)), 0.2, 126.6, 133.0, 0.55, 8); }
  prismP(B.p(ls), offP(C, -0.3), 133.0, 134.2); const top = stepPyrP(B.p(ls), offP(C, 0.2), 134.2, 6, 1.3, 1.6);
  segP(B.p(mast), [cb.cx, 142, cb.cz], [cb.cx, 176, cb.cz], 0.5, 6, 0.15); boxP(B.p(tip), 0.5, 0.5, 0.5, cb.cx, 175.6, cb.cz);
  B.flush(g);
  return g; }};
place('nynationalnewark');

// ===== Eleven 80 (1180 Raymond Boulevard, Newark; 1930 Art Deco office tower, now apartments): 36 floors, 137 m (enwiki infobox / Newark
// tallest list). Photo (Commons, Commerce Street side): a stone-clad base of four storeys with ornamental metal spandrels and a shop
// front, then a buff-brick shaft with continuous vertical piers. Plan = OSM w413425214 (43 x 30 m). Estimates: the base 16 m, the upper
// setbacks at 112 / 124 m and the crown to 137 m (the "gilded crown" of the target note is not confirmed: plain stone here).
// Night: lit windows, a floodlit crown.
// Frame: rot -25.6 deg; -z = Raymond Boulevard side (NNE), +x = ESE.
LANDMARKS.nyeleven80 = {zh:'Eleven 80 大厦', en:'Eleven 80', cat:'old', r:PL.nyeleven80.r, h:137,
  lt:{m:1, c:'#ffe2b4', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyeleven80, Y0 = -PL.nyeleven80.dy - 5;
  const brick = {c:'#cbb995', m:1, fh:3.7, cw:1.5}, ls = {c:'#e0d9c8', m:0, lk:0.55}, win = {c:'#3a4048', m:1, fh:3.7, cw:1.5}, bron = {c:'#6a4e32', m:0, lk:0.3}, roofF = {c:'#8a877f', m:0, lk:0.1};
  const R0 = [[20.6, 14.4], [-21.5, 14.4], [-21.3, -13.1], [21.0, -15.7]], b = bbO(R0);
  prismP(B.p(ls), R0, Y0, 16.0, true); winsP(B.p(win), R0, 1.0, 4.8, 10, 4.2, 3.4, 3.8, 0.06, null); winsP(B.p(win), R0, 6.0, 15.0, 3.0, 4.2, 2.6, 2.1, 0.06, null);
  winsP(B.p(bron), R0, 8.2, 8.9, 3.0, 4.2, 2.8, 0.7, 0.08, null); corP(B.p(ls), R0, 15.4, 0.8, 0.35);
  const T = [[R0, 16, 112], [offP(R0, 3.0), 112, 124], [offP(R0, 7.5), 124, 131]];
  for (const [P, a, c] of T){ prismP(B.p(brick), P, a, c, true); flatP(B.p(roofF), P, c + 0.02); stripsP(B.p(win), P, a + 1, c - 1.4, 2.1, 1.2, 0.06, i => edgeF(P, i).L > 4);
    mullP(B.p(ls), P, a, c - 0.6, 4.2, 0.6, 0, i => edgeF(P, i).L > 4, 0.3); corP(B.p(ls), P, c - 0.7, 0.7, 0.3); }
  const Cr = rectR(b.cx, b.cz, 9, 7, 0); prismP(B.p(ls), Cr, 131, 135.4); pyrP(B.p(ls), offP(Cr, -0.3), 135.4, 137.0);
  B.flush(g);
  return g; }};
place('nyeleven80');

// ===== Newark Broad Street station (Delaware, Lackawanna & Western, 1903; NRHP 1984): "an elegant clock tower and a brick and stone
// façade on the station's main building" (enwiki). Plan = OSM w259633906 (the station building at the east end of a long outline that
// takes in the platform canopies). Estimates (labelled): the station block at the east end (aerial photo), three storeys of brick (OSM
// levels 3; 13 m), a hipped roof, the clock tower 30 m at its east corner with plain dials (no numerals), the platform canopies 5 m.
// Night: warm windows, lit dials.
// Frame: rot -18.3 deg; x = along the tracks (+x = ESE, Broad Street / University Avenue end).
LANDMARKS.nynewarkbroad = {zh:'纽瓦克布罗德街站', en:'Newark Broad Street Station', cat:'old', r:PL.nynewarkbroad.r, h:30,
  lt:{m:0, c:'#ffe2b8', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nynewarkbroad, Y0 = -PL.nynewarkbroad.dy - 5;
  const brick = {c:'#9a5a42', m:0, lk:0.45}, ls = {c:'#d9cfba', m:0, lk:0.5}, roofM = {c:'#5b5751', m:0, lk:0.1}, win = {c:'#2f343a', m:1, fh:4.0, cw:1.4}, can = {c:'#5e6a6e', m:0, lk:0.1}, dial = {c:'#f2ede0', glow:'#fff2cc', gk:0.6}, blk = {c:'#2a2a2a'};
  const R0 = cleanP(D.r, 0.3);
  // the platform canopies over the whole strip (posts and a flat roof at 5 m)
  prismP(B.p(can), R0, 4.6, 5.2); for (let x = -76; x < 62; x += 8) for (const z of [-4, 6]){ if (x > 18 && z > 0) continue; segP(B.p(can), [x, Y0 + 4, z], [x, 4.6, z], 0.12, 4); }
  // the station block and its clock tower (east end)
  const S = rectP(20, 41, 0, 10.4); prismP(B.p(ls), offP(S, -0.15), Y0, 1.2, true); prismP(B.p(brick), S, 1.2, 13.0, true);
  winsP(B.p(win), S, 2.2, 12.0, 3.8, 3.0, 1.3, 2.4, 0.06, null); bandsP(B.p(ls), S, 1.2, 12.5, 3.8, 0.3, 0.06, null); corP(B.p(ls), S, 12.6, 0.6, 0.45);
  hipP(B.p(roofM), offP(S, -0.5), 13.2, 16.5, 4.0);
  const Tq = rectP(35.0, 41.0, -9.0, -3.0); prismP(B.p(brick), Tq, Y0, 25.0, true); prismP(B.p(ls), offP(Tq, -0.1), Y0, 1.2, true);
  for (let i = 0; i < 4; i++){ const F = edgeF(Tq, i, 0.04); quadP(B.p(win), F.f(F.L/2 - 0.6, 4, 0), F.f(F.L/2 + 0.6, 4, 0), F.f(F.L/2 + 0.6, 7, 0), F.f(F.L/2 - 0.6, 7, 0));
    archP(B.p(win), F, F.L/2, 12, 1.2, 2.2, 0); discP(B.p(dial), F, F.L/2, 21.4, 1.7, 0.06, 16); segP(B.p(blk), F.f(F.L/2, 21.4, 0.1), F.f(F.L/2, 22.6, 0.1), 0.05, 3); segP(B.p(blk), F.f(F.L/2, 21.4, 0.1), F.f(F.L/2 + 0.8, 21.4, 0.1), 0.05, 3); }
  corP(B.p(ls), Tq, 25.0, 0.6, 0.4); pyrP(B.p(roofM), offP(Tq, -0.6), 25.6, 30.0);
  B.flush(g);
  return g; }};
place('nynewarkbroad');

// ===== Union County Courthouse, Elizabeth (Oakley & Son, 1931): "The 17 story, 238 ft (73 m) tall Neoclassical building ... is the
// tallest in the city"; the complex includes a three-storey portion (the 1903-05 courthouse by Ackerman & Ross), a 7-storey annex
// (1927), a 5-storey annex (1964) and an 8-storey courtroom building (1932) (enwiki; 72.54 m in the infobox). Plan = OSM w623130191
// (the whole complex as one outline). Aerial photo: the domed 1905 block on the east (cross plan, a round drum), the tower roof in the
// middle. Estimates (labelled): the tower on the central block x -6..13 / z -4..19 (from the aerial photo), its setbacks, the annex
// heights (7 / 5 / 8 storeys at 3.8 m on the western blocks), the 1905 block 17 m with a drum and low dome to 27 m.
// Night: floodlit stone, lit windows.
// Frame: rot -4.5 deg; -z = north (Rahway Avenue / the green), +x = east (Broad Street).
LANDMARKS.nyunioncourthouse = {zh:'联合县法院', en:'Union County Courthouse', cat:'old', r:PL.nyunioncourthouse.r, h:72.5,
  lt:{m:0, c:'#ffe4c0', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyunioncourthouse, Y0 = -PL.nyunioncourthouse.dy - 5;
  const ls = {c:'#d8d0be', m:0, lk:0.55}, ls2 = {c:'#c4baa6', m:0, lk:0.5}, win = {c:'#353b42', m:1, fh:3.8, cw:1.5}, roofF = {c:'#8c8a84', m:0, lk:0.1}, cop = {c:'#6f9688', m:0, lk:0.2};
  const R0 = cleanP(D.r, 0.3), mid = rectP(-6, 13, -4, 19);
  const blk = (P, h) => { prismP(B.p(ls), P, Y0, h, true); flatP(B.p(roofF), P, h + 0.02); winsP(B.p(win), P, 1.4, h - 1.2, 3.8, 3.0, 1.3, 2.2, 0.06, i => edgeF(P, i).L > 5); corP(B.p(ls2), P, h - 0.6, 0.6, 0.3); };
  // the western annexes (8 / 7 / 5 storeys) and the low links
  blk(rectP(-45, -23, -30, 0), 30.4); blk(rectP(-45, -34, 0, 15), 26.6); blk(rectP(-34, -5, 19, 32), 19.0); blk(rectP(-16, 13, -20, -4), 26.6); blk(rectP(-34, -6, 0, 19), 15.0); blk(rectP(13, 17, -11, 6), 15.0);
  // the 1905 courthouse: cross plan, three storeys over a base, a cornice, the drum and low dome
  const E1 = rectP(17, 44, -23, 19), E2 = rectP(44, 56, -11, 6);
  for (const P of [E1, E2]){ prismP(B.p(ls2), offP(P, -0.15), Y0, 1.5, true); prismP(B.p(ls), P, 1.5, 17.0, true); winsP(B.p(win), P, 2.6, 15.6, 4.6, 3.6, 1.5, 3.0, 0.06, i => edgeF(P, i).L > 5);
    corP(B.p(ls2), P, 16.2, 0.9, 0.7); flatP(B.p(roofF), P, 17.02); }
  colsP(B.p(ls), B.p(ls2), edgeF(E2, edgeTo(E2, 1, 0), 0), 1.5, 15.5, 6, 0.9, 2.0, 15.6, 0.55, 8);
  cylP(B.p(ls), 31, -2, 17.0, 21.5, 7.0, 7.0, 20); domeP(B.p(cop), 31, -2, 21.5, 27.0, 6.8, 20, 5); cylP(B.p(ls), 31, -2, 26.6, 28.0, 1.2, 1.2, 8);
  // the 1931 tower (17 storeys, 72.5 m): shaft with window strips and piers, two setbacks, a stepped top
  const TT = [[mid, Y0, 58], [offP(mid, 2.2), 58, 66], [offP(mid, 4.6), 66, 72.5]];
  for (const [P, a, c] of TT){ prismP(B.p(ls), P, a, c, true); flatP(B.p(roofF), P, c + 0.02); stripsP(B.p(win), P, Math.max(a, 1) + 1, c - 1.5, 2.5, 1.2, 0.06, null);
    mullP(B.p(ls2), P, Math.max(a, 0), c - 0.8, 2.5, 0.5, 0, null, 0.25); corP(B.p(ls2), P, c - 0.9, 0.9, 0.4); }
  B.flush(g);
  return g; }};
place('nyunioncourthouse');

// ===== Jersey City City Hall, 280 Grove Street (Lewis H. Broome, 1896): granite and marble, "Victorian and Classical"; the original
// brass cupolas and central tower were removed in 1955 (theclio.com). Aerial photo: pale green hipped roofs round a dark flat centre
// with a small round roof light. Plan = OSM w140838259 (pavilions on every front). Estimates (labelled): four storeys, cornice 19 m,
// parapet 20.5 m, the hipped roofs to 23 m, the Grove Street centre pavilion with pilasters and an arched entrance.
// Night: floodlit stone.
// Frame: rot -8.7 deg; -x = Grove Street (west, the front), -z = north.
LANDMARKS.nyjcityhall = {zh:'泽西城市政厅', en:'Jersey City City Hall', cat:'old', r:PL.nyjcityhall.r, h:23,
  lt:{m:0, c:'#ffe6c4', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyjcityhall, Y0 = -PL.nyjcityhall.dy - 5;
  const mb = {c:'#e2ddd2', m:0, lk:0.55}, gr = {c:'#b9b2a4', m:0, lk:0.45}, win = {c:'#353c43', m:1, fh:4.4, cw:1.5}, cop = {c:'#9bb5a6', m:0, lk:0.2}, roofF = {c:'#55575a', m:0, lk:0.1}, door = {c:'#3b3326', glow:'#ffd49a', gk:0.35};
  const R0 = cleanP(D.r, 0.3), big = i => edgeF(R0, i).L > 5;
  prismP(B.p(gr), offP(R0, -0.2), Y0, 4.4, true); prismP(B.p(mb), R0, 4.4, 20.5, true); bandsP(B.p(gr), R0, 0, 4.0, 0.7, 0.1, 0.05, null);
  winsP(B.p(win), R0, 1.2, 3.6, 10, 3.6, 1.3, 2.0, 0.07, big);
  for (const y of [5.4, 9.8, 14.2]) winsP(B.p(win), R0, y, y + 3.0, 10, 3.6, 1.4, 2.8, 0.07, big);
  corP(B.p(gr), R0, 4.4, 0.5, 0.25); mullP(B.p(gr), R0, 4.9, 18.4, 3.6, 0.5, 0, big, 0.2);
  corP(B.p(gr), R0, 18.4, 0.9, 0.7); corP(B.p(mb), offP(R0, 0.3), 19.3, 1.2, 0);
  loftP(B.p(cop), [ring3(offP(R0, 0.8), 20.5), ring3(offP(R0, 7.5), 23.0)], false); flatP(B.p(roofF), offP(R0, 7.5), 23.0);
  domeP(B.p(cop), 0.5, 0, 23.0, 25.0, 3.0, 12, 3);
  const F = {L:9.0, ux:0, uz:-1, nx:-1, nz:0, f:(u, y, d) => [-26.8 - (d || 0), y, 4.4 - u]};
  colsP(B.p(mb), B.p(gr), F, 0.6, 8.4, 4, 0.5, 4.9, 18.2, 0.42, 8); archP(B.p(door), F, 4.5, 0.3, 2.6, 3.0, 0.06);
  for (let k = 0; k < 5; k++) slabF(B.p(gr), F, 1.5, 7.5, Y0 + 3, 0.3*(k + 1) - 1.2, 0.02, 3.2 - k*0.6);
  B.flush(g);
  return g; }};
place('nyjcityhall');

// ===== Colgate Clock, Jersey City waterfront (1924; moved to the promenade in 1985; refurbished with LED lights and reinstalled in 2013):
// an octagonal clock 50 ft (15 m) across facing the Hudson, about 100 m south of the Goldman Sachs Tower (enwiki). Photo (Commons):
// a weathered dark octagonal frame, a face of horizontal white slats, twelve bar markers, the hands, a steel lattice frame behind.
// Anchor note resolved: POI only (OSM node n2525734185, amenity=clock, faces=1); the aerial photo shows the frame standing at the node,
// its face toward the river (east) - placed there, rot 0. Estimates: the centre 11 m above the ground, the frame members. No lettering
// on the face (the sign panel below is left out). Night: the slatted face glows (LED), the hands dark.
PL.nycolgateclock = {lat:40.7120205, lon:-74.033915, rot:0, r:12, dy:0.5};
LANDMARKS.nycolgateclock = {zh:'高露洁大钟', en:'Colgate Clock', cat:'old', r:12, h:19,
  lt:{m:0, c:'#fff4e0', k:0.3}, build(){
  const g = new THREE.Group(), B = mkB(), Y0 = -5.5;
  const fr = {c:'#4c463c', m:0, lk:0.2}, sl = {c:'#e9ebe8', m:0, lk:0.3, glow:'#f2f6ff', gk:0.55}, mk = {c:'#2c2a27'}, st = {c:'#8a8f93'};
  const cy = 11.0, R = 7.62, ap = R*Math.cos(PI/8), O = []; for (let i = 0; i < 8; i++){ const a = PI/8 + TAU*i/8; O.push([Math.cos(a)*R, cy + Math.sin(a)*R]); }
  // the slatted face (horizontal slats clipped to the octagon), in the plane x = 0.2 facing +x
  for (let y = cy - ap + 0.5; y < cy + ap - 0.3; y += 0.55){ const yy = y + 0.16 - cy, w = Math.min(ap, ap + R*Math.sin(PI/8) - Math.abs(yy)) - 0.3;
    quadP(B.p(sl), [0.2, y, -w], [0.2, y, w], [0.25, y + 0.32, w], [0.25, y + 0.32, -w]); }
  // the octagonal frame
  for (let i = 0; i < 8; i++){ const a = O[i], b = O[(i + 1) % 8], c = [a[0]*0.88, cy + (a[1] - cy)*0.88], d = [b[0]*0.88, cy + (b[1] - cy)*0.88];
    for (const x of [0.6, -0.3]) quadP(B.p(fr), [x, a[1], a[0]], [x, b[1], b[0]], [x, d[1], d[0]], [x, c[1], c[0]]);
    quadP(B.p(fr), [0.6, a[1], a[0]], [0.6, b[1], b[0]], [-0.3, b[1], b[0]], [-0.3, a[1], a[0]]); }
  // twelve bar markers and the hands (set to 10:10)
  for (let k = 0; k < 12; k++){ const a = TAU*k/12; segP(B.p(mk), [0.4, cy + Math.cos(a)*5.3, Math.sin(a)*5.3], [0.4, cy + Math.cos(a)*6.5, Math.sin(a)*6.5], 0.28, 4); }
  const hand = (ang, L, w) => { const ca = Math.cos(ang), sa = Math.sin(ang); quadP(B.p(mk), [0.5, cy - ca*0.8 + sa*w*0 , -sa*0.8], [0.5, cy + ca*L, sa*L], [0.55, cy + ca*L*0.85 + sa*w, sa*L*0.85 - ca*w], [0.55, cy, 0]);
    quadP(B.p(mk), [0.5, cy - ca*0.8, -sa*0.8], [0.55, cy, 0], [0.55, cy + ca*L*0.85 - sa*w, sa*L*0.85 + ca*w], [0.5, cy + ca*L, sa*L]); };
  hand(-PI/3, 4.4, 0.45); hand(PI/3, 6.4, 0.35); cylP(B.p(mk), 0.0, 0, cy - 0.01, cy + 0.01, 0.6, 0.6, 8);
  // the steel lattice frame behind
  for (const z of [-5.5, 5.5]){ latticeP(B.p(st), -2.2, z, Y0, 18.5, 1.6, 1.2, 9, 0.12); segP(B.p(st), [-1.4, 18.5, z], [-0.3, 18.0, z*0.5], 0.12, 4); }
  for (const y of [3.2, 11, 18.4]) segP(B.p(st), [-2.2, y, -6.2], [-2.2, y, 6.2], 0.14, 4);
  for (const z of [-3.2, 3.2]) segP(B.p(st), [-0.4, 3.0, z], [-0.4, 19.0, z], 0.12, 4);
  B.flush(g);
  return g; }};
place('nycolgateclock');

// ===== Newport Tower (525 Washington Boulevard), Newport, Jersey City (Melvin Simon & Associates, 1990): 37 floors, 531 ft (162 m), joined
// to the Newport Centre Mall (enwiki). Photo (Commons): a pale curtain wall of continuous horizontal bands (white spandrels and glass
// ribbons) on a faceted shaft. Plan = the OSM building:part w700604191 (the app's 0-162 m tier) inside the outline w403184590.
// Estimates (labelled): the chamfered corners (6 m), the top two floors set back 2.5 m, the low base filling the rest of the outline at
// 14 m. Night: lit windows, a lit crown.
// Frame: rot -6.8 deg; +x = east (the river).
LANDMARKS.nynewporttower = {zh:'纽波特大厦', en:'Newport Tower', cat:'new', r:PL.nynewporttower.r, h:162,
  lt:{m:1, c:'#e6efff', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nynewporttower, Y0 = -PL.nynewporttower.dy - 5;
  const wh = {c:'#e7eaeb', m:0, lk:0.25}, gl = {c:'#4d6274', m:1, fh:4.38, cw:1.6}, roofF = {c:'#8d9194', m:0, lk:0.1}, base = {c:'#c9ccca', m:0, lk:0.25}, lob = {c:'#3c4752', glow:'#ffe2b0', gk:0.3};
  const R0 = cleanP(D.r, 0.4); prismP(B.p(base), R0, Y0, 14.0, true); flatP(B.p(roofF), R0, 14.02); prismP(B.p(lob), offP(R0, 0.4), 0, 5.0, true);
  winsP(B.p(gl), R0, 6.0, 13.0, 3.6, 3.0, 2.4, 2.0, 0.06, i => edgeF(R0, i).L > 4);
  const T0 = rectP(-21.6, 27.2, -33.9, 11.1), cham = (P, c) => { const b = bbO(P); return [[b.x0 + c, b.z0], [b.x1 - c, b.z0], [b.x1, b.z0 + c], [b.x1, b.z1 - c], [b.x1 - c, b.z1], [b.x0 + c, b.z1], [b.x0, b.z1 - c], [b.x0, b.z0 + c]]; };
  const T = cham(T0, 6.0), Tt = offP(T, 2.5);
  prismP(B.p(gl), T, 0, 153.5, true); prismP(B.p(gl), Tt, 153.5, 162.0, true); flatP(B.p(roofF), T, 153.52); flatP(B.p(roofF), Tt, 162.02);
  for (let y = 5.2; y < 153; y += 4.38) band1(B.p(wh), T, y, 1.9, 0.05); for (let y = 155.0; y < 161; y += 4.38) band1(B.p(wh), Tt, y, 1.9, 0.05);
  prismP(B.p(wh), offP(Tt, -0.1), 161.2, 163.0, true);
  B.flush(g);
  return g; }};
place('nynewporttower');

// ===== Hoboken City Hall, 94 Washington Street (Francis G. Himpler, 1883; "a Second Empire structure modified to a Beaux Art Classicism
// design", enwiki). Photo (Commons, Nov 2021): three storeys of cream walls with brownstone trim and green-painted cornices, a red hipped
// roof, a centre bay with a two-storey columned porch and balcony over the entrance stair, a pediment on the roof line. Plan = OSM
// w449920113. Estimates: storeys 4.6 m, cornice 14.5 m, roof to 19 m. Night: floodlit.
// Frame: rot -13.1 deg; +x = Washington Street (east, the front).
LANDMARKS.nyhobokencityhall = {zh:'霍博肯市政厅', en:'Hoboken City Hall', cat:'old', r:PL.nyhobokencityhall.r, h:19,
  lt:{m:0, c:'#ffe6c4', k:0.5}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyhobokencityhall, Y0 = -PL.nyhobokencityhall.dy - 5;
  const cr = {c:'#e9e1cd', m:0, lk:0.5}, bs = {c:'#7a5a48', m:0, lk:0.4}, gn = {c:'#3f6b55', m:0, lk:0.3}, red = {c:'#c46a55', m:0, lk:0.2}, win = {c:'#30363c', m:1, fh:4.6, cw:1.5};
  const R0 = cleanP(D.r, 0.3), big = i => edgeF(R0, i).L > 4;
  prismP(B.p(bs), offP(R0, -0.15), Y0, 2.0, true); prismP(B.p(cr), R0, 2.0, 14.5, true);
  for (const y of [2.8, 7.4, 11.4]) winsP(B.p(win), R0, y, y + 2.6, 10, 3.2, 1.3, 2.6, 0.07, big);
  for (const y of [6.6, 11.0]) band1(B.p(bs), R0, y, 0.35, 0.08); corP(B.p(gn), R0, 13.8, 0.8, 0.7);
  hipP(B.p(red), offP(R0, -0.7), 14.6, 19.0, 9.0);
  const F = {L:6.0, ux:0, uz:1, nx:1, nz:0, f:(u, y, d) => [17.0 + (d || 0), y, -3 + u]};
  colsP(B.p(bs), B.p(bs), F, 0.4, 5.6, 4, 2.2, 2.0, 6.6, 0.25, 8); slabF(B.p(bs), F, 0, 6, 6.6, 7.2, 0, 2.6); colsP(B.p(bs), B.p(bs), F, 0.4, 5.6, 4, 2.2, 7.2, 11.0, 0.22, 8);
  slabF(B.p(gn), F, 0, 6, 11.0, 11.5, 0, 2.6); pedP(B.p(cr), F, -0.5, 6.5, 14.4, 2.6, -0.2, 0.9);
  for (let k = 0; k < 6; k++) slabF(B.p(bs), F, 1.0, 5.0, Y0 + 3, 0.33*(k + 1), 2.6, 7.2 - k*0.7);
  B.flush(g);
  return g; }};
place('nyhobokencityhall');

// ===== Hudson & Manhattan Railroad Powerhouse, Jersey City (1906-08, red-brick Romanesque Revival; the generating station of the PATH
// predecessor). Aerial photo (ESRI imagery): today a roofless brick shell with its interior walls standing (restoration pending).
// Plan = OSM w409625660. Height: the app's 29.8 m (OSM 9 levels, unverified) for the walls; the arched window bays, the cornice and the
// two interior cross walls are estimates. No smokestacks (gone). Night: a warm wash on the brick.
// Frame: rot -8.1 deg; x = east-west.
LANDMARKS.nyjcpowerhouse = {zh:'哈德逊-曼哈顿铁路发电厂', en:'Hudson and Manhattan Railroad Powerhouse', cat:'old', r:PL.nyjcpowerhouse.r, h:29.8,
  lt:{m:0, c:'#ffd9b0', k:0.45}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nyjcpowerhouse, Y0 = -PL.nyjcpowerhouse.dy - 5;
  const br = {c:'#8e4a36', m:0, lk:0.45}, br2 = {c:'#7a3f2e', m:0, lk:0.4}, dk = {c:'#1e1b19'}, st = {c:'#c9bba0', m:0, lk:0.4}, gr = {c:'#4d5a3c'};
  const R0 = cleanP(D.r, 0.4), RI = offP(R0, 0.9);
  prismP(B.p(br), R0, Y0, 29.8, true); prismP(B.p(br2), RI, Y0, 29.8, true); capH(B.p(br), R0, [RI.slice().reverse()], 29.82);
  flatP(B.p(gr), RI, 0.5);
  for (let i = 0; i < R0.length; i++){ const F = edgeF(R0, i, 0.05); if (F.L < 9) continue; const n = Math.floor(F.L/6.4);
    for (let k = 0; k < n; k++){ const u = (F.L - n*6.4)/2 + 3.2 + k*6.4; archP(B.p(dk), F, u, 4.0, 3.4, 15.5, 0); quadP(B.p(dk), F.f(u - 1.0, 23.5, 0), F.f(u + 1.0, 23.5, 0), F.f(u + 1.0, 26.5, 0), F.f(u - 1.0, 26.5, 0)); } }
  mullP(B.p(br2), R0, 0, 28.6, 6.4, 1.2, 0, i => edgeF(R0, i).L > 9, 0.35); prismP(B.p(st), offP(R0, -0.4), 28.6, 29.4, true); capH(B.p(st), offP(R0, -0.4), [RI.slice().reverse()], 29.4); band1(B.p(st), R0, 3.6, 0.4, 0.1);
  for (const z of [-11, 11]) prismP(B.p(br2), rectP(-27.8, 28.3, z - 0.5, z + 0.5), Y0, 27.5);
  B.flush(g);
  return g; }};
place('nyjcpowerhouse');

// ===== Grace Church Van Vorst, Jersey City (1853; Gothic Revival in brownstone): a nave with a steep gable roof, a south chapel / aisle
// wing and short projections at both ends (OSM w409839563; aerial photo: dark slate roofs). Estimates: walls 9 m, ridge 17 m, the
// lancet windows and buttresses; no tower modelled (not confirmed). Neighbours sharing its walls stay app blocks. Night: soft wash,
// glowing windows.
// Frame: rot -6.9 deg; x = the nave axis (east-west).
LANDMARKS.nyvanvorst = {zh:'范沃斯特恩典教堂', en:'Grace Church Van Vorst', cat:'old', r:PL.nyvanvorst.r, h:17,
  lt:{m:0, c:'#ffe2b8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB(), Y0 = -PL.nyvanvorst.dy - 5;
  const bst = {c:'#7b5848', m:0, lk:0.4}, bst2 = {c:'#6a4b3d', m:0, lk:0.35}, sl = {c:'#4a4d52', m:0, lk:0.1}, gl = {c:'#3a3f52', glow:'#e8c890', gk:0.35};
  const N = rectP(-16.1, 17.3, -9.5, 7.5), C = rectP(-16.1, 1.1, 7.5, 11.3), E = rectP(17.3, 19.9, -5.6, 3.4), W = rectP(-18.0, -16.1, -5.2, 3.8);
  for (const [P, h] of [[N, 9.0], [C, 6.0], [E, 7.5], [W, 7.0]]) prismP(B.p(bst), P, Y0, h, true);
  gableP(B.p(sl), B.p(bst), -16.1, 17.3, -9.5, 7.5, 9.0, 8.0, true, 0.3); loftP(B.p(sl), [[[-16.3, 6.0, 11.5], [1.3, 6.0, 11.5]], [[-16.3, 8.6, 7.5], [1.3, 8.6, 7.5]]], false);
  gableP(B.p(sl), B.p(bst), 17.3, 19.9, -5.6, 3.4, 7.5, 3.2, false, 0.2); gableP(B.p(sl), B.p(bst), -18.0, -16.1, -5.2, 3.8, 7.0, 3.0, false, 0.2);
  for (const [P, y1] of [[N, 7.8], [C, 5.0]]) for (let i = 0; i < 4; i++){ const F = edgeF(P, i, 0.05); if (F.L < 8) continue; const n = Math.floor(F.L/4.2);
    for (let k = 0; k < n; k++){ const u = (F.L - n*4.2)/2 + 2.1 + k*4.2; gothP(B.p(gl), F, u, 2.0, 1.4, y1 - 3.6, 0); const p = F.f(u + 2.1, 0, 0.35); if (k < n - 1) boxP(B.p(bst2), 0.7, y1 - 0.5, 0.7, p[0], 0, p[2], Math.atan2(-F.uz, F.ux)); } }
  gothP(B.p(gl), {L:9, ux:0, uz:-1, nx:-1, nz:0, f:(u, y, d) => [-18.05 - (d || 0), y, 3.8 - u]}, 4.5, 2.5, 3.2, 4.2, 0);
  B.flush(g);
  return g; }};
place('nyvanvorst');

// ===== Weehawken Water Tower (Hackensack Water Company, Frederick Clarke Withers, 1883): red brick, modelled on the tower of the Palazzo
// Vecchio; "The tower stands 175 feet high" (53.3 m) (enwiki). Photo (Commons): a square shaft with stacked round-arched windows, a
// projecting machicolated stage on arched corbels near the top, a parapet and a pointed corner turret. Plan = OSM w280850916.
// Estimates: the stage heights (corbels 38-41 m, top stage to 48 m, parapet 49.5 m, the turret to 53.3 m). Night: floodlit brick.
LANDMARKS.nyweehawkentower = {zh:'威霍肯水塔', en:'Weehawken Water Tower', cat:'old', r:PL.nyweehawkentower.r, h:53.3,
  lt:{m:0, c:'#ffd8b0', k:0.6}, build(){
  const g = new THREE.Group(), B = mkB(), Y0 = -PL.nyweehawkentower.dy - 5;
  const br = {c:'#a24e32', m:0, lk:0.55}, br2 = {c:'#8c4029', m:0, lk:0.5}, st = {c:'#d4c3a4', m:0, lk:0.5}, dk = {c:'#2a2422'}, sl = {c:'#59504a', m:0, lk:0.1};
  const P = rectP(-5.3, 5.3, -6.2, 6.2), P2 = offP(P, -0.8);
  prismP(B.p(st), offP(P, -0.2), Y0, 1.2, true); prismP(B.p(br), P, 1.2, 38.0, true);
  for (let i = 0; i < 4; i++){ const F = edgeF(P, i, 0.05); for (const y of [5, 11, 17, 23, 29]) for (const du of F.L > 11 ? [-2.6, 0, 2.6] : [-2.2, 2.2]) archP(B.p(dk), F, F.L/2 + du, y, 0.9, 2.0, 0);
    for (let k = 0; k < 7; k++){ const u = 0.8 + k*(F.L - 1.6)/6; const p = F.f(u, 38, 0.4); boxP(B.p(br2), 0.5, 3.0, 0.8, p[0], 38.0, p[2], Math.atan2(-F.uz, F.ux)); } }
  for (const y of [12.5, 25]) band1(B.p(st), P, y, 0.4, 0.06);
  prismP(B.p(br), P2, 41.0, 48.0, false); flatP(B.p(br2), P2, 41.0);
  for (let i = 0; i < 4; i++){ const F = edgeF(P2, i, 0.05); for (const du of [-2.4, 0, 2.4]) archP(B.p(dk), F, F.L/2 + du, 42.6, 1.0, 2.6, 0); }
  corP(B.p(st), P2, 47.6, 0.6, 0.2); prismP(B.p(br), offP(P2, 0.1), 48.2, 49.5, true);
  for (let i = 0; i < 4; i++){ const F = edgeF(P2, i, 0); for (let u = 0.6; u < F.L - 0.3; u += 1.5){ const p = F.f(u, 49.5, -0.3); boxP(B.p(br), 0.8, 0.9, 0.6, p[0], 49.5, p[2], Math.atan2(-F.uz, F.ux)); } }
  flatP(B.p(sl), offP(P2, 0.6), 48.3);
  const c = P2[0]; prismP(B.p(br), rectP(c[0] + 0.2, c[0] + 2.4, c[1] + 0.2, c[1] + 2.4), 48.0, 50.6, true); pyrP(B.p(sl), rectP(c[0] + 0.1, c[0] + 2.5, c[1] + 0.1, c[1] + 2.5), 50.6, 53.3);
  B.flush(g);
  return g; }};
place('nyweehawkentower');

// ===== Lambert Castle (Belle Vista), Garret Mountain, Paterson (1892, for Catholina Lambert): a sandstone castle with crenellated
// parapets and towers (enwiki). Aerial photo: the main block with a round tower on its east side. Plan = OSM w261331054. Estimates:
// the walls 13 m, the battlements, the round tower (r 3.6 m) to 19 m and a square tower to 17 m; the ground falls away: walls reach
// down the slope. Night: floodlit sandstone.
// Frame: rot -17.2 deg.
LANDMARKS.nylambertcastle = {zh:'兰伯特城堡', en:'Lambert Castle', cat:'old', r:PL.nylambertcastle.r, h:19,
  lt:{m:0, c:'#ffdcb4', k:0.55}, build(){
  const g = new THREE.Group(), B = mkB(), D = FD.nylambertcastle, Y0 = -PL.nylambertcastle.dy - 5;
  const ss = {c:'#a8957a', m:0, lk:0.5}, ss2 = {c:'#927f66', m:0, lk:0.45}, dk = {c:'#2c2a28', m:1, fh:4, cw:1.4}, sl = {c:'#55524e', m:0, lk:0.1};
  const R0 = cleanP(D.r, 0.4);
  prismP(B.p(ss), R0, Y0, 13.0, true); flatP(B.p(sl), offP(R0, 0.6), 12.4);
  winsP(B.p(dk), R0, 1.4, 11.0, 4.0, 3.2, 1.2, 2.4, 0.06, i => edgeF(R0, i).L > 3);
  for (let i = 0; i < R0.length; i++){ const F = edgeF(R0, i, 0); if (F.L < 2) continue; for (let u = 0.5; u < F.L - 0.3; u += 1.6){ const p = F.f(u, 13, -0.3); boxP(B.p(ss2), 0.85, 1.0, 0.6, p[0], 13.0, p[2], Math.atan2(-F.uz, F.ux)); } }
  cylP(B.p(ss), 7.5, -8.3, Y0, 17.5, 3.6, 3.6, 16); for (let k = 0; k < 10; k++){ const a = TAU*k/10; boxP(B.p(ss2), 0.9, 1.1, 0.6, 7.5 + Math.cos(a)*3.4, 17.5, -8.3 + Math.sin(a)*3.4, -a); }
  for (const y of [4, 8.5, 13]){ const F = {L:1, ux:0, uz:1, nx:1, nz:0, f:(u, yy, d) => [11.15 + (d || 0), yy, -8.3 + u - 0.5]}; quadP(B.p(dk), F.f(0.1, y, 0.05), F.f(0.9, y, 0.05), F.f(0.9, y + 2, 0.05), F.f(0.1, y + 2, 0.05)); }
  const Q = rectP(-12.8, -8.0, -3.0, 4.8); prismP(B.p(ss), Q, Y0, 16.5, true); for (let i = 0; i < 4; i++){ const F = edgeF(Q, i, 0); for (let u = 0.4; u < F.L; u += 1.5){ const p = F.f(u, 16.5, -0.3); boxP(B.p(ss2), 0.8, 1.0, 0.6, p[0], 16.5, p[2], Math.atan2(-F.uz, F.ux)); } }
  B.flush(g);
  return g; }};
place('nylambertcastle');

// ===== American Dream, East Rutherford (the former Meadowlands Xanadu, opened 2019): a retail and entertainment complex of three floors
// (enwiki) next to MetLife Stadium. Anchor note resolved: the one OSM outline w907577618 (175 000 m2; the app draws it as three
// records) is split into six keys along straight cuts chosen so that no hull (lower 25 m, +3 m) takes in a neighbour: the main key
// (the southern hall and the round south lobe), _b the north-west arm, _c the centre, _d and _e the east blocks, _f the north-east
// wing; tiny sheds that sit on the cut hulls (OSM / app pieces of 5-9 m) are rebuilt plainly in the key that hides them. All keys stay
// well clear of MetLife Stadium (about 450 m to the north-west) and of the Meadowlands Arena, Deck A and the other separate buildings
// round it (left as app blocks). Estimates (labelled): the wall height 22 m for the three retail floors plus plant, the panel cladding
// in light grey with dark glazed bands, the dark roof with plant (aerial photo), one glazed roof over the middle of the south lobe
// (aerial photo). No names or signs. Night: lit glazed bands and the glazed roof.
const adWall = {c:'#cfd2d2', m:0, lk:0.3}, adBand = {c:'#3c4954', m:1, fh:5.5, cw:2.4}, adRoof = {c:'#4a4c4f', m:0, lk:0.05}, adPlant = {c:'#9aa0a3', m:0, lk:0.05};
const adGlass = {c:'#8fa9b8', m:0, lk:0.2, glow:'#fff0d6', gk:0.25}, adNb = {c:'#b9b6ad', m:0, lk:0.1};
function adBlock(B, k, rng){
  const D = FD[k], Y0 = -PL[k].dy - 5, R0 = cleanP(D.r, 0.5), H = 22;
  prismP(B.p(adWall), R0, Y0, H, true); flatP(B.p(adRoof), R0, H + 0.02);
  const long = i => edgeF(R0, i).L > 12;
  for (const [a, b] of [[1.0, 5.5], [11.0, 13.4], [16.6, 19.0]]) band1(B.p(adBand), R0, a, b - a, 0.06, long);
  mullP(B.p(adWall), R0, 0, H - 0.4, 9.0, 0.6, 0, long, 0.3);
  prismP(B.p(adWall), offP(R0, -0.1), H - 0.3, H + 1.2, true);
  // rooftop plant: a few boxes on the larger plates (seeded positions inside the plan)
  const b = bbO(R0), n = Math.min(14, Math.floor(Math.abs(area2(R0))/2500));
  for (let i = 0, t = 0; i < n && t < 200; t++){ const x = b.x0 + rng()*b.w, z = b.z0 + rng()*b.d, w = 6 + rng()*10, d = 5 + rng()*8;
    const Q = rectP(x - w/2, x + w/2, z - d/2, z + d/2); if (!Q.every(p => pinPoly(p, offP(R0, 4)))) continue; boxP(B.p(adPlant), w, 2.5 + rng()*2, d, x, H, z, 0); i++; }
  for (const [hh, PD] of D.nb || []){ const Q = cleanP(PD, 0.2); prismP(B.p(adNb), Q, Y0, hh); flatP(B.p(adRoof), Q, hh + 0.02); }
  return R0;
}
PL.nyamericandream_gl = {x:63.1, z:95.9, w:126.0, d:32.0, ry:0};   // the south-lobe glazed roof (aerial photo), in the main key's frame
const pinPoly = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++){ const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0])*(p[1] - a[1])/(b[1] - a[1]) + a[0]) c = !c; } return c; };
LANDMARKS.nyamericandream = {zh:'美国梦购物中心', en:'American Dream', cat:'new', r:PL.nyamericandream.r, h:23,
  lt:{m:1, c:'#fff0d8', k:0.4}, build(){
  const g = new THREE.Group(), B = mkB(), rng = LMCTX.rng;
  adBlock(B, 'nyamericandream', rng);
  // the glazed roof over the middle of the south lobe (parent frame -> this key's frame via the stored offset)
  const o = PL.nyamericandream, p = PL.nyamericandream_gl;
  if (p){ const Q = rectR(p.x, p.z, p.w, p.d, p.ry); prismP(B.p(adWall), Q, 22.0, 23.0, true); hipP(B.p(adGlass), Q, 23.0, 29.0, Math.min(p.w, p.d)*0.45); }
  B.flush(g);
  return g; }};
place('nyamericandream');
for (const s of ['b', 'c', 'd', 'e', 'f']){ const k = 'nyamericandream_' + s;
  LANDMARKS[k] = {zh:'美国梦购物中心', en:'American Dream', cat:'new', r:PL[k].r, h:23, label:false,
    lt:{m:1, c:'#fff0d8', k:0.4}, build(){ const g = new THREE.Group(), B = mkB(); adBlock(B, k, LMCTX.rng); B.flush(g); return g; }};
  place(k); }
}
