# verify: every building the app hides under a key's hull is modelled by the key (B or X), or by its sibling key; print unmatched + clashes
import json,re,subprocess,sys,math
S='/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad/lm50/sg50h/'
R='/home/claude/earth_online/src/'
src=open(R+'lm50/sg50h/src/05_data.js').read()
D={m.group(1):json.loads(m.group(2)) for m in re.finditer(r'D\.(\w+) = (\{.*\});',src)}
KEYS=[('sgsingpost','sp','m'),('sgparkway','pk','m'),('sgi12katong','i12','m'),('sgholyfamily','hf','m'),('sgtampinesmall','tm','m'),('sgcenturysq','cs','m'),('sgtampines1','t1','m'),('sgcgh','cgh','m'),('sgloyangtpk','ltpk','m'),('sgchangicitypt','ccp','m'),('sgwaterwaypt','wwp','m'),('sgskgh','skgh','m'),('sgcompassone','c1','m'),('sgnex','nex','m'),('sgwismags','wgs','m'),('sgkatongac','kah','m'),('sgchineseswim','csc','m'),('sgbedokmall','bm','m'),('sgtampinesrm','trm','m'),('sgjoochiatcx','jcc','m'),('sgkuanimtng','kit','m'),('sgmasjidkassim','mk','m'),('sghougangmall','hm','m'),('sgpunggolrsc','prsc','m'),('sgplsquare','pls','m'),('sgsitpunggol','sit','2'),('sgeastpoint','ep','m'),('sgseletarmall','sm','m'),('sgchangiprison',None,'1')]
only=sys.argv[1].split(',') if len(sys.argv)>1 else None
area=lambda P:abs(sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P,P[1:]+P[:1]))/2)
for key,v,rf in KEYS:
    if only and key not in only: continue
    ref=R+'lm50/ref_sg50h.json' if rf=='m' else S+'ref_sg50h_%s.json'%rf
    rk=key
    out=subprocess.run(['node','lm50/kit_sg/oplan50.js','sg','lm50/sg50h/sg50h.js',key,ref,rk,S+'%s_plan.png'%key],cwd=R,capture_output=True,text=True).stdout
    hl=[l for l in out.split('\n') if l.startswith('hidden')][0]; hid=json.loads(hl[hl.index('['):])
    cl=([l for l in out.split('\n') if l.startswith('CLASH')]+[''])[0]; off=([l for l in out.split('\n') if 'offset' in l.lower() or 'centroid' in l.lower()]+[''])[0]
    mine=[]
    if v:
        mine+= [(round(area(b['r'])),b['h']) for b in D[v]['B']]+[(round(area(x['r'])),x['h']) for x in D[v].get('X',[])]+[(round(area(q['r'])),q['t']) for b in D[v]['B'] for q in b['p']]
    un=[h for h in hid if not any(abs(a-h['area'])<=max(3,0.06*h['area']) and abs(hh-h['h'])<0.15 for a,hh in mine)]
    print(key,'hidden',len(hid),'UNMODELLED',[(h['name'],h['h'],h['area'],h['at']) for h in un], '|', cl[:200], '|', off[:120])
