# Analog Haberleşme Laboratuvarı — Final Sınavı

Kocaeli Üniversitesi Elektronik ve Haberleşme Mühendisliği **Analog Haberleşme Laboratuvarı** (Lab 01–06) deney föylerinden hazırlanmış, **80 soruluk**, tamamen kodsuz, beyaz arkaplanlı ve sade sınav kâğıdı düzeninde final sınavı uygulamasıdır.

## Çalıştırma

1. **Tek dosyalık program (Linux):** `./analog_lab_final` — tüm sayfalar içine gömülüdür, boş bir port bulup tarayıcıyı açar. (`--no-browser` ve port numarası verilebilir: `./analog_lab_final --no-browser 8082`)
2. **Betikle başlatma (Linux, Python 3):**
   ```bash
   cd /media/sero/1875901E64EC836D/26-27_dersler/a_labs_docs/finals
   ./baslat.sh
   ```
3. **Doğrudan tarayıcıda:** `index.html` dosyasını çift tıklayarak açabilirsiniz.

## Sekmeler

- **Çoktan Seçmeli:** 80 soru, 5 şık. **Sınavı Bitir** ile 100 üzerinden puan, doğru/yanlış/boş sayısı ve adım adım çözümler açılır.
- **Klasik (Açık Uçlu):** Aynı havuzdan 80 soru yazılı cevaplanır; bitirince beklenen cevap ve çözüm gösterilir.
- **Konu Anlatımı:** Lab 01–06 özet notları, 11 görsel ve modülasyon karşılaştırma tablosu.

## Soru Dağılımı

Ağırlık **SSB** ve **FM** konularındadır (48/80 = %60). Sorular 101 soruluk havuzdan seçilir; aynı deney art arda gelmez. **Yeniden Başlat**, Lab 01–04 için havuzdan yeni sorular seçip sınavı karıştırır.

| Deney | Sınavda | Havuzda |
|---|---|---|
| Lab 01 — Pasif Filtreler | 8 | 13 |
| Lab 02 — DSB | 8 | 13 |
| Lab 03 — AM ve Zarf Dedektörü | 8 | 15 |
| Lab 04 — DSB/AM Frekans Uzayı | 8 | 12 |
| **Lab 05 — SSB** | **22** | 22 |
| **Lab 06 — FM ve ZCD** | **26** | 26 |
| **Toplam** | **80** | **101** |

- **Kaynak:** Yalnızca deney föyleri, ön tartışma metinleri (Deney 10–12), Simulink ödevleri ve föylere ait rapor/rehber dosyaları. PM ve VSB föylerde geçmediği için soru olarak eklenmemiştir.
- **Görseller (havuzda 62):** 35 osiloskop ekranı, 14 spektrum çıktısı, 13 devre şeması / blok diyagram.
- Deney başına soru sayısı `js/app.js` içindeki `LAB_QUOTAS` ile değiştirilir.

## Dosyalar

```
finals/
├── analog_lab_final     # Tek dosyalık Linux programı (derlenmiş)
├── AnalogLabFinal.desktop
├── baslat.sh            # Yerel sunucu ve tarayıcı başlatıcı
├── index.html           # Sade beyaz sınav kâğıdı
├── readme.md            # Bu dosya
├── checklist.md         # Geliştirme kontrol listesi
├── remaining.md         # Kalan işler / son denetim durumu
├── build/               # pack_assets.py, server.c, assets.h
├── css/styles.css       # Beyaz arkaplanlı akademik sınav stili
└── js/
    ├── visuals.js       # Osiloskop, DSA spektrum ve SVG devre motoru
    ├── questions_a.js   # Lab 01–03 soruları (41 soru)
    ├── questions_b.js   # Lab 04–06 soruları (60 soru)
    ├── notes.js         # Konu anlatımı
    └── app.js           # Seçim, karıştırma, değerlendirme ve otomatik kayıt
```

Değişiklikten sonra yeniden derleme:

```bash
python3 build/pack_assets.py && gcc -O2 -Wall -Wextra build/server.c -o analog_lab_final
```
