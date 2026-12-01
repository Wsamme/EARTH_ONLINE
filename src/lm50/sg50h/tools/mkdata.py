# sg50h data generator (method of SC/lm50/sg50f/mkdata.py): footprints from R/lm50/ref_sg50h.json + corrected refs + cached OSM ways.
# Selectors: 'i:<n>' = n-th ref building sorted by distance from the ref anchor (as pplan.py / ls2.py list them), 'w...'/'r...' = ref building by OSM id,
# 'o:w...' = OSM way from the cached OSM API boxes (outline the app data lacks or splits). X = other ref buildings whose centroid lies inside the
# convex hull (+3 m) of the key's B outlines (+ extra hull polygons HX): the app would hide them, so the key rebuilds them (plainly).
import json,math,gzip,glob,os
import xml.etree.ElementTree as ET
S='/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad/lm50/sg50h/'
refs={'m':json.load(open('/home/claude/earth_online/src/lm50/ref_sg50h.json'))['targets']}
for n in '12': refs[n]=json.load(open(S+'ref_sg50h_%s.json'%n))['targets']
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
C2=S+'osm/'
_nodes={}; _ways={}; _done=set()
def load(lat,lon):
    for f in glob.glob(C+'*.osm.gz')+glob.glob(C2+'*.osm.gz'):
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
    if s.startswith('a:'):
        c=[b for b in refs[src][key]['buildings'] if abs(b['area']-float(s[2:]))<1.5]
        if not c: raise SystemExit('no area %s %s'%(key,s))
        return ent(c[0])
    if s.startswith('p:'):
        e=ent(srt(src,key)[int(s[2:])]); e['_orig']=e['r']; e['r']=rr(hull([p for q in e['p'] for p in q['r']])); return e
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
 'sp':('m','sgsingpost',['p:0','o:w463063306','o:w231917893','o:w231917970','o:w463063307','o:w463063308','o:w463063309','o:w463063310','w529686661'],[]),
 'pk':('m','sgparkway',['w44121572'],[]),
 'i12':('m','sgi12katong',['w44121574'],[]),
 'hf':('m','sgholyfamily',['w187944713'],[]),
 'tm':('m','sgtampinesmall',['w166194030'],[]),
 'cs':('m','sgcenturysq',['w166194031'],[]),
 't1':('m','sgtampines1',['w166194476'],[]),
 'cgh':('m','sgcgh',['w320764872','o:w320764873'],[]),
 'ltpk':('m','sgloyangtpk',['w454001453','w454001424'],[]),
 'ccp':('m','sgchangicitypt',['o:w830592799'],[]),
 'wwp':('m','sgwaterwaypt',['w301736937'],[]),
 'skgh':('m','sgskgh',['w547096807'],[]),
 'c1':('m','sgcompassone',['w32774292'],[]),
 'nex':('m','sgnex',['w174035941','a:2119','a:1855','a:1590','a:94'],[]),
 'wgs':('m','sgwismags',['w427563005'],[]),
 'kah':('m','sgkatongac',['w561551904'],[]),
 'csc':('m','sgchineseswim',['w334113473','o:w376921503','o:w376921504'],[]),
 'bm':('m','sgbedokmall',['w675585724'],[]),
 'trm':('m','sgtampinesrm',['w101682936'],[]),
 'jcc':('m','sgjoochiatcx',['w201904038'],[]),
 'kit':('m','sgkuanimtng',['w189211485'],[]),
 'mk':('m','sgmasjidkassim',['w306119361'],[]),
 'hm':('m','sghougangmall',['w32774665'],[]),
 'prsc':('m','sgpunggolrsc',['w1226134817'],[]),
 'pls':('m','sgplsquare',['w218269179'],[]),
 'sit':('2','sgsitpunggol',['w1161271358','w1283901251','w1161271359'],[]),
 'ep':('m','sgeastpoint',['w46821373'],[]),
 'sm':('m','sgseletarmall',['w233150122'],['w233149517']),
}
GR={}
GR=json.load(open(S+'grow.json')) if os.path.exists(S+'grow.json') else {}
HX=json.load(open(S+'hx.json')) if os.path.exists(S+'hx.json') else {}
SKIPX=json.load(open(S+'skipx.json')) if os.path.exists(S+'skipx.json') else {}
out=['// ---- footprints from R/lm50/ref_sg50h.json + SC/lm50/sg50h/ref_sg50h_1..2.json (corrected anchors: Changi Prison gate, SIT Punggol W3 / W5)',
     '// + cached OSM ways (local m round the ref anchor A, +x east, +z south; entries with h 0 are OSM outlines)',
     '// B[i] = {o: OSM id, h: app top, b: app base, r: ring, p: parts [{r, b, t, o}]}; X = app buildings under the key\'s hull, rebuilt plainly','const D = {};']
rep=[]
for v,(src,key,L,_) in SPEC.items():
    A=refs[src][key]['anchor']; B=[sel(src,key,s) for s in L]
    if v=='ccp': B[0]['h']=20.4
    used=set(json.dumps(b['r']) for b in B)|set(json.dumps(b.pop('_orig')) for b in B if '_orig' in b); X=[]; G=float(os.environ.get('GROW','3.0'))
    for q in SPEC[v][3]:
        e=sel(src,key,q); X.append({'o':e['o'],'h':e['h'],'b':e['b'],'r':e['r']}); used.add(json.dumps(e['r']))
    G=GR.get(v,G)
    for it in range(6):
        pts=[p for b in B if b['h']>0 for p in b['r']]+[p for x in X for p in x['r']]+[p for P in HX.get(v,[]) for p in P]
        H=hull(pts); cx=sum(h[0] for h in H)/len(H); cz=sum(h[1] for h in H)/len(H)
        H=[[h[0]+(h[0]-cx)/(math.hypot(h[0]-cx,h[1]-cz) or 1)*G,h[1]+(h[1]-cz)/(math.hypot(h[0]-cx,h[1]-cz) or 1)*G] for h in H]
        add=0
        for b in refs[src][key]['buildings']:
            r=rr(b['ring']); k=json.dumps(r)
            if k in used: continue
            if any(b['osm']==o for o in SKIPX.get(v,[])): continue
            ins=sum(1 for p in b['ring'] if inside(H,p[0],p[1],0))
            if any(json.dumps(rr(b['ring']))==json.dumps(bb['r']) or (b['osm']=='-' and False) for bb in B): continue
            if inside(H,b['centroid'][0],b['centroid'][1],0) or ins*2>len(b['ring']):
                X.append({'o':b['osm'],'h':b['h'],'b':b['base'],'r':r}); used.add(k); add+=1
        if not add: break
    if v=='csc':
        for b in B[1:]: b['h']=0.3
    E={'A':[A['lat'],A['lon']],'B':B}
    if X: E['X']=X
    rep.append('%s: B %d X %d %s'%(v,len(B),len(X),[ (x['o'],x['h'],round(abs(sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(x['r'],x['r'][1:]+x['r'][:1]))/2))) for x in X][:12]))
    out.append('D.%s = %s;'%(v,json.dumps(E,separators=(',',':'))))
open('/home/claude/earth_online/src/lm50/sg50h/src/05_data.js','w').write('\n'.join(out)+'\n')
print('\n'.join(rep)); print('ok', sum(len(x) for x in out))
