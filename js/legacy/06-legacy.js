/* Original HZF Studio inline script; execution order preserved. */
(() => {
  const MIN_SC = 50, MAX_SC = 200, STEP = 2;

  function clampScale(v) {
    const n = Math.round(Number(v) || 100);
    return Math.max(MIN_SC, Math.min(MAX_SC, n));
  }

  // === Universal Gear Slider Engine (ONLY movable via knob or -/+ buttons) ===
  window.hzfGearSliderHTML = function(id, min, max, step, val, extraClass) {
    const mn = Number(min), mx = Number(max), st = Number(step) || 1;
    const v = Math.max(mn, Math.min(mx, Number(val)));
    const pct = mx > mn ? ((v - mn) / (mx - mn)) * 100 : 0;
    return `<div class="gsl-wrap ${extraClass || ""}" id="${id}" data-min="${mn}" data-max="${mx}" data-step="${st}" data-val="${v}"><button type="button" class="gsl-btn gsl-minus" aria-label="Decrease">−</button><div class="gsl-track"><div class="gsl-fill" style="width:${pct.toFixed(2)}%;"></div><div class="gsl-ticks"></div><div class="gsl-knob" style="left:${pct.toFixed(2)}%;"></div></div><button type="button" class="gsl-btn gsl-plus" aria-label="Increase">+</button></div>`;
  };
  window.hzfBindGearSlider = function(id, onChange) {
    const wrap = document.getElementById(id);
    if (!wrap) return;
    const mn = parseFloat(wrap.dataset.min), mx = parseFloat(wrap.dataset.max), st = parseFloat(wrap.dataset.step) || 1;
    let cur = Math.max(mn, Math.min(mx, parseFloat(wrap.dataset.val) || 0));
    const track = wrap.querySelector(".gsl-track");
    const fill = wrap.querySelector(".gsl-fill");
    const knob = wrap.querySelector(".gsl-knob");
    const btnM = wrap.querySelector(".gsl-minus");
    const btnP = wrap.querySelector(".gsl-plus");
    const snap = (v) => {
      const clamped = Math.max(mn, Math.min(mx, v));
      const stepped = mn + Math.round((clamped - mn) / st) * st;
      return Math.max(mn, Math.min(mx, Number(stepped.toFixed(4))));
    };
    const render = (v) => {
      cur = snap(v);
      wrap.dataset.val = String(cur);
      const pct = mx > mn ? ((cur - mn) / (mx - mn)) * 100 : 0;
      if (fill) fill.style.width = `${pct.toFixed(2)}%`;
      if (knob) knob.style.left = `${pct.toFixed(2)}%`;
    };
    const emit = (v, commit) => { render(v); if (typeof onChange === "function") onChange(cur, !!commit); };
    // ONLY knob drag controls the slider (track itself has pointer-events: none)
    if (knob && track) {
      let dragging = false;
      const fromX = (clientX) => {
        const rect = track.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
        return mn + ratio * (mx - mn);
      };
      knob.addEventListener("pointerdown", (ev) => {
        ev.preventDefault(); ev.stopPropagation();
        dragging = true;
        knob.setPointerCapture(ev.pointerId);
      });
      knob.addEventListener("pointermove", (ev) => {
        if (!dragging) return;
        emit(fromX(ev.clientX), false);
      });
      const done = (ev) => {
        if (!dragging) return;
        dragging = false;
        try { knob.releasePointerCapture(ev.pointerId); } catch (_) {}
        emit(cur, true);
      };
      knob.addEventListener("pointerup", done);
      knob.addEventListener("pointercancel", done);
    }
    if (btnM) btnM.addEventListener("click", () => emit(cur - st, true));
    if (btnP) btnP.addEventListener("click", () => emit(cur + st, true));
    render(cur);
  };

  // === Universal Badge Picker (A-Z, 1-9, Custom Emoji, Image) ===
  window.openUniversalBadgePicker = function(container, arr, idx, titleLabel, onDone) {
    const o = arr[idx];
    let mode = o.img ? "img" : (typeof resolveCustomEmoji === "function" && resolveCustomEmoji(o.a) ? "em" : "az");
    const draw = () => {
      const isImg = mode === "img";
      const gridHTML = isImg
        ? `<div class="rounded-xl p-3 flex flex-col items-center gap-2.5" style="background:#0F0C0D;border:1px dashed rgba(212,175,90,0.42);">
            ${o.img ? `<img src="${o.img}" class="w-16 h-16 rounded-full object-cover" style="border:2px solid #F3DA8A;">` : `<div class="w-16 h-16 rounded-full flex items-center justify-center text-[10px] font-bold uppercase" style="background:#1A1315;border:1px solid rgba(181,148,78,0.35);color:#9A9284;">No Image</div>`}
            <div class="flex gap-2 w-full">
              <button type="button" id="ubpImg" class="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:#3A050B;border:1px solid #D4AF5A;color:#F3DA8A;">${o.img ? "Replace Image" : "Upload Image"}</button>
              ${o.img ? `<button type="button" id="ubpClrImg" class="px-3 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:#1E1617;border:1px solid #A61C28;color:#FF8E99;">Remove</button>` : ""}
            </div>
          </div>`
        : mode === "em"
          ? `<div class="grid grid-cols-6 gap-1.5 max-h-44 overflow-y-auto slim-scroll">${(window.HZF_CUSTOM_EMOJIS||[]).map(em => `<button type="button" data-ubpv="${esc(em.code)}" title="${esc(em.label)}" class="emoji-tile"><img src="${hzfEmojiUrl(em.id)}" alt="${esc(em.label)}"></button>`).join("")}</div>`
          : `<div class="grid grid-cols-6 gap-1 max-h-40 overflow-y-auto slim-scroll">${(mode === "az" ? AZ : NUMS).map(v => `<button type="button" data-ubpv="${esc(v)}" class="picker-cell">${v}</button>`).join("")}</div>`;
      const topInput = isImg ? "" : `<div class="flex gap-1"><input id="ubpCustom" value="${esc(o.a??"")}" placeholder="${mode==="em"?"Type :hzf_fire: code...":"Type emoji, letter, or number"}" class="flex-1 rounded-lg px-2.5 py-1.5 text-xs font-bold outline-none" style="background:#0F0C0D;border:1px solid #D4AF5A;color:#F3DA8A;"><button type="button" id="ubpClr" class="px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase" style="background:#1E1617;border:1px solid #A61C28;color:#FF8E99;">Clear</button></div>`;
      container.innerHTML = `<div class="space-y-2 dock-pop">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-bold uppercase" style="color:#F3DA8A;">${esc(titleLabel || "Badge")}</span>
          <button type="button" id="ubpBack" class="px-2.5 py-1 rounded text-[10px] font-bold uppercase" style="background:#2A2422;color:#F3DA8A;">← Back</button>
        </div>
        <div class="flex gap-1">
          ${[["az","A–Z"],["num","1–9"],["em","Emoji"],["img","Image"]].map(([k,lbl]) => `<button type="button" data-ubpm="${k}" class="picker-tab flex-1" style="background:${mode===k?"#7A0D18":"rgba(255,255,255,0.05)"};border:1px solid ${mode===k?"#F3DA8A":"rgba(181,148,78,0.22)"};color:${mode===k?"#F3DA8A":"#9A9284"};">${lbl}</button>`).join("")}
        </div>
        ${topInput}
        ${gridHTML}
      </div>`;
      document.getElementById("ubpBack").onclick = () => { buzz(); onDone && onDone(); };
      const cus = document.getElementById("ubpCustom");
      cus && (cus.oninput = ev => { o.img = null; o.a = ev.target.value; redraw(); saveState(); });
      const clr = document.getElementById("ubpClr");
      clr && (clr.onclick = () => { buzz(); o.a = ""; o.img = null; redraw(); saveState(true); draw(); });
      const imgBtn = document.getElementById("ubpImg");
      imgBtn && (imgBtn.onclick = () => { buzz(); window._badgeTarget = { arr, i: idx, done: () => { onDone && onDone(); } }; document.getElementById("hiddenBadgeFile").click(); });
      const clrImg = document.getElementById("ubpClrImg");
      clrImg && (clrImg.onclick = () => { buzz(); o.img = null; redraw(); saveState(true); draw(); });
      container.querySelectorAll("[data-ubpm]").forEach(btn => btn.onclick = () => { buzz(5); mode = btn.dataset.ubpm; draw(); });
      container.querySelectorAll("[data-ubpv]").forEach(btn => btn.onclick = () => { buzz(6); o.img = null; o.a = btn.dataset.ubpv; redraw(); saveState(true); onDone && onDone(); });
    };
    draw();
  };

  function getSelectedTextScaleTarget() {
    if (typeof state === "undefined" || !state || !state.d || !state.selected) return null;
    const t = String(state.selected.type || "");
    const lay = (typeof getTpl === "function" && getTpl()) ? getTpl().layout : "";
    // Top-left badge & top-right page/slider button NEVER have text scale properties
    if (t === "counter") return null;
    if (t === "badge" && !["curtain_badge", "curtain_rank"].includes(lay)) return null;
    const map = {
      headline: { key: "headlineScale", label: "HEADLINE" },
      sub: { key: "subScale", label: "SMALL TEXT" },
      badge: { key: "badgeScale", label: "HERO BADGE" },
      lbl1: { key: "lbl1Scale", label: "LABEL 1" },
      lbl2: { key: "lbl2Scale", label: "LABEL 2" },
      t1: { key: "t1Scale", label: "TITLE 1" },
      t2: { key: "t2Scale", label: "TITLE 2" },
      meta: { key: "metaScale", label: "META TEXT" },
      quote: { key: "quoteScale", label: "QUOTE" },
      data: { key: "graphTextScale", label: "GRAPH TEXT" },
      psn_cards: { key: "graphTextScale", label: "CARDS TEXT" }
    };
    if (map[t]) return map[t];
    if (/^scard_(?:(L|R)_)?(\d+)$/.test(t)) return { key: "graphTextScale", label: "CARD TEXT" };
    if (/^two_col_([01])$/.test(t)) return { key: "graphTextScale", label: "COLUMN TEXT" };
    return null;
  }
  window._getSelectedTextScaleTarget = getSelectedTextScaleTarget;

  const bar = document.getElementById("gearTextScaleBar");
  const dialBtn = document.getElementById("gearDialBtn");
  const rotor = document.getElementById("gearRotor");
  const pill = document.getElementById("gearTargetPill");
  const valEl = document.getElementById("gearVal");
  const track = document.getElementById("gearTrack");
  const fill = document.getElementById("gearFill");
  const knob = document.getElementById("gearKnob");
  const btnMinus = document.getElementById("btnGearMinus");
  const btnPlus = document.getElementById("btnGearPlus");
  const btnReset = document.getElementById("btnGearReset");

  function syncGearUI() {
    if (!bar || !pill || !valEl || !fill || !knob || !track) return;
    const tgt = getSelectedTextScaleTarget();
    if (!tgt) {
      bar.classList.add("is-idle");
      pill.textContent = "TAP TEXT";
      valEl.textContent = "--";
      fill.style.width = "0%";
      knob.style.left = "0%";
      if (rotor) rotor.style.transform = "rotate(0deg)";
      track.setAttribute("aria-disabled", "true");
      return;
    }
    const cur = clampScale(state.d[tgt.key]);
    const pct = ((cur - MIN_SC) / (MAX_SC - MIN_SC)) * 100;
    const deg = -135 + (pct / 100) * 270;
    bar.classList.remove("is-idle");
    pill.textContent = tgt.label;
    valEl.textContent = `${cur}%`;
    fill.style.width = `${pct}%`;
    knob.style.left = `${pct}%`;
    if (rotor) rotor.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    track.setAttribute("aria-disabled", "false");
    track.setAttribute("aria-valuenow", String(cur));
  }
  window._syncGearTextScale = syncGearUI;

  function applyScale(nextVal, commit) {
    const tgt = getSelectedTextScaleTarget();
    if (!tgt) {
      if (typeof showToast === "function") showToast("Tap any text on the slide first");
      return;
    }
    const v = clampScale(nextVal);
    state.d[tgt.key] = v;
    syncGearUI();
    if (typeof redraw === "function") redraw();
    if (typeof saveState === "function") saveState(!!commit);
  }

  // ONLY the slide indicator knob (#gearKnob) can drag the gear text scale slider (track click disabled!)
  if (knob && track) {
    let dragging = false;
    const fromEvent = (ev) => {
      const rect = track.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / Math.max(1, rect.width)));
      const raw = MIN_SC + ratio * (MAX_SC - MIN_SC);
      return Math.round(raw / STEP) * STEP;
    };
    knob.addEventListener("pointerdown", (ev) => {
      ev.preventDefault(); ev.stopPropagation();
      if (!getSelectedTextScaleTarget()) {
        if (typeof showToast === "function") showToast("Tap any scalable text on the slide first");
        return;
      }
      dragging = true;
      knob.setPointerCapture(ev.pointerId);
    });
    knob.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      applyScale(fromEvent(ev), false);
    });
    const endDrag = (ev) => {
      if (!dragging) return;
      dragging = false;
      try { knob.releasePointerCapture(ev.pointerId); } catch (_) {}
      applyScale(fromEvent(ev), true);
    };
    knob.addEventListener("pointerup", endDrag);
    knob.addEventListener("pointercancel", endDrag);
  }

  // Rotary gear dial drag (spin left/right or up/down)
  if (dialBtn) {
    let dragging = false, startX = 0, startY = 0, startVal = 100;
    dialBtn.addEventListener("pointerdown", (ev) => {
      const tgt = getSelectedTextScaleTarget();
      if (!tgt) {
        if (typeof showToast === "function") showToast("Tap any text on the slide first");
        return;
      }
      dragging = true;
      startX = ev.clientX;
      startY = ev.clientY;
      startVal = clampScale(state.d[tgt.key]);
      dialBtn.setPointerCapture(ev.pointerId);
    });
    dialBtn.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      const dx = ev.clientX - startX;
      const dy = startY - ev.clientY;
      const delta = Math.round(((dx + dy) * 0.85) / STEP) * STEP;
      applyScale(startVal + delta, false);
    });
    const endDial = () => {
      if (!dragging) return;
      dragging = false;
      const tgt = getSelectedTextScaleTarget();
      if (tgt && typeof saveState === "function") saveState(true);
    };
    dialBtn.addEventListener("pointerup", endDial);
    dialBtn.addEventListener("pointercancel", endDial);
  }

  if (btnMinus) btnMinus.addEventListener("click", () => {
    const tgt = getSelectedTextScaleTarget();
    if (!tgt) { if (typeof showToast === "function") showToast("Tap any text on the slide first"); return; }
    applyScale(clampScale(state.d[tgt.key]) - STEP, true);
  });
  if (btnPlus) btnPlus.addEventListener("click", () => {
    const tgt = getSelectedTextScaleTarget();
    if (!tgt) { if (typeof showToast === "function") showToast("Tap any text on the slide first"); return; }
    applyScale(clampScale(state.d[tgt.key]) + STEP, true);
  });
  if (btnReset) btnReset.addEventListener("click", () => {
    const tgt = getSelectedTextScaleTarget();
    if (!tgt) { if (typeof showToast === "function") showToast("Tap any text on the slide first"); return; }
    applyScale(100, true);
    if (typeof showToast === "function") showToast(`${tgt.label} reset to 100%`);
  });

  // Auto-sync whenever user taps text, opens a template, or switches slides
  if (typeof window.renderContextDock === "function") {
    const origDock = window.renderContextDock;
    window.renderContextDock = function(...args) {
      const res = origDock.apply(this, args);
      syncGearUI();
      return res;
    };
  }
  if (typeof window.openTpl === "function") {
    const origOpen = window.openTpl;
    window.openTpl = function(...args) {
      const res = origOpen.apply(this, args);
      syncGearUI();
      return res;
    };
  }
  if (typeof window.updateSeqNav === "function") {
    const origSeq = window.updateSeqNav;
    window.updateSeqNav = function(...args) {
      const res = origSeq.apply(this, args);
      syncGearUI();
      return res;
    };
  }
  syncGearUI();
})();
