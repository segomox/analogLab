/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Soru Bankası Bölüm A (41 Soru)
 * Kapsam: Lab 01 (13 soru), Lab 02 (13 soru), Lab 03 (15 soru)
 * Not: Sorular app.js tarafından tüm 6 deneyle dengeli biçimde karıştırılır.
 * ============================================================================ */

window.QUESTIONS_A = [
  /* ======================= LAB 01: PASİF FİLTRELER (13) ======================= */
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
    id: "L1-02",
    lab: "Lab 01",
    type: "calc",
    difficulty: "Orta",
    question: "<code>R1 = 2.2 kΩ</code> ve <code>C1 = 15 nF</code> değerlerine sahip pasif RC LPF girişine fonksiyon üretecinden <code>2 Vpp</code> genlikli, <code>0 V</code> DC ofsetli ve <code>9000 Hz</code> frekanslı bir sinüs uygulanıyor. Osiloskop CH1'de (çıkışta) ölçülmesi beklenen tepeden tepeye gerilim yaklaşık kaç <code>Vpp</code>'dir?",
    visual: {
      kind: "circuit",
      caption: "Lab 01 Section 1 — 9 kHz Sinüs Uygulanan Pasif RC LPF",
      schematic: "lpf_rc",
      params: { R: "R1 = 2.2 kΩ", C: "C1 = 15 nF" }
    },
    options: ["1.96 Vpp", "1.41 Vpp", "0.94 Vpp", "0.42 Vpp", "0.20 Vpp"],
    answer: 2,
    hint: "Önce f_c ≈ 4.82 kHz değerini bulun, ardından |H(f)| = 1 / √(1 + (f/f_c)²) ile giriş genliğini çarpın.",
    explanation: "<code>f_c ≈ 4.823 kHz</code> olduğundan <code>f / f_c = 9000 / 4823 ≈ 1.866</code> bulunur.<br><code>|H(9 kHz)| = 1 / √(1 + 1.866²) = 1 / √4.482 ≈ 0.472</code>.<br>Çıkış genliği: <code>V_out = 2 Vpp × 0.472 ≈ 0.94 Vpp</code>."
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
    id: "L1-05",
    lab: "Lab 01",
    type: "calc",
    difficulty: "Temel",
    question: "Şekildeki pasif Bant Geçiren Filtre (BPF) devresinde <code>R3 = 2.2 kΩ</code>, <code>L1 = 1 mH</code> ve <code>C3 = 220 nF</code> kullanılmıştır. Bu filtrenin merkez (rezonans) frekansı <code>f_0</code> yaklaşık kaç kHz'dir?",
    visual: {
      kind: "circuit",
      caption: "Lab 01 Section 3 — Paralel LC Tanklı Pasif BPF Devresi",
      schematic: "bpf_rlc",
      params: { R: "R3 = 2.2 kΩ", L: "L1 = 1 mH", C: "C3 = 220 nF" }
    },
    options: ["3.30 kHz", "7.15 kHz", "10.73 kHz", "15.18 kHz", "22.00 kHz"],
    answer: 2,
    hint: "Paralel LC tank devresinin rezonans frekansı f_0 = 1 / (2π √(L C)) formülüyle bulunur.",
    explanation: "<code>f_0 = 1 / (2π √(L1 · C3)) = 1 / (2π √(1×10⁻³ · 220×10⁻⁹)) = 1 / (2π · 1.483×10⁻⁵) ≈ 10731 Hz ≈ 10.73 kHz</code>.<br>Rezonans frekansında paralel LC tankının empedansı maksimuma çıktığı için işaret zayıflamadan çıkışa ulaşır."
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
    id: "L1-07",
    lab: "Lab 01",
    type: "practice",
    difficulty: "Temel",
    question: "Lab 01'deki paralel LC tanklı pasif BPF devresinde çok düşük frekanslarda (ör. 100 Hz) ve çok yüksek frekanslarda (ör. 50 kHz) çıkış genliğinin sıfıra yaklaşmasının fiziksel sebebi nedir?",
    options: [
      "Düşük frekansta C3 kısa devre, yüksek frekansta L1 kısa devre gibi davranır.",
      "Düşük frekansta L1 (X_L = 2πfL) küçük empedansla çıkışı GND'ye çeker; yüksek frekansta C3 (X_C = 1/(2πfC)) küçük empedansla çıkışı GND'ye çeker.",
      "Direnç R3 yalnızca 10 kHz civarında iletken olur.",
      "Düşük ve yüksek frekanslarda paralel LC empedansı sonsuza gider.",
      "Fonksiyon üreteci 1 kHz altında ve 50 kHz üstünde akım veremez."
    ],
    answer: 1,
    hint: "Bobin empedansı X_L = 2πfL, kondansatör empedansı X_C = 1/(2πfC) şeklindedir.",
    explanation: "Çok düşük frekanslarda <code>X_L → 0</code> olduğu için bobin çıkışı toprağa (GND) kısa devre eder. Çok yüksek frekanslarda <code>X_C → 0</code> olduğu için kondansatör çıkışı GND'ye kısa devre eder. Yalnızca rezonans frekansı <code>f_0</code> civarında paralel tank yüksek empedans gösterir ve sinyal çıkışa geçer."
  },
  {
    id: "L1-08",
    lab: "Lab 01",
    type: "calc",
    difficulty: "Orta",
    question: "Şekildeki pasif RC HPF (<code>C2 = 15 nF</code>, <code>R2 = 2.2 kΩ</code>, <code>f_c ≈ 4.82 kHz</code>) girişine <code>2 Vpp</code>, <code>1000 Hz</code> sinüs uygulandığında çıkış genliği yaklaşık kaç <code>Vpp</code> ölçülür?",
    visual: {
      kind: "circuit",
      caption: "Lab 01 Section 2 — Pasif RC Yüksek Geçiren Filtre (HPF) Devresi",
      schematic: "hpf_rc",
      params: { C: "C2 = 15 nF", R: "R2 = 2.2 kΩ" }
    },
    options: ["0.20 Vpp", "0.41 Vpp", "1.00 Vpp", "1.41 Vpp", "1.96 Vpp"],
    answer: 1,
    hint: "HPF kazancı |H(f)| = (f/f_c) / √(1 + (f/f_c)²) formülüyle hesaplanır.",
    explanation: "<code>f / f_c = 1000 / 4823 ≈ 0.2073</code>.<br><code>|H(1 kHz)| = 0.2073 / √(1 + 0.2073²) = 0.2073 / 1.0213 ≈ 0.203</code>.<br>Çıkış genliği: <code>V_out = 2 Vpp × 0.203 ≈ 0.41 Vpp</code>."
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
  {
    id: "L1-11",
    lab: "Lab 01",
    type: "calc",
    difficulty: "Orta",
    question: "Lab 01'deki paralel LC BPF devresinde <code>L1 = 1 mH</code> sabit tutulup kondansatör <code>C3 = 220 nF</code> yerine iki adet <code>220 nF</code> kondansatör <strong>paralel</strong> bağlanırsa (<code>C_yeni = 440 nF</code>) yeni merkez frekans <code>f_0'</code> yaklaşık kaç kHz olur?",
    options: ["21.46 kHz", "15.18 kHz", "10.73 kHz", "7.59 kHz", "5.37 kHz"],
    answer: 3,
    hint: "f_0, 1/√C ile orantılıdır. C iki katına çıkarsa f_0 kaç katına düşer?",
    explanation: "<code>f_0 = 1 / (2π √(LC))</code> olduğundan <code>C</code> 2 katına çıktığında merkez frekans <code>1/√2</code> katına iner:<br><code>f_0' = 10.73 kHz / √2 ≈ 7.59 kHz</code>."
  },
  {
    id: "L1-12",
    lab: "Lab 01",
    type: "practice",
    difficulty: "Orta",
    question: "Fonksiyon üretecinden <code>1 kHz</code> ile <code>9 kHz</code> arasında <code>2 Vpp</code> sinüs uygulanarak test edilen bir devrede çıkış genliği frekans arttıkça <code>0.41 Vpp → 1.28 Vpp → 1.44 Vpp → 1.56 Vpp → 1.76 Vpp</code> şeklinde sürekli artıyor. Bu devre aşağıdakilerden hangisidir?",
    options: [
      "Pasif Alçak Geçiren Filtre (LPF)",
      "Pasif Yüksek Geçiren Filtre (HPF)",
      "10 kHz merkezli Bant Durduran Filtre (BSF)",
      "Sadece dirençli gerilim bölücü",
      "Zarf dedektörü"
    ],
    answer: 1,
    hint: "Frekans yükseldikçe çıkış genliği giriş genliğine (2 Vpp) yaklaşıyor; ~5 kHz civarında 1.41 Vpp (-3 dB) geçiliyor.",
    explanation: "Düşük frekansları (1 kHz) zayıflatıp frekans arttıkça çıkış genliğini <code>2 Vpp</code>'ye yaklaştıran ve ~4.8 kHz civarında <code>1.41 Vpp</code> (−3 dB) değerini geçen devre <strong>Pasif Yüksek Geçiren Filtre (HPF)</strong> devresidir."
  },
  {
    id: "L1-13",
    lab: "Lab 01",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki pasif RC LPF osiloskop çıktısında (<code>CH0 ve CH1: 0.5 V/div</code>, <code>Timebase = 50 µs/div</code>) ızgara bölmelerinden sinyal periyodunu ve CH0 ile CH1 sıfır geçişleri arasındaki zaman gecikmesini okuyarak test edilen sinyalin frekansını (<code>f</code>) ve filtrenin oluşturduğu faz kaymasını (<code>φ</code>) hesaplayınız.",
    visual: {
      kind: "scope",
      caption: "Lab 01 — Osiloskoptan Periyot (T) ve Faz Kayması (Δt) Ölçümü",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH0 (Giriş)", color: "#38bdf8", vPerDiv: 0.5, posDiv: 0, wave: { type: "sine", amp: 1.0, freq: 5000, phase: 0 } },
        { label: "CH1 (LPF Çıkış)", color: "#22c55e", vPerDiv: 0.5, posDiv: 0, wave: { type: "sine", amp: 0.707, freq: 5000, phase: -Math.PI / 4 } }
      ]
    },
    options: [
      "f = 2.5 kHz, φ = −90°",
      "f = 5.0 kHz, φ = −45°",
      "f = 5.0 kHz, φ = −90°",
      "f = 10.0 kHz, φ = −45°",
      "f = 5.0 kHz, φ = −22.5°"
    ],
    answer: 1,
    hint: "T = 4 div × 50 µs/div ve φ = −360° × (Δt / T).",
    explanation: "Bir tam periyot: <code>T = 4 div × 50 µs/div = 200 µs ⇒ f = 1 / 200 µs = 5.0 kHz</code>.<br>Zaman gecikmesi <code>Δt = 0.5 div = 25 µs</code> olduğundan faz kayması: <code>φ = −360° × (0.5 / 4) = −45°</code> (kesim frekansı noktası)."
  },

  /* ======================= LAB 02: DSB MODÜLASYON & DEMODÜLASYON (13) ======================= */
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
    id: "L2-02",
    lab: "Lab 02",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop ekranında yalnızca bir <strong>DSB-SC</strong> işareti görünmektedir (<code>Timebase = 200 µs/div</code>). Ekrandaki <strong>zarf boğumlarını</strong> (lobları) sayarak mesaj frekansı <code>f_m</code> kaç Hz olarak bulunur?",
    visual: {
      kind: "scope",
      caption: "DSB-SC Zaman Uzayı — Zarf Loblarından f_m Okuma",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 200e-6,
      timePerDivLabel: "200 µs/div",
      traces: [
        { label: "CH1 (DSB-SC)", color: "#38bdf8", vPerDiv: 1, posDiv: 0, wave: { type: "dsb", A: 2.8, fm: 1000, fc: 16000, phaseM: -Math.PI / 2 } }
      ]
    },
    options: ["500 Hz", "1000 Hz", "2000 Hz", "4000 Hz", "8000 Hz"],
    answer: 1,
    hint: "Dikkat! DSB-SC'de bir mesaj periyodu T_m içinde 1 değil, 2 adet zarf lobu bulunur.",
    explanation: "Toplam ekran genişliği <code>10 div × 200 µs/div = 2000 µs = 2 ms</code>'dir. Ekranda 4 adet zarf lobu (her bir lob <code>2.5 div = 500 µs</code>) görülmektedir. DSB-SC'de <code>|cos(2π f_m t)|</code> zarfının <strong>2 lobu 1 tam mesaj periyoduna</strong> karşılık gelir:<br><code>T_m = 2 × 500 µs = 1000 µs = 1 ms ⇒ f_m = 1 / 1 ms = 1000 Hz</code>."
  },
  {
    id: "L2-03",
    lab: "Lab 02",
    type: "calc",
    difficulty: "Orta",
    question: "Lab 02 Section 3'te koherent DSB demodülatöründe taşıyıcı ile Yerel Osilatör (LO) arasındaki faz farkının (<code>φ</code>) etkisi inceleniyor. <code>φ = 0 rad</code> iken demodüle edilmiş mesajın genliği <code>1.60 Vpp</code> ölçüldüğüne göre, <code>φ = π/4 rad</code> yapıldığında teorik olarak kaç <code>Vpp</code> ölçülmesi beklenir?",
    visual: {
      kind: "scope",
      caption: "Lab 02 Section 3 — φ = 0 Referans Durumu: Orijinal Mesaj (CH0) ve Demodüle Çıkış (CH1, 1.60 Vpp)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "sine", amp: 1.6, freq: 2000 } },
        { label: "CH1 (Demodüle, φ=0)", color: "#22c55e", vPerDiv: 0.5, posDiv: -2.0, wave: { type: "sine", amp: 0.8, freq: 2000 } }
      ]
    },
    options: ["1.60 Vpp", "1.13 Vpp", "0.80 Vpp", "0.40 Vpp", "0.00 Vpp"],
    answer: 1,
    hint: "Koherent DSB demodülasyonunda LPF çıkışı cos(φ) çarpanı ile ölçeklenir.",
    explanation: "<code>s_DSB(t) · cos(ω_c t + φ) = ½ m(t) cos(φ) + ½ m(t) cos(2ω_c t + φ)</code>.<br>LPF sonrası genlik <code>cos(φ)</code> ile orantılıdır: <code>V_pp(π/4) = 1.60 × cos(45°) = 1.60 × 0.7071 ≈ 1.13 Vpp</code>."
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
    id: "L2-05",
    lab: "Lab 02",
    type: "practice",
    difficulty: "Temel",
    question: "Koherent DSB demodülasyonunda Yerel Osilatör fazı <code>φ = π rad</code> (180°) yapıldığında LPF çıkışındaki demodüle edilmiş mesaj, <code>φ = 0</code> durumuna göre nasıl değişir?",
    options: [
      "Genlik tamamen sıfırlanır.",
      "Genlik yarıya düşer, faz değişmez.",
      "Genlik aynı (maksimum) kalır, ancak sinyal 180° ters fazlı (işareti ters çevrilmiş) olur.",
      "Frekans iki katına çıkar.",
      "Sinyal kare dalgaya dönüşür."
    ],
    answer: 2,
    hint: "cos(π) = −1 olduğuna dikkat edin.",
    explanation: "<code>cos(π) = −1</code> olduğundan demodüle işaret <code>−½ m(t)</code> olur. Yani tepeden tepeye genlik (<code>Vpp</code>) <code>φ = 0</code> ile aynı kalır, ancak dalga şekli orijinal mesaja göre <strong>180° ters fazlıdır</strong>."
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
    id: "L2-08",
    lab: "Lab 02",
    type: "calc",
    difficulty: "Orta",
    question: "İki tonlu bir mesaj işareti <code>m(t) = 3 cos(2π·100t) + 3 cos(2π·200t)</code>, <code>f_c = 1000 Hz</code> taşıyıcı ile DSB-SC modüle ediliyor. Oluşan DSB-SC işaretinde kaç adet sinüzoidal bileşen vardır ve frekansları nelerdir?",
    options: [
      "2 bileşen: 900 Hz, 1100 Hz",
      "3 bileşen: 800 Hz, 1000 Hz, 1200 Hz",
      "4 bileşen: 800 Hz, 900 Hz, 1100 Hz, 1200 Hz",
      "5 bileşen: 800 Hz, 900 Hz, 1000 Hz, 1100 Hz, 1200 Hz",
      "4 bileşen: 100 Hz, 200 Hz, 1100 Hz, 1200 Hz"
    ],
    answer: 2,
    hint: "DSB-SC'de taşıyıcı (1000 Hz) bastırılır; her mesaj tonu için f_c ± f_m yan bantları oluşur.",
    explanation: "100 Hz tonu <code>1000 ± 100 = 900 Hz, 1100 Hz</code>; 200 Hz tonu <code>1000 ± 200 = 800 Hz, 1200 Hz</code> yan bantlarını üretir. Taşıyıcı bastırıldığından toplam <strong>4 sinüzoid</strong> vardır (<code>BW = 1200 − 800 = 400 Hz</code>)."
  },
  {
    id: "L2-09",
    lab: "Lab 02",
    type: "practice",
    difficulty: "Orta",
    question: "<code>5 kHz</code> frekanslı bir <strong>kare dalga</strong> mesaj işareti <code>100 kHz</code> sinüs taşıyıcı ile DSB-SC modüle ediliyor. Oluşan DSB-SC işaretinin frekans bileşenleri için hangisi doğrudur?",
    options: [
      "Yalnızca 95 kHz ve 105 kHz'de iki sinüs bileşeni oluşur.",
      "95 kHz, 100 kHz ve 105 kHz'de üç bileşen oluşur.",
      "Kare dalganın tek harmonikleri nedeniyle 100 ± 5 kHz, 100 ± 15 kHz, 100 ± 25 kHz, ... şeklinde teorik olarak sonsuz sayıda yan bant çifti oluşur.",
      "Yalnızca 100 kHz üzerinde (105, 115, 125 kHz) bileşenler oluşur.",
      "Kare dalga DSB-SC modülasyonuna uğradığında tek bir 100 kHz sinüse dönüşür."
    ],
    answer: 2,
    hint: "Kare dalga 5 kHz, 15 kHz, 25 kHz... tek harmoniklerinin toplamıdır.",
    explanation: "Kare dalga <code>f_m = 5 kHz</code>'in tüm tek katlarını (<code>n·5 kHz, n=1,3,5,...</code>) içerir. Taşıyıcıyla çarpıldığında her harmonik <code>f_c ± n f_m</code> konumuna taşınır: <code>95/105 kHz, 85/115 kHz, 75/125 kHz, ...</code>"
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
    id: "L2-11",
    lab: "Lab 02",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop ekranında Lab 02 Step 5.2'deki koherent DSB demodülatörünün orijinal mesaj girişi (<code>CH0</code>) ve <strong>LPF öncesi</strong> çarpım çıkışı (<code>CH1: DSB × LO</code>) birlikte görülmektedir (<code>Timebase = 50 µs/div</code>). Osiloskop bölmelerinden mesaj periyodunu ve CH1'deki hızlı titreşim sıklığını okuyarak CH1 sinyalinin içindeki mesaj bileşeni ile LPF tarafından bastırılacak yüksek frekanslı yan bant bileşenlerini belirleyiniz.",
    visual: {
      kind: "scope",
      caption: "Lab 02 Step 5.2 — CH0: Mesaj m(t) ve CH1: LPF Öncesi Çarpım Çıkışı (DSB × LO)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH0 (Mesaj m(t))", color: "#38bdf8", vPerDiv: 1, posDiv: 2.2, wave: { type: "sine", amp: 1.3, freq: 2000 } },
        { label: "CH1 (DSB × LO)", color: "#f59e0b", vPerDiv: 1, posDiv: -1.9, wave: { type: "dsb_x_lo", A: 2.0, fm: 2000, fc: 20000, phi: 0 } }
      ]
    },
    options: [
      "Mesaj bileşeni: 2 kHz; yüksek frekanslı bileşenler: 18 kHz ve 22 kHz",
      "Mesaj bileşeni: 2 kHz; yüksek frekanslı bileşenler: 38 kHz ve 42 kHz",
      "Mesaj bileşeni: 4 kHz; yüksek frekanslı bileşenler: 20 kHz ve 40 kHz",
      "Mesaj bileşeni: 1 kHz; yüksek frekanslı bileşenler: 39 kHz ve 41 kHz",
      "Mesaj bileşeni: 2 kHz; yüksek frekanslı bileşen: yalnızca 20 kHz"
    ],
    answer: 1,
    hint: "CH0'da 1 mesaj periyodu 10 div (500 µs) sürüyor; CH1'de ise her 1 div (50 µs) içinde 2 adet hızlı cos²(ω_c t) tepesi (2f_c = 40 kHz) bulunuyor.",
    explanation: "CH0'dan 1 tam mesaj periyodu <code>T_m = 10 div × 50 µs/div = 500 µs ⇒ f_m = 2 kHz</code> okunur.<br>CH1'de her <code>1 div = 50 µs</code> içine <code>2</code> hızlı titreşim periyodu sığmaktadır ⇒ <code>2 f_c = 2 / 50 µs = 40 kHz ⇒ f_c = 20 kHz</code>.<br><code>DSB × LO = ½ cos(ω_m t) + ¼ cos((2ω_c − ω_m)t) + ¼ cos((2ω_c + ω_m)t)</code> özdeşliği gereği istenen mesaj bileşeni <strong>2 kHz</strong>, LPF ile bastırılacak yüksek frekanslı bileşenler ise <code>40 ± 2 =</code> <strong>38 kHz ve 42 kHz</strong>'dir."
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
  {
    id: "L2-13",
    lab: "Lab 02",
    type: "practice",
    difficulty: "Orta",
    question: "Bir DSB-SC işareti neden basit bir diyotlu zarf dedektörü (envelope detector) ile doğru biçimde demodüle edilemez?",
    options: [
      "DSB-SC işaretinin bant genişliği çok dardır.",
      "Zarf dedektörü |m(t)| mutlak değerini (tam dalga doğrultulmuş şeklini) takip eder; m(t)'nin negatif kısımlarındaki 180° faz terslenmesini ayırt edemediği için çıkış ciddi şekilde bozulur.",
      "Diyot yalnızca 100 kHz üzerindeki sinyallerde iletime geçer.",
      "DSB-SC'de taşıyıcı gücü çok yüksek olduğu için diyot yanar.",
      "Zarf dedektörü yalnızca FM sinyalleri için çalışır."
    ],
    answer: 1,
    hint: "DSB-SC zarfının şekli m(t) değil, |m(t)| gibidir.",
    explanation: "DSB-SC sinyalinin zarfı <code>|m(t)|</code> şeklindedir. Zarf dedektörü faz terslenmesine duyarsız olduğundan mesajın negatif alternanslarını da pozitif olarak çıkarır (frekans iki katına çıkmış tam dalga doğrultulmuş bozuk sinyal). Bu yüzden DSB-SC için <strong>koherent demodülatör</strong> gerekir."
  },

  /* ======================= LAB 03: AM MODÜLASYON & DEMODÜLASYON (15) ======================= */
  {
    id: "L3-01",
    lab: "Lab 03",
    type: "scope",
    difficulty: "Temel",
    question: "Aşağıdaki osiloskop ekranında bir AM modüleli işaret görülmektedir (<code>CH1: 1 V/div</code>). Ekrandaki imleç ve bölme okumalarından maksimum ve minimum zarf değerlerini belirleyerek modülasyon indeksini (<code>m_a</code>) hesaplayınız.",
    visual: {
      kind: "scope",
      caption: "Lab 03 — Osiloskop Ekranından AM Modülasyon İndeksi (m_a) Hesabı",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH1 (AM)", color: "#38bdf8", vPerDiv: 1, posDiv: 0, wave: { type: "am", Ac: 2.0, ma: 0.5, fm: 2000, fc: 30000 } }
      ],
      cursors: [
        { axis: "y", div: 3.0, label: "Cursor Y1: +3.0 div", color: "#22c55e" },
        { axis: "y", div: 1.0, label: "Cursor Y2: +1.0 div", color: "#f59e0b" }
      ]
    },
    options: ["0.25", "0.33", "0.50", "0.67", "0.75"],
    answer: 2,
    hint: "m_a = (A_max − A_min) / (A_max + A_min) formülünü kullanın.",
    explanation: "Grafikten üst zarf tepe değeri <code>A_max = 3 div = 3 V</code> (veya tepeden tepeye <code>6 Vpp</code>), minimum zarf değeri <code>A_min = 1 div = 1 V</code> (veya <code>2 Vpp</code>) okunur.<br><code>m_a = (A_max − A_min) / (A_max + A_min) = (3 − 1) / (3 + 1) = 2 / 4 = 0.50</code> (%50 modülasyon)."
  },
  {
    id: "L3-02",
    lab: "Lab 03",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop çıktısında imleç (cursor) verilmemiştir (<code>CH1: 0.5 V/div</code>, <code>Timebase: 200 µs/div</code>). Izgaradan <code>V_max,pp</code> ve <code>V_min,pp</code> değerlerini okuyarak hem <code>m_a</code> modülasyon indeksini hem de mesaj frekansı <code>f_m</code>'yi bulunuz.",
    visual: {
      kind: "scope",
      caption: "AM Sinyali — Izgaradan m_a ve f_m Ölçümü",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 200e-6,
      timePerDivLabel: "200 µs/div",
      traces: [
        { label: "CH1 (AM)", color: "#22c55e", vPerDiv: 0.5, posDiv: 0, wave: { type: "am", Ac: 1.0, ma: 0.75, fm: 1000, fc: 22000 } }
      ]
    },
    options: [
      "m_a = 0.50, f_m = 500 Hz",
      "m_a = 0.75, f_m = 1000 Hz",
      "m_a = 0.75, f_m = 2000 Hz",
      "m_a = 0.60, f_m = 1000 Hz",
      "m_a = 0.85, f_m = 500 Hz"
    ],
    answer: 1,
    hint: "Üst zarf +3.5 div ile +0.5 div arasında salınıyor (tepeden tepeye 7 div ve 1 div). Bir zarf periyodu kaç div?",
    explanation: "Tepeden tepeye maksimum zarf <code>7 div × 0.5 = 3.5 Vpp</code>, minimum zarf <code>1 div × 0.5 = 0.5 Vpp</code>:<br><code>m_a = (3.5 − 0.5) / (3.5 + 0.5) = 3 / 4 = 0.75</code>.<br>Zarfın bir tam periyodu (tepeden tepeye) <code>5 div × 200 µs/div = 1000 µs = 1 ms ⇒ f_m = 1000 Hz</code>."
  },
  {
    id: "L3-03",
    lab: "Lab 03",
    type: "scope",
    difficulty: "Temel",
    question: "Aşağıdaki osiloskop çıktısındaki AM işaretinin modülasyon indeksi <code>m_a</code> hakkında ne söylenebilir?",
    visual: {
      kind: "scope",
      caption: "Lab 03 Section 3 — Aşırı Modülasyon İncelemesi",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.2, wave: { type: "sine", amp: 1.2, freq: 2000 } },
        { label: "CH1 (AM)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.6, wave: { type: "am", Ac: 0.65, ma: 2.0, fm: 2000, fc: 28000 } }
      ]
    },
    options: [
      "m_a = 0 (modüle edilmemiş taşıyıcı)",
      "m_a = 0.5 (normal modülasyon)",
      "m_a = 1.0 (kritik %100 modülasyon)",
      "m_a > 1 (aşırı modülasyon — overmodulation; zarf sıfırı geçip faz terslenmesine uğruyor)",
      "Bu işaret FM modüleli bir işarettir"
    ],
    answer: 3,
    hint: "CH1'de mesajın dip bölgelerinde küçük ara boğumlar ve faz terslenmeleri oluştuğuna dikkat edin.",
    explanation: "<code>m_a > 1</code> (bu çizimde <code>m_a = 2</code>) olduğunda <code>1 + m_a cos(ω_m t)</code> ifadesi negatif değerler alır. Zarf sıfırı geçerek kendi üzerine katlanır ve taşıyıcıda 180° faz terslenmeleri oluşur; bu durum <strong>aşırı modülasyon (overmodulation)</strong> olarak adlandırılır."
  },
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
    id: "L3-08",
    lab: "Lab 03",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop çıktısında zarf dedektörü çıkışında (CH1) mesaj işaretinin üzerine binmiş çok yoğun yüksek frekanslı <strong>taşıyıcı dalgacığı (ripple)</strong> görülmektedir. Bunun nedeni ve çözümü nedir?",
    visual: {
      kind: "scope",
      caption: "AM Zarf Dedektörü Çıkışı — Aşırı Dalgacık (Ripple) Durumu (ideal diyot)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 150e-6,
      timePerDivLabel: "150 µs/div",
      traces: [
        { label: "CH0 (AM)", color: "#38bdf8", vPerDiv: 1, posDiv: 0, wave: { type: "am", Ac: 1.6, ma: 0.6, fm: 1200, fc: 15000 } },
        { label: "CH1 (Zarf Çıkışı)", color: "#f43f5e", vPerDiv: 1, posDiv: 0, lineWidth: 2.1, wave: { type: "envelope_sim", Ac: 1.6, ma: 0.6, fm: 1200, fc: 15000, tau: 35e-6 } }
      ]
    },
    options: [
      "τ = RC çok büyüktür; potansiyometre direnci azaltılmalıdır.",
      "τ = RC çok küçüktür (1/f_c mertebesinde); kondansatör her taşıyıcı periyodunda hızlıca boşalmaktadır, potansiyometre direnci artırılmalıdır.",
      "AM işareti aşırı modüle edilmiştir (m_a > 1).",
      "Diyot kısa devre olmuştur.",
      "Osiloskop AC kuplaj modundadır."
    ],
    answer: 1,
    hint: "Kondansatör taşıyıcı tepeleri arasında çok fazla deşarj oluyor.",
    explanation: "<code>τ = RC</code> değeri taşıyıcı periyodu <code>T_c = 1/f_c</code>'ye yaklaştığında kondansatör her taşıyıcı döngüsünde belirgin biçimde boşalır ve çıkışta aşırı taşıyıcı dalgacığı (ripple) görülür. Potansiyometre direnci <code>R1</code> <strong>artırılarak</strong> <code>τ ≫ 1/f_c</code> sağlanmalıdır."
  },
  {
    id: "L3-09",
    lab: "Lab 03",
    type: "calc",
    difficulty: "Temel",
    question: "Tek tonlu sinüzoidal bir mesajla <code>m_a = 0.5</code> modülasyon indeksinde üretilen klasik AM işaretinin güç verimi (<code>η</code>) yaklaşık yüzde kaçtır?",
    options: ["%11.1", "%20.0", "%25.0", "%33.3", "%50.0"],
    answer: 0,
    hint: "Tek tonlu AM için güç verimi η = m_a² / (2 + m_a²) formülüyle hesaplanır.",
    explanation: "<code>η = m_a² / (2 + m_a²) = (0.5)² / (2 + 0.25) = 0.25 / 2.25 ≈ 0.1111 = %11.1</code>.<br>Yani iletilen gücün yaklaşık %88.9'u bilgi taşımayan taşıyıcıda harcanmaktadır."
  },
  {
    id: "L3-10",
    lab: "Lab 03",
    type: "practice",
    difficulty: "Temel",
    question: "Lab 03 Step 5 sorusundan: Osiloskopta gözlemlenen modüleli bir işaretin (DSB-SC, SSB veya FM değil de) aşırı modülasyona girmemiş klasik bir <strong>AM (<code>0 &lt; m_a &lt; 1</code>)</strong> işareti olduğunu gösteren ayırt edici zaman-uzayı özelliği nedir?",
    options: [
      "Zarfın tamamen sabit kalıp taşıyıcı sıklığının mesajla değişmesi",
      "Taşıyıcı frekansı sabit kalırken, hem üst zarfın hem de simetrik alt zarfın sıfıra inip 180° faz terslenmesine uğramadan mesaj işaretinin dalga şeklini birebir takip etmesi",
      "Mesajın her sıfır geçişinde zarfın sıfıra inip taşıyıcıda 180° faz terslenmesi oluşması",
      "İşaretin yalnızca tek bir sabit frekanslı sinüs dalgasından oluşması",
      "Negatif alternansların tamamen kırpılmış olması"
    ],
    answer: 1,
    hint: "s_AM(t) = A_c [1 + m_a m(t)] cos(2π f_c t) ifadesinde 0 < m_a < 1 iken [1 + m_a m(t)] her zaman pozitiftir.",
    explanation: "Klasik AM'de (<code>0 &lt; m_a &lt; 1</code>) büyük bir DC/taşıyıcı terimi eklendiği için <code>1 + m_a m(t) &gt; 0</code> koşulu korunur. Böylece osiloskopta üst zarf <code>+A_c[1 + m_a m(t)]</code> (alt zarf ise simetriği) sıfırı kesip faz terslenmesine uğramadan doğrudan <strong>mesaj dalga şeklini</strong> yansıtır."
  },
  {
    id: "L3-11",
    lab: "Lab 03",
    type: "calc",
    difficulty: "Orta",
    question: "Bir AM modülatöründe <code>f_m = 2 kHz</code> sinüs mesaj ve <code>f_c = 20 kHz</code> taşıyıcı kullanılıyor. Lab 03 Step 6 sorusundaki gibi: Bu AM işareti kaç adet sinüs dalgasından oluşur ve frekansları nelerdir?",
    options: [
      "1 sinüs: 22 kHz",
      "2 sinüs: 18 kHz ve 22 kHz",
      "3 sinüs: 18 kHz, 20 kHz ve 22 kHz",
      "3 sinüs: 2 kHz, 20 kHz ve 22 kHz",
      "4 sinüs: 2 kHz, 18 kHz, 20 kHz ve 22 kHz"
    ],
    answer: 2,
    hint: "AM = A_c (1 + m_a cos ω_m t) cos ω_c t ifadesini trigonometrik olarak açın.",
    explanation: "<code>s_AM(t) = A_c cos(ω_c t) + (A_c m_a / 2) cos((ω_c − ω_m)t) + (A_c m_a / 2) cos((ω_c + ω_m)t)</code>.<br>Dolayısıyla <strong>3 sinüs</strong> vardır: LSB (<code>18 kHz</code>), Taşıyıcı (<code>20 kHz</code>) ve USB (<code>22 kHz</code>)."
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
  },
  {
    id: "L3-14",
    lab: "Lab 03",
    type: "calc",
    difficulty: "Orta",
    question: "<code>f_m = 1 kHz</code>, <code>f_c = 25 kHz</code> ve <code>m_a = 0.5</code> olan bir AM işaretini demodüle edecek zarf dedektöründe <code>C1 = 100 nF</code> kullanılıyor. Aşağıdaki toplam direnç (<code>R_top = R1 + R2</code>) değerlerinden hangisi <code>1/f_c ≪ τ ≪ 1/f_m</code> tasarım kuralına en uygundur?",
    options: ["50 Ω (τ = 5 µs)", "200 Ω (τ = 20 µs)", "2.0 kΩ (τ = 200 µs)", "20 kΩ (τ = 2000 µs)", "100 kΩ (τ = 10000 µs)"],
    answer: 2,
    hint: "1/f_c = 40 µs ve 1/f_m = 1000 µs değerlerini hesaplayıp geometrik ortalamaya yakın olanı seçin.",
    explanation: "<code>T_c = 1/25 kHz = 40 µs</code> ve <code>T_m = 1/1 kHz = 1000 µs</code>.<br>İdeal zaman sabiti ikisinin arasında (yaklaşık geometrik ortalama <code>√(40 × 1000) = 200 µs</code>) olmalıdır. <code>R_top = 2.0 kΩ</code> için <code>τ = 2000 × 100 nF = 200 µs</code> olup hem taşıyıcı dalgacığını bastırır hem diyagonal kırpılmadan kaçınır."
  },
  {
    id: "L3-15",
    lab: "Lab 03",
    type: "scope",
    difficulty: "İleri",
    question: "Aşağıdaki AM osiloskop çıktısını (<code>CH1: 1 V/div</code>, <code>Timebase: 50 µs/div</code>), yatay imleç (cursor) okumalarını ve ızgara bölmelerini kullanarak bu AM işaretinin modülasyon indeksini (<code>m_a</code>), mesaj frekansını (<code>f_m</code>) ve taşıyıcı frekansını (<code>f_c</code>) sırasıyla hesaplayınız.",
    visual: {
      kind: "scope",
      caption: "Lab 03 — Osiloskop Ekranından m_a, f_m ve f_c Değerlerini Birlikte Okuma",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH1 (AM)", color: "#38bdf8", vPerDiv: 1, posDiv: 0, wave: { type: "am", Ac: 2.0, ma: 0.6, fm: 2000, fc: 40000 } }
      ],
      cursors: [
        { axis: "y", div: 3.2, label: "Cursor Y1: +3.2 div", color: "#22c55e" },
        { axis: "y", div: 0.8, label: "Cursor Y2: +0.8 div", color: "#f59e0b" }
      ]
    },
    options: [
      "m_a = 0.60, f_m = 2 kHz, f_c = 40 kHz",
      "m_a = 0.50, f_m = 2 kHz, f_c = 20 kHz",
      "m_a = 0.60, f_m = 4 kHz, f_c = 40 kHz",
      "m_a = 0.75, f_m = 2 kHz, f_c = 40 kHz",
      "m_a = 0.60, f_m = 2 kHz, f_c = 20 kHz"
    ],
    answer: 0,
    hint: "m_a = (3.2 − 0.8)/(3.2 + 0.8), T_m = 10 × 50 µs, T_c = 50 µs / 2.",
    explanation: "Modülasyon indeksi: <code>m_a = (3.2 − 0.8) / (3.2 + 0.8) = 2.4 / 4.0 = 0.60</code>.<br>Mesaj frekansı: <code>T_m = 10 div × 50 µs/div = 500 µs ⇒ f_m = 2 kHz</code>.<br>Taşıyıcı frekansı: <code>1 div = 50 µs</code> içine 2 periyot sığdığından <code>T_c = 25 µs ⇒ f_c = 40 kHz</code>."
  }
];
