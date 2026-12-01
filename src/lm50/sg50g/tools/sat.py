# usage: python3 sat.py lat lon half out.png [refkey] [z]  -> satellite crop (Esri World Imagery) centred on lat/lon, half-size m, with ref outlines (local m) overlaid
import sys,math,os,io,json,urllib.request
from PIL import Image,ImageDraw
lat,lon,half=float(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]); out=sys.argv[4]
key=sys.argv[5] if len(sys.argv)>5 and sys.argv[5]!='-' else None; z=int(sys.argv[6]) if len(sys.argv)>6 else 19
T='/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad/lm50/sg50g/tiles/'
n=2**z
def px(la,lo):
    x=(lo+180)/360*n*256; y=(1-math.log(math.tan(math.radians(la))+1/math.cos(math.radians(la)))/math.pi)/2*n*256; return x,y
cx,cy=px(lat,lon); mpp=156543.03392*math.cos(math.radians(lat))/n
hp=half/mpp; x0,y0,x1,y1=cx-hp,cy-hp,cx+hp,cy+hp
W=int(x1-x0); im=Image.new('RGB',(W,W))
for ty in range(int(y0//256),int(y1//256)+1):
    for tx in range(int(x0//256),int(x1//256)+1):
        f=T+'%d_%d_%d.jpg'%(z,ty,tx)
        if not os.path.exists(f):
            d=urllib.request.urlopen('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%d/%d/%d'%(z,ty,tx)).read(); open(f,'wb').write(d)
        im.paste(Image.open(f),(int(tx*256-x0),int(ty*256-y0)))
S=900/W; im=im.resize((900,900)); dr=ImageDraw.Draw(im)
def L2P(x,zz):  # local m (+x east,+z south) around (lat,lon) -> image px
    return (450+x/mpp*S*1.0, 450+zz/mpp*S*1.0)
if key:
    R=json.load(open('/home/claude/earth_online/src/lm50/ref_sg50g.json'))['targets']
    if key.startswith('/'): t=json.load(open(key.split(':')[0]))['targets'][key.split(':')[1]]
    else: t=R[key]
    A=t['anchor']; dx=(A['lon']-lon)*111290.5; dz=(lat-A['lat'])*110574
    for b in t['buildings']:
        P=[L2P(p[0]+dx,p[1]+dz) for p in b['ring']]
        if len(P)>2: dr.polygon(P,outline=(255,60,60) if b['osm']!='-' else (255,200,0))
        for q in b.get('parts',[]):
            P=[L2P(p[0]+dx,p[1]+dz) for p in q['ring']]
            if len(P)>2: dr.polygon(P,outline=(0,220,255))
# scale bar 20 m + grid every 10 m
for g in range(-int(half)//10*10,int(half)+1,10):
    a=L2P(g,0)[0]; dr.line([(a,0),(a,6)],fill=(255,255,255)); b=L2P(0,g)[1]; dr.line([(0,b),(6,b)],fill=(255,255,255))
dr.line([(20,880),(20+20/mpp*S,880)],fill=(255,255,255),width=3); dr.text((22,862),'20 m',fill=(255,255,255))
dr.ellipse([447,447,453,453],outline=(0,255,0))
im.save(out); print('mpp',round(mpp/S,3),'m/px')
