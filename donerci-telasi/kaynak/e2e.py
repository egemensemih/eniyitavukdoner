# Arayüz üzerinden uçtan uca: dükkân, 30 sınav, günün turu, dayanma, bozuk kayıtlar, ekran boyutları
from audit import *
BOT='''async ([mins,seed])=>{const O=__oyun,V=O.view;V.R.render=()=>{};const rng=O.rngOf(seed);let b=null,bs=null,hires=0,br=0,err=[];const R0=V.R;
for(let i=0;i<mins*1800;i++){if(O.paused){if(O.sheet==='hire'){document.querySelectorAll('.kisi')[rng()*3|0].click();hires++}else if(O.sheet==='branch'){document.querySelector('.ana').click();br++}else O.close()}
if(bs!==O.sim){bs=O.sim;b=new O.Bot(bs,rng)}b.act(1/30);O.joy.x=bs.input.x;O.joy.y=bs.input.z;O.tick(1/30);
if(i%600===0){const g=document.querySelector('#bGel');if(g.classList.contains('hot')&&g.classList.contains('on')){g.click();const a=document.querySelector('.al:not(.yok):not(.son)');a&&a.click();O.close()}if(O.sim.complete&&document.querySelector('#bSube').classList.contains('on'))document.querySelector('#bSube').click()}
for(const k in V.pend)if(V.pend[k]<0)throw Error('pend '+k);if(V.fly.length>60)throw Error('fly');if(V.chars.size>75)throw Error('chars');if(i%3000===0)await new Promise(r=>setTimeout(r))}
const s=O.sim;return JSON.stringify({servis:s.served,kacan:s.lost,alan:s.own.size,sube:s.branch,ise:hires,mudavim:Object.keys(s.reg).length,kiyafet:O.meta.gordu,sahne:V.scene.children.length})}'''
CH='''async()=>{const O=__oyun,V=O.view;V.R.render=()=>{};const out=[];const list=[...O.LEVELS,O.daily(),O.ENDLESS];const once=JSON.stringify(O.sim.save());
for(const r of list){O.startCh(r);let b=new O.Bot(O.sim,O.rngOf(4)),i=0;while(!O.sim.over&&i++<30*900){if(!O.count){b.act(1/30);O.joy.x=O.sim.input.x;O.joy.y=O.sim.input.z}O.tick(1/30)}
if(!O.sim.over)throw Error('bitmedi '+r.id);await new Promise(r=>setTimeout(r,750));if(O.sheet!=='sonuc')throw Error('sonuç yok '+r.id+O.sheet);const st=document.querySelectorAll('.yil.buyuk .d').length;out.push(st);[...document.querySelectorAll('footer button')].pop().click();if(O.ch||O.sim.rules)throw Error('dönüş '+r.id);}
const son=JSON.parse(JSON.stringify(O.sim.save())),ilk=JSON.parse(once);if(son.own.length!==ilk.own.length||son.served!==ilk.served)throw Error('dükkân bozuldu');return out.join('')+' yıldız '+Object.values(O.meta.yildiz).reduce((a,b)=>a+b,0)+' para '+ilk.money+'→'+son.money}'''
def main():
    def a(pg):
        pg.set_default_timeout(1500000);pg.fill('#isim','İğdeli Çınar Döner');pg.click('#basla');print('DÜKKÂN',pg.evaluate(BOT,[130,7]))
        pg.reload();pg.wait_for_function('document.body.classList.contains("hazir")');print(pg.inner_text('#basla'));pg.click('#basla');print('açılış sonrası panel',pg.evaluate('__oyun.sheet'))
    run(a,dpr=1)
    def b(pg): pg.set_default_timeout(900000);pg.click('#basla');print('SINAVLAR',pg.evaluate(CH))
    run(b,dpr=1,save=sv(12))
    # bozuk kayıtlar
    for ad,v in [('bozuk json','{bozuk'),('boş nesne','{}'),('eski sürüm',json.dumps(dict(v=1,money=50,own=['t0'],step=5,up={}))),('garip değer',json.dumps(dict(v=1,money=None,own=['yok','t0'],crew=None,up=None,step=9,paid=None,reg=None,branch=9)))]:
        def c(pg):
            pg.evaluate("v=>{localStorage['donerci-telasi-kayit-1']=v}",v);pg.reload();pg.wait_for_function('document.body.classList.contains("hazir")');pg.click('#basla');pg.evaluate('for(let i=0;i<20;i++)__oyun.tick(1/20)');print('KAYIT',ad,pg.evaluate('[__oyun.sim.step,__oyun.sim.money,__oyun.sim.own.size,isFinite(__oyun.sim.money)]'))
        run(c,dpr=.5)
    # hızlı dokunma, döndürme, sekme değişimi
    def d(pg):
        pg.click('#basla');pg.evaluate(ADV,[5,2]);pg.evaluate("for(let i=0;i<9;i++){document.querySelector('#bOyna').click();document.querySelector('#bGel').click();document.querySelector('#bAyar').click();document.querySelector('#perde .x')?.click()}")
        print('PANEL',pg.evaluate('[__oyun.sheet,__oyun.paused]'));pg.evaluate("__oyun.startCh(__oyun.LEVELS[0]);__oyun.startCh(__oyun.LEVELS[4]);__oyun.tick(.05);document.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape'}))")
        pg.keyboard.press('Escape');pg.wait_for_timeout(200);pg.set_viewport_size(dict(width=844,height=390));pg.evaluate('__oyun.tick(.05)');pg.evaluate("window.dispatchEvent(new Event('pagehide'))");print('GERİ',pg.evaluate("JSON.parse(localStorage['donerci-telasi-kayit-1']).own.length"))
        pg.evaluate("const e=__oyun.view.R.getContext().getExtension('WEBGL_lose_context');e.loseContext();setTimeout(()=>e.restoreContext(),200)");pg.wait_for_timeout(900);pg.evaluate('__oyun.tick(.05)');print('EKRAN KARTI KAYBI ok')
    run(d,dpr=1,save=sv(12))
    print('HATALAR',errs)
if __name__=='__main__': main()
