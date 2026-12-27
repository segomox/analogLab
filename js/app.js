/* ============================================================================
 * Analog Haberleşme Laboratuvarı Final Sınavı — Uygulama Mantığı
 * ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "analog_comm_lab_final_v1";
  const EXAM_DURATION_SEC = 90 * 60; // 90 dakika

  const ALL_QUESTIONS = [
    ...(window.QUESTIONS_A || []),
    ...(window.QUESTIONS_B || [])
  ];

  const QUESTION_BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

  const TYPE_LABELS = {
    scope: "Osiloskop",
    spectrum: "Spektrum (DSA)",
    calc: "Devre & Hesap",
    practice: "Lab Pratiği"
  };

  const LETTERS = ["A", "B", "C", "D", "E"];

  /* ---- Dengeli Karıştırma (Konu Blokları Oluşturmadan) ---- */
  function buildInterleavedOrder(seed) {
    // Deterministik PRNG (Mulberry32)
    let a = seed >>> 0;
    function rand() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    // Lab bazlı gruplama ve her grubu kendi içinde karıştırma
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

    // Açgözlü seçim: bir önceki sorunun lab'ından farklı ve en çok kalanı olan havuzdan seç
    const result = [];
    let lastLab = null;
    const total = ALL_QUESTIONS.length;

    while (result.length < total) {
      const candidates = [];
      for (const [lab, arr] of buckets.entries()) {
        if (arr.length > 0 && lab !== lastLab) {
          candidates.push({ lab, len: arr.length });
        }
      }
      if (candidates.length === 0) {
        for (const [lab, arr] of buckets.entries()) {
          if (arr.length > 0) candidates.push({ lab, len: arr.length });
        }
      }
      // En dolu havuzlara ağırlık vererek rastgele seç
      candidates.sort((x, y) => y.len - x.len);
      const topLen = candidates[0].len;
      const topPool = candidates.filter((c) => c.len >= topLen - 1);
      const chosen = topPool[Math.floor(rand() * topPool.length)];
      const qid = buckets.get(chosen.lab).pop();
      result.push(qid);
      lastLab = chosen.lab;
    }

    return result;
  }

  /* ---- Durum Yönetimi ---- */
  function createDefaultState(seed = 20261227) {
    return {
      mode: "study", // "study" | "exam"
      examFinished: false,
      order: buildInterleavedOrder(seed),
      answers: {}, // { [id]: optionIndex }
      flagged: {}, // { [id]: true }
      currentPos: 0,
      filter: "all",
      remainingSec: EXAM_DURATION_SEC,
      examStartedAt: null
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.order) || parsed.order.length !== ALL_QUESTIONS.length) {
        return createDefaultState();
      }
      return { ...createDefaultState(), ...parsed };
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  let state = loadState();
  let timerHandle = null;

  /* ---- DOM Elemanları ---- */
  const el = {
    btnModeStudy: document.getElementById("btnModeStudy"),
    btnModeExam: document.getElementById("btnModeExam"),
    timerBox: document.getElementById("timerBox"),
    timerText: document.getElementById("timerText"),
    btnFormula: document.getElementById("btnFormula"),
    btnShuffle: document.getElementById("btnShuffle"),
    btnReset: document.getElementById("btnReset"),
    progressBar: document.getElementById("progressBar"),
    filterGroup: document.getElementById("filterGroup"),
    countAll: document.getElementById("countAll"),
    countFlagged: document.getElementById("countFlagged"),
    countWrong: document.getElementById("countWrong"),
    statAnswered: document.getElementById("statAnswered"),
    statCorrectWrap: document.getElementById("statCorrectWrap"),
    statCorrect: document.getElementById("statCorrect"),
    questionCard: document.getElementById("questionCard"),
    qIndexBadge: document.getElementById("qIndexBadge"),
    qTypeBadge: document.getElementById("qTypeBadge"),
    qDiffBadge: document.getElementById("qDiffBadge"),
    qLabBadge: document.getElementById("qLabBadge"),
    btnFlag: document.getElementById("btnFlag"),
    qText: document.getElementById("qText"),
    qVisualWrap: document.getElementById("qVisualWrap"),
    qVisualCaption: document.getElementById("qVisualCaption"),
    qVisualMount: document.getElementById("qVisualMount"),
    optionsList: document.getElementById("optionsList"),
    btnHint: document.getElementById("btnHint"),
    hintBox: document.getElementById("hintBox"),
    explanationBox: document.getElementById("explanationBox"),
    expStatus: document.getElementById("expStatus"),
    expBody: document.getElementById("expBody"),
    btnPrev: document.getElementById("btnPrev"),
    btnNext: document.getElementById("btnNext"),
    btnFinishExam: document.getElementById("btnFinishExam"),
    btnSidebarFinish: document.getElementById("btnSidebarFinish"),
    questionGrid: document.getElementById("questionGrid"),
    sidebarCount: document.getElementById("sidebarCount"),
    resultPanel: document.getElementById("resultPanel"),
    resultHeadline: document.getElementById("resultHeadline"),
    resultSub: document.getElementById("resultSub"),
    resultScore: document.getElementById("resultScore"),
    kpiCorrect: document.getElementById("kpiCorrect"),
    kpiWrong: document.getElementById("kpiWrong"),
    kpiBlank: document.getElementById("kpiBlank"),
    kpiTime: document.getElementById("kpiTime"),
    labBreakdown: document.getElementById("labBreakdown"),
    typeBreakdown: document.getElementById("typeBreakdown"),
    btnReviewWrong: document.getElementById("btnReviewWrong"),
    btnReviewAll: document.getElementById("btnReviewAll"),
    btnNewExam: document.getElementById("btnNewExam"),
    formulaModal: document.getElementById("formulaModal"),
    formulaBackdrop: document.getElementById("formulaBackdrop"),
    btnCloseFormula: document.getElementById("btnCloseFormula")
  };

  function revealAllowed() {
    return state.mode === "study" || state.examFinished;
  }

  function getFilteredIds() {
    return state.order.filter((id) => {
      const q = QUESTION_BY_ID.get(id);
      if (!q) return false;
      if (state.filter === "all") return true;
      if (state.filter === "flagged") return !!state.flagged[id];
      if (state.filter === "wrong") {
        if (!revealAllowed()) return false;
        return state.answers[id] !== undefined && state.answers[id] !== q.answer;
      }
      return q.type === state.filter;
    });
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  /* ---- Zamanlayıcı ---- */
  function syncTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    if (state.mode === "exam" && !state.examFinished) {
      el.timerBox.classList.remove("hidden");
      el.timerText.textContent = formatTime(state.remainingSec);
      timerHandle = setInterval(() => {
        state.remainingSec = Math.max(0, state.remainingSec - 1);
        el.timerText.textContent = formatTime(state.remainingSec);
        if (state.remainingSec % 5 === 0) saveState();
        if (state.remainingSec === 0) {
          finishExam();
        }
      }, 1000);
    } else {
      el.timerBox.classList.add("hidden");
    }
  }

  /* ---- Render Fonksiyonları ---- */
  function updateCountsAndBars() {
    const total = ALL_QUESTIONS.length;
    const answeredCount = Object.keys(state.answers).length;
    let correctCount = 0;
    let wrongCount = 0;

    ALL_QUESTIONS.forEach((q) => {
      if (state.answers[q.id] !== undefined) {
        if (state.answers[q.id] === q.answer) correctCount++;
        else wrongCount++;
      }
    });

    el.countAll.textContent = total;
    el.countFlagged.textContent = Object.keys(state.flagged).filter((k) => state.flagged[k]).length;
    el.countWrong.textContent = revealAllowed() ? wrongCount : 0;
    el.statAnswered.textContent = `${answeredCount}/${total}`;
    el.statCorrect.textContent = correctCount;
    el.statCorrectWrap.classList.toggle("hidden", !revealAllowed());
    el.progressBar.style.width = `${(answeredCount / total) * 100}%`;

    // Mod butonları ve sınav bitirme butonları
    el.btnModeStudy.classList.toggle("active", state.mode === "study");
    el.btnModeExam.classList.toggle("active", state.mode === "exam");
    const showFinish = state.mode === "exam" && !state.examFinished;
    el.btnFinishExam.classList.toggle("hidden", !showFinish);
    el.btnSidebarFinish.classList.toggle("hidden", !showFinish);
    el.btnFormula.classList.toggle("hidden", state.mode === "exam" && !state.examFinished);

    // Filtre çipleri
    el.filterGroup.querySelectorAll(".chip").forEach((ch) => {
      ch.classList.toggle("active", ch.dataset.filter === state.filter);
    });
  }

  function renderGrid(filteredIds) {
    el.questionGrid.innerHTML = "";
    el.sidebarCount.textContent = `${filteredIds.length} soru`;
    const activeId = filteredIds[state.currentPos];

    filteredIds.forEach((id, idx) => {
      const q = QUESTION_BY_ID.get(id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-cell";
      btn.textContent = idx + 1;
      btn.title = `Soru ${idx + 1} (${TYPE_LABELS[q.type] || q.type})`;

      if (id === activeId) btn.classList.add("current");
      if (state.flagged[id]) btn.classList.add("flagged");

      const ans = state.answers[id];
      if (ans !== undefined) {
        if (revealAllowed()) {
          btn.classList.add(ans === q.answer ? "ok" : "err");
        } else {
          btn.classList.add("answered");
        }
      }

      btn.addEventListener("click", () => {
        state.currentPos = idx;
        el.resultPanel.classList.add("hidden");
        el.questionCard.classList.remove("hidden");
        saveState();
        render();
      });

      el.questionGrid.appendChild(btn);
    });
  }

  function renderQuestion() {
    const filteredIds = getFilteredIds();
    updateCountsAndBars();

    if (filteredIds.length === 0) {
      el.questionGrid.innerHTML = "";
      el.sidebarCount.textContent = "0 soru";
      el.qIndexBadge.textContent = "0 / 0";
      el.qText.innerHTML = "Bu filtrede görüntülenecek soru bulunmuyor. <strong>Tümü</strong> filtresine geçebilirsiniz.";
      el.qVisualWrap.classList.add("hidden");
      el.optionsList.innerHTML = "";
      el.explanationBox.classList.add("hidden");
      el.hintBox.classList.add("hidden");
      el.btnHint.classList.add("hidden");
      el.btnPrev.disabled = true;
      el.btnNext.disabled = true;
      return;
    }

    if (state.currentPos >= filteredIds.length) state.currentPos = filteredIds.length - 1;
    if (state.currentPos < 0) state.currentPos = 0;

    renderGrid(filteredIds);

    const q = QUESTION_BY_ID.get(filteredIds[state.currentPos]);
    const userAns = state.answers[q.id];
    const canReveal = revealAllowed();

    el.qIndexBadge.textContent = `Soru ${state.currentPos + 1} / ${filteredIds.length}`;
    el.qTypeBadge.textContent = TYPE_LABELS[q.type] || q.type;
    el.qDiffBadge.textContent = q.difficulty;
    el.qLabBadge.textContent = q.lab;
    // Sınav modunda (bitmeden) lab etiketini gizle ki ipucu vermesin
    el.qLabBadge.classList.toggle("hidden", !canReveal);

    const isFlagged = !!state.flagged[q.id];
    el.btnFlag.classList.toggle("flagged", isFlagged);
    el.btnFlag.textContent = isFlagged ? "★ İşaretli" : "☆ İşaretle";

    el.qText.innerHTML = q.question;

    // Görsel
    if (q.visual) {
      el.qVisualWrap.classList.remove("hidden");
      el.qVisualCaption.textContent = q.visual.caption || "";
      window.LabVisuals.renderVisual(el.qVisualMount, q.visual);
    } else {
      el.qVisualWrap.classList.add("hidden");
      el.qVisualMount.innerHTML = "";
    }

    // Şıklar
    el.optionsList.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (userAns !== undefined) {
        if (canReveal) {
          if (idx === q.answer) btn.classList.add("correct");
          else if (idx === userAns && userAns !== q.answer) btn.classList.add("wrong");
        } else if (idx === userAns) {
          btn.classList.add("selected");
        }
      }

      if (state.mode === "exam" && state.examFinished) {
        btn.disabled = true;
      }

      btn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${optText}</span>`;
      btn.addEventListener("click", () => selectOption(q.id, idx));
      el.optionsList.appendChild(btn);
    });

    // İpucu
    el.hintBox.classList.add("hidden");
    el.hintBox.textContent = q.hint || "";
    el.btnHint.classList.toggle("hidden", !canReveal || !q.hint);
    el.btnHint.textContent = "İpucu Göster";

    // Çözüm açıklaması
    if (canReveal && userAns !== undefined) {
      const ok = userAns === q.answer;
      el.explanationBox.classList.remove("hidden", "is-correct", "is-wrong");
      el.explanationBox.classList.add(ok ? "is-correct" : "is-wrong");
      el.expStatus.textContent = ok ? "Doğru Cevap" : `Yanlış — Doğru Şık: ${LETTERS[q.answer]}`;
      el.expBody.innerHTML = q.explanation;
    } else if (state.examFinished && userAns === undefined) {
      el.explanationBox.classList.remove("hidden", "is-correct", "is-wrong");
      el.explanationBox.classList.add("is-wrong");
      el.expStatus.textContent = `Boş Bırakıldı — Doğru Şık: ${LETTERS[q.answer]}`;
      el.expBody.innerHTML = q.explanation;
    } else {
      el.explanationBox.classList.add("hidden");
    }

    el.btnPrev.disabled = state.currentPos === 0;
    el.btnNext.disabled = state.currentPos >= filteredIds.length - 1;
  }

  function selectOption(qid, optIdx) {
    if (state.mode === "exam" && state.examFinished) return;
    state.answers[qid] = optIdx;
    saveState();
    render();
  }

  function finishExam() {
    state.examFinished = true;
    saveState();
    syncTimer();
    renderResultPanel();
  }

  function renderResultPanel() {
    el.questionCard.classList.add("hidden");
    el.resultPanel.classList.remove("hidden");

    const total = ALL_QUESTIONS.length;
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    const labStats = {};
    const typeStats = {};

    ALL_QUESTIONS.forEach((q) => {
      if (!labStats[q.lab]) labStats[q.lab] = { ok: 0, total: 0 };
      if (!typeStats[q.type]) typeStats[q.type] = { ok: 0, total: 0 };
      labStats[q.lab].total++;
      typeStats[q.type].total++;

      const ans = state.answers[q.id];
      if (ans === undefined) blank++;
      else if (ans === q.answer) {
        correct++;
        labStats[q.lab].ok++;
        typeStats[q.type].ok++;
      } else {
        wrong++;
      }
    });

    const score = Math.round((correct / total) * 100);
    el.resultScore.textContent = score;
    el.kpiCorrect.textContent = correct;
    el.kpiWrong.textContent = wrong;
    el.kpiBlank.textContent = blank;
    const usedSec = EXAM_DURATION_SEC - state.remainingSec;
    el.kpiTime.textContent = formatTime(usedSec);

    if (score >= 85) {
      el.resultHeadline.textContent = "Harika! Finale Tam Hazırsın";
      el.resultSub.textContent = "Hem laboratuvar pratiğinde hem osiloskop/spektrum hesaplamalarında çok güçlü bir performans.";
    } else if (score >= 65) {
      el.resultHeadline.textContent = "İyi Seviye — Eksik Deneyleri Gözden Geçir";
      el.resultSub.textContent = "Aşağıdaki deney bazlı analizde düşük kalan labların yanlış sorularını incelemen puanını hızla yükseltecektir.";
    } else {
      el.resultHeadline.textContent = "Tekrar Gerekiyor — Öğretici Modda Çalış";
      el.resultSub.textContent = "Özellikle osiloskop okuma, DSA güç/verim ve filtre kesim frekansı çözümlerini adım adım incele.";
    }

    el.labBreakdown.innerHTML = Object.keys(labStats)
      .sort()
      .map((lab) => {
        const s = labStats[lab];
        const pct = Math.round((s.ok / s.total) * 100);
        return `
          <div class="breakdown-row">
            <div class="breakdown-top"><span>${lab}</span><span>${s.ok}/${s.total} (%${pct})</span></div>
            <div class="breakdown-bar"><div class="breakdown-fill" style="width:${pct}%"></div></div>
          </div>`;
      })
      .join("");

    el.typeBreakdown.innerHTML = Object.keys(typeStats)
      .map((tp) => {
        const s = typeStats[tp];
        const pct = Math.round((s.ok / s.total) * 100);
        return `
          <div class="breakdown-row">
            <div class="breakdown-top"><span>${TYPE_LABELS[tp] || tp}</span><span>${s.ok}/${s.total} (%${pct})</span></div>
            <div class="breakdown-bar"><div class="breakdown-fill" style="width:${pct}%"></div></div>
          </div>`;
      })
      .join("");

    updateCountsAndBars();
    renderGrid(getFilteredIds());
  }

  function render() {
    if (state.mode === "exam" && state.examFinished && !el.resultPanel.classList.contains("hidden")) {
      renderResultPanel();
    } else {
      renderQuestion();
    }
  }

  /* ---- Olay Dinleyicileri ---- */
  el.btnModeStudy.addEventListener("click", () => {
    if (state.mode === "study") return;
    state.mode = "study";
    state.examFinished = false;
    el.resultPanel.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    saveState();
    syncTimer();
    render();
  });

  el.btnModeExam.addEventListener("click", () => {
    if (state.mode === "exam") return;
    if (Object.keys(state.answers).length > 0) {
      const ok = confirm("Sınav Moduna geçerken mevcut cevaplar sıfırlanıp 90 dakikalık yeni karışık sınav başlatılsın mı?");
      if (!ok) return;
    }
    state = createDefaultState(Date.now());
    state.mode = "exam";
    state.examStartedAt = Date.now();
    el.resultPanel.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    saveState();
    syncTimer();
    render();
  });

  el.btnShuffle.addEventListener("click", () => {
    state.order = buildInterleavedOrder(Date.now());
    state.currentPos = 0;
    el.resultPanel.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    saveState();
    render();
  });

  el.btnReset.addEventListener("click", () => {
    if (!confirm("Tüm cevaplarınız ve işaretlediğiniz sorular sıfırlansın mı?")) return;
    const prevMode = state.mode;
    state = createDefaultState(Date.now());
    state.mode = prevMode;
    el.resultPanel.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    saveState();
    syncTimer();
    render();
  });

  el.filterGroup.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.filter = chip.dataset.filter;
    state.currentPos = 0;
    el.resultPanel.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    saveState();
    render();
  });

  el.btnFlag.addEventListener("click", () => {
    const filteredIds = getFilteredIds();
    const id = filteredIds[state.currentPos];
    if (!id) return;
    state.flagged[id] = !state.flagged[id];
    if (!state.flagged[id]) delete state.flagged[id];
    saveState();
    render();
  });

  el.btnHint.addEventListener("click", () => {
    const isHidden = el.hintBox.classList.toggle("hidden");
    el.btnHint.textContent = isHidden ? "İpucu Göster" : "İpucunu Gizle";
  });

  el.btnPrev.addEventListener("click", () => {
    if (state.currentPos > 0) {
      state.currentPos--;
      saveState();
      render();
    }
  });

  el.btnNext.addEventListener("click", () => {
    const filteredIds = getFilteredIds();
    if (state.currentPos < filteredIds.length - 1) {
      state.currentPos++;
      saveState();
      render();
    }
  });

  function confirmFinish() {
    const answered = Object.keys(state.answers).length;
    const total = ALL_QUESTIONS.length;
    const msg = answered < total
      ? `Henüz ${total - answered} soru boş. Sınavı bitirip değerlendirmek istediğinize emin misiniz?`
      : "Tüm soruları cevapladınız. Sınavı bitirip sonuç karnesini görmek istiyor musunuz?";
    if (confirm(msg)) finishExam();
  }

  el.btnFinishExam.addEventListener("click", confirmFinish);
  el.btnSidebarFinish.addEventListener("click", confirmFinish);

  el.btnReviewWrong.addEventListener("click", () => {
    state.filter = "wrong";
    state.currentPos = 0;
    el.resultPanel.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    saveState();
    render();
  });

  el.btnReviewAll.addEventListener("click", () => {
    state.filter = "all";
    state.currentPos = 0;
    el.resultPanel.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    saveState();
    render();
  });

  el.btnNewExam.addEventListener("click", () => {
    state = createDefaultState(Date.now());
    state.mode = "exam";
    el.resultPanel.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    saveState();
    syncTimer();
    render();
  });

  // Formül modalı
  function toggleFormula(open) {
    el.formulaModal.classList.toggle("hidden", !open);
  }
  el.btnFormula.addEventListener("click", () => toggleFormula(true));
  el.btnCloseFormula.addEventListener("click", () => toggleFormula(false));
  el.formulaBackdrop.addEventListener("click", () => toggleFormula(false));

  // Klavye kısayolları
  document.addEventListener("keydown", (e) => {
    if (!el.formulaModal.classList.contains("hidden")) {
      if (e.key === "Escape") toggleFormula(false);
      return;
    }
    if (!el.resultPanel.classList.contains("hidden")) return;

    const filteredIds = getFilteredIds();
    const id = filteredIds[state.currentPos];
    if (!id) return;

    if (e.key === "ArrowLeft") el.btnPrev.click();
    else if (e.key === "ArrowRight") el.btnNext.click();
    else if (e.key === "f" || e.key === "F") el.btnFlag.click();
    else if (["1", "2", "3", "4", "5"].includes(e.key)) {
      selectOption(id, Number(e.key) - 1);
    }
  });

  /* ---- Başlat ---- */
  syncTimer();
  render();
})();
