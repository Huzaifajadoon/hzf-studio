/* Original HZF Studio inline script; execution order preserved. */
(() => {
  const fab = document.getElementById("jadoonAiFab");
  const nag = document.getElementById("jaiNagBubble");
  const panel = document.getElementById("jadoonAiPanel");
  const powerBtn = document.getElementById("jadoonAiPower");
  const closeBtn = document.getElementById("jadoonAiClose");
  const clearBtn = document.getElementById("jadoonAiClear");
  const applyBtn = document.getElementById("jadoonAiApply");
  const inputEl = document.getElementById("jadoonAiInput");
  const statusEl = document.getElementById("jadoonAiStatus");
  const progFill = document.getElementById("jadoonAiProgFill");
  const progPct = document.getElementById("jadoonAiProgPct");
  const guideBtn = document.getElementById("jadoonAiGuideBtn");
  const guideBox = document.getElementById("jadoonAiGuide");
  const guideBody = document.getElementById("jadoonAiGuideBody");
  const copyAllBtn = document.getElementById("jaiCopyAllBtn");

  const JAI_COMMANDS = [
    ["Template & Slider Button", [
      ["Template: #27", "Opens slide design #01 to #80 automatically from any screen."],
      ["Page: 2/6", "Moves the top gold progress bar slider to slide 2 of 6."],
      ["Page Button: 2", "Sets custom number, letter, or emoji inside the top-right slider button (no scale)."]
    ]],
    ["Text & Layout Controls", [
      ["Headline Text: YOUR TITLE (64px, Center)", "Changes main headline text, size (32-130px), and alignment (Left/Center/Right/Auto)."],
      ["Small Text: Short note here (28px, Left)", "Changes small sub-text, size (16-64px), and alignment (uncapped scaling)."],
      ["Badge: CINEMA", "Changes top-left badge text (fixed scale everywhere) or hero drop badge on #07/#08."],
      ["Badge Y: 916", "Moves the hero drop badge up/down on #07."],
      ["Badge Opacity: 80", "Sets hero rank number opacity (0-100%) on #08."],
      ["Meta: SOURCE: DATA", "Changes meta note line (also edits text under #28 vertical bar graph & #55 Recommended pill)."],
      ["Recommended: BEST PICK", "Changes the gold pill text on #55 Plan A/B/C middle card."],
      ["Quote: Your line here", "Changes quote text."],
      ["Quote Style: bar", "Switches #21 Editorial Quote between bar and hero style."],
      ["Quote Align: center", "Sets quote text alignment (auto, left, center, right)."],
      ["Label 1: SIDE A", "Changes Label 1 / Left Pill / Month name on #79."],
      ["Label 2: SIDE B", "Changes Label 2 / Right Pill."],
      ["Title 1: OPTION A", "Changes Title 1 / Option A."],
      ["Title 2: OPTION B", "Changes Title 2 / Option B."]
    ]],
    ["Text Scale Controls (Gear Dial 50%–200%)", [
      ["Headline Scale: 120%", "Scales ONLY Headline text (50-200%, no max cap in layouts)."],
      ["Small Text Scale: 110%", "Scales ONLY Small Text (50-200%, no max cap in layouts)."],
      ["Label 1 Scale: 100%", "Scales ONLY Label 1 text."],
      ["Label 2 Scale: 100%", "Scales ONLY Label 2 text."],
      ["Title 1 Scale: 100%", "Scales ONLY Title 1 text."],
      ["Title 2 Scale: 100%", "Scales ONLY Title 2 text."],
      ["Meta Scale: 100%", "Scales ONLY Meta / #28 under-graph text."],
      ["Quote Scale: 100%", "Scales ONLY Quote text."],
      ["Graph Text Scale: 100%", "Scales ONLY graph, bar, donut, and card text."],
      ["Text Scale: 125%", "Scales ONLY whichever scalable text is currently selected on the slide."]
    ]],
    ["Cards, Graphs, Tables & KPIs", [
      ["Card 1: 01 | TITLE | Description", "Sets Card 1..6 fields (Field 1 | Field 2 | Field 3). #40 shows Field 3, #44 supports up to 6 cards."],
      ["Box 1: LABEL | 42K | +18%", "Sets KPI Box 1..3 on #32 (Label | Value | Change)."],
      ["Bar Icons: ON", "Turns left badge icons ON or OFF on #27 Horizontal Bars."],
      ["Bar 1: A | LABEL | 65", "Sets Bar 1..7 on #27/#28/#30 (Icon | Label | Value). #27 shows value only (no %)."],
      ["Cols: COL A | COL B | COL C", "Sets column headers on #31 Data Matrix."],
      ["Row 1: Val 1 | Val 2 | Val 3", "Sets table Row 1..6 on #31 Data Matrix."],
      ["Graph Shadow: ON", "Turns subtle graph text shadow ON or OFF."]
    ]],
    ["App Sliders & Manual Controls", [
      ["Gear Knob Drag / − / +", "All sliders (Text Scale, Zoom, Crop, Move X/Y, Red Tint, Badge Y/Opacity, Quote Icon, Progress Bar) move ONLY via the indicator knob or −/+ buttons."],
      ["#79 Habit Streak Days", "Tap any day tile to cycle Empty → Yellow → Red. Legend shows Yellow & Red only."]
    ]],
    ["Trend, Habit, Frame & Toggles", [
      ["Trend Name 1: REVENUE | Trend Name 2: COST", "Sets dual trend line legend names on chart_trend."],
      ["Trend Labels: Q1 | Q2 | Q3 | Q4", "Sets X-axis labels on chart_trend."],
      ["Trend Series 1: 42 | 58 | 71 | 86", "Sets Series A (Gold) values on chart_trend."],
      ["Trend Series 2: 30 | 45 | 55 | 62", "Sets Series B (Red) values on chart_trend."],
      ["Habit: 1=1, 2=2, 3=0", "Sets individual habit days (0=Empty, 1=Yellow, 2=Red) without wiping others."],
      ["List 1: TITLE | Description", "Updates single list item (keeps all other items)."],
      ["Show Stars: ON", "Toggles star rating on review_proof (ON/OFF)."],
      ["Grid Flip: OFF", "Flips grid layout (ON/OFF)."]
    ]],
    ["Flexible Graph Scale (chartCfg)", [
      ["Graph Scale: custom", "Scale mode: auto, custom, or percent."],
      ["Graph Min: 0 | Graph Max: 10", "Sets exact min/max scale (works for /10, /5, /100, any value)."],
      ["Graph Prefix: $ | Graph Suffix: /10", "Custom prefix/suffix around chart values."],
      ["Graph Decimals: 1", "Decimal places shown (0-3)."],
      ["Show Percent: OFF | Show Value: ON", "Makes % and raw value display optional."],
      ["Donut Center: sum", "Donut center mode: percent, sum, value, custom, or none."],
      ["Center Text: TOTAL", "Custom donut center text."],
      ["Overall Label: FINAL | Gap Label: DIFF", "Custom scorecard/critic_clash labels."],
      ["Star Max: 10 | Show Grid: ON", "Sets max star count and chart grid toggle."]
    ]],
    ["Motion Presets & Selected-Item Motion", [
      ["Motion Preset: cinema_rise", "Applies non-photo preset (cinema_rise, data_reveal, editorial_wipe, ken_burns_calm, score_pop, static_still)."],
      ["Item Motion: headline | slide_up | 0 | 0.9 | 10", "Animates ONLY the selected item (key | effect | delay | duration | intensity)."],
      ["Item Motion: headline | off", "Turns motion OFF for that item (keeps everything else fixed)."]
    ]],
    ["JSON Mode Example", [
      ['{"template":30,"page":"3/6","headline":"BUDGET","bars":[{"label":"NEED","value":50},{"label":"WANT","value":30},{"label":"SAVE","value":20}],"chartCfg":{"scaleMode":"custom","max":10,"suffix":"/10","showPercent":false},"itemMotion":{"headline":{"enabled":true,"effect":"slide_up","delay":0,"duration":0.9,"intensity":10}}}', "Supports permitted content, chartCfg, gridFlip, progress settings, habitMap, trend data, cards, KPIs, bars, tables, list items and text scales. Photo controls, protected frame settings and brand assets are excluded."]
    ]]
  ];

  function copyText(txt, btn) {
    const done = () => {
      if (!btn) return;
      const old = btn.textContent;
      btn.textContent = "Copied!";
      btn.classList.add("ok");
      setTimeout(() => { btn.textContent = old; btn.classList.remove("ok"); }, 1200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(() => {
        const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        document.body.removeChild(ta); done();
      });
    } else {
      const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta); done();
    }
  }

  function renderGuide() {
    if (!guideBody) return;
    guideBody.innerHTML = JAI_COMMANDS.map(([cat, rows]) =>
      `<div class="jai-g-cat">${cat}</div>` + rows.map(([cmd, desc]) =>
        `<div class="jai-g-row"><div style="min-width:0;flex:1;"><div class="jai-g-code">${cmd.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</div><div class="jai-g-desc">${desc}</div></div><button type="button" class="jai-copy-btn" data-copy-cmd="${cmd.replace(/"/g,"&quot;")}">Copy</button></div>`
      ).join("")
    ).join("");
    guideBody.querySelectorAll("[data-copy-cmd]").forEach(btn => {
      btn.onclick = () => copyText(btn.dataset.copyCmd, btn);
    });
  }
  if (guideBtn && guideBox) {
    guideBtn.onclick = () => {
      const open = guideBox.classList.toggle("open");
      guideBtn.classList.toggle("active", open);
      if (open && !guideBody.hasChildNodes()) renderGuide();
    };
  }
  if (copyAllBtn) {
    copyAllBtn.onclick = () => {
      const all = JAI_COMMANDS.map(([cat, rows]) => `=== ${cat} ===\n` + rows.map(([c, d]) => `${c}  # ${d}`).join("\n")).join("\n\n");
      copyText(all, copyAllBtn);
    };
  }

  let enabled = localStorage.getItem("jadoonAiEnabled") !== "false";
  let nagTimer = null;

  function setProgress(done, total) {
    const pct = total > 0 ? Math.max(0, Math.min(100, Math.round((done / total) * 100))) : 0;
    progFill.style.width = `${pct}%`;
    progPct.textContent = `${pct}%`;
  }

  function setStatus(msg, isErr) {
    statusEl.style.color = isErr ? "#FF8E99" : "#F3DA8A";
    statusEl.textContent = msg;
  }

  function hideNag() {
    nag.classList.remove("show");
    if (nagTimer) { clearTimeout(nagTimer); nagTimer = null; }
  }

  function showNag() {
    if (!enabled || panel.classList.contains("jai-open")) return;
    nag.classList.add("show");
    if (nagTimer) clearTimeout(nagTimer);
    nagTimer = setTimeout(hideNag, 5000);
  }

  // Every 60 seconds, angry waiting robot pops up "Give me task!"
  setInterval(showNag, 60000);

  function syncPowerUI() {
    fab.classList.toggle("jai-off", !enabled);
    powerBtn.classList.toggle("off", !enabled);
    powerBtn.textContent = enabled ? "ON" : "OFF";
    if (!enabled) hideNag();
  }
  syncPowerUI();

  function openPanel() {
    hideNag();
    panel.classList.add("jai-open");
    setStatus(enabled ? "Ready" : "OFF", !enabled);
    setProgress(0, 1);
  }

  fab.onclick = () => {
    if (panel.classList.contains("jai-open")) {
      panel.classList.remove("jai-open");
    } else {
      openPanel();
    }
  };
  nag.onclick = openPanel;
  closeBtn.onclick = () => panel.classList.remove("jai-open");
  powerBtn.onclick = () => {
    enabled = !enabled;
    localStorage.setItem("jadoonAiEnabled", String(enabled));
    syncPowerUI();
    setStatus(enabled ? "Ready" : "OFF", !enabled);
    if (!enabled) setProgress(0, 1);
  };
  clearBtn.onclick = () => {
    inputEl.value = "";
    setStatus("Ready", false);
    setProgress(0, 1);
  };

  function stripMdAndNotes(val) {
    return String(val || "")
      .replace(/\*+/g, "")
      .replace(/`+/g, "")
      .replace(/\s*\([^)]*means[^)]*\)\s*/gi, "")
      .trim();
  }

  function parseSizeAlign(raw) {
    const res = { text: stripMdAndNotes(raw), size: null, scale: null, align: null };
    const mPct = res.text.match(/\(\s*(\d{2,3})\s*%[^)]*\)$/i);
    const mPx = res.text.match(/\(\s*(?:size\s*)?(\d{2,3})\s*px[^)]*\)$/i);
    if (mPct) {
      res.scale = Math.max(50, Math.min(200, parseInt(mPct[1], 10)));
      const inside = mPct[0].toLowerCase();
      if (inside.includes("left")) res.align = "left";
      else if (inside.includes("right")) res.align = "right";
      else if (inside.includes("center")) res.align = "center";
      else if (inside.includes("auto")) res.align = "auto";
      res.text = res.text.slice(0, mPct.index).trim();
    } else if (mPx) {
      res.size = parseInt(mPx[1], 10);
      const inside = mPx[0].toLowerCase();
      if (inside.includes("left")) res.align = "left";
      else if (inside.includes("right")) res.align = "right";
      else if (inside.includes("center")) res.align = "center";
      else if (inside.includes("auto")) res.align = "auto";
      res.text = res.text.slice(0, mPx.index).trim();
    } else {
      const mAl = res.text.match(/\(\s*(left|right|center|auto)\s*\)$/i);
      if (mAl) {
        res.align = mAl[1].toLowerCase();
        res.text = res.text.slice(0, mAl.index).trim();
      }
    }
    return res;
  }

  // Find template across all 80 templates by #number (1..80), layout key, or id
  function findTemplate(spec) {
    if (window.HZFTemplateRegistry && typeof window.HZFTemplateRegistry.get === "function") {
      const regMatch = window.HZFTemplateRegistry.get(spec);
      if (regMatch) return regMatch;
    }
    if (typeof UNIQUE_TEMPLATES === "undefined" || !Array.isArray(UNIQUE_TEMPLATES)) return null;
    if (typeof spec === "number" && spec >= 1 && spec <= UNIQUE_TEMPLATES.length) {
      return UNIQUE_TEMPLATES[spec - 1];
    }
    const s = String(spec || "").trim().toLowerCase();
    if (!s) return null;
    const numMatch = s.match(/^#?(\d{1,3})$/);
    if (numMatch) {
      const n = parseInt(numMatch[1], 10);
      if (n >= 1 && n <= UNIQUE_TEMPLATES.length) return UNIQUE_TEMPLATES[n - 1];
    }
    return UNIQUE_TEMPLATES.find(t =>
      (t.id && t.id.toLowerCase() === s) ||
      (t.layout && t.layout.toLowerCase() === s) ||
      (t.name && t.name.toLowerCase() === s)
    ) || null;
  }

  // Open template automatically from ANY screen (Home / Groups / Niches / Library / Editor)
  function openTemplateIfFound(raw) {
    // 1. Check JSON template/slide field first
    const jsonMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const jsonCandidate = jsonMatch ? jsonMatch[1].trim() : (raw.startsWith("{") ? raw : null);
    if (jsonCandidate && jsonCandidate.startsWith("{")) {
      try {
        const obj = window.HZFPermissions ? window.HZFPermissions.sanitizeAIObject(JSON.parse(jsonCandidate)) : JSON.parse(jsonCandidate);
        const key = obj.template ?? obj.slide ?? obj.tpl ?? obj.layout ?? obj.id;
        const found = findTemplate(key);
        if (found && typeof openTpl === "function") {
          openTpl(found.id, UNIQUE_TEMPLATES);
          return found;
        }
      } catch (e) {}
    }
    // 2. Check plain text line: Template: #80 | Slide: #27 | Design: #01 | Pick: #04
    const m = raw.match(/^(?:[-*•]\s*)?(?:template|slide\s*number|pick|design|carousel\s*number)\s*:\s*#?([^\r\n|]+)/im);
    if (m) {
      const token = stripMdAndNotes(m[1]).split(/\s+/)[0];
      const found = findTemplate(token);
      if (found && typeof openTpl === "function") {
        openTpl(found.id, UNIQUE_TEMPLATES);
        return found;
      }
    }
    return null;
  }

  function isSlideOpen() {
    const ed = document.getElementById("viewEditor");
    return ed && !ed.classList.contains("hidden") && typeof state !== "undefined" && state && state.d;
  }

  // Strictly NO photo/image/slot/zoom/crop/tint changes!
  function applyParsedToOpenSlide(text) {
    const d = state.d;
    const raw = text.trim();
    if (!raw) return { done: 0, total: 0 };
    let done = 0;
    let total = 0;

    // 1. JSON mode (raw or inside ```json ... ```)
    const jsonMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const jsonCandidate = jsonMatch ? jsonMatch[1].trim() : (raw.startsWith("{") ? raw : null);
    if (jsonCandidate && jsonCandidate.startsWith("{")) {
      try {
        const parsed = JSON.parse(jsonCandidate);
        const obj = window.HZFPermissions ? window.HZFPermissions.sanitizeAIObject(parsed) : parsed;
        ["headline", "subheadline", "badge", "meta", "quote", "quoteStyle", "lbl1", "lbl2", "t1", "t2", "trendName1", "trendName2", "counterCur", "counterTot"].forEach(k => {
          if (obj[k] !== undefined) { total++; d[k] = obj[k]; done++; }
        });
        ["kpis", "bars", "tableCols", "tableRows", "listItems", "cards", "trendLabels", "trendSeries1", "trendSeries2"].forEach(k => {
          if (Array.isArray(obj[k])) { total++; d[k] = obj[k]; done++; }
        });
        if (typeof obj.headlineSize === "number") { total++; d.headlineSize = Math.max(32, Math.min(130, obj.headlineSize)); done++; }
        if (typeof obj.subSize === "number") { total++; d.subSize = Math.max(16, Math.min(64, obj.subSize)); done++; }
        if (typeof obj.headAlign === "string") { total++; d.headAlign = obj.headAlign.toLowerCase(); done++; }
        if (typeof obj.subAlign === "string") { total++; d.subAlign = obj.subAlign.toLowerCase(); done++; }
        if (typeof obj.quoteAlign === "string") { total++; d.quoteAlign = obj.quoteAlign.toLowerCase(); done++; }
        if (typeof obj.badgeY === "number") { total++; d.badgeY = obj.badgeY; done++; }
        if (typeof obj.badgeOpacity === "number") { total++; d.badgeOpacity = Math.max(0, Math.min(100, obj.badgeOpacity)); done++; }
        ["headlineScale", "subScale", "badgeScale", "lbl1Scale", "lbl2Scale", "t1Scale", "t2Scale", "metaScale", "quoteScale", "graphTextScale"].forEach(k => {
          if (typeof obj[k] === "number") { total++; d[k] = Math.max(50, Math.min(200, Math.round(obj[k]))); done++; }
        });
        if (typeof obj.graphShadow === "boolean") { total++; d.graphShadow = obj.graphShadow; done++; }
        if (typeof obj.showBarIcons === "boolean") { total++; d.showBarIcons = obj.showBarIcons; done++; }
        if (typeof obj.showStars === "boolean") { total++; d.showStars = obj.showStars; done++; }
        if (typeof obj.gridFlip === "boolean") { total++; d.gridFlip = obj.gridFlip; done++; }
        if (typeof obj.progOffset === "number") { total++; d.progOffset = obj.progOffset; done++; }
        if (typeof obj.progH === "number") { total++; d.progH = Math.max(1, Math.min(24, obj.progH)); done++; }
        if (obj.chartCfg && typeof obj.chartCfg === "object") {
          total++;
          d.chartCfg = Object.assign({
            scaleMode: "auto", min: 0, max: 100, prefix: "", suffix: "", decimals: 0,
            showValue: true, showPercent: true, centerMode: "percent", centerText: "",
            overallLabel: "OVERALL SCORE", gapLabel: "POINT GAP", starMax: 5, showGrid: true, colors: []
          }, d.chartCfg || {}, obj.chartCfg);
          done++;
        }
        if (obj.motion && typeof obj.motion === "object") {
          total++;
          d.motion = Object.assign({
            enabled: false, preset: "cinema_rise", duration: 4.0, fps: 30, loop: true,
            introDur: 0.9, holdDur: 2.4, outroDur: 0.7, easing: "easeOutCubic", stagger: 0.12,
            textAnim: "rise_fade", dataAnim: "grow_count", cardAnim: "slide_up",
            imageAnim: "ken_burns_in", imageIntensity: 8, bgAnim: "subtle_pulse"
          }, d.motion || {}, obj.motion);
          done++;
        }
        if (obj.itemMotion && typeof obj.itemMotion === "object") { total++; d.itemMotion = Object.assign({}, d.itemMotion || {}, obj.itemMotion); done++; }
        if (obj.habitMap && typeof obj.habitMap === "object") { total++; d.habitMap = obj.habitMap; done++; }
        if (obj.counterBtn && typeof obj.counterBtn === "object") { total++; d.counterBtn = { a: String(obj.counterBtn.a || ""), img: d.counterBtn && d.counterBtn.img ? d.counterBtn.img : null }; done++; }
        else if (typeof obj.counterBtn === "string" || typeof obj.counterBtn === "number") { total++; d.counterBtn = { a: String(obj.counterBtn), img: d.counterBtn && d.counterBtn.img ? d.counterBtn.img : null }; done++; }
        if (typeof obj.page === "string") { const pm = obj.page.match(/(\d+)\s*\/\s*(\d+)/); if (pm) { total++; d.counterCur = pm[1].padStart(2, "0"); d.counterTot = pm[2].padStart(2, "0"); done++; } }
        return { done, total };
      } catch (err) {
        // fall through to plain-text parser
      }
    }

    // 2. Plain-text parser (controls EVERYTHING except images/photos)
    const lines = raw.split(/\r?\n/).map(l => l.replace(/^[-*•]\s*/, "").trim()).filter(Boolean);
    const newCards = [];
    const newKpis = [];
    const newBars = [];
    const newRows = [];
    const newList = [];
    let newCols = null;
    const ensureChartCfg = () => (d.chartCfg = Object.assign({
      scaleMode: "auto", min: 0, max: 100, prefix: "", suffix: "", decimals: 0,
      showValue: true, showPercent: true, centerMode: "percent", centerText: "",
      overallLabel: "OVERALL SCORE", gapLabel: "POINT GAP", starMax: 5, showGrid: true, colors: []
    }, d.chartCfg || {}));
    const toBool = v => /^(on|true|yes|1)$/i.test(String(v).trim());

    lines.forEach(line => {
      const cleanLine = line.replace(/\*\*/g, "").replace(/`/g, "");
      let m;

      // Skip any photo / image / slider lines cleanly
      if (/^(?:photo|image|google\s*images|left\s*photo|right\s*photo|top\s*photo|bottom\s*photo|big\s*box\s*search|small\s*box|box\s*\d+\s*search|sliders?)\b/i.test(cleanLine)) {
        return;
      }
      // Already handled template selector
      if (/^(?:template|slide\s*number|pick|design|carousel\s*number)\s*:/i.test(cleanLine)) {
        return;
      }

      if ((m = cleanLine.match(/^(?:headline\s*text|headline)\s*:\s*(.+)$/i))) {
        total++;
        const p = parseSizeAlign(m[1]);
        if (p.text) { d.headline = p.text; done++; }
        if (p.scale) { total++; d.headlineScale = p.scale; done++; }
        if (p.size) { total++; d.headlineSize = Math.max(32, Math.min(130, p.size)); d.headlineScale = 100; done++; }
        if (p.align) { total++; d.headAlign = p.align; done++; }
      } else if ((m = cleanLine.match(/^(?:small\s*text|subheadline|sub)\s*:\s*(.+)$/i))) {
        total++;
        const p = parseSizeAlign(m[1]);
        if (p.text) { d.subheadline = p.text; done++; }
        if (p.scale) { total++; d.subScale = p.scale; done++; }
        if (p.size) { total++; d.subSize = Math.max(16, Math.min(64, p.size)); d.subScale = 100; done++; }
        if (p.align) { total++; d.subAlign = p.align; done++; }
      } else if ((m = cleanLine.match(/^quote\s*align\s*:\s*(auto|left|center|right)/i))) {
      total++; d.quoteAlign = m[1].toLowerCase(); done++;
      } else if ((m = cleanLine.match(/^badge\s*y\s*:\s*(\d+)/i))) {
        total++; d.badgeY = parseInt(m[1], 10); done++;
      } else if ((m = cleanLine.match(/^badge\s*opacity\s*:\s*(\d+)/i))) {
        total++; d.badgeOpacity = Math.max(0, Math.min(100, parseInt(m[1], 10))); done++;
      } else if ((m = cleanLine.match(/^badge\s*:\s*(.+)$/i))) {
        total++; d.badge = stripMdAndNotes(m[1]); done++;
      } else if ((m = cleanLine.match(/^(?:page|counter)\s*:\s*(\d+)\s*(?:\/|of)\s*(\d+)/i))) {
        total++; d.counterCur = String(m[1]).padStart(2, "0"); d.counterTot = String(m[2]).padStart(2, "0"); done++;
      } else if ((m = cleanLine.match(/^(?:page\s*button|counter\s*button|slider\s*button)\s*:\s*(.+)$/i))) {
        total++; if (!d.counterBtn || typeof d.counterBtn !== "object") d.counterBtn = { a: "", img: null }; d.counterBtn.a = stripMdAndNotes(m[1]); done++;
      } else if ((m = cleanLine.match(/^(?:recommended|plan\s*badge)\s*:\s*(.+)$/i))) {
        total++; d.meta = stripMdAndNotes(m[1]); done++;
      } else if ((m = cleanLine.match(/^meta\s*:\s*(.+)$/i))) {
        total++; d.meta = stripMdAndNotes(m[1]); done++;
      } else if ((m = cleanLine.match(/^quote\s*style\s*:\s*(bar|hero)/i))) {
        total++; d.quoteStyle = m[1].toLowerCase(); done++;
      } else if ((m = cleanLine.match(/^quote\s*:\s*(.+)$/i))) {
        total++; d.quote = stripMdAndNotes(m[1]).replace(/^[“"]|[”"]$/g, ""); done++;
      } else if ((m = cleanLine.match(/^(?:label|lbl|left\s*label|side)\s*(?:1|a)\s*:\s*(.+)$/i))) {
        total++; d.lbl1 = stripMdAndNotes(m[1]); done++;
      } else if ((m = cleanLine.match(/^(?:label|lbl|right\s*label|side)\s*(?:2|b)\s*:\s*(.+)$/i))) {
        total++; d.lbl2 = stripMdAndNotes(m[1]); done++;
      } else if ((m = cleanLine.match(/^(?:title|text|option|left\s*title|t)\s*(?:1|a)\s*:\s*(.+)$/i))) {
        total++; d.t1 = stripMdAndNotes(m[1]); done++;
      } else if ((m = cleanLine.match(/^(?:title|text|option|right\s*title|t)\s*(?:2|b)\s*:\s*(.+)$/i))) {
        total++; d.t2 = stripMdAndNotes(m[1]); done++;
      } else if ((m = cleanLine.match(/^card\s*(\d+)\s*:\s*(.+)$/i))) {
        total++;
        const idx = parseInt(m[1], 10) - 1;
        const parts = m[2].split("|").map(s => stripMdAndNotes(s));
        newCards.push({ idx, a: parts[0] || "", b: parts[1] || "", c: parts[2] || "" });
        done++;
      } else if ((m = cleanLine.match(/^(?:box|kpi)\s*(\d+)\s*:\s*(.+)$/i))) {
        const parts = m[2].split("|").map(s => stripMdAndNotes(s));
        if (parts.length >= 2) {
          total++;
          const idx = parseInt(m[1], 10) - 1;
          newKpis.push({ idx, label: parts[0].replace(/^label\s*/i, "").trim(), value: parts[1].replace(/^value\s*/i, "").trim(), delta: (parts[2] || "").replace(/^change\s*/i, "").trim() });
          done++;
        }
      } else if ((m = cleanLine.match(/^bar\s*icons?\s*:\s*(on|off|true|false)/i))) {
        total++;
        const v = m[1].toLowerCase();
        d.showBarIcons = (v === "on" || v === "true");
        done++;
      } else if ((m = cleanLine.match(/^bar\s*(\d+)\s*:\s*(.+)$/i))) {
        const parts = m[2].split("|").map(s => stripMdAndNotes(s));
        if (parts.length >= 3) {
          total++;
          newBars.push({ idx: parseInt(m[1], 10) - 1, a: parts[0], label: parts[1], value: parseFloat(parts[2]) || 0 });
          done++;
        } else if (parts.length === 2) {
          total++;
          newBars.push({ idx: parseInt(m[1], 10) - 1, label: parts[0], value: parseFloat(parts[1]) || 0 });
          done++;
        }
      } else if ((m = cleanLine.match(/^cols?\s*:\s*(.+)$/i))) {
        total++;
        newCols = m[1].split("|").map(s => stripMdAndNotes(s));
        done++;
      } else if ((m = cleanLine.match(/^row\s*(\d+)\s*:\s*(.+)$/i))) {
        total++;
        newRows.push({ idx: parseInt(m[1], 10) - 1, cells: m[2].split("|").map(s => stripMdAndNotes(s)) });
        done++;
      }

      // Per-element text scale commands (50%-200%, default 100%)
      const perScaleMap = [
        [/^headline\s*(?:text\s*)?scale\s*:\s*(\d+)/i, "headlineScale"],
        [/^(?:small\s*text|subheadline|sub)\s*(?:text\s*)?scale\s*:\s*(\d+)/i, "subScale"],
        [/^badge\s*(?:text\s*)?scale\s*:\s*(\d+)/i, "badgeScale"],
        [/^(?:label|lbl)\s*(?:1|a)\s*scale\s*:\s*(\d+)/i, "lbl1Scale"],
        [/^(?:label|lbl)\s*(?:2|b)\s*scale\s*:\s*(\d+)/i, "lbl2Scale"],
        [/^(?:title|t)\s*(?:1|a)\s*scale\s*:\s*(\d+)/i, "t1Scale"],
        [/^(?:title|t)\s*(?:2|b)\s*scale\s*:\s*(\d+)/i, "t2Scale"],
        [/^meta\s*(?:text\s*)?scale\s*:\s*(\d+)/i, "metaScale"],
        [/^quote\s*(?:text\s*)?scale\s*:\s*(\d+)/i, "quoteScale"],
        [/^graph\s*(?:text\s*)?scale\s*:\s*(\d+)/i, "graphTextScale"]
      ];
      for (const [rx, key] of perScaleMap) {
        const pm = cleanLine.match(rx);
        if (pm) { total++; d[key] = Math.max(50, Math.min(200, parseInt(pm[1], 10))); done++; break; }
      }
      // Generic "Text Scale: X%" applies ONLY to the currently selected text element
      const selTs = cleanLine.match(/^text\s*scale\s*:\s*(\d+)/i);
      if (selTs && typeof window._getSelectedTextScaleTarget === "function") {
        const tgt = window._getSelectedTextScaleTarget();
        if (tgt) { total++; d[tgt.key] = Math.max(50, Math.min(200, parseInt(selTs[1], 10))); done++; }
      }
      const sh = cleanLine.match(/graph\s*shadow\s*:?\s*(on|off|true|false)/i);
      if (sh) { total++; d.graphShadow = toBool(sh[1]); done++; }
      if ((m = cleanLine.match(/^show\s*stars?\s*:\s*(on|off|true|false)/i))) { total++; d.showStars = toBool(m[1]); done++; }
      else if ((m = cleanLine.match(/^grid\s*flip\s*:\s*(on|off|true|false)/i))) { total++; d.gridFlip = toBool(m[1]); done++; }
      else if ((m = cleanLine.match(/^prog(?:ress)?\s*offset\s*:\s*(-?\d+)/i))) { total++; d.progOffset = parseInt(m[1], 10); done++; }
      else if ((m = cleanLine.match(/^prog(?:ress)?\s*h(?:eight)?\s*:\s*(\d+)/i))) { total++; d.progH = Math.max(1, Math.min(24, parseInt(m[1], 10))); done++; }
      else if ((m = cleanLine.match(/^trend\s*name\s*1\s*:\s*(.+)$/i))) { total++; d.trendName1 = stripMdAndNotes(m[1]); done++; }
      else if ((m = cleanLine.match(/^trend\s*name\s*2\s*:\s*(.+)$/i))) { total++; d.trendName2 = stripMdAndNotes(m[1]); done++; }
      else if ((m = cleanLine.match(/^trend\s*labels?\s*:\s*(.+)$/i))) { total++; d.trendLabels = m[1].split("|").map(s => stripMdAndNotes(s)).filter(Boolean); done++; }
      else if ((m = cleanLine.match(/^trend\s*series\s*1\s*:\s*(.+)$/i))) { total++; d.trendSeries1 = m[1].split("|").map(s => parseFloat(stripMdAndNotes(s)) || 0); done++; }
      else if ((m = cleanLine.match(/^trend\s*series\s*2\s*:\s*(.+)$/i))) { total++; d.trendSeries2 = m[1].split("|").map(s => parseFloat(stripMdAndNotes(s)) || 0); done++; }
      else if ((m = cleanLine.match(/^habit\s*:\s*(.+)$/i))) {
        total++;
        d.habitMap = (d.habitMap && typeof d.habitMap === "object") ? d.habitMap : {};
        m[1].split(/[,|]/).forEach(pair => {
          const kv = pair.match(/(\d+)\s*=\s*(\d+)/);
          if (kv) d.habitMap[kv[1]] = Math.max(0, Math.min(2, parseInt(kv[2], 10)));
        });
        done++;
      } else if ((m = cleanLine.match(/^list\s*(\d+)\s*:\s*(.+)$/i))) {
        const parts = m[2].split("|").map(s => stripMdAndNotes(s));
        total++; newList.push({ idx: parseInt(m[1], 10) - 1, title: parts[0] || "", desc: parts[1] || "" }); done++;
      } else if ((m = cleanLine.match(/^graph\s*scale\s*:\s*(auto|custom|percent)/i))) { total++; ensureChartCfg().scaleMode = m[1].toLowerCase(); done++; }
      else if ((m = cleanLine.match(/^graph\s*min\s*:\s*(-?\d+(?:\.\d+)?)/i))) { total++; ensureChartCfg().min = parseFloat(m[1]); done++; }
      else if ((m = cleanLine.match(/^graph\s*max\s*:\s*(-?\d+(?:\.\d+)?)/i))) { total++; ensureChartCfg().max = parseFloat(m[1]); done++; }
      else if ((m = cleanLine.match(/^graph\s*prefix\s*:\s*(.*)$/i))) { total++; ensureChartCfg().prefix = stripMdAndNotes(m[1]); done++; }
      else if ((m = cleanLine.match(/^graph\s*suffix\s*:\s*(.*)$/i))) { total++; ensureChartCfg().suffix = stripMdAndNotes(m[1]); done++; }
      else if ((m = cleanLine.match(/^graph\s*decimals?\s*:\s*(\d+)/i))) { total++; ensureChartCfg().decimals = Math.max(0, Math.min(3, parseInt(m[1], 10))); done++; }
      else if ((m = cleanLine.match(/^show\s*percent\s*:\s*(on|off|true|false)/i))) { total++; ensureChartCfg().showPercent = toBool(m[1]); done++; }
      else if ((m = cleanLine.match(/^show\s*value\s*:\s*(on|off|true|false)/i))) { total++; ensureChartCfg().showValue = toBool(m[1]); done++; }
      else if ((m = cleanLine.match(/^donut\s*center\s*:\s*(percent|sum|value|custom|none)/i))) { total++; ensureChartCfg().centerMode = m[1].toLowerCase(); done++; }
      else if ((m = cleanLine.match(/^center\s*text\s*:\s*(.*)$/i))) { total++; ensureChartCfg().centerText = stripMdAndNotes(m[1]); done++; }
      else if ((m = cleanLine.match(/^overall\s*label\s*:\s*(.+)$/i))) { total++; ensureChartCfg().overallLabel = stripMdAndNotes(m[1]); done++; }
      else if ((m = cleanLine.match(/^gap\s*label\s*:\s*(.+)$/i))) { total++; ensureChartCfg().gapLabel = stripMdAndNotes(m[1]); done++; }
      else if ((m = cleanLine.match(/^star\s*max\s*:\s*(\d+)/i))) { total++; ensureChartCfg().starMax = Math.max(1, Math.min(10, parseInt(m[1], 10))); done++; }
      else if ((m = cleanLine.match(/^show\s*grid\s*:\s*(on|off|true|false)/i))) { total++; ensureChartCfg().showGrid = toBool(m[1]); done++; }
      else if ((m = cleanLine.match(/^motion\s*preset\s*:\s*([a-z0-9_]+)/i))) {
        const p = window.HZFMotionPresets && window.HZFMotionPresets[m[1].toLowerCase()];
        if (p) {
          total++;
          d.motion = Object.assign({}, d.motion || {}, {
            enabled: p.duration > 0,
            preset: m[1].toLowerCase(),
            duration: p.duration,
            easing: p.easing,
            textAnim: p.text,
            dataAnim: p.data
          });
          done++;
        }
      } else if ((m = cleanLine.match(/^item\s*motion\s*:\s*(.+)$/i))) {
        const pts = m[1].split("|").map(s => stripMdAndNotes(s));
        const key = (pts[0] || "").toLowerCase();
        const eff = (pts[1] || "slide_up").toLowerCase();
        const blockedSlot = /^slot_?\d+$/i.test(key);
        const blockedEff = ["ken_burns_in", "ken_burns_out", "pan_left", "pan_right", "photo_pan", "photo_zoom", "image_zoom", "image_pan"].includes(eff);
        if (key && !blockedSlot && !blockedEff) {
          total++;
          d.itemMotion = (d.itemMotion && typeof d.itemMotion === "object") ? d.itemMotion : {};
          const off = (eff === "off" || eff === "none" || eff === "false");
          d.itemMotion[key] = {
            enabled: !off, effect: off ? "none" : eff,
            delay: Math.max(0, parseFloat(pts[2]) || 0),
            duration: Math.max(0.2, parseFloat(pts[3]) || 0.9),
            intensity: Math.max(0, Math.min(30, parseFloat(pts[4]) || 10))
          };
          done++;
        }
      }
    });

    const mergeAt = (existing, updates, mapFn) => {
      const base = Array.isArray(existing) ? existing.slice() : [];
      updates.forEach(item => { if (item.idx >= 0) base[item.idx] = mapFn(item, base[item.idx]); });
      return base;
    };
    if (newCards.length > 0) d.cards = mergeAt(d.cards, newCards, ({ a, b, c }) => ({ a, b, c }));
    if (newKpis.length > 0) d.kpis = mergeAt(d.kpis, newKpis, ({ label, value, delta }) => ({ label, value, delta }));
    if (newBars.length > 0) d.bars = mergeAt(d.bars, newBars, ({ a, label, value }) => (a !== undefined ? { a, label, value } : { label, value }));
    if (newCols) d.tableCols = newCols;
    if (newRows.length > 0) d.tableRows = mergeAt(d.tableRows, newRows, r => r.cells);
    if (newList.length > 0) d.listItems = mergeAt(d.listItems, newList, ({ title, desc }) => ({ title, desc }));
    return { done, total };
  }

  applyBtn.onclick = () => {
    if (!enabled) {
      setStatus("OFF", true);
      setProgress(0, 1);
      return;
    }
    const raw = inputEl.value.trim();
    if (!raw) {
      setStatus("Ready", false);
      setProgress(0, 1);
      return;
    }

    // Step 1: Automatically open the requested template #1..#80 from ANY screen!
    const openedTpl = openTemplateIfFound(raw);
    if (!openedTpl && !isSlideOpen()) {
      setStatus("Add Template: #", true);
      setProgress(0, 1);
      return;
    }

    // Step 2: Apply every field EXCEPT images/photos
    const { done, total } = applyParsedToOpenSlide(raw);
    const activeTpl = openedTpl || (typeof getTpl === "function" ? getTpl() : null);
    const photoSlots = activeTpl && typeof activeTpl.slots === "number" ? activeTpl.slots : 0;

    if (openedTpl || done > 0) {
      inputEl.value = "";
      const fTotal = Math.max(1, total + (openedTpl ? 1 : 0));
      const fDone = done + (openedTpl ? 1 : 0);
      setProgress(fDone, fTotal);

      if (typeof redraw === "function") redraw();
      if (typeof renderContextDock === "function") renderContextDock();
      if (typeof window._syncGearTextScale === "function") window._syncGearTextScale();
      if (typeof saveState === "function") saveState(!0);

      if (photoSlots > 0) {
        setStatus(`Ready — add ${photoSlots} photo${photoSlots > 1 ? "s" : ""}`, false);
        if (typeof showToast === "function") showToast(`All ready! Just add your ${photoSlots} photo${photoSlots > 1 ? "s" : ""}.`);
      } else {
        setStatus("All ready!", false);
        if (typeof showToast === "function") showToast("Everything is ready!");
      }
    } else {
      setProgress(0, 1);
      setStatus("No commands", true);
    }
  };
})();
