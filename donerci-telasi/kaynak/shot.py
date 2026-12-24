import sys,json,time
from playwright.sync_api import sync_playwright
import http.server,threading,functools
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='dist')
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory='dist',**k)
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/index.html'
errs=[]
def run(fn,w=390,h=844,dpr=1.5,save=None,touch=True):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr,has_touch=touch)
        pg=c.new_page();pg.on('pageerror',lambda e:(errs.append(str(e)),print('HATA',e)));pg.on('console',lambda m:print('KONSOL',m.type,m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text else None)
        pg.add_init_script('window.__dur=1;')
        if save: pg.add_init_script("if(!localStorage['donerci-telasi-kayit-1']){localStorage['donerci-telasi-kayit-1']="+json.dumps(json.dumps(save))+";localStorage['donerci-telasi-ayar-1']='"+json.dumps({"ad":"Ustanın Yeri","grafik":"1"})+"'}")
        pg.goto(URL);pg.wait_for_function('document.body.classList.contains("hazir")',timeout=60000);pg.wait_for_timeout(500)
        fn(pg);b.close()
# kuralları hızlı ilerlet, sonra birkaç kare çiz
ADV='''([sec,n])=>{const o=__oyun,s=o.sim;for(let i=0;i<sec*60;i++){s.update(1/60);for(const e of s.ev)if(e.k==='build')o.view.syncOwn();s.ev.length=0;const h=s.pendingHire();if(h)s.hire(h.id,s.candidates()[1])}for(let i=0;i<n;i++)o.tick(1/20)}'''
