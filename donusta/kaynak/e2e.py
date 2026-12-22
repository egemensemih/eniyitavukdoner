from shot import *
BOT='''async ([mins,seed])=>{const O=__oyun,V=O.view;let sd=seed;const rng=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};V.R.render=()=>{};let goal=null,path=[],dwell=0,log=[],hires=0,maxQ=0,br=0;const seen={};
const L={kasa:[-.95,-2.85],cash:[1.75,-2.75],spit:[-1.3,-4.35],wrap:[1.35,-4.35],fry:[-3.6,-2.7],fr:[3.6,-2.7],pk:[-4.25,.1]};
const want=()=>{const s=O.sim,p=s.player,t=s.target();if(t)return t;if(s.cash>40*s.mult&&rng()<.5)return L.cash;if(p.bag.includes('et'))return L.wrap;if(s.paket.ready&&s.paket.on&&Object.keys(s.paket.need).some(k=>s.paket.need[k]>0&&p.bag.includes(k)))return L.pk;if(p.bag.length>=2)return L.kasa;const o=[];if(s.stock.durum<6||s.paket.on)o.push(s.wraps[0].out>1||s.wraps[0].in>0?L.wrap:L.spit);if(s.has('fridge')&&s.stock.ayran<5)o.push(L.fr);if(s.has('fryer')&&s.stock.patates<5)o.push(L.fry);for(const t of s.tables)if(t.own&&t.seats.some(x=>x.dirty))o.push([t.x,t.z+.8]);if(p.bag.length||!s.has('cashier'))o.push(L.kasa);return o.length?o[rng()*o.length|0]:L.kasa};
const t0=performance.now();for(let i=0;i<mins*60*30;i++){if(O.paused){if(O.sheet==='hire'){document.querySelectorAll('.kisi')[rng()*3|0].click();hires++}else if(O.sheet==='branch'){document.querySelector('.ana').click();br++;goal=null;path=[]}else O.close()}
const s=O.sim,p=s.player;if(!goal){goal=want();path=s.path(p.x,p.z,...goal);dwell=.5+rng()*2.2}while(path.length&&Math.hypot(path[0][0]-p.x,path[0][1]-p.z)<.2)path.shift();if(path.length){const dx=path[0][0]-p.x,dz=path[0][1]-p.z,d=Math.hypot(dx,dz);O.joy.x=dx/d;O.joy.y=dz/d}else{O.joy.x=O.joy.y=0;dwell-=1/30;if(dwell<=0)goal=null}
for(const e of s.ev)seen[e.k]=1;O.tick(1/30);
if(i%150===0){if(document.querySelector('#gorev').classList.contains('done'))document.querySelector('#gorev').click();if(s.step>=5&&i%600===0&&document.querySelector('#bGel').classList.contains('hot')){document.querySelector('#bGel').click();const b=document.querySelector('.al:not(.yok):not(.son)');b&&b.click();O.close()}if(s.complete&&document.querySelector('#bSube').classList.contains('on'))document.querySelector('#bSube').click()}
maxQ=Math.max(maxQ,V.scene.children.length);for(const k in V.pend)if(V.pend[k]<0)throw Error('pend '+k);if(!isFinite(s.money))throw Error('nan')
if(i%3000===0)await new Promise(r=>setTimeout(r))}
const s=O.sim;return JSON.stringify({ms:(performance.now()-t0)/(mins*1800),served:s.served,lost:s.lost,own:s.own.size,branch:s.branch,br,hires,maxChildren:maxQ,parts:V.parts.length,fly:V.fly.length,pend:V.pend,mem:V.R.info.memory,floats:document.querySelectorAll('.fl').length,kayit:localStorage['donusta-kayit-1'].length})}'''
if __name__=='__main__':
    def f(pg):
        pg.set_default_timeout(900000)
        pg.fill('#isim','İğdeli Çınar Döner');pg.click('#basla');print(pg.evaluate(BOT,[72,7]))
        pg.reload();pg.wait_for_function('document.body.classList.contains("hazir")');print(pg.inner_text('#basla'));pg.click('#basla');print('ad',pg.evaluate('__oyun.sim.own.size'))
    run(f,dpr=1);print('HATALAR',errs)
