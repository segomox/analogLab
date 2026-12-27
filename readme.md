# Analog Haberleşme Laboratuvarı — Final Sınavı

Kocaeli Üniversitesi Elektronik ve Haberleşme Mühendisliği **Analog Haberleşme Laboratuvarı** (Lab 01–06) deney föylerinden hazırlanmış, **75 soruluk**, tamamen kodsuz, beyaz arkaplanlı ve sade sınav kâğıdı düzeninde final sınavı uygulamasıdır.

## Çalıştırma

1. **Tek komutla başlatma (Linux):**
   ```bash
   cd /media/sero/1875901E64EC836D/26-27_dersler/a_labs_docs/finals
   ./baslat.sh
   ```
2. **Doğrudan tarayıcıda:** `index.html` dosyasını çift tıklayarak açabilirsiniz.

## Sınav Yapısı

- **75 Çoktan Seçmeli Soru:** 1'den 75'e gerçek bir sınav kâğıdı gibi alt alta sıralanır; sorular konu blokları oluşturmadan (ardışık aynı deney gelmeyecek şekilde) karıştırılmıştır.
- **31 Akademik Görsel:** 16 osiloskop ekranı, 9 NI ELVIS II DSA spektrum çıktısı ve 6 devre şeması (beyaz zeminli, baskıya uygun).
- **Değerlendirme:** Üst veya en alttaki **Sınavı Bitir** butonuna basıldığında 100 üzerinden puan, doğru/yanlış/boş sayısı ve her sorunun altında adım adım çözümü açılır.
- **Kapsam:** Lab 01 Pasif Filtreler (12), Lab 02 DSB (13), Lab 03 AM & Zarf Dedektörü (14), Lab 04 DSB/AM Frekans Uzayı (12), Lab 05 SSB (12), Lab 06 FM & ZCD (12).

## Dosyalar

```
finals/
├── index.html           # Sade beyaz sınav kâğıdı
├── baslat.sh            # Yerel sunucu ve tarayıcı başlatıcı
├── checklist.md         # Geliştirme kontrol listesi
├── readme.md            # Bu dosya
├── css/styles.css       # Beyaz arkaplanlı ciddi akademik sınav stili
└── js/
    ├── visuals.js       # Beyaz zeminli osiloskop, DSA spektrum ve SVG devre motoru
    ├── questions_a.js   # Lab 01–03 soruları (39 soru)
    ├── questions_b.js   # Lab 04–06 soruları (36 soru)
    └── app.js           # Karıştırma, değerlendirme ve otomatik kayıt
```
