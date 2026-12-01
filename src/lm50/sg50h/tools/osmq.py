# usage: python3 osmq.py lat lon radius [filter-regex]  -> OSM ways/relations (building / building:part / amenity / named) near a point, local m (+x east, +z south)
import sys,gzip,glob,os,re,math
import xml.etree.ElementTree as ET
lat,lon,rad=map(float,sys.argv[1:4]); flt=re.compile(sys.argv[4],re.I) if len(sys.argv)>4 else None
C='/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad/lm50/sg/osm/'
C2='/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad/lm50/sg50h/osm/'
nodes={};ways={};rels={}
for f in glob.glob(C+'*.osm.gz')+glob.glob(C2+'*.osm.gz'):
    a=os.path.basename(f)[:-7].split('_'); s,w,n,e=map(float,a)
    if not (s-0.003<lat<n+0.003 and w-0.003<lon<e+0.003): continue
    r=ET.parse(gzip.open(f)).getroot()
    for el in r:
        if el.tag=='node': nodes[el.get('id')]=(float(el.get('lat')),float(el.get('lon')),{t.get('k'):t.get('v') for t in el.findall('tag')})
        elif el.tag=='way': ways[el.get('id')]=([nd.get('ref') for nd in el.findall('nd')],{t.get('k'):t.get('v') for t in el.findall('tag')})
        elif el.tag=='relation': rels[el.get('id')]=([(m.get('type'),m.get('ref'),m.get('role')) for m in el.findall('member')],{t.get('k'):t.get('v') for t in el.findall('tag')})
L=lambda la,lo:((lo-lon)*111290.5,(lat-la)*110574)
def wring(wid):
    nd,_=ways[wid]; return [L(nodes[i][0],nodes[i][1]) for i in nd if i in nodes]
out=[]
for wid,(nd,tg) in ways.items():
    if not tg or 'highway' in tg: continue
    P=wring(wid)
    if not P: continue
    d=min(math.hypot(*p) for p in P); cx=sum(p[0] for p in P)/len(P); cz=sum(p[1] for p in P)/len(P)
    if d>rad and math.hypot(cx,cz)>rad: continue
    s=' '.join(f'{k}={v}' for k,v in tg.items() if not k.startswith(('addr:','source','wikidata','check_date')))
    if flt and not flt.search(s): continue
    out.append((math.hypot(cx,cz),'w'+wid,s,P))
for rid,(mem,tg) in rels.items():
    P=[];
    for t,ref,role in mem:
        if t=='way' and ref in ways and role=='outer': P+=wring(ref)
    if not P: continue
    d=min(math.hypot(*p) for p in P)
    if d>rad: continue
    s=' '.join(f'{k}={v}' for k,v in tg.items() if not k.startswith(('addr:','source')))
    if flt and not flt.search(s): continue
    out.append((d,'r'+rid,s+' members='+','.join(r for _,r,_ in mem),[]))
for nid,(la,lo,tg) in nodes.items():
    if tg and ('name' in tg) :
        p=L(la,lo)
        if math.hypot(*p)<rad and (not flt or flt.search(str(tg))): out.append((math.hypot(*p),'n'+nid,' '.join(f'{k}={v}' for k,v in tg.items() if k in('name','amenity','religion','tourism','historic','building')),[p]))
for d,i,s,P in sorted(out):
    print('%5.0f %s %s'%(d,i,s[:300])); 
    if P and len(sys.argv)>5: print('      ',[[round(x,1),round(z,1)] for x,z in P])
