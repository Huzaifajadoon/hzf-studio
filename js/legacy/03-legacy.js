/* Original HZF Studio inline script; execution order preserved. */
(() => {
  // 1. Replace wrong pencil icon on Fit/Reset button with Fit/Reset icon
  const fitBtn = document.getElementById("btnFloatFit");
  if (fitBtn) {
    fitBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
  }

  // 2. Ensure thumbnails & canvas repaint after web fonts finish loading
  const repaintAll = () => {
    if (typeof state === "undefined") return;
    if ((state.view === "home" || state.view === "library") && typeof paintMiniPreviews === "function") paintMiniPreviews(true);
    if (state.view === "editor" && typeof redraw === "function") redraw();
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(repaintAll);

  // 3. Mouse-wheel zoom on PC canvas
  const cv = document.getElementById("previewCanvas");
  if (cv) {
    cv.addEventListener("wheel", (e) => {
      if (state.view !== "editor") return;
      const s = state.d.slots[state.activeSlot];
      if (!s || !s.img) return;
      e.preventDefault();
      s.zoom = Math.max(0.5, Math.min(4, +(s.zoom + (e.deltaY < 0 ? 0.08 : -0.08)).toFixed(3)));
      const sl = document.getElementById("slZ"), v = document.getElementById("vZ");
      if (sl) sl.value = s.zoom;
      if (v) v.textContent = `${Math.round(s.zoom * 100)}%`;
      redraw(); saveState();
    }, { passive: false });
  }

  // 4. Keyboard shortcuts: Shift+Arrow nudge (Alt=1px), +/- zoom, R reset, L lock
  document.addEventListener("keydown", (e) => {
    if (state.view !== "editor" || ["INPUT", "TEXTAREA", "SELECT"].includes((e.target && e.target.tagName) || "")) return;
    const s = state.d.slots[state.activeSlot];
    if (!s || !s.img) return;
    if (e.shiftKey && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      const d = e.altKey ? 1 : 10;
      if (e.key === "ArrowLeft") s.x -= d;
      if (e.key === "ArrowRight") s.x += d;
      if (e.key === "ArrowUp") s.y -= d;
      if (e.key === "ArrowDown") s.y += d;
      renderContextDock(); redraw(); saveState(true);
    } else if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      s.zoom = Math.min(4, +(s.zoom + 0.05).toFixed(2));
      renderContextDock(); redraw(); saveState(true);
    } else if (e.key === "-") {
      e.preventDefault();
      s.zoom = Math.max(0.5, +(s.zoom - 0.05).toFixed(2));
      renderContextDock(); redraw(); saveState(true);
    } else if (e.key.toLowerCase() === "r") {
      s.zoom = 1; s.x = 0; s.y = 0; s.cropL = s.cropR = s.cropT = s.cropB = 0;
      renderContextDock(); redraw(); saveState(true); showToast("Photo reset");
    } else if (e.key.toLowerCase() === "l") {
      s.locked = !s.locked;
      redraw(); showToast(s.locked ? "Photo locked" : "Photo unlocked");
    }
  });
})();
