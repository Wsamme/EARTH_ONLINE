# sg50g data generator (method of SC/lm50/sg50f/mkdata.py): footprints from R/lm50/ref_sg50g.json + corrected refs + cached OSM ways.
# Selectors: 'i:<n>' = n-th ref building sorted by distance from the ref anchor (as pplan.py / ls2.py list them), 'w...'/'r...' = ref building by OSM id,
# 'o:w...' = OSM way from the cached OSM API boxes (outline the app data lacks or splits). X = other ref buildings whose centroid lies inside the
# convex hull (+3 m) of the key's B outlines (+ extra hull polygons HX): the app would hide them, so the key rebuilds them (plainly).
import json,math,gzip,glob,os
import xml.etree.ElementTree as ET
S='/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad/lm50/sg50g/'
refs={'m':json.load(open('/home/claude/earth_online/src/lm50/ref_sg50g.json'))['targets']}
for n in '1234': refs[n]=json.load(open(S+'ref_sg50g_%s.json'%n))['targets']
rr=lambda P:[[round(p[0],1),round(p[1],1)] for p in P]
def srt(src,key): return sorted(refs[src][key]['buildings'],key=lambda b:math.hypot(*b['centroid']))
def ent(b):
    seen=set(); P=[]
    for p in b.get('parts',[]):
        s=json.dumps(p['ring'])+str(p['base'])+str(p['top'])
        if s in seen: continue
        seen.add(s); P.append({'r':rr(p['ring']),'b':p['base'],'t':p['top'],'o':p.get('osm')})
    return {'o':b['osm'],'h':b['h'],'b':b['base'],'r':rr(b['ring']),'p':P}
C='/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad/lm50/sg/osm/'
_nodes={}; _ways={}; _done=set()
def load(lat,lon):
    for f in glob.glob(C+'*.osm.gz'):
        a=os.path.basename(f)[:-7].split('_'); s,w,n,e=map(float,a)
        if f in _done or not (s-0.002<lat<n+0.002 and w-0.002<lon<e+0.002): continue
        _done.add(f)
        for el in ET.parse(gzip.open(f)).getroot():
            if el.tag=='node': _nodes[el.get('id')]=(float(el.get('lat')),float(el.get('lon')))
            elif el.tag=='way': _ways[el.get('id')]=[nd.get('ref') for nd in el.findall('nd')]
def oway(src,key,wid):
    A=refs[src][key]['anchor']; load(A['lat'],A['lon']); nd=_ways[wid[1:]]
    P=[((_nodes[i][1]-A['lon'])*111290.5,(A['lat']-_nodes[i][0])*110574) for i in nd]
    if P[0]==P[-1]: P=P[:-1]
    return {'o':wid,'h':0,'b':0,'r':rr(P),'p':[]}
def sel(src,key,s):
    if s.startswith('i:'): return ent(srt(src,key)[int(s[2:])])
    if s.startswith('o:'): return oway(src,key,s[2:])
    c=[b for b in refs[src][key]['buildings'] if b['osm']==s]
    if not c: raise SystemExit('no %s %s'%(key,s))
    return ent(c[0])
def hull(pts):
    pts=sorted(set(map(tuple,pts)))
    if len(pts)<3: return pts
    def cr(o,a,b): return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
    lo=[];up=[]
    for p in pts:
        while len(lo)>=2 and cr(lo[-2],lo[-1],p)<=0: lo.pop()
        lo.append(p)
    for p in reversed(pts):
        while len(up)>=2 and cr(up[-2],up[-1],p)<=0: up.pop()
        up.append(p)
    return lo[:-1]+up[:-1]
def inside(H,x,z,m=3.0):
    # inside convex hull grown by m
    n=len(H); A=sum(H[i][0]*H[(i+1)%n][1]-H[(i+1)%n][0]*H[i][1] for i in range(n)); sg=1 if A>0 else -1
    for i in range(n):
        a=H[i]; b=H[(i+1)%n]; L=math.hypot(b[0]-a[0],b[1]-a[1]) or 1
        d=((b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]))/L*sg
        if d<-m: return False
    return True
SPEC={
 'sky':('m','sgskyhabitat',['w672730543','w672730542','w1025757357'],[]),
 'j8':('m','sgjunction8',['w620515713'],[]),
 'amk':('m','sgamkhub',['w153136696','i:1','i:2','i:3'],[]),
 'ck':('1','sgwoodlandsckpt',['i:%d'%i for i in (0,1,2,3,4,5,6,7,8,9,10,12,13,16,18,21,27,30,35,24,17)],[]),
 'ck2':('1','sgwoodlandsckpt',['i:%d'%i for i in (11,14,19,20,22,23,25,26,31,39,42)],[]),
 'csp':('m','sgcausewaypt',['w1395633020','i:1'],[]),
 'civ':('m','sgwoodlandscivic',['w154159343'],[]),
 'whc':('3','sgwhc',['i:0','i:1','i:2','i:3'],[]),
 'rp':('4','sgrp',['i:%d'%i for i in (0,1,2,3,4,10,12,13,14,17,18,19)],[]),
 'adm':('m','sgadmiralty',['w1165110262'],[]),
 'assy':('m','sgassyafaah',['w203052305'],[]),
 'ktph':('m','sgktph',['r5205652','o:w349390435','o:w349390436','o:w349390437'],[]),
 'npc':('m','sgnorthpoint',['w707600485'],[]),
 'sel':('m','sgseletarterm',['w628368920','i:1','i:2'],[]),
 'itec':('m','sgitecentral',['i:0']+['i:%d'%i for i in (1,2,3,4,6,10,11,14,28,32,35)],[]),
 'itew':('m','sgitewest',['i:%d'%i for i in range(7)],[]),
 'nyp':('m','sgnyp',['i:0','i:1','i:2','i:3','i:4'],[]),
 'bst':('m','sgbishanstadium',['i:0','i:1','i:2','i:3','i:4'],[]),
 'tp':('m','sgthomsonplaza',['i:%d'%i for i in (0,1,2,6,9,11,13)],[]),
 'lot':('m','sglotone',['w173131856'],[]),
 'hil':('m','sghillion',['i:2','i:1','i:3','i:4','i:0','i:8','i:9','i:5','i:6'],[]),
 'sun':('m','sgsunplaza',['w48581160'],[]),
 'bpp':('m','sgbpplaza',['w173144799'],[]),
 'beau':('m','sgbeaulieu',['w426547269'],[]),
 'nur':('m','sgannur',['w194283783'],[]),
 'ycks':('m','sgycks',['i:0','i:1','i:2'],[]),
 'wst':('2','sgwoodlandsstadium',['w125344380','i:0'],[]),
 'cbp':('m','sgcanberraplaza',['w720898306'],[]),
}
GR={}
GR=json.load(open(S+'grow.json')) if os.path.exists(S+'grow.json') else {}
HX=json.load(open(S+'hx.json')) if os.path.exists(S+'hx.json') else {}
SKIPX=json.load(open(S+'skipx.json')) if os.path.exists(S+'skipx.json') else {}
out=['// ---- footprints from R/lm50/ref_sg50g.json + SC/lm50/sg50g/ref_sg50g_1..4.json (corrected anchors: Woodlands Checkpoint, Woodlands Stadium,',
     '// Woodlands Health Campus, Republic Polytechnic) + cached OSM ways (local m round the ref anchor A, +x east, +z south; entries with h 0 are OSM outlines)',
     '// B[i] = {o: OSM id, h: app top, b: app base, r: ring, p: parts [{r, b, t, o}]}; X = app buildings under the key\'s hull, rebuilt plainly','const D = {};']
rep=[]
for v,(src,key,L,_) in SPEC.items():
    A=refs[src][key]['anchor']; B=[sel(src,key,s) for s in L]
    used=set(json.dumps(b['r']) for b in B); X=[]; G=float(os.environ.get('GROW','3.0'))
    for q in SPEC[v][3]:
        e=sel(src,key,q); X.append({'o':e['o'],'h':e['h'],'b':e['b'],'r':e['r']}); used.add(json.dumps(e['r']))
    OT={'ck':'ck2','ck2':'ck'}.get(v)
    if OT: used|=set(json.dumps(sel(src,key,q)['r']) for q in SPEC[OT][2])
    G=GR.get(v,G)
    for it in range(6):
        pts=[p for b in B for p in b['r']]+[p for x in X for p in x['r']]+[p for P in HX.get(v,[]) for p in P]
        H=hull(pts); cx=sum(h[0] for h in H)/len(H); cz=sum(h[1] for h in H)/len(H)
        H=[[h[0]+(h[0]-cx)/(math.hypot(h[0]-cx,h[1]-cz) or 1)*G,h[1]+(h[1]-cz)/(math.hypot(h[0]-cx,h[1]-cz) or 1)*G] for h in H]
        add=0
        for b in refs[src][key]['buildings']:
            r=rr(b['ring']); k=json.dumps(r)
            if k in used: continue
            if any(b['osm']==o for o in SKIPX.get(v,[])): continue
            ins=sum(1 for p in b['ring'] if inside(H,p[0],p[1],0))
            if inside(H,b['centroid'][0],b['centroid'][1],0) or ins*2>len(b['ring']):
                X.append({'o':b['osm'],'h':b['h'],'b':b['base'],'r':r}); used.add(k); add+=1
        if not add: break
    E={'A':[A['lat'],A['lon']],'B':B}
    if X: E['X']=X
    rep.append('%s: B %d X %d %s'%(v,len(B),len(X),[ (x['o'],x['h'],round(abs(sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(x['r'],x['r'][1:]+x['r'][:1]))/2))) for x in X][:12]))
    out.append('D.%s = %s;'%(v,json.dumps(E,separators=(',',':'))))
open('/home/claude/earth_online/src/lm50/sg50g/src/05_data.js','w').write('\n'.join(out)+'\n')
print('\n'.join(rep)); print('ok', sum(len(x) for x in out))
