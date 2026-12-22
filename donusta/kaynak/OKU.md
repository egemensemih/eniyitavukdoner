# Dön Usta (kaynak)
3 boyutlu tavuk dönerci oyunu. Dışarıdan hiçbir şey yüklemez, veri toplamaz, kayıt cihazda tutulur.

- `src/sim.js` kurallar ve ekonomi, `src/models.js` modeller, `src/world.js` mahalle ve dükkân, `src/view.js` çizim, `src/audio.js` sesler, `src/main.js` + `stil.css` + `index.html` arayüz
- Derleme: `npm i`, sonra `node build.mjs`. Çıktı `dist/`, sitedeki karşılığı `/donusta/`
- Test: `node bot.mjs 1 70` oyunu 70 dakika otomatik oynar
- App Store: `dist` klasörü Capacitor ile paketlenir (`capacitor.config.json` hazır). Titreşim için `@capacitor/haptics` eklenir.
