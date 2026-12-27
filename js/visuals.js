/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Görselleştirme Motoru
 * - Canvas Osiloskop (NI ELVIS II / 10x8 Graticule)
 * - Canvas DSA Spektrum Analizörü (Linear RMS / Power mW)
 * - SVG Devre Şemaları (LPF, HPF, BPF, Zarf Dedektörü, 2. Derece FM LPF, ZCD)
 * ============================================================================ */

(function (global) {
  "use strict";

  const TWO_PI = Math.PI * 2;

  function evalWaveSamples(wave, tTotal, nSamples) {
    const dt = tTotal / (nSamples - 1);
    const y = new Float64Array(nSamples);
    const type = wave.type;
    const dc = wave.dc || 0;

    if (type === "sine") {
      const A = wave.amp || 1;
      const f = wave.freq || 1000;
      const ph = wave.phase || 0;
      for (let i = 0; i < nSamples; i++) {
        y[i] = dc + A * Math.cos(TWO_PI * f * i * dt + ph);
      }
      return y;
    }

    if (type === "square") {
      const A = wave.amp || 1;
      const f = wave.freq || 1000;
      const duty = wave.duty !== undefined ? wave.duty : 0.5;
      for (let i = 0; i < nSamples; i++) {
        const cyc = (f * i * dt) % 1;
        y[i] = dc + (cyc < duty ? A : -A);
      }
      return y;
    }

    if (type === "triangle") {
      const A = wave.amp || 1;
      const f = wave.freq || 1000;
      for (let i = 0; i < nSamples; i++) {
        const cyc = (f * i * dt) % 1;
        const val = cyc < 0.5 ? (4 * cyc - 1) : (3 - 4 * cyc);
        y[i] = dc + A * val;
      }
      return y;
    }

    if (type === "am") {
      const Ac = wave.Ac || 1;
      const ma = wave.ma !== undefined ? wave.ma : 0.5;
      const fm = wave.fm || 1000;
      const fc = wave.fc || 20000;
      const phm = wave.phaseM || 0;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        const env = 1 + ma * Math.cos(TWO_PI * fm * t + phm);
        y[i] = dc + Ac * env * Math.cos(TWO_PI * fc * t);
      }
      return y;
    }

    if (type === "dsb") {
      const A = wave.A || 1.5;
      const fm = wave.fm || 1000;
      const fc = wave.fc || 20000;
      const phc = wave.phaseC || 0;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        y[i] = dc + A * Math.cos(TWO_PI * fm * t) * Math.cos(TWO_PI * fc * t + phc);
      }
      return y;
    }

    if (type === "dsb_x_lo") {
      const A = wave.A || 1.5;
      const fm = wave.fm || 1000;
      const fc = wave.fc || 20000;
      const phi = wave.phi || 0;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        y[i] = dc + A * Math.cos(TWO_PI * fm * t) * Math.cos(TWO_PI * fc * t) * Math.cos(TWO_PI * fc * t + phi);
      }
      return y;
    }

    if (type === "ssb") {
      const A = wave.A || 1.5;
      const fm = wave.fm || 2000;
      const fc = wave.fc || 20000;
      const fOut = wave.sideband === "lsb" ? (fc - fm) : (fc + fm);
      for (let i = 0; i < nSamples; i++) {
        y[i] = dc + A * Math.cos(TWO_PI * fOut * i * dt);
      }
      return y;
    }

    if (type === "fm") {
      const Ac = wave.Ac || 1.5;
      const fm = wave.fm || 2000;
      const fc = wave.fc || 25000;
      const beta = wave.beta !== undefined ? wave.beta : 5;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        y[i] = dc + Ac * Math.cos(TWO_PI * fc * t + beta * Math.sin(TWO_PI * fm * t));
      }
      return y;
    }

    if (type === "comparator_fm") {
      const Vhigh = wave.Vhigh || 3.3;
      const fm = wave.fm || 2000;
      const fc = wave.fc || 20000;
      const beta = wave.beta !== undefined ? wave.beta : 4;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        const s = Math.cos(TWO_PI * fc * t + beta * Math.sin(TWO_PI * fm * t));
        y[i] = dc + (s >= 0 ? Vhigh : 0);
      }
      return y;
    }

    if (type === "zcd_pulses") {
      const Vhigh = wave.Vhigh || 3.3;
      const fm = wave.fm || 2000;
      const fc = wave.fc || 20000;
      const beta = wave.beta !== undefined ? wave.beta : 4;
      const pw = (wave.pulseWidthUs || 13) * 1e-6;
      let prev = Math.cos(0);
      let pulseEnd = -1;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        const cur = Math.cos(TWO_PI * fc * t + beta * Math.sin(TWO_PI * fm * t));
        if (prev < 0 && cur >= 0) {
          pulseEnd = t + pw;
        }
        y[i] = dc + (t <= pulseEnd ? Vhigh : 0);
        prev = cur;
      }
      return y;
    }

    if (type === "hpf_spikes") {
      const A = wave.amp || 1.0;
      const f = wave.freq || 2000;
      const tau = wave.tau || 33e-6; // R=2.2k, C=15n -> 33 us
      const T = 1 / f;
      const halfT = T / 2;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        const pos = t % T;
        if (pos < halfT) {
          y[i] = dc + 2 * A * Math.exp(-pos / tau);
        } else {
          y[i] = dc - 2 * A * Math.exp(-(pos - halfT) / tau);
        }
      }
      return y;
    }

    if (type === "envelope_sim") {
      // Fiziksel diyot + RC zarf dedektörü simülasyonu
      const Ac = wave.Ac || 1.5;
      const ma = wave.ma !== undefined ? wave.ma : 0.7;
      const fm = wave.fm || 1000;
      const fc = wave.fc || 25000;
      const tau = wave.tau || 120e-6;
      const vDrop = wave.vDrop || 0;
      const sub = 6;
      const subDt = dt / sub;
      const decay = Math.exp(-subDt / tau);
      let vCap = Math.max(0, Ac * (1 + ma) - vDrop);
      for (let i = 0; i < nSamples; i++) {
        for (let s = 0; s < sub; s++) {
          const t = i * dt + s * subDt;
          const vin = Ac * (1 + ma * Math.cos(TWO_PI * fm * t)) * Math.cos(TWO_PI * fc * t);
          if (vin - vDrop > vCap) {
            vCap = vin - vDrop;
          } else {
            vCap *= decay;
          }
        }
        y[i] = dc + vCap;
      }
      return y;
    }

    return y;
  }

  /* ---------------------- OSİLOSKOP ÇİZİCİ ---------------------- */
  function renderScope(mount, cfg) {
    const W = 780;
    const H = 410;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = "100%";
    canvas.style.maxWidth = W + "px";
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    // Arka plan
    ctx.fillStyle = "#061018";
    ctx.fillRect(0, 0, W, H);

    // Üst bilgi barı
    const padL = 54, padR = 20, padT = 38, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xDivs = cfg.xDivs || 10;
    const yDivs = cfg.yDivs || 8;

    ctx.fillStyle = "#0c1b2a";
    ctx.fillRect(0, 0, W, 30);
    ctx.strokeStyle = "#1d354f";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 30);
    ctx.lineTo(W, 30);
    ctx.stroke();

    // Üst bilgi metinleri
    ctx.font = "600 12px 'JetBrains Mono', ui-monospace, monospace";
    let hx = 14;
    const traces = cfg.traces || [];
    traces.forEach((tr) => {
      ctx.fillStyle = tr.color || "#38bdf8";
      const txt = `${tr.label}: ${tr.vPerDivLabel || (tr.vPerDiv + " V/div")}`;
      ctx.fillText(txt, hx, 20);
      hx += ctx.measureText(txt).width + 20;
    });
    ctx.fillStyle = "#fde68a";
    const timeText = `Timebase: ${cfg.timePerDivLabel || ""}`;
    ctx.fillText(timeText, W - ctx.measureText(timeText).width - 14, 20);

    // Plot alanı arka planı
    ctx.fillStyle = "#040b12";
    ctx.fillRect(padL, padT, plotW, plotH);

    // Izgara (10x8)
    for (let i = 0; i <= xDivs; i++) {
      const x = padL + (i / xDivs) * plotW;
      ctx.strokeStyle = i === xDivs / 2 ? "#2b4d6f" : "#13263a";
      ctx.lineWidth = i === xDivs / 2 ? 1.4 : 1;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
    }
    for (let j = 0; j <= yDivs; j++) {
      const y = padT + (j / yDivs) * plotH;
      ctx.strokeStyle = j === yDivs / 2 ? "#2b4d6f" : "#13263a";
      ctx.lineWidth = j === yDivs / 2 ? 1.4 : 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();
    }

    // Merkez eksen alt çizgileri (5 alt bölme)
    const midY = padT + plotH / 2;
    const midX = padL + plotW / 2;
    ctx.strokeStyle = "#365f87";
    ctx.lineWidth = 1;
    for (let k = 0; k <= xDivs * 5; k++) {
      const x = padL + (k / (xDivs * 5)) * plotW;
      ctx.beginPath();
      ctx.moveTo(x, midY - 3);
      ctx.lineTo(x, midY + 3);
      ctx.stroke();
    }
    for (let k = 0; k <= yDivs * 5; k++) {
      const y = padT + (k / (yDivs * 5)) * plotH;
      ctx.beginPath();
      ctx.moveTo(midX - 3, y);
      ctx.lineTo(midX + 3, y);
      ctx.stroke();
    }

    // Y ekseni bölme etiketleri (div cinsinden: +4 .. -4)
    ctx.fillStyle = "#7c98b6";
    ctx.font = "11px 'JetBrains Mono', ui-monospace, monospace";
    ctx.textAlign = "right";
    for (let j = 0; j <= yDivs; j++) {
      const divVal = yDivs / 2 - j;
      const y = padT + (j / yDivs) * plotH;
      const label = (divVal > 0 ? "+" : "") + divVal + "d";
      ctx.fillText(label, padL - 7, y + 4);
    }

    // X ekseni bölme etiketleri
    ctx.textAlign = "center";
    for (let i = 0; i <= xDivs; i++) {
      const x = padL + (i / xDivs) * plotW;
      ctx.fillText(i + " div", x, padT + plotH + 18);
    }
    ctx.textAlign = "left";

    // Sinyal çizimleri (clip içinde)
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    const tTotal = (cfg.timePerDivSec || 100e-6) * xDivs;
    const nSamples = 1800;

    traces.forEach((tr) => {
      const samples = evalWaveSamples(tr.wave, tTotal, nSamples);
      const vPerDiv = tr.vPerDiv || 1;
      const posDiv = tr.posDiv || 0; // dikey pozisyon (bölme)
      const pxPerDivY = plotH / yDivs;

      ctx.strokeStyle = tr.color || "#38bdf8";
      ctx.lineWidth = tr.lineWidth || 1.8;
      if (tr.dashed) ctx.setLineDash([6, 4]);
      else ctx.setLineDash([]);

      ctx.beginPath();
      for (let i = 0; i < nSamples; i++) {
        const x = padL + (i / (nSamples - 1)) * plotW;
        const divs = samples[i] / vPerDiv + posDiv;
        const y = midY - divs * pxPerDivY;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Opsiyonel imleçler (cursor)
    if (cfg.cursors && cfg.cursors.length) {
      const pxPerDivY = plotH / yDivs;
      const pxPerDivX = plotW / xDivs;
      cfg.cursors.forEach((c) => {
        ctx.strokeStyle = c.color || "#f59e0b";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        if (c.axis === "y") {
          const y = midY - c.div * pxPerDivY;
          ctx.moveTo(padL, y);
          ctx.lineTo(padL + plotW, y);
          ctx.stroke();
          ctx.setLineDash([]);
          if (c.label) {
            ctx.fillStyle = c.color || "#f59e0b";
            ctx.font = "600 11px 'JetBrains Mono', monospace";
            ctx.fillText(c.label, padL + 6, y - 4);
          }
        } else if (c.axis === "x") {
          const x = padL + c.div * pxPerDivX;
          ctx.moveTo(x, padT);
          ctx.lineTo(x, padT + plotH);
          ctx.stroke();
          ctx.setLineDash([]);
          if (c.label) {
            ctx.fillStyle = c.color || "#f59e0b";
            ctx.font = "600 11px 'JetBrains Mono', monospace";
            ctx.fillText(c.label, x + 5, padT + 15);
          }
        }
      });
    }

    ctx.restore();

    // Çerçeve
    ctx.strokeStyle = "#2b4d6f";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(padL, padT, plotW, plotH);

    mount.appendChild(canvas);
  }

  /* ---------------------- DSA SPEKTRUM ANALİZÖRÜ ÇİZİCİ ---------------------- */
  function renderSpectrum(mount, cfg) {
    const W = 780;
    const H = 370;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = "100%";
    canvas.style.maxWidth = W + "px";
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    ctx.fillStyle = "#061018";
    ctx.fillRect(0, 0, W, H);

    // Üst DSA başlık şeridi
    ctx.fillStyle = "#0c1b2a";
    ctx.fillRect(0, 0, W, 30);
    ctx.strokeStyle = "#1d354f";
    ctx.beginPath();
    ctx.moveTo(0, 30);
    ctx.lineTo(W, 30);
    ctx.stroke();

    ctx.font = "600 12px 'JetBrains Mono', ui-monospace, monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText(cfg.headerLeft || "NI ELVIS II DSA — Linear / RMS", 14, 20);
    if (cfg.headerRight) {
      ctx.fillStyle = "#fde68a";
      ctx.fillText(cfg.headerRight, W - ctx.measureText(cfg.headerRight).width - 14, 20);
    }

    const padL = 62, padR = 26, padT = 44, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const fMin = cfg.fMin || 0;
    const fMax = cfg.fMax || 50;
    const yMax = cfg.yMax || 1.5;
    const yUnit = cfg.yUnit || "Vrms";
    const xUnit = cfg.xUnit || "kHz";

    ctx.fillStyle = "#040b12";
    ctx.fillRect(padL, padT, plotW, plotH);

    // Yatay ızgara
    const ySteps = cfg.ySteps || 5;
    ctx.font = "11px 'JetBrains Mono', ui-monospace, monospace";
    for (let i = 0; i <= ySteps; i++) {
      const val = (yMax * i) / ySteps;
      const y = padT + plotH - (i / ySteps) * plotH;
      ctx.strokeStyle = "#13263a";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();

      ctx.fillStyle = "#8aa5c2";
      ctx.textAlign = "right";
      ctx.fillText(val.toFixed(val < 10 && val % 1 !== 0 ? 2 : 1), padL - 8, y + 4);
    }

    // Dikey ızgara
    const xStep = cfg.xStep || ((fMax - fMin) / 10);
    ctx.textAlign = "center";
    for (let f = fMin; f <= fMax + 1e-6; f += xStep) {
      const x = padL + ((f - fMin) / (fMax - fMin)) * plotW;
      ctx.strokeStyle = "#13263a";
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
      ctx.fillStyle = "#8aa5c2";
      ctx.fillText(Number(f.toFixed(2)), x, padT + plotH + 17);
    }

    // Eksen isimleri
    ctx.fillStyle = "#bae6fd";
    ctx.font = "600 11.5px 'Inter', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Frekans (${xUnit})`, padL + plotW / 2, H - 10);

    ctx.save();
    ctx.translate(16, padT + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(`Genlik (${yUnit})`, 0, 0);
    ctx.restore();

    // Taban gürültüsü çizgisi
    ctx.strokeStyle = "#1e3a5f";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT + plotH - 1);
    ctx.lineTo(padL + plotW, padT + plotH - 1);
    ctx.stroke();

    // Tepeler (peaks)
    const roleColors = {
      carrier: "#f43f5e",
      sideband: "#38bdf8",
      message: "#22c55e",
      dc: "#94a3b8",
      warn: "#f59e0b"
    };

    const peaks = cfg.peaks || [];
    peaks.forEach((p) => {
      const x = padL + ((p.f - fMin) / (fMax - fMin)) * plotW;
      const h = Math.min(1, p.amp / yMax) * plotH;
      const y = padT + plotH - h;
      const col = p.color || roleColors[p.role] || "#38bdf8";

      // Çubuk
      ctx.strokeStyle = col;
      ctx.lineWidth = p.dashed ? 1.8 : 3.2;
      if (p.dashed) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(x, padT + plotH);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Tepe noktası
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x, y, p.dashed ? 3.5 : 4.2, 0, TWO_PI);
      ctx.fill();

      // Etiket
      if (p.label !== false) {
        const lbl = p.label || `${p.f}${xUnit}\n${p.amp}`;
        const lines = String(lbl).split("\n");
        ctx.fillStyle = col;
        ctx.font = "600 10.5px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        const baseY = Math.max(padT + 14, y - 8 - (lines.length - 1) * 13);
        lines.forEach((ln, idx) => {
          ctx.fillText(ln, x, baseY + idx * 13);
        });
      }
    });

    // Çerçeve
    ctx.strokeStyle = "#2b4d6f";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(padL, padT, plotW, plotH);

    mount.appendChild(canvas);
  }

  /* ---------------------- SVG DEVRE ŞEMASI ÇİZİCİ ---------------------- */
  function renderCircuit(mount, cfg) {
    const p = cfg.params || {};
    let svg = "";

    const baseStyle = `
      <style>
        .w { stroke: #94a3b8; stroke-width: 2.2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
        .comp { stroke: #38bdf8; stroke-width: 2.4; fill: none; stroke-linecap: round; stroke-linejoin: round; }
        .accent { stroke: #f59e0b; stroke-width: 2.4; fill: none; }
        .box { fill: #0f2035; stroke: #38bdf8; stroke-width: 2; rx: 8; }
        .lbl { fill: #e2e8f0; font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; }
        .sub { fill: #7dd3fc; font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; }
        .pin { fill: #0f2035; stroke: #22c55e; stroke-width: 2; }
        .node { fill: #38bdf8; }
      </style>
    `;

    if (cfg.schematic === "lpf_rc") {
      const rVal = p.R || "R1 = 2.2 kΩ";
      const cVal = p.C || "C1 = 15 nF";
      const inLbl = p.inLabel || "LPF_Input";
      const outLbl = p.outLabel || "LPF_Output";
      const isPot = !!p.pot;
      svg = `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="640" height="220" fill="#061018" rx="8"/>
        <rect x="24" y="62" width="110" height="32" class="box"/>
        <text x="79" y="83" text-anchor="middle" class="sub">${inLbl}</text>
        <line x1="134" y1="78" x2="210" y2="78" class="w"/>
        <polyline points="210,78 220,66 234,90 248,66 262,90 276,66 290,90 300,78" class="comp"/>
        ${isPot ? `<line x1="224" y1="100" x2="288" y2="54" class="accent"/><polygon points="292,51 282,53 288,61" fill="#f59e0b"/>` : ""}
        <text x="255" y="46" text-anchor="middle" class="lbl">${rVal}</text>
        <line x1="300" y1="78" x2="495" y2="78" class="w"/>
        <circle cx="395" cy="78" r="4" class="node"/>
        <line x1="395" y1="78" x2="395" y2="122" class="w"/>
        <line x1="373" y1="122" x2="417" y2="122" class="comp"/>
        <line x1="373" y1="134" x2="417" y2="134" class="comp"/>
        <text x="428" y="133" class="lbl">${cVal}</text>
        <line x1="395" y1="134" x2="395" y2="174" class="w"/>
        <line x1="377" y1="174" x2="413" y2="174" class="w"/>
        <line x1="383" y1="182" x2="407" y2="182" class="w"/>
        <line x1="390" y1="190" x2="400" y2="190" class="w"/>
        <text x="395" y="207" text-anchor="middle" class="sub">GND</text>
        <rect x="495" y="62" width="120" height="32" class="box"/>
        <text x="555" y="83" text-anchor="middle" class="sub">${outLbl}</text>
      </svg>`;
    } else if (cfg.schematic === "hpf_rc") {
      const cVal = p.C || "C2 = 15 nF";
      const rVal = p.R || "R2 = 2.2 kΩ";
      svg = `<svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="640" height="220" fill="#061018" rx="8"/>
        <rect x="24" y="62" width="110" height="32" class="box"/>
        <text x="79" y="83" text-anchor="middle" class="sub">HPF_Input</text>
        <line x1="134" y1="78" x2="242" y2="78" class="w"/>
        <line x1="242" y1="56" x2="242" y2="100" class="comp"/>
        <line x1="256" y1="56" x2="256" y2="100" class="comp"/>
        <text x="249" y="44" text-anchor="middle" class="lbl">${cVal}</text>
        <line x1="256" y1="78" x2="495" y2="78" class="w"/>
        <circle cx="395" cy="78" r="4" class="node"/>
        <line x1="395" y1="78" x2="395" y2="102" class="w"/>
        <polyline points="395,102 383,110 407,120 383,130 407,140 383,150 407,160 395,168" class="comp"/>
        <text x="422" y="140" class="lbl">${rVal}</text>
        <line x1="395" y1="168" x2="395" y2="180" class="w"/>
        <line x1="377" y1="180" x2="413" y2="180" class="w"/>
        <line x1="383" y1="188" x2="407" y2="188" class="w"/>
        <text x="395" y="207" text-anchor="middle" class="sub">GND</text>
        <rect x="495" y="62" width="120" height="32" class="box"/>
        <text x="555" y="83" text-anchor="middle" class="sub">HPF_Output</text>
      </svg>`;
    } else if (cfg.schematic === "bpf_rlc") {
      const rVal = p.R || "R3 = 2.2 kΩ";
      const lVal = p.L || "L1 = 1 mH";
      const cVal = p.C || "C3 = 220 nF";
      svg = `<svg viewBox="0 0 640 235" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="640" height="235" fill="#061018" rx="8"/>
        <rect x="20" y="58" width="110" height="32" class="box"/>
        <text x="75" y="79" text-anchor="middle" class="sub">BPF_Input</text>
        <line x1="130" y1="74" x2="185" y2="74" class="w"/>
        <polyline points="185,74 195,62 209,86 223,62 237,86 251,62 265,86 275,74" class="comp"/>
        <text x="230" y="45" text-anchor="middle" class="lbl">${rVal}</text>
        <line x1="275" y1="74" x2="500" y2="74" class="w"/>
        <circle cx="340" cy="74" r="4" class="node"/>
        <circle cx="430" cy="74" r="4" class="node"/>
        <!-- Bobin L1 -->
        <line x1="340" y1="74" x2="340" y2="104" class="w"/>
        <path d="M340,104 C354,104 354,119 340,119 C354,119 354,134 340,134 C354,134 354,149 340,149 C354,149 354,164 340,164" class="accent"/>
        <text x="328" y="138" text-anchor="end" class="lbl">${lVal}</text>
        <line x1="340" y1="164" x2="340" y2="186" class="w"/>
        <!-- Kondansatör C3 -->
        <line x1="430" y1="74" x2="430" y2="126" class="w"/>
        <line x1="408" y1="126" x2="452" y2="126" class="comp"/>
        <line x1="408" y1="138" x2="452" y2="138" class="comp"/>
        <text x="460" y="137" class="lbl">${cVal}</text>
        <line x1="430" y1="138" x2="430" y2="186" class="w"/>
        <!-- Ortak GND -->
        <line x1="340" y1="186" x2="430" y2="186" class="w"/>
        <line x1="385" y1="186" x2="385" y2="198" class="w"/>
        <line x1="367" y1="198" x2="403" y2="198" class="w"/>
        <line x1="374" y1="206" x2="396" y2="206" class="w"/>
        <text x="385" y="224" text-anchor="middle" class="sub">GND</text>
        <rect x="500" y="58" width="120" height="32" class="box"/>
        <text x="560" y="79" text-anchor="middle" class="sub">BPF_Output</text>
      </svg>`;
    } else if (cfg.schematic === "envelope") {
      const rPot = p.Rpot || "R1 = 10 kΩ (pot)";
      const r2 = p.R2 || "R2 = 100 Ω";
      const c1 = p.C || "C1 = 100 nF";
      svg = `<svg viewBox="0 0 660 250" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="660" height="250" fill="#061018" rx="8"/>
        <rect x="18" y="54" width="106" height="32" class="box"/>
        <text x="71" y="75" text-anchor="middle" class="sub">Env Input</text>
        <line x1="124" y1="70" x2="190" y2="70" class="w"/>
        <!-- Diyot 1N4148 -->
        <polygon points="190,56 190,84 218,70" fill="#f59e0b" stroke="#f59e0b" stroke-width="2"/>
        <line x1="218" y1="55" x2="218" y2="85" class="accent"/>
        <text x="204" y="44" text-anchor="middle" class="lbl">D1 (1N4148)</text>
        <line x1="218" y1="70" x2="520" y2="70" class="w"/>
        <circle cx="330" cy="70" r="4" class="node"/>
        <circle cx="450" cy="70" r="4" class="node"/>
        <!-- Pot R1 + R2 -->
        <line x1="330" y1="70" x2="330" y2="92" class="w"/>
        <rect x="319" y="92" width="22" height="44" class="comp"/>
        <line x1="305" y1="124" x2="352" y2="100" class="accent"/>
        <text x="304" y="114" text-anchor="end" class="lbl">${rPot}</text>
        <line x1="330" y1="136" x2="330" y2="152" class="w"/>
        <rect x="321" y="152" width="18" height="36" class="comp"/>
        <text x="304" y="175" text-anchor="end" class="lbl">${r2}</text>
        <line x1="330" y1="188" x2="330" y2="205" class="w"/>
        <!-- C1 -->
        <line x1="450" y1="70" x2="450" y2="130" class="w"/>
        <line x1="428" y1="130" x2="472" y2="130" class="comp"/>
        <line x1="428" y1="142" x2="472" y2="142" class="comp"/>
        <text x="480" y="141" class="lbl">${c1}</text>
        <line x1="450" y1="142" x2="450" y2="205" class="w"/>
        <!-- GND -->
        <line x1="330" y1="205" x2="450" y2="205" class="w"/>
        <line x1="390" y1="205" x2="390" y2="216" class="w"/>
        <line x1="372" y1="216" x2="408" y2="216" class="w"/>
        <line x1="380" y1="224" x2="400" y2="224" class="w"/>
        <text x="390" y="241" text-anchor="middle" class="sub">GND</text>
        <rect x="520" y="54" width="118" height="32" class="box"/>
        <text x="579" y="75" text-anchor="middle" class="sub">Env Output</text>
      </svg>`;
    } else if (cfg.schematic === "fm_lpf_2nd") {
      const rPot = p.Rpot || "RV1 = 10 kΩ (pot)";
      const rEq = p.Req || "R1∥R2 = 5 kΩ";
      const c1 = p.C1 || "C1 = 100 nF";
      const c2 = p.C2 || "C2 = 100 nF";
      svg = `<svg viewBox="0 0 700 225" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="700" height="225" fill="#061018" rx="8"/>
        <rect x="14" y="60" width="96" height="32" class="box"/>
        <text x="62" y="81" text-anchor="middle" class="sub">ZCD (PA1)</text>
        <line x1="110" y1="76" x2="155" y2="76" class="w"/>
        <!-- RV1 -->
        <polyline points="155,76 164,65 176,87 188,65 200,87 212,65 224,87 232,76" class="comp"/>
        <line x1="168" y1="96" x2="220" y2="54" class="accent"/>
        <text x="193" y="44" text-anchor="middle" class="lbl">${rPot}</text>
        <line x1="232" y1="76" x2="365" y2="76" class="w"/>
        <circle cx="295" cy="76" r="4" class="node"/>
        <!-- C1 -->
        <line x1="295" y1="76" x2="295" y2="124" class="w"/>
        <line x1="275" y1="124" x2="315" y2="124" class="comp"/>
        <line x1="275" y1="135" x2="315" y2="135" class="comp"/>
        <text x="295" y="155" text-anchor="middle" class="lbl">${c1}</text>
        <line x1="295" y1="135" x2="295" y2="178" class="w"/>
        <!-- R1||R2 -->
        <polyline points="365,76 374,65 386,87 398,65 410,87 422,65 434,87 442,76" class="comp"/>
        <text x="404" y="44" text-anchor="middle" class="lbl">${rEq}</text>
        <line x1="442" y1="76" x2="575" y2="76" class="w"/>
        <circle cx="508" cy="76" r="4" class="node"/>
        <!-- C2 -->
        <line x1="508" y1="76" x2="508" y2="124" class="w"/>
        <line x1="488" y1="124" x2="528" y2="124" class="comp"/>
        <line x1="488" y1="135" x2="528" y2="135" class="comp"/>
        <text x="508" y="155" text-anchor="middle" class="lbl">${c2}</text>
        <line x1="508" y1="135" x2="508" y2="178" class="w"/>
        <!-- GND -->
        <line x1="295" y1="178" x2="508" y2="178" class="w"/>
        <line x1="402" y1="178" x2="402" y2="190" class="w"/>
        <line x1="384" y1="190" x2="420" y2="190" class="w"/>
        <line x1="391" y1="198" x2="413" y2="198" class="w"/>
        <text x="402" y="214" text-anchor="middle" class="sub">GND</text>
        <rect x="575" y="60" width="110" height="32" class="box"/>
        <text x="630" y="81" text-anchor="middle" class="sub">LPF Output</text>
      </svg>`;
    } else if (cfg.schematic === "zcd_block") {
      svg = `<svg viewBox="0 0 700 185" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="700" height="185" fill="#061018" rx="8"/>
        <text x="45" y="88" text-anchor="middle" class="lbl">FM</text>
        <text x="45" y="104" text-anchor="middle" class="sub">sinyali</text>
        <line x1="80" y1="90" x2="128" y2="90" class="w"/>
        <polygon points="128,85 138,90 128,95" fill="#94a3b8"/>

        <rect x="138" y="60" width="125" height="60" class="box"/>
        <text x="200" y="86" text-anchor="middle" class="lbl">Karşılaştırıcı</text>
        <text x="200" y="104" text-anchor="middle" class="sub">(Kare Dalga)</text>

        <line x1="263" y1="90" x2="305" y2="90" class="w"/>
        <polygon points="305,85 315,90 305,95" fill="#94a3b8"/>

        <rect x="315" y="60" width="125" height="60" class="box"/>
        <text x="377" y="86" text-anchor="middle" class="lbl">ZCD</text>
        <text x="377" y="104" text-anchor="middle" class="sub">(Sabit Darbe)</text>

        <line x1="440" y1="90" x2="482" y2="90" class="w"/>
        <polygon points="482,85 492,90 482,95" fill="#94a3b8"/>

        <rect x="492" y="60" width="110" height="60" class="box"/>
        <text x="547" y="86" text-anchor="middle" class="lbl">Harici LPF</text>
        <text x="547" y="104" text-anchor="middle" class="sub">(RC Filtre)</text>

        <line x1="602" y1="90" x2="640" y2="90" class="w"/>
        <polygon points="640,85 650,90 640,95" fill="#22c55e"/>
        <text x="673" y="86" text-anchor="middle" class="lbl">m(t)</text>
        <text x="673" y="103" text-anchor="middle" class="sub">Çıkış</text>

        <rect x="130" y="48" width="318" height="106" fill="none" stroke="#f59e0b" stroke-dasharray="6,4" stroke-width="1.5" rx="10"/>
        <text x="289" y="144" text-anchor="middle" class="sub" style="fill:#fde68a">MCU İçinde (PA15 → PA1)</text>
      </svg>`;
    }

    mount.innerHTML = svg;
  }

  function renderVisual(mount, visual) {
    mount.innerHTML = "";
    if (!visual) return;
    if (visual.kind === "scope") renderScope(mount, visual);
    else if (visual.kind === "spectrum") renderSpectrum(mount, visual);
    else if (visual.kind === "circuit") renderCircuit(mount, visual);
  }

  global.LabVisuals = { renderVisual };
})(window);
