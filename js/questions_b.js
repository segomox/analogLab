/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Soru Bankası Bölüm B (30 Soru)
 * Kapsam: Lab 04 (5), Lab 05 (11), Lab 06 (14)
 * ============================================================================ */

window.QUESTIONS_B = [
  /* ======================= LAB 04: FREKANS UZAYI / DSA (5) ======================= */
  {
    id: "L4-01",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Temel",
    question: "NI ELVIS II DSA ekranında (<code>Linear, RMS</code>) bir <strong>DSB-SC</strong> işaretinin spektrumu aşağıda verilmiştir. Yük direnci <code>R_L = 50 Ω</code> olduğuna göre, bu işaretin mesaj frekansı <code>f_m</code>, taşıyıcı frekansı <code>f_c</code>, bant genişliği <code>BW</code> ve toplam gücü <code>P_top</code> sırasıyla nedir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 Step 5 — DSB-SC İşareti DSA Spektrumu (R_L = 50 Ω)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH0 (Linear / RMS)",
      headerRight: "Span: 100 kHz (0–50 kHz Görünüm)",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 1.0,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 17, amp: 0.60, role: "sideband", label: "17 kHz\n0.60 Vrms" },
        { f: 20, amp: 0.02, role: "carrier", dashed: true, label: "20 kHz\n≈ 0.02 Vrms" },
        { f: 23, amp: 0.60, role: "sideband", label: "23 kHz\n0.60 Vrms" }
      ]
    },
    options: [
      "f_m = 6 kHz, f_c = 20 kHz, BW = 12 kHz, P_top = 14.4 mW",
      "f_m = 3 kHz, f_c = 20 kHz, BW = 6 kHz, P_top = 14.4 mW",
      "f_m = 3 kHz, f_c = 20 kHz, BW = 6 kHz, P_top = 7.2 mW",
      "f_m = 20 kHz, f_c = 3 kHz, BW = 6 kHz, P_top = 24.0 mW",
      "f_m = 3 kHz, f_c = 17 kHz, BW = 3 kHz, P_top = 14.4 mW"
    ],
    answer: 1,
    hint: "LSB = f_c − f_m = 17 kHz, USB = f_c + f_m = 23 kHz ve P(mW) = (V_rms² / R_L) × 1000.",
    explanation: "<code>f_c = (f_USB + f_LSB) / 2 = (23 + 17) / 2 = 20 kHz</code>.<br><code>f_m = (f_USB − f_LSB) / 2 = (23 − 17) / 2 = 3 kHz</code>.<br><code>BW = f_USB − f_LSB = 2 f_m = 6 kHz</code>.<br>Her bir yan bandın gücü <code>P_SB = (0.60² / 50) × 1000 = 7.2 mW</code> olduğundan toplam güç <code>P_top = 7.2 + 7.2 = 14.4 mW</code>'tır."
  },
  {
    id: "L4-03",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "İleri",
    question: "Aşağıdaki NI ELVIS II DSA ekranında bir AM işaretinin RMS gerilim spektrumu verilmiştir. Bu spektrumdan <strong>modülasyon indeksi <code>m_a</code></strong> ve bant genişliği <code>BW</code> kaç olarak bulunur?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 — DSA Spektrumundan AM Modülasyon İndeksi (m_a) ve BW Bulma",
      headerLeft: "NI ELVIS II DSA — Linear / RMS",
      headerRight: "Span: 100 kHz (0–60 kHz Görünüm)",
      fMin: 0,
      fMax: 60,
      xStep: 5,
      yMax: 0.80,
      ySteps: 4,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 25, amp: 0.18, role: "sideband", label: "25 kHz\n0.18 Vrms" },
        { f: 30, amp: 0.60, role: "carrier", label: "30 kHz\n0.60 Vrms" },
        { f: 35, amp: 0.18, role: "sideband", label: "35 kHz\n0.18 Vrms" }
      ]
    },
    options: [
      "m_a = 0.30, BW = 5 kHz",
      "m_a = 0.30, BW = 10 kHz",
      "m_a = 0.60, BW = 10 kHz",
      "m_a = 0.60, BW = 5 kHz",
      "m_a = 0.75, BW = 10 kHz"
    ],
    answer: 2,
    hint: "AM spektrumunda tek bir yan bandın RMS gerilimi V_SB = (m_a / 2) · V_c ilişkisini sağlar ve BW = f_USB − f_LSB.",
    explanation: "Tek tonlu AM'de her yan bandın RMS gerilimi taşıyıcı RMS geriliminin <code>m_a / 2</code> katıdır:<br><code>m_a = 2 × (V_SB / V_c) = 2 × (0.18 / 0.60) = 0.60</code> (%60 modülasyon).<br>Bant genişliği: <code>BW = 35 − 25 = 10 kHz</code> (<code>f_m = 5 kHz</code>)."
  },
  {
    id: "L4-04",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "İleri",
    question: "Lab 04 Section 2 (Step 8–10): Bir DSB-SC işareti Yerel Osilatör ile çarpıldıktan sonra <strong>LPF'den geçirilmeden önce</strong> NI ELVIS II DSA ile incelendiğinde aşağıdaki spektrum elde ediliyor. Bu DSA çıktısından orijinal mesaj frekansı <code>f_m</code>, taşıyıcı frekansı <code>f_c</code> ve <code>C1 = 100 nF</code> kondansatörlü harici RC LPF'de mesajı geçirip yüksek frekanslı tepeleri bastırmak için en uygun potansiyometre ayarı (<code>R_pot</code> ve <code>f_cut</code>) nedir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 Step 10 — DSB × LO (LPF Öncesi) DSA Frekans Spektrumu",
      headerLeft: "NI ELVIS II DSA — SCOPE CH0 (LPF Öncesi)",
      headerRight: "Span: 100 kHz (0–60 kHz Görünüm)",
      fMin: 0,
      fMax: 60,
      xStep: 5,
      yMax: 0.60,
      ySteps: 6,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 3, amp: 0.50, role: "message", label: "3 kHz\n0.50 Vrms" },
        { f: 37, amp: 0.25, role: "sideband", label: "37 kHz\n0.25 Vrms" },
        { f: 43, amp: 0.25, role: "sideband", label: "43 kHz\n0.25 Vrms" }
      ]
    },
    options: [
      "f_m = 3 kHz, f_c = 40 kHz; R_pot = 220 Ω (f_cut ≈ 7.23 kHz)",
      "f_m = 3 kHz, f_c = 20 kHz; R_pot = 220 Ω (f_cut ≈ 7.23 kHz)",
      "f_m = 3 kHz, f_c = 20 kHz; R_pot = 5.0 kΩ (f_cut ≈ 0.32 kHz)",
      "f_m = 3 kHz, f_c = 20 kHz; R_pot = 20 Ω (f_cut ≈ 79.6 kHz)",
      "f_m = 6 kHz, f_c = 20 kHz; R_pot = 220 Ω (f_cut ≈ 7.23 kHz)"
    ],
    answer: 1,
    hint: "DSB × LO spektrumunda tepeler f_m, 2f_c − f_m ve 2f_c + f_m konumlarındadır; LPF için f_m < f_cut ≪ 2f_c − f_m olmalıdır.",
    explanation: "Grafikteki alçak frekanslı tepe doğrudan mesaj frekansıdır: <code>f_m = 3 kHz</code>.<br>Yüksek frekanslı tepeler <code>2f_c − f_m = 37 kHz</code> ve <code>2f_c + f_m = 43 kHz</code> olduğundan <code>2f_c = (37 + 43)/2 = 40 kHz ⇒ f_c = 20 kHz</code> bulunur.<br><code>C1 = 100 nF</code> ile <code>R_pot = 220 Ω</code> seçildiğinde <code>f_cut = 1 / (2π · 220 · 100×10⁻⁹) ≈ 7.23 kHz</code> olur; bu değer <code>3 kHz &lt; 7.23 kHz ≪ 37 kHz</code> koşulunu ideal biçimde sağlar."
  },
  {
    id: "L4-05",
    lab: "Lab 04",
    type: "practice",
    difficulty: "Orta",
    question: "Lab 04 Step 11 sorusu: Bir <strong>AM</strong> işareti, DSB için kullanılan <strong>koherent demodülatör (çarpım + LPF)</strong> ile demodüle edilebilir mi? Frekans uzayı açısından doğru yorum hangisidir?",
    options: [
      "Hayır, çünkü AM'de taşıyıcı bileşeni bulunduğu için LPF çıkışı tamamen sıfırlanır.",
      "Evet; AM × LO çarpımı DC (0 Hz), mesaj (f_m) ve 2f_c, 2f_c ± f_m bileşenlerini üretir. LPF yüksek frekanslı 2f_c bileşenlerini atar, geriye DC ofsetli mesaj kalır (DC bir seri kondansatörle kolayca engellenebilir).",
      "Hayır, çünkü AM spektrumunda sadece tek yan bant vardır.",
      "Evet, ancak yalnızca m_a < 0.25 için çalışır.",
      "Hayır, çünkü LO ile çarpım mesaj frekansını 2f_m yapar."
    ],
    answer: 1,
    hint: "A_c(1 + m_a m(t)) cos²(ω_c t) = ½ A_c + ½ A_c m_a m(t) + [2f_c terimleri].",
    explanation: "Frekans uzayında <code>AM</code> spektrumunu <code>cos(2π f_c t)</code> ile çarpmak tüm spektrumu <code>±f_c</code> kaydırır: Taşıyıcı <code>0 Hz (DC)</code>'ye ve <code>2f_c</code>'ye, yan bantlar ise <code>f_m</code>'ye ve <code>2f_c ± f_m</code>'ye taşınır. LPF <code>2f_c</code> civarındaki terimleri temizler, çıkışta <strong>DC + ölçeklenmiş mesaj</strong> elde edilir."
  },
  {
    id: "L4-09",
    lab: "Lab 04",
    type: "practice",
    difficulty: "Temel",
    question: "Aynı anda NI ELVIS II üzerinde hem <code>Oscilloscope</code> hem de <code>Dynamic Signal Analyzer (DSA)</code> pencereleri açık ve çalışır durumda bırakılırsa laboratuvarda ne yaşanır?",
    options: [
      "İki araç sorunsuz biçimde paralel çalışır ve hız iki katına çıkar.",
      "Aynı analog-dijital örnekleme donanımını (Scope CH0/CH1) paylaştıkları için çakışma/hata oluşur veya DSA ölçüm alamaz; önce Oscilloscope durdurulup kapatılmalıdır.",
      "DSA otomatik olarak fonksiyon üretecini kapatır.",
      "Sinyalin frekansı iki kat yanlış ölçülür.",
      "Yalnızca CH0 çalışır, CH1 kapanır."
    ],
    answer: 1,
    hint: "Lab 06 rehberindeki DSA kullanım uyarısını hatırlayın.",
    explanation: "NI ELVIS II'de Oscilloscope ve DSA aynı ADC donanımını (Scope CH0/CH1) kullanır. Bu yüzden DSA'yı açmadan önce Oscilloscope uygulamasını durdurmak/kapatmak gerekir."
  },

  /* ======================= LAB 05: SSB MODÜLASYON & DEMODÜLASYON (11) ======================= */
  {
    id: "L5-01",
    lab: "Lab 05",
    type: "scope",
    difficulty: "Temel",
    question: "Aşağıdaki osiloskop çıktısında CH0'da <code>f_m = 5 kHz</code> mesaj, CH1'de ise <code>f_c = 20 kHz</code> taşıyıcı ile üretilmiş <strong>tek tonlu SSB (USB)</strong> işareti görülmektedir. CH1'deki SSB işaretinin zarfı neden tamamen düzdür ve frekansı kaç kHz'dir?",
    visual: {
      kind: "scope",
      caption: "Lab 05 Step 4 — CH0: Mesaj (5 kHz), CH1: SSB-USB İşareti",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj 5 kHz)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "sine", amp: 1.4, freq: 5000 } },
        { label: "CH1 (SSB-USB)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.8, wave: { type: "ssb", A: 1.4, fm: 5000, fc: 20000, sideband: "usb" } }
      ]
    },
    options: [
      "Tek tonlu SSB işareti 15 kHz'de tek bir sinüs dalgasıdır.",
      "Tek tonlu SSB (USB) işareti cos((ω_c + ω_m)t) = cos(2π·25 kHz·t) biçiminde yalnızca 25 kHz frekanslı tek bir saf sinüs dalgası olduğundan zarfı sabittir.",
      "SSB'de taşıyıcı çok büyük olduğu için zarf düz görünür.",
      "SSB aslında bir FM işareti olduğu için zarfı düzdür ve frekansı 20 kHz'dir.",
      "Tek tonlu SSB, 15 kHz ve 25 kHz'de iki sinüs içerir."
    ],
    answer: 1,
    hint: "cos(ω_m t)cos(ω_c t) − sin(ω_m t)sin(ω_c t) trigonometrik özdeşliği neye eşittir?",
    explanation: "Tek tonlu mesaj için <code>s_USB(t) = cos(ω_m t)cos(ω_c t) − sin(ω_m t)sin(ω_c t) = cos((ω_c + ω_m)t)</code>.<br>Yani tek tonlu SSB-USB, yalnızca <code>f_c + f_m = 20 + 5 = 25 kHz</code> frekanslı <strong>tek bir sinüs dalgasıdır</strong>; bu yüzden zaman uzayında zarfı tamamen düzdür."
  },
  {
    id: "L5-02",
    lab: "Lab 05",
    type: "calc",
    difficulty: "Temel",
    question: "Fazlama (faz kaydırma) yöntemiyle SSB üretiminde genel ifade <code>s_SSB(t) = m(t)cos(ω_c t) ∓ m̂(t)sin(ω_c t)</code> şeklindedir. Burada <code>m̂(t)</code> neyi temsil eder ve <strong>alt yan bant (LSB)</strong> elde etmek için aradaki işaret ne olmalıdır?",
    options: [
      "m̂(t) mesajın türevidir; LSB için (−) işareti seçilir.",
      "m̂(t) mesajın −90° faz kaydırılmış hali (Hilbert dönüşümü) olup LSB için (+) işareti seçilir.",
      "m̂(t) mesajın −90° faz kaydırılmış hali (Hilbert dönüşümü) olup LSB için (−) işareti seçilir.",
      "m̂(t) mesajın integralidir; LSB için (+) işareti seçilir.",
      "m̂(t) mesajın karesidir; işaret fark etmez."
    ],
    answer: 1,
    hint: "cos(a − b) = cos(a)cos(b) + sin(a)sin(b) özdeşliğini hatırlayın.",
    explanation: "<code>m̂(t)</code>, <code>m(t)</code>'nin <strong>Hilbert dönüşümüdür</strong> (tüm frekans bileşenlerini <code>−90°</code> kaydırır; ör. <code>cos → sin</code>).<br><code>cos(ω_c t)cos(ω_m t) + sin(ω_c t)sin(ω_m t) = cos((ω_c − ω_m)t)</code> olduğundan <strong>(+) işareti LSB</strong>, <strong>(−) işareti USB</strong> üretir."
  },
  {
    id: "L5-03",
    lab: "Lab 05",
    type: "spectrum",
    difficulty: "Temel",
    question: "Lab 05 Section 3'te NI ELVIS II DSA ile ölçülen bir SSB işaretinin spektrumu aşağıda verilmiştir (<code>R_L = 50 Ω</code>). Bu SSB işaretinin yan bant türü (<code>f_c = 20 kHz</code>), gücü (mW), bant genişliği (<code>BW</code>) ve verimi (<code>η</code>) nedir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 05 Step 9 — SSB İşareti DSA Spektrumu (f_c = 20 kHz, R_L = 50 Ω)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 50 kHz",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 1.5,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 20, amp: 0.02, role: "carrier", dashed: true, label: "20 kHz\n≈ 0.02 Vrms" },
        { f: 25, amp: 1.14, role: "sideband", label: "25 kHz\n1.14 Vrms" }
      ]
    },
    options: [
      "LSB, P = 26.0 mW, BW = 10 kHz, η = %50",
      "USB, P = 26.0 mW, BW = 5 kHz, η ≈ %100",
      "USB, P = 13.0 mW, BW = 5 kHz, η = %33.3",
      "USB, P = 26.0 mW, BW = 10 kHz, η ≈ %100",
      "LSB, P = 11.4 mW, BW = 5 kHz, η ≈ %100"
    ],
    answer: 1,
    hint: "25 kHz > 20 kHz olduğundan USB'dir. P = (1.14² / 50) × 1000 mW ve BW_SSB = f_m.",
    explanation: "Tepe <code>f_c + f_m = 25 kHz</code>'de olduğu için <strong>USB</strong>'dir ve <code>f_m = 5 kHz</code>'dir.<br>Güç: <code>P = (1.14² / 50) × 1000 ≈ 26.0 mW</code>.<br>Bant genişliği: <code>BW = f_m = 5 kHz</code> (AM ve DSB'nin yarısı!).<br>Taşıyıcı bastırıldığından verim: <code>η = P_SB / (0 + P_SB) ≈ %100</code>."
  },
  {
    id: "L5-06",
    lab: "Lab 05",
    type: "spectrum",
    difficulty: "İleri",
    question: "Fazlama yöntemiyle tek tonlu SSB-USB (<code>f_c = 20 kHz, f_m = 2 kHz</code>) üretilirken NI ELVIS II DSA ekranında aşağıdaki spektrum ölçülüyor. <code>18 kHz</code>'de ikinci bir tepenin belirmesinin fiziksel sebebi ve istenen yan bandın istenmeyen yan banda <strong>güç oranı (<code>P_USB / P_LSB</code>)</strong> nedir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 05 — Kusurlu SSB Üretimi NI ELVIS II DSA Ölçümü",
      headerLeft: "NI ELVIS II DSA — Linear / RMS",
      headerRight: "Span: 50 kHz (10–30 kHz Görünüm)",
      fMin: 10,
      fMax: 30,
      xStep: 2,
      yMax: 1.20,
      ySteps: 6,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 18, amp: 0.25, role: "warn", label: "18 kHz\n0.25 Vrms" },
        { f: 22, amp: 1.00, role: "sideband", label: "22 kHz\n1.00 Vrms" }
      ]
    },
    options: [
      "Taşıyıcı frekansı 2 kHz kaymıştır; güç oranı 4 kattır.",
      "Fazlama modülatörünün iki dikgen kolu (normal kol ve Hilbert kolu) arasında genlik/kazanç dengesizliği olduğundan alt yan bant (18 kHz) tamamen bastırılamamıştır; güç oranı P_USB / P_LSB = 16 kattır.",
      "İki kol arasında genlik dengesizliği vardır; güç oranı P_USB / P_LSB = 4 kattır.",
      "Hilbert filtresi DC bileşen eklemiştir; güç oranı 8 kattır.",
      "Yük direnci küçük seçildiği için alt yan bant oluşmuştur; güç oranı 16 kattır."
    ],
    answer: 1,
    hint: "a·cos(ω_m t)cos(ω_c t) − b·sin(ω_m t)sin(ω_c t) ifadesinde a ≠ b ise LSB yok olmaz; güç ise V_rms² ile orantılıdır!",
    explanation: "<code>a cos(ω_m t)cos(ω_c t) − b sin(ω_m t)sin(ω_c t) = ((a+b)/2) cos((ω_c+ω_m)t) + ((a−b)/2) cos((ω_c−ω_m)t)</code>.<br>İki kolun kazancı eşit (<code>a = b</code>) olmadığında <code>18 kHz</code> LSB tamamen yok edilemez ve sızar.<br>Güç <code>V_rms²</code> ile orantılı olduğundan: <code>P_USB / P_LSB = (1.00 / 0.25)² = 4² = 16</code> kat (ör. <code>50 Ω</code> yükte <code>20 mW</code> / <code>1.25 mW</code>)."
  },
  {
    id: "L5-07",
    lab: "Lab 05",
    type: "practice",
    difficulty: "Orta",
    question: "SSB koherent demodülasyonunda Yerel Osilatör (LO) frekansında <code>Δf = +200 Hz</code> kadar bir <strong>frekans hatası</strong> varsa, demodüle edilen konuşma/ses sinyalinde ne etki oluşur?",
    options: [
      "Sinyal tamamen sıfırlanır (quadrature null).",
      "Mesajın tüm frekans bileşenleri 200 Hz kayar; sesin harmonik oranları bozulup (yan banda göre kalınlaşarak veya tizleşerek) doğal olmayan ('Donald Duck' benzeri) bir tona dönüşür.",
      "Sadece genlik %10 azalır, ses tonu değişmez.",
      "Konuşma hızı iki katına çıkar.",
      "Hiçbir bozulma olmaz."
    ],
    answer: 1,
    hint: "USB (f_c + f_m) veya LSB (f_c − f_m) sinyalini (f_c + Δf) ile çarptığınızda fark frekansı ne olur?",
    explanation: "SSB'de LO frekans hatası <code>Δf</code>, geri kazanılan mesajın tüm frekans bileşenlerini sabit bir miktar (<code>f_m ∓ Δf</code>) kaydırır. Konuşma sesindeki temel frekans ile harmonikler arasındaki tam kat ilişkisi bozulduğu için karakteristik 'Donald Duck' ses bozulması meydana gelir."
  },
  {
    id: "L5-08",
    lab: "Lab 05",
    type: "practice",
    difficulty: "İleri",
    question: "DSB-SC ve SSB koherent demodülasyonunda Yerel Osilatör <strong>faz hatası (<code>φ = π/2</code>)</strong> karşılaştırıldığında hangi fark ortaya çıkar?",
    options: [
      "Her ikisinde de çıkış tamamen sıfırlanır.",
      "DSB-SC'de çıkış cos(π/2)=0 ile tamamen sıfırlanırken, SSB'de çıkış m̂(t) (Hilbert dönüşümü / 90° faz kaymış mesaj) olur; genlik sıfırlanmaz ve insan kulağı faz kaymasına az duyarlı olduğundan ses anlaşılabilir kalır.",
      "SSB'de çıkış sıfırlanır, DSB-SC'de sıfırlanmaz.",
      "Her ikisinde de frekans iki katına çıkar.",
      "SSB'de çıkış DC'ye dönüşür."
    ],
    answer: 1,
    hint: "SSB demodülasyonunda faz hatası φ için çıkış m(t)cos(φ) ± m̂(t)sin(φ) şeklindedir.",
    explanation: "SSB'de LO faz hatası <code>φ</code> için demodüle çıkış <code>m(t)cos(φ) ± m̂(t)sin(φ)</code>'dir. <code>φ = π/2</code> olduğunda çıkış sıfırlanmaz, <code>±m̂(t)</code> olur (sadece faz bozulması oluşur, güç korunur). DSB-SC'de ise <code>m(t)cos(π/2) = 0</code> olduğundan sinyal tamamen kaybolur."
  },
  {
    id: "L5-09",
    lab: "Lab 05",
    type: "scope",
    difficulty: "İleri",
    question: "Lab 05 Section 1 & 2: Aşağıdaki osiloskop çıktısında (<code>Timebase = 50 µs/div</code>) <code>CH0</code> mesaj işaretini, <code>CH1</code> ise <code>f_c = 24 kHz</code> taşıyıcı ile üretilmiş tek tonlu <strong>SSB</strong> işaretini göstermektedir. Izgara bölmelerinden <code>f_m</code> ve <code>f_SSB</code> frekanslarını okuyarak üretilen yan bant türünü, SSB bant genişliğini (<code>BW</code>) ve koherent demodülatör çıkışındaki <code>C1 = 100 nF</code> kondansatörlü RC LPF için en uygun potansiyometre ayarını belirleyiniz.",
    visual: {
      kind: "scope",
      caption: "Lab 05 Step 4 & Step 6 — Osiloskoptan SSB Yan Bant Tespiti ve Demodülatör RC LPF Seçimi",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH0 (Mesaj m(t))", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "sine", amp: 1.3, freq: 4000 } },
        { label: "CH1 (SSB İşareti)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.8, wave: { type: "ssb", A: 1.3, fm: 4000, fc: 24000, sideband: "lsb" } }
      ]
    },
    options: [
      "USB (28 kHz), BW = 4 kHz; R_pot = 250 Ω (f_cut ≈ 6.37 kHz)",
      "LSB (20 kHz), BW = 4 kHz; R_pot = 250 Ω (f_cut ≈ 6.37 kHz)",
      "LSB (20 kHz), BW = 8 kHz; R_pot = 250 Ω (f_cut ≈ 6.37 kHz)",
      "LSB (20 kHz), BW = 4 kHz; R_pot = 10 kΩ (f_cut ≈ 0.16 kHz)",
      "USB (20 kHz), BW = 4 kHz; R_pot = 10 Ω (f_cut ≈ 159 kHz)"
    ],
    answer: 1,
    hint: "CH0'da 1 tam mesaj periyodu 5 div (250 µs), CH1'de ise 1 tam SSB periyodu tam 1 div (50 µs) sürmektedir!",
    explanation: "CH0 mesaj periyodu: <code>T_m = 5 div × 50 µs/div = 250 µs ⇒ f_m = 4 kHz</code>.<br>CH1 SSB periyodu: <code>T_SSB = 1 div × 50 µs/div = 50 µs ⇒ f_SSB = 20 kHz</code>.<br>Taşıyıcı <code>f_c = 24 kHz</code> olduğundan <code>20 kHz = f_c − f_m</code> yani üretilen yan bant <strong>LSB</strong>'dir ve <code>BW = f_m = 4 kHz</code>'dir.<br>Koherent çarpım sonrası <code>4 kHz</code> mesaj ve <code>24 + 20 = 44 kHz</code> yüksek frekans bileşeni oluşur; <code>C1 = 100 nF</code> ile <code>R_pot = 250 Ω</code> seçildiğinde <code>f_cut ≈ 6.37 kHz</code> (<code>4 kHz &lt; 6.37 kHz ≪ 44 kHz</code>) ideal süzme sağlar."
  },
  {
    id: "L5-11",
    lab: "Lab 05",
    type: "practice",
    difficulty: "Temel",
    question: "Aynı mesaj işareti (bant genişliği <code>W</code>) için AM, DSB-SC ve SSB sistemleri bant genişliği ve güç verimi açısından karşılaştırıldığında aşağıdakilerden hangisi doğrudur?",
    options: [
      "AM: BW=W, η≤%33; DSB: BW=2W, η=%100; SSB: BW=2W, η=%100",
      "AM: BW=2W, η≤%33.3; DSB-SC: BW=2W, η=%100; SSB: BW=W, η=%100",
      "AM: BW=2W, η=%100; DSB-SC: BW=W, η=%50; SSB: BW=W, η≤%33.3",
      "Üçünün de bant genişliği 2W ve verimi %100'dür",
      "SSB'nin bant genişliği 2W, verimi %50'dir"
    ],
    answer: 1,
    hint: "SSB hem taşıyıcıyı hem de ikinci yan bandı bastırır.",
    explanation: "AM ve DSB-SC iki yan bant ilettiği için <code>BW = 2W</code> harcar; SSB yalnızca tek yan bant ilettiği için <strong>BW = W</strong> ile bant genişliğinden %50 tasarruf eder. Taşıyıcı bastırıldığı için hem DSB-SC hem SSB teorik olarak <strong>%100</strong> güç verimine ulaşır."
  },

  /* ======================= LAB 06: FM MODÜLASYON & ZCD DEMODÜLASYON (14) ======================= */
  {
    id: "L6-01",
    lab: "Lab 06",
    type: "scope",
    difficulty: "Temel",
    question: "Aşağıdaki osiloskop çıktısında (Lab 06 Step 4) CH0 mesaj işaretini, CH1 ise FM modüleli işareti göstermektedir. FM işaretinde taşıyıcı frekansının neden ve nasıl değiştiğini en doğru açıklayan seçenek hangisidir?",
    visual: {
      kind: "scope",
      caption: "Lab 06 Step 4 — CH0: Mesaj m(t) (2 kHz), CH1: FM s(t) (f_c = 25 kHz, β = 5)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "sine", amp: 1.4, freq: 2000 } },
        { label: "CH1 (FM)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.8, wave: { type: "fm", Ac: 1.4, fm: 2000, fc: 25000, beta: 5 } }
      ]
    },
    options: [
      "FM'de taşıyıcı genliği mesajla değişir, frekans sabit kalır.",
      "Taşıyıcı genliği sabit kalırken anlık frekans f_i(t) = f_c + k_f m(t) biçiminde mesajın anlık genliğiyle doğrusal değişir: mesaj tepedeyken dalga en sık (f_c + Δf), dipteyken en seyrektir (f_c − Δf).",
      "Mesaj tepedeyken FM dalgası en seyrek, sıfır geçişinde en sıktır.",
      "FM dalgasında mesajın sıfır geçişlerinde 180° faz terslenmesi olur.",
      "Taşıyıcı frekansı yalnızca mesajın frekansına göre artar, mesaj genliğinden bağımsızdır."
    ],
    answer: 1,
    hint: "Lab 06 Step 5 sorusu: 'Why does the frequency of the carrier change?'",
    explanation: "FM'de <code>f_i(t) = f_c + Δf cos(2π f_m t)</code> ilişkisi geçerlidir. Taşıyıcı zarfı tamamen sabit kalır; mesaj tepeye çıktığında anlık frekans maksimuma (<code>f_c + Δf</code> — sıkışma), dibe indiğinde minimuma (<code>f_c − Δf</code> — seyrelme) ulaşır."
  },
  {
    id: "L6-02",
    lab: "Lab 06",
    type: "calc",
    difficulty: "Temel",
    question: "Lab 06'da <code>f_m = 2 kHz</code>, <code>f_c = 25 kHz</code> ve FM modülasyon indeksi <code>β = 5</code> olarak ayarlanıyor. Maksimum frekans sapması (<code>Δf</code>), anlık frekansın salınım aralığı ve <strong>Carson Kuralı</strong>'na göre yaklaşık bant genişliği (<code>BW</code>) nedir?",
    options: [
      "Δf = 10 kHz, aralık 15–35 kHz, BW = 24 kHz",
      "Δf = 5 kHz, aralık 20–30 kHz, BW = 14 kHz",
      "Δf = 10 kHz, aralık 15–35 kHz, BW = 20 kHz",
      "Δf = 2.5 kHz, aralık 22.5–27.5 kHz, BW = 12 kHz",
      "Δf = 10 kHz, aralık 25–35 kHz, BW = 4 kHz"
    ],
    answer: 0,
    hint: "Δf = β · f_m ve Carson kuralı BW ≈ 2(β + 1) f_m = 2(Δf + f_m).",
    explanation: "<code>Δf = β · f_m = 5 × 2 kHz = 10 kHz</code>.<br>Anlık frekans aralığı: <code>f_c ± Δf = 25 ± 10 = 15 kHz – 35 kHz</code>.<br>Carson bant genişliği: <code>BW ≈ 2(β + 1) f_m = 2(5 + 1)(2 kHz) = 24 kHz</code>."
  },
  {
    id: "L6-03",
    lab: "Lab 06",
    type: "spectrum",
    difficulty: "Orta",
    question: "Lab 06 Section 2'de NI ELVIS II DSA ile incelenen bir FM işaretinin Bessel spektrumu aşağıda verilmiştir (<code>f_c = 25 kHz, f_m = 2 kHz</code>). DSA ekranında <code>25 kHz</code> taşıyıcı tepesinin neredeyse <strong>sıfıra yakın</strong> görünmesinin sebebi nedir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 06 — Taşıyıcı Sönümlenmesi (Carrier Null) Gözlenen FM Spektrumu",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 50 kHz (f_c = 25 kHz, f_m = 2 kHz)",
      fMin: 11,
      fMax: 39,
      xStep: 2,
      yMax: 0.75,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 17, amp: 0.07, role: "sideband", label: "17" },
        { f: 19, amp: 0.23, role: "sideband", label: "19" },
        { f: 21, amp: 0.49, role: "sideband", label: "21" },
        { f: 23, amp: 0.59, role: "sideband", label: "23" },
        { f: 25, amp: 0.01, role: "carrier", dashed: true, label: "25 kHz\n≈ 0.01 Vrms" },
        { f: 27, amp: 0.59, role: "sideband", label: "27" },
        { f: 29, amp: 0.49, role: "sideband", label: "29" },
        { f: 31, amp: 0.23, role: "sideband", label: "31" },
        { f: 33, amp: 0.07, role: "sideband", label: "33" }
      ]
    },
    options: [
      "Devre yanlışlıkla DSB-SC moduna geçmiştir.",
      "β ≈ 2.405 (veya 5.52) değerinde 0. dereceden Bessel fonksiyonu J_0(β) = 0 olduğundan taşıyıcı bileşeni sönümlenir ve tüm güç yan bantlara dağılır.",
      "DSA'nın frekans aralığı 25 kHz'i ölçememektedir.",
      "FM'de taşıyıcı her zaman sıfırdır.",
      "Yük direnci R_L çok büyük seçilmiştir."
    ],
    answer: 1,
    hint: "FM spektrumunda n. bileşenin genliği A_c · |J_n(β)| ile orantılıdır.",
    explanation: "FM spektrumu <code>A_c ∑ J_n(β) cos(2π(f_c + n f_m)t)</code> şeklindedir. <code>β ≈ 2.405</code> (ilk sıfır noktası) veya <code>β ≈ 5.52</code> değerlerinde <code>J_0(β) ≈ 0</code> olur; bu nedenle <code>f_c</code> taşıyıcı tepesi kaybolur ve tüm güç yan bantlara aktarılır."
  },
  {
    id: "L6-04",
    lab: "Lab 06",
    type: "calc",
    difficulty: "Orta",
    question: "Modüle edilmemiş taşıyıcının RMS gerilimi <code>1.14 Vrms</code> ve yük direnci <code>R_L = 50 Ω</code> iken FM modülasyon indeksi <code>β = 1</code>'den <code>β = 5</code>'e çıkarılıyor. FM işaretinin <strong>toplam gücü (<code>P_total</code>)</strong> nasıl değişir?",
    options: [
      "β = 5 iken toplam güç 5 katına çıkar.",
      "β = 5 iken toplam güç 25 katına çıkar.",
      "Değişmez; Bessel özdeşliği ∑J_n²(β) = 1 gereği toplam güç her β için sabit ve ≈ 26.0 mW'tır.",
      "β arttıkça taşıyıcı küçüldüğü için toplam güç azalır.",
      "Toplam güç Carson bant genişliğiyle doğru orantılı artar."
    ],
    answer: 2,
    hint: "Lab 06 ön tartışma metni: AM'nin aksine FM'de toplam güç β'ya bağlı mıdır?",
    explanation: "FM işaretinin zarfı sabit olduğundan toplam güç <code>β</code>'dan bağımsız olarak <strong>sabit</strong> kalır (<code>∑ J_n²(β) = 1</code>):<br><code>P_total = (1.14² / 50) × 1000 ≈ 26.0 mW</code>. <code>β</code> arttıkça güç sadece daha fazla sayıda yan banda paylaştırılır."
  },
  {
    id: "L6-05",
    lab: "Lab 06",
    type: "practice",
    difficulty: "Temel",
    question: "FM haberleşme sistemlerinin iletim kanalındaki elektriksel gürültüye karşı AM, DSB-SC ve SSB'ye kıyasla neden daha dayanıklı olduğunu açıklayan doğru ifade hangisidir?",
    options: [
      "FM'in bant genişliği her zaman SSB'den daha dardır.",
      "Kanal gürültüsü esasen sinyalin genliğini bozar; AM/DSB/SSB demodülatörleri genlik değişimine duyarlı iken FM bilgiyi frekans değişiminde taşır ve demodülatör (ör. karşılaştırıcı/sınırlayıcı) genlik değişimlerini kırparak frekansa odaklanır.",
      "FM sinyalleri hiç gürültü kapmaz.",
      "FM'de taşıyıcı frekansı her zaman 0 Hz'dir.",
      "FM yalnızca fiber optik kabloda çalışır."
    ],
    answer: 1,
    hint: "Deney 11 ön tartışma metninin ilk iki paragrafını hatırlayın.",
    explanation: "Elektriksel gürültü sinyalin genliğine eklenir. AM/DSB/SSB bilgiyi genlikte taşıdığı için doğrudan etkilenir; FM ise bilgiyi frekansta taşır ve alıcı girişindeki karşılaştırıcı/sınırlayıcı genlik dalgalanmalarını bastırdığı için gürültüye karşı çok daha dayanıklıdır."
  },
  {
    id: "L6-07",
    lab: "Lab 06",
    type: "practice",
    difficulty: "Orta",
    question: "Lab 06 Step 12 sorusu: ZCD çıkışındaki işaret/boşluk oranı (mark-space ratio) arttığında, ardından gelen ayarlanabilir Alçak Geçiren Filtrenin (LPF) çıkış gerilimi neden yükselir?",
    visual: {
      kind: "circuit",
      caption: "Lab 06 Figure 1 — Sıfır Geçiş Dedektörü (ZCD) ile FM Demodülasyonu Blok Diyagramı",
      schematic: "zcd_block"
    },
    options: [
      "LPF direnç değeri kendiliğinden artar.",
      "Darbe treninin yüksek frekanslı harmonikleri LPF tarafından bastırılır ve yalnızca ortalama (DC) bileşen geçer; mark-space oranı (ve görev döngüsü D) arttıkça darbe treni yüksek seviyede (V_high) daha fazla zaman geçirdiği için ortalama gerilim V_avg = V_high · D yükselir.",
      "LPF darbe genişliğini iki katına çıkarır.",
      "Mark-space oranı arttığında darbe genliği 3.3 V'tan 6.6 V'a çıkar.",
      "LPF yalnızca negatif darbeleri geçirir."
    ],
    answer: 1,
    hint: "Dikdörtgen darbe treninin ortalama (DC) değeri V_avg = V_high · T_mark / (T_mark + T_space) şeklindedir.",
    explanation: "Bir darbe dizisi yüksek frekanslı harmonikler ile görev döngüsüne bağlı bir ortalama (DC/alçak frekans) gerilimden oluşur: <code>V_avg = V_high · D</code>. LPF yüksek frekansları süzüp bu ortalamayı geçirdiğinden, mark-space oranı arttıkça <strong>LPF çıkış gerilimi yükselir</strong> ve böylece mesaj <code>m(t)</code> geri kazanılır."
  },
  {
    id: "L6-09",
    lab: "Lab 06",
    type: "calc",
    difficulty: "İleri",
    question: "Lab 06 Step 9–10'da önerilen malzemelerle (<code>2×100 nF</code>, <code>1×10 kΩ pot</code>, <code>2×10 kΩ direnç</code>) kurulan 2. dereceden kademeli pasif RC LPF devresinde paralel iki 10 kΩ direnç <code>R_eq = 5 kΩ</code> oluşturuyor. Potansiyometre <code>R_pot = 500 Ω</code> ölçüldüğünde bu 2. dereceden LPF'nin karakteristik kesim frekansı <code>f_c</code> yaklaşık kaç kHz'dir?",
    visual: {
      kind: "circuit",
      caption: "Lab 06 Step 9 — ZCD Çıkışı İçin 2. Dereceden Kademeli Pasif RC LPF",
      schematic: "fm_lpf_2nd",
      params: { Rpot: "RV1 = 500 Ω", Req: "R1∥R2 = 5 kΩ", C1: "C1 = 100 nF", C2: "C2 = 100 nF" }
    },
    options: ["0.32 kHz", "1.01 kHz", "2.02 kHz", "3.18 kHz", "6.37 kHz"],
    answer: 1,
    hint: "f_c = 1 / (2π √(R_pot · R_eq · C1 · C2)) formülünü kullanın.",
    explanation: "<code>f_c = 1 / (2π √(500 · 5000 · 100×10⁻⁹ · 100×10⁻⁹)) = 1 / (2π · 1.581×10⁻⁴) ≈ 1007 Hz ≈ 1.01 kHz</code>.<br>2. dereceden yapı −40 dB/dek eğimle 15–35 kHz'lik ZCD darbe bileşenlerini 1. dereceden LPF'ye göre çok daha pürüzsüz bastırır."
  },
  {
    id: "L6-10",
    lab: "Lab 06",
    type: "practice",
    difficulty: "Temel",
    question: "Lab 06 (ve Lab 02, 03, 05) deneylerinde en temiz demodüle sinyali bulduktan sonra potansiyometrenin direnç değerini (<code>Ω</code>) multimetre ile ölçerken <strong>mutlaka</strong> yapılması gereken laboratuvar pratiği nedir?",
    options: [
      "Devreye enerji verili durumdayken ve kablolar takılıyken doğrudan ölçmek",
      "Potansiyometreyi devreden ayırarak (en azından bir ucunu sökerek) enerjisiz halde ohm kademesinde ölçmek; aksi halde STM32 pin empedansı ve paralel devre elemanları hatalı ölçüm verir.",
      "Multimetreyi amper kademesine alıp ölçmek",
      "Ölçmeden önce potansiyometreyi sıfırlamak",
      "Osiloskop probuyla direnç ölçmek"
    ],
    answer: 1,
    hint: "Devreye bağlı bir direncin üzerinden multimetre test akımı geçerken başka hangi paralel yollar akım çeker?",
    explanation: "Ohmmetre ölçümü devreye küçük bir test akımı/gerilimi uygular. Potansiyometre breadboard'da ve mikrodenetleyiciye bağlıyken ölçüm yapılırsa paralel kollar ve MCU pin koruma diyotları ölçümü tamamen bozar. Potansiyometrenin en az bir ucu devreden ayrılıp (enerjisiz) ölçülmelidir."
  },
  {
    id: "L6-11",
    lab: "Lab 06",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki dalga şekillerinde görüldüğü üzere, ZCD FM demodülatörünün girişindeki <strong>Karşılaştırıcı (Comparator)</strong> bloğunun temel görevi nedir?",
    visual: {
      kind: "scope",
      caption: "Lab 06 Figure 1 — Sinüzoidal FM Girişi (CH0) ve Karşılaştırıcı Kare Dalga Çıkışı (CH1)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (FM Giriş)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "fm", Ac: 1.3, fm: 2000, fc: 18000, beta: 4 } },
        { label: "CH1 (Karşılaştırıcı)", color: "#f43f5e", vPerDiv: 1.5, posDiv: -2.0, wave: { type: "comparator_fm", Vhigh: 3.3, fm: 2000, fc: 18000, beta: 4 } }
      ]
    },
    options: [
      "FM sinyalinin frekansını yarıya indirmek",
      "Gelen sinüzoidal (ve gürültüyle genliği bozulmuş olabilen) FM sinyalini aşırı kırparak sabit genlikli (0–3.3 V) kare dalgaya çevirmek ve ZCD için temiz sıfır geçiş kenarları üretmek",
      "FM sinyalini AM sinyaline dönüştürmek",
      "Yüksek frekanslı harmonikleri süzüp doğrudan mesajı çıkarmak",
      "Taşıyıcıyla aynı frekansta yerel osilatör üretmek"
    ],
    answer: 1,
    hint: "Lab 06 Figure 1'deki ilk blok: FM sinyali → [Karşılaştırıcı] → [ZCD].",
    explanation: "Karşılaştırıcı, FM sinyalini aşırı kırparak sabit genlikli temiz bir kare dalgaya dönüştürür. Bu işlem hem genlikteki kanal gürültüsünü temizler (sınırlayıcı etki) hem de ZCD'nin her yükselen sıfır geçişi güvenilir biçimde tetiklemesini sağlar."
  },
  {
    id: "L6-13",
    lab: "Lab 06",
    type: "scope",
    difficulty: "İleri",
    question: "Aşağıdaki FM osiloskop ekranında (<code>Timebase = 100 µs/div</code>) <code>CH0</code> mesaj işaretini, <code>CH1</code> ise FM modüleli işareti göstermektedir. Ekrandaki ızgaradan mesaj periyodunu (<code>T_m</code>) ve imleçlerle işaretlenen en kısa/en uzun taşıyıcı periyotlarını (<code>Δt₁ = T_min</code>, <code>Δt₂ = T_max</code>) okuyarak merkez taşıyıcı frekansı <code>f_c</code>, maksimum frekans sapması <code>Δf</code> ve FM modülasyon indeksi <code>β</code> değerlerini hesaplayınız.",
    visual: {
      kind: "scope",
      caption: "Lab 06 — FM Osiloskop Ekranından T_min, T_max ve T_m Okuyarak f_c, Δf ve β Hesaplama",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.1, wave: { type: "sine", amp: 1.3, freq: 1000, phase: -Math.PI / 2 } },
        { label: "CH1 (FM)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.6, wave: { type: "fm", Ac: 1.3, fm: 1000, fc: 15000, beta: 5, phaseM: -Math.PI / 2, phaseC: Math.PI / 2 } }
      ],
      cursors: [
        { axis: "span", div1: 2.25, div2: 2.75, topDiv: -0.3, yDiv: -3.2, label: "Δt₁ = 0.50 div", color: "#22c55e" },
        { axis: "span", div1: 7.00, div2: 8.00, topDiv: -0.3, yDiv: -3.2, label: "Δt₂ = 1.00 div", color: "#f59e0b" }
      ]
    },
    options: [
      "f_c = 15 kHz, Δf = 5 kHz, β = 5",
      "f_c = 15 kHz, Δf = 10 kHz, β = 10",
      "f_c = 20 kHz, Δf = 5 kHz, β = 5",
      "f_c = 15 kHz, Δf = 5 kHz, β = 2.5",
      "f_c = 30 kHz, Δf = 10 kHz, β = 5"
    ],
    answer: 0,
    hint: "CH0 mesajının 1 tam periyodu 10 div sürmektedir. T_min = 0.50 div × 100 µs/div, T_max = 1.00 div × 100 µs/div.",
    explanation: "CH0'dan mesajın 1 tam periyodu <code>T_m = 10 div × 100 µs/div = 1000 µs = 1 ms ⇒ f_m = 1 kHz</code> okunur.<br>En sık bölgede <code>T_min = 0.50 div × 100 µs/div = 50 µs ⇒ f_max = 1 / 50 µs = 20 kHz</code>.<br>En seyrek bölgede <code>T_max = 1.00 div × 100 µs/div = 100 µs ⇒ f_min = 1 / 100 µs = 10 kHz</code>.<br>Merkez taşıyıcı: <code>f_c = (20 + 10) / 2 = 15 kHz</code>; frekans sapması: <code>Δf = (20 − 10) / 2 = 5 kHz</code>.<br>Modülasyon indeksi: <code>β = Δf / f_m = 5 kHz / 1 kHz = 5</code>."
  },
  {
    id: "L6-15",
    lab: "Lab 06",
    type: "scope",
    difficulty: "İleri",
    question: "Lab 06 ZCD çıkışı osiloskopta (<code>Timebase = 50 µs/div</code>, <code>CH1: 1.5 V/div</code>) incelenirken sabit darbe genişliği (<code>T_mark</code>) ile en sık ve en seyrek bölgelerdeki darbe periyotları (<code>T_min</code>, <code>T_max</code>) imleçlerle aşağıda gösterilmiştir. Bu osiloskop okumalarından maksimum ve minimum görev döngülerini (<code>D_max, D_min</code>) ve FM frekans sapmasını (<code>Δf</code>) hesaplayınız.",
    visual: {
      kind: "scope",
      caption: "Lab 06 — ZCD Darbe Treninden Görev Döngüsü (D_max, D_min) ve Δf Hesabı",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH1 (ZCD Darbe Treni)", color: "#22c55e", vPerDiv: 1.5, posDiv: -1.6, wave: { type: "zcd_pulses", Vhigh: 3.3, fm: 2000, fc: 30000, beta: 5, phaseM: -Math.PI / 2, pulseWidthUs: 10 } }
      ],
      cursors: [
        { axis: "span", div1: 2.50, div2: 2.70, topDiv: 0.7, yDiv: 1.7, label: "T_mark = 0.20 div", color: "#38bdf8" },
        { axis: "span", div1: 2.50, div2: 3.00, topDiv: -1.6, yDiv: -3.1, label: "T_min = 0.50 div", color: "#22c55e" },
        { axis: "span", div1: 7.00, div2: 8.00, topDiv: -1.6, yDiv: -3.1, label: "T_max = 1.00 div", color: "#f59e0b" }
      ]
    },
    options: [
      "D_max = %40, D_min = %20, Δf = 10 kHz",
      "D_max = %50, D_min = %25, Δf = 10 kHz",
      "D_max = %40, D_min = %20, Δf = 20 kHz",
      "D_max = %20, D_min = %40, Δf = 10 kHz",
      "D_max = %40, D_min = %10, Δf = 15 kHz"
    ],
    answer: 0,
    hint: "D = T_mark / T_i oranını doğrudan div üzerinden bulabilirsiniz; Δf için T_min ve T_max değerlerini Timebase = 50 µs/div ile çarpıp f_max ve f_min hesaplayın.",
    explanation: "Ekrandan <code>T_mark = 0.20 div × 50 µs/div = 10 µs</code>, <code>T_min = 0.50 div = 25 µs</code>, <code>T_max = 1.00 div = 50 µs</code> okunur.<br><code>D_max = 0.20 / 0.50 = 0.40 (%40)</code> ve <code>D_min = 0.20 / 1.00 = 0.20 (%20)</code>.<br>Anlık uç frekanslar <code>f_max = 1 / 25 µs = 40 kHz</code>, <code>f_min = 1 / 50 µs = 20 kHz</code> olduğundan <code>Δf = (40 − 20) / 2 = 10 kHz</code>."
  },

  /* ---------------- LAB 05 EK SORULAR (Föy + Deney 10 Ön Tartışması + Simulink Ödevi) ---------------- */
  {
    id: "L5-16",
    lab: "Lab 05",
    type: "spectrum",
    difficulty: "Orta",
    question: "Lab 05 Simulink ödevi Part B (filtre yöntemi): <code>100 Hz</code> mesaj, <code>1000 Hz</code> taşıyıcı ile çarpılarak aşağıda spektrumu verilen <strong>DSB1(t)</strong> işareti üretiliyor. Bu işaretten <strong>üst yan bandı (USB)</strong> seçip SSB1(t) elde edecek Bant Geçiren Filtrenin geçiş bandı ne olmalıdır ve neden?",
    visual: {
      kind: "spectrum",
      caption: "Lab 05 Part B — Filtre Yönteminde BPF Öncesi DSB1(t) Spektrumu",
      headerLeft: "Spectrum Analyzer — DSB1(t)",
      headerRight: "f_m = 100 Hz, f_c1 = 1000 Hz",
      fMin: 600,
      fMax: 1400,
      xStep: 100,
      yMax: 0.50,
      ySteps: 5,
      xUnit: "Hz",
      yUnit: "Vrms",
      peaks: [
        { f: 900, amp: 0.35, role: "sideband", label: "900 Hz\nLSB" },
        { f: 1100, amp: 0.35, role: "sideband", label: "1100 Hz\nUSB" }
      ]
    },
    options: [
      "800–1200 Hz; iki yan bant da geçmelidir.",
      "0–1000 Hz; mesaj alçak frekanstadır.",
      "1000–1200 Hz; 1100 Hz'i geçirirken 900 Hz'i dışarıda bırakır.",
      "800–1000 Hz; 900 Hz'i geçirirken 1100 Hz'i dışarıda bırakır.",
      "50–150 Hz; yalnızca mesaj frekansı geçmelidir."
    ],
    answer: 2,
    hint: "USB = f_c + f_m. BPF'nin alt sınırı iki yan bandın arasına (taşıyıcı frekansına) yerleştirilmelidir.",
    explanation: "DSB1'in yan bantları <code>1000 − 100 = 900 Hz</code> (LSB) ve <code>1000 + 100 = 1100 Hz</code> (USB)'dir. USB'yi seçmek için BPF'nin alt sınırı 900 Hz ile 1100 Hz'in arasında kalmalı, geçiş bandı 1100 Hz'i içermelidir: <strong>1000–1200 Hz</strong>.<br><code>800–1000 Hz</code> seçilirse LSB elde edilir; <code>800–1200 Hz</code> seçilirse işaret DSB-SC olarak kalır. Yan bantlar arasında yalnızca <code>2 f_m = 200 Hz</code> bulunduğundan filtre keskin olmalıdır."
  },
  {
    id: "L5-21",
    lab: "Lab 05",
    type: "scope",
    difficulty: "İleri",
    question: "Lab 05 Step 11: Aşağıdaki osiloskop çıktısında (<code>0.5 V/div</code>, <code>Timebase = 20 µs/div</code>) <code>CH0</code> orijinal <code>5 kHz</code> mesajı, <code>CH1</code> ise SSB demodülatörünün <strong>gerçek RC LPF</strong> (<code>R_pot = 200 Ω</code>, <code>C1 = 100 nF</code>, <code>f_cut ≈ 7.96 kHz</code>) çıkışını (DC ofsetleri çıkarılmış olarak) göstermektedir. CH1 genliğinin CH0'ın yarısından da küçük ve gecikmeli olmasını matematiksel olarak açıklayan ifade nedir?",
    visual: {
      kind: "scope",
      caption: "Lab 05 Step 11 — CH0: Orijinal Mesaj, CH1: LPF Çıkışındaki Geri Kazanılmış Mesaj",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 20e-6,
      timePerDivLabel: "20 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 0.5, posDiv: 0, wave: { type: "sine", amp: 1.6, freq: 5000 } },
        { label: "CH1 (LPF Çıkışı)", color: "#22c55e", vPerDiv: 0.5, posDiv: 0, wave: { type: "sine", amp: 0.678, freq: 5000, phase: -0.561 } }
      ]
    },
    options: [
      "Çarpım 1/4, LPF 0.17 çarpanı getirir; toplam ≈ 0.04 ve faz −80°'dir.",
      "Yalnızca LPF etkilidir; genlik 0.85 katına iner, faz değişmez.",
      "Taşıyıcı ile LO frekansları farklı olduğundan genlik her periyotta azalır.",
      "Çarpım ½, LPF |H(5 kHz)| ≈ 0.85 çarpanı getirir; toplam ≈ 0.42 ve faz ≈ −32°'dir.",
      "Çarpım ½, LPF ½ çarpanı getirir; toplam 0.25 ve faz −45°'dir."
    ],
    answer: 3,
    hint: "y(t) = ½ m(t) ideal sonucuna, 1. dereceden RC filtrenin |H(f_m)| ve −arctan(f_m/f_cut) etkilerini ekleyin.",
    explanation: "<code>cos((ω_c + ω_m)t) cos(ω_c t) = ½ cos(ω_m t) + ½ cos((2ω_c + ω_m)t)</code> ⇒ ideal çıkış <code>½ m(t)</code>.<br>RC LPF ayrıca <code>|H(5 kHz)| = 1/√(1 + (5/7.96)²) ≈ 0.85</code> zayıflama ve <code>−arctan(5/7.96) ≈ −32°</code> faz ekler.<br>Toplam çarpan <code>0.5 × 0.85 ≈ 0.42</code>: ekranda CH0 tepe ≈ <code>3.2 div (1.6 V)</code>, CH1 tepe ≈ <code>1.36 div (0.68 V)</code> okunur. Frekans ve dalga şekli aynı kalır."
  },
  {
    id: "L5-22",
    lab: "Lab 05",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop çıktısında tek tonlu bir <strong>SSB</strong> işareti (<code>CH0</code>) AM için kullanılan zarf dedektörüne (ideal diyot) uygulanmış, çıkış <code>CH1</code>'de gösterilmiştir. Zarf dedektörü çıkışında mesaj neden görülmez ve SSB hangi yöntemle demodüle edilmelidir?",
    visual: {
      kind: "scope",
      caption: "Lab 05 — Tek Tonlu SSB (CH0) ve Zarf Dedektörü Çıkışı (CH1, ideal diyot)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH0 (SSB)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "ssb", A: 1.5, fm: 5000, fc: 20000, sideband: "usb" } },
        { label: "CH1 (Zarf Çıkışı)", color: "#f43f5e", vPerDiv: 1, posDiv: -2.5, lineWidth: 2.2, wave: { type: "envelope_sim", Ac: 1.5, ma: 0, fm: 5000, fc: 25000, tau: 600e-6 } }
      ]
    },
    options: [
      "Diyot SSB frekansında iletime geçemez; daha hızlı bir diyot gerekir.",
      "Zarf mesajla değişmeyip sabit kaldığından çıkış yaklaşık DC olur; SSB, LO ile çarpılıp LPF'den geçirilerek (çarpım algılama) demodüle edilir.",
      "SSB aşırı modüle edilmiştir; modülasyon indeksi azaltılınca zarf dedektörü çalışır.",
      "SSB'de taşıyıcı çok büyüktür; taşıyıcı süzülürse zarf dedektörü çalışır.",
      "Yalnızca zaman sabiti τ küçüktür; potansiyometre artırılırsa mesaj görünür."
    ],
    answer: 1,
    hint: "Tek tonlu SSB matematiksel olarak tek bir sinüstür. Bir sinüsün zarfı zamanla değişir mi?",
    explanation: "Tek tonlu SSB <code>cos((ω_c ± ω_m)t)</code> biçiminde <strong>sabit zarflı tek bir sinüstür</strong>; zarf dedektörü bu sabit tepeyi izleyip (küçük dalgacık dışında) DC verir.<br>SSB taşıyıcı içermediğinden DSB-SC gibi <strong>çarpım algılama</strong> ile, yani taşıyıcıyla aynı frekans ve fazdaki LO ile çarpılıp LPF'den geçirilerek demodüle edilmelidir."
  },

  /* ---------------- LAB 06 EK SORULAR (Föy + Deney 11–12 Ön Tartışması + Lab 06 Rehberi) ---------------- */
  {
    id: "L6-16",
    lab: "Lab 06",
    type: "scope",
    difficulty: "Orta",
    question: "Deney 11 ön tartışmasındaki gibi bir <strong>kare dalga</strong> mesajla (<code>CH0</code>) üretilmiş FM işareti (<code>CH1</code>) aşağıda görülmektedir (<code>Timebase = 100 µs/div</code>). Mesajın pozitif ve negatif yarılarında 1 bölmeye sığan taşıyıcı periyotlarını sayarak <code>f_maks</code>, <code>f_min</code>, durgun (merkez) frekans <code>f_c</code> ve frekans sapmasını (<code>Δf</code>) bulunuz.",
    visual: {
      kind: "scope",
      caption: "Deney 11 Şekil 1 — Kare Dalga Mesaj (CH0) ve FM İşareti (CH1)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "square", amp: 1.2, freq: 1000 } },
        { label: "CH1 (FM)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.8, wave: { type: "fm", msg: "square", Ac: 1.5, fm: 1000, fc: 15000, beta: 5, phaseC: -Math.PI / 2 } }
      ]
    },
    options: [
      "f_maks = 20 kHz, f_min = 10 kHz, f_c = 15 kHz, Δf = 10 kHz",
      "f_maks = 10 kHz, f_min = 5 kHz, f_c = 7.5 kHz, Δf = 2.5 kHz",
      "f_maks = 20 kHz, f_min = 10 kHz, f_c = 15 kHz, Δf = 5 kHz",
      "f_maks = 20 kHz, f_min = 0 Hz, f_c = 10 kHz, Δf = 10 kHz",
      "f_maks = 40 kHz, f_min = 20 kHz, f_c = 30 kHz, Δf = 10 kHz"
    ],
    answer: 2,
    hint: "Pozitif yarıda 1 div içinde 2 periyot, negatif yarıda 1 div içinde 1 periyot vardır.",
    explanation: "Pozitif yarıda <code>T = 0.5 div × 100 µs = 50 µs ⇒ f_maks = 20 kHz</code>; negatif yarıda <code>T = 1 div × 100 µs = 100 µs ⇒ f_min = 10 kHz</code>.<br><code>f_c = (20 + 10)/2 = 15 kHz</code>, <code>Δf = (20 − 10)/2 = 5 kHz</code>.<br>Zarf düzdür; mesaj 0 V'un üstündeyken frekans durgun frekansın üstüne, altındayken altına sapar."
  },
  {
    id: "L6-17",
    lab: "Lab 06",
    type: "practice",
    difficulty: "Orta",
    question: "Deney 11 ön tartışmasına göre: Kare dalga mesajlı bir FM işareti zaman uzayında yalnızca iki frekans arasında geçiş yapıyor gibi görünür. Bu işaretin spektrumu gerçekten iki sinüsten mi oluşur? Aynı <strong>tek tonlu sinüs</strong> mesaj için SSB, DSB-SC, AM ve FM işaretlerindeki sinüs sayılarıyla birlikte cevaplayınız.",
    options: [
      "Hayır, spektrum çok daha karmaşıktır; tek tonlu mesajda SSB 1, DSB-SC 2, AM 3, FM ise potansiyel olarak çok sayıda sinüs içerir.",
      "Evet, iki sinüsten oluşur; tek tonlu mesajda SSB 1, DSB-SC 2, AM 3, FM 2 sinüs içerir.",
      "Hayır, tek sinüsten oluşur; FM'de zarf sabit olduğundan SSB ile aynıdır.",
      "Evet, iki sinüsten oluşur; tek tonlu mesajda dört yöntem de 3 sinüs içerir.",
      "Hayır, üç sinüsten oluşur; tek tonlu mesajda SSB 2, DSB-SC 3, AM 1, FM 3 sinüs içerir."
    ],
    answer: 0,
    hint: "Lab 06 Step 7 tablosunda taşıyıcının yanında kaç ayrı 'Sinewave' satırı doldurulur?",
    explanation: "Ön tartışma, zaman uzayı çiziminin iki sinüs izlenimi verdiğini ancak FM'in spektral bileşiminin <strong>çok daha karmaşık</strong> olduğunu vurgular. Basit bir sinüs mesajda bile FM çok sayıda sinüs (<code>f_c ± n f_m</code>) içerebilir; Step 7 tablosunda bu yüzden taşıyıcıya ek 8 tepe istenir. Aynı mesaj için <strong>SSB 1, DSB-SC 2, AM 3</strong> sinüsten oluşur."
  },
  {
    id: "L6-19",
    lab: "Lab 06",
    type: "spectrum",
    difficulty: "İleri",
    question: "Lab 06 Step 7: Aşağıdaki NI ELVIS II DSA spektrumunda (<code>Linear / RMS</code>, <code>R_L = 50 Ω</code>) düşük modülasyon indeksli bir FM işaretinin anlamlı tepeleri verilmiştir. Yaklaşık bant genişliğini, Carson kuralına göre <code>β</code>'yı ve toplam gücü (<code>P_total</code>) hesaplayınız.",
    visual: {
      kind: "spectrum",
      caption: "Lab 06 Step 7 — Düşük β'lı FM Spektrumu (R_L = 50 Ω)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 50 kHz (15–35 kHz Görünüm)",
      fMin: 15,
      fMax: 35,
      xStep: 2,
      yMax: 1.00,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 21, amp: 0.13, role: "sideband", label: "21 kHz\n0.13" },
        { f: 23, amp: 0.50, role: "sideband", label: "23 kHz\n0.50" },
        { f: 25, amp: 0.87, role: "carrier", label: "25 kHz\n0.87" },
        { f: 27, amp: 0.50, role: "sideband", label: "27 kHz\n0.50" },
        { f: 29, amp: 0.13, role: "sideband", label: "29 kHz\n0.13" }
      ]
    },
    options: [
      "BW = 4 kHz, β = 0.5, P_total ≈ 15.1 mW",
      "BW = 8 kHz, β = 1, P_total ≈ 25.8 mW",
      "BW = 8 kHz, β = 2, P_total ≈ 25.8 mW",
      "BW = 8 kHz, β = 1, P_total ≈ 42.6 mW",
      "BW = 14 kHz, β = 1, P_total ≈ 15.1 mW"
    ],
    answer: 1,
    hint: "Tepeler arası mesafe f_m'dir. Toplam güç için her tepenin V_rms² değerini ayrı ayrı toplayın; gerilimleri toplamayın.",
    explanation: "Komşu tepeler arası <code>f_m = 2 kHz</code>. <code>BW = 29 − 21 = 8 kHz</code>; Carson: <code>8 = 2(β + 1)·2 ⇒ β = 1</code>.<br>Taşıyıcı: <code>0.87²/50 × 1000 ≈ 15.1 mW</code>; 23 ve 27 kHz: <code>0.50²/50 × 1000 = 5.0 mW</code> (her biri); 21 ve 29 kHz: <code>0.13²/50 × 1000 ≈ 0.34 mW</code> (her biri).<br><code>P_total ≈ 15.1 + 2(5.0) + 2(0.34) ≈ 25.8 mW</code>. Bu, modüle edilmemiş taşıyıcının (<code>≈ 1.14 Vrms ⇒ ≈ 26 mW</code>) gücüyle okuma yuvarlaması içinde aynıdır."
  }
];
