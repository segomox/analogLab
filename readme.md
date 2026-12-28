# Analog Haberleşme Laboratuvarı — Final Sınavı

Kocaeli Üniversitesi Elektronik ve Haberleşme Mühendisliği **Analog Haberleşme Laboratuvarı** (Lab 01–06) deney föylerinden hazırlanmış, **48 soruluk** kürasyonlu, tamamen kodsuz, beyaz arkaplanlı ve sade sınav kâğıdı düzeninde final sınavı uygulamasıdır.

## Çalıştırma

1. **Tek dosyalık program (Linux):** `./analog_lab_final` — tüm sayfalar içine gömülüdür, boş bir port bulup tarayıcıyı açar. (`--no-browser` ve port numarası verilebilir: `./analog_lab_final --no-browser 8082`)
2. **Betikle başlatma (Linux, Python 3):**
   ```bash
   cd /media/sero/1875901E64EC836D/26-27_dersler/a_labs_docs/finals
   ./baslat.sh
   ```
3. **Doğrudan tarayıcıda:** `index.html` dosyasını çift tıklayarak açabilirsiniz.

## Sekmeler

- **Çoktan Seçmeli:** 48 soru, 5 şık. **Sınavı Bitir** ile 100 üzerinden puan, doğru/yanlış/boş sayısı ve adım adım çözümler açılır.
- **Klasik (Açık Uçlu):** Aynı 48 sorudan oluşur; farklı karışık sırada yazılı cevaplanır; bitirince beklenen cevap ve çözüm gösterilir.
- **Konu Anlatımı:** Her deney için *"Bu Labda Nelerle Uğraştık?"* pratik özeti, o deneyin temel formülleri, detaylı föy notları, 11 görsel ve modülasyon karşılaştırma tablosu.
- **Formül Sayfası:** Tamamen Lab 01–06 föylerinden ve sınav sorularında kullanılan bağıntılardan derlenmiş tek sayfalık baskıya uygun formül özeti (Osiloskop/DSA ölçüm bağıntıları + Lab 01–06 tabloları).

## Soru Dağılımı

Ağırlık **SSB** ve **FM** konularındadır (Temeller: 23/48 = %47.9 • SSB + FM: 25/48 = %52.1). Sınav ve soru havuzu birebir **48 soru** olarak hizalanmıştır; aynı deney art arda gelmez. **Yeniden Başlat** sekmedeki soruları yeni bir karışık sırada dizer.

| Deney | Sınavda | Havuzda |
|---|---|---|
| Lab 01 — Pasif Filtreler | 6 | 6 |
| Lab 02 — DSB | 6 | 6 |
| Lab 03 — AM ve Zarf Dedektörü | 6 | 6 |
| Lab 04 — DSB/AM Frekans Uzayı | 5 | 5 |
| **Lab 05 — SSB** | **11** | 11 |
| **Lab 06 — FM ve ZCD** | **14** | 14 |
| **Toplam** | **48** | **48** |

- **Kaynak:** Yalnızca deney föyleri, ön tartışma metinleri (Deney 10–12), Simulink ödevleri ve föylere ait rapor/rehber dosyaları. PM ve VSB föylerde geçmediği için soru olarak eklenmemiştir.
- **Görseller (havuzda 34):** 19 osiloskop ekranı, 8 spektrum çıktısı, 7 devre şeması / blok diyagram.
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
    ├── questions_a.js   # Lab 01–03 soruları (18 soru)
    ├── questions_b.js   # Lab 04–06 soruları (30 soru)
    ├── notes.js         # Konu anlatımı (deney özeti + formüller + görseller)
    ├── formulas.js      # Föy ve sınav soruları tabanlı Formül Sayfası
    └── app.js           # Seçim, karıştırma, değerlendirme ve otomatik kayıt
```

Değişiklikten sonra yeniden derleme:

```bash
python3 build/pack_assets.py && gcc -O2 -Wall -Wextra build/server.c -o analog_lab_final
```
