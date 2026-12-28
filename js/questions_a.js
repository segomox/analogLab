/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Soru Bankası Bölüm A (18 Soru)
 * Kapsam: Lab 01 (6), Lab 02 (6), Lab 03 (6)
 * Not: Sorular app.js tarafından tüm 6 deneyle dengeli biçimde karıştırılır.
 * ============================================================================ */

window.QUESTIONS_A = [
  /* ======================= LAB 01: PASİF FİLTRELER (6) ======================= */
  {
    id: "L1-01",
    lab: "Lab 01",
    type: "calc",
    difficulty: "Temel",
    question: "Şekildeki pasif Alçak Geçiren Filtre (LPF) devresinde <code>R1 = 2.2 kΩ</code> ve <code>C1 = 15 nF</code> olarak kurulmuştur. Bu filtrenin −3 dB kesim frekansı <code>f_c</code> yaklaşık kaç kHz'dir?",
    visual: {
      kind: "circuit",
      caption: "Lab 01 — Pasif RC Alçak Geçiren Filtre (LPF) Devresi",
      schematic: "lpf_rc",
      params: { R: "R1 = 2.2 kΩ", C: "C1 = 15 nF" }
    },
    options: ["2.41 kHz", "4.82 kHz", "6.63 kHz", "9.65 kHz", "15.92 kHz"],
    answer: 1,
    hint: "Birinci dereceden pasif RC filtrenin kesim frekansı f_c = 1 / (2π R C) formülüyle hesaplanır.",
    explanation: "Birinci dereceden RC LPF için kesim frekansı:<br><code>f_c = 1 / (2π · R1 · C1) = 1 / (2π · 2200 · 15×10⁻⁹) ≈ 4823 Hz ≈ 4.82 kHz</code>.<br>Bu nedenle deney tablosunda 4 kHz, 5 kHz ve 6 kHz frekansları özellikle kesim bölgesi etrafında seçilmiştir."
  },
  {
    id: "L1-03",
    lab: "Lab 01",
    type: "scope",
    difficulty: "Orta",
    question: "Lab 01'deki pasif LPF (<code>f_c ≈ 4.82 kHz</code>) girişine <code>4000 Hz</code> frekanslı, <code>2 Vpp</code> kare dalga uygulandığında osiloskopta CH0 (giriş) ve CH1 (çıkış) aşağıda görüldüğü gibi elde ediliyor. Çıkış işaretinin dalga şeklinin sinüse yaklaşmasının temel nedeni nedir?",
    visual: {
      kind: "scope",
      caption: "Lab 01 Step 8 — LPF Girişi (4 kHz Kare) ve Çıkışı (CH1)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Giriş)", color: "#38bdf8", vPerDiv: 1, posDiv: 1.8, wave: { type: "square", amp: 1, freq: 4000 } },
        { label: "CH1 (LPF Çıkış)", color: "#22c55e", vPerDiv: 1, posDiv: -1.8, wave: { type: "lpf_square", amp: 1, freq: 4000, fc: 4823 } }
      ]
    },
    options: [
      "Kare dalganın yalnızca DC bileşeni geçirilip AC bileşenlerin tamamı bastırılmıştır.",
      "4 kHz temel bileşen geçiş bandında kalırken 12 kHz (3. harmonik) ve üstü tek harmonikler LPF tarafından kuvvetle zayıflatılmıştır.",
      "Filtre kondansatörü giriş frekansını iki katına çıkararak 8 kHz sinüs üretmiştir.",
      "Kare dalganın çift harmonikleri (8 kHz, 16 kHz) geçirilip temel bileşen bastırılmıştır.",
      "Fonksiyon üreteci 4 kHz üzerinde otomatik olarak sinüs moduna geçmiştir."
    ],
    answer: 1,
    hint: "Kare dalga f, 3f, 5f, ... tek harmoniklerinden oluşur. 4 kHz için 3. harmonik kaç kHz'dir?",
    explanation: "4000 Hz kare dalganın Fourier serisi <code>4 kHz</code> (temel), <code>12 kHz</code> (3. harmonik, genliği 1/3), <code>20 kHz</code> (5. harmonik, genliği 1/5)... şeklindedir. LPF kesim frekansı <code>4.82 kHz</code> olduğundan temel bileşen büyük ölçüde geçer, 12 kHz ve üstü harmonikler çok zayıflatılır; sonuç olarak çıkış <strong>4000 Hz sinüs</strong> görünümüne yaklaşır."
  },
  {
    id: "L1-04",
    lab: "Lab 01",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop ekranında Lab 01'deki pasif Yüksek Geçiren Filtre (HPF: <code>C2 = 15 nF</code>, <code>R2 = 2.2 kΩ</code>, <code>f_c ≈ 4.82 kHz</code>) girişine <code>2000 Hz</code> kare dalga uygulandığında elde edilen çıkış (CH1) görülmektedir. Çıkışın neden sinüs, üçgen veya kare gibi belirgin bir dalga şekli olmadığını en doğru açıklayan ifade hangisidir?",
    visual: {
      kind: "scope",
      caption: "Lab 01 Step 12 — HPF Girişi (2 kHz Kare) ve Çıkışı (CH1)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (2 kHz Kare)", color: "#38bdf8", vPerDiv: 1, posDiv: 2, wave: { type: "square", amp: 1, freq: 2000 } },
        { label: "CH1 (HPF Çıkış)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.6, wave: { type: "hpf_spikes", amp: 1, freq: 2000, tau: 33e-6 } }
      ]
    },
    options: [
      "HPF tüm frekansları eşit oranda zayıflattığı için gürültü baskın hale gelmiştir.",
      "Kare dalganın 2 kHz temel bileşeni kesim frekansının altında kalıp zayıflatılırken 6 kHz, 10 kHz, 14 kHz gibi yüksek harmonikler geçtiği için çıkış keskin üstel darbeler (türevlenmiş iğneler) halini alır.",
      "HPF yalnızca 2 kHz temel bileşeni geçirdiği için çıkış saf üçgen dalga olur.",
      "Kondansatör kısa devre olduğu için çıkışta DC gerilim kalmıştır.",
      "Kare dalganın yalnızca 3. harmoniği geçirilip diğer tüm harmonikler sıfırlanmıştır."
    ],
    answer: 1,
    hint: "2000 Hz kare dalganın hangi harmonikleri f_c = 4.82 kHz'in üzerinde kalır?",
    explanation: "HPF (<code>f_c ≈ 4.82 kHz</code>), 2 kHz'lik temel bileşeni ciddi şekilde bastırır; buna karşın kare dalganın keskin geçişlerini oluşturan 6 kHz, 10 kHz, 14 kHz... yüksek harmoniklerini geçirir. Zaman uzayında <code>τ = RC = 33 µs ≪ T/2 = 250 µs</code> olduğundan devre türev alıcı gibi davranır ve her kenarda üstel sönümlenen iğne darbeleri oluşur."
  },
  {
    id: "L1-06",
    lab: "Lab 01",
    type: "calc",
    difficulty: "İleri",
    question: "Merkez frekansı <code>f_0 ≈ 10.73 kHz</code> olan şekildeki Lab 01 pasif BPF girişine fonksiyon üretecinden <code>3300 Hz</code> frekanslı bir <strong>kare dalga</strong> uygulanıyor. Osiloskopta BPF çıkışında (CH1) gözlemlenecek baskın işaretin türü ve frekansı aşağıdakilerden hangisidir?",
    visual: {
      kind: "circuit",
      caption: "Lab 01 Step 16 — 3300 Hz Kare Dalga Uygulanan Paralel LC Tanklı BPF",
      schematic: "bpf_rlc",
      params: { R: "R3 = 2.2 kΩ", L: "L1 = 1 mH", C: "C3 = 220 nF" }
    },
    options: [
      "Kare dalga, 3300 Hz",
      "Üçgen dalga, 3300 Hz",
      "Sinüs dalgası, 3300 Hz",
      "Sinüs dalgası, 6600 Hz",
      "Sinüs dalgası, 9900 Hz"
    ],
    answer: 4,
    hint: "Kare dalga yalnızca tek harmonikleri (f, 3f, 5f, ...) içerir. Hangisi 10.73 kHz'e en yakındır?",
    explanation: "3300 Hz kare dalganın bileşenleri <code>3.3 kHz</code> (1. harmonik), <code>9.9 kHz</code> (3. harmonik) ve <code>16.5 kHz</code> (5. harmonik) şeklindedir. BPF merkez frekansı <code>10.73 kHz</code> olduğundan temel bileşen (3.3 kHz) ve 5. harmonik bastırılırken <strong>3. harmonik olan 9900 Hz</strong> geçiş bandına düşer ve çıkışta saf bir <strong>9900 Hz sinüs</strong> gözlenir."
  },
  {
    id: "L1-09",
    lab: "Lab 01",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop çıktısında Lab 01'deki pasif RC LPF'nin girişi (<code>CH0: 0.5 V/div</code>) ve çıkışı (<code>CH1: 0.5 V/div</code>) <code>Timebase = 20 µs/div</code> ölçeğinde görülmektedir. Izgaradan giriş/çıkış tepeden tepeye gerilimlerini ve periyodu okuyarak test frekansını (<code>f</code>), genlik kazancını (<code>|H(f)|</code>) ve desibel karşılığını bulunuz.",
    visual: {
      kind: "scope",
      caption: "Lab 01 Step 7 — Osiloskoptan Genlik Oranı (|H(f)|), dB Kazanç ve Frekans Ölçümü",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 20e-6,
      timePerDivLabel: "20 µs/div",
      traces: [
        { label: "CH0 (Giriş)", color: "#38bdf8", vPerDiv: 0.5, posDiv: 0, wave: { type: "sine", amp: 1.0, freq: 8333.333, phase: 0 } },
        { label: "CH1 (LPF Çıkış)", color: "#22c55e", vPerDiv: 0.5, posDiv: 0, wave: { type: "sine", amp: 0.5, freq: 8333.333, phase: -Math.PI / 3 } }
      ]
    },
    options: [
      "f ≈ 4.82 kHz, |H(f)| = 0.707 (−3.0 dB)",
      "f ≈ 8.33 kHz, |H(f)| = 0.50 (−6.0 dB)",
      "f ≈ 8.33 kHz, |H(f)| = 0.25 (−12.0 dB)",
      "f ≈ 5.00 kHz, |H(f)| = 0.50 (−3.0 dB)",
      "f ≈ 12.0 kHz, |H(f)| = 0.50 (−6.0 dB)"
    ],
    answer: 1,
    hint: "CH0 ±2 div (4 div pp), CH1 ±1 div (2 div pp) ve 1 tam periyot 6 div sürmektedir.",
    explanation: "Giriş genliği: <code>V_in,pp = 4 div × 0.5 V/div = 2.0 Vpp</code>; çıkış genliği: <code>V_out,pp = 2 div × 0.5 V/div = 1.0 Vpp</code>.<br>Genlik oranı: <code>|H(f)| = 1.0 / 2.0 = 0.50</code> ⇒ <code>20 log₁₀(0.50) ≈ −6.02 dB</code>.<br>Bir tam periyot <code>T = 6 div × 20 µs/div = 120 µs ⇒ f = 1 / 120 µs ≈ 8.33 kHz</code> (teorik olarak da <code>f_c ≈ 4.82 kHz</code> için <code>√3 · f_c ≈ 8.35 kHz</code>'de kazanç 0.5 olur)."
  },
  {
    id: "L1-10",
    lab: "Lab 01",
    type: "practice",
    difficulty: "Temel",
    question: "NI ELVIS II ile breadboard üzerinde pasif filtre ölçümü yaparken BNC–timsah klips kablosunun siyah (GND) ucunu devre toprağına bağlamayı unutursanız osiloskopta en olası gözlem ne olur?",
    options: [
      "Filtre kesim frekansı tam iki katına çıkar.",
      "Ortak referans (GND) oluşmadığı için ölçüm bozulur, ekranda 50 Hz şebeke gürültüsü / yüzen (floating) kararsız sinyal görülür.",
      "Osiloskop otomatik olarak GND hattını yazılımla tamamlar ve ölçüm etkilenmez.",
      "Pasif filtre aktif yükseltece dönüşür ve kazanç 1'den büyük çıkar.",
      "Yalnızca DC ofset sıfırlanır, AC genlik doğru ölçülür."
    ],
    answer: 1,
    hint: "Lab 01 Step 2 ve Step 3'te özellikle parantez içinde hangi uyarı vurgulanmıştır?",
    explanation: "Lab 01 föyünde özellikle <em>'Do not forget to connect circuit GND to Alligator clip GND'</em> uyarısı yapılır. Ortak toprak referansı olmadan gerilim farkı sağlıklı ölçülemez; açık uç anten gibi davranarak 50 Hz şebeke gürültüsü ve hatalı/yüzen dalga şekilleri üretir."
  },

  /* ======================= LAB 02: DSB MODÜLASYON & DEMODÜLASYON (6) ======================= */
  {
    id: "L2-01",
    lab: "Lab 02",
    type: "scope",
    difficulty: "Temel",
    question: "Aşağıdaki osiloskop ekranında CH0 mesaj işaretini, CH1 ise modüleli işareti göstermektedir. CH1'deki dalga şeklinin bir <strong>DSB-SC</strong> işareti olduğunu kesin olarak gösteren temel özellik nedir?",
    visual: {
      kind: "scope",
      caption: "Lab 02 Section 1 — CH0: Mesaj m(t), CH1: Modüleli İşaret s(t)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "sine", amp: 1.4, freq: 2000 } },
        { label: "CH1 (Modüleli)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.8, wave: { type: "dsb", A: 1.5, fm: 2000, fc: 24000 } }
      ]
    },
    options: [
      "Taşıyıcı genliğinin her zaman sabit kalıp frekansının değişmesi",
      "Zarfların hiç sıfıra inmemesi ve taşıyıcı fazının sabit kalması",
      "Mesaj işaretinin her sıfır geçişinde modüleli işaretin zarfının sıfıra inmesi ve taşıyıcıda 180° faz terslenmesi oluşması",
      "Modüleli işaretin tek bir sabit frekanslı sinüsten oluşması",
      "Sadece pozitif alternansların iletilip negatif alternansların kırpılması"
    ],
    answer: 2,
    hint: "m(t) işaret değiştirdiğinde m(t)·cos(ω_c t) çarpımındaki taşıyıcının işareti ne olur?",
    explanation: "DSB-SC işareti <code>s(t) = m(t) cos(2π f_c t)</code> biçimindedir. Mesaj <code>m(t)</code> sıfırdan geçip işaret değiştirdiğinde zarf sıfıra iner ve taşıyıcı <code>−cos(2π f_c t) = cos(2π f_c t + π)</code> olduğundan <strong>180° faz terslenmesi</strong> meydana gelir."
  },
  {
    id: "L2-04",
    lab: "Lab 02",
    type: "scope",
    difficulty: "Temel",
    question: "Lab 02 koherent DSB demodülatöründe Yerel Osilatör fazı <code>φ = π/2 rad</code> (90°) olarak ayarlandığında LPF çıkışında (CH1) aşağıdaki durum gözleniyor. Bu durum neyi ifade eder?",
    visual: {
      kind: "scope",
      caption: "Lab 02 Step 6 — LO Faz Farkı φ = π/2 Durumunda Orijinal Mesaj (CH0) ve LPF Çıkışı (CH1)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Orijinal Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 1.8, wave: { type: "sine", amp: 1.4, freq: 2000 } },
        { label: "CH1 (Demodüle, φ=π/2)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.8, wave: { type: "sine", amp: 0.02, freq: 2000 } }
      ]
    },
    options: [
      "LPF kesim frekansı çok yüksek seçilmiştir.",
      "Dörtleme sıfırı (quadrature null effect): cos(π/2) = 0 olduğundan demodüle edilen mesaj tamamen kaybolur.",
      "Demodüle edilen mesaj iki kat genlikle geri kazanılır.",
      "Yalnızca mesajın frekansı iki katına çıkar.",
      "Taşıyıcı frekansı mesaj frekansından küçük seçilmiştir."
    ],
    answer: 1,
    hint: "cos(π/2) değeri kaçtır?",
    explanation: "Koherent DSB demodülasyonunda çıkış <code>∝ m(t) cos(φ)</code> olduğundan <code>φ = π/2</code> için <code>cos(π/2) = 0</code> olur ve mesaj sinyali tamamen yok olur (quadrature null effect). Bu, DSB-SC alıcılarında faz senkronizasyonunun neden kritik olduğunu gösterir."
  },
  {
    id: "L2-06",
    lab: "Lab 02",
    type: "calc",
    difficulty: "Orta",
    question: "Lab 02'deki DSB demodülatörünün çıkışında kullanılan pasif RC LPF devresinde <code>C = 100 nF</code> sabittir. Mesaj <code>f_m = 2 kHz</code>, taşıyıcı <code>f_c = 20 kHz</code> iken potansiyometre <code>R_pot = 400 Ω</code> değerine ayarlanarak temiz bir demodüle sinyal elde ediliyor. LPF kesim frekansı <code>f_cut</code> kaç kHz'dir?",
    visual: {
      kind: "circuit",
      caption: "Lab 02 — DSB Demodülatörü Ayarlanabilir Pasif RC LPF",
      schematic: "lpf_rc",
      params: { R: "R_pot = 400 Ω", C: "C1 = 100 nF", pot: true, inLabel: "DSB × LO", outLabel: "Demodüle m(t)" }
    },
    options: ["1.59 kHz", "3.98 kHz", "7.96 kHz", "15.92 kHz", "39.79 kHz"],
    answer: 1,
    hint: "f_cut = 1 / (2π R C) formülünde R = 400 Ω ve C = 100×10⁻⁹ F yerine koyun.",
    explanation: "<code>f_cut = 1 / (2π · 400 · 100×10⁻⁹) = 1 / (2.513×10⁻⁴) ≈ 3979 Hz ≈ 3.98 kHz</code>.<br>Bu değer istenen <code>2 kHz</code> mesajı geçirirken istenmeyen <code>2f_c ± f_m = 38 kHz, 42 kHz</code> bileşenlerini güçlü biçimde bastırır."
  },
  {
    id: "L2-07",
    lab: "Lab 02",
    type: "practice",
    difficulty: "Orta",
    question: "Lab 02 Step 8 sorusundan: Mesaj frekansı <code>f_m</code> sabit tutulup taşıyıcı frekansı <code>f_c</code> artırıldığında DSB demodülasyon süreci nasıl etkilenir ve hangi taşıyıcı frekansı tercih edilir?",
    options: [
      "Daha düşük f_c tercih edilir; çünkü 2f_c ± f_m bileşenleri f_m'ye yaklaşır ve LPF daha kolay çalışır.",
      "Daha yüksek f_c tercih edilir; çünkü çarpım sonrası oluşan 2f_c ± f_m bileşenleri f_m'den uzaklaşır ve pasif RC LPF yüksek frekanslı dalgacığı çok daha temiz bastırır.",
      "f_c'yi artırmak LPF çıkışındaki mesaj frekansını da artırır.",
      "f_c değeri demodülasyon kalitesini hiçbir şekilde etkilemez.",
      "f_c artırıldığında DSB-SC'nin bant genişliği 2f_m'den 4f_m'ye çıkar."
    ],
    answer: 1,
    hint: "DSB × LO sonrası frekanslar f_m ve 2f_c ± f_m'dir. 1. dereceden LPF'nin eğimi sadece −20 dB/dek olduğuna dikkat edin.",
    explanation: "Taşıyıcı frekansı <code>f_c</code> artırıldığında istenmeyen <code>2f_c ± f_m</code> bileşenleri mesaj frekansı <code>f_m</code>'den uzaklaşır. Böylece basit bir 1. dereceden RC LPF bile mesajı zayıflatmadan yüksek frekanslı bileşenleri çok daha fazla bastırır. Bu nedenle (örnekleme/donanım sınırları içinde) <strong>daha yüksek taşıyıcı frekansı</strong> tercih edilir."
  },
  {
    id: "L2-10",
    lab: "Lab 02",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop çıktısında (<code>CH1: 1 V/div</code>, <code>Timebase: 100 µs/div</code>) tek tonlu sinüzoidal mesajla üretilmiş bir <strong>DSB-SC</strong> işareti (<code>s(t) = A cos(2π f_m t) cos(2π f_c t)</code>) görülmektedir. Izgaradan maksimum zarf tepe genliğini (<code>A</code>) okuyarak <code>R_L = 50 Ω</code> yük direnci üzerindeki ortalama toplam gücü ve modülasyon verimini (<code>η</code>) hesaplayınız.",
    visual: {
      kind: "scope",
      caption: "Lab 02 — Osiloskoptan DSB-SC Zarf Genliği Okuyarak Güç ve Verim Hesabı (R_L = 50 Ω)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH1 (DSB-SC)", color: "#f43f5e", vPerDiv: 1, posDiv: 0, wave: { type: "dsb", A: 2.0, fm: 1000, fc: 20000, phaseM: -Math.PI / 2 } }
      ]
    },
    options: [
      "10 mW ve %50",
      "20 mW ve %33.3",
      "20 mW ve %100",
      "40 mW ve %100",
      "80 mW ve %50"
    ],
    answer: 2,
    hint: "s(t) = A cos(ω_m t)cos(ω_c t) = (A/2)cos((ω_c−ω_m)t) + (A/2)cos((ω_c+ω_m)t). Her bir yan bandın tepe genliği A/2'dir!",
    explanation: "Izgaradan maksimum zarf tepe genliği <code>A = 2 div × 1 V/div = 2.0 V</code> okunur.<br><code>s(t) = 2 cos(ω_m t)cos(ω_c t) = 1·cos((ω_c−ω_m)t) + 1·cos((ω_c+ω_m)t)</code> olduğundan alt ve üst yan bantların her birinin tepe genliği <code>1.0 V</code> (<code>V_rms = 1/√2 V</code>)'dur.<br>Her yan bandın gücü: <code>P_LSB = P_USB = ((1/√2)² / 50) × 1000 = 10 mW</code> ⇒ Toplam güç <code>P_top = 20 mW</code> (veya <code>A² / (4 R_L) = 4 / 200 = 0.02 W = 20 mW</code>). Taşıyıcı bastırıldığından verim <code>η = %100</code>'dür."
  },
  {
    id: "L2-12",
    lab: "Lab 02",
    type: "practice",
    difficulty: "Temel",
    question: "Lab 02, 03, 05 ve 06 deneylerinin tamamında osiloskopta aşağıda gösterildiği gibi <code>CH0 Vertical Position = 0 V</code> ve <code>CH1 Vertical Position = −3.3 V</code> ayarlanmasının pratik sebebi nedir?",
    visual: {
      kind: "scope",
      caption: "Lab 02 Step 3 — Tek Kutuplu (0–3.3 V) DAC Çıkışlarının Dikey Pozisyon Ayarıyla İzlenmesi",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Pos: 0V)", color: "#38bdf8", vPerDiv: 1, posDiv: 0, wave: { type: "sine", dc: 1.65, amp: 1.4, freq: 2000 } },
        { label: "CH1 (Pos: −3.3V)", color: "#f43f5e", vPerDiv: 1, posDiv: -3.3, wave: { type: "dsb", dc: 1.65, A: 1.5, fm: 2000, fc: 24000 } }
      ]
    },
    options: [
      "CH1 kanalının negatif gerilim ölçmesini engellemek",
      "DAC çıkışları 0–3.3 V aralığında tek kutuplu olduğu için CH1'i −3.3 V aşağı kaydırarak üst yarıda mesajı (0..+3.3 V), alt yarıda modüleli sinyali (−3.3..0 V) çakışmadan altlı üstlü görmek",
      "CH1 sinyalinin frekansını yarıya indirmek",
      "Osiloskobun giriş empedansını 50 Ω yapmak",
      "Taşıyıcıyı bastırıp sadece yan bantları görmek"
    ],
    answer: 1,
    hint: "DAC çıktısı 0 V ile 3.3 V arasında salınır. İki kanal da 0 V ofsetli olsaydı ekranda ne olurdu?",
    explanation: "Mikrodenetleyici DAC çıkışları <code>0–3.3 V</code> aralığındadır. Her iki kanal da <code>0 V</code> pozisyonunda bırakılırsa iki sinyal üst üste biner. CH1'i <code>−3.3 V</code> kaydırmak mesajı ekranın üst yarısında, modüleli sinyali alt yarısında net ve çakışmasız gözlemlemeyi sağlar."
  },

  /* ======================= LAB 03: AM MODÜLASYON & DEMODÜLASYON (6) ======================= */
  {
    id: "L3-04",
    lab: "Lab 03",
    type: "scope",
    difficulty: "Orta",
    question: "Lab 03 Step 9 ve Step 10: Aşağıdaki osiloskop ekranında aşırı modüle edilmiş (<code>m_a = 2</code>) bir AM işareti (<code>CH0</code>) ve bu işaretin <strong>diyotlu zarf dedektörü çıkışı</strong> (<code>CH1</code>) görülmektedir. Zarf dedektöründe gözlenen bozulmanın nedeni nedir ve aynı işaret <strong>koherent (çarpım) demodülatör</strong> ile bozulmadan geri kazanılabilir mi?",
    visual: {
      kind: "scope",
      caption: "Lab 03 Step 9 — Aşırı Modüleli AM (m_a = 2) İşaretinin Zarf Dedektörü Çıkışı (CH1)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (AM, m_a=2)", color: "#38bdf8", vPerDiv: 1, posDiv: 1.8, wave: { type: "am", Ac: 0.65, ma: 2.0, fm: 2000, fc: 28000 } },
        { label: "CH1 (Zarf Çıkışı)", color: "#f43f5e", vPerDiv: 1, posDiv: -2.4, lineWidth: 2.2, wave: { type: "envelope_sim", Ac: 0.65, ma: 2.0, fm: 2000, fc: 28000, tau: 110e-6 } }
      ]
    },
    options: [
      "Her iki demodülatör de mesajı bozulmadan geri kazanır.",
      "Zarf dedektörü negatif zarfı bozarak kırpılmış/katlanmış hatalı çıkış verir; ancak taşıyıcıyla eş fazlı koherent demodülatör aşırı modüleli AM işaretini bozulmadan geri kazanabilir.",
      "Zarf dedektörü bozulmadan kurtarır, koherent demodülatör bozar.",
      "Hiçbir demodülatör aşırı modüleli AM işaretini geri kazanamaz.",
      "Zarf dedektörü sadece genliği 2 kat artırır, şekil bozulmaz."
    ],
    answer: 1,
    hint: "Zarf dedektörü |1 + m_a m(t)| izlerken, koherent demodülatör (1 + m_a m(t)) işaretini doğrudan verir.",
    explanation: "Zarf dedektörü yalnızca <code>|1 + m_a m(t)|</code> mutlak zarfını izleyebildiğinden <code>m_a > 1</code> durumunda zarf bozulması (envelope distortion) yaşanır. Buna karşın koherent demodülatörde <code>s_AM(t) cos(ω_c t) → LPF → ½ A_c (1 + m_a m(t))</code> elde edilir; yani faz bilgisi korunduğu için aşırı modüleli AM bile <strong>koherent demodülatörle bozulmadan</strong> geri kazanılabilir."
  },
  {
    id: "L3-05",
    lab: "Lab 03",
    type: "calc",
    difficulty: "Orta",
    question: "Lab 03'te kurulan zarf dedektörü devresinde <code>D1 = 1N4148</code>, <code>C1 = 100 nF</code> ve potansiyometreye seri bağlı koruma direnci <code>R2 = 100 Ω</code> bulunmaktadır. En temiz mesajı elde ettiğinizde potansiyometreyi <code>R1 = 1.4 kΩ</code> ölçtüğünüze göre, zarf dedektörünün zaman sabiti <code>τ</code> kaç milisaniyedir (ms)?",
    visual: {
      kind: "circuit",
      caption: "Lab 03 Section 2 — AM Zarf Dedektörü (Envelope Detector) Devresi",
      schematic: "envelope",
      params: { Rpot: "R1 = 1.4 kΩ (pot)", R2: "R2 = 100 Ω", C: "C1 = 100 nF" }
    },
    options: ["0.015 ms", "0.14 ms", "0.15 ms", "1.50 ms", "15.0 ms"],
    answer: 2,
    hint: "Toplam boşalma direnci R_top = R1 + R2'dir. τ = R_top · C1.",
    explanation: "Kondansatör <code>C1</code>, seri bağlı <code>R1</code> ve <code>R2</code> üzerinden boşalır:<br><code>R_top = R1 + R2 = 1400 Ω + 100 Ω = 1500 Ω</code>.<br><code>τ = R_top · C1 = 1500 × 100×10⁻⁹ = 1.5×10⁻⁴ s = 0.15 ms</code> (<code>150 µs</code>)."
  },
  {
    id: "L3-06",
    lab: "Lab 03",
    type: "practice",
    difficulty: "Orta",
    question: "Şekildeki Lab 03 zarf dedektörü devresinde <code>R1 = 10 kΩ</code> potansiyometreye seri olarak konulan <code>R2 = 100 Ω</code> direncinin temel işlevi nedir?",
    visual: {
      kind: "circuit",
      caption: "Lab 03 Section 2 — Zarf Dedektöründe R2 = 100 Ω Seri Koruma Direnci",
      schematic: "envelope",
      params: { Rpot: "R1 = 10 kΩ (pot)", R2: "R2 = 100 Ω", C: "C1 = 100 nF" }
    },
    options: [
      "Diyotun eşik gerilimini 0.7 V'tan 0 V'a düşürmek",
      "Potansiyometre 0 Ω konumuna getirildiğinde diyot ve DAC çıkışının doğrudan GND'ye kısa devre olmasını (aşırı akımı) önlemek",
      "Taşıyıcı frekansını iki katına çıkarmak",
      "Kondansatör C1'in gerilimini 3.3 V üzerinde sabit tutmak",
      "AM sinyalini SSB sinyaline dönüştürmek"
    ],
    answer: 1,
    hint: "R2 olmasaydı ve potansiyometreyi en sona (0 Ω) çevirseydiniz diyotun katodu nereye bağlanırdı?",
    explanation: "Potansiyometre yanlışlıkla <code>0 Ω</code> ucuna döndürülürse <code>R2 = 100 Ω</code> direnci devrede minimum bir yük direnci bırakarak diyotun ve STM32 DAC çıkışının doğrudan toprağa kısa devre olup zarar görmesini engeller."
  },
  {
    id: "L3-07",
    lab: "Lab 03",
    type: "scope",
    difficulty: "İleri",
    question: "Aşağıdaki osiloskop çıktısında bir AM zarf dedektörünün çıkışında (CH1) mesajın düşen kenarlarında düz/eğimli kesilmeler (<strong>diyagonal kırpılma — diagonal clipping</strong>) görülmektedir. Bu bozulmayı gidermek için potansiyometre direnci <code>R1</code> nasıl değiştirilmelidir?",
    visual: {
      kind: "scope",
      caption: "AM Zarf Dedektörü Çıkışı — Hatalı Zaman Sabiti (τ) Gözlemi (ideal diyot)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 200e-6,
      timePerDivLabel: "200 µs/div",
      traces: [
        { label: "CH0 (AM Giriş)", color: "#38bdf8", vPerDiv: 1, posDiv: 0, wave: { type: "am", Ac: 1.5, ma: 0.85, fm: 1000, fc: 25000 } },
        { label: "CH1 (Zarf Çıkışı)", color: "#f59e0b", vPerDiv: 1, posDiv: 0, lineWidth: 2.3, wave: { type: "envelope_sim", Ac: 1.5, ma: 0.85, fm: 1000, fc: 25000, tau: 650e-6 } }
      ]
    },
    options: [
      "R1 artırılmalıdır; çünkü τ çok küçüktür.",
      "R1 azaltılmalıdır; çünkü τ = RC çok büyük seçildiği için kondansatör zarfın düşüş hızına yetişip boşalamamaktadır.",
      "C1 on kat büyütülmelidir.",
      "Diyot ters çevrilmelidir.",
      "Taşıyıcı frekansı f_c azaltılmalıdır."
    ],
    answer: 1,
    hint: "Diyagonal kırpılma, RC zaman sabitinin mesaj periyoduna göre fazla büyük olması durumunda oluşur.",
    explanation: "Zarf dedektöründe ideal çalışma koşulu <code>1/f_c ≪ τ ≪ 1/f_m</code> (kesin sınır: <code>RC ≤ √(1 − m_a²) / (2π f_m m_a)</code>) şeklindedir. <code>τ</code> çok büyük olduğunda kondansatör düşen zarftan daha yavaş boşalır ve <strong>diyagonal kırpılma</strong> oluşur. Çözüm: <strong>potansiyometre direncini (R1) azaltarak τ'yu küçültmektir</strong>."
  },
  {
    id: "L3-12",
    lab: "Lab 03",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop çıktısında (<code>CH1: 1 V/div</code>, <code>Timebase: 100 µs/div</code>) tek tonlu bir AM işareti görülmektedir. Izgara bölmelerinden maksimum ve minimum zarf genliklerini okuyarak modülasyon indeksini (<code>m_a</code>), modüle edilmemiş taşıyıcı tepe genliğini (<code>A_c</code>) ve modülasyon güç verimini (<code>η</code>) hesaplayınız.",
    visual: {
      kind: "scope",
      caption: "Lab 03 — Osiloskop Izgarasından m_a, A_c ve Güç Verimi (η) Okuma",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH1 (AM)", color: "#38bdf8", vPerDiv: 1, posDiv: 0, wave: { type: "am", Ac: 2.0, ma: 1.0, fm: 2000, fc: 30000 } }
      ]
    },
    options: [
      "m_a = 1.0, A_c = 4 V, η = %50.0",
      "m_a = 1.0, A_c = 2 V, η = %33.3",
      "m_a = 0.5, A_c = 2 V, η = %11.1",
      "m_a = 2.0, A_c = 2 V, η = %66.7",
      "m_a = 1.0, A_c = 2 V, η = %50.0"
    ],
    answer: 1,
    hint: "Izgaradan A_max ve A_min değerlerini okuyup A_c = (A_max + A_min)/2, m_a = (A_max − A_min)/(A_max + A_min) ve η = m_a²/(2 + m_a²) bağıntılarını kullanın.",
    explanation: "Izgaradan üst zarf tepe değeri <code>A_max = 4 div × 1 V/div = 4 V</code>, minimum zarf değeri ise tam merkez eksende <code>A_min = 0 div = 0 V</code> okunur (faz terslenmesi yoktur).<br><code>m_a = (4 − 0) / (4 + 0) = 1.0</code> (%100 kritik modülasyon).<br>Modüle edilmemiş taşıyıcı tepe genliği: <code>A_c = (4 + 0) / 2 = 2 V</code>.<br>Maksimum tek tonlu AM verimi: <code>η = 1² / (2 + 1²) = 1/3 ≈ %33.3</code>."
  },
  {
    id: "L3-13",
    lab: "Lab 03",
    type: "practice",
    difficulty: "Temel",
    question: "Pratik radyo yayınlarında (ticari AM alıcılarında) koherent demodülatör yerine ağırlıklı olarak <strong>zarf dedektörü</strong> tercih edilmesinin temel nedeni nedir?",
    options: [
      "Zarf dedektörünün bant genişliği daha dardır.",
      "Zarf dedektörü aşırı modüleli sinyalleri daha iyi çözer.",
      "Alıcıda taşıyıcıyla faz ve frekans kilitli yerel osilatör gerektirmediği için çok ucuz, basit ve az elemanlıdır (1 diyot, 1 direnç, 1 kondansatör).",
      "Zarf dedektörü %100 güç verimi sağlar.",
      "Zarf dedektörü DSB-SC ve SSB sinyallerini de ek devre olmadan çözer."
    ],
    answer: 2,
    hint: "Lab 03 ön hazırlık Part F Question 5: Pratik uygulamalarda hangi demodülasyon tekniği neden kullanılır?",
    explanation: "Klasik AM'de vericide ekstra taşıyıcı gücü harcanmasının ödülü, alıcıda pahalı yerel osilatör ve faz kilitleme gerektirmeden sadece bir diyot ve RC devresiyle (<strong>zarf dedektörü</strong>) çok ucuza demodülasyon yapılabilmesidir."
  }
];
