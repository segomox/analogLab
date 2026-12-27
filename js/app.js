/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Sade Sınav Kâğıdı (Çoktan Seçmeli + Klasik)
 * ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "analog_comm_lab_paper_v7";
  const LETTERS = ["A", "B", "C", "D", "E"];

  const ALL_QUESTIONS = [
    ...(window.QUESTIONS_A || []),
    ...(window.QUESTIONS_B || [])
  ];
  // Her sınavda deney başına soru sayısı: ağırlık SSB (Lab 05) ve FM (Lab 06) konularında (48/80 = %60)
  const LAB_QUOTAS = { "Lab 01": 8, "Lab 02": 8, "Lab 03": 8, "Lab 04": 8, "Lab 05": 22, "Lab 06": 26 };
  const EXAM_SIZE = Object.values(LAB_QUOTAS).reduce((sum, n) => sum + n, 0);
  const QUESTION_BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

  // Çoktan seçmeli ifadeye ("aşağıdakilerden hangisidir" vb.) sahip soruların açık uçlu uyarlaması
  const OPEN_ENDED_OVERRIDES = {
    "L1-04": "Aşağıdaki osiloskop ekranında Lab 01'deki pasif Yüksek Geçiren Filtre (HPF: <code>C2 = 15 nF</code>, <code>R2 = 2.2 kΩ</code>, <code>f_c ≈ 4.82 kHz</code>) girişine <code>2000 Hz</code> kare dalga uygulandığında elde edilen çıkış (CH1) görülmektedir. Çıkışın neden sinüs, üçgen veya kare gibi belirgin bir dalga şekli olmadığını açıklayınız.",
    "L1-06": "Merkez frekansı <code>f_0 ≈ 10.73 kHz</code> olan şekildeki Lab 01 pasif BPF girişine fonksiyon üretecinden <code>3300 Hz</code> frekanslı bir <strong>kare dalga</strong> uygulanıyor. Osiloskopta BPF çıkışında (CH1) gözlemlenecek baskın işaretin türünü ve frekansını hesaplayarak açıklayınız.",
    "L1-12": "Fonksiyon üretecinden <code>1 kHz</code> ile <code>9 kHz</code> arasında <code>2 Vpp</code> sinüs uygulanarak test edilen bir devrede çıkış genliği frekans arttıkça <code>0.41 Vpp → 1.28 Vpp → 1.44 Vpp → 1.56 Vpp → 1.76 Vpp</code> şeklinde sürekli artıyor. Bu devrenin hangi tür pasif filtre olduğunu gerekçesiyle yazınız.",
    "L2-09": "<code>5 kHz</code> frekanslı bir <strong>kare dalga</strong> mesaj işareti <code>100 kHz</code> sinüs taşıyıcı ile DSB-SC modüle ediliyor. Oluşan DSB-SC işaretinin frekans bileşenlerini (harmonik konumlarını) belirleyiniz.",
    "L3-03": "Aşağıdaki osiloskop çıktısındaki AM işaretinin modülasyon indeksi (<code>m_a</code>) değerinin 1'e göre durumunu (modülasyon rejimini) ve zarfta gözlenen fiziksel olayı açıklayınız.",
    "L3-14": "<code>f_m = 1 kHz</code>, <code>f_c = 25 kHz</code> ve <code>m_a = 0.5</code> olan bir AM işaretini demodüle edecek zarf dedektöründe <code>C1 = 100 nF</code> kullanılıyor. <code>1/f_c ≪ τ ≪ 1/f_m</code> tasarım kuralına uygun bir toplam direnç (<code>R_top = R1 + R2</code>) ve zaman sabiti (<code>τ</code>) değeri hesaplayarak öneriniz.",
    "L4-05": "Lab 04 Step 11 sorusu: Bir <strong>AM</strong> işareti, DSB için kullanılan <strong>koherent demodülatör (çarpım + LPF)</strong> ile demodüle edilebilir mi? Frekans uzayı açısından matematiksel ifadelerle açıklayınız.",
    "L4-11": "Aşağıdaki NI ELVIS II DSA spektrumu aynı mesaj ve aynı taşıyıcıyla üretilmiş iki farklı modüleli işareti (<strong>A işareti</strong> ve <strong>B işareti</strong>) karşılaştırmaktadır: <code>21 kHz</code> ve <code>29 kHz</code> yan bant tepeleri her iki işarette de ortak iken, <code>25 kHz</code> tepesi yalnızca <strong>A işaretinde</strong> bulunmaktadır. Buna göre A ve B modülasyon türlerini, mesaj frekansını ve her iki işaretin bant genişliğini belirleyiniz.",
    "L5-11": "Aynı mesaj işareti (bant genişliği <code>W</code>) için AM, DSB-SC ve SSB sistemlerini bant genişliği ve güç verimi açısından karşılaştırınız.",
    "L6-01": "Aşağıdaki osiloskop çıktısında (Lab 06 Step 4) CH0 mesaj işaretini, CH1 ise FM modüleli işareti göstermektedir. FM işaretinde taşıyıcı frekansının neden ve nasıl değiştiğini açıklayınız.",
    "L6-05": "FM haberleşme sistemlerinin iletim kanalındaki elektriksel gürültüye karşı AM, DSB-SC ve SSB'ye kıyasla neden daha dayanıklı olduğunu açıklayınız."
  };

  function buildInterleavedOrder(seed) {
    let a = seed >>> 0;
    function rand() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    const buckets = new Map();
    ALL_QUESTIONS.forEach((q) => {
      if (!buckets.has(q.lab)) buckets.set(q.lab, []);
      buckets.get(q.lab).push(q.id);
    });

    for (const arr of buckets.values()) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
    // Havuzdan deney kotası kadar soru seç
    for (const [lab, arr] of buckets.entries()) arr.length = Math.min(arr.length, LAB_QUOTAS[lab] || 0);

    const result = [];
    let lastLab = null;
    while (result.length < EXAM_SIZE) {
      const candidates = [];
      for (const [lab, arr] of buckets.entries()) {
        if (arr.length > 0 && lab !== lastLab) candidates.push({ lab, len: arr.length });
      }
      if (candidates.length === 0) {
        for (const [lab, arr] of buckets.entries()) {
          if (arr.length > 0) candidates.push({ lab, len: arr.length });
        }
      }
      // Kalanların yarısını dolduran deney hemen alınır (yoksa sonda art arda gelir); aksi halde kalan sayıyla ağırlıklı seçim
      const remaining = EXAM_SIZE - result.length;
      let chosen = candidates.find((c) => c.len * 2 >= remaining);
      if (!chosen) {
        let pick = rand() * candidates.reduce((sum, c) => sum + c.len, 0);
        chosen = candidates.find((c) => (pick -= c.len) < 0) || candidates[candidates.length - 1];
      }
      result.push(buckets.get(chosen.lab).pop());
      lastLab = chosen.lab;
    }
    return result;
  }

  function createState() {
    return {
      activeTab: "mcq", // "mcq" | "open"
      mcq: {
        order: buildInterleavedOrder(20261227),
        answers: {},
        finished: false
      },
      open: {
        order: buildInterleavedOrder(20269913),
        answers: {}, // { [id]: string }
        finished: false
      }
    };
  }

  function isValidOrder(order) {
    return order.length === EXAM_SIZE && order.every((id) => QUESTION_BY_ID.has(id));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createState();
      const p = JSON.parse(raw);
      const def = createState();
      if (!p.mcq || !Array.isArray(p.mcq.order) || !isValidOrder(p.mcq.order)) p.mcq = def.mcq;
      if (!p.open || !Array.isArray(p.open.order) || !isValidOrder(p.open.order)) p.open = def.open;
      return { ...def, ...p };
    } catch {
      return createState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  let state = loadState();

  const tabMcq = document.getElementById("tabMcq");
  const tabOpen = document.getElementById("tabOpen");
  const tabNotes = document.getElementById("tabNotes");
  const elBarRight = document.getElementById("examBarRight");
  const elCounter = document.getElementById("answeredCounter");
  const elList = document.getElementById("examQuestions");
  const elResultBanner = document.getElementById("resultBanner");
  const elResultLabel = document.getElementById("resultLabel");
  const elResultScore = document.getElementById("resultScoreText");
  const elResultDetail = document.getElementById("resultDetailText");
  const elFinishWrap = document.getElementById("finishWrap");
  const btnFinishTop = document.getElementById("btnFinishTop");
  const btnFinishBottom = document.getElementById("btnFinishBottom");
  const btnResetTop = document.getElementById("btnResetTop");

  function updateCounter() {
    if (state.activeTab === "mcq") {
      const count = Object.keys(state.mcq.answers).length;
      elCounter.textContent = `İşaretlenen: ${count} / ${EXAM_SIZE}`;
    } else {
      const count = Object.values(state.open.answers).filter((v) => v && v.trim().length > 0).length;
      elCounter.textContent = `Yanıtlanan: ${count} / ${EXAM_SIZE}`;
    }
  }

  function updateTabUI() {
    const isMcq = state.activeTab === "mcq";
    const isOpen = state.activeTab === "open";
    const isNotes = state.activeTab === "notes";

    tabMcq.classList.toggle("active", isMcq);
    tabMcq.setAttribute("aria-selected", String(isMcq));
    tabOpen.classList.toggle("active", isOpen);
    tabOpen.setAttribute("aria-selected", String(isOpen));
    tabNotes.classList.toggle("active", isNotes);
    tabNotes.setAttribute("aria-selected", String(isNotes));

    elBarRight.classList.toggle("hidden", isNotes);
    btnFinishTop.textContent = isMcq ? "Sınavı Bitir" : "Cevap Anahtarını Göster";
    btnFinishBottom.textContent = isMcq ? "Sınavı Bitir ve Değerlendir" : "Sınavı Bitir ve Cevap Anahtarını Göster";
  }

  function renderMcq() {
    const m = state.mcq;
    elList.innerHTML = "";
    updateCounter();

    let correct = 0;
    let wrong = 0;
    let blank = 0;

    m.order.forEach((id, idx) => {
      const q = QUESTION_BY_ID.get(id);
      const userAns = m.answers[id];

      const article = document.createElement("article");
      article.className = "question-item";

      const stem = document.createElement("p");
      stem.className = "q-stem";
      stem.innerHTML = `<span class="q-num">${idx + 1}.</span>${q.question}`;
      article.appendChild(stem);

      if (q.visual) {
        const visBox = document.createElement("div");
        visBox.className = "q-visual";
        if (q.visual.caption) {
          const cap = document.createElement("div");
          cap.className = "q-visual-caption";
          cap.textContent = q.visual.caption;
          visBox.appendChild(cap);
        }
        const mount = document.createElement("div");
        window.LabVisuals.renderVisual(mount, q.visual);
        visBox.appendChild(mount);
        article.appendChild(visBox);
      }

      const optsWrap = document.createElement("div");
      optsWrap.className = "options";

      q.options.forEach((optText, optIdx) => {
        const lbl = document.createElement("label");
        lbl.className = "opt-label";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = `mcq_${id}`;
        input.value = String(optIdx);
        input.checked = userAns === optIdx;
        input.disabled = m.finished;

        if (!m.finished && userAns === optIdx) lbl.classList.add("is-selected");
        if (m.finished) {
          if (optIdx === q.answer) lbl.classList.add("is-correct");
          else if (userAns === optIdx && userAns !== q.answer) lbl.classList.add("is-wrong");
        }

        input.addEventListener("change", () => {
          if (m.finished) return;
          m.answers[id] = optIdx;
          saveState();
          updateCounter();
          optsWrap.querySelectorAll(".opt-label").forEach((l, i) => {
            l.classList.toggle("is-selected", i === optIdx);
          });
        });

        const keySpan = document.createElement("span");
        keySpan.className = "opt-key";
        keySpan.textContent = `${LETTERS[optIdx]})`;

        const txtSpan = document.createElement("span");
        txtSpan.className = "opt-text";
        txtSpan.innerHTML = optText;

        lbl.appendChild(input);
        lbl.appendChild(keySpan);
        lbl.appendChild(txtSpan);
        optsWrap.appendChild(lbl);
      });

      article.appendChild(optsWrap);

      if (m.finished) {
        const isOk = userAns === q.answer;
        if (userAns === undefined) blank++;
        else if (isOk) correct++;
        else wrong++;

        const sol = document.createElement("div");
        sol.className = `solution-box ${isOk ? "ok" : "err"}`;
        const statusText = userAns === undefined
          ? `Boş bırakıldı — Doğru cevap: ${LETTERS[q.answer]}`
          : isOk
            ? `Doğru (${LETTERS[q.answer]})`
            : `Yanlış (İşaretlenen: ${LETTERS[userAns]}, Doğru cevap: ${LETTERS[q.answer]})`;

        sol.innerHTML = `<div class="solution-status">${statusText}</div><div><strong>Çözüm:</strong> ${q.explanation}</div>`;
        article.appendChild(sol);
      }

      elList.appendChild(article);
    });

    if (m.finished) {
      const score = Math.round((correct / EXAM_SIZE) * 100);
      elResultLabel.textContent = "Sınav Sonucu:";
      elResultScore.textContent = `${score} / 100`;
      elResultDetail.textContent = `Doğru: ${correct} • Yanlış: ${wrong} • Boş: ${blank}`;
      elResultBanner.classList.remove("hidden");
      btnFinishTop.classList.add("hidden");
      elFinishWrap.classList.add("hidden");
    } else {
      elResultBanner.classList.add("hidden");
      btnFinishTop.classList.remove("hidden");
      elFinishWrap.classList.remove("hidden");
    }
  }

  function renderOpenEnded() {
    const o = state.open;
    elList.innerHTML = "";
    updateCounter();

    let filled = 0;

    o.order.forEach((id, idx) => {
      const q = QUESTION_BY_ID.get(id);
      const val = o.answers[id] || "";
      if (val.trim().length > 0) filled++;

      const article = document.createElement("article");
      article.className = "question-item";

      const stem = document.createElement("p");
      stem.className = "q-stem";
      const openText = OPEN_ENDED_OVERRIDES[id] || q.question;
      stem.innerHTML = `<span class="q-num">${idx + 1}.</span>${openText}`;
      article.appendChild(stem);

      if (q.visual) {
        const visBox = document.createElement("div");
        visBox.className = "q-visual";
        if (q.visual.caption) {
          const cap = document.createElement("div");
          cap.className = "q-visual-caption";
          cap.textContent = q.visual.caption;
          visBox.appendChild(cap);
        }
        const mount = document.createElement("div");
        window.LabVisuals.renderVisual(mount, q.visual);
        visBox.appendChild(mount);
        article.appendChild(visBox);
      }

      const ta = document.createElement("textarea");
      ta.className = "open-input";
      ta.placeholder = "Cevabınızı ve hesaplama adımlarını buraya yazınız...";
      ta.value = val;
      ta.disabled = o.finished;
      ta.addEventListener("input", () => {
        o.answers[id] = ta.value;
        saveState();
        updateCounter();
      });
      article.appendChild(ta);

      if (o.finished) {
        const sol = document.createElement("div");
        sol.className = "solution-box";
        sol.innerHTML =
          `<div class="expected-ans"><strong>Beklenen Cevap:</strong> ${q.options[q.answer]}</div>` +
          `<div><strong>Çözüm:</strong> ${q.explanation}</div>`;
        article.appendChild(sol);
      }

      elList.appendChild(article);
    });

    if (o.finished) {
      elResultLabel.textContent = "Klasik Sınav Cevap Anahtarı Açıldı:";
      elResultScore.textContent = `${filled} / ${EXAM_SIZE} Yanıtlandı`;
      elResultDetail.textContent = "Her sorunun altındaki beklenen cevap ve çözüm adımlarıyla kendi yanıtlarınızı karşılaştırabilirsiniz.";
      elResultBanner.classList.remove("hidden");
      btnFinishTop.classList.add("hidden");
      elFinishWrap.classList.add("hidden");
    } else {
      elResultBanner.classList.add("hidden");
      btnFinishTop.classList.remove("hidden");
      elFinishWrap.classList.remove("hidden");
    }
  }

  function renderNotes() {
    elList.innerHTML = "";
    elResultBanner.classList.add("hidden");
    elFinishWrap.classList.add("hidden");

    (window.STUDY_NOTES || []).forEach((sec) => {
      const box = document.createElement("section");
      box.className = "note-section";

      const h2 = document.createElement("h2");
      h2.textContent = sec.title;
      box.appendChild(h2);

      const ul = document.createElement("ul");
      ul.className = "note-list";
      sec.points.forEach((pt) => {
        const li = document.createElement("li");
        li.innerHTML = pt;
        ul.appendChild(li);
      });
      box.appendChild(ul);

      const visList = sec.visuals || (sec.visual ? [sec.visual] : []);
      visList.forEach((vis) => {
        const visBox = document.createElement("div");
        visBox.className = "q-visual";
        if (vis.caption) {
          const cap = document.createElement("div");
          cap.className = "q-visual-caption";
          cap.textContent = vis.caption;
          visBox.appendChild(cap);
        }
        const mount = document.createElement("div");
        window.LabVisuals.renderVisual(mount, vis);
        visBox.appendChild(mount);
        box.appendChild(visBox);
      });

      elList.appendChild(box);
    });

    // Karşılaştırma özeti
    const cmp = document.createElement("section");
    cmp.className = "note-section";
    cmp.innerHTML = `
      <h2>Modülasyon Yöntemleri Hızlı Karşılaştırma</h2>
      <table class="compare-table">
        <thead>
          <tr>
            <th>Yöntem</th>
            <th>Bant Genişliği</th>
            <th>Taşıyıcı</th>
            <th>Güç Verimi</th>
            <th>Demodülatör</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>AM</strong></td><td><code>2 f_m</code></td><td>İletilir</td><td><code>m_a²/(2+m_a²)</code> (≤ %33.3)</td><td>Zarf Dedektörü (veya Koherent)</td></tr>
          <tr><td><strong>DSB-SC</strong></td><td><code>2 f_m</code></td><td>Bastırılır</td><td><code>%100</code></td><td>Koherent (Çarpım + LPF)</td></tr>
          <tr><td><strong>SSB</strong></td><td><code>f_m</code></td><td>Bastırılır</td><td><code>%100</code></td><td>Koherent (Çarpım + LPF)</td></tr>
          <tr><td><strong>FM</strong></td><td><code>≈ 2(β+1) f_m</code></td><td><code>J_0(β)</code>'ya bağlı</td><td>Toplam güç sabit</td><td>Karşılaştırıcı + ZCD + Harici RC LPF</td></tr>
        </tbody>
      </table>`;
    elList.appendChild(cmp);
  }

  function render() {
    updateTabUI();
    if (state.activeTab === "mcq") renderMcq();
    else if (state.activeTab === "open") renderOpenEnded();
    else renderNotes();
  }

  function switchTab(tab) {
    if (state.activeTab === tab) return;
    state.activeTab = tab;
    saveState();
    render();
    window.scrollTo({ top: 0 });
  }

  function finishCurrent() {
    if (state.activeTab === "mcq") {
      if (state.mcq.finished) return;
      const remaining = EXAM_SIZE - Object.keys(state.mcq.answers).length;
      if (remaining > 0 && !confirm(`${remaining} soru boş bırakılmış. Sınavı bitirip değerlendirmek istiyor musunuz?`)) {
        return;
      }
      state.mcq.finished = true;
    } else {
      if (state.open.finished) return;
      if (!confirm("Klasik sınavı bitirip tüm soruların cevap anahtarını açmak istiyor musunuz?")) {
        return;
      }
      state.open.finished = true;
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetCurrent() {
    const label = state.activeTab === "mcq" ? "Çoktan Seçmeli" : "Klasik (Açık Uçlu)";
    if (!confirm(`${label} sekmesindeki tüm yanıtlar silinip sorular yeniden karıştırılsın mı?`)) return;
    if (state.activeTab === "mcq") {
      state.mcq = { order: buildInterleavedOrder(Date.now()), answers: {}, finished: false };
    } else {
      state.open = { order: buildInterleavedOrder(Date.now() + 7919), answers: {}, finished: false };
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabMcq.addEventListener("click", () => switchTab("mcq"));
  tabOpen.addEventListener("click", () => switchTab("open"));
  tabNotes.addEventListener("click", () => switchTab("notes"));
  btnFinishTop.addEventListener("click", finishCurrent);
  btnFinishBottom.addEventListener("click", finishCurrent);
  btnResetTop.addEventListener("click", resetCurrent);

  render();
})();
