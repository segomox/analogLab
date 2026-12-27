/* ============================================================================
 * Analog Haberleşme Laboratuvarı Final Sınavı — Sade Sınav Kâğıdı Mantığı
 * ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "analog_comm_lab_paper_v2";
  const LETTERS = ["A", "B", "C", "D", "E"];

  const ALL_QUESTIONS = [
    ...(window.QUESTIONS_A || []),
    ...(window.QUESTIONS_B || [])
  ];
  const QUESTION_BY_ID = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

  // Ardışık aynı deneyden soru gelmeyecek şekilde dengeli karıştırma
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

    const result = [];
    let lastLab = null;
    while (result.length < ALL_QUESTIONS.length) {
      const candidates = [];
      for (const [lab, arr] of buckets.entries()) {
        if (arr.length > 0 && lab !== lastLab) candidates.push({ lab, len: arr.length });
      }
      if (candidates.length === 0) {
        for (const [lab, arr] of buckets.entries()) {
          if (arr.length > 0) candidates.push({ lab, len: arr.length });
        }
      }
      candidates.sort((x, y) => y.len - x.len);
      const topLen = candidates[0].len;
      const topPool = candidates.filter((c) => c.len >= topLen - 1);
      const chosen = topPool[Math.floor(rand() * topPool.length)];
      result.push(buckets.get(chosen.lab).pop());
      lastLab = chosen.lab;
    }
    return result;
  }

  function createState(seed = 20261227) {
    return {
      order: buildInterleavedOrder(seed),
      answers: {},
      finished: false
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.order) || parsed.order.length !== ALL_QUESTIONS.length) {
        return createState();
      }
      return { ...createState(), ...parsed };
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

  const elCounter = document.getElementById("answeredCounter");
  const elList = document.getElementById("examQuestions");
  const elResultBanner = document.getElementById("resultBanner");
  const elResultScore = document.getElementById("resultScoreText");
  const elResultDetail = document.getElementById("resultDetailText");
  const elFinishWrap = document.getElementById("finishWrap");
  const btnFinishTop = document.getElementById("btnFinishTop");
  const btnFinishBottom = document.getElementById("btnFinishBottom");
  const btnResetTop = document.getElementById("btnResetTop");

  function updateCounter() {
    const count = Object.keys(state.answers).length;
    elCounter.textContent = `İşaretlenen: ${count} / ${ALL_QUESTIONS.length}`;
  }

  function renderAll() {
    elList.innerHTML = "";
    updateCounter();

    let correct = 0;
    let wrong = 0;
    let blank = 0;

    state.order.forEach((id, idx) => {
      const q = QUESTION_BY_ID.get(id);
      const userAns = state.answers[id];

      const article = document.createElement("article");
      article.className = "question-item";

      // Soru metni
      const stem = document.createElement("p");
      stem.className = "q-stem";
      stem.innerHTML = `<span class="q-num">${idx + 1}.</span>${q.question}`;
      article.appendChild(stem);

      // Görsel (varsa)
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

      // Şıklar
      const optsWrap = document.createElement("div");
      optsWrap.className = "options";

      q.options.forEach((optText, optIdx) => {
        const lbl = document.createElement("label");
        lbl.className = "opt-label";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q_${id}`;
        input.value = String(optIdx);
        input.checked = userAns === optIdx;
        input.disabled = state.finished;

        if (!state.finished && userAns === optIdx) {
          lbl.classList.add("is-selected");
        }

        if (state.finished) {
          if (optIdx === q.answer) lbl.classList.add("is-correct");
          else if (userAns === optIdx && userAns !== q.answer) lbl.classList.add("is-wrong");
        }

        input.addEventListener("change", () => {
          if (state.finished) return;
          state.answers[id] = optIdx;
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

      // Sınav bitirildiyse çözüm kutusu
      if (state.finished) {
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

    if (state.finished) {
      const score = Math.round((correct / ALL_QUESTIONS.length) * 100);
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

  function finishExam() {
    if (state.finished) return;
    const answered = Object.keys(state.answers).length;
    const remaining = ALL_QUESTIONS.length - answered;
    if (remaining > 0) {
      if (!confirm(`${remaining} soru boş bırakılmış. Sınavı bitirip değerlendirmek istiyor musunuz?`)) {
        return;
      }
    }
    state.finished = true;
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetExam() {
    if (!confirm("Tüm cevaplar silinip sorular yeniden karıştırılsın mı?")) return;
    state = createState(Date.now());
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  btnFinishTop.addEventListener("click", finishExam);
  btnFinishBottom.addEventListener("click", finishExam);
  btnResetTop.addEventListener("click", resetExam);

  renderAll();
})();
