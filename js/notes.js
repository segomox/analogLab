/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Zengin ve Sade Konu Anlatımı (Lab 01–06)
 * (Her Labda Nelerle Uğraştık Özeti + Temel Formüller + Osiloskop/DSA/Devre Görselleri)
 * ============================================================================ */

window.STUDY_NOTES = [
  {
    title: "Lab 01 — Pasif Filtreler (LPF, HPF, BPF)",
    labWork: "Breadboard üzerinde sırasıyla pasif RC LPF (<code>2.2 kΩ, 15 nF</code>), RC HPF (<code>15 nF, 2.2 kΩ</code>) ve paralel LC tanklı BPF (<code>2.2 kΩ, 1 mH ∥ 220 nF</code>) kurduk. NI ELVIS II Fonksiyon Üreteci (<code>2 Vpp, 0 V DC</code>) ile önce sinüs frekans taraması (<code>1–9 kHz</code>; BPF'de <code>1–50 kHz</code>) yapıp <code>Scope CH0/CH1</code>'den genlik tablosu doldurduk; ardından kare dalga (LPF'de <code>4 kHz</code>, HPF'de <code>2 kHz</code>, BPF'de <code>3.3 kHz</code>) verip harmonik süzmeyi osiloskopta gözlemledik. BNC–timsah klips toprak (GND) bağlantısını yapmadan ölçümün bozulduğunu gördük.",
    formulas: [
      "<code>f_c = 1 / (2π R C) ≈ 4.82 kHz</code> (LPF/HPF)",
      "<code>|H_LPF(f)| = 1 / √(1 + (f/f_c)²)</code>",
      "<code>|H_HPF(f)| = (f/f_c) / √(1 + (f/f_c)²)</code>",
      "<code>Kazanç (dB) = 20 log₁₀(V_out,pp / V_in,pp)</code>",
      "<code>φ = −360° · (Δt / T) = −arctan(f/f_c)</code>",
      "<code>f_0 = 1 / (2π √(L C)) ≈ 10.73 kHz</code> (BPF)",
      "<code>τ = R C = 33 µs</code> • Kare dalga: <code>f, 3f, 5f, ...</code>"
    ],
    points: [
      "<strong>NI ELVIS II Ölçüm Düzeni:</strong> Fonksiyon üreteci (<code>FGEN</code>) standart olarak <code>2 Vpp</code> genlik ve <code>0 V</code> DC ofsete ayarlanır; <code>Scope CH0</code> filtre girişini, <code>Scope CH1</code> filtre çıkışını ölçer. Osiloskoptan genlik oranı ve dB kazanç: <code>|H(f)| = V_CH1,pp / V_CH0,pp</code>, <code>Kazanç (dB) = 20 log₁₀(|H(f)|)</code>.",
      "<strong>RC Alçak Geçiren Filtre (LPF):</strong> Seri <code>R1 = 2.2 kΩ</code>, toprağa paralel <code>C1 = 15 nF</code>. Kesim frekansı <code>f_c = 1 / (2π R C) ≈ 4.82 kHz</code>. Kesim frekansında çıkış girişin <code>1/√2 ≈ 0.707</code> katına (−3 dB, <code>2 Vpp → 1.41 Vpp</code>) iner ve faz <code>−45°</code> geridedir.",
      "<strong>Osiloskoptan Faz Kayması (φ) ve Frekans Okuma:</strong> Sinyal periyodu <code>T = (bölme sayısı) × Timebase</code> ile bulunur (<code>f = 1/T</code>). CH0 ve CH1 sıfır geçişleri arasındaki gecikme <code>Δt</code> okunarak faz farkı <code>φ = −360° × (Δt / T)</code> hesaplanır (<code>Δt = T/8 ⇒ φ = −45°</code>).",
      "<strong>Kare Dalga + LPF (Step 8):</strong> Kare dalga yalnızca tek harmonikleri (<code>f, 3f, 5f, ...</code>) içerir. <code>4000 Hz</code> kare dalga LPF'ye verildiğinde <code>4 kHz</code> temel bileşen geçer, <code>12 kHz</code> (3. harmonik) ve üstü bastırılır; çıkış gecikmeli bir <strong>4000 Hz sinüse</strong> yaklaşır.",
      "<strong>RC Yüksek Geçiren Filtre (HPF, Step 9–12):</strong> Seri <code>C2 = 15 nF</code>, toprağa <code>R2 = 2.2 kΩ</code> (<code>f_c ≈ 4.82 kHz</code>). <code>2000 Hz</code> kare dalgada temel bileşen bastırılıp yüksek harmonikler geçtiği için çıkış her kenarda <strong>üstel sönümlenen türev iğneleri</strong> (<code>τ = RC = 33 µs</code>) şeklindedir.",
      "<strong>Paralel LC Tanklı BPF (Step 13–16):</strong> Seri <code>R3 = 2.2 kΩ</code> ve toprağa paralel <code>L1 = 1 mH ∥ C3 = 220 nF</code> (<code>f_0 ≈ 10.73 kHz</code>). Düşük frekansta <code>L1</code>, yüksek frekansta <code>C3</code> çıkışı GND'ye çeker. <code>3300 Hz</code> kare dalganın <strong>3. harmoniği (9900 Hz)</strong> geçiş bandına düştüğünden çıkışta <strong>9900 Hz sinüs</strong> gözlenir.",
      "<strong>Lab Pratiği:</strong> BNC–timsah klips kablolarının siyah (GND) ucu mutlaka devre GND'sine bağlanmalıdır; aksi halde ortak referans oluşmaz ve ekranda 50 Hz şebeke gürültüsü / yüzen sinyal görülür."
    ],
    visuals: [
      {
        kind: "scope",
        caption: "Osiloskop Örneği (Lab 01 Step 8) — 4 kHz Kare Dalganın RC LPF Çıkışında Fiziksel Sinüse Dönüşümü ve Faz Gecikmesi",
        xDivs: 10,
        yDivs: 8,
        timePerDivSec: 100e-6,
        timePerDivLabel: "100 µs/div",
        traces: [
          { label: "CH0 (4 kHz Kare)", color: "#38bdf8", vPerDiv: 1, posDiv: 1.8, wave: { type: "square", amp: 1, freq: 4000 } },
          { label: "CH1 (LPF Çıkış)", color: "#22c55e", vPerDiv: 1, posDiv: -1.8, wave: { type: "lpf_square", amp: 1, freq: 4000, fc: 4823 } }
        ]
      },
      {
        kind: "circuit",
        caption: "Devre Şeması (Lab 01 Section 3) — Paralel LC Tanklı Pasif BPF (f_0 ≈ 10.73 kHz)",
        schematic: "bpf_rlc",
        params: { R: "R3 = 2.2 kΩ", L: "L1 = 1 mH", C: "C3 = 220 nF" }
      }
    ]
  },
  {
    title: "Lab 02 — DSB-SC Modülasyon ve Koherent Demodülasyon",
    labWork: "Mikrodenetleyici kartının <code>0–3.3 V</code> DAC çıkışlarından mesajı (<code>CH0</code>, <code>0 V</code> dikey pozisyon) ve DSB-SC sinyalini (<code>CH1</code>, <code>−3.3 V</code> dikey pozisyon) osiloskopta çakışmadan altlı üstlü izledik. Ardından kart içinde <code>DSB × LO</code> çarpımını gözlemleyip breadboard'da kurduğumuz harici RC LPF'ye (<code>10 kΩ pot + 100 nF</code>) verdik; en temiz mesajı görene kadar potansiyometreyi ayarlayıp devreden ayırarak direncini ölçtük ve <code>f_cut</code> hesapladık. Son bölümde LO faz farkını <code>0, π/4, π/2, π</code> yaparak <code>cos(φ)</code> ölçeklenmesini ve <code>π/2</code>'de sinyalin sıfırlanmasını ölçtük.",
    formulas: [
      "<code>s_DSB(t) = m(t) cos(2π f_c t)</code> • <code>BW = 2 f_m</code> • <code>η = %100</code>",
      "<code>A cos(ω_m t)cos(ω_c t) = (A/2)cos((ω_c−ω_m)t) + (A/2)cos((ω_c+ω_m)t)</code>",
      "<code>P_top = A² / (4 R_L)</code> (tek ton, <code>A</code>: zarf tepe gerilimi)",
      "<code>s_DSB(t) cos(ω_c t + φ) = ½ m(t) cos(φ) + ½ m(t) cos(2ω_c t + φ)</code>",
      "<code>f_cut = 1 / (2π R_pot C1)</code> • <code>f_m &lt; f_cut ≪ 2f_c − f_m</code>"
    ],
    points: [
      "<strong>Donanım ve Osiloskop Ayarı:</strong> Mikrodenetleyici DAC çıkışları tek kutuplu (<code>0–3.3 V</code>, <code>+1.65 V</code> DC ofsetli) olduğundan üst yarıda mesajı (<code>CH0 = DAC_CH2</code>, <code>Vertical Position = 0 V</code>), alt yarıda modüleli sinyali (<code>CH1 = DAC_CH1</code>, <code>Vertical Position = −3.3 V</code>) çakışmadan izlemek için dikey pozisyon kaydırılır.",
      "<strong>DSB-SC İşareti:</strong> <code>s_DSB(t) = m(t) cos(2π f_c t)</code>. Taşıyıcı bastırılmıştır; tek tonlu mesajda yalnızca <strong>2 sinüs</strong> (<code>f_c − f_m</code> ve <code>f_c + f_m</code>) iletilir. Bant genişliği <code>BW = 2 f_m</code>, modülasyon verimi <code>η = %100</code>. Zaman uzayında zarf tepe genliği <code>A</code> ise her yan bandın tepe genliği <code>A/2</code> ve toplam güç <code>P = A² / (4 R_L)</code> olur.",
      "<strong>Osiloskopta Okuma:</strong> Mesajın her sıfır geçişinde zarf sıfıra iner ve taşıyıcıda <strong>180° faz terslenmesi</strong> oluşur (bu yüzden zarf dedektörü <code>|m(t)|</code> üretip sinyali bozar). Dikkat: DSB-SC zarfında <strong>2 lob = 1 tam mesaj periyodu (T_m)</strong> eder!",
      "<strong>Koherent Demodülasyon & Harici RC LPF:</strong> <code>s_DSB(t) cos(ω_c t + φ) = ½ m(t) cos(φ) + ½ m(t) cos(2ω_c t + φ)</code>. Harici LPF (<code>R1 = 10 kΩ potansiyometre</code>, <code>C1 = 100 nF</code>, <code>f_cut = 1/(2π R_pot C1)</code>) <code>f_m &lt; f_cut ≪ 2f_c − f_m</code> olacak şekilde ayarlanarak <code>2f_c ± f_m</code> bileşenlerini bastırır.",
      "<strong>LO Faz Hatası (φ) & Taşıyıcı Seçimi:</strong> Çıkış <code>cos(φ)</code> ile ölçeklenir: <code>φ = 0</code> (maks.), <code>φ = π/4</code> (<code>0.707</code> kat), <code>φ = π/2</code> (<strong>sıfır — quadrature null</strong>), <code>φ = π</code> (maks. genlik, 180° ters faz). Aynı <code>f_m</code> için daha yüksek <code>f_c</code> seçildiğinde <code>2f_c ± f_m</code> mesajdan uzaklaşır ve RC LPF daha temiz süzer."
    ],
    visuals: [
      {
        kind: "scope",
        caption: "Osiloskop Örneği (Lab 02) — DSB-SC'de Sıfır Geçişte 180° Faz Terslenmesi ve 2 Zarf Lobu = 1 Mesaj Periyodu (T_m)",
        xDivs: 10,
        yDivs: 8,
        timePerDivSec: 100e-6,
        timePerDivLabel: "100 µs/div",
        traces: [
          { label: "CH0 (Mesaj 2 kHz)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "sine", amp: 1.4, freq: 2000 } },
          { label: "CH1 (DSB-SC)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.8, wave: { type: "dsb", A: 1.5, fm: 2000, fc: 24000 } }
        ]
      }
    ]
  },
  {
    title: "Lab 03 — AM Modülasyon ve Zarf Dedektörü",
    labWork: "Önce normal AM (<code>m_a ≤ 1</code>) işaretini osiloskopta mesajla birlikte izleyip ızgaradan <code>A_max, A_min</code> okuyarak <code>m_a</code> hesapladık. Ardından breadboard'da <code>1N4148</code> diyot, <code>10 kΩ</code> potansiyometre, seri <code>R2 = 100 Ω</code> koruma direnci ve <code>C1 = 100 nF</code> kondansatörle zarf dedektörü kurduk. Potansiyometreyi çevirerek hem çok küçük <code>τ</code>'daki taşıyıcı dalgacığını (ripple) hem çok büyük <code>τ</code>'daki diyagonal kırpılmayı gördük; en temiz çıkışta <code>τ = (R1 + R2) C1</code> hesapladık. Son adımda <code>m_a = 2</code> aşırı modülasyon verip zarf dedektörünün sinyali nasıl bozduğunu inceledik.",
    formulas: [
      "<code>s_AM(t) = A_c [1 + m_a cos(ω_m t)] cos(ω_c t)</code> • <code>BW = 2 f_m</code>",
      "<code>m_a = (A_max − A_min) / (A_max + A_min)</code> • <code>A_c = (A_max + A_min) / 2</code>",
      "<code>η = m_a² / (2 + m_a²)</code> (<code>m_a = 1 ⇒ η_max ≈ %33.3</code>)",
      "<code>τ = (R1 + R2) C1</code> (<code>R2 = 100 Ω</code>, <code>C1 = 100 nF</code>)",
      "<code>1/f_c ≪ τ ≪ 1/f_m</code> • <code>τ ≤ √(1 − m_a²) / (2π f_m m_a)</code>"
    ],
    points: [
      "<strong>AM İşareti (Step 5–6):</strong> <code>s_AM(t) = A_c [1 + m_a cos(2π f_m t)] cos(2π f_c t)</code>. Tek tonlu mesajda <strong>3 sinüs</strong> içerir: <code>f_c − f_m</code> (LSB), <code>f_c</code> (taşıyıcı), <code>f_c + f_m</code> (USB). Ayırt edici özelliği, <code>m_a ≤ 1</code> iken üst ve alt zarfın sıfırı kesip faz terslenmesine uğramadan mesaj dalga şeklini takip etmesidir.",
      "<strong>Osiloskoptan m_a, A_c, f_m ve f_c Okuma:</strong> Üst zarf tepe (<code>A_max</code>) ve çukur (<code>A_min</code>) değerlerinden: <code>m_a = (A_max − A_min) / (A_max + A_min)</code> ve <code>A_c = (A_max + A_min) / 2</code>. (Eğer tepeden tepeye <code>V_max,pp</code> ve <code>V_min,pp</code> okunursa <code>m_a</code> formülü aynıdır ancak <code>A_c = (V_max,pp + V_min,pp) / 4</code> olur!) Zarfın iki tepesi arası <code>T_m = 1/f_m</code>'yi verir.",
      "<strong>Güç Verimi ve Aşırı Modülasyon (Step 9–10):</strong> Tek tonlu AM'de <code>η = m_a² / (2 + m_a²)</code>; <code>m_a ≤ 1</code> için maksimum verim <code>m_a = 1</code>'de <strong>%33.3</strong>'tür. <code>m_a &gt; 1</code> (aşırı modülasyon) durumunda zarf sıfırı geçip katlanır; <strong>zarf dedektörü</strong> sinyali bozar ancak <strong>koherent demodülatör</strong> bozulmadan geri kazanabilir.",
      "<strong>Zarf Dedektörü Tasarımı (Step 7–8):</strong> <code>D1 = 1N4148</code> silisyum diyot (~0.6–0.7 V iletim eşiği) + paralel <code>(R1_pot + R2)</code> ve <code>C1 = 100 nF</code>. Zaman sabiti: <code>τ = (R1 + R2) C1</code> (<code>R2 = 100 Ω</code> potansiyometre sıfırlandığında DAC/diyot kısa devre koruma direncidir). <code>τ</code> çok küçükse <strong>taşıyıcı dalgacığı (ripple)</strong>, çok büyükse <strong>diyagonal kırpılma</strong> oluşur."
    ],
    visuals: [
      {
        kind: "scope",
        caption: "Osiloskop Örneği (Lab 03) — İmleçlerden A_max = 3 div, A_min = 1 div Okuyarak m_a = (3−1)/(3+1) = 0.50 Bulma",
        xDivs: 10,
        yDivs: 8,
        timePerDivSec: 100e-6,
        timePerDivLabel: "100 µs/div",
        traces: [
          { label: "CH1 (AM, m_a=0.5)", color: "#38bdf8", vPerDiv: 1, posDiv: 0, wave: { type: "am", Ac: 2.0, ma: 0.5, fm: 2000, fc: 30000 } }
        ],
        cursors: [
          { axis: "y", div: 3.0, label: "Cursor Y1: +3.0 div (A_max)", color: "#22c55e" },
          { axis: "y", div: 1.0, label: "Cursor Y2: +1.0 div (A_min)", color: "#f59e0b" }
        ]
      },
      {
        kind: "circuit",
        caption: "Devre Şeması (Lab 03 Section 2) — AM Zarf Dedektörü (τ = (R1 + R2)·C1)",
        schematic: "envelope",
        params: { Rpot: "R1 = 10 kΩ (pot)", R2: "R2 = 100 Ω", C: "C1 = 100 nF" }
      }
    ]
  },
  {
    title: "Lab 04 — DSB ve AM Frekans Uzayı Analizi (NI ELVIS II DSA)",
    labWork: "İlk kez zaman uzayından çıkıp NI ELVIS II Dynamic Signal Analyzer (DSA) ile frekans spektrumu ölçtük (önce Oscilloscope'u kapattık). DSA'yı <code>Span = 100 kHz</code>, <code>Units = Linear</code>, <code>Mode = RMS</code> yapıp <code>CH0</code>'da DSB-SC (2 yan bant) ve <code>CH1</code>'de AM (taşıyıcı + 2 yan bant) tepelerinin frekans ve <code>V_rms</code> değerlerini okuyup <code>mW</code> güç ve <code>BW</code> tablolarını doldurduk. Section 2'de harici RC LPF (<code>10 kΩ pot + 100 nF</code>) ayarlayıp kesim frekansını hesapladık, ardından LPF öncesi <code>DSB × LO</code> spektrumundaki <code>f_m</code> ve <code>2f_c ± f_m</code> tepelerini gözlemledik ve AM'nin DSB demodülatörüyle çözümünü inceledik.",
    formulas: [
      "<code>P (mW) = (V_rms² / R_L) × 1000</code> (<code>R_L = 50 Ω</code>)",
      "<code>f_c = (f_USB + f_LSB) / 2</code> • <code>f_m = (f_USB − f_LSB) / 2</code> • <code>BW = 2 f_m</code>",
      "<code>m_a = 2 · (V_SB / V_c)</code> (DSA RMS tepelerinden)",
      "<code>DSB × LO</code> tepeleri: <code>f_m</code> ve <code>2f_c ± f_m</code> • <code>f_cut = 1 / (2π R_pot C1)</code>"
    ],
    points: [
      "<strong>DSA Ayarları:</strong> <code>CH0</code>'da DSB-SC, <code>CH1</code>'de AM incelenir. <code>Frequency Span = 100 kHz</code> (Step 10'daki <code>2f_c ± f_m</code> tepelerini de kapsamak için), <code>Units = Linear</code> ve <code>Mode = RMS</code> seçilir. Aynı ADC donanımını paylaştığı için DSA açılmadan önce Oscilloscope durdurulup kapatılmalıdır.",
      "<strong>DSA'dan Frekans, Bant Genişliği ve Güç Hesabı:</strong> Yan bant tepelerinden <code>f_c = (f_USB + f_LSB) / 2</code>, <code>f_m = (f_USB − f_LSB) / 2</code> ve <code>BW = f_USB − f_LSB = 2 f_m</code> bulunur. Her tepenin gücü: <code>P (mW) = (V_rms² / R_L) × 1000</code>. <code>0 Hz</code>'deki ~1.65 V tepe tek kutuplu DAC'ın DC ofsetidir; modülasyon gücüne katılmaz.",
      "<strong>DSA Spektrumundan m_a Bulma:</strong> Tek tonlu AM'de her yan bandın RMS gerilimi <code>V_SB = (m_a / 2) V_c</code> olduğundan <code>m_a = 2 (V_SB / V_c)</code>. <code>A_c</code> sabitken <code>m_a</code> yarıya inerse taşıyıcı gücü değişmez, her yan bandın gücü <strong>1/4</strong>'üne düşer.",
      "<strong>Section 2 — LPF Öncesi DSB×LO, Harici RC LPF ve AM Koherent Çözümü:</strong> <code>DSB × LO</code> çarpımı LPF öncesinde <code>f_m</code> ve <code>2f_c ± f_m</code> tepelerini üretir; harici RC LPF (<code>R1 = 10 kΩ pot</code>, <code>C1 = 100 nF</code>, <code>f_cut = 1/(2π R_pot C1)</code>) yüksek frekansları bastırır. AM işareti de aynı DSB koherent demodülatörüyle çözülebilir; LPF çıkışı <code>DC + ölçeklenmiş mesaj</code> verir."
    ],
    visuals: [
      {
        kind: "spectrum",
        caption: "DSA Spektrum Örneği (Lab 04) — AM Spektrumundan Güç, BW = 8 kHz ve m_a = 2×(0.20/0.50) = 0.80 Okuma",
        headerLeft: "NI ELVIS II DSA — Linear / RMS (R_L = 50 Ω)",
        headerRight: "Span: 100 kHz (0–45 kHz Görünüm)",
        fMin: 0,
        fMax: 45,
        xStep: 5,
        yMax: 0.60,
        ySteps: 6,
        xUnit: "kHz",
        yUnit: "Vrms",
        peaks: [
          { f: 16, amp: 0.20, role: "sideband", label: "LSB: 16 kHz\n0.20 Vrms (0.8 mW)" },
          { f: 20, amp: 0.50, role: "carrier", label: "Taşıyıcı: 20 kHz\n0.50 Vrms (5.0 mW)" },
          { f: 24, amp: 0.20, role: "sideband", label: "USB: 24 kHz\n0.20 Vrms (0.8 mW)" }
        ]
      }
    ]
  },
  {
    title: "Lab 05 — SSB Modülasyon ve Demodülasyon",
    labWork: "Fazlama (Hilbert) yöntemiyle üretilen tek tonlu SSB sinyalini osiloskopta mesajla birlikte inceleyip zarfın neden tamamen düz ve tek sinüs (<code>f_c ± f_m</code>) olduğunu gördük. Section 2'de koherent demodülatör çıkışına harici RC LPF (<code>10 kΩ pot + 100 nF</code>; tipik <code>R_pot ≈ 200 Ω ⇒ f_cut ≈ 7.96 kHz</code>) bağlayarak mesajı geri kazandık ve orijinal mesajla genlik/faz ilişkisini (<code>0.5 × |H(f_m)|</code>) karşılaştırdık. Section 3'te DSA (<code>Span = 50 kHz, Linear / RMS</code>) üzerinde taşıyıcının ve ikinci yan bandın bastırıldığını doğrulayıp <code>BW = f_m</code> ve <code>η ≈ %100</code> hesapladık.",
    formulas: [
      "<code>s_SSB(t) = m(t)cos(ω_c t) ∓ m̂(t)sin(ω_c t)</code> (−: USB, +: LSB)",
      "<code>f_USB = f_c + f_m</code> • <code>f_LSB = f_c − f_m</code> • <code>BW_SSB = f_m</code>",
      "<code>η = [P_SB / (P_c + P_SB)] × %100 ≈ %100</code>",
      "<code>P_USB / P_LSB = (V_USB / V_LSB)²</code> (fazlama kol dengesizliği)",
      "<code>y(t) = ½ m(t)</code> (gerçek LPF'de <code>0.5 · |H(f_m)|</code>, faz <code>−arctan(f_m/f_cut)</code>)"
    ],
    points: [
      "<strong>Genel İfade (Fazlama Yöntemi):</strong> <code>s_SSB(t) = m(t)cos(ω_c t) ∓ m̂(t)sin(ω_c t)</code>. Burada <code>m̂(t)</code>, mesajın <strong>Hilbert dönüşümüdür</strong> (−90° faz kaydırma; <code>cos → sin</code>). <strong>(−) işareti USB</strong>, <strong>(+) işareti LSB</strong> üretir.",
      "<strong>Tek Tonlu SSB & DSA Verimi (Step 4–10):</strong> <code>s_USB(t) = cos((ω_c + ω_m)t)</code>, <code>s_LSB(t) = cos((ω_c − ω_m)t)</code>. Zaman uzayında <strong>sabit zarflı tek bir sinüstür</strong> (CH0: <code>0 V</code>, CH1: <code>−3.3 V</code> dikey pozisyonla izlenir). DSA'da (<code>Span = 50 kHz</code>, <code>Linear / RMS</code>) bant genişliği <code>BW = f_m</code> (AM/DSB'nin yarısı) ve güç verimi <code>η = P_SB / (P_c + P_SB) × %100 ≈ %100</code>'dür.",
      "<strong>Yöntem Karşılaştırması ve Kazanç Dengesizliği:</strong> Filtre yönteminde yan bantlar (<code>f_c ± f_m</code>) birbirine çok yakın olduğundan keskin BPF tasarımı zor ve maliyetlidir; bu nedenle deneyde fazlama yöntemi kullanılır. Fazlama yönteminde iki kolun genliği eşitlenmezse istenmeyen yan bant tamamen bastırılamaz ve DSA'da sızıntı tepe oluşturur.",
      "<strong>İki Kademeli Filtre Yöntemi (Simulink Ödevi Part B):</strong> <code>f_m = 100 Hz</code>, <code>f_c1 = 1000 Hz</code> ⇒ DSB1: <code>900 / 1100 Hz</code>. USB için BPF <code>1000–1200 Hz</code> (alt sınır iki yan bandın arasında) ⇒ SSB1: <code>1100 Hz</code>. <code>f_c2 = 5000 Hz</code> ile DSB2: <code>3900 / 6100 Hz</code>. Yan bantlar arası <code>200 Hz</code>'den <code>2200 Hz</code>'e çıktığı için ikinci BPF'nin keskin olması gerekmez.",
      "<strong>Fazlamada Dört Sinüs (Deney 10):</strong> İki çarpım toplam <strong>4 sinüs</strong> üretir; aynı frekanslı bir çift aynı fazda toplanır, diğer çift 180° ters fazlı olduğundan yok olur ve tek yan bant kalır. SSB taşıyıcı içermediği ve tek tonda zarfı sabit olduğu için <strong>zarf dedektörüyle çözülemez</strong>; çarpım algılama gerekir.",
      "<strong>Koherent Demodülasyon & Harici RC LPF (Step 6–7, 11):</strong> <code>s_USB(t) cos(ω_c t) = ½ m(t) + ½ cos((2ω_c + ω_m)t)</code>. Harici RC LPF (<code>R1 = 10 kΩ pot</code>, <code>C1 = 100 nF</code>; ör. <code>R_pot = 200 Ω ⇒ f_cut ≈ 7.96 kHz</code>) <code>f_m &lt; f_cut ≪ 2f_c ± f_m</code> koşuluyla mesajı yarı genlikle (<code>× |H(f_m)|</code>) geçirir. LO faz hatası (<code>φ = π/2</code>) çıkışı sıfırlamaz (<code>±m̂(t)</code> üretir); LO frekans hatası (<code>Δf</code>) ise konuşmada 'Donald Duck' ses kayması yaratır."
    ],
    visuals: [
      {
        kind: "spectrum",
        caption: "DSA Spektrum Örneği (Lab 05 Step 9) — SSB-USB: Taşıyıcı Bastırılmış, Tek Yan Bant (25 kHz), BW = f_m = 5 kHz, η ≈ %100",
        headerLeft: "NI ELVIS II DSA — Linear / RMS (R_L = 50 Ω)",
        headerRight: "Span: 50 kHz (f_c = 20 kHz, f_m = 5 kHz)",
        fMin: 0,
        fMax: 45,
        xStep: 5,
        yMax: 1.50,
        ySteps: 5,
        xUnit: "kHz",
        yUnit: "Vrms",
        peaks: [
          { f: 20, amp: 0.02, role: "carrier", dashed: true, label: "Taşıyıcı (20 kHz)\n≈ 0.02 Vrms" },
          { f: 25, amp: 1.14, role: "sideband", label: "USB: 25 kHz\n1.14 Vrms (26.0 mW)" }
        ]
      }
    ]
  },
  {
    title: "Lab 06 — FM Modülasyon, Osiloskoptan Δf & β Hesabı ve ZCD Demodülasyonu",
    labWork: "Önce FM sinyalini osiloskopta mesajla birlikte izleyip sabit zarf üzerinde mesaj tepesinde sıkışma (<code>T_min → f_max</code>), dibinde seyrelme (<code>T_max → f_min</code>) ölçerek <code>f_c, Δf, β</code> hesapladık. Section 2'de DSA (<code>Span = 50 kHz, Linear / RMS</code>) üzerinde taşıyıcı + 8 Bessel yan bant tepesini ölçüp yaklaşık <code>BW</code> ve <code>P_total</code> (<code>β</code>'dan bağımsız sabit!) hesabını yaptık. Section 3'te FM çıkışını (<code>A2/PA4</code>) jumper ile ZCD girişine (<code>PA15</code>) bağlayıp <code>PA1</code>'deki sabit genişlikli (<code>T_mark ≈ 13 µs</code>) ZCD darbe trenini izledik; ardından 2. dereceden harici RC LPF'yi (<code>10 kΩ pot, 2×10 kΩ, 2×100 nF</code>) ayarlayıp mesajı geri kazandık ve potansiyometreyi devreden ayırarak ölçtük.",
    formulas: [
      "<code>s_FM(t) = A_c cos(2π f_c t + β sin(2π f_m t))</code> • <code>f_i(t) = f_c + Δf cos(2π f_m t)</code>",
      "<code>f_max = 1/T_min</code>, <code>f_min = 1/T_max</code> ⇒ <code>f_c = (f_max+f_min)/2</code>, <code>Δf = (f_max−f_min)/2</code>",
      "<code>β = Δf / f_m</code> • Carson: <code>BW ≈ 2(β + 1) f_m = 2(Δf + f_m)</code>",
      "<code>∑ J_n²(β) = 1 ⇒ P_total = sabit</code> • <code>J_0(2.405) = 0</code> (taşıyıcı sönümü)",
      "<code>D(t) = T_mark / T_i = T_mark · f_i(t)</code> • <code>V_avg = V_high · D</code>",
      "<code>f_c = 1 / (2π √(R_pot · R_eq · C1 · C2))</code> (<code>R_eq = 5 kΩ</code>, <code>C = 100 nF</code>)"
    ],
    points: [
      "<strong>FM Zaman Uzayı:</strong> <code>s_FM(t) = A_c cos(2π f_c t + β sin(2π f_m t))</code>. Anlık frekans <code>f_i(t) = f_c + k_f m(t) = f_c + Δf cos(2π f_m t)</code>, modülasyon indeksi <code>β = Δf / f_m</code>. Zarf sabittir; mesaj tepedeyken dalga <strong>en sık</strong> (<code>f_max = f_c + Δf</code>), dipteyken <strong>en seyrektir</strong> (<code>f_min = f_c − Δf</code>).",
      "<strong>Osiloskoptan Δf, f_c ve β Hesaplama Adımları (Sınavda Çok Önemli!):</strong><br>1) En sık bölgedeki tek bir taşıyıcı periyodunu <code>T_min = (bölme) × Timebase</code> oku ⇒ <code>f_max = 1 / T_min</code>.<br>2) En seyrek bölgedeki tek bir taşıyıcı periyodunu <code>T_max = (bölme) × Timebase</code> oku ⇒ <code>f_min = 1 / T_max</code>.<br>3) Frekans sapması ve merkez taşıyıcı: <code>Δf = (f_max − f_min) / 2</code> ve <code>f_c = (f_max + f_min) / 2</code>.<br>4) CH0 mesajından (veya iki ardışık en sık bölge arasındaki mesafeden) <code>T_m</code> oku ⇒ <code>f_m = 1 / T_m</code>.<br>5) FM modülasyon indeksi: <code>β = Δf / f_m</code> ve Carson bant genişliği: <code>BW ≈ 2(β + 1) f_m = 2(Δf + f_m)</code>.",
      "<strong>FM Üretimi ve Kare Dalga Mesaj (Deney 11):</strong> FM'in temelinde frekansı gerilimle ayarlanabilen bir osilatör (VCO) vardır: giriş <code>0 V</code> iken <strong>durgun (merkez) frekansta</strong> çalışır, sapma miktarını mesajın <strong>genliği</strong> belirler. Kare dalga mesajda işaret iki frekans arasında geçer: <code>f_c = (f_maks + f_min)/2</code>, <code>Δf = (f_maks − f_min)/2</code>. Ekranda 2 mesaj periyodu görmek için <code>Time/div = 1 / (5 f_m)</code> seçilir.",
      "<strong>DSA Bessel Spektrumu & Sabit Toplam Güç (Step 6–7):</strong> Tek tonlu sinüs mesajda bileşen sayıları: <strong>SSB'de 1, DSB-SC'de 2, AM'de 3, FM'de ise <code>f_c ± n f_m</code> konumlarında çok sayıda</strong> (<code>|J_n(β)|</code> ağırlıklı) yan bant oluşur (kare dalga mesajlı FM'de de spektrum yalnızca iki sinüsten oluşmaz!). DSA'dan yaklaşık bant genişliği <code>BW_ölçülen = f_üst,maks − f_alt,min</code> ve toplam güç <code>P_total = P_c + ∑ P_k</code> ile hesaplanır. <code>β ≈ 2.405</code> (ve <code>5.52</code>) iken <code>J_0(β) = 0</code> (taşıyıcı sönümlenmesi) olur; <code>∑ J_n²(β) = 1</code> gereği toplam güç <code>β</code>'dan bağımsız ve <strong>sabittir</strong>.",
      "<strong>Karşılaştırıcı + ZCD Demodülasyonu (Step 8, 11–12):</strong> FM çıkışı (<code>A2/PA4</code>) jumper ile ZCD girişine (<code>PA15</code>) bağlanır. İçerideki karşılaştırıcı FM'i kare dalgaya çevirerek kanal genlik gürültüsünü temizler; ZCD (<code>A1/PA1</code>) her yükselen sıfır geçişte <strong>sabit süreli</strong> (<code>T_mark ≈ 13 µs</code>, <code>V_high = 3.3 V</code>) darbe üretir. Frekans arttıkça <code>T_space</code> azalır, görev döngüsü <code>D(t) = T_mark · f_i(t)</code> doğrusal artar ve LPF ortalama gerilimi (<code>V_avg = V_high · D</code>) geçirerek mesajı geri kazanır.",
      "<strong>Harici RC LPF & Direnç Ölçümü (Step 9–10):</strong> 2. derece kademeli RC LPF için <code>f_c = 1 / (2π √(R_pot · R_eq · C1 · C2))</code> (<code>R_eq = 10 kΩ ∥ 10 kΩ = 5 kΩ</code>, <code>C1 = C2 = 100 nF</code>; tek katlı 1. derece kullanılırsa <code>f_c = 1 / (2π R_pot C1)</code>). Potansiyometre direnci multimetreyle ölçülürken <strong>mutlaka devreden ayrılıp enerjisiz</strong> ölçülmelidir."
    ],
    visuals: [
      {
        kind: "scope",
        caption: "Osiloskop Örneği (Lab 06) — T_min = 0.50 div (50 µs → f_max = 20 kHz) ve T_max = 1.00 div (100 µs → f_min = 10 kHz) Okuyarak Δf = 5 kHz, f_c = 15 kHz, β = 5 Bulma",
        xDivs: 10,
        yDivs: 8,
        timePerDivSec: 100e-6,
        timePerDivLabel: "100 µs/div",
        traces: [
          { label: "CH0 (Mesaj 1 kHz)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.1, wave: { type: "sine", amp: 1.3, freq: 1000, phase: -Math.PI / 2 } },
          { label: "CH1 (FM, fc=15k, β=5)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.6, wave: { type: "fm", Ac: 1.3, fm: 1000, fc: 15000, beta: 5, phaseM: -Math.PI / 2, phaseC: Math.PI / 2 } }
        ],
        cursors: [
          { axis: "span", div1: 2.25, div2: 2.75, topDiv: -0.3, yDiv: -3.2, label: "T_min = 0.50 div", color: "#22c55e" },
          { axis: "span", div1: 7.00, div2: 8.00, topDiv: -0.3, yDiv: -3.2, label: "T_max = 1.00 div", color: "#f59e0b" }
        ]
      },
      {
        kind: "scope",
        caption: "Osiloskop Örneği (Deney 11 Şekil 1) — Kare Dalga Mesajlı FM: 1 div'de 2 periyot (20 kHz) ve 1 periyot (10 kHz) ⇒ f_c = 15 kHz, Δf = 5 kHz",
        xDivs: 10,
        yDivs: 8,
        timePerDivSec: 100e-6,
        timePerDivLabel: "100 µs/div",
        traces: [
          { label: "CH0 (Mesaj)", color: "#38bdf8", vPerDiv: 1, posDiv: 2.0, wave: { type: "square", amp: 1.2, freq: 1000 } },
          { label: "CH1 (FM)", color: "#f43f5e", vPerDiv: 1, posDiv: -1.8, wave: { type: "fm", msg: "square", Ac: 1.5, fm: 1000, fc: 15000, beta: 5, phaseC: -Math.PI / 2 } }
        ]
      },
      {
        kind: "spectrum",
        caption: "DSA Spektrum Örneği (Lab 06 Step 7) — FM Bessel Spektrumu (f_c = 25 kHz, f_m = 2 kHz, β = 5 ⇒ BW_ölçülen = 37 − 13 = 24 kHz)",
        headerLeft: "NI ELVIS II DSA — Linear / RMS",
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
      {
        kind: "circuit",
        caption: "Blok Diyagram (Lab 06 Figure 1) — Karşılaştırıcı + ZCD + Harici LPF ile FM Demodülasyonu",
        schematic: "zcd_block"
      }
    ]
  }
];
