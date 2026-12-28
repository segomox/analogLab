# Analog Haberleşme Laboratuvarı Final Sınavı — Proje Kontrol Listesi (Checklist)

Bu dosya, Kocaeli Üniversitesi Analog Haberleşme Laboratuvarı (Lab 01–06) final sınavına hazırlık web uygulamasının geliştirme ve doğrulama aşamalarını takip etmek için uygulama başlamadan önce oluşturulmuş ve tamamlandıktan sonra güncellenmiştir.

## 1. Planlama ve Altyapı
- [x] Tüm 6 laboratuvar föyünün (`a1`–`a5`, `a7` ve `Lab 06 - FM Modulation and Demodulation - Lab Report.pdf`) incelenmesi ve devre/ölçüm parametrelerinin çıkarılması
- [x] Uygulama planının hazırlanması ve kullanıcı onayının alınması
- [x] `index.html` ana sayfa ve semantik uygulama iskeletinin oluşturulması
- [x] `css/styles.css` ile laboratuvar estetiğine uygun modern, duyarlı arayüzün tasarlanması

## 2. Görselleştirme Motoru (`js/visuals.js`)
- [x] **Osiloskop Çizici (Canvas):** 10×8 graticule, alt bölmeler, CH0/CH1 izleri, `V/div`, `Time/div`, dikey ofset, isteğe bağlı imleç (cursor) çizgileri
  - [x] Sinüs, kare dalga, LPF/HPF/BPF çıkışları (kare dalga $\rightarrow$ sinüs / iğne darbeleri)
  - [x] DSB-SC dalgası ($180^\circ$ sıfır geçiş faz terslenmesi), DSB$\times$LO çarpımı ve faz hatalı demodüle çıkış
  - [x] AM dalgası ($m_a < 1$, $m_a = 1$, $m_a > 1$ aşırı modülasyon) ve zarf dedektörü çıkışları (dalgacıklı ve diyagonal kırpılmalı)
  - [x] Tek tonlu SSB dalgası (sabit zarf)
  - [x] FM dalgası (tepede sıkışma, dipte seyrelme, sabit zarf)
  - [x] FM ZCD demodülasyon dalga şekilleri (sabit genişlikli, değişken görev döngülü darbe treni)
- [x] **NI ELVIS II DSA Spektrum Analizörü Çizici (Canvas):** Linear RMS ($V_{\text{rms}}$) spektrumları, taşıyıcı/yan bant renk ayrımı, DSB/AM/SSB/LPF öncesi ve FM Bessel spektrumları
- [x] **Devre Şeması Çizici (SVG):** Pasif LPF, Pasif HPF, Paralel Tank RLC BPF, Ayarlanabilir RC LPF, AM Zarf Dedektörü (`1N4148` + $R_{\text{pot}}$ + $R_2$ + $C_1$), FM 2. Dereceden Kademeli RC LPF ve ZCD Blok Diyagramı

## 3. 75 Soruluk Karışık Soru Bankası (Kodsuz, Lab Pratiği + Hesaplama)
- [x] **Lab 01 — Pasif Filtreler (12 soru):** RC LPF/HPF kesim frekansı, $|H(f)|$ çıkış genliği, RLC BPF rezonans frekansı, kare dalga harmonik analizi (3300 Hz $\rightarrow$ 9900 Hz 3. harmonik vb.), BNC/GND pratikleri
- [x] **Lab 02 — DSB Modülasyon & Demodülasyon (13 soru):** Osiloskoptan faz terslenmesi ve $f_m$ okuma, koherent demodülasyon, LO faz hatası ($\cos\phi$), taşıyıcı frekansı artırmanın LPF'ye etkisi, güç/verim, kare/iki tonlu mesaj
- [x] **Lab 03 — AM Modülasyon & Zarf Dedektörü (14 soru):** Osiloskop bölmelerinden $m_a$ bulma, zarf dedektörü $\tau=(R_{\text{pot}}+R_2)C_1$, $R_2=100\ \Omega$ koruma direnci, diyagonal kırpılma, aşırı modülasyon ($m_a=2$), AM verimi, koherent vs zarf dedektörü
- [x] **Lab 04 — DSB & AM Frekans Uzayı / DSA (12 soru):** DSA ayarları (`Linear`, `RMS`, `Span`), $V_{\text{rms}}$'ten $P(\text{mW})$ hesabı, bant genişliği, iki tonlu spektrum, LPF öncesi $f_m$ ve $2f_c\pm f_m$ tepeleri, AM'nin DSB demodülatörle geri kazanımı
- [x] **Lab 05 — SSB Modülasyon & Demodülasyon (12 soru):** Tek tonlu SSB sabit zarf ve tek sinüs, USB/LSB fazlama ve Hilbert dönüşümü, Hilbert kazanç uyumsuzluğu, filtreleme yöntemi BPF sınırları, DSA verim ($\sim 100\%$), LO faz ve frekans hatası
- [x] **Lab 06 — FM Modülasyon & ZCD Demodülasyon (12 soru):** Anlık frekans $f_i(t)$, $\beta = \Delta f / f_m$, Bessel spektrumu ve taşıyıcı sönümlenmesi ($J_0(\beta)\approx 0$), Carson bant genişliği, sabit toplam güç, ZCD darbe genişliği & görev döngüsü, mark-space oranı $\rightarrow$ LPF DC çıkış ilişkisi, 2. dereceden RC LPF kesim frekansı ve multimetre ölçüm pratiği
- [x] Tüm sorularda kod sorusu bulunmadığının ve soruların konu blokları oluşturmadan (ardışık aynı lab = 0) karıştırıldığının doğrulanması

## 4. Uygulama Özellikleri (`js/app.js`)
- [x] Öğretici Çalışma Modu (anında kontrol, adım adım çözüm, ipucu, formül çekmecesi)
- [x] Final Sınavı Simülasyon Modu (90 dk sayaç, gizli çözümler/etiketler, sınav sonu detaylı karne ve Lab 01–06 başarı analizi)
- [x] Karışık soru sıralaması + "Karıştır" butonu + soru tipi / durum filtreleri
- [x] 1–75 soru haritası, işaretleme (bayrak) özelliği ve `localStorage` oturum kaydı

## 5. Doğrulama ve Dokümantasyon
- [x] Otomatik Node.js betiği ile 75 sorunun şema, benzersiz ID, şık sayısı, cevap indeksi, kodsuz içerik ve karıştırma doğrulaması
- [x] 31 görselin (16 osiloskop, 9 DSA spektrum, 6 SVG devre şeması) sıfır çalışma zamanı hatasıyla çizim testi
- [x] `checklist.md` dosyasının son durumla güncellenmesi
- [x] `readme.md` kullanım ve çalışma rehberinin yazılması

## 6. Föy Uyumu Denetimi ve SSB/FM Ağırlığı (28.12.2026)
> Yukarıdaki 75 soruluk sayılar ilk sürüme aittir; güncel dağılım `readme.md` içindedir.
- [x] Föy uyumu ve osiloskop/DSA hesaplanabilirlik denetimi (imleçler sayısal sıfır geçiş hesabıyla hizalandı: `L6-14`, `L6-15`)
- [x] Yalnızca föylerden 10 yeni SSB ve 11 yeni FM sorusu eklenmesi (havuz: 101 soru)
- [x] Sınav ağırlığı: Lab 01–04 8'er, SSB 22, FM 26 (toplam 80)
- [x] PM ve VSB'nin föylerde geçmediğinin kontrolü (soru eklenmedi)
- [x] 20.000 karıştırmada kota ve "ardışık aynı lab = 0" doğrulaması
- [x] Çalıştırılabilir dosyanın yeniden derlenmesi ve 200 OK kontrolü

## 7. 48 Soruluk Kürasyonlu Sürüm ve Föy Denetimi (28.12.2026)
- [x] Lab 01–06 föy ve TeX dosyalarına göre soru bankasının en öğretici 48 soruya indirilmesi (`Lab 01: 6`, `Lab 02: 6`, `Lab 03: 6`, `Lab 04: 5`, `Lab 05: 11`, `Lab 06: 14`; sıfır kodlama sorusu)
- [x] `js/app.js` içinde `LAB_QUOTAS` (`48/48` havuzla birebir hizalı) ve `OPEN_ENDED_OVERRIDES` senkronizasyonu (`L1-12`, `L2-09`, `L3-03`, `L3-14`, `L4-11` kaldırıldı; `L5-21` eklendi)
- [x] `js/notes.js`, `js/visuals.js` ve `css/styles.css` dosyalarının değiştirilmeden korunması
- [x] Önbellek sürümü (`?v=8`) ve `STORAGE_KEY` (`analog_comm_lab_paper_v8`) güncellemesi; `index.html` (`0 / 48`) ve `build/server.c` (`48 Soru`) güncellemesi
- [x] Node.js sözdizimi, 34 görsel + 11 konu anlatımı görseli DOM/Canvas2D simülasyonu ve 20.000 tohumlu karıştırma testi (`ardışık aynı lab = 0`)
- [x] `build/pack_assets.py` + `gcc` ile `analog_lab_final` yeniden derlemesi ve tüm varlıklar için HTTP `200 OK` duman testi
