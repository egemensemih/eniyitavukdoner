# Aşama aşama görsel tarama: açılan her alanla birlikte dükkânın hâli
from shot import *
from PIL import Image
import json
c=lambda i,t='seri':dict(n='Metin',g='k' if i%2 else 'e',t=t,l=i%6)
ALL=['t0','t1','fridge','cashier','t2','fryer','carver0','wrapper0','t3','runner0','komi0','paket','spit1','garden','runner1','t6','t7','carver1','wrap1','wrapper1','t8','komi1','t9','runner2','manager']
import re
st=lambda ids:{k:c(i) for i,k in enumerate(ids) if re.match(r'cash|carv|wrapper|runner|komi|manag',k)}
def sv(n,branch=0,**k): 
    d=dict(v=1,money=1234,own=ALL[:n],crew=st(ALL[:n]),step=5,up=dict(nam=min(7,n//4)),branch=branch);d.update(k);return d
def go(save,w,h,out,px=0,pz=-3.4,sec=40,dpr=1):
    def f(pg):
        pg.click('#basla');pg.evaluate(ADV,[sec,2]);pg.evaluate('__oyun.sim.player.x=%s;__oyun.sim.player.z=%s'%(px,pz));pg.evaluate('for(let i=0;i<26;i++)__oyun.tick(1/20)');pg.screenshot(path=out)
    run(f,w,h,dpr,save=save)
if __name__=='__main__':
    jobs=[(sv(4),0,-3.4),(sv(10),0,1.2),(sv(16),4.4,0),(sv(25),9.5,1),(sv(25),-3.6,-3.4),(sv(25),3.4,-3.4)]
    s=Image.new('RGB',(390*3,844*2))
    for i,(a,x,z) in enumerate(jobs): go(a,390,844,f'/tmp/au{i}.png',x,z);s.paste(Image.open(f'/tmp/au{i}.png'),(390*(i%3),844*(i//3)))
    s.save('/tmp/au.png');print(errs)
