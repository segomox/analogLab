/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Soru Bankası Bölüm B (36 Soru)
 * Kapsam: Lab 04 (12 soru), Lab 05 (12 soru), Lab 06 (12 soru)
 * ============================================================================ */

window.QUESTIONS_B = [
  /* ======================= LAB 04: FREKANS UZAYI / DSA (12) ======================= */
  {
    id: "L4-01",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Temel",
    question: "NI ELVIS II DSA ekranında (<code>Linear, RMS</code>) bir <strong>DSB-SC</strong> işaretinin spektrumu aşağıda verilmiştir. Yük direnci <code>R_L = 50 Ω</code> olduğuna göre, bu işaretin mesaj frekansı <code>f_m</code>, taşıyıcı frekansı <code>f_c</code> ve bant genişliği <code>BW</code> sırasıyla nedir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 Section 1 — DSB-SC İşareti DSA Spektrumu (R_L = 50 Ω)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH0 (Linear / RMS)",
      headerRight: "Span: 50 kHz",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 1.0,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 17, amp: 0.60, role: "sideband", label: "17 kHz\n0.60 Vrms" },
        { f: 20, amp: 0.03, role: "carrier", dashed: true, label: "20 kHz\n≈0" },
        { f: 23, amp: 0.60, role: "sideband", label: "23 kHz\n0.60 Vrms" }
      ]
    },
    options: [
      "f_m = 6 kHz, f_c = 20 kHz, BW = 12 kHz",
      "f_m = 3 kHz, f_c = 20 kHz, BW = 6 kHz",
      "f_m = 3 kHz, f_c = 17 kHz, BW = 3 kHz",
      "f_m = 20 kHz, f_c = 3 kHz, BW = 6 kHz",
      "f_m = 6 kHz, f_c = 23 kHz, BW = 6 kHz"
    ],
    answer: 1,
    hint: "LSB = f_c − f_m = 17 kHz, USB = f_c + f_m = 23 kHz.",
    explanation: "<code>f_c = (f_USB + f_LSB) / 2 = (23 + 17) / 2 = 20 kHz</code>.<br><code>f_m = (f_USB − f_LSB) / 2 = (23 − 17) / 2 = 3 kHz</code>.<br><code>BW = f_USB − f_LSB = 2 f_m = 6 kHz</code>."
  },
  {
    id: "L4-02",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Orta",
    question: "Yukarıdaki gibi bir NI ELVIS II DSA ölçümünde <strong>AM</strong> işaretinin spektrumu aşağıda gösterilmiştir. Yük direnci <code>R_L = 50 Ω</code> için taşıyıcı gücü <code>P_c</code>, tek bir yan bant gücü <code>P_LSB</code> ve toplam AM gücü kaç <code>mW</code>'tır?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 Step 7 — AM İşareti DSA Spektrumu (R_L = 50 Ω)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 50 kHz",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 1.2,
      ySteps: 6,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 16, amp: 0.40, role: "sideband", label: "LSB: 16 kHz\n0.40 Vrms" },
        { f: 20, amp: 1.00, role: "carrier", label: "Taşıyıcı: 20 kHz\n1.00 Vrms" },
        { f: 24, amp: 0.40, role: "sideband", label: "USB: 24 kHz\n0.40 Vrms" }
      ]
    },
    options: [
      "P_c = 20 mW, P_LSB = 3.2 mW, P_top = 26.4 mW",
      "P_c = 20 mW, P_LSB = 8.0 mW, P_top = 36.0 mW",
      "P_c = 10 mW, P_LSB = 1.6 mW, P_top = 13.2 mW",
      "P_c = 20 mW, P_LSB = 1.6 mW, P_top = 23.2 mW",
      "P_c = 50 mW, P_LSB = 8.0 mW, P_top = 66.0 mW"
    ],
    answer: 0,
    hint: "Her bileşenin gücü P(mW) = (V_rms² / R_L) × 1000 formülüyle hesaplanır.",
    explanation: "Taşıyıcı gücü: <code>P_c = (1.00² / 50) × 1000 = 20 mW</code>.<br>Alt yan bant gücü: <code>P_LSB = (0.40² / 50) × 1000 = (0.16 / 50) × 1000 = 3.2 mW</code> (aynı şekilde <code>P_USB = 3.2 mW</code>).<br>Toplam güç: <code>P_top = 20 + 3.2 + 3.2 = 26.4 mW</code>."
  },
  {
    id: "L4-03",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "İleri",
    question: "Aşağıdaki DSA ekranında bir AM işaretinin RMS gerilim spektrumu verilmiştir. Bu spektrumdan <strong>modülasyon indeksi <code>m_a</code></strong> kaç olarak bulunur?",
    visual: {
      kind: "spectrum",
      caption: "DSA Spektrumundan AM Modülasyon İndeksi (m_a) Bulma",
      headerLeft: "NI ELVIS II DSA — Linear / RMS",
      headerRight: "Span: 60 kHz",
      fMin: 0,
      fMax: 60,
      xStep: 10,
      yMax: 1.0,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 25, amp: 0.24, role: "sideband", label: "25 kHz\n0.24 Vrms" },
        { f: 30, amp: 0.80, role: "carrier", label: "30 kHz\n0.80 Vrms" },
        { f: 35, amp: 0.24, role: "sideband", label: "35 kHz\n0.24 Vrms" }
      ]
    },
    options: ["0.30", "0.48", "0.60", "0.75", "0.80"],
    answer: 2,
    hint: "AM spektrumunda tek bir yan bandın genliği V_SB = (m_a / 2) · V_c ilişkisini sağlar!",
    explanation: "Tek tonlu AM'de her yan bandın RMS gerilimi taşıyıcı RMS geriliminin <code>m_a / 2</code> katıdır:<br><code>V_SB / V_c = m_a / 2 ⇒ m_a = 2 × (V_SB / V_c) = 2 × (0.24 / 0.80) = 0.60</code> (%60 modülasyon)."
  },
  {
    id: "L4-04",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Orta",
    question: "Lab 04 Section 2 Step 10: Bir DSB-SC işareti (<code>f_m = 3 kHz, f_c = 20 kHz</code>) Yerel Osilatör (<code>20 kHz</code>) ile çarpıldıktan sonra <strong>LPF'den geçirilmeden önce</strong> NI ELVIS II DSA ile inceleniyor. Spektrumda (DC ofset hariç) hangi frekanslarda tepeler gözlemlenir?",
    visual: {
      kind: "spectrum",
      caption: "Lab 04 Step 10 — DSB × LO (LPF Öncesi) Frekans Spektrumu",
      headerLeft: "NI ELVIS II DSA — SCOPE CH0 (LPF Öncesi)",
      headerRight: "Span: 60 kHz",
      fMin: 0,
      fMax: 60,
      xStep: 10,
      yMax: 1.0,
      ySteps: 5,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 3, amp: 0.72, role: "message", label: "1. Tepe\n3 kHz" },
        { f: 37, amp: 0.36, role: "sideband", label: "2. Tepe\n37 kHz" },
        { f: 43, amp: 0.36, role: "sideband", label: "3. Tepe\n43 kHz" }
      ]
    },
    options: [
      "3 kHz ve 20 kHz",
      "17 kHz ve 23 kHz",
      "3 kHz, 37 kHz ve 43 kHz",
      "3 kHz, 20 kHz ve 40 kHz",
      "Yalnızca 3 kHz"
    ],
    answer: 2,
    hint: "DSB × LO çarpımı f_m ile 2f_c − f_m ve 2f_c + f_m bileşenlerini üretir.",
    explanation: "<code>DSB × LO</code> sonucunda mesaj <code>f_m = 3 kHz</code>'de (genliği her bir yüksek yan bandın iki katı) geri kazanılırken, yüksek frekanslı terimler <code>2f_c − f_m = 37 kHz</code> ve <code>2f_c + f_m = 43 kHz</code> konumlarında oluşur. Ardından bağlanan LPF bu 37 ve 43 kHz bileşenlerini süzer."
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
    question: "İki tonlu mesaj (<code>f_m1 = 500 Hz</code> ve <code>f_m2 = 2000 Hz</code>) ile <code>f_c = 10 kHz</code> taşıyıcı kullanılarak bir AM işareti üretiliyor (Lab 04 ön hazırlık Part C). Bu AM işaretinin spektrumunda kaç tepe vardır ve bant genişliği (<code>BW</code>) kaç Hz'dir?",
    options: [
      "3 tepe, BW = 2500 Hz",
      "4 tepe, BW = 4000 Hz",
      "5 tepe (8, 9.5, 10, 10.5, 12 kHz), BW = 4000 Hz",
      "5 tepe (8, 9.5, 10, 10.5, 12 kHz), BW = 2000 Hz",
      "6 tepe, BW = 5000 Hz"
    ],
    answer: 2,
    hint: "Taşıyıcı (10 kHz) + her iki mesaj tonu için alt/üst yan bantlar. BW = 2 f_m,max.",
    explanation: "Bileşenler: <code>10 − 2 = 8 kHz</code>, <code>10 − 0.5 = 9.5 kHz</code>, taşıyıcı <code>10 kHz</code>, <code>10 + 0.5 = 10.5 kHz</code> ve <code>10 + 2 = 12 kHz</code> (toplam <strong>5 tepe</strong>). Bant genişliği: <code>BW = 12 − 8 = 4 kHz = 4000 Hz = 2 f_m,max</code>."
  },
  {
    id: "L4-07",
    lab: "Lab 04",
    type: "practice",
    difficulty: "Temel",
    question: "Bir AM işaretinde mesaj genliği ve taşıyıcı genliği sabit tutulup modülasyon indeksi <code>m_a = 1.0</code>'dan <code>m_a = 0.5</code>'e düşürüldüğünde DSA güç spektrumu (mW) nasıl değişir?",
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
    type: "calc",
    difficulty: "Orta",
    question: "DSA spektrumunda bir DSB-SC işaretinin iki yan bandı da <code>0.50 Vrms</code> olarak okunuyor. Eğer güç hesabında yük direnci <code>R_L = 50 Ω</code> yerine <code>R_L = 1 kΩ</code> olarak verilirse hesaplanan toplam güç nasıl değişir?",
    options: [
      "20 kat artar (10 mW → 200 mW)",
      "20 kat azalır (10 mW → 0.5 mW)",
      "2 kat azalır (10 mW → 5 mW)",
      "Değişmez, her ikisinde de 10 mW'tır",
      "400 kat azalır"
    ],
    answer: 1,
    hint: "P = V_rms² / R_L; direnç paydada yer alır.",
    explanation: "<code>R_L = 50 Ω</code> için: <code>P_top = 2 × (0.50² / 50) × 1000 = 2 × 5 = 10 mW</code>.<br><code>R_L = 1000 Ω</code> için: <code>P_top = 2 × (0.50² / 1000) × 1000 = 0.5 mW</code>. Direnç 20 kat arttığından güç <strong>20 kat azalır</strong>."
  },
  {
    id: "L4-11",
    lab: "Lab 04",
    type: "spectrum",
    difficulty: "Orta",
    question: "Aşağıdaki DSA spektrumu (<code>Span: 100 kHz</code>) aynı mesaj ve aynı taşıyıcıyla üretilmiş iki farklı modülasyonu (Kırmızı ve Mavi) göstermektedir. Bu grafiğe göre aşağıdakilerden hangisi doğrudur?",
    visual: {
      kind: "spectrum",
      caption: "Aynı Mesaj ve Taşıyıcı İçin İki Modülasyonun Spektrum Karşılaştırması",
      headerLeft: "NI ELVIS II DSA — Karşılaştırma",
      headerRight: "f_c = 25 kHz",
      fMin: 0,
      fMax: 50,
      xStep: 5,
      yMax: 1.2,
      ySteps: 6,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 21, amp: 0.45, color: "#38bdf8", label: "21 kHz" },
        { f: 25, amp: 1.00, color: "#f43f5e", label: "25 kHz (Sadece A)" },
        { f: 29, amp: 0.45, color: "#38bdf8", label: "29 kHz" }
      ]
    },
    options: [
      "Her iki modülasyonun da bant genişliği 8 kHz'dir; 25 kHz taşıyıcıyı içeren AM, içermeyen DSB-SC'dir.",
      "AM'nin bant genişliği 8 kHz, DSB-SC'nin bant genişliği 4 kHz'dir.",
      "25 kHz tepesini içeren sinyal SSB, diğeri FM'dir.",
      "Mesaj frekansı f_m = 8 kHz'dir.",
      "DSB-SC'nin verimi AM'den daha düşüktür."
    ],
    answer: 0,
    hint: "Her ikisi de 21 kHz ve 29 kHz yan bantlarına sahip; fark yalnızca 25 kHz taşıyıcısının varlığıdır.",
    explanation: "Hem AM hem DSB-SC aynı mesaj (<code>f_m = 4 kHz</code>) için <strong>aynı bant genişliğine</strong> (<code>BW = 29 − 21 = 8 kHz = 2f_m</code>) sahiptir. Temel spektral fark, AM'de <code>25 kHz</code> taşıyıcı tepesinin bulunması, DSB-SC'de bastırılmış olmasıdır."
  },
  {
    id: "L4-12",
    lab: "Lab 04",
    type: "practice",
    difficulty: "Orta",
    question: "Lab 04'te STM32 DAC çıkışından alınan DSB veya AM sinyali DSA ile incelendiğinde <code>0 Hz</code> (DC) noktasında yaklaşık <code>1.65 V</code> civarında yüksek bir tepe görülmesinin sebebi nedir?",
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

  /* ======================= LAB 05: SSB MODÜLASYON & DEMODÜLASYON (12) ======================= */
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
        { f: 20, amp: 0.02, role: "carrier", dashed: true, label: "Taşıyıcı (20 kHz)\n≈ 0 Vrms" },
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
    question: "Lab 05 ön hazırlık Part A Question 3'ten esinlenilmiştir: Fazlama yöntemiyle SSB-USB üretilirken Hilbert filtresi kolundaki kazanç ayarı bozulup iki kolun genliği eşitlenmezse DSA spektrumunda aşağıdakine benzer bir görüntü oluşur. Bu durumun sebebi nedir?",
    visual: {
      kind: "spectrum",
      caption: "Fazlama Yönteminde Kazanç Uyumsuzluğu Sonucu Oluşan Spektrum",
      headerLeft: "NI ELVIS II DSA — Kusurlu SSB-USB",
      headerRight: "f_c = 20 kHz, f_m = 2 kHz",
      fMin: 10,
      fMax: 30,
      xStep: 2,
      yMax: 1.2,
      ySteps: 6,
      xUnit: "kHz",
      yUnit: "Vrms",
      peaks: [
        { f: 18, amp: 0.35, role: "warn", label: "Sızan LSB\n18 kHz (0.35)" },
        { f: 22, amp: 0.95, role: "sideband", label: "USB\n22 kHz (0.95)" }
      ]
    },
    options: [
      "Taşıyıcı frekansı 2 kHz kaymıştır.",
      "İki koldaki genlik dengesi bozulduğu için istenmeyen alt yan bant (18 kHz LSB) tamamen yok edilemez (sızar) ve sinyal saf SSB olmaktan çıkar.",
      "Hilbert filtresi DC bileşen eklemiştir.",
      "LSB bilinçli olarak USB'den büyük yapılmıştır.",
      "Bant genişliği yarıya inmiştir."
    ],
    answer: 1,
    hint: "a·cos(ω_m t)cos(ω_c t) − b·sin(ω_m t)sin(ω_c t) ifadesinde a ≠ b ise ne kalır?",
    explanation: "<code>a cos(ω_m t)cos(ω_c t) − b sin(ω_m t)sin(ω_c t) = ((a+b)/2) cos((ω_c+ω_m)t) + ((a−b)/2) cos((ω_c−ω_m)t)</code>.<br>İki kolun genliği eşit (<code>a = b</code>) değilse istenmeyen yan bant (<code>(a−b)/2</code>) tamamen bastırılamaz ve spektrumda sızıntı tepe olarak görünür."
  },
  {
    id: "L5-07",
    lab: "Lab 05",
    type: "practice",
    difficulty: "Orta",
    question: "SSB koherent demodülasyonunda Yerel Osilatör (LO) frekansında <code>Δf = +200 Hz</code> kadar bir <strong>frekans hatası</strong> varsa, demodüle edilen konuşma/ses sinyalinde ne etki oluşur?",
    options: [
      "Sinyal tamamen sıfırlanır (quadrature null).",
      "Mesajın tüm frekans bileşenleri 200 Hz kayar; konuşma sesi tizleşip doğal olmayan ('Donald Duck' benzeri) bir tona dönüşür.",
      "Sadece genlik %10 azalır, ses tonu değişmez.",
      "Konuşma hızı iki katına çıkar.",
      "Hiçbir bozulma olmaz."
    ],
    answer: 1,
    hint: "USB (f_c + f_m) sinyalini (f_c − Δf) veya (f_c + Δf) ile çarptığınızda fark frekansı ne olur?",
    explanation: "SSB'de LO frekans hatası <code>Δf</code>, geri kazanılan mesajın tüm frekans bileşenlerini <code>f_m ∓ Δf</code> şeklinde kaydırır. Harmonik ilişkiler bozulduğu için insan sesinde karakteristik 'Donald Duck' bozulması meydana gelir."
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
    type: "practice",
    difficulty: "Orta",
    question: "Lab 05 ön hazırlık Part B (Filtreleme yöntemiyle SSB): <code>f_m = 100 Hz</code> mesajı doğrudan <code>f_c = 5000 Hz</code> taşıyıcıyla DSB yapıp tek aşamada filtrelemek yerine neden önce <code>c1 = 1000 Hz</code> sonra <code>c2 = 5000 Hz</code> olmak üzere <strong>iki aşamalı modülasyon ve BPF</strong> tercih edilir?",
    options: [
      "Bant genişliğini 2 kat artırmak için",
      "Yüksek taşıyıcı frekansında (5000 Hz) yan bantlar birbirine çok yakın (4900 Hz ve 5100 Hz; bağıl ayrım çok küçük) olduğundan tek aşamada aşırı keskin/yüksek Q'lu BPF tasarlamak çok zordur; iki aşama filtre geçiş bandı gereksinimini büyük ölçüde gevşetir.",
      "İki aşamada taşıyıcıyı geri eklemek için",
      "Hilbert filtresi kullanmak zorunda kalmamak için tek yol 5000 Hz'dir",
      "Güç verimini %33.3'e düşürmek için"
    ],
    answer: 1,
    hint: "1000 Hz etrafında 900 Hz vs 1100 Hz ayırmak mı kolaydır, 5000 Hz etrafında 4900 Hz vs 5100 Hz ayırmak mı?",
    explanation: "İlk aşamada <code>1000 Hz</code>'de 900 Hz ve 1100 Hz yan bantları kolayca ayrılır (ör. USB = 1100 Hz). İkinci aşamada <code>5000 Hz</code> ile çarpıldığında bileşenler <code>5000 − 1100 = 3900 Hz</code> ve <code>5000 + 1100 = 6100 Hz</code> olarak <strong>2200 Hz</strong> ayrılır; böylece ikinci BPF çok kolay ve ucuz tasarlanır."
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

  /* ======================= LAB 06: FM MODÜLASYON & ZCD DEMODÜLASYON (12) ======================= */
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
      headerRight: "f_c = 25 kHz, f_m = 2 kHz, β = 2.405",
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
        { f: 25, amp: 0.01, role: "carrier", dashed: true, label: "25 kHz\nJ0≈0!" },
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
        { label: "CH1 (ZCD Çıkış)", color: "#22c55e", vPerDiv: 1.5, posDiv: -2.6, wave: { type: "zcd_pulses", Vhigh: 3.3, fm: 2000, fc: 22000, beta: 4.5, pulseWidthUs: 13 } }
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
    type: "practice",
    difficulty: "Orta",
    question: "ZCD FM demodülatörünün girişindeki <strong>Karşılaştırıcı (Comparator)</strong> bloğunun görevi nedir?",
    options: [
      "FM sinyalinin frekansını yarıya indirmek",
      "Gelen sinüzoidal (ve gürültüyle genliği bozulmuş olabilen) FM sinyalini aşırı kırparak sabit genlikli kare dalgaya çevirmek ve ZCD için temiz tetikleme kenarları üretmek",
      "FM sinyalini AM sinyaline dönüştürmek",
      "Yüksek frekanslı harmonikleri süzüp doğrudan mesajı çıkarmak",
      "Taşıyıcıyla aynı frekansta yerel osilatör üretmek"
    ],
    answer: 1,
    hint: "Lab 06 Figure 1'deki ilk blok: FM sinyali → [Karşılaştırıcı] → [ZCD].",
    explanation: "Karşılaştırıcı, FM sinyalini aşırı kırparak temiz bir kare dalgaya dönüştürür. Bu işlem hem genlikteki kanal gürültüsünü temizler (sınırlayıcı etki) hem de ZCD'nin her sıfır geçişi güvenilir biçimde tetiklemesini sağlar."
  },
  {
    id: "L6-12",
    lab: "Lab 06",
    type: "spectrum",
    difficulty: "Orta",
    question: "Aşağıdaki DSA ekranında bir FM işaretinin anlamlı yan bantları <code>13 kHz</code> ile <code>37 kHz</code> arasında (<code>f_c = 25 kHz, f_m = 2 kHz</code>) görülmektedir. Bu spektrumdan ölçülen yaklaşık bant genişliği ve buna karşılık gelen modülasyon indeksi <code>β</code> yaklaşık kaçtır?",
    visual: {
      kind: "spectrum",
      caption: "Lab 06 Step 7 — FM Bessel Spektrumu (f_c = 25 kHz, f_m = 2 kHz)",
      headerLeft: "NI ELVIS II DSA — SCOPE CH1 (Linear / RMS)",
      headerRight: "Span: 50 kHz",
      fMin: 7,
      fMax: 43,
      xStep: 4,
      yMax: 0.55,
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
    hint: "BW_ölçülen = f_üst,maks − f_alt,min. Sonra BW ≈ 2(β + 1) f_m formülünden β'yı çekin.",
    explanation: "Ölçülen bant genişliği: <code>BW = 37 − 13 = 24 kHz</code>.<br>Carson kuralından: <code>24 = 2(β + 1) · 2 ⇒ β + 1 = 6 ⇒ β = 5</code>."
  }
];
