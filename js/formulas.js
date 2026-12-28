/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Föy ve Sınav Soruları Tabanlı Formül Sayfası
 * (Tamamen Lab 01–06 föylerinden ve 48 soruluk sınavda kullanılan bağıntılardan)
 * ============================================================================ */

window.FORMULA_SHEET = [
  {
    title: "Genel — Osiloskop ve NI ELVIS II DSA Ölçüm Formülleri",
    rows: [
      {
        name: "Periyot ve Frekans (Osiloskop)",
        formula: "T = N_div · Timebase &nbsp;&nbsp;|&nbsp;&nbsp; f = 1 / T",
        note: "1 tam dalga döngüsünün yatay bölme sayısı (<code>N_div</code>) ile <code>s/div</code> çarpılır."
      },
      {
        name: "Genlik Dönüşümleri (Sinüs)",
        formula: "V_pp = N_div,pp · (V/div) &nbsp;&nbsp;|&nbsp;&nbsp; V_p = V_pp / 2 &nbsp;&nbsp;|&nbsp;&nbsp; V_rms = V_p / √2 = V_pp / (2√2)",
        note: "Osiloskoptan okunan <code>V_pp</code> veya <code>V_p</code> değerini RMS gerilime çevirir."
      },
      {
        name: "DSA Tek Bileşen Gücü (mW)",
        formula: "P (mW) = (V_rms² / R_L) × 1000",
        note: "NI ELVIS II DSA (<code>Linear / RMS</code>) tepesinden güç hesabı. Föy standart yükü: <code>R_L = 50 Ω</code>."
      },
      {
        name: "Çok Bileşenli Toplam Güç",
        formula: "P_top = ∑ P_k = ∑ (V_rms,k² / R_L) × 1000",
        note: "Gerilimler değil, her frekans tepesinin gücü ayrı ayrı hesaplanıp toplanır (DSB, AM, FM)."
      },
      {
        name: "İki Tepe Arası Güç Oranı",
        formula: "P_1 / P_2 = (V_rms,1 / V_rms,2)²",
        note: "Aynı yükte istenen yan bant / sızan yan bant güç oranı (Lab 05 SSB)."
      }
    ]
  },
  {
    title: "Lab 01 — Pasif Filtreler (RC LPF, RC HPF, Paralel LC BPF)",
    rows: [
      {
        name: "RC LPF & HPF Kesim Frekansı (−3 dB)",
        formula: "f_c = 1 / (2π R C)",
        note: "Föy değerleri: <code>R1 = R2 = 2.2 kΩ</code>, <code>C1 = C2 = 15 nF</code> ⇒ <code>f_c ≈ 4.82 kHz</code>."
      },
      {
        name: "RC Zaman Sabiti",
        formula: "τ = R · C",
        note: "Lab 01 RC devrelerinde <code>τ = 2.2 kΩ × 15 nF = 33 µs</code> (HPF türev darbesi sönüm süresi)."
      },
      {
        name: "1. Derece RC LPF Genlik ve Faz Cevabı",
        formula: "|H(f)| = 1 / √(1 + (f / f_c)²) &nbsp;&nbsp;|&nbsp;&nbsp; φ(f) = −arctan(f / f_c)",
        note: "<code>f = f_c</code>'de <code>|H| = 1/√2 ≈ 0.707</code> (−3 dB) ve <code>φ = −45°</code>; <code>f = √3·f_c</code>'de <code>|H| = 0.50</code> (−6 dB)."
      },
      {
        name: "1. Derece RC HPF Genlik Cevabı",
        formula: "|H(f)| = (f / f_c) / √(1 + (f / f_c)²)",
        note: "Düşük frekansta <code>|H| → 0</code>, yüksek frekansta <code>|H| → 1</code>."
      },
      {
        name: "Osiloskoptan Kazanç ve dB Hesabı",
        formula: "|H(f)| = V_out,pp / V_in,pp &nbsp;&nbsp;|&nbsp;&nbsp; Kazanç (dB) = 20 log₁₀(|H(f)|)",
        note: "<code>CH0</code> giriş (<code>2 Vpp</code>), <code>CH1</code> çıkış tepeden tepeye bölmelerinden okunur."
      },
      {
        name: "Paralel LC Tanklı BPF Merkez Frekansı",
        formula: "f_0 = 1 / (2π √(L · C))",
        note: "Föy değerleri: <code>R3 = 2.2 kΩ</code>, <code>L1 = 1 mH ∥ C3 = 220 nF</code> ⇒ <code>f_0 ≈ 10.73 kHz</code>."
      },
      {
        name: "Kare Dalga Harmonik Konumları",
        formula: "f_k = k · f &nbsp;&nbsp; (k = 1, 3, 5, ...)",
        note: "Yalnızca tek harmonikler vardır. Ör: <code>3300 Hz</code> kare dalganın 3. harmoniği <code>9900 Hz</code> BPF'den geçer."
      }
    ]
  },
  {
    title: "Lab 02 — DSB-SC Modülasyon ve Koherent Demodülasyon",
    rows: [
      {
        name: "DSB-SC Zaman Uzayı İşareti",
        formula: "s_DSB(t) = m(t) cos(2π f_c t)",
        note: "Taşıyıcı bastırılır; <code>m(t)</code> sıfır geçişlerinde taşıyıcı <code>180°</code> faz tersler."
      },
      {
        name: "Tek Tonlu DSB-SC Açılımı (2 Sinüs)",
        formula: "A cos(ω_m t) cos(ω_c t) = (A/2) cos((ω_c − ω_m)t) + (A/2) cos((ω_c + ω_m)t)",
        note: "Yalnızca <code>f_c − f_m</code> (LSB) ve <code>f_c + f_m</code> (USB); <code>BW = 2 f_m</code>."
      },
      {
        name: "Osiloskoptan DSB-SC Gücü ve Verimi",
        formula: "P_LSB = P_USB = A² / (8 R_L) &nbsp;&nbsp;|&nbsp;&nbsp; P_top = A² / (4 R_L) &nbsp;&nbsp;|&nbsp;&nbsp; η = %100",
        note: "<code>A</code>: osiloskoptan okunan maksimum zarf tepe gerilimi (<code>V_p</code>). Her yan bandın tepesi <code>A/2</code>'dir."
      },
      {
        name: "Koherent Demodülasyon & LO Faz Hatası",
        formula: "s_DSB(t) cos(ω_c t + φ) = ½ m(t) cos(φ) + ½ m(t) cos(2ω_c t + φ)",
        note: "LPF sonrası çıkış <code>∝ cos(φ)</code>: <code>φ = π/2</code>'de sıfır (quadrature null), <code>φ = π</code>'de ters faz."
      },
      {
        name: "Harici RC LPF Kesim Frekansı",
        formula: "f_cut = 1 / (2π R_pot C1) &nbsp;&nbsp;|&nbsp;&nbsp; f_m &lt; f_cut ≪ 2f_c − f_m",
        note: "Föy elemanları: <code>R_pot = 10 kΩ</code> potansiyometre, <code>C1 = 100 nF</code>."
      }
    ]
  },
  {
    title: "Lab 03 — AM Modülasyon ve Zarf Dedektörü",
    rows: [
      {
        name: "AM Zaman Uzayı İşareti (3 Sinüs)",
        formula: "s_AM(t) = A_c [1 + m_a cos(ω_m t)] cos(ω_c t)",
        note: "Bileşenler: <code>f_c − f_m</code> (LSB), <code>f_c</code> (taşıyıcı), <code>f_c + f_m</code> (USB); <code>BW = 2 f_m</code>."
      },
      {
        name: "Osiloskoptan m_a ve A_c Hesabı",
        formula: "m_a = (A_max − A_min) / (A_max + A_min) &nbsp;&nbsp;|&nbsp;&nbsp; A_c = (A_max + A_min) / 2",
        note: "Tepeden tepeye okunursa: <code>m_a = (V_max,pp − V_min,pp) / (V_max,pp + V_min,pp)</code>, <code>A_c = (V_max,pp + V_min,pp) / 4</code>."
      },
      {
        name: "Tek Tonlu AM Güç Verimi",
        formula: "η = m_a² / (2 + m_a²)",
        note: "Aşırı modülasyona girmeden (<code>m_a ≤ 1</code>) en yüksek verim: <code>m_a = 1 ⇒ η = 1/3 ≈ %33.3</code>."
      },
      {
        name: "Aşırı Modülasyonda Koherent Çözüm",
        formula: "s_AM(t) cos(ω_c t) → LPF → ½ A_c [1 + m_a m(t)]",
        note: "<code>m_a &gt; 1</code> iken zarf dedektörü <code>|1 + m_a m(t)|</code> ile bozar; koherent demodülatör bozulmadan çözer."
      },
      {
        name: "Zarf Dedektörü Zaman Sabiti (τ)",
        formula: "τ = (R1 + R2) · C1",
        note: "Föy elemanları: <code>D1 = 1N4148</code>, <code>R1 = 10 kΩ (pot)</code>, <code>R2 = 100 Ω</code> (koruma), <code>C1 = 100 nF</code>."
      },
      {
        name: "Zarf Dedektörü Tasarım Koşulu",
        formula: "1 / f_c ≪ τ ≪ 1 / f_m &nbsp;&nbsp;|&nbsp;&nbsp; τ ≤ √(1 − m_a²) / (2π f_m m_a)",
        note: "<code>τ</code> çok küçükse taşıyıcı dalgacığı (ripple), çok büyükse <strong>diyagonal kırpılma</strong> oluşur."
      }
    ]
  },
  {
    title: "Lab 04 — DSB ve AM Frekans Uzayı Analizi (NI ELVIS II DSA)",
    rows: [
      {
        name: "DSA Yan Bantlarından f_c, f_m ve BW",
        formula: "f_c = (f_USB + f_LSB) / 2 &nbsp;&nbsp;|&nbsp;&nbsp; f_m = (f_USB − f_LSB) / 2 &nbsp;&nbsp;|&nbsp;&nbsp; BW = f_USB − f_LSB = 2 f_m",
        note: "DSA ayarları: <code>Units = Linear</code>, <code>Mode = RMS</code>, <code>Span = 100 kHz</code>."
      },
      {
        name: "DSA Spektrumundan AM Modülasyon İndeksi",
        formula: "V_SB = (m_a / 2) · V_c &nbsp;&nbsp;⇒&nbsp;&nbsp; m_a = 2 · (V_SB / V_c)",
        note: "Tek bir yan bandın <code>V_rms</code> değeri taşıyıcı <code>V_rms</code> değerine bölünüp 2 ile çarpılır."
      },
      {
        name: "LPF Öncesi DSB × LO Spektrum Tepeleri",
        formula: "f_1 = f_m, &nbsp; f_2 = 2f_c − f_m, &nbsp; f_3 = 2f_c + f_m &nbsp;&nbsp;⇒&nbsp;&nbsp; f_c = (f_2 + f_3) / 4",
        note: "Harici RC LPF (<code>C1 = 100 nF</code>) <code>f_1</code>'i geçirip <code>f_2, f_3</code>'ü bastıracak <code>R_pot</code>'a ayarlanır."
      },
      {
        name: "AM × LO Frekans Uzayı (Step 11)",
        formula: "AM × cos(ω_c t) ⇒ 0 Hz (DC), &nbsp; f_m, &nbsp; 2f_c, &nbsp; 2f_c ± f_m",
        note: "LPF <code>2f_c</code> grubunu atar; çıkışta <code>DC + ölçeklenmiş mesaj</code> kalır."
      }
    ]
  },
  {
    title: "Lab 05 — SSB Modülasyon ve Demodülasyon",
    rows: [
      {
        name: "Fazlama (Hilbert) Yöntemi Genel Denklemi",
        formula: "s_SSB(t) = m(t) cos(ω_c t) ∓ m̂(t) sin(ω_c t)",
        note: "<code>m̂(t)</code>: mesajın Hilbert dönüşümü (−90°). <strong>(−) USB</strong>, <strong>(+) LSB</strong> üretir."
      },
      {
        name: "Tek Tonlu SSB Frekansı ve Bant Genişliği",
        formula: "f_USB = f_c + f_m &nbsp;&nbsp;|&nbsp;&nbsp; f_LSB = f_c − f_m &nbsp;&nbsp;|&nbsp;&nbsp; BW_SSB = f_m",
        note: "Tek tonlu SSB sabit zarflı tek sinüstür; bant genişliği AM ve DSB-SC'nin yarısıdır."
      },
      {
        name: "DSA'dan SSB Güç Verimi",
        formula: "η = [ P_SB / (P_c + P_SB) ] × %100 ≈ %100",
        note: "Taşıyıcı bastırıldığından (<code>P_c ≈ 0</code>) neredeyse tüm güç tek yan bantta iletilir."
      },
      {
        name: "Fazlama Kolları Genlik Dengesizliği (a ≠ b)",
        formula: "a cos(ω_m t)cos(ω_c t) − b sin(ω_m t)sin(ω_c t) = ((a+b)/2)cos((ω_c+ω_m)t) + ((a−b)/2)cos((ω_c−ω_m)t)",
        note: "<code>a ≠ b</code> ise istenmeyen yan bant <code>(a−b)/2</code> genliğiyle spektrumda sızar."
      },
      {
        name: "Koherent SSB Demodülasyonu & Gerçek RC LPF",
        formula: "y_ideal(t) = ½ m(t) &nbsp;&nbsp;|&nbsp;&nbsp; |Y| / |M| = 0.5 · |H(f_m)| &nbsp;&nbsp;|&nbsp;&nbsp; φ = −arctan(f_m / f_cut)",
        note: "Yüksek frekans bileşeni <code>2f_c ± f_m</code> konumundadır; <code>f_m &lt; f_cut ≪ 2f_c ± f_m</code> seçilir."
      },
      {
        name: "LO Faz (φ) ve Frekans (Δf) Hatası",
        formula: "y(t) ∝ m(t) cos(φ) ± m̂(t) sin(φ) &nbsp;&nbsp;|&nbsp;&nbsp; f_çıkış = f_m ∓ Δf",
        note: "<code>φ = π/2</code>'de çıkış sıfırlanmaz (<code>±m̂(t)</code> olur); <code>Δf</code> konuşmada 'Donald Duck' kayması yapar."
      },
      {
        name: "Filtre Yönteminde BPF Geçiş Bandı",
        formula: "USB için: [f_c1, f_c1 + 2f_m] &nbsp;&nbsp;|&nbsp;&nbsp; LSB için: [f_c1 − 2f_m, f_c1]",
        note: "Alt ve üst yan bant arası <code>2 f_m</code> olduğundan filtre kenarı <code>f_c1</code>'e oturtulur."
      }
    ]
  },
  {
    title: "Lab 06 — FM Modülasyon, Osiloskoptan Δf & β ve ZCD Demodülasyonu",
    rows: [
      {
        name: "FM Zaman Uzayı ve Anlık Frekans",
        formula: "s_FM(t) = A_c cos(2π f_c t + β sin(2π f_m t)) &nbsp;&nbsp;|&nbsp;&nbsp; f_i(t) = f_c + k_f m(t) = f_c + Δf cos(2π f_m t)",
        note: "Zarf sabittir; mesaj tepesinde frekans en yüksek (<code>f_c + Δf</code>), dibinde en düşüktür (<code>f_c − Δf</code>)."
      },
      {
        name: "Frekans Sapması ve FM Modülasyon İndeksi",
        formula: "β = Δf / f_m &nbsp;&nbsp;|&nbsp;&nbsp; Δf = β · f_m",
        note: "Anlık frekans salınım aralığı: <code>[f_c − Δf, f_c + Δf]</code>."
      },
      {
        name: "Osiloskoptan f_c, Δf ve β Hesabı",
        formula: "f_max = 1 / T_min, &nbsp; f_min = 1 / T_max &nbsp;&nbsp;|&nbsp;&nbsp; f_c = (f_max + f_min) / 2, &nbsp; Δf = (f_max − f_min) / 2",
        note: "Sinüs veya kare dalga mesajlı FM'de en sık (<code>T_min</code>) ve en seyrek (<code>T_max</code>) periyotlardan bulunur; <code>β = Δf / f_m</code>."
      },
      {
        name: "Carson Bant Genişliği & DSA Ölçümü",
        formula: "BW ≈ 2(β + 1) f_m = 2(Δf + f_m) &nbsp;&nbsp;|&nbsp;&nbsp; BW_ölçülen = f_üst,maks − f_alt,min",
        note: "DSA'daki komşu Bessel tepeleri arası <code>f_m</code>'yi verir; en dış iki anlamlı tepe farkı <code>BW</code>'dir."
      },
      {
        name: "Bessel Spektrumu & Sabit Toplam Güç",
        formula: "s_FM(t) = A_c ∑ J_n(β) cos(2π(f_c + n f_m)t) &nbsp;&nbsp;|&nbsp;&nbsp; ∑ J_n²(β) = 1 ⇒ P_total = sabit",
        note: "<code>β ≈ 2.405</code> (ve <code>5.52</code>) iken <code>J_0(β) = 0</code> (taşıyıcı sönümlenir). <code>P_total</code>, <code>β</code>'dan bağımsızdır."
      },
      {
        name: "ZCD Görev Döngüsü ve LPF Ortalama Gerilimi",
        formula: "D(t) = T_mark / T_i = T_mark · f_i(t) &nbsp;&nbsp;|&nbsp;&nbsp; V_avg = V_high · D",
        note: "<code>D_max = T_mark / T_min</code>, <code>D_min = T_mark / T_max</code>. <code>T_mark</code> sabit, <code>V_high = 3.3 V</code>."
      },
      {
        name: "2. Dereceden Kademeli Harici RC LPF",
        formula: "f_c = 1 / (2π √(R_pot · R_eq · C1 · C2))",
        note: "Föy elemanları: <code>RV1 = 10 kΩ (pot)</code>, <code>R_eq = 10 kΩ ∥ 10 kΩ = 5 kΩ</code>, <code>C1 = C2 = 100 nF</code> (1. derece: <code>1/(2π R_pot C1)</code>)."
      }
    ]
  }
];
