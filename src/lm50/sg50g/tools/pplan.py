# usage: pplan.py ref.json key half out.png [cx cz]  -> plan of ref buildings with index labels (sorted by distance), colour by height
import json,sys,math
from PIL import Image,ImageDraw
R=json.load(open(sys.argv[1]))['targets'][sys.argv[2]]; half=float(sys.argv[3]); out=sys.argv[4]
cx,cz=(float(sys.argv[5]),float(sys.argv[6])) if len(sys.argv)>6 else (0,0)
W=int(__import__("os").environ.get("PW","1000")); s=W/(2*half); im=Image.new('RGB',(W,W),(250,250,250)); dr=ImageDraw.Draw(im)
P=lambda x,z:((x-cx)*s+W/2,(z-cz)*s+W/2)
for r in R['roads']:
    pts=[P(p[0],p[1]) for p in r['pts']] if 'pts' in r else [P(p[0],p[1]) for p in r.get('line',[])]
    if len(pts)>1: dr.line(pts,fill=(200,200,230),width=max(1,int(2*s)))
for a in R.get('areas',[]):
    if a.get('ring') and len(a['ring'])>2: dr.polygon([P(*p) for p in a['ring']],outline=(120,200,120))
B=sorted(R['buildings'],key=lambda b:math.hypot(*b['centroid']))
for i,b in enumerate(B):
    h=b['h']; c=(int(min(255,60+h*3)),80,int(max(0,200-h*3)))
    if len(b['ring'])>2: dr.polygon([P(*p) for p in b['ring']],outline=c)
    for q in b.get('parts',[]):
        if len(q['ring'])>2: dr.polygon([P(*p) for p in q['ring']],outline=(0,170,220))
    x,y=P(*b['centroid']); dr.text((x-6,y-5),str(i),fill=(0,0,0))
for g in range(-int(half)//50*50,int(half)+1,50):
    x,_=P(g+cx,0); _,y=P(0,g+cz); dr.line([(x,0),(x,8)],fill=(0,0,0)); dr.line([(0,y),(8,y)],fill=(0,0,0))
im.save(out)
for i,b in enumerate(B):
    if math.hypot(b['centroid'][0]-cx,b['centroid'][1]-cz)<half*1.1: print(i,b['osm'],'h%.1f b%.1f A%d c%s %s'%(b['h'],b['base'],b['area'],[round(v) for v in b['centroid']],b.get('name') or ''))
