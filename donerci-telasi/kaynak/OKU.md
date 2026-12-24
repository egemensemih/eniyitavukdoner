# Dönerci Telaşı (kaynak)
3 boyutlu tavuk dönerci oyunu. Dışarıdan hiçbir şey yüklemez, veri toplamaz, kayıt cihazda tutulur.

- `src/sim.js` kurallar ve ekonomi, `src/modes.js` modlar, müdavimler, kıyafetler, `src/models.js` modeller, `src/world.js` mahalle ve dükkân, `src/view.js` çizim, `src/audio.js` sesler, `src/main.js` + `stil.css` + `index.html` arayüz
- Derleme: `npm i`, sonra `node build.mjs`. Çıktı `dist/`, sitedeki karşılığı `/donerci-telasi/`
- Test: `node bot.mjs 1 70` dükkânı, `node olc.mjs` sınav eşiklerini ölçer, `python3 e2e.py` arayüzü baştan sona dener
- App Store: `dist` klasörü Capacitor ile paketlenir (`capacitor.config.json` hazır). Titreşim için `@capacitor/haptics` eklenir.
