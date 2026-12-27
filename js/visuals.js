/* ============================================================================
 * Analog Haberleşme Laboratuvarı — Akademik Baskı Stili Görselleştirme Motoru
 * (Beyaz arkaplanlı Osiloskop, DSA Spektrum Analizörü ve SVG Devre Şemaları)
 * ============================================================================ */

(function (global) {
  "use strict";

  const TWO_PI = Math.PI * 2;

  // Koyu tema renklerini beyaz sınav kâğıdında yüksek kontrastlı akademik renklere çevirir
  function paperColor(col) {
    const map = {
      "#38bdf8": "#1d4ed8", // lacivert/mavi
      "#f43f5e": "#be123c", // koyu kırmızı
      "#22c55e": "#15803d", // koyu yeşil
      "#f59e0b": "#b45309", // koyu turuncu/kahve
      "#94a3b8": "#475569"  // koyu gri
    };
    return map[col] || col || "#1d4ed8";
  }

  // FM sapma fazı: sinüs mesajda β·sin(ω_m t + φ_m); kare mesajda ±Δf'nin (Δf = β·f_m) integrali
  function fmDeviationPhase(wave, beta, fm, t, phm) {
    if (wave.msg === "square") {
      const cyc = fm * t - Math.floor(fm * t);
      return TWO_PI * beta * (cyc < 0.5 ? cyc : 1 - cyc);
    }
    return beta * Math.sin(TWO_PI * fm * t + phm);
  }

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

    // 1. dereceden RC LPF'nin kare dalga girişe fiziksel kararlı-hal cevabı (Fourier tek harmonikler toplamı)
    if (type === "lpf_square") {
      const A = wave.amp || 1;
      const f = wave.freq || 4000;
      const fc = wave.fc || 4823;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        let sum = 0;
        for (let k = 1; k <= 21; k += 2) {
          const fk = k * f;
          const r = fk / fc;
          const mag = (4 * A) / (Math.PI * k * Math.sqrt(1 + r * r));
          const ph = -Math.atan(r);
          sum += mag * Math.sin(TWO_PI * fk * t + ph);
        }
        y[i] = dc + sum;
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
      const phm = wave.phaseM || 0;
      const phc = wave.phaseC || 0;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        y[i] = dc + A * Math.cos(TWO_PI * fm * t + phm) * Math.cos(TWO_PI * fc * t + phc);
      }
      return y;
    }

    if (type === "dsb_x_lo") {
      const A = wave.A || 1.5;
      const fm = wave.fm || 1000;
      const fc = wave.fc || 20000;
      const phi = wave.phi || 0;
      const phm = wave.phaseM || 0;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        y[i] = dc + A * Math.cos(TWO_PI * fm * t + phm) * Math.cos(TWO_PI * fc * t) * Math.cos(TWO_PI * fc * t + phi);
      }
      return y;
    }

    if (type === "ssb") {
      const A = wave.A || 1.5;
      const fm = wave.fm || 2000;
      const fc = wave.fc || 20000;
      const fOut = wave.sideband === "lsb" ? (fc - fm) : (fc + fm);
      const ph = wave.phase || 0;
      for (let i = 0; i < nSamples; i++) {
        y[i] = dc + A * Math.cos(TWO_PI * fOut * i * dt + ph);
      }
      return y;
    }

    if (type === "fm") {
      const Ac = wave.Ac || 1.5;
      const fm = wave.fm || 2000;
      const fc = wave.fc || 25000;
      const beta = wave.beta !== undefined ? wave.beta : 5;
      const phm = wave.phaseM || 0;
      const phc = wave.phaseC || 0;
      // f_i(t) = fc + (beta * fm) * cos(2π fm t + phm) => integral: 2π fc t + beta * sin(2π fm t + phm)
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        y[i] = dc + Ac * Math.cos(TWO_PI * fc * t + fmDeviationPhase(wave, beta, fm, t, phm) + phc);
      }
      return y;
    }

    if (type === "comparator_fm") {
      const Vhigh = wave.Vhigh || 3.3;
      const fm = wave.fm || 2000;
      const fc = wave.fc || 20000;
      const beta = wave.beta !== undefined ? wave.beta : 4;
      const phm = wave.phaseM || 0;
      const phc = wave.phaseC || 0;
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        const s = Math.cos(TWO_PI * fc * t + fmDeviationPhase(wave, beta, fm, t, phm) + phc);
        y[i] = dc + (s >= 0 ? Vhigh : 0);
      }
      return y;
    }

    if (type === "zcd_pulses") {
      const Vhigh = wave.Vhigh || 3.3;
      const fm = wave.fm || 2000;
      const fc = wave.fc || 20000;
      const beta = wave.beta !== undefined ? wave.beta : 4;
      const phm = wave.phaseM || 0;
      const phc = wave.phaseC || 0;
      const pw = (wave.pulseWidthUs || 13) * 1e-6;

      const evalCarrier = (t) => Math.cos(TWO_PI * fc * t + fmDeviationPhase(wave, beta, fm, t, phm) + phc);

      // t < 0 bölgesinden ısıtma (warm-up) ve doğrusal sıfır geçiş interpolasyonu (t=0 aktif darbesini korur)
      const warmStart = -Math.max(2 / Math.max(fc - beta * fm, 1000), 200e-6);
      const fineDt = Math.min(dt / 4, 0.2e-6);
      let tCursor = warmStart;
      let prev = evalCarrier(tCursor);
      let lastZc = -1e9;

      for (let i = 0; i < nSamples; i++) {
        const tTarget = i * dt;
        while (tCursor < tTarget) {
          const nextT = Math.min(tCursor + fineDt, tTarget);
          const cur = evalCarrier(nextT);
          if (prev < 0 && cur >= 0) {
            const frac = -prev / (cur - prev);
            lastZc = tCursor + frac * (nextT - tCursor);
          }
          prev = cur;
          tCursor = nextT;
        }
        y[i] = dc + (tTarget >= lastZc && tTarget < lastZc + pw ? Vhigh : 0);
      }
      return y;
    }

    if (type === "hpf_spikes") {
      const A = wave.amp || 1.0;
      const f = wave.freq || 2000;
      const tau = wave.tau || 33e-6;
      const T = 1 / f;
      const halfT = T / 2;
      const peak = (2 * A) / (1 + Math.exp(-halfT / tau));
      for (let i = 0; i < nSamples; i++) {
        const t = i * dt;
        const pos = t % T;
        if (pos < halfT) {
          y[i] = dc + peak * Math.exp(-pos / tau);
        } else {
          y[i] = dc - peak * Math.exp(-(pos - halfT) / tau);
        }
      }
      return y;
    }

    if (type === "envelope_sim") {
      const Ac = wave.Ac || 1.5;
      const ma = wave.ma !== undefined ? wave.ma : 0.7;
      const fm = wave.fm || 1000;
      const fc = wave.fc || 25000;
      const tau = wave.tau || 120e-6;
      const vDrop = wave.vDrop || 0;
      const sub = 8;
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

  /* ---------------------- OSİLOSKOP ÇİZİCİ (BEYAZ BASKI) ---------------------- */
  function renderScope(mount, cfg) {
    const W = 760;
    const H = 376;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = "100%";
    canvas.style.maxWidth = W + "px";
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const padL = 54, padR = 24, padT = 34, padB = 32;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xDivs = cfg.xDivs || 10;
    const yDivs = cfg.yDivs || 8;
    const pxPerDivX = plotW / xDivs;
    const pxPerDivY = plotH / yDivs;

    // Üst bilgi şeridi
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, W, 26);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 26);
    ctx.lineTo(W, 26);
    ctx.stroke();

    ctx.font = "600 11.5px ui-monospace, SFMono-Regular, Menlo, monospace";
    let hx = 12;
    const traces = cfg.traces || [];
    traces.forEach((tr) => {
      ctx.fillStyle = paperColor(tr.color);
      const txt = `${tr.label}: ${tr.vPerDivLabel || (tr.vPerDiv + " V/div")}`;
      ctx.fillText(txt, hx, 17);
      hx += ctx.measureText(txt).width + 18;
    });
    ctx.fillStyle = "#111827";
    const timeText = `Timebase: ${cfg.timePerDivLabel || ""}`;
    ctx.fillText(timeText, W - ctx.measureText(timeText).width - 12, 17);

    // Ana Izgara (10x8)
    for (let i = 0; i <= xDivs; i++) {
      const x = padL + (i / xDivs) * plotW;
      ctx.strokeStyle = i === xDivs / 2 ? "#64748b" : "#e2e8f0";
      ctx.lineWidth = i === xDivs / 2 ? 1.2 : 1;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
    }
    for (let j = 0; j <= yDivs; j++) {
      const y = padT + (j / yDivs) * plotH;
      ctx.strokeStyle = j === yDivs / 2 ? "#64748b" : "#e2e8f0";
      ctx.lineWidth = j === yDivs / 2 ? 1.2 : 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();
    }

    // Merkez eksen ve çerçeve kenarlarında 0.2 div hassas okuma çentikleri
    const midY = padT + plotH / 2;
    const midX = padL + plotW / 2;
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1;
    for (let k = 0; k <= xDivs * 5; k++) {
      const x = padL + (k / (xDivs * 5)) * plotW;
      ctx.beginPath();
      ctx.moveTo(x, midY - 3);
      ctx.lineTo(x, midY + 3);
      // Üst ve alt kenar çentikleri (kaydırılmış kanallarda da 0.2 div okumayı sağlar)
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + 3);
      ctx.moveTo(x, padT + plotH - 3);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
    }
    for (let k = 0; k <= yDivs * 5; k++) {
      const y = padT + (k / (yDivs * 5)) * plotH;
      ctx.beginPath();
      ctx.moveTo(midX - 3, y);
      ctx.lineTo(midX + 3, y);
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + 3, y);
      ctx.moveTo(padL + plotW - 3, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();
    }

    // Bölme etiketleri
    ctx.fillStyle = "#475569";
    ctx.font = "10.5px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "right";
    for (let j = 0; j <= yDivs; j++) {
      const divVal = yDivs / 2 - j;
      const y = padT + (j / yDivs) * plotH;
      const label = (divVal > 0 ? "+" : "") + divVal + "d";
      ctx.fillText(label, padL - 9, y + 3.5);
    }

    ctx.textAlign = "center";
    for (let i = 0; i <= xDivs; i++) {
      const x = padL + (i / xDivs) * plotW;
      ctx.fillText(i + " div", x, padT + plotH + 17);
    }
    ctx.textAlign = "left";

    // Kaydırılmış kanallar (posDiv !== 0) için 0V GND referans çizgisi ve sol ok işaretçisi
    traces.forEach((tr) => {
      const posDiv = tr.posDiv || 0;
      if (Math.abs(posDiv) > 0.01) {
        const y0 = midY - posDiv * pxPerDivY;
        if (y0 >= padT && y0 <= padT + plotH) {
          const col = paperColor(tr.color);
          ctx.save();
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.28;
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 4]);
          ctx.beginPath();
          ctx.moveTo(padL, y0);
          ctx.lineTo(padL + plotW, y0);
          ctx.stroke();
          ctx.restore();

          // Sol kenarda 0V ok üçgeni
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(padL, y0);
          ctx.lineTo(padL - 6, y0 - 4);
          ctx.lineTo(padL - 6, y0 + 4);
          ctx.closePath();
          ctx.fill();
        }
      }
    });

    // Dalga çizimleri (klipsli bölge)
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    const tTotal = (cfg.timePerDivSec || 100e-6) * xDivs;
    const nSamples = 2000;

    traces.forEach((tr) => {
      const samples = evalWaveSamples(tr.wave, tTotal, nSamples);
      const vPerDiv = tr.vPerDiv || 1;
      const posDiv = tr.posDiv || 0;

      ctx.strokeStyle = paperColor(tr.color);
      ctx.lineWidth = tr.lineWidth || 1.75;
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

    // İmleç (cursor) çizgileri
    if (cfg.cursors && cfg.cursors.length) {
      cfg.cursors.forEach((c) => {
        const col = paperColor(c.color || "#b45309");
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([5, 4]);
        if (c.axis === "y") {
          const y = midY - c.div * pxPerDivY;
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(padL + plotW, y);
          ctx.stroke();
        } else if (c.axis === "x") {
          const x = padL + c.div * pxPerDivX;
          ctx.beginPath();
          ctx.moveTo(x, padT);
          ctx.lineTo(x, padT + plotH);
          ctx.stroke();
        } else if (c.axis === "span") {
          const x1 = padL + c.div1 * pxPerDivX;
          const x2 = padL + c.div2 * pxPerDivX;
          const ySpan = midY - (c.yDiv !== undefined ? c.yDiv : -3.3) * pxPerDivY;
          const yTop = c.topDiv !== undefined ? (midY - c.topDiv * pxPerDivY) : (ySpan - 26);
          ctx.beginPath();
          ctx.moveTo(x1, yTop);
          ctx.lineTo(x1, ySpan + 5);
          ctx.moveTo(x2, yTop);
          ctx.lineTo(x2, ySpan + 5);
          ctx.stroke();
          ctx.setLineDash([]);

          // Yatay çift yönlü ölçüm oku
          ctx.lineWidth = 1.35;
          ctx.beginPath();
          ctx.moveTo(x1, ySpan);
          ctx.lineTo(x2, ySpan);
          ctx.stroke();

          const ah = Math.min(4.5, Math.abs(x2 - x1) / 3.5);
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(x1, ySpan);
          ctx.lineTo(x1 + ah, ySpan - 3);
          ctx.lineTo(x1 + ah, ySpan + 3);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(x2, ySpan);
          ctx.lineTo(x2 - ah, ySpan - 3);
          ctx.lineTo(x2 - ah, ySpan + 3);
          ctx.closePath();
          ctx.fill();
        }
        ctx.setLineDash([]);
      });
    }

    ctx.restore();

    // Dış çerçeve
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padL, padT, plotW, plotH);

    // İmleç etiketleri (clip dışında, çakışmasız ve beyaz arka plan kutucuklu)
    if (cfg.cursors && cfg.cursors.length) {
      ctx.font = "600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace";
      let xCursorCount = 0;
      cfg.cursors.forEach((c) => {
        if (!c.label) return;
        const col = paperColor(c.color || "#b45309");
        const tw = ctx.measureText(c.label).width;

        const drawPill = (tx, ty) => {
          const cx = Math.max(padL + 4, Math.min(padL + plotW - tw - 8, tx));
          const cy = Math.max(padT + 13, Math.min(padT + plotH - 5, ty));
          ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
          ctx.fillRect(cx - 2, cy - 10.5, tw + 4, 13.5);
          ctx.fillStyle = col;
          ctx.fillText(c.label, cx, cy);
        };

        if (c.axis === "y") {
          const y = midY - c.div * pxPerDivY;
          const ty = y - 5 < padT + 13 ? y + 13 : y - 5;
          drawPill(padL + 7, ty);
        } else if (c.axis === "x") {
          const x = padL + c.div * pxPerDivX;
          const rowOffset = (xCursorCount % 3) * 15;
          xCursorCount++;
          const tx = x + 6 + tw > padL + plotW - 4 ? x - tw - 6 : x + 6;
          drawPill(tx, padT + 15 + rowOffset);
        } else if (c.axis === "span") {
          const x1 = padL + c.div1 * pxPerDivX;
          const x2 = padL + c.div2 * pxPerDivX;
          const ySpan = midY - (c.yDiv !== undefined ? c.yDiv : -3.3) * pxPerDivY;
          const ty = ySpan + 14 > padT + plotH - 4 ? ySpan - 6 : ySpan + 13;
          drawPill((x1 + x2) / 2 - tw / 2, ty);
        }
      });
    }

    mount.appendChild(canvas);
  }

  /* ---------------------- DSA SPEKTRUM ANALİZÖRÜ (BEYAZ BASKI) ---------------------- */
  function renderSpectrum(mount, cfg) {
    const W = 760;
    const H = 334;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = "100%";
    canvas.style.maxWidth = W + "px";
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, W, 26);
    ctx.strokeStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(0, 26);
    ctx.lineTo(W, 26);
    ctx.stroke();

    ctx.font = "600 11.5px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "#111827";
    ctx.fillText(cfg.headerLeft || "NI ELVIS II DSA — Linear / RMS", 12, 17);
    if (cfg.headerRight) {
      ctx.fillStyle = "#374151";
      ctx.fillText(cfg.headerRight, W - ctx.measureText(cfg.headerRight).width - 12, 17);
    }

    const padL = 60, padR = 24, padT = 38, padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const fMin = cfg.fMin || 0;
    const fMax = cfg.fMax || 50;
    const yMax = cfg.yMax || 1.5;
    const yUnit = cfg.yUnit || "Vrms";
    const xUnit = cfg.xUnit || "kHz";

    const ySteps = cfg.ySteps || 5;
    const yDecimals = yMax < 10 ? 2 : 1;

    // Ara (yarım adım) yatay ızgara
    ctx.strokeStyle = "#f1f5f9";
    ctx.lineWidth = 1;
    for (let i = 0; i < ySteps; i++) {
      const yMid = padT + plotH - ((i + 0.5) / ySteps) * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, yMid);
      ctx.lineTo(padL + plotW, yMid);
      ctx.stroke();
    }

    ctx.font = "10.5px ui-monospace, SFMono-Regular, Menlo, monospace";
    for (let i = 0; i <= ySteps; i++) {
      const val = (yMax * i) / ySteps;
      const y = padT + plotH - (i / ySteps) * plotH;
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();

      ctx.fillStyle = "#475569";
      ctx.textAlign = "right";
      ctx.fillText(val.toFixed(yDecimals), padL - 7, y + 3.5);
    }

    const xStep = cfg.xStep || ((fMax - fMin) / 10);

    // Ara (yarım adım) dikey frekans ızgarası
    ctx.strokeStyle = "#f1f5f9";
    for (let f = fMin + xStep / 2; f < fMax - 1e-6; f += xStep) {
      const x = padL + ((f - fMin) / (fMax - fMin)) * plotW;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
    }

    ctx.textAlign = "center";
    for (let f = fMin; f <= fMax + 1e-6; f += xStep) {
      const x = padL + ((f - fMin) / (fMax - fMin)) * plotW;
      ctx.strokeStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
      ctx.fillStyle = "#475569";
      ctx.fillText(Number(f.toFixed(2)), x, padT + plotH + 15);
    }

    ctx.fillStyle = "#111827";
    ctx.font = "600 11px -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Frekans (${xUnit})`, padL + plotW / 2, H - 8);

    ctx.save();
    ctx.translate(15, padT + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(`Genlik (${yUnit})`, 0, 0);
    ctx.restore();

    const roleColors = {
      carrier: "#be123c",
      sideband: "#1d4ed8",
      message: "#15803d",
      dc: "#64748b",
      warn: "#b45309"
    };

    const peaks = cfg.peaks || [];
    peaks.forEach((p) => {
      if (p.f < fMin || p.f > fMax) return;
      const x = padL + ((p.f - fMin) / (fMax - fMin)) * plotW;
      const h = Math.min(1, p.amp / yMax) * plotH;
      const y = padT + plotH - h;
      const col = p.color ? paperColor(p.color) : (roleColors[p.role] || "#1d4ed8");

      ctx.strokeStyle = col;
      ctx.lineWidth = p.dashed ? 1.6 : 2.8;
      if (p.dashed) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(x, padT + plotH);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x, y, p.dashed ? 3 : 3.8, 0, TWO_PI);
      ctx.fill();

      if (p.label !== false) {
        const lbl = p.label || `${p.f} ${xUnit}\n${p.amp.toFixed(2)} ${yUnit}`;
        const lines = String(lbl).split("\n");
        ctx.font = "600 10px ui-monospace, monospace";
        ctx.textAlign = "center";
        const baseY = Math.max(padT + 12, y - 7 - (lines.length - 1) * 12);
        lines.forEach((ln, idx) => {
          const ly = baseY + idx * 12;
          const lw = ctx.measureText(ln).width;
          ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
          ctx.fillRect(x - lw / 2 - 2, ly - 9.5, lw + 4, 11.5);
          ctx.fillStyle = col;
          ctx.fillText(ln, x, ly);
        });
      }
    });

    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padL, padT, plotW, plotH);

    mount.appendChild(canvas);
  }

  /* ---------------------- SVG DEVRE ŞEMASI (BEYAZ BASKI) ---------------------- */
  function renderCircuit(mount, cfg) {
    const p = cfg.params || {};
    let svg = "";

    const baseStyle = `
      <style>
        .w { stroke: #111827; stroke-width: 1.9; fill: none; stroke-linecap: round; stroke-linejoin: round; }
        .comp { stroke: #1d4ed8; stroke-width: 2.1; fill: none; stroke-linecap: round; stroke-linejoin: round; }
        .accent { stroke: #be123c; stroke-width: 2.1; fill: none; }
        .box { fill: #f8fafc; stroke: #111827; stroke-width: 1.6; rx: 4; }
        .lbl { fill: #111827; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; font-weight: 600; }
        .sub { fill: #1e293b; font-family: -apple-system, sans-serif; font-size: 11.5px; font-weight: 600; }
        .node { fill: #111827; }
      </style>
    `;

    if (cfg.schematic === "lpf_rc") {
      const rVal = p.R || "R1 = 2.2 kΩ";
      const cVal = p.C || "C1 = 15 nF";
      const inLbl = p.inLabel || "LPF_Input";
      const outLbl = p.outLabel || "LPF_Output";
      const isPot = !!p.pot;
      svg = `<svg viewBox="0 0 640 215" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="640" height="215" fill="#ffffff"/>
        <rect x="24" y="60" width="110" height="32" class="box"/>
        <text x="79" y="81" text-anchor="middle" class="sub">${inLbl}</text>
        <line x1="134" y1="76" x2="210" y2="76" class="w"/>
        <polyline points="210,76 220,64 234,88 248,64 262,88 276,64 290,88 300,76" class="comp"/>
        ${isPot ? `<line x1="224" y1="98" x2="288" y2="52" class="accent"/><polygon points="292,49 282,51 288,59" fill="#be123c"/>` : ""}
        <text x="255" y="44" text-anchor="middle" class="lbl">${rVal}</text>
        <line x1="300" y1="76" x2="495" y2="76" class="w"/>
        <circle cx="395" cy="76" r="3.5" class="node"/>
        <line x1="395" y1="76" x2="395" y2="120" class="w"/>
        <line x1="373" y1="120" x2="417" y2="120" class="comp"/>
        <line x1="373" y1="132" x2="417" y2="132" class="comp"/>
        <text x="426" y="131" class="lbl">${cVal}</text>
        <line x1="395" y1="132" x2="395" y2="172" class="w"/>
        <line x1="377" y1="172" x2="413" y2="172" class="w"/>
        <line x1="383" y1="180" x2="407" y2="180" class="w"/>
        <line x1="390" y1="188" x2="400" y2="188" class="w"/>
        <text x="395" y="205" text-anchor="middle" class="sub">GND</text>
        <rect x="495" y="60" width="120" height="32" class="box"/>
        <text x="555" y="81" text-anchor="middle" class="sub">${outLbl}</text>
      </svg>`;
    } else if (cfg.schematic === "hpf_rc") {
      const cVal = p.C || "C2 = 15 nF";
      const rVal = p.R || "R2 = 2.2 kΩ";
      svg = `<svg viewBox="0 0 640 215" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="640" height="215" fill="#ffffff"/>
        <rect x="24" y="60" width="110" height="32" class="box"/>
        <text x="79" y="81" text-anchor="middle" class="sub">HPF_Input</text>
        <line x1="134" y1="76" x2="242" y2="76" class="w"/>
        <line x1="242" y1="54" x2="242" y2="98" class="comp"/>
        <line x1="256" y1="54" x2="256" y2="98" class="comp"/>
        <text x="249" y="42" text-anchor="middle" class="lbl">${cVal}</text>
        <line x1="256" y1="76" x2="495" y2="76" class="w"/>
        <circle cx="395" cy="76" r="3.5" class="node"/>
        <line x1="395" y1="76" x2="395" y2="100" class="w"/>
        <polyline points="395,100 383,108 407,118 383,128 407,138 383,148 407,158 395,166" class="comp"/>
        <text x="422" y="138" class="lbl">${rVal}</text>
        <line x1="395" y1="166" x2="395" y2="178" class="w"/>
        <line x1="377" y1="178" x2="413" y2="178" class="w"/>
        <line x1="383" y1="186" x2="407" y2="186" class="w"/>
        <text x="395" y="205" text-anchor="middle" class="sub">GND</text>
        <rect x="495" y="60" width="120" height="32" class="box"/>
        <text x="555" y="81" text-anchor="middle" class="sub">HPF_Output</text>
      </svg>`;
    } else if (cfg.schematic === "bpf_rlc") {
      const rVal = p.R || "R3 = 2.2 kΩ";
      const lVal = p.L || "L1 = 1 mH";
      const cVal = p.C || "C3 = 220 nF";
      svg = `<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="640" height="230" fill="#ffffff"/>
        <rect x="20" y="56" width="110" height="32" class="box"/>
        <text x="75" y="77" text-anchor="middle" class="sub">BPF_Input</text>
        <line x1="130" y1="72" x2="185" y2="72" class="w"/>
        <polyline points="185,72 195,60 209,84 223,60 237,84 251,60 265,84 275,72" class="comp"/>
        <text x="230" y="43" text-anchor="middle" class="lbl">${rVal}</text>
        <line x1="275" y1="72" x2="500" y2="72" class="w"/>
        <circle cx="340" cy="72" r="3.5" class="node"/>
        <circle cx="430" cy="72" r="3.5" class="node"/>
        <line x1="340" y1="72" x2="340" y2="102" class="w"/>
        <path d="M340,102 C354,102 354,117 340,117 C354,117 354,132 340,132 C354,132 354,147 340,147 C354,147 354,162 340,162" class="accent"/>
        <text x="328" y="136" text-anchor="end" class="lbl">${lVal}</text>
        <line x1="340" y1="162" x2="340" y2="184" class="w"/>
        <line x1="430" y1="72" x2="430" y2="124" class="w"/>
        <line x1="408" y1="124" x2="452" y2="124" class="comp"/>
        <line x1="408" y1="136" x2="452" y2="136" class="comp"/>
        <text x="460" y="135" class="lbl">${cVal}</text>
        <line x1="430" y1="136" x2="430" y2="184" class="w"/>
        <line x1="340" y1="184" x2="430" y2="184" class="w"/>
        <line x1="385" y1="184" x2="385" y2="196" class="w"/>
        <line x1="367" y1="196" x2="403" y2="196" class="w"/>
        <line x1="374" y1="204" x2="396" y2="204" class="w"/>
        <text x="385" y="222" text-anchor="middle" class="sub">GND</text>
        <rect x="500" y="56" width="120" height="32" class="box"/>
        <text x="560" y="77" text-anchor="middle" class="sub">BPF_Output</text>
      </svg>`;
    } else if (cfg.schematic === "envelope") {
      const rPot = p.Rpot || "R1 = 10 kΩ (pot)";
      const r2 = p.R2 || "R2 = 100 Ω";
      const c1 = p.C || "C1 = 100 nF";
      svg = `<svg viewBox="0 0 660 245" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="660" height="245" fill="#ffffff"/>
        <rect x="18" y="52" width="106" height="32" class="box"/>
        <text x="71" y="73" text-anchor="middle" class="sub">Env Input</text>
        <line x1="124" y1="68" x2="190" y2="68" class="w"/>
        <polygon points="190,54 190,82 218,68" fill="#be123c" stroke="#be123c" stroke-width="1.8"/>
        <line x1="218" y1="53" x2="218" y2="83" class="accent"/>
        <text x="204" y="42" text-anchor="middle" class="lbl">D1 (1N4148)</text>
        <line x1="218" y1="68" x2="520" y2="68" class="w"/>
        <circle cx="330" cy="68" r="3.5" class="node"/>
        <circle cx="450" cy="68" r="3.5" class="node"/>
        <line x1="330" y1="68" x2="330" y2="90" class="w"/>
        <rect x="319" y="90" width="22" height="44" class="comp"/>
        <line x1="305" y1="122" x2="352" y2="98" class="accent"/>
        <text x="304" y="112" text-anchor="end" class="lbl">${rPot}</text>
        <line x1="330" y1="134" x2="330" y2="150" class="w"/>
        <rect x="321" y="150" width="18" height="36" class="comp"/>
        <text x="304" y="173" text-anchor="end" class="lbl">${r2}</text>
        <line x1="330" y1="186" x2="330" y2="203" class="w"/>
        <line x1="450" y1="68" x2="450" y2="128" class="w"/>
        <line x1="428" y1="128" x2="472" y2="128" class="comp"/>
        <line x1="428" y1="140" x2="472" y2="140" class="comp"/>
        <text x="480" y="139" class="lbl">${c1}</text>
        <line x1="450" y1="140" x2="450" y2="203" class="w"/>
        <line x1="330" y1="203" x2="450" y2="203" class="w"/>
        <line x1="390" y1="203" x2="390" y2="214" class="w"/>
        <line x1="372" y1="214" x2="408" y2="214" class="w"/>
        <line x1="380" y1="222" x2="400" y2="222" class="w"/>
        <text x="390" y="238" text-anchor="middle" class="sub">GND</text>
        <rect x="520" y="52" width="118" height="32" class="box"/>
        <text x="579" y="73" text-anchor="middle" class="sub">Env Output</text>
      </svg>`;
    } else if (cfg.schematic === "fm_lpf_2nd") {
      const rPot = p.Rpot || "RV1 = 10 kΩ (pot)";
      const rEq = p.Req || "R1∥R2 = 5 kΩ";
      const c1 = p.C1 || "C1 = 100 nF";
      const c2 = p.C2 || "C2 = 100 nF";
      svg = `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="720" height="220" fill="#ffffff"/>
        <rect x="14" y="58" width="96" height="32" class="box"/>
        <text x="62" y="79" text-anchor="middle" class="sub">ZCD (PA1)</text>
        <line x1="110" y1="74" x2="150" y2="74" class="w"/>
        <polyline points="150,74 159,63 171,85 183,63 195,85 207,63 219,85 227,74" class="comp"/>
        <line x1="163" y1="94" x2="215" y2="52" class="accent"/>
        <text x="188" y="42" text-anchor="middle" class="lbl">${rPot}</text>
        <line x1="227" y1="74" x2="360" y2="74" class="w"/>
        <circle cx="275" cy="74" r="3.5" class="node"/>
        <line x1="275" y1="74" x2="275" y2="122" class="w"/>
        <line x1="255" y1="122" x2="295" y2="122" class="comp"/>
        <line x1="255" y1="133" x2="295" y2="133" class="comp"/>
        <text x="302" y="132" class="lbl">${c1}</text>
        <line x1="275" y1="133" x2="275" y2="176" class="w"/>
        <polyline points="360,74 369,63 381,85 393,63 405,85 417,63 429,85 437,74" class="comp"/>
        <text x="399" y="42" text-anchor="middle" class="lbl">${rEq}</text>
        <line x1="437" y1="74" x2="592" y2="74" class="w"/>
        <circle cx="486" cy="74" r="3.5" class="node"/>
        <line x1="486" y1="74" x2="486" y2="122" class="w"/>
        <line x1="466" y1="122" x2="506" y2="122" class="comp"/>
        <line x1="466" y1="133" x2="506" y2="133" class="comp"/>
        <text x="513" y="132" class="lbl">${c2}</text>
        <line x1="486" y1="133" x2="486" y2="176" class="w"/>
        <line x1="275" y1="176" x2="486" y2="176" class="w"/>
        <line x1="380" y1="176" x2="380" y2="188" class="w"/>
        <line x1="362" y1="188" x2="398" y2="188" class="w"/>
        <line x1="369" y1="196" x2="391" y2="196" class="w"/>
        <text x="380" y="212" text-anchor="middle" class="sub">GND</text>
        <rect x="592" y="58" width="112" height="32" class="box"/>
        <text x="648" y="79" text-anchor="middle" class="sub">LPF Output</text>
      </svg>`;
    } else if (cfg.schematic === "zcd_block") {
      svg = `<svg viewBox="0 0 700 175" xmlns="http://www.w3.org/2000/svg">${baseStyle}
        <rect width="700" height="175" fill="#ffffff"/>
        <text x="45" y="83" text-anchor="middle" class="lbl">FM</text>
        <text x="45" y="99" text-anchor="middle" class="sub">sinyali</text>
        <line x1="80" y1="85" x2="128" y2="85" class="w"/>
        <polygon points="128,80 138,85 128,90" fill="#111827"/>

        <rect x="138" y="55" width="125" height="60" class="box"/>
        <text x="200" y="81" text-anchor="middle" class="lbl">Karşılaştırıcı</text>
        <text x="200" y="99" text-anchor="middle" class="sub">(Kare Dalga)</text>

        <line x1="263" y1="85" x2="305" y2="85" class="w"/>
        <polygon points="305,80 315,85 305,90" fill="#111827"/>

        <rect x="315" y="55" width="125" height="60" class="box"/>
        <text x="377" y="81" text-anchor="middle" class="lbl">ZCD</text>
        <text x="377" y="99" text-anchor="middle" class="sub">(Sabit Darbe)</text>

        <line x1="440" y1="85" x2="482" y2="85" class="w"/>
        <polygon points="482,80 492,85 482,90" fill="#111827"/>

        <rect x="492" y="55" width="110" height="60" class="box"/>
        <text x="547" y="81" text-anchor="middle" class="lbl">Harici LPF</text>
        <text x="547" y="99" text-anchor="middle" class="sub">(RC Filtre)</text>

        <line x1="602" y1="85" x2="640" y2="85" class="w"/>
        <polygon points="640,80 650,85 640,90" fill="#111827"/>
        <text x="673" y="81" text-anchor="middle" class="lbl">m(t)</text>
        <text x="673" y="98" text-anchor="middle" class="sub">Çıkış</text>

        <rect x="130" y="43" width="318" height="106" fill="none" stroke="#be123c" stroke-dasharray="6,4" stroke-width="1.4" rx="6"/>
        <text x="289" y="139" text-anchor="middle" class="sub" style="fill:#be123c">MCU İçinde (PA15 → PA1)</text>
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
