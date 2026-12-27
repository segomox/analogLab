/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Soru Bankası Bölüm B (60 Soru)
 * Kapsam: Lab 04 (12 soru), Lab 05 (22 soru), Lab 06 (26 soru)
 * ============================================================================ */

window.QUESTIONS_B = [
  /* ======================= LAB 04: FREKANS UZAYI / DSA (12) ======================= */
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
    id: "L4-02",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Orta",
    question: "NI ELVIS II DSA ekranında (<code>Linear / RMS</code>) ölçülen bir <strong>AM</strong> işaretinin spektrumu aşağıda gösterilmiştir. Yük direnci <code>R_L = 50 Ω</code> için taşıyıcı gücü <code>P_c</code>, tek bir yan bant gücü <code>P_LSB</code> ve toplam AM gücü <code>P_top</code> kaç <code>mW</code>'tır?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 Step 7 — AM İşareti DSA Spektrumu (R_L = 50 Ω)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 100 kHz (0–50 kHz Görünüm)",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 0.60,
      ySteps: 6,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 16, amp: 0.20, role: "sideband", label: "16 kHz\n0.20 Vrms" },
        { f: 20, amp: 0.50, role: "carrier", label: "20 kHz\n0.50 Vrms" },
        { f: 24, amp: 0.20, role: "sideband", label: "24 kHz\n0.20 Vrms" }
      ]
    },
    options: [
      "P_c = 5.0 mW, P_LSB = 0.8 mW, P_top = 6.6 mW",
      "P_c = 5.0 mW, P_LSB = 4.0 mW, P_top = 13.0 mW",
      "P_c = 10.0 mW, P_LSB = 0.8 mW, P_top = 11.6 mW",
      "P_c = 5.0 mW, P_LSB = 1.6 mW, P_top = 6.6 mW",
      "P_c = 25.0 mW, P_LSB = 4.0 mW, P_top = 33.0 mW"
    ],
    answer: 0,
    hint: "Merkezdeki 20 kHz tepe taşıyıcı, 16 kHz ve 24 kHz tepeleri yan bantlardır. Her bileşen için P(mW) = (V_rms² / 50) × 1000 hesaplayın.",
    explanation: "Taşıyıcı (20 kHz) gücü: <code>P_c = (0.50² / 50) × 1000 = 5.0 mW</code>.<br>Alt yan bant (16 kHz) gücü: <code>P_LSB = (0.20² / 50) × 1000 = (0.04 / 50) × 1000 = 0.8 mW</code> (aynı şekilde <code>P_USB = 0.8 mW</code>).<br>Toplam AM gücü: <code>P_top = 5.0 + 0.8 + 0.8 = 6.6 mW</code>."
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
    id: "L4-06",
    lab: "Lab 04",
    type: "calc",
    difficulty: "Orta",
    question: "İki tonlu bir mesaj işareti (<code>f_m1 = 1 kHz</code> ve <code>f_m2 = 4 kHz</code>) ile <code>f_c = 25 kHz</code> taşıyıcı kullanılarak bir AM işareti üretiliyor ve NI ELVIS II DSA ile inceleniyor. Bu AM işaretinin pozitif frekans spektrumunda (DC ofset hariç) kaç tepe gözlemlenir ve bant genişliği (<code>BW</code>) kaç kHz'dir?",
    options: [
      "3 tepe (21, 25, 29 kHz), BW = 4 kHz",
      "4 tepe (21, 24, 26, 29 kHz), BW = 8 kHz",
      "5 tepe (21, 24, 25, 26, 29 kHz), BW = 8 kHz",
      "5 tepe (21, 24, 25, 26, 29 kHz), BW = 4 kHz",
      "6 tepe, BW = 10 kHz"
    ],
    answer: 2,
    hint: "Taşıyıcı (25 kHz) + her iki mesaj tonu için alt/üst yan bantlar (25 ± 1 ve 25 ± 4 kHz). BW = 2 f_m,max.",
    explanation: "Spektrumdaki bileşenler: <code>25 − 4 = 21 kHz</code>, <code>25 − 1 = 24 kHz</code>, taşıyıcı <code>25 kHz</code>, <code>25 + 1 = 26 kHz</code> ve <code>25 + 4 = 29 kHz</code> (toplam <strong>5 tepe</strong>). Bant genişliği: <code>BW = 29 − 21 = 8 kHz = 2 f_m,max</code>."
  },
  {
    id: "L4-07",
    lab: "Lab 04",
    type: "practice",
    difficulty: "Temel",
    question: "Bir AM işaretinde taşıyıcı genliği (<code>A_c</code>) ve mesaj frekansı (<code>f_m</code>) sabit tutulup mesaj genliği yarıya indirilerek modülasyon indeksi <code>m_a = 1.0</code>'dan <code>m_a = 0.5</code>'e düşürüldüğünde NI ELVIS II DSA güç spektrumu (mW) nasıl değişir?",
    options: [
      "Taşıyıcı gücü yarıya iner, yan bant güçleri değişmez.",
      "Taşıyıcı gücü sabit kalır; her bir yan bandın RMS gerilimi yarıya, gücü ise dörtte birine (1/4) düşer.",
      "Taşıyıcı ve yan bant güçlerinin tamamı yarıya iner.",
      "Bant genişliği yarıya iner.",
      "Yan bantların frekansları taşıyıcıya yaklaşır."
    ],
    answer: 1,
    hint: "P_SB = (m_a² / 4) P_c olduğuna dikkat edin.",
    explanation: "AM'de taşıyıcı gücü <code>P_c</code> modülasyon indeksinden bağımsızdır. Yan bant gerilimi <code>m_a</code> ile doğru orantılı, yan bant gücü ise <code>m_a²</code> ile orantılıdır. <code>m_a</code> yarıya inince her yan bandın gücü <strong>(1/2)² = 1/4</strong> katına düşer; bant genişliği (<code>2f_m</code>) değişmez."
  },
  {
    id: "L4-08",
    lab: "Lab 04",
    type: "practice",
    difficulty: "Temel",
    question: "Lab 04, 05 ve 06'da NI ELVIS II Dynamic Signal Analyzer (DSA) kullanılırken <code>Units = Linear</code> ve <code>Mode = RMS</code> ayarlarının seçilmesinin nedeni nedir?",
    options: [
      "Frekans eksenini logaritmik yapmak",
      "Spektrumdaki tepe değerlerini doğrudan V_rms olarak okuyup P = V_rms² / R_L formülüyle kolayca güç (mW) hesaplayabilmek",
      "Taşıyıcıyı yazılımla gizlemek",
      "Yalnızca 100 kHz üzerindeki harmonikleri görmek",
      "Osiloskop ile aynı anda çalışmayı sağlamak"
    ],
    answer: 1,
    hint: "Föy tablolarındaki sütun başlıklarını hatırlayın: Amplitude (Vrms) ve Power (mW).",
    explanation: "<code>Linear / RMS</code> modu, her frekans bileşeninin doğrudan <code>V_rms</code> genliğini verir (dB dönüşümü gerekmez). Böylece föydeki <code>P(mW) = (V_rms² / R_L) × 1000</code> güç hesaplaması doğrudan ve hatasız yapılır."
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
  {
    id: "L4-10",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Orta",
    question: "Aşağıdaki NI ELVIS II DSA ekranında bir DSB-SC işaretinin RMS gerilim spektrumu görülmektedir. Güç hesabında kabul edilen yük direnci <code>R_L = 50 Ω</code> yerine <code>R_L = 1 kΩ</code> olarak alınırsa, bu spektrumdan hesaplanan toplam DSB-SC gücü nasıl değişir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 — DSB-SC Spektrumundan Farklı Yük Dirençleri (50 Ω vs 1 kΩ) İçin Güç Hesabı",
      headerLeft: "NI ELVIS II DSA — SCOPE CH0 (Linear / RMS)",
      headerRight: "Span: 100 kHz (0–40 kHz Görünüm)",
      fMin: 0,
      fMax: 40,
      xStep: 5,
      yMax: 0.80,
      ySteps: 4,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 18, amp: 0.50, role: "sideband", label: "18 kHz\n0.50 Vrms" },
        { f: 20, amp: 0.02, role: "carrier", dashed: true, label: "20 kHz\n≈ 0.02 Vrms" },
        { f: 22, amp: 0.50, role: "sideband", label: "22 kHz\n0.50 Vrms" }
      ]
    },
    options: [
      "20 kat artar (10 mW → 200 mW)",
      "20 kat azalır (10 mW → 0.5 mW)",
      "2 kat azalır (10 mW → 5 mW)",
      "Değişmez, her ikisinde de 10 mW'tır",
      "400 kat azalır"
    ],
    answer: 1,
    hint: "Grafikten her yan bant V_rms = 0.50 Vrms okunur; P = V_rms² / R_L bağıntısında direnç paydada yer alır.",
    explanation: "Grafikten her iki yan bant genliği de <code>0.50 Vrms</code> okunur.<br><code>R_L = 50 Ω</code> için: <code>P_top = 2 × (0.50² / 50) × 1000 = 2 × 5 = 10 mW</code>.<br><code>R_L = 1000 Ω</code> için: <code>P_top = 2 × (0.50² / 1000) × 1000 = 0.5 mW</code>. Direnç 20 kat arttığından hesaplanan güç <strong>20 kat azalır</strong>."
  },
  {
    id: "L4-11",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Orta",
    question: "Aşağıdaki NI ELVIS II DSA spektrumu aynı mesaj ve aynı taşıyıcıyla üretilmiş iki farklı modüleli işareti (<strong>A işareti</strong> ve <strong>B işareti</strong>) karşılaştırmaktadır: <code>21 kHz</code> ve <code>29 kHz</code> yan bant tepeleri her iki işarette de ortak iken, <code>25 kHz</code> tepesi yalnızca <strong>A işaretinde</strong> bulunmaktadır. Bu grafiğe göre aşağıdakilerden hangisi doğrudur?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 — Aynı Mesaj ve Taşıyıcı İçin A ve B Modülasyonlarının Spektrum Karşılaştırması",
      headerLeft: "NI ELVIS II DSA — Linear / RMS",
      headerRight: "Span: 50 kHz (f_c = 25 kHz)",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 0.80,
      ySteps: 4,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 21, amp: 0.24, color: "#38bdf8", label: "21 kHz (A ve B)\n0.24 Vrms" },
        { f: 25, amp: 0.60, color: "#f43f5e", label: "25 kHz (Yalnızca A)\n0.60 Vrms" },
        { f: 29, amp: 0.24, color: "#38bdf8", label: "29 kHz (A ve B)\n0.24 Vrms" }
      ]
    },
    options: [
      "Her iki işaretin de bant genişliği 8 kHz'dir (f_m = 4 kHz); 25 kHz taşıyıcıyı içeren A işareti AM, içermeyen B işareti DSB-SC'dir.",
      "A işaretinin (AM) bant genişliği 8 kHz, B işaretinin (DSB-SC) bant genişliği 4 kHz'dir.",
      "25 kHz tepesini içeren A işareti SSB, B işareti FM'dir.",
      "Mesaj frekansı f_m = 8 kHz'dir.",
      "B işaretinin (DSB-SC) güç verimi A işaretinden (AM) daha düşüktür."
    ],
    answer: 0,
    hint: "Her iki işaret de 21 kHz ve 29 kHz yan bantlarına sahiptir; tek fark 25 kHz taşıyıcısının A'da bulunup B'de bastırılmış olmasıdır.",
    explanation: "Hem A (<strong>AM</strong>) hem B (<strong>DSB-SC</strong>) aynı mesaj (<code>f_m = (29 − 21)/2 = 4 kHz</code>) için <strong>aynı bant genişliğine</strong> (<code>BW = 29 − 21 = 8 kHz = 2f_m</code>) sahiptir. Temel spektral fark, A işaretinde (AM) <code>25 kHz</code> taşıyıcı tepesinin bulunması, B işaretinde (DSB-SC) bastırılmış olmasıdır."
  },
  {
    id: "L4-12",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Orta",
    question: "Lab 04'te modülatör kartı DAC çıkışından alınan DSB veya AM sinyali NI ELVIS II DSA ile incelendiğinde aşağıda görüldüğü gibi <code>0 Hz</code> (DC) noktasında yaklaşık <code>1.65 V</code> civarında yüksek bir tepe oluşmasının sebebi nedir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 — Tam Spektrumda 0 Hz (DC) Ofset Tepesi ve Modülasyon Bölgesi",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 50 kHz",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 1.80,
      ySteps: 6,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 0.4, amp: 1.65, role: "dc", label: "0 Hz (DC)\n1.65 V" },
        { f: 16, amp: 0.20, role: "sideband", label: "16 kHz\n0.20 Vrms" },
        { f: 20, amp: 0.50, role: "carrier", label: "20 kHz\n0.50 Vrms" },
        { f: 24, amp: 0.20, role: "sideband", label: "24 kHz\n0.20 Vrms" }
      ]
    },
    options: [
      "Modülasyon indeksinin m_a > 1 olması",
      "Tek kutuplu 0–3.3 V DAC çıkışının negatif gerilim üretememesi nedeniyle sinyale eklenen ~1.65 V'luk DC ofset",
      "Yerel osilatörün 0 Hz'e ayarlanmış olması",
      "50 Hz şebeke paraziti",
      "Bant genişliğinin sıfır olması"
    ],
    answer: 1,
    hint: "STM32 DAC çıkışı 0 V ile 3.3 V arasında salınır; orta noktası kaç volttur?",
    explanation: "DAC yalnızca <code>0–3.3 V</code> aralığında gerilim üretebildiği için tüm sinyaller <code>+1.65 V</code> DC ofset üzerine bindirilir. DSA'da <code>0 Hz</code>'deki büyük tepe bu DC ofsetten kaynaklanır ve modülasyon gücü/bant genişliği hesaplarına katılmaz."
  },

  /* ======================= LAB 05: SSB MODÜLASYON & DEMODÜLASYON (22) ======================= */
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
    id: "L5-04",
    lab: "Lab 05",
    type: "calc",
    difficulty: "Orta",
    question: "<code>f_m = 5 kHz</code> ve <code>f_c = 20 kHz</code> ile üretilen <strong>SSB-USB</strong> (<code>25 kHz</code>) işareti, <code>20 kHz</code> yerel osilatör ile çarpılarak koherent demodüle ediliyor. Çarpım sonrasında (LPF öncesi) oluşan iki sinüs bileşeninin frekansları nedir ve LPF kesim frekansı hangi aralıkta seçilmelidir?",
    options: [
      "5 kHz ve 25 kHz; 5 kHz < f_cut ≪ 25 kHz",
      "5 kHz ve 45 kHz; 5 kHz < f_cut ≪ 45 kHz",
      "5 kHz ve 35 kHz; 5 kHz < f_cut ≪ 35 kHz",
      "20 kHz ve 45 kHz; 20 kHz < f_cut ≪ 45 kHz",
      "15 kHz ve 25 kHz; 15 kHz < f_cut ≪ 25 kHz"
    ],
    answer: 1,
    hint: "cos(25 kHz) · cos(20 kHz) = ½ cos(25 − 20) + ½ cos(25 + 20).",
    explanation: "<code>cos(2π·25k·t) · cos(2π·20k·t) = ½ cos(2π·5k·t) + ½ cos(2π·45k·t)</code>.<br>LPF, istenen <code>5 kHz</code> mesajı geçirmeli ve istenmeyen <code>45 kHz</code> bileşenini bastırmalıdır: <strong>5 kHz &lt; f_cut ≪ 45 kHz</strong> (ör. <code>R = 200 Ω, C = 100 nF ⇒ f_cut ≈ 7.96 kHz</code>)."
  },
  {
    id: "L5-05",
    lab: "Lab 05",
    type: "calc",
    difficulty: "Orta",
    question: "Lab 05 Step 11 sorusu: Genliği <code>A</code> olan <code>m(t) = A cos(ω_m t)</code> mesajıyla üretilen <code>s_USB(t) = A cos((ω_c + ω_m)t)</code> işareti, ideal <code>cos(ω_c t)</code> yerel osilatörüyle çarpılıp ideal bir LPF'den geçirildiğinde geri kazanılan mesajın orijinal mesajla ilişkisi nedir?",
    options: [
      "Orijinal mesajla aynı frekans ve aynı genliktedir: y(t) = m(t)",
      "Orijinal mesajla aynı frekansta ancak yarı genliktedir: y(t) = ½ m(t) (gerçek RC LPF'de ayrıca |H(f_m)| kadar zayıflama ve faz kayması eklenir)",
      "Frekansı iki katına çıkar: y(t) = A cos(2ω_m t)",
      "Genliği iki katına çıkar: y(t) = 2 m(t)",
      "90° faz kaymış sinüs olur: y(t) = A sin(ω_m t)"
    ],
    answer: 1,
    hint: "cos(A)cos(B) = ½ [cos(A−B) + cos(A+B)] katsayısına dikkat edin.",
    explanation: "<code>A cos((ω_c + ω_m)t) cos(ω_c t) = ½ A cos(ω_m t) + ½ A cos((2ω_c + ω_m)t)</code>. İdeal LPF sonrası <code>y(t) = ½ m(t)</code> elde edilir; yani şekil ve frekans aynı kalır, genlik yarıya iner (pasif RC LPF'de ek olarak <code>|H(f_m)|</code> zayıflaması ve <code>−arctan(f_m/f_cut)</code> faz gecikmesi gözlenir)."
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
    id: "L5-10",
    lab: "Lab 05",
    type: "calc",
    difficulty: "Orta",
    question: "Lab 05'teki SSB demodülatöründe <code>f_m = 5 kHz</code>, <code>f_c = 20 kHz</code> (USB = 25 kHz) ve LPF'de <code>C = 100 nF</code>, <code>R_pot = 200 Ω</code> (<code>f_cut = 7.96 kHz</code>) kullanılıyor. Bu 1. dereceden RC LPF, istenen <code>5 kHz</code> mesaj bileşenini ve istenmeyen <code>45 kHz</code> bileşenini yaklaşık hangi katsayılarla (<code>|H(f)|</code>) geçirir?",
    options: [
      "|H(5 kHz)| ≈ 0.85, |H(45 kHz)| ≈ 0.17",
      "|H(5 kHz)| ≈ 0.50, |H(45 kHz)| ≈ 0.50",
      "|H(5 kHz)| ≈ 0.17, |H(45 kHz)| ≈ 0.85",
      "|H(5 kHz)| ≈ 0.99, |H(45 kHz)| ≈ 0.01",
      "|H(5 kHz)| ≈ 0.71, |H(45 kHz)| ≈ 0.45"
    ],
    answer: 0,
    hint: "|H(f)| = 1 / √(1 + (f / 7.96)²) formülünü 5 kHz ve 45 kHz için hesaplayın.",
    explanation: "<code>|H(5 kHz)| = 1 / √(1 + (5 / 7.96)²) = 1 / √1.394 ≈ 0.85</code>.<br><code>|H(45 kHz)| = 1 / √(1 + (45 / 7.96)²) = 1 / √32.96 ≈ 0.174 ≈ 0.17</code>.<br>İstenen 5 kHz bileşeni büyük ölçüde korunurken 45 kHz dalgacığı yaklaşık 5.7 kat bastırılır."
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
  {
    id: "L5-12",
    lab: "Lab 05",
    type: "calc",
    difficulty: "Orta",
    question: "<code>f_m = 4 kHz</code> ve <code>f_c = 25 kHz</code> için fazlama yöntemiyle üretilen bir <strong>SSB-LSB</strong> işareti, <code>25 kHz</code> yerel osilatör ile çarpılıyor. LPF girişindeki iki frekans bileşeni nelerdir?",
    options: [
      "4 kHz ve 54 kHz",
      "4 kHz ve 46 kHz",
      "21 kHz ve 29 kHz",
      "4 kHz ve 21 kHz",
      "21 kHz ve 46 kHz"
    ],
    answer: 1,
    hint: "SSB-LSB frekansı f_c − f_m = 21 kHz'dir. Bunu 25 kHz ile çarpınca |25 − 21| ve 25 + 21 oluşur.",
    explanation: "LSB frekansı <code>25 − 4 = 21 kHz</code>'dir. <code>cos(2π·21k·t) · cos(2π·25k·t) = ½ cos(2π·4k·t) + ½ cos(2π·46k·t)</code>.<br>Bileşenler <strong>4 kHz</strong> (mesaj) ve <strong>46 kHz</strong> (<code>2f_c − f_m</code>) olur."
  },

  /* ======================= LAB 06: FM MODÜLASYON & ZCD DEMODÜLASYON (26) ======================= */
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
    id: "L6-06",
    lab: "Lab 06",
    type: "scope",
    difficulty: "Orta",
    question: "Lab 06 Step 8 & Step 11: Aşağıdaki osiloskop çıktısında ZCD (Sıfır Geçiş Dedektörü) çıkışı (CH1) ve orijinal mesaj (CH0) görülmektedir. FM sinyalinin anlık frekansı arttığında ZCD darbe treninin <strong>darbe genişliği (mark)</strong>, <strong>boşluk süresi (space)</strong> ve <strong>görev döngüsü (duty cycle)</strong> nasıl değişir?",
    visual: {
      kind: "scope",
      caption: "Lab 06 Step 8 — CH0: Mesaj m(t), CH1: ZCD Sabit Genişlikli Darbe Treni",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "sine", amp: 1.3, freq: 2000 } },
        { label: "CH1 (ZCD Çıkış)", color: "#22c55e", vPerDiv: 1.5, posDiv: -2.0, wave: { type: "zcd_pulses", Vhigh: 3.3, fm: 2000, fc: 22000, beta: 4.5, pulseWidthUs: 13 } }
      ]
    },
    options: [
      "Mark süresi artar, space süresi sabit kalır, duty cycle artar.",
      "Mark süresi sabit kalır; frekans arttıkça darbeler arası periyot kısaldığı için space süresi azalır ve duty cycle (D = T_mark · f_i) doğrusal olarak artar.",
      "Mark süresi azalır, space süresi artar, duty cycle sabit kalır.",
      "Hem mark hem space sabit kalır, sadece darbe genliği artar.",
      "Frekans arttıkça duty cycle azalır."
    ],
    answer: 1,
    hint: "ZCD her yükselen sıfır geçişte sabit süreli (T_mark = sabit) bir darbe üretir.",
    explanation: "ZCD her sıfır geçişte <strong>sabit süreli</strong> (<code>T_mark ≈ 13 µs</code>) darbe üretir. Anlık frekans <code>f_i(t)</code> arttığında ardışık geçişler arası süre <code>T_i = 1/f_i</code> kısalır, <code>T_space = T_i − T_mark</code> azalır ve <code>D(t) = T_mark / T_i = T_mark · f_i(t)</code> görev döngüsü <strong>doğrusal olarak artar</strong>."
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
    id: "L6-08",
    lab: "Lab 06",
    type: "calc",
    difficulty: "Orta",
    question: "ZCD çıkışı <code>V_high = 3.3 V</code> genlikli ve sabit <code>T_mark = 12 µs</code> genişlikli darbeler üretiyor. FM anlık frekansının <code>f_max = 35 kHz</code> olduğu tepe noktasında ve <code>f_min = 15 kHz</code> olduğu dip noktasında ideal LPF çıkış gerilimleri sırasıyla yaklaşık kaç Volttur?",
    visual: {
      kind: "scope",
      caption: "Lab 06 — ZCD Darbe Treni: En Sık (f_max) ve En Seyrek (f_min) Bölgeler",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH1 (ZCD)", color: "#22c55e", vPerDiv: 1.5, posDiv: -0.8, wave: { type: "zcd_pulses", Vhigh: 3.3, fm: 2000, fc: 25000, beta: 5, phaseM: -Math.PI / 2, pulseWidthUs: 12 } }
      ],
      cursors: [
        { axis: "span", div1: 2.286, div2: 2.858, topDiv: -0.8, yDiv: -2.4, label: "1 / f_max", color: "#38bdf8" },
        { axis: "span", div1: 6.69, div2: 7.995, topDiv: -0.8, yDiv: -2.4, label: "1 / f_min", color: "#f59e0b" }
      ]
    },
    options: [
      "3.30 V ve 0.00 V",
      "1.39 V ve 0.59 V",
      "2.50 V ve 1.25 V",
      "0.59 V ve 1.39 V",
      "1.65 V ve 1.65 V"
    ],
    answer: 1,
    hint: "D = T_mark · f_i ve V_avg = V_high · D formülünü f_max ve f_min için ayrı ayrı hesaplayın.",
    explanation: "<code>f_max = 35 kHz</code> için: <code>D_max = 12×10⁻⁶ × 35×10³ = 0.42 ⇒ V_max = 3.3 × 0.42 = 1.386 V ≈ 1.39 V</code>.<br><code>f_min = 15 kHz</code> için: <code>D_min = 12×10⁻⁶ × 15×10³ = 0.18 ⇒ V_min = 3.3 × 0.18 = 0.594 V ≈ 0.59 V</code>.<br>Aradaki fark (<code>≈ 0.79 Vpp</code>) demodüle edilen mesaj sinyalidir!"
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
    id: "L6-12",
    lab: "Lab 06",
    type: "spectrum",
    difficulty: "Orta",
    question: "Aşağıdaki NI ELVIS II DSA ekranında bir FM işaretinin anlamlı Bessel yan bantları görülmektedir (<code>f_c = 25 kHz, f_m = 2 kHz</code>). Spektrumdaki en alt ve en üst anlamlı yan bant frekanslarını okuyarak yaklaşık bant genişliğini (<code>BW</code>) ve Carson kuralına göre modülasyon indeksini (<code>β</code>) bulunuz.",
    visual: {
      kind: "spectrum",
      caption: "Lab 06 Step 7 — FM Bessel Spektrumundan BW ve β Hesabı (f_c = 25 kHz, f_m = 2 kHz)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 50 kHz (9–41 kHz Görünüm)",
      fMin: 9,
      fMax: 41,
      xStep: 4,
      yMax: 0.50,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 13, amp: 0.15, role: "sideband", label: "13" },
        { f: 15, amp: 0.30, role: "sideband", label: "15" },
        { f: 17, amp: 0.45, role: "sideband", label: "17" },
        { f: 19, amp: 0.42, role: "sideband", label: "19" },
        { f: 21, amp: 0.05, role: "sideband", label: "21" },
        { f: 23, amp: 0.37, role: "sideband", label: "23" },
        { f: 25, amp: 0.20, role: "carrier", label: "25\n(fc)" },
        { f: 27, amp: 0.37, role: "sideband", label: "27" },
        { f: 29, amp: 0.05, role: "sideband", label: "29" },
        { f: 31, amp: 0.42, role: "sideband", label: "31" },
        { f: 33, amp: 0.45, role: "sideband", label: "33" },
        { f: 35, amp: 0.30, role: "sideband", label: "35" },
        { f: 37, amp: 0.15, role: "sideband", label: "37" }
      ]
    },
    options: [
      "BW ≈ 12 kHz, β ≈ 2",
      "BW ≈ 24 kHz, β ≈ 5",
      "BW ≈ 24 kHz, β ≈ 12",
      "BW ≈ 16 kHz, β ≈ 3",
      "BW ≈ 4 kHz, β ≈ 1"
    ],
    answer: 1,
    hint: "Grafikten en düşük yan bant 13 kHz, en yüksek yan bant 37 kHz okunur. BW = f_üst − f_alt ve BW ≈ 2(β + 1) f_m.",
    explanation: "DSA grafiğinden en dış anlamlı yan bantlar <code>13 kHz</code> ve <code>37 kHz</code> okunur ⇒ <code>BW = 37 − 13 = 24 kHz</code>.<br>Carson kuralından: <code>24 = 2(β + 1) · 2 ⇒ β + 1 = 6 ⇒ β = 5</code>.<br>Step 7 'Total Power' satırı: tüm tepelerin güçleri toplanır; <code>R_L = 50 Ω</code> için <code>P_total = (∑ V_rms² / 50) × 1000 ≈ (1.30 / 50) × 1000 ≈ 26 mW</code>."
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
    id: "L6-14",
    lab: "Lab 06",
    type: "scope",
    difficulty: "İleri",
    question: "Aşağıdaki osiloskop ekranında yalnızca bir FM sinyali (<code>CH1: 1 V/div</code>, <code>Timebase = 50 µs/div</code>) izlenmektedir. İki ardışık en sık bölge merkezleri (<code>X = 1.0 div</code> ve <code>X = 9.0 div</code>) arasındaki mesafeyi ve tekil uç periyot imleçlerini (<code>Δt₁</code>, <code>Δt₂</code>) kullanarak bu FM sinyalinin mesaj frekansını (<code>f_m</code>), frekans sapmasını (<code>Δf</code>), modülasyon indeksini (<code>β</code>) ve Carson bant genişliğini (<code>BW</code>) bulunuz.",
    visual: {
      kind: "scope",
      caption: "Lab 06 — Yalnızca FM Dalgasından (Sıkışma Aralığı ve Uç Periyot İmleçlerinden) f_m, Δf, β ve BW Hesabı",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH1 (FM)", color: "#38bdf8", vPerDiv: 1, posDiv: 0.4, wave: { type: "fm", Ac: 2.1, fm: 2500, fc: 30000, beta: 4, phaseM: -Math.PI / 4 } }
      ],
      cursors: [
        { axis: "x", div: 1.0, label: "Sıkışma 1 (1.0d)", color: "#94a3b8" },
        { axis: "x", div: 9.0, label: "Sıkışma 2 (9.0d)", color: "#94a3b8" },
        { axis: "span", div1: 0.75, div2: 1.25, topDiv: -1.7, yDiv: -3.1, label: "Δt₁ = 0.50 div", color: "#22c55e" },
        { axis: "span", div1: 4.50, div2: 5.50, topDiv: -1.7, yDiv: -3.1, label: "Δt₂ = 1.00 div", color: "#f59e0b" }
      ]
    },
    options: [
      "f_m = 2.5 kHz, Δf = 10 kHz, β = 4, BW = 25 kHz",
      "f_m = 2.5 kHz, Δf = 20 kHz, β = 8, BW = 45 kHz",
      "f_m = 2.0 kHz, Δf = 10 kHz, β = 5, BW = 24 kHz",
      "f_m = 2.5 kHz, Δf = 10 kHz, β = 4, BW = 20 kHz",
      "f_m = 5.0 kHz, Δf = 10 kHz, β = 2, BW = 30 kHz"
    ],
    answer: 0,
    hint: "İki ardışık sıkışma arası T_m = (9.0 − 1.0) div × 50 µs/div; T_min = 0.50 div × 50 µs/div ve T_max = 1.00 div × 50 µs/div.",
    explanation: "İki ardışık sıkışma merkezi arası 1 mesaj periyodudur: <code>T_m = (9.0 − 1.0) × 50 µs/div = 400 µs ⇒ f_m = 2.5 kHz</code>.<br>En sık periyot: <code>T_min = 0.50 × 50 µs = 25 µs ⇒ f_max = 40 kHz</code>.<br>En seyrek periyot: <code>T_max = 1.00 × 50 µs = 50 µs ⇒ f_min = 20 kHz</code>.<br><code>Δf = (40 − 20) / 2 = 10 kHz</code> ve <code>β = Δf / f_m = 10 / 2.5 = 4</code>.<br>Carson bant genişliği: <code>BW = 2(β + 1) f_m = 2(4 + 1)(2.5) = 25 kHz</code>."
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
    id: "L5-13",
    lab: "Lab 05",
    type: "scope",
    difficulty: "İleri",
    question: "Lab 05 Step 6.2: Aşağıdaki osiloskop çıktısında (<code>Timebase = 50 µs/div</code>, <code>1 V/div</code>) <code>CH0</code> mesajı, <code>CH1</code> ise <code>f_c = 20 kHz</code> ile üretilmiş <strong>SSB-USB</strong> işaretinin Yerel Osilatör ile çarpımını (<strong>LPF öncesi</strong>) göstermektedir. Izgaradan <code>f_m</code> frekansını ve CH1'in en büyük tepe genliğini okuyarak çarpımın içindeki iki frekans bileşenini ve <strong>ideal</strong> LPF çıkışında elde edilecek mesajın tepeden tepeye gerilimini bulunuz.",
    visual: {
      kind: "scope",
      caption: "Lab 05 Step 6.2 — CH0: Mesaj m(t), CH1: SSB × LO (LPF Öncesi)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.4, wave: { type: "sine", amp: 1.2, freq: 2500 } },
        { label: "CH1 (SSB × LO)", color: "#f59e0b", vPerDiv: 1, posDiv: -1.8, wave: { type: "dsb", A: 2.0, fm: 20000, fc: 22500 } }
      ]
    },
    options: [
      "2.5 kHz ve 22.5 kHz; 2 Vpp",
      "2.5 kHz ve 42.5 kHz; 4 Vpp",
      "5 kHz ve 45 kHz; 2 Vpp",
      "2.5 kHz ve 42.5 kHz; 2 Vpp",
      "17.5 kHz ve 22.5 kHz; 1 Vpp"
    ],
    answer: 3,
    hint: "CH0'ın bir periyodu 8 div sürer. A·cos(a)cos(b) = (A/2)cos(a−b) + (A/2)cos(a+b) özdeşliğinde her bileşenin tepe genliği A/2'dir.",
    explanation: "CH0 periyodu: <code>T_m = 8 div × 50 µs/div = 400 µs ⇒ f_m = 2.5 kHz</code>; dolayısıyla USB işareti <code>20 + 2.5 = 22.5 kHz</code>'dir.<br>Çarpım: <code>A cos(2π·22.5k·t) cos(2π·20k·t) = (A/2) cos(2π·2.5k·t) + (A/2) cos(2π·42.5k·t)</code>.<br>CH1'in kendi 0 V çizgisine göre en büyük tepe genliği <code>A = 2 div × 1 V/div = 2 V</code> okunur. İdeal LPF <code>42.5 kHz</code>'i atınca geriye tepe genliği <code>A/2 = 1 V</code>, yani <strong>2 Vpp</strong> olan <strong>2.5 kHz</strong> mesaj kalır."
  },
  {
    id: "L5-14",
    lab: "Lab 05",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop çıktısında (<code>CH1: 0.5 V/div</code>, <code>Timebase = 20 µs/div</code>) <code>f_c = 20 kHz</code> taşıyıcıyla üretilmiş tek tonlu bir <strong>SSB</strong> işareti (DC ofseti çıkarılmış olarak) görülmektedir. Izgaradan işaretin frekansını ve genliğini okuyarak yan bant türünü, mesaj frekansını (<code>f_m</code>) ve <code>R_L = 1 kΩ</code> yükteki gücü bulunuz.",
    visual: {
      kind: "scope",
      caption: "Lab 05 Step 4 — SSB İşaretinden Yan Bant, f_m ve Güç Okuma (R_L = 1 kΩ)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 20e-6,
      timePerDivLabel: "20 µs/div",
      traces: [
        { label: "CH1 (SSB)", color: "#f43f5e", vPerDiv: 0.5, posDiv: 0, wave: { type: "ssb", A: 1.5, fm: 5000, fc: 20000, sideband: "usb" } }
      ]
    },
    options: [
      "USB, f_m = 5 kHz, P ≈ 1.13 mW",
      "LSB, f_m = 5 kHz, P ≈ 1.13 mW",
      "USB, f_m = 25 kHz, P ≈ 2.25 mW",
      "USB, f_m = 5 kHz, P ≈ 2.25 mW",
      "LSB, f_m = 15 kHz, P ≈ 4.50 mW"
    ],
    answer: 0,
    hint: "Bir periyot 2 div sürer. Sinüs için V_rms = V_p / √2 ve P(mW) = (V_rms² / R_L) × 1000.",
    explanation: "Periyot: <code>T = 2 div × 20 µs/div = 40 µs ⇒ f_SSB = 25 kHz</code>. <code>25 kHz &gt; f_c = 20 kHz</code> olduğundan yan bant <strong>USB</strong>'dir ve <code>f_m = 25 − 20 = 5 kHz</code>.<br>Tepe genliği: <code>V_p = 3 div × 0.5 V/div = 1.5 V ⇒ V_rms = 1.5/√2 ≈ 1.061 V</code>.<br>Güç: <code>P = (1.061² / 1000) × 1000 ≈ 1.13 mW</code>."
  },
  {
    id: "L5-15",
    lab: "Lab 05",
    type: "spectrum",
    difficulty: "Orta",
    question: "Lab 05 Step 9–10: Bir SSB işareti NI ELVIS II DSA ile (<code>Linear / RMS</code>, <code>R_L = 50 Ω</code>) incelendiğinde aşağıdaki spektrum elde ediliyor; <code>20 kHz</code> taşıyıcı tam bastırılamamıştır. Grafikten yan bant türünü, bant genişliğini (<code>BW</code>) ve <code>η = P_SB / (P_c + P_SB)</code> verimini hesaplayınız.",
    visual: {
      kind: "spectrum",
      caption: "Lab 05 Step 9 — Taşıyıcı Kalıntısı Bulunan SSB Spektrumu (f_c = 20 kHz, R_L = 50 Ω)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 50 kHz",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 1.0,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 15, amp: 0.80, role: "sideband", label: "15 kHz\n0.80 Vrms" },
        { f: 20, amp: 0.10, role: "carrier", label: "20 kHz\n0.10 Vrms" }
      ]
    },
    options: [
      "USB, BW = 5 kHz, η ≈ %98.5",
      "LSB, BW = 10 kHz, η ≈ %88.9",
      "LSB, BW = 5 kHz, η ≈ %88.9",
      "USB, BW = 15 kHz, η ≈ %100",
      "LSB, BW = 5 kHz, η ≈ %98.5"
    ],
    answer: 4,
    hint: "Verim gerilimlerin değil güçlerin oranıdır: önce her tepeyi P = (V_rms² / R_L) × 1000 ile mW'a çevirin.",
    explanation: "Yan bant <code>15 kHz &lt; f_c = 20 kHz</code> olduğundan <strong>LSB</strong>'dir; <code>BW = f_m = 20 − 15 = 5 kHz</code>.<br><code>P_SB = (0.80² / 50) × 1000 = 12.8 mW</code>, <code>P_c = (0.10² / 50) × 1000 = 0.2 mW</code>.<br><code>η = 12.8 / (12.8 + 0.2) × %100 ≈ %98.5</code>. (Gerilimler doğrudan oranlanırsa hatalı olarak %88.9 bulunur.)"
  },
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
    id: "L5-17",
    lab: "Lab 05",
    type: "calc",
    difficulty: "İleri",
    question: "Lab 05 Simulink ödevi Part B'deki iki kademeli filtre yönteminde birinci kademe çıkışı <strong>SSB1(t)</strong> <code>1100 Hz</code> frekanslı (USB) tek bir sinüstür. Bu işaret ikinci kademede <code>5000 Hz</code> taşıyıcı ile çarpılıyor. Oluşan <strong>DSB2(t)</strong> işaretinin frekansları nelerdir ve ikinci BPF'nin yan bantları ayırması birinciye göre neden daha kolaydır?",
    options: [
      "4900 Hz ve 5100 Hz; yan bantlar arası yine 200 Hz'dir, kolaylaşmaz.",
      "3900 Hz ve 6100 Hz; yan bantlar arası 200 Hz'den 2200 Hz'e çıktığı için filtrenin daha az keskin olması yeterlidir.",
      "3900 Hz ve 6100 Hz; yan bantlar birbirine yaklaştığı için tek filtre ikisini de geçirir.",
      "Yalnızca 6100 Hz; ikinci kademede filtreye gerek yoktur.",
      "1100 Hz ve 5000 Hz; taşıyıcı bastırılmadığı için ayırmak kolaydır."
    ],
    answer: 1,
    hint: "DSB2 = SSB1 × c2 ⇒ 5000 ± 1100 Hz. İki tepe arasındaki uzaklığı 900/1100 Hz çiftiyle karşılaştırın.",
    explanation: "<code>5000 − 1100 = 3900 Hz</code> ve <code>5000 + 1100 = 6100 Hz</code>.<br>Birinci kademede yan bantlar arası <code>1100 − 900 = 200 Hz</code> iken ikinci kademede <code>6100 − 3900 = 2200 Hz</code>'dir. Yan bantlar birbirinden uzaklaştığı için ikinci BPF'nin geçiş bölgesi çok daha geniş olabilir; filtre yönteminin 'yakın yan bant' sorunu bu kademede hafifler."
  },
  {
    id: "L5-18",
    lab: "Lab 05",
    type: "practice",
    difficulty: "Orta",
    question: "Deney 10 ön tartışmasına göre fazlama yöntemi <code>SSB = (mesaj × taşıyıcı) + (90° kaydırılmış mesaj × 90° kaydırılmış taşıyıcı)</code> şeklindedir. Mesaj basit bir sinüs iken iki çarpımdan toplam kaç sinüs dalgası üretilir ve çıkışta neden yalnızca bir yan bant kalır?",
    options: [
      "İki sinüs üretilir; biri BPF ile süzülür.",
      "Üç sinüs üretilir; taşıyıcı ve bir yan bant bastırılır.",
      "Dört sinüs üretilir; dördü de aynı fazda toplanıp tek sinüs olur.",
      "Bir sinüs üretilir; yok edilecek yan bant hiç oluşmaz.",
      "Dört sinüs üretilir; aynı frekanslı iki tanesi aynı fazda toplanır, diğer ikisi 180° ters fazlı olduğu için birbirini yok eder."
    ],
    answer: 4,
    hint: "Her çarpım bir toplam ve bir fark frekansı üretir. İki çarpımda toplam kaç bileşen olur?",
    explanation: "Her çarpım <code>f_c + f_m</code> ve <code>f_c − f_m</code> bileşenlerini üretir; iki çarpımda toplam <strong>dört sinüs</strong> oluşur. Bunlardan aynı frekanstaki bir çift <strong>aynı fazdadır</strong> ve toplanarak tek sinüs olur; diğer çift <strong>180° ters fazlıdır</strong> ve birbirini yok eder. Böylece yan bant sonradan filtrelenmeden, üretim aşamasında yok edilir."
  },
  {
    id: "L5-19",
    lab: "Lab 05",
    type: "calc",
    difficulty: "Orta",
    question: "<code>f_m = 4 kHz</code> tek tonlu mesaj, taşıyıcı genliği aynı kalacak biçimde önce <code>m_a = 1</code> ile AM, sonra taşıyıcısı bastırılarak DSB-SC olarak iletiliyor. DSB-SC'nin AM'ye göre güç tasarrufu ve aynı mesajı <strong>SSB</strong> ile iletmenin gerektirdiği bant genişliği nedir?",
    options: [
      "%33.3 tasarruf; BW_SSB = 8 kHz",
      "%50 tasarruf; BW_SSB = 4 kHz",
      "≈ %66.7 tasarruf; BW_SSB = 4 kHz",
      "≈ %66.7 tasarruf; BW_SSB = 8 kHz",
      "%100 tasarruf; BW_SSB = 2 kHz"
    ],
    answer: 2,
    hint: "m_a = 1 iken her yan bandın gücü P_c / 4'tür. DSB-SC'de yalnızca P_c harcanmaz.",
    explanation: "AM'de <code>P_top = P_c (1 + m_a²/2) = 1.5 P_c</code> (<code>m_a = 1</code>). DSB-SC'de taşıyıcı gücü <code>P_c</code> harcanmadığından tasarruf <code>P_c / 1.5 P_c ≈ %66.7</code>'dir; <code>m_a &lt; 1</code> için daha da büyüktür (ön tartışmadaki 'en az %66' ifadesi).<br>AM ve DSB-SC <code>2 f_m = 8 kHz</code> bant gerektirirken SSB yalnızca bir yan bant ilettiği için <strong>BW = f_m = 4 kHz</strong> yeterlidir."
  },
  {
    id: "L5-20",
    lab: "Lab 05",
    type: "calc",
    difficulty: "Orta",
    question: "Lab 05 Step 6–7: SSB demodülatörünün RC LPF'sinde <code>C1 = 100 nF</code>, ölçülen potansiyometre değeri <code>R_pot = 318 Ω</code> ve mesaj frekansı <code>f_m = 5 kHz</code>'dir. LPF kesim frekansı (<code>f_cut</code>) ile mesaj bileşeninin bu filtredeki genlik çarpanı ve faz kayması nedir?",
    visual: {
      kind: "circuit",
      caption: "Lab 05 Step 6.3 — SSB Demodülatörü Ayarlanabilir RC LPF",
      schematic: "lpf_rc",
      params: { R: "R1 = 318 Ω (10 kΩ pot)", C: "C1 = 100 nF", pot: true, inLabel: "SSB × LO", outLabel: "Demodüle m(t)" }
    },
    options: [
      "f_cut ≈ 5.0 kHz, |H| ≈ 0.707, φ ≈ −45°",
      "f_cut ≈ 5.0 kHz, |H| ≈ 0.50, φ ≈ −90°",
      "f_cut ≈ 7.96 kHz, |H| ≈ 0.85, φ ≈ −32°",
      "f_cut ≈ 31.4 kHz, |H| ≈ 0.99, φ ≈ −9°",
      "f_cut ≈ 0.16 kHz, |H| ≈ 0.03, φ ≈ −88°"
    ],
    answer: 0,
    hint: "f_cut = 1 / (2π R C). İşaret frekansı tam kesim frekansına eşitse kazanç kaç dB'dir?",
    explanation: "<code>f_cut = 1 / (2π · 318 · 100×10⁻⁹) ≈ 5005 Hz ≈ 5.0 kHz</code>.<br><code>f_m = f_cut</code> olduğundan <code>|H(f_m)| = 1/√2 ≈ 0.707</code> (−3 dB) ve <code>φ = −arctan(1) = −45°</code>. Mesaj görünür ama belirgin zayıflar; <code>R_pot</code> biraz azaltılıp <code>f_cut</code> yükseltilirse (ör. 200 Ω ⇒ 7.96 kHz) zayıflama azalır."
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
    id: "L6-18",
    lab: "Lab 06",
    type: "scope",
    difficulty: "Orta",
    question: "Aşağıdaki osiloskop çıktısında (<code>CH1: 0.5 V/div</code>) DC ofseti çıkarılmış bir FM işareti görülmektedir. Tepe genliğini okuyarak <code>R_L = 50 Ω</code> yükteki toplam gücü bulunuz. Taşıyıcı genliği değiştirilmeden modülasyon indeksi <code>β = 4</code>'ten <code>β = 2</code>'ye indirilirse bu güç ne olur?",
    visual: {
      kind: "scope",
      caption: "Lab 06 — FM Zarf Genliğinden Toplam Güç Okuma (R_L = 50 Ω)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 50e-6,
      timePerDivLabel: "50 µs/div",
      traces: [
        { label: "CH1 (FM, β = 4)", color: "#f43f5e", vPerDiv: 0.5, posDiv: 0, wave: { type: "fm", Ac: 1.5, fm: 2000, fc: 25000, beta: 4 } }
      ]
    },
    options: [
      "45.0 mW; β yarıya inince 22.5 mW olur.",
      "22.5 mW; β yarıya inince 5.6 mW olur.",
      "22.5 mW; β yarıya inince 45.0 mW olur.",
      "22.5 mW; β'dan bağımsız olarak değişmez.",
      "45.0 mW; β'dan bağımsız olarak değişmez."
    ],
    answer: 3,
    hint: "Zarf sabit olduğundan V_rms = A_c / √2. AM'nin aksine FM'de güç modülasyon indeksine bağlı mıdır?",
    explanation: "Tepe genliği <code>A_c = 3 div × 0.5 V/div = 1.5 V ⇒ V_rms = 1.5/√2 ≈ 1.061 V</code>.<br><code>P = (1.061² / 50) × 1000 = 22.5 mW</code>.<br>FM'de taşıyıcı ve yan bantların RMS gerilimlerinin kareleri toplamı her zaman modüle edilmemiş taşıyıcınınkine eşittir; bu yüzden toplam güç <code>β</code> ile <strong>değişmez</strong>, yalnızca bileşenler arasındaki dağılım değişir."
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
  },
  {
    id: "L6-20",
    lab: "Lab 06",
    type: "scope",
    difficulty: "İleri",
    question: "Deney 12 ön tartışması (Şekil 2): Kare dalga mesajla (<code>CH0</code>) üretilmiş FM işaretinin ZCD çıkışı (<code>CH1</code>) aşağıda verilmiştir (<code>Timebase = 100 µs/div</code>). Darbe genişliği sabit <code>T_mark = 13 µs</code>, darbe yüksekliği <code>3.3 V</code>'tur. İki bölgedeki darbe aralıklarını okuyarak ideal LPF çıkışının hangi iki gerilim arasında değişeceğini bulunuz.",
    visual: {
      kind: "scope",
      caption: "Deney 12 Şekil 2 — Kare Dalga Mesaj (CH0) ve ZCD Darbe Treni (CH1)",
      xDivs: 10,
      yDivs: 8,
      timePerDivSec: 100e-6,
      timePerDivLabel: "100 µs/div",
      traces: [
        { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "square", amp: 1.2, freq: 1000 } },
        { label: "CH1 (ZCD Çıkışı)", color: "#22c55e", vPerDiv: 1.5, posDiv: -2.5, wave: { type: "zcd_pulses", msg: "square", Vhigh: 3.3, fm: 1000, fc: 15000, beta: 5, pulseWidthUs: 13 } }
      ]
    },
    options: [
      "3.30 V ve 0 V",
      "1.65 V ve 0.83 V",
      "0.43 V ve 0.21 V",
      "2.44 V ve 2.87 V",
      "0.86 V ve 0.43 V"
    ],
    answer: 4,
    hint: "V_avg = V_high · T_mark / T. Sık bölgede darbe aralığı 0.5 div, seyrek bölgede 1 div'dir.",
    explanation: "Sık bölge: <code>T = 0.5 div × 100 µs = 50 µs ⇒ D = 13/50 = 0.26 ⇒ V = 3.3 × 0.26 ≈ 0.86 V</code>.<br>Seyrek bölge: <code>T = 1 div × 100 µs = 100 µs ⇒ D = 13/100 = 0.13 ⇒ V = 3.3 × 0.13 ≈ 0.43 V</code>.<br>ZCD çıkışının DC bileşeni bu iki değer arasında, mesajdaki kare dalgayla birlikte geçiş yapar; LPF bu değişen DC'yi ayıklayarak mesajı geri kazanır."
  },
  {
    id: "L6-21",
    lab: "Lab 06",
    type: "calc",
    difficulty: "Orta",
    question: "Tek tonlu bir FM işaretinde anlık frekansın <code>12 kHz</code> ile <code>28 kHz</code> arasında salındığı ölçülüyor. Mesaj frekansı <code>f_m = 2 kHz</code> olduğuna göre taşıyıcı frekansı <code>f_c</code>, modülasyon indeksi <code>β</code> ve Carson bant genişliği (<code>BW</code>) nedir?",
    options: [
      "f_c = 20 kHz, β = 8, BW = 36 kHz",
      "f_c = 28 kHz, β = 4, BW = 20 kHz",
      "f_c = 20 kHz, β = 4, BW = 20 kHz",
      "f_c = 20 kHz, β = 4, BW = 16 kHz",
      "f_c = 16 kHz, β = 6, BW = 28 kHz"
    ],
    answer: 2,
    hint: "f_maks = f_c + Δf, f_min = f_c − Δf. Carson bandı salınım aralığından (2Δf) 2f_m kadar geniştir.",
    explanation: "<code>f_c = (28 + 12)/2 = 20 kHz</code>, <code>Δf = (28 − 12)/2 = 8 kHz</code>.<br><code>β = Δf / f_m = 8/2 = 4</code>.<br><code>BW = 2(Δf + f_m) = 2(8 + 2) = 20 kHz</code>. Salınım aralığı (<code>2Δf = 16 kHz</code>) doğrudan bant genişliği değildir."
  },
  {
    id: "L6-22",
    lab: "Lab 06",
    type: "practice",
    difficulty: "İleri",
    question: "Lab 06 Step 9'da <code>f_c = 25 kHz</code>, <code>Δf = 10 kHz</code> ve <code>f_m = 2 kHz</code> için ZCD çıkışına tek katlı RC LPF yerine 2. dereceden kademeli RC LPF kurulmasının gerekçesi nedir?",
    visual: {
      kind: "circuit",
      caption: "Lab 06 Step 9 — ZCD Çıkışına Bağlanan 2. Dereceden Kademeli RC LPF",
      schematic: "fm_lpf_2nd",
      params: { Rpot: "RV1 = 10 kΩ (pot)", Req: "R1∥R2 = 5 kΩ", C1: "C1 = 100 nF", C2: "C2 = 100 nF" }
    },
    options: [
      "En düşük darbe frekansı 35 kHz'dir; tek kat bu frekansı geçiremez.",
      "2. derece filtre mesajı yükselterek 3.3 V'a çıkarır.",
      "Tek katlı filtre yalnızca kare dalga mesajlarda çalışır.",
      "En düşük darbe frekansı 15 kHz olup 2 kHz mesaja yakındır; −20 dB/dek yetersiz kalıp dalgacık bırakır, 2. derece ise −40 dB/dek bastırır.",
      "2. derece filtre, darbe genişliğini mesajla orantılı hale getirir."
    ],
    answer: 3,
    hint: "f_min = f_c − Δf değerini hesaplayıp mesaj frekansıyla karşılaştırın; filtre derecesinin eğime etkisini hatırlayın.",
    explanation: "Darbe treninin en düşük frekansı <code>f_min = 25 − 10 = 15 kHz</code>'dir ve <code>2 kHz</code> mesaja bir dekattan daha yakındır. Tek katlı RC LPF yalnızca <code>−20 dB/dek</code> bastırdığından çıkışta üçgenimsi dalgacık (ripple) kalır. Föydeki malzemelerle (2×100 nF, 10 kΩ pot, 2×10 kΩ) kurulan ikinci dereceden yapı <strong>−40 dB/dek</strong> eğimle daha pürüzsüz bir mesaj verir."
  },
  {
    id: "L6-23",
    lab: "Lab 06",
    type: "practice",
    difficulty: "Temel",
    question: "Deney 11 ön tartışmasında FM üretiminin temelinde frekansı elektriksel olarak ayarlanabilen bir osilatör (ör. VCO) bulunduğu belirtilir. Giriş gerilimi <code>0 V</code> iken çıkış frekansı ne olur ve frekans sapmasının miktarını mesajın hangi özelliği belirler?",
    options: [
      "Osilatör durgun (merkez) frekansında çalışır; sapma miktarını mesajın genliği belirler.",
      "Osilatör durur (0 Hz); sapma miktarını mesajın frekansı belirler.",
      "Osilatör en yüksek frekansında çalışır; sapma miktarı sabittir.",
      "Osilatör durgun frekansında çalışır; sapma miktarını yalnızca yük direnci belirler.",
      "Osilatör mesaj frekansında çalışır; sapma miktarını taşıyıcı genliği belirler."
    ],
    answer: 0,
    hint: "FM'de taşıyıcının frekansını değiştirmek için mesajın genliği kullanılır.",
    explanation: "Giriş <code>0 V</code> iken osilatör <strong>durgun (serbest çalışma / merkez) frekansında</strong> işaret üretir. Gerilim 0 V'un üstüne çıktığında ya da altına indiğinde frekans da durgun frekansın üstüne ya da altına sapar; giriş geriliminin <strong>genliği</strong> ne kadar büyükse sapma o kadar büyüktür."
  },
  {
    id: "L6-24",
    lab: "Lab 06",
    type: "practice",
    difficulty: "Orta",
    question: "Deney 12 ön tartışmasına göre Sıfır Geçiş Dedektörü (ZCD), kare dalgaya dönüştürülmüş FM işaretinin hangi anlarında darbe üretir ve FM frekansı değiştiğinde darbe treninin hangi büyüklüğü sabit kalır?",
    options: [
      "Hem pozitif hem negatif her geçişte; boşluk süresi sabit kalır.",
      "Yalnızca mesajın sıfır geçişlerinde; görev döngüsü sabit kalır.",
      "Yalnızca tek yönlü geçişlerde (ya pozitif ya negatif); işaret (mark) süresi sabit kalır.",
      "FM işaretinin tepe noktalarında; darbe frekansı sabit kalır.",
      "Sabit zaman aralıklarında; işaret/boşluk oranı sabit kalır."
    ],
    answer: 2,
    hint: "Lab 06 Step 11: Görev döngüsünün değişebilmesi için işaret ve boşluk sürelerinden hangisi sabit olmalıdır?",
    explanation: "ZCD, işaret sıfır volttan her geçtiğinde <strong>ya pozitif ya da negatif geçişte, fakat ikisinde birden değil</strong> sabit süreli bir darbe üretir. İşaret (mark) süresi sabit kaldığından frekans değişimi <strong>boşluk (space) süresinin</strong>, dolayısıyla işaret/boşluk oranının ve görev döngüsünün değişmesiyle karşılanır."
  },
  {
    id: "L6-25",
    lab: "Lab 06",
    type: "calc",
    difficulty: "İleri",
    question: "Lab 06 Step 10'da 2. dereceden kademeli RC LPF (<code>R_eq = 5 kΩ</code>, <code>C1 = C2 = 100 nF</code>) için karakteristik kesim frekansının <code>f_c ≈ 0.75 kHz</code> olması isteniyor. Potansiyometre yaklaşık kaç ohm'a ayarlanmalıdır?",
    visual: {
      kind: "circuit",
      caption: "Lab 06 Step 10 — f_c ≈ 0.75 kHz İçin R_pot Ayarı",
      schematic: "fm_lpf_2nd",
      params: { Rpot: "RV1 = ? (10 kΩ pot)", Req: "R1∥R2 = 5 kΩ", C1: "C1 = 100 nF", C2: "C2 = 100 nF" }
    },
    options: ["225 Ω", "500 Ω", "2.1 kΩ", "5.0 kΩ", "900 Ω"],
    answer: 4,
    hint: "f_c = 1 / (2π √(R_pot · R_eq · C1 · C2)) bağıntısının karesini alıp R_pot'u yalnız bırakın.",
    explanation: "<code>R_pot = 1 / ((2π f_c)² · R_eq · C1 · C2)</code>.<br><code>(2π · 750)² ≈ 2.221×10⁷</code> ve <code>R_eq C1 C2 = 5000 · (100×10⁻⁹)² = 5×10⁻¹¹</code>.<br><code>R_pot ≈ 1 / (2.221×10⁷ · 5×10⁻¹¹) ≈ 900 Ω</code>. (Kesim frekansı <code>1/√R_pot</code> ile orantılıdır: 500 Ω'daki ≈ 1.01 kHz'i düşürmek için direnç artırılır.)"
  },
  {
    id: "L6-26",
    lab: "Lab 06",
    type: "calc",
    difficulty: "Temel",
    question: "Lab 06 Step 3'te osiloskop ekranında (yatayda <code>10 div</code>) mesaj işaretinin tam <strong>2 periyodunun</strong> görünmesi isteniyor. <code>f_m = 2.5 kHz</code> için Timebase değeri ne olmalıdır ve <code>f_c = 25 kHz</code> iken bu ekranda ortalama kaç taşıyıcı periyodu yer alır?",
    options: [
      "40 µs/div; 10 periyot",
      "80 µs/div; 20 periyot",
      "100 µs/div; 25 periyot",
      "160 µs/div; 40 periyot",
      "800 µs/div; 200 periyot"
    ],
    answer: 1,
    hint: "Time/div = 2 T_m / 10. Tek tonlu FM'de tam mesaj periyotları boyunca ortalama frekans f_c'dir.",
    explanation: "<code>T_m = 1/2.5 kHz = 400 µs</code>; ekran <code>2 T_m = 800 µs</code> olmalıdır ⇒ <code>800 / 10 = 80 µs/div</code> (<code>1/(5 f_m)</code>).<br>Tam mesaj periyotlarında frekans sapmaları birbirini götürdüğünden ortalama frekans <code>f_c</code>'dir: <code>25 kHz × 800 µs = 20</code> taşıyıcı periyodu."
  }
];
