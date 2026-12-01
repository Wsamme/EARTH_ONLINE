# verify: every building the app hides under a key's hull is modelled by the key (B or X), or by its sibling key; print unmatched + clashes
import json,re,subprocess,sys,math
S='/tmp/claude-0/-home-claude/bad1757d-5741-5c42-90f7-67ab565b955b/scratchpad/lm50/sg50g/'
R='/home/claude/earth_online/src/'
src=open(R+'lm50/sg50g/src/05_data.js').read()
D={m.group(1):json.loads(m.group(2)) for m in re.finditer(r'D\.(\w+) = (\{.*\});',src)}
KEYS=[('sgskyhabitat','sky','m'),('sgassyafaah','assy','m'),('sgseletarterm','sel','m'),('sgwoodlandsckpt','ck','1'),('sgwoodlandsckpt2','ck2','1'),('sgjunction8','j8','m'),('sgamkhub','amk','m'),('sgthomsonplaza','tp','m'),('sgbishanstadium','bst','m'),('sgitecentral','itec','m'),('sgnyp','nyp','m'),('sgycks','ycks','m'),('sgcausewaypt','csp','m'),('sgwoodlandscivic','civ','m'),('sgwhc','whc','3'),('sgrp','rp','4'),('sgannur','nur','m'),('sgwoodlandsstadium','wst','2'),('sgadmiralty','adm','m'),('sgbeaulieu','beau','m'),('sgsunplaza','sun','m'),('sgcanberraplaza','cbp','m'),('sgktph','ktph','m'),('sgnorthpoint','npc','m'),('sglotone','lot','m'),('sgbpplaza','bpp','m'),('sghillion','hil','m'),('sgitewest','itew','m')]
only=sys.argv[1].split(',') if len(sys.argv)>1 else None
area=lambda P:abs(sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P,P[1:]+P[:1]))/2)
for key,v,rf in KEYS:
    if only and key not in only: continue
    ref=R+'lm50/ref_sg50g.json' if rf=='m' else S+'ref_sg50g_%s.json'%rf
    rk={'sgwoodlandsckpt2':'sgwoodlandsckpt'}.get(key,key)
    out=subprocess.run(['node','lm50/kit_sg/oplan50.js','sg','lm50/sg50g/sg50g.js',key,ref,rk,S+'%s_plan.png'%key],cwd=R,capture_output=True,text=True).stdout
    hl=[l for l in out.split('\n') if l.startswith('hidden')][0]; hid=json.loads(hl[hl.index('['):])
    cl=[l for l in out.split('\n') if l.startswith('CLASH')][0]
    mine=[]
    for vv in ([v] if v not in ('ck','ck2') else ['ck','ck2']):
        mine+= [(round(area(b['r'])),b['h']) for b in D[vv]['B']]+[(round(area(x['r'])),x['h']) for x in D[vv].get('X',[])]
    un=[h for h in hid if not any(abs(a-h['area'])<=max(3,0.06*h['area']) and abs(hh-h['h'])<0.15 for a,hh in mine) and not any(b['h']==0 for b in D[v]['B'] if abs(round(area(b['r']))-h['area'])<60)]
    print(key,'hidden',len(hid),'UNMODELLED',[(h['name'],h['h'],h['area'],h['at']) for h in un], '|', cl[:200])
