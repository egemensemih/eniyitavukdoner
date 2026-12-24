// Yalnızca iPhone/iPad uygulamasında çalışan katman: kalıcı kayıt, titreşim, paylaşım.
import { Haptics } from '@capacitor/haptics';
import { Preferences } from '@capacitor/preferences';
import { Share } from '@capacitor/share';
import { SplashScreen } from '@capacitor/splash-screen';
window.Capacitor.Plugins.Haptics = Haptics;
const K = ['donerci-telasi-kayit-1', 'donerci-telasi-ayar-1', 'donerci-telasi-meta-1'];
const an = j => { try { return JSON.parse(j)?.at || 0; } catch { return 0; } };
window.__yerel = { yaz: (key, value) => { Preferences.set({ key, value }).catch(() => {}); }, paylas: text => { Share.share({ text }).catch(() => {}); } };
(async () => {
  // iOS, yer açmak için web deposunu silebilir; asıl kopya telefonun kendi ayar deposunda durur
  await Promise.race([Promise.all(K.map(async k => { try { const { value } = await Preferences.get({ key: k }); const w = localStorage.getItem(k); if (value && (!w || an(value) > an(w))) localStorage.setItem(k, value); } catch {} })), new Promise(r => setTimeout(r, 1500))]);
  const s = document.createElement('script'); s.src = 'oyun.js'; s.onload = () => { setTimeout(() => SplashScreen.hide().catch(() => {}), 350); if (__DENEME__) deneme(); }; document.body.append(s);
})();
// Deneme sürümü: simülatörde oyunu kendi kendine oynar, köşeye ölçüm yazar. Mağaza paketine girmez.
function deneme() {
  const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:8px;bottom:120px;z-index:99;background:#000c;color:#fff;font:700 13px monospace;padding:6px;white-space:pre'; document.body.append(d); const er = []; addEventListener('error', e => er.push(e.message)); addEventListener('unhandledrejection', e => er.push(String(e.reason)));
  const t = setInterval(() => { if (!document.body.classList.contains('hazir')) return; clearInterval(t); const O = window.__oyun, eski = document.querySelector('#basla').textContent; let b = null, bs = null, n = 0, t0 = performance.now(), f = 0, l = t0;
    setTimeout(() => document.querySelector('#basla').click(), 9000);
    const g = now => { requestAnimationFrame(g); const dt = Math.min(.1, (now - l) / 1000); l = now; n++; if (now - t0 > 1000) { f = n; n = 0; t0 = now; d.textContent = `${eski}\nkare ${f}\nservis ${O.sim.served} para ${O.sim.money | 0}\nhata ${er.length} ${er[0] || ''}\ngölge ${O.view.shadowLog}\n${innerWidth}x${innerHeight} cap ${!!window.Capacitor?.isNativePlatform?.()}`; }
      if (!document.body.classList.contains('oyun')) return; if (O.sheet) { const k = document.querySelector('.kisi'); k ? k.click() : O.close(); return; } if (bs !== O.sim) { bs = O.sim; b = new O.Bot(bs, Math.random); } b.act(dt); O.joy.x = bs.input.x; O.joy.y = bs.input.z; }; requestAnimationFrame(g); }, 200);
}
