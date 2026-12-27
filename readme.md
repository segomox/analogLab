# Analog Haberleşme Laboratuvarı — Final Sınavı Web Platformu

Kocaeli Üniversitesi Elektronik ve Haberleşme Mühendisliği **Analog Haberleşme Laboratuvarı** (Lab 01–06) deney föylerine birebir dayanan, **tamamen kodsuz**, laboratuvar pratiği, osiloskop/DSA ekranı okuma ve devre hesaplamalarını birleştiren **75 soruluk** etkileşimli final sınavı çalışma ve simülasyon web sitesidir.

## Hızlı Başlatma

Uygulama hiçbir harici kütüphane veya internet bağlantısı gerektirmez. İki şekilde açabilirsiniz:

1. **Doğrudan Tarayıcıda:** `index.html` dosyasına çift tıklayarak Chrome, Firefox veya Edge ile açın.
2. **Yerel Sunucu ile (Önerilen):**
   ```bash
   cd /media/sero/1875901E64EC836D/26-27_dersler/a_labs_docs/finals
   python3 -m http.server 8080
   ```
   Ardından tarayıcıda `http://localhost:8080` adresine gidin.

## Soru Bankası Özeti (75 Karışık Soru)

Sorular konu konu bloklanmadan, hiçbir deneyden art arda iki soru gelmeyecek şekilde dengeli olarak karıştırılır (dilerseniz üst menüdeki **Karıştır** butonuyla yeni bir karışık sıra oluşturabilirsiniz).

| Deney | Kapsam | Soru Sayısı |
| :--- | :--- | :---: |
| **Lab 01** | Pasif Filtreler (RC LPF, RC HPF, Paralel LC Tank BPF, kare dalga harmonikleri, GND pratiği) | 12 |
| **Lab 02** | DSB-SC Modülasyon & Koherent Demodülasyon (faz terslenmesi, LO faz hatası $\cos\phi$, $f_c$ artırma, güç/verim) | 13 |
| **Lab 03** | AM Modülasyon & Zarf Dedektörü (osiloskoptan $m_a$ okuma, $\tau=(R_{\text{pot}}+R_2)C_1$, diyagonal kırpılma, aşırı modülasyon) | 14 |
| **Lab 04** | DSB & AM Frekans Uzayı / NI ELVIS II DSA ($V_{\text{rms}} \rightarrow P(\text{mW})$, bant genişliği, iki tonlu spektrum, LPF öncesi tepeler) | 12 |
| **Lab 05** | SSB Modülasyon & Demodülasyon (tek tonlu sabit zarf, fazlama/Hilbert, kazanç uyumsuzluğu, 2 aşamalı filtreleme, LO hataları) | 12 |
| **Lab 06** | FM Modülasyon & ZCD Demodülasyonu ($f_i(t)$, $\beta$, Bessel spektrumu & $J_0=0$, Carson BW, sabit güç, ZCD görev döngüsü, 2. derece RC LPF) | 12 |
| **Toplam** | **31 Özel Görsel** (16 Osiloskop, 9 DSA Spektrum, 6 SVG Devre Şeması) | **75** |

## Özellikler

- **Öğretici Mod:** Şık seçildiğinde anında doğru/yanlış kontrolü, adım adım formüllü hoca çözümü, ipucu butonu ve üst menüde temel **Formüller** penceresi.
- **Sınav Modu:** 90 dakikalık geri sayım sayacı; çözümler, ipuçları, formül penceresi ve hangi deneyden olduğu bilgisi sınav bitene kadar gizlenir. Sınav bitiminde 100 üzerinden puan, **Lab 01–06 deney bazlı başarı analizi** ve **soru tipi bazlı başarı karnesi** sunulur.
- **Filtreler ve Soru Haritası:** `Osiloskop`, `Spektrum (DSA)`, `Devre & Hesap`, `Lab Pratiği`, `İşaretliler` ve `Yanlışlar` filtreleriyle nokta atışı tekrar.
- **Otomatik Kayıt:** Tüm cevaplarınız ve işaretlediğiniz sorular tarayıcı `localStorage` belleğinde saklanır.
- **Klavye Kısayolları:** `←` / `→` ile sorular arası geçiş, `1`–`5` ile A–E şık seçimi, `F` ile soruyu işaretleme.

## Dosya Yapısı

```
finals/
├── checklist.md         # Geliştirme öncesi oluşturulan ve tamamlanan takip listesi
├── readme.md            # Bu kullanım rehberi
├── index.html           # Ana web uygulaması
├── css/
│   └── styles.css       # Koyu laboratuvar temalı duyarlı tasarım
└── js/
    ├── visuals.js       # Canvas Osiloskop, Canvas DSA Spektrum ve SVG Devre Şeması motoru
    ├── questions_a.js   # Lab 01, 02, 03 kaynaklı 39 soru
    ├── questions_b.js   # Lab 04, 05, 06 kaynaklı 36 soru
    └── app.js           # Karıştırma, Öğretici/Sınav modları, zamanlayıcı ve karne motoru
```
