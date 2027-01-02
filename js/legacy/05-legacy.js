/* Original HZF Studio inline script; execution order preserved. */
(() => {
  window._imPlaying = false;
  let rafId = null, startMs = 0;

  const baseCv = document.createElement("canvas"); baseCv.width = 1080; baseCv.height = 1350;
  const baseCtx = baseCv.getContext("2d");
  const animCv = document.createElement("canvas"); animCv.width = 1080; animCv.height = 1350;
  const animCtx = animCv.getContext("2d");

  function getActiveTpl() {
    return (typeof state !== "undefined" && "outro" === state.section && "movies" === state.niche)
      ? { sec: "outro", layout: "outro" }
      : (typeof getTpl === "function" ? getTpl() : null);
  }
  function hitKey(h) { return h.type === "slot" ? `slot_${h.slotIndex ?? 0}` : String(h.type || ""); }
  function mapMotionEffect(name) {
    const v = String(name || "").toLowerCase();
    if (!v || v === "none" || v === "off") return "none";
    if (["rise_fade", "fade_up", "slide_up", "bar_grow", "grow_count"].includes(v)) return "slide_up";
    if (["wipe_reveal", "slide_left", "stagger_fade"].includes(v)) return "slide_left";
    if (["pop_fade", "count_pop", "zoom_in"].includes(v)) return "zoom_in";
    if (["soft_fade", "soft_reveal", "fade_in"].includes(v)) return "fade_in";
    if (v === "float") return "float";
    return "slide_up";
  }
  function getEffectiveMotion(data, regions) {
    const im = (data && typeof data.itemMotion === "object" && data.itemMotion) ? data.itemMotion : {};
    const gm = (data && typeof data.motion === "object" && data.motion) ? data.motion : null;
    const out = Object.assign({}, im);
    if (gm && gm.enabled) {
      const stagger = Math.max(0, Math.min(1.5, Number(gm.stagger) || 0.12));
      const baseDur = Math.max(0.2, Math.min(5, Number(gm.introDur) || 0.9));
      const easing = gm.easing || "easeOutCubic";
      let idx = 0;
      (regions || []).forEach(h => {
        const k = hitKey(h);
        if (h.type === "slot" || /^slot_?\d+$/i.test(k) || k === "counter" || k === "badge") return;
        if (out[k] && typeof out[k] === "object") return;
        const isText = ["headline", "sub", "quote", "meta", "lbl1", "lbl2", "t1", "t2"].includes(k);
        const isData = ["chart", "bars", "table", "kpi", "trend", "donut", "scorecard", "habit"].some(t => k.includes(t));
        const rawEff = isText ? gm.textAnim : (isData ? gm.dataAnim : gm.cardAnim);
        const eff = mapMotionEffect(rawEff);
        if (eff === "none") return;
        out[k] = { enabled: true, effect: eff, delay: idx * stagger, duration: baseDur, intensity: 10, easing };
        idx++;
      });
    }
    return out;
  }
  function totalClipDur(im, gm) {
    let maxD = (gm && gm.enabled && Number(gm.duration) > 0) ? Number(gm.duration) : 2.0;
    Object.values(im || {}).forEach(c => {
      if (c && c.enabled) maxD = Math.max(maxD, (Number(c.delay) || 0) + (Number(c.duration) || 0.9) + 0.5);
    });
    return Math.min(20, Math.max(0.5, maxD));
  }
  function drawPerItemFrame(targetCtx, tpl, data, tSec, isExport) {
    const rawIm = (data && typeof data.itemMotion === "object" && data.itemMotion) ? data.itemMotion : {};
    const gm = (data && typeof data.motion === "object" && data.motion) ? data.motion : null;
    const anyOn = Boolean((gm && gm.enabled) || Object.values(rawIm).some(c => c && c.enabled));
    if (!anyOn) {
      window._M_STATE = null;
      renderTemplate(targetCtx, tpl, data, false, isExport);
      return;
    }

    // 1) Render NORMAL fixed slide + capture exact HIT_REGIONS of every selectable item
    window._M_STATE = null;
    const savedHits = (typeof HIT_REGIONS !== "undefined") ? HIT_REGIONS.slice() : [];
    baseCtx.clearRect(0, 0, 1080, 1350);
    renderTemplate(baseCtx, tpl, data, false, false);
    const regions = (typeof HIT_REGIONS !== "undefined") ? HIT_REGIONS.slice() : [];
    if (typeof HIT_REGIONS !== "undefined") HIT_REGIONS = savedHits;

    // 2) Draw FULL fixed slide untouched onto targetCtx
    targetCtx.clearRect(0, 0, 1080, 1350);
    targetCtx.drawImage(baseCv, 0, 0);

    // Merge global state.d.motion with per-item overrides (never touches photo slots)
    const im = getEffectiveMotion(data, regions);

    // 3) Re-render slot-internal animations (ONLY for slots with explicit manual itemMotion)
    window._M_STATE = { active: true, tSec, itemMotion: rawIm };
    animCtx.clearRect(0, 0, 1080, 1350);
    renderTemplate(animCtx, tpl, data, false, isExport);
    window._M_STATE = null;

    // 4) Animate enabled items — curtains, background, top bar & unselected elements stay FIXED!
    const doneKeys = new Set();
    regions.forEach(h => {
      const k = hitKey(h);
      const cfg = im[k];
      if (!cfg || !cfg.enabled || doneKeys.has(k)) return;
      doneKeys.add(k);

      const x = Math.max(0, Math.floor(h.x));
      const y = Math.max(0, Math.floor(h.y));
      const w = Math.max(2, Math.min(1080 - x, Math.ceil(h.w)));
      const hh = Math.max(2, Math.min(1350 - y, Math.ceil(h.h)));
      const cx = x + w / 2, cy = y + hh / 2;

      const dly = Math.max(0, Number(cfg.delay) || 0);
      const dur = Math.max(0.2, Number(cfg.duration) || 0.9);
      const timing = window.HZFMotionEngine
        ? window.HZFMotionEngine.progressAt(tSec, dly, dur, cfg.easing || "easeOutCubic")
        : { raw: Math.max(0, Math.min(1, (tSec - dly) / dur)), eased: 1 - Math.pow(1 - Math.max(0, Math.min(1, (tSec - dly) / dur)), 3) };
      const raw = timing.raw;
      const p = timing.eased;
      const eff = cfg.effect || "slide_up";
      const amt = Math.max(0, Math.min(30, Number(cfg.intensity) || 10));

      // Slot photo motion (ken burns / pan / float) already clipped cleanly inside its own border!
      if (h.type === "slot" && ["ken_burns_in", "ken_burns_out", "pan_left", "pan_right", "float"].includes(eff)) {
        targetCtx.save();
        targetCtx.beginPath(); targetCtx.rect(x, y, w, hh); targetCtx.clip();
        targetCtx.drawImage(animCv, x, y, w, hh, x, y, w, hh);
        targetCtx.restore();
        return;
      }

      // Erase ONLY that single selected item's original pixels with the local dark stage color
      targetCtx.save();
      targetCtx.fillStyle = "#100C0D";
      targetCtx.fillRect(x, y, w, hh);
      targetCtx.restore();

      // Re-stamp ONLY that item with its own motion transform!
      let tx = 0, ty = 0, sc = 1, al = 1;
      if (eff === "fade_in") al = p;
      else if (eff === "slide_up") { al = p; ty = (1 - p) * (amt * 5); }
      else if (eff === "slide_left") { al = p; tx = (1 - p) * (amt * 6); }
      else if (eff === "zoom_in") { al = p; sc = 0.85 + 0.15 * p; }
      else if (eff === "float") { ty = Math.sin(raw * Math.PI * 2) * (amt * 1.4); }

      targetCtx.save();
      targetCtx.beginPath(); targetCtx.rect(Math.max(0, x - 60), Math.max(0, y - 60), Math.min(1080, w + 120), Math.min(1350, hh + 120)); targetCtx.clip();
      targetCtx.globalAlpha = al;
      targetCtx.translate(cx + tx, cy + ty);
      targetCtx.scale(sc, sc);
      targetCtx.drawImage(baseCv, x, y, w, hh, -w / 2, -hh / 2, w, hh);
      targetCtx.restore();
    });
  }

  function stopPreview() {
    window._imPlaying = false;
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    const b = document.getElementById("btnImPlay"); if (b) b.textContent = "▶ Preview";
    if (typeof redraw === "function") redraw();
  }

  window._toggleItemMotionPreview = () => {
    if (window._imPlaying) { stopPreview(); return; }
    const tpl = getActiveTpl();
    const cv = document.getElementById("previewCanvas");
    if (!tpl || !cv) return;
    window._imPlaying = true;
    startMs = performance.now();
    const b = document.getElementById("btnImPlay"); if (b) b.textContent = "⏸ Stop";
    const step = (now) => {
      if (!window._imPlaying) return;
      const gm = state.d.motion;
      const dur = totalClipDur(state.d.itemMotion, gm);
      const elapsed = (now - startMs) / 1000;
      const shouldLoop = !(gm && gm.loop === false);
      const tSec = shouldLoop ? (elapsed % dur) : Math.min(dur, elapsed);
      drawPerItemFrame(cv.getContext("2d"), tpl, state.d, tSec, false);
      if (!shouldLoop && elapsed >= dur) { stopPreview(); return; }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  };

  window._exportItemMotionVideo = async (statusEl) => {
    const tpl = getActiveTpl();
    if (!tpl || typeof state === "undefined") return;
    stopPreview();
    const dur = totalClipDur(state.d.itemMotion, state.d.motion);
    const fps = Math.max(15, Math.min(60, Number(state.d.motion && state.d.motion.fps) || 30));
    const totalFrames = Math.round(dur * fps);
    try { document.fonts && await document.fonts.ready; } catch (_) {}
    const outCv = document.createElement("canvas"); outCv.width = 1080; outCv.height = 1350;
    const outCtx = outCv.getContext("2d");
    const mimes = ["video/mp4;codecs=avc1.42E01E", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
    const mime = mimes.find(c => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(c)) || "";
    if (!mime) { if (statusEl) statusEl.textContent = "Browser cannot record video."; return; }
    const ext = mime.includes("mp4") ? "mp4" : "webm";
    const rec = new MediaRecorder(outCv.captureStream(fps), { mimeType: mime, videoBitsPerSecond: 6000000 });
    const chunks = [];
    rec.ondataavailable = ev => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
    const done = new Promise(r => { rec.onstop = r; });
    rec.start();
    for (let f = 0; f <= totalFrames; f++) {
      const tSec = (f / totalFrames) * dur;
      drawPerItemFrame(outCtx, tpl, state.d, tSec, true);
      if (statusEl) statusEl.textContent = `Rendering ${Math.round((f / totalFrames) * 100)}% (${ext.toUpperCase()})`;
      await new Promise(r => setTimeout(r, 1000 / fps));
    }
    rec.stop(); await done;
    const blob = new Blob(chunks, { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `HZF_${state.niche}_${state.section}_motion.${ext}`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    if (statusEl) statusEl.textContent = `Saved ${ext.toUpperCase()} (${(blob.size/1024/1024).toFixed(1)} MB)`;
  };
})();
