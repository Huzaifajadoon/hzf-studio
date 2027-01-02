/* Original HZF Studio inline script; execution order preserved. */
const ASSET_SRC = {
    curtains: "./assets/curtains.webp",
    chevron: "./assets/chevron.webp",
    swipe: "./assets/swipe_pill.webp",
    actionBar: "./assets/action_bar.webp",
    share: "./assets/icon_share.webp",
    save: "./assets/icon_save.webp",
    comment: "./assets/icon_comment.webp",
    like: "./assets/icon_like.webp",
    reshare: "./assets/icon_reshare.webp"
  },
  ASSETS = {};
let assetsReady = 0,
  curtainBacking = null;

function buildCurtainBacking(e) {
  try {
    const t = 540, a = 675;
    const c = document.createElement("canvas");
    c.width = t; c.height = a;
    const o = c.getContext("2d", { willReadFrequently: !0 });
    o.drawImage(e, 0, 0, t, a);
    const img = o.getImageData(0, 0, t, a), d = img.data;
    // Mark only strictly opaque curtain pixels as #080709; leave stage window transparent
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] >= 200) { d[i] = 8; d[i + 1] = 7; d[i + 2] = 9; d[i + 3] = 255; }
      else d[i + 3] = 0;
    }
    o.putImageData(img, 0, 0);
    // Seal strictly from outer left/right borders inward to the first opaque pixel (never into open stage)
    o.fillStyle = "#080709";
    for (let y = 0; y < a; y++) {
      let lx = -1, rx = -1;
      for (let x = 0; x < Math.floor(0.45 * t); x++) { if (d[4 * (y * t + x) + 3] === 255) { lx = x; break; } }
      for (let x = t - 1; x >= Math.ceil(0.55 * t); x--) { if (d[4 * (y * t + x) + 3] === 255) { rx = x; break; } }
      if (lx > 0) o.fillRect(0, y, lx, 1);
      if (rx >= 0 && rx < t - 1) o.fillRect(rx + 1, y, t - rx - 1, 1);
    }
    // Seal strictly from top border down to the first opaque pixel of each column (exact valance silhouette)
    for (let x = 0; x < t; x++) {
      for (let y = 0; y < Math.floor(0.35 * a); y++) {
        if (d[4 * (y * t + x) + 3] === 255) break;
        o.fillRect(x, y, 1, 1);
      }
    }
    curtainBacking = c;
  } catch (err) {
    curtainBacking = null;
  }
}

function loadAssets(e) {
  const t = Object.keys(ASSET_SRC);
  t.forEach((a => {
    const l = new Image;
    l.crossOrigin = "anonymous", l.onload = () => {
      ASSETS[a] = l, "curtains" === a && (buildCurtainBacking(l), ("home" === state.view || "library" === state.view) && "function" == typeof paintMiniPreviews && paintMiniPreviews(!0), "editor" === state.view && "function" == typeof redraw && redraw()), ++assetsReady === t.length && e && e()
    }, l.onerror = () => {
      ASSETS[a] = l, ++assetsReady === t.length && e && e()
    }, l.src = ASSET_SRC[a]
  }))
}

function buzz(e = 8) {
  try {
    navigator.vibrate && navigator.vibrate(e)
  } catch {}
}

function svgIconUrl(e) {
  return ASSET_SRC[e] || ""
}
const COL = {
    void: "#0A0A0C",
    charcoal: "#151213",
    card: "#110E0F",
    burgundy: "#3A050B",
    crimson: "#7A0D18",
    ruby: "#A61C28",
    gold: "#D4AF5A",
    goldHi: "#F3DA8A",
    rule: "#B5944E",
    white: "#F2EFE9",
    body: "#E4DFD6",
    champ: "#D9C598",
    muted: "#9A9284",
    track: "#2A2422"
  },
  W = 1080,
  H = 1350,
  SAFE_L = 64,
  SAFE_R = 1016,
  SAFE_W = 952,
  grainCanvas = document.createElement("canvas");
grainCanvas.width = 256, grainCanvas.height = 256, (() => {
  const e = grainCanvas.getContext("2d"),
    t = e.createImageData(256, 256);
  for (let e = 0; e < t.data.length; e += 4) {
    const a = 128 + 88 * (Math.random() - .5);
    t.data[e] = t.data[e + 1] = t.data[e + 2] = a, t.data[e + 3] = 14
  }
  e.putImageData(t, 0, 0)
})();
const NICHES = [{
    id: "movies",
    name: "Movies & Cinema",
    badge: "",
    desc: "Intro hooks, scene breakdowns, and ratings."
  }, {
    id: "science",
    name: "Science & Space",
    badge: "",
    desc: "Formulas, discoveries, myths, and data visuals."
  }, {
    id: "tech",
    name: "Tech & AI",
    badge: "",
    desc: "Tool stacks, benchmarks, workflows, and roadmaps."
  }, {
    id: "finance",
    name: "Personal Finance",
    badge: "",
    desc: "Budgets, compounding charts, and money rules."
  }, {
    id: "fitness",
    name: "Fitness & Health",
    badge: "",
    desc: "Workout cards, splits, macros, and habits."
  }, {
    id: "business",
    name: "Business & Growth",
    badge: "",
    desc: "Case studies, Plan A/B/C, FAQs, and funnels."
  }, {
    id: "history",
    name: "History & Origins",
    badge: "",
    desc: "Era timelines, turning points, and archival notes."
  }, {
    id: "travel",
    name: "Travel & Places",
    badge: "",
    desc: "Route maps, itineraries, budgets, and hidden gems."
  }, {
    id: "mindset",
    name: "Mindset & Vocab",
    badge: "",
    desc: "Reframe swaps, key terms, checklists, and quotes."
  }, {
    id: "affairs",
    name: "Current Affairs",
    badge: "",
    desc: "Newsroom covers, fact checks, and policy data."
  }, {
    id: "memes",
    name: "Memes & Culture",
    badge: "",
    desc: "Captions, tier lists, bingo grids, and chats."
  }, {
    id: "trending",
    name: "Trending Topics",
    badge: "",
    desc: "Viral explainers, comparisons, and growth charts."
  }, {
    id: "design",
    name: "Design & UI",
    badge: "",
    desc: "Color palettes, type specs, grids, and design kits."
  }, {
    id: "career",
    name: "Career & Focus",
    badge: "",
    desc: "Priority matrices, habit streaks, and executive briefs."
  }],
  OUTRO_ICONS = [{
    id: "share",
    label: "Share",
    defH: "SEND TO A FRIEND\nWHO NEEDS THIS.",
    defS: "Drop your #1 below."
  }, {
    id: "save",
    label: "Save",
    defH: "SAVE THIS FOR\nLATER TONIGHT.",
    defS: "Bookmark before you scroll."
  }, {
    id: "comment",
    label: "Comment",
    defH: "DROP YOUR TAKE\nIN THE COMMENTS.",
    defS: "I reply to every hot take."
  }, {
    id: "like",
    label: "Like",
    defH: "TAP LIKE IF THIS\nHIT HOME.",
    defS: "More breakdowns weekly."
  }, {
    id: "reshare",
    label: "Reshare",
    defH: "RESHARE THIS TO\nYOUR STORY.",
    defS: "Tag a friend."
  }];

function mkTpl(e, t, a, l, o, r, s, i, n, d, c = {}) {
  return {
    id: e,
    niche: t,
    sec: a,
    cat: l,
    name: o,
    best: r,
    layout: s,
    slots: i,
    defH: n,
    defS: d,
    ...c
  }
}

function buildAllTemplates() {
  const e = [];
  return [
    ["mv_i1", "Curtain Heroes", "Single Image (Full Frame)", "Locked 1080×1350 behind velvet curtains & gradient", "curtain_single", 1, "MOVIE RED FLAGS", "Which one ruins the movie for you?"],
    ["mv_i2", "Split & Multi", "Two Image", "Left vs. Right with gold divider", "curtain_split_v", 2, "LEFT VS. RIGHT", "Which mood wins tonight?"],
    ["mv_i3", "Split & Multi", "Two Image Top/Bot", "Top vs. Bottom horizontal split", "curtain_split_h", 2, "THEN VS. NOW", "How cinema changed forever."],
    ["mv_i4", "Split & Multi", "Labeled Vs.", "Duel cover with crimson VS pills", "curtain_split_lbl", 2, "HERO VS. VILLAIN", "Who stole the whole film?"],
    ["mv_i5", "Split & Multi", "3-Image Strip", "Three vertical film panels", "curtain_triple", 3, "3 FILMS. 1 VIBE.", "Save this weekend lineup."],
    ["mv_i6", "Split & Multi", "4-Image Quad", "2×2 screening contact grid", "curtain_quad", 4, "PICK ONE TO KEEP", "The other three disappear."],
    ["mv_i9", "Framed & Minimal", "Badge Drop", "Hero photo with top crimson pill", "curtain_badge", 1, "DIRECTOR BREAKDOWN", "How tension gets built silently."],
    ["mv_i10", "Framed & Minimal", "Ranked Cover", "Gold #10→#01 countdown opener", "curtain_rank", 1, "TOP 10 ENDINGS", "Ranked by pure emotional impact."],
    ["mv_i11", "Framed & Minimal", "Quote Hook", "Dialogue opener on velvet stage", "curtain_quote", 0, "“WE’RE IN THE ENDGAME NOW.”", "Why this line hit like thunder."]
  ].forEach((([t, a, l, o, r, s, i, n]) => e.push(mkTpl(t, "movies", "intro", a, l, o, r, s, i, n, {
    badge: "CINEMA"
  })))), [
    ["Single Photo", "Smart Photo Frame", "photo_feature", 1, "SCENE BREAKDOWN", "Locked default wide photo frame & editable text"],
    ["Single Photo", "Photo + Quote", "photo_quote", 1, "THE TURNING POINT", "“Every detail was placed on purpose.”"],
    ["Single Photo", "Side Notes", "photo_side_notes", 1, "DIRECTOR NOTES", "Three cues hiding in plain sight"],
    ["Double Photo", "Stacked 2-Up", "stack_2", 2, "ACT I VS. ACT III", "Notice how the color temperature shifts"],
    ["Double Photo", "Side-by-Side", "two_col", 2, "SHOT / REVERSE SHOT", "How editing builds tension"],
    ["Comparisons", "Split Compare", "split_compare", 2, "THEATRICAL VS. CUT", "Which version landed harder?"],
    ["Multi-Image", "3-Image Grid (Flippable)", "grid_3", 3, "THREE KEY BEATS", "Flip hero photo top or bottom"],
    ["Multi-Image", "3-Strip Film", "strip_3", 3, "FRAME PROGRESSION", "Three consecutive cuts analyzed"],
    ["Multi-Image", "3-Portrait Row", "portrait_3", 3, "TRIO ARCHETYPE", "How the cast mirrors each other"],
    ["Multi-Image", "4-Frame Grid", "grid_4", 4, "CONTACT SHEET", "Four cuts side by side"],
    ["Multi-Image", "6-Frame Board", "grid_6", 6, "MOOD BOARD", "Full visual palette study"],
    ["Editorial", "Editorial Quote", "quote_editorial", 0, "SCREENWRITING NOTE", "Left-bar or centered hero quote"],
    ["Timeline", "Production Arc", "timeline_v", 0, "HOW A SCENE IS BUILT", "Four-stage film production flow"],
    ["Frameworks", "IMDb / Score", "big_number", 0, "PERFECT ENDING", "Why critics & fans both agreed", "9.2"]
  ].forEach((([t, a, l, o, r, s, i], n) => e.push(mkTpl(`mv_m${n}`, "movies", "middle", t, a, s, l, o, r, s, {
    badge: t.toUpperCase(),
    ...i ? {
      meta: i
    } : {}
  })))), e.push(mkTpl("mv_o1", "movies", "outro", "Outros & CTAs", "Velvet 5-Icon Outro", "Share, Save, Comment, Like, Reshare", "outro", 0, "SAVE THIS FOR\nLATER TONIGHT.", "Bookmark before you scroll.", {
    badge: "CINEMA"
  })), e.push(mkTpl("af_i1", "affairs", "intro", "News & Briefing", "Newsroom Cover", "Editorial briefing opener with hero photo", "news_cover", 1, "WHAT ACTUALLY HAPPENED", "Three verified facts in 60 seconds", {
    badge: "BRIEFING"
  })), [
    ["Editorial", "Masthead Brief", "news_masthead", 0, "THE BOTTOM LINE", "Plain-English summary without spin"],
    ["Data & Graphs", "Horizontal Bars", "chart_bars", 0, "POLICY IMPACT", "Breakdown by sector & share"],
    ["Data & Graphs", "Vertical Bars", "chart_vbars", 0, "YEARLY SHIFT", "Side-by-side annual comparison"],
    ["Data & Graphs", "Dual Trend Line", "chart_trend", 0, "QUARTERLY TREND", "Two-series historical view"],
    ["Data & Graphs", "Donut Split", "chart_donut", 0, "BUDGET SHARE", "How funds are allocated"],
    ["Data & Graphs", "Data Matrix", "table_matrix", 0, "KEY FIGURES", "Verified numbers side by side"],
    ["Data & Graphs", "KPI Snapshot", "kpi_deck", 0, "AT A GLANCE", "Three headline metrics"]
  ].forEach((([t, a, l, o, r, s], i) => e.push(mkTpl(`af_m${i}`, "affairs", "middle", t, a, s, l, o, r, s, {
    badge: "DATA"
  })))), e.push(mkTpl("af_o1", "affairs", "outro", "Outros & CTAs", "Press Briefing CTA", "Source citation + live bulletin sign-off", "outro_briefing", 0, "STAY INFORMED.\nNOT OVERWHELMED.", "Save this briefing and follow for weekly verified updates.", {
    badge: "VERIFIED"
  })), e.push(mkTpl("mm_i1", "memes", "intro", "Memes & Culture", "Meme Caption Cover", "Bold centered reaction caption + hero image", "meme_caption", 1, "POV: YOU SAID\n“JUST ONE EPISODE”", "And now it is 3:47 AM.", {
    badge: "MEME"
  })), [
    ["Memes & Culture", "Tier List (S–F)", "meme_tier", 0, "INTERNET TIER LIST", "Undisputed rankings"],
    ["Memes & Culture", "Bingo Card 3×3", "meme_bingo", 0, "GROUP CHAT BINGO", "Mark how many you hit"],
    ["Memes & Culture", "Chat Thread", "meme_chat", 0, "ACTUAL TEXTS", "Caught in 4K"]
  ].forEach((([t, a, l, o, r, s], i) => e.push(mkTpl(`mm_m${i}`, "memes", "middle", t, a, s, l, o, r, s, {
    badge: "CULTURE"
  })))), e.push(mkTpl("mm_o1", "memes", "outro", "Outros & CTAs", "Comment Poll CTA", "A vs B voting pills for engagement", "outro_poll", 0, "SETTLE THE DEBATE.\nVOTE BELOW.", "Comment A or B — worst take gets pinned.", {
    badge: "VOTE"
  })), e.push(mkTpl("tr_i1", "trending", "intro", "Trend Pulse", "Trend Pulse Cover", "Live velocity pill + hero frame", "trend_pulse_cover", 1, "EVERYONE IS TALKING\nABOUT THIS", "Here is why it exploded overnight.", {
    badge: "TRENDING"
  })), e.push(mkTpl("tr_m0", "trending", "middle", "Frameworks", "Hype Quadrant", "2×2 Hype vs Staying Power matrix", "trend_radar", 0, "SIGNAL VS. NOISE", "Where this trend actually sits", {
    badge: "ANALYSIS"
  })), e.push(mkTpl("tr_m1", "trending", "middle", "Timeline", "Adoption Curve", "4-stage Niche → Peak → Mainstream curve", "trend_velocity", 0, "WHERE WE ARE NOW", "Early wave vs mainstream peak", {
    badge: "VELOCITY"
  })), e.push(mkTpl("sc_i1", "science", "intro", "Science & Space", "Orbital Blueprint Cover", "Coordinate reticle + framed space/lab hero", "sci_cover", 1, "WHY TIME SLOWS\nNEAR BLACK HOLES", "Physics explained in plain English.", {
    badge: "SCIENCE"
  })), e.push(mkTpl("sc_m0", "science", "middle", "Frameworks", "Formula Decoder", "Glowing equation + 3 variable cards", "sci_formula", 0, "E = mc² DECODED", "Energy equals mass times light speed squared", {
    badge: "EQUATION"
  })), e.push(mkTpl("sc_m1", "science", "middle", "Process & Timelines", "Lab Sheet Card", "Hypothesis → Method → Result breakdown", "sci_experiment", 0, "HOW WE PROVED IT", "Three steps from theory to data", {
    badge: "LAB NOTE"
  })), e.push(mkTpl("tc_i1", "tech", "intro", "Tech & AI", "Terminal HUD Cover", "Command-bar pill + crisp tech visual", "tech_cover", 1, "5 AI WORKFLOWS\nTHAT SAVE HOURS", "Stop doing this manually in 2026.", {
    badge: "TECH & AI"
  })), e.push(mkTpl("tc_m0", "tech", "middle", "Frameworks", "Architecture Stack", "4-layer modern product stack cards", "tech_stack", 0, "MODERN AI STACK", "From prompt interface to deployment", {
    badge: "STACK"
  })), e.push(mkTpl("tc_m1", "tech", "middle", "Process & Timelines", "Pipeline Workflow", "Input → Process → Output connected nodes", "tech_workflow", 0, "AUTOMATED PIPELINE", "How one prompt ships three assets", {
    badge: "WORKFLOW"
  })), e.push(mkTpl("fn_i1", "finance", "intro", "Personal Finance", "Ledger Statement Cover", "Gold statement stripe + finance visual", "fin_cover", 1, "WHERE YOUR\nPAYCHECK LEAKS", "Fix three silent money traps.", {
    badge: "FINANCE"
  })), e.push(mkTpl("fn_m0", "finance", "middle", "Data & Graphs", "50/30/20 Budget Split", "Proportional bar + 3 bucket cards", "fin_budget", 0, "MONTHLY SPLIT", "Simple allocation rule that sticks", {
    badge: "BUDGET"
  })), e.push(mkTpl("fn_m1", "finance", "middle", "Data & Graphs", "Compounding Ladder", "Year 1 → Year 30 exponential steps", "fin_compound", 0, "TIME BEATS TIMING", "Watch small habits compound", {
    badge: "COMPOUND"
  })), e.push(mkTpl("ft_i1", "fitness", "intro", "Fitness & Health", "Training Log Cover", "Diagonal accent cut + athlete hero photo", "fit_cover", 1, "FIX YOUR POSTURE\nIN 10 MINUTES", "Simple daily reset that lasts.", {
    badge: "FITNESS"
  })), e.push(mkTpl("ft_m0", "fitness", "middle", "Process & Timelines", "Workout Routine Card", "5 exercises with sets/reps/rest pills", "fit_workout", 0, "UPPER BODY DAY", "Save this before your next session", {
    badge: "WORKOUT"
  })), e.push(mkTpl("ft_m1", "fitness", "middle", "Data & Graphs", "Macro Split Card", "Protein / Carbs / Fats horizontal bars", "fit_macros", 0, "DAILY MACROS", "Hit your protein target first", {
    badge: "NUTRITION"
  })),  e.push(mkTpl("bs_i1", "business", "intro", "Business & Growth", "Case Study Cover", "Diagonal split photo + bold revenue hook", "biz_cover", 1, "$0 TO $10K/MO\nBREAKDOWN", "The exact offer structure that scaled.", {
    badge: "CASE STUDY"
  })), e.push(mkTpl("bs_m0", "business", "middle", "Comparisons", "Plan A / B / C", "Three-column tiered strategy framework", "plan_abc", 0, "PICK YOUR PATH", "Choose the growth model that fits", {
    badge: "STRATEGY"
  })), e.push(mkTpl("bs_m1", "business", "middle", "Data & Graphs", "Conversion Funnel", "4-stage shrinking trapezoid funnel", "biz_funnel", 0, "CONTENT FUNNEL", "Turn casual views into booked calls", {
    badge: "FUNNEL"
  })),  e.push(mkTpl("hs_i1", "history", "intro", "History & Origins", "Archival Dossier Cover", "Framed archival photo + gold year stamp", "hist_cover", 1, "HOW EMPIRES FELL\nFROM WITHIN", "Three patterns history keeps repeating.", {
    badge: "ARCHIVE"
  })), e.push(mkTpl("hs_m0", "history", "middle", "Timeline", "Era Timeline", "4-date vertical timeline with year badges", "hist_era", 0, "KEY TURNING POINTS", "Four centuries on one vertical rail", {
    badge: "TIMELINE"
  })), e.push(mkTpl("hs_m1", "history", "middle", "Editorial", "Artifact Plaque", "Museum-style photo + historical caption", "hist_artifact", 1, "PRIMARY SOURCE", "What survived tells the real story", {
    badge: "ARTIFACT"
  })),  e.push(mkTpl("trv_i1", "travel", "intro", "Travel & Places", "Boarding Pass Cover", "Route header + postcard photo frame", "trv_cover", 1, "5 DAYS IN TOKYO\nNO TOURIST TRAPS", "Exact neighborhood route we walked.", {
    badge: "ITINERARY"
  })), e.push(mkTpl("trv_m0", "travel", "middle", "Timeline", "Route Stops Card", "Dashed itinerary path + numbered pins", "travel_route", 0, "DAY-BY-DAY ROUTE", "Morning coffee to golden-hour view", {
    badge: "ROUTE"
  })), e.push(mkTpl("md_i1", "mindset", "intro", "Mindset & Vocab", "Glass Journal Cover", "Serene centered quote-style hook card", "mind_cover", 0, "STOP OVERTHINKING.\nSTART SHIPPING V1.", "One mental shift to kill hesitation.", {
    badge: "MINDSET"
  })), e.push(mkTpl("md_m0", "mindset", "middle", "Comparisons", "Mindset Swap", "Old Thought → Reframe dual arrow cards", "mind_swap", 0, "INSTEAD OF THIS...", "Say this to yourself under pressure", {
    badge: "REFRAME"
  })), e.push(mkTpl("md_m1", "mindset", "middle", "Editorial", "Vocab Decoder", "Word, phonetic, definition & practice box", "edu_vocab", 0, "EQUANIMITY", "Staying composed when stakes spike", {
    badge: "VOCAB"
  })), e.push(mkTpl("md_m2", "mindset", "middle", "Editorial", "Self-Coach FAQ", "3-card Q&A myth-buster stack", "edu_faq", 0, "STUCK LATELY?", "Three honest questions to reset fast", {
    badge: "FAQ"
  })),  e.push(mkTpl("mv_m22", "movies", "middle", "Editorial", "Chapter Divider", "Minimalist act break with glowing rules", "chapter_div", 0, "THE SHIFT", "Act II — when every rule breaks.", {
    badge: "ACT II",
    meta: "CHAPTER 02"
  })), e.push(mkTpl("mv_m23", "movies", "middle", "Data & Graphs", "Critics Scorecard", "5-row rating bars + overall score medallion", "scorecard", 0, "FINAL VERDICT", "Balanced craft across every department", {
    badge: "SCORECARD",
    meta: "9.4"
  })), e.push(mkTpl("af_m7", "affairs", "middle", "Comparisons", "Myth vs. Fact", "Side-by-side debunking pairs", "myth_fact", 0, "MYTH VS. FACT", "Separating headlines from verified records", {
    badge: "FACT CHECK"
  })), e.push(mkTpl("tc_m2", "tech", "middle", "Comparisons", "Before / After", "Muted old workflow vs glowing new system", "before_after", 0, "THE UPGRADE", "Cut manual editing time in half", {
    badge: "TRANSFORM",
    meta: "3.4× FASTER"
  })), e.push(mkTpl("bs_m2", "business", "middle", "Editorial", "Recap & Index", "Numbered summary slide before CTA", "recap_toc", 0, "QUICK RECAP", "Save this full index for your team", {
    badge: "INDEX"
  })), e.push(mkTpl("bs_m3", "business", "middle", "Editorial", "Review Proof Card", "5-star quote with verified outcome pill", "review_proof", 0, "CLIENT PROOF", "“Cut our CPA by 38% inside two weeks.”", {
    badge: "VERIFIED",
    meta: "★★★★★  5.0"
  })), e.push(mkTpl("tr_m2", "trending", "middle", "Frameworks", "Decision Tree", "Branching question to Path A or Path B", "decision_tree", 0, "WHICH PATH?", "Start where your leverage is highest", {
    badge: "CHOOSE",
    meta: "SHOULD YOU BUILD OR BUY?"
  })), e.push(mkTpl("mm_m3", "memes", "middle", "Memes & Culture", "Red Flag Strip", "4 bold warning cards with custom badges", "red_flags", 0, "MAJOR RED FLAGS", "Instant skip every single time", {
    badge: "WARNING"
  })), e.push(mkTpl("ds_i1", "design", "intro", "Design & UI", "Grid Spec Cover", "Blueprint crosshair + framed UI showcase", "design_cover", 1, "CLEAN UI RULES", "Five layout fixes that look expensive.", {
    badge: "DESIGN",
    meta: "4:5  •  8PX GRID"
  })), e.push(mkTpl("ds_m0", "design", "middle", "Frameworks", "Color Swatch Board", "4 tall palette swatches with hex & role", "design_palette", 0, "BRAND PALETTE", "Dark obsidian paired with brushed gold", {
    badge: "COLOR"
  })), e.push(mkTpl("ds_m1", "design", "middle", "Editorial", "Type Pairing Spec", "Display + body hierarchy specimen card", "design_type", 0, "TYPE PAIRING", "High-contrast editorial scale that scans", {
    badge: "TYPOGRAPHY",
    lbl1: "OSWALD BOLD",
    lbl2: "INTER REGULAR",
    t1: "Aa Bb Cc 01",
    t2: "Clean body copy reads fast on mobile."
  })),  e.push(mkTpl("cr_i1", "career", "intro", "Career & Focus", "Executive Memo Cover", "Diagonal gold bar + focus pill + portrait", "career_cover", 1, "DEEP WORK\nPLAYBOOK", "Ship twice as much in half the noise.", {
    badge: "FOCUS",
    meta: "MEMO  •  2026"
  })), e.push(mkTpl("cr_m0", "career", "middle", "Frameworks", "Eisenhower 2×2", "Urgent vs Important priority matrix", "career_matrix", 0, "PRIORITY MATRIX", "Protect the quadrant that compounds", {
    badge: "FOCUS"
  })), e.push(mkTpl("cr_m1", "career", "middle", "Data & Graphs", "Habit Streak Grid", "28-day consistency grid + streak stat", "career_habitchain", 0, "28-DAY STREAK", "Small daily reps beat weekend bursts", {
    badge: "HABIT",
    meta: "22 / 28 DAYS"
  })), e.push(mkTpl("mv_m24", "movies", "middle", "Data & Graphs", "Critic vs. Audience", "Dual score gauges + auto gap badge", "critic_clash", 0, "CRITICS VS. AUDIENCE", "Historic split on Rotten Tomatoes", {
    badge: "SCORES",
    meta: "40 PT GAP"
  })), e
}
const ALL_TEMPLATES = buildAllTemplates(),
  UNIQUE_TEMPLATES = ALL_TEMPLATES,
  mkSlot = () => ({
    img: null,
    zoom: 1,
    x: 0,
    y: 0,
    redTint: 0,
    cropL: 0,
    cropR: 0,
    cropT: 0,
    cropB: 0,
    locked: !1
  }),
  AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  NUMS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "12", "20", "50", "100"],
  EMOJIS = ["🔥", "⭐", "✅", "❌", "⚠️", "🚩", "🎬", "🍿", "🏆", "💎", "⚡", "🚀", "💡", "🎯", "📌", "📈", "💰", "🧠", "❤️", "👀", "😂", "🤯", "💀", "👑", "🎵", "📸", "🎨", "🛠️", "📅", "🌍", "✈️", "🏋️", "📚", "⏱️", "🔒", "🔓", "✨", "🎉", "🤝", "💬", "🔁", "🔖", "➡️", "⬇️", "⬆️", "✓", "✕", "•"],
  BADGE_IMG_CACHE = new Map;

const EMOJI_IMG_CACHE = new Map();
function resolveCustomEmoji(val) {
  if (!val || typeof val !== "string") return null;
  const k = val.trim();
  if (!window.HZF_EMOJI_MAP) return null;
  return window.HZF_EMOJI_MAP[k] || null;
}
function getCustomEmojiImg(val) {
  const em = resolveCustomEmoji(val);
  if (!em) return null;
  if (EMOJI_IMG_CACHE.has(em.id)) return EMOJI_IMG_CACHE.get(em.id);
  const im = new Image();
  im.onload = () => {
    if (typeof state !== "undefined" && state.view === "editor" && typeof redraw === "function") redraw();
  };
  im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(em.svg);
  EMOJI_IMG_CACHE.set(em.id, im);
  return im;
}
function copyTextSafe(text, okMsg = "Copied!") {
  const done = () => { if (typeof showToast === "function") showToast(okMsg); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch {}
      document.body.removeChild(ta); done();
    });
  } else {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch {}
    document.body.removeChild(ta); done();
  }
}

const CURTAIN_FRAME_INFO = {
  curtain_single: "Locked Default: 1080×1350 full frame behind curtains & gradient",
  curtain_split_v: "Locked Default: Left 540×1350 / Right 540×1350 behind curtains",
  curtain_split_h: "Locked Default: Top 1080×535 / Bottom 1080×815 behind curtains",
  curtain_split_lbl: "Locked Default: Left 540×1350 / Right 540×1350 behind curtains",
  curtain_triple: "Locked Default: 3 vertical panels (360×1350 each) behind curtains",
  curtain_quad: "Locked Default: 2×2 grid (422×330 each) behind curtains",
  curtain_badge: "Locked Default: 1080×1350 full frame behind curtains & gradient",
  curtain_rank: "Locked Default: 1080×1350 full frame behind curtains & gradient",
  curtain_quote: "Locked Default: 1080×1350 full frame behind curtains & gradient",
  curtain_minimal: "Locked Default: Velvet backdrop (1080×1350, no photo slot)"
};

const GRAPH_LAYOUTS = new Set(["chart_bars","chart_vbars","chart_trend","chart_donut","table_matrix","kpi_deck","fin_budget","fin_compound","fit_macros","biz_funnel","trend_radar","trend_velocity","scorecard","critic_clash","career_habitchain"]);
const GRAPH_CONTROLS_GUIDE = {
  chart_bars: "HORIZONTAL BARS CONTROLS:\n- Tap chart box -> edit Label & numeric Value for each bar.\n- Tap + Add Bar to add (max 7) or x to delete.\n- Percentages & bar widths auto-calculate from Value.\n- Tap text & use Gear Text Scale dial to resize labels.\n- Toggle Graph Shadow (applies ONLY on graph text).\n- Tap JSON / Code to paste bulk bars JSON: bars: [{label, value}].",
  chart_vbars: "VERTICAL BARS CONTROLS:\n- Tap chart box -> edit Label & numeric Value per column.\n- Tap + Add Bar (max 7) or x to remove.\n- Heights auto-scale to the highest value.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).\n- Tap JSON / Code for bulk paste: bars: [{label, value}].",
  chart_donut: "DONUT SPLIT CONTROLS:\n- Tap donut card -> edit segment Label & Value.\n- Shares (%) recalculate automatically to 100%.\n- Tap + Add Bar (max 7) or x to remove.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).\n- Tap JSON / Code for bulk paste: bars: [{label, value}].",
  chart_trend: "DUAL TREND LINE CONTROLS:\n- Edit Series A (Gold) & Series B (Red) legend names.\n- Each row = 1 X-axis point: X-Label | Gold Value | Red Value.\n- Tap + Add Point (max 8) or x to delete (min 2).\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).\n- Tap JSON / Code for bulk paste: trendLabels, trendSeries1, trendSeries2.",
  table_matrix: "DATA MATRIX CONTROLS:\n- Top row edits column headers.\n- Each row edits cell values directly.\n- Tap + Add Row (max 6) or x to delete a row.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).\n- Tap JSON / Code to paste tableCols & tableRows.",
  kpi_deck: "KPI SNAPSHOT CONTROLS:\n- Tap KPI card -> edit Metric Label, Big Value, and Change (delta).\n- Tap + Add KPI (max 3) or x to delete.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).\n- Tap JSON / Code to paste kpis: [{label, value, delta}].",
  fin_budget: "50/30/20 BUDGET SPLIT CONTROLS:\n- Edit Bucket Name, Share %, and Description.\n- Proportional bar recalculates automatically.\n- Tap + Add Card (max 4) or x to delete.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).",
  fin_compound: "COMPOUNDING LADDER CONTROLS:\n- Edit Year label, Display Value, and Bar Height (1-100).\n- Tap + Add Card (max 6) or x to delete.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).",
  fit_macros: "MACRO SPLIT CONTROLS:\n- Edit Macro name, Grams text, and Bar % (0-100).\n- Tap + Add Card (max 4) or x to delete.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).",
  biz_funnel: "CONVERSION FUNNEL CONTROLS:\n- Edit Stage name, % metric, and Description.\n- Tap + Add Card (max 5) or x to delete.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).",
  trend_radar: "HYPE QUADRANT CONTROLS:\n- Edit all 4 quadrant titles & subtitles.\n- Quadrant 2 is highlighted in crimson/gold.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).",
  trend_velocity: "ADOPTION CURVE CONTROLS:\n- Edit each curve point: Stage Label & Height (1-100).\n- Tap + Add Point (max 6) or x to delete.\n- Line curve & point markers auto-redraw smoothly.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).",
  scorecard: "CRITICS SCORECARD CONTROLS:\n- Tap gold badge to pick A-Z, 1-9, Custom Emoji, or Image.\n- Edit Category name & Score (0-100).\n- Tap Overall Score on canvas to edit final rating & scale.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).",
  critic_clash: "CRITIC VS AUDIENCE CONTROLS:\n- Tap cards to edit Critics %, Audience %, and optional 3rd/4th notes.\n- Point gap pill calculates automatically from the first 2 cards.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only).",
  career_habitchain: "HABIT STREAK GRID CONTROLS:\n- Edit Day label, Habit name, and Done (1 or 0).\n- Tap streak badge pill to edit text & scale.\n- Tap text & use Gear Text Scale dial. Graph Shadow (on-graph only)."
};
function getGraphGuide(layout) {
  return GRAPH_CONTROLS_GUIDE[layout] || "GRAPH / DATA CONTROLS:\n- Tap chart/card on slide to open controls.\n- Add, edit, or delete rows/points inline.\n- Tap text & use Gear Text Scale dial to resize labels.\n- Toggle Graph Shadow (applies ONLY while on graph).\n- Use JSON / Code button for copy-paste editing.";
}
function withGraphShadow(ctx, mini, fn) {
  const on = !mini && state.d.graphShadow !== false;
  ctx.save();
  if (on) {
    ctx.shadowColor = "rgba(0,0,0,0.55)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2;
  } else {
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";
  }
  fn();
  ctx.shadowBlur = 0;
  ctx.shadowColor = "transparent";
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  ctx.restore();
}
function gScale() {
  return Math.max(0.5, Math.min(2.0, (Number(state.d.graphTextScale) || 100) / 100));
}

function getBadgeImg(e) {
  if (!e || !e.startsWith("data:")) return null;
  if (BADGE_IMG_CACHE.has(e)) return BADGE_IMG_CACHE.get(e);
  const t = new Image;
  return t.onload = () => {
    "editor" === state.view && redraw()
  }, t.src = e, BADGE_IMG_CACHE.set(e, t), t
}

function drawBadgeContent(e, t, a, l, o, r = "#F3DA8A", s = "Oswald,sans-serif") {
  const i = t && t.img ? getBadgeImg(t.img) : null;
  if (i && i.complete && i.naturalWidth > 0) {
    e.save(), e.beginPath(), e.arc(a, l, .86 * o, 0, 2 * Math.PI), e.clip();
    const sc = Math.max(1.72 * o / i.naturalWidth, 1.72 * o / i.naturalHeight);
    e.drawImage(i, a - i.naturalWidth * sc / 2, l - i.naturalHeight * sc / 2, i.naturalWidth * sc, i.naturalHeight * sc);
    e.restore();
    return;
  }
  const n = String(t && void 0 !== t.a ? t.a : "");
  const em = resolveCustomEmoji(n);
  if (em) {
    const ei = getCustomEmojiImg(n);
    if (ei && ei.complete && ei.naturalWidth > 0) {
      const sz = o * 1.48;
      e.save();
      e.shadowColor = "rgba(0,0,0,0.65)";
      e.shadowBlur = 6;
      e.drawImage(ei, a - sz / 2, l - sz / 2, sz, sz);
      e.restore();
      return;
    }
    e.save(), e.font = `700 ${Math.round(o * 0.95)}px ${s}`, e.fillStyle = r, e.textAlign = "center", e.textBaseline = "middle", e.fillText(em.char, a, l + 1, 2.4 * o), e.restore();
    return;
  }
  n && (e.save(), e.font = `700 ${Math.round(n.length>3?.66*o:o)}px ${s}`, e.fillStyle = r, e.textAlign = "center", e.textBaseline = "middle", e.fillText(n, a, l + 1, 2.4 * o), e.restore())
}
const DEF_CARDS = {
    fin_cover: [{
      a: "SAVE",
      b: "50%",
      c: ""
    }, {
      a: "INVEST",
      b: "30%",
      c: ""
    }, {
      a: "ENJOY",
      b: "20%",
      c: ""
    }],
    sci_formula: [{
      a: "E",
      b: "Energy",
      c: "Total mass-energy"
    }, {
      a: "m",
      b: "Mass",
      c: "Matter at rest (kg)"
    }, {
      a: "c²",
      b: "Light²",
      c: "9 × 10¹⁶ m²/s²"
    }],
    sci_experiment: [{
      a: "01",
      b: "HYPOTHESIS",
      c: "Gravity bends the path of light around massive objects."
    }, {
      a: "02",
      b: "METHOD",
      c: "Measure apparent star positions during the 1919 solar eclipse."
    }, {
      a: "03",
      b: "RESULT",
      c: "Observed deflection matched Einstein’s prediction."
    }],
    tech_stack: [{
      a: "L1",
      b: "INTERFACE",
      c: "Clean UX, instant feedback & clear prompts"
    }, {
      a: "L2",
      b: "ORCHESTRATION",
      c: "Agents, routing, memory & tool calls"
    }, {
      a: "L3",
      b: "MODELS & DATA",
      c: "Reasoning core + verified retrieval"
    }, {
      a: "L4",
      b: "INFRASTRUCTURE",
      c: "Fast caching, evals & zero-downtime deploy"
    }],
    tech_workflow: [{
      a: "📄",
      b: "INPUT",
      c: "Raw brief + constraints"
    }, {
      a: "⚡",
      b: "PROCESS",
      c: "AI structures & verifies"
    }, {
      a: "✦",
      b: "OUTPUT",
      c: "Ship-ready carousel"
    }],
    fin_budget: [{
      a: "NEEDS",
      b: "50",
      c: "Rent, bills, groceries & transit"
    }, {
      a: "WANTS",
      b: "30",
      c: "Dining, hobbies & upgrades"
    }, {
      a: "SAVE",
      b: "20",
      c: "Index funds & emergency cash"
    }],
    fin_compound: [{
      a: "YR 1",
      b: "$3.6K",
      c: "14"
    }, {
      a: "YR 5",
      b: "$21K",
      c: "28"
    }, {
      a: "YR 10",
      b: "$52K",
      c: "44"
    }, {
      a: "YR 20",
      b: "$152K",
      c: "70"
    }, {
      a: "YR 30",
      b: "$365K",
      c: "100"
    }],
    fit_workout: [{
      a: "01",
      b: "Incline DB Press",
      c: "4 × 8–10 • 90s rest"
    }, {
      a: "02",
      b: "Weighted Pull-Ups",
      c: "4 × 6–8 • 120s rest"
    }, {
      a: "03",
      b: "Seated Cable Row",
      c: "3 × 10–12 • 75s rest"
    }, {
      a: "04",
      b: "Lateral Raises",
      c: "3 × 15–20 • 60s rest"
    }, {
      a: "05",
      b: "Cable Face Pulls",
      c: "3 × 15 • 60s rest"
    }],
    fit_macros: [{
      a: "PROTEIN",
      b: "160g",
      c: "40"
    }, {
      a: "CARBS",
      b: "200g",
      c: "35"
    }, {
      a: "FATS",
      b: "65g",
      c: "25"
    }],
    plan_abc: [{
      a: "A",
      b: "FAST START",
      c: "Low cost, ship in 48 hours and test demand."
    }, {
      a: "B",
      b: "BEST FIT",
      c: "Balanced effort, repeatable system, real upside."
    }, {
      a: "C",
      b: "ALL IN",
      c: "High leverage play once proof works."
    }],
    biz_funnel: [{
      a: "DISCOVER",
      b: "100%",
      c: "Reels, carousels & hooks"
    }, {
      a: "ENGAGE",
      b: "32%",
      c: "Saves, shares & replies"
    }, {
      a: "TRUST",
      b: "12%",
      c: "DM keyword lead magnet"
    }, {
      a: "CONVERT",
      b: "4%",
      c: "Clients & recurring buyers"
    }],
    hist_era: [{
      a: "1450",
      b: "PRINTING ERA",
      c: "Knowledge spreads beyond monasteries."
    }, {
      a: "1760",
      b: "STEAM POWER",
      c: "Factories reshape cities and trade."
    }, {
      a: "1969",
      b: "ORBITAL AGE",
      c: "Humanity lands on another world."
    }, {
      a: "2026",
      b: "AGENTIC AI",
      c: "Software begins reasoning and acting."
    }],
    travel_route: [{
      a: "08:30",
      b: "COFFEE & MARKET",
      c: "Start early before crowds arrive."
    }, {
      a: "11:00",
      b: "OLD QUARTER WALK",
      c: "Best street photography lighting."
    }, {
      a: "14:30",
      b: "LOCAL LUNCH SPOT",
      c: "Two blocks off the main avenue."
    }, {
      a: "17:45",
      b: "SUNSET VIEWPOINT",
      c: "Arrive 30 min before golden hour."
    }],
    trv_tips: [{
      a: "01",
      b: "TRANSIT CARD",
      c: "Buy IC card at arrival gate."
    }, {
      a: "02",
      b: "CASH BACKUP",
      c: "Carry small notes for street stalls."
    }, {
      a: "03",
      b: "OFF-PEAK",
      c: "Visit shrines before 8:00 AM."
    }, {
      a: "04",
      b: "ESIM READY",
      c: "Activate data before landing."
    }],
    trend_radar: [{
      a: "SLEEPER HIT",
      b: "Low hype • High value",
      c: ""
    }, {
      a: "MEGA TREND",
      b: "High hype • High value",
      c: ""
    }, {
      a: "DEAD NOISE",
      b: "Low hype • Low value",
      c: ""
    }, {
      a: "FLASH PAN",
      b: "High hype • Low value",
      c: ""
    }],
    trend_velocity: [{
      a: "NICHE",
      b: "18",
      c: ""
    }, {
      a: "EARLY WAVE",
      b: "46",
      c: ""
    }, {
      a: "PEAK HYPE",
      b: "86",
      c: ""
    }, {
      a: "SATURATED",
      b: "60",
      c: ""
    }],
    mind_swap: [{
      a: "“I’m not ready yet.”",
      b: "“I learn fastest by shipping v1.”",
      c: ""
    }, {
      a: "“What if it fails?”",
      b: "“What if it works better than planned?”",
      c: ""
    }, {
      a: "“I don’t have time.”",
      b: "“This isn’t my top priority today.”",
      c: ""
    }],
    edu_faq: [{
      a: "Q1",
      b: "Is this worth starting now?",
      c: "Yes — small loops beat waiting for perfect timing."
    }, {
      a: "Q2",
      b: "What is the #1 mistake?",
      c: "Skipping fundamentals to chase quick hacks."
    }, {
      a: "Q3",
      b: "How soon do results show?",
      c: "Visible traction usually hits in 4–6 focused weeks."
    }],
    meme_tier: [{
      a: "S",
      b: "ESTABLISH MOOD",
      c: ""
    }, {
      a: "A",
      b: "BUILD PRESSURE",
      c: ""
    }, {
      a: "B",
      b: "SHIFT TENSION",
      c: ""
    }, {
      a: "C",
      b: "DELIVER PAYOFF",
      c: ""
    }, {
      a: "F",
      b: "LEAVE AN ECHO",
      c: ""
    }],
    meme_bingo: [{
      a: "TILE 1",
      b: "",
      c: ""
    }, {
      a: "TILE 2",
      b: "",
      c: ""
    }, {
      a: "TILE 3",
      b: "",
      c: ""
    }, {
      a: "TILE 4",
      b: "",
      c: ""
    }, {
      a: "FREE SPACE",
      b: "",
      c: ""
    }, {
      a: "TILE 6",
      b: "",
      c: ""
    }, {
      a: "TILE 7",
      b: "",
      c: ""
    }, {
      a: "TILE 8",
      b: "",
      c: ""
    }, {
      a: "TILE 9",
      b: "",
      c: ""
    }],
    meme_chat: [{
      a: "THEM",
      b: "Just one episode tonight?",
      c: ""
    }, {
      a: "ME",
      b: "Absolutely. Sleeping by 11 PM.",
      c: ""
    }, {
      a: "THEM",
      b: "It is 3:42 AM right now.",
      c: ""
    }, {
      a: "ME",
      b: "Okay one more.",
      c: ""
    }],
    critic_clash: [{
      a: "🍅",
      b: "CRITICS SCORE",
      c: "44"
    }, {
      a: "🍿",
      b: "AUDIENCE SCORE",
      c: "84"
    }, {
      a: "⭐",
      b: "IMDB RATING",
      c: "71"
    }],
    scorecard: [{
      a: "🎬",
      b: "DIRECTING",
      c: "95"
    }, {
      a: "✍️",
      b: "WRITING",
      c: "90"
    }, {
      a: "🎭",
      b: "ACTING",
      c: "96"
    }, {
      a: "🎵",
      b: "SCORE",
      c: "92"
    }, {
      a: "⏱️",
      b: "PACING",
      c: "88"
    }],
    myth_fact: [{
      a: "MYTH",
      b: "Longer carousels always lose reach.",
      c: "Saves & dwell time drive distribution."
    }, {
      a: "MYTH",
      b: "Fancy fonts look more premium.",
      c: "Two crisp fonts scan 3× faster."
    }, {
      a: "MYTH",
      b: "Post daily to beat the algorithm.",
      c: "Three killer posts beat seven fillers."
    }],
    before_after: [{
      a: "OLD WAY",
      b: "Manual edits in 3 apps",
      c: "4 hours per carousel • inconsistent look"
    }, {
      a: "NEW WAY",
      b: "One locked HZF template system",
      c: "18 minutes per carousel • studio consistency"
    }],
    recap_toc: [{
      a: "01",
      b: "HOOK COVER",
      c: "One clear promise above the fold"
    }, {
      a: "02",
      b: "CORE CONTEXT",
      c: "Why this matters right now"
    }, {
      a: "03",
      b: "ACTION STEPS",
      c: "Visual proof on every swipe"
    }, {
      a: "04",
      b: "SINGLE CTA",
      c: "One save, share, or comment ask"
    }],
    decision_tree: [{
      a: "A",
      b: "MOVE FAST",
      c: "Low risk, ship v1 today, test demand."
    }, {
      a: "B",
      b: "BUILD DEEP",
      c: "Higher craft, long-term brand moat."
    }],
    red_flags: [{
      a: "🚩",
      b: "NO CLEAR HOOK",
      c: "Slide 1 hides the point"
    }, {
      a: "⚠️",
      b: "WALL OF TEXT",
      c: "Over 45 words per frame"
    }, {
      a: "💀",
      b: "TINY CONTRAST",
      c: "Unreadable on dim screens"
    }, {
      a: "❌",
      b: "NO CTA ASK",
      c: "Viewers scroll right past"
    }],
    design_palette: [{
      a: "#080709",
      b: "OBSIDIAN",
      c: "Base • 18:1"
    }, {
      a: "#7A0D18",
      b: "CRIMSON",
      c: "Accent • Glow"
    }, {
      a: "#D4AF5A",
      b: "GOLD",
      c: "Primary • Foil"
    }, {
      a: "#F2EFE9",
      b: "IVORY",
      c: "Ink • 16:1"
    }],
    career_matrix: [{
      a: "1",
      b: "DO FIRST",
      c: "Urgent & Important"
    }, {
      a: "2",
      b: "SCHEDULE",
      c: "Deep leverage work"
    }, {
      a: "3",
      b: "DELEGATE",
      c: "Urgent low-value"
    }, {
      a: "4",
      b: "DELETE",
      c: "Noise & distractions"
    }],
    career_habitchain: [{
      a: "1",
      b: "DEEP WORK",
      c: "1"
    }, {
      a: "2",
      b: "SHIP V1",
      c: "1"
    }, {
      a: "3",
      b: "READ 20M",
      c: "1"
    }, {
      a: "4",
      b: "NO SCROLL",
      c: "0"
    }, {
      a: "5",
      b: "REVIEW",
      c: "1"
    }, {
      a: "6",
      b: "TRAIN",
      c: "1"
    }, {
      a: "7",
      b: "REST",
      c: "1"
    }]
  },
  BADGE_LAYOUTS = new Set(["meme_tier", "fit_workout", "hist_era", "edu_faq", "sci_experiment", "tech_workflow", "travel_route", "trv_tips", "sci_formula", "plan_abc", "scorecard", "critic_clash", "recap_toc", "decision_tree", "red_flags", "career_matrix"]),
  DEF_META = {
    news_cover: {
      meta: "SWIPE FOR FULL BRIEFING"
    },
    news_masthead: {
      meta: "VERIFIED • HZF EDITORIAL"
    },
    chart_vbars: {
      meta: "SOURCE: VERIFIED DATA"
    },
    biz_cover: {
      meta: "CASE STUDY  •  REVENUE BREAKDOWN  •  SWIPE →"
    },
    trend_pulse_cover: {
      lbl1: "MOMENTUM: HIGH VELOCITY",
      meta: "↑ +312%"
    },
    sci_cover: {
      meta: "FIELD NOTE  •  COORDINATE 42.3°N  •  SWIPE TO DECODE"
    },
    tech_cover: {
      lbl1: "hzf-ai://workflow-v2",
      meta: "> RUN BREAKDOWN_SERIES --SWIPE"
    },
    fit_cover: {
      meta: "10-MIN RESET"
    },
    hist_cover: {
      meta: "ARCHIVE  •  EST. 1450"
    },
    trv_cover: {
      lbl1: "ISB  ✈  TYO",
      meta: "BOARDING PASS  •  5 DAYS"
    },
    mind_cover: {
      meta: "DAILY REFRAME  •  SWIPE SLOWLY"
    },
    sci_formula: {
      meta: "E  =  m · c²"
    },
    hist_artifact: {
      meta: "MUSEUM PLAQUE  •  CIRCA 1600s"
    },
    edu_vocab: {
      lbl1: "WORD / CONCEPT",
      meta: "/  key concept  •  noun  /",
      quote: "“Use this mental model on your next big call.”"
    },
    chapter_div: {
      meta: "CHAPTER 02"
    },
    critic_clash: {
      meta: "40 PT GAP"
    },
    scorecard: {
      meta: "9.4"
    },
    before_after: {
      meta: "3.4× FASTER"
    },
    review_proof: {
      meta: "★★★★★  5.0",
      lbl1: "VERIFIED CLIENT",
      t1: "SANA K. — FOUNDER"
    },
    decision_tree: {
      meta: "SHOULD YOU BUILD OR BUY?"
    },
    design_cover: {
      meta: "4:5  •  8PX GRID"
    },
    design_type: {
      lbl1: "OSWALD BOLD",
      lbl2: "INTER REGULAR",
      t1: "Aa Bb Cc 01",
      t2: "Clean body copy reads fast on mobile."
    },
    career_cover: {
      meta: "MEMO  •  2026"
    },
    career_habitchain: {
      meta: "22 / 28 DAYS"
    },
    outro_briefing: {
      meta: "PRESS BRIEFING  •  VERIFIED",
      lbl1: "FOLLOW FOR WEEKLY BRIEFS",
      quote: "Sources verified before publishing"
    },
    outro_poll: {
      meta: "COMMUNITY VOTE  •  A OR B",
      lbl1: "OPTION A",
      t1: "Classic wins",
      lbl2: "OPTION B",
      t2: "New era wins",
      quote: "Best take gets pinned tonight"
    },
    outro_bookmark: {
      meta: "HIGH-SAVE VAULT",
      lbl1: "SAVE FOR LATER  ✦",
      quote: "Keep this slide in your collection"
    },
    sci_outro: {
      meta: "LAB SHEET  •  DM TRIGGER",
      lbl1: "COMMENT “SPACE”  →",
      quote: "Cheat sheet delivered instantly"
    },
    tech_outro: {
      meta: "PROMPT PACK  •  DM TRIGGER",
      lbl1: "COMMENT “STACK”  →",
      quote: "Copy-paste templates in your DMs"
    },
    fin_outro: {
      meta: "FREE TRACKER  •  DM TRIGGER",
      lbl1: "COMMENT “BUDGET”  →",
      quote: "Google Sheet sent immediately"
    },
    fit_outro: {
      meta: "GYM LOG  •  DM TRIGGER",
      lbl1: "COMMENT “PLAN”  →",
      quote: "4-week split sent to your inbox"
    },
    biz_outro: {
      meta: "SWIPE FILE  •  DM TRIGGER",
      lbl1: "COMMENT “PLAYBOOK”  →",
      quote: "Full offer deck delivered via DM"
    },
    hist_outro: {
      meta: "READING LIST  •  DM TRIGGER",
      lbl1: "COMMENT “HISTORY”  →",
      quote: "5 primary-source books sent"
    },
    trv_outro: {
      meta: "GOOGLE MAPS  •  DM TRIGGER",
      lbl1: "COMMENT “MAP”  →",
      quote: "All 18 pinned stops included"
    },
    mind_outro: {
      meta: "JOURNAL PACK  •  DM TRIGGER",
      lbl1: "COMMENT “RESET”  →",
      quote: "7 daily prompts delivered via DM"
    },
    design_outro: {
      meta: "DESIGN KIT  •  DM TRIGGER",
      lbl1: "COMMENT “KIT”  →",
      quote: "Figma variables & tokens sent"
    },
    career_outro: {
      meta: "NOTION SYSTEM  •  DM TRIGGER",
      lbl1: "COMMENT “SYSTEM”  →",
      quote: "Daily review & sprint board included"
    }
  },
  cloneCards = e => (DEF_CARDS[e] || []).map((e => ({
    ...e
  }))),
  getCards = (e, t, a) => !a && Array.isArray(t.cards) ? t.cards : DEF_CARDS[e] || [],
  hasImg = e => e && e.complete && e.naturalWidth > 0,
  state = {
    view: "home",
    homeTab: "sequence",
    seqScope: "all",
    niche: "movies",
    section: "intro",
    tplMode: "all",
    search: "",
    cat: "All",
    openGroups: {},
    tplId: "mv_i1",
    outroIcon: "share",
    selected: null,
    activeSlot: 0,
    d: {
      badge: "TOP PICK",
      counterCur: 1,
      counterTot: 8,
      counterBtn: { a: "", img: null },
      headline: "MOVIE RED FLAGS",
      headlineSize: 82,
      headlineScale: 100,
      headAlign: "auto",
      subheadline: "Which one ruins the movie for you?",
      subSize: 34,
      subScale: 100,
      subAlign: "auto",
      quoteAlign: "auto",
      badgeScale: 100,
      lbl1Scale: 100,
      lbl2Scale: 100,
      t1Scale: 100,
      t2Scale: 100,
      metaScale: 100,
      quoteScale: 100,
      counterScale: 100,
      progOffset: 0,
      progH: 6,
      graphTextScale: 100,
      graphShadow: !0,
      chartCfg: {
        scaleMode: "auto", min: 0, max: 100, prefix: "", suffix: "", decimals: 0,
        showValue: true, showPercent: true, centerMode: "percent", centerText: "",
        overallLabel: "OVERALL SCORE", gapLabel: "POINT GAP", starMax: 5, showGrid: true, colors: []
      },
      motion: {
        enabled: false, preset: "cinema_rise", duration: 4.0, fps: 30, loop: true,
        introDur: 0.9, holdDur: 2.4, outroDur: 0.7, easing: "easeOutCubic", stagger: 0.12,
        textAnim: "rise_fade", dataAnim: "grow_count", cardAnim: "slide_up",
        imageAnim: "ken_burns_in", imageIntensity: 8, bgAnim: "subtle_pulse"
      },
      itemMotion: {},
      trendName1: "SERIES A",
      trendName2: "SERIES B",
      meta: "01:14 • STUDY",
      lbl1: "IF YOU LOVED",
      lbl2: "WATCH INSTEAD",
      frameShape: "wide",
      frameScale: 100,
      frameRadius: "round",
      framePos: "bottom",
      frameBorder: "gold",
      gridFlip: !1,
      quoteStyle: "bar",
      t1: "THE MARTIAN",
      t2: "PROSPECT",
      quote: "Cinema is what is in the frame and what is left out.",
      slots: [mkSlot(), mkSlot(), mkSlot(), mkSlot(), mkSlot(), mkSlot()],
      cards: [],
      listItems: [{
        title: "ESTABLISH MOOD",
        desc: "Open on strong contrast and texture first."
      }, {
        title: "BUILD PRESSURE",
        desc: "Tight framing raises the stakes cleanly."
      }, {
        title: "SHIFT TENSION",
        desc: "Hold silence right before the reveal."
      }, {
        title: "DELIVER PAYOFF",
        desc: "Resolve the visual tension with one turn."
      }, {
        title: "LEAVE AN ECHO",
        desc: "End on a frame viewers remember."
      }],
      kpis: [{
        label: "TOTAL",
        value: "$1.20B",
        delta: "+12.5%"
      }, {
        label: "PRIMARY",
        value: "$540M",
        delta: "45%"
      }, {
        label: "SECONDARY",
        value: "$660M",
        delta: "55%"
      }],
      bars: [{
        label: "GROUP A",
        value: 540
      }, {
        label: "GROUP B",
        value: 264
      }, {
        label: "GROUP C",
        value: 192
      }, {
        label: "GROUP D",
        value: 108
      }, {
        label: "OTHER",
        value: 96
      }],
      tableCols: ["ITEM", "FORMAT", "SPEC", "SCORE"],
      tableRows: [
        ["ALPHA", "4K HDR", "12-CH", "98"],
        ["BETA", "1080P", "ATMOS", "94"],
        ["GAMMA", "4K", "5.1", "90"],
        ["DELTA", "HD", "STEREO", "84"]
      ],
      trendLabels: ["Q1", "Q2", "Q3", "Q4"],
      trendSeries1: [42, 58, 71, 86],
      trendSeries2: [28, 39, 52, 64]
    }
  };
let HIT_REGIONS = [];

function addHit(e, t, a, l, o, r = 0) {
  HIT_REGIONS.push({
    type: e,
    idx: r,
    x: t,
    y: a,
    w: l,
    h: o
  })
}
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(e) {
  toastEl.textContent = e, toastEl.classList.add("show"), clearTimeout(toastTimer), toastTimer = setTimeout((() => toastEl.classList.remove("show")), 2e3)
}

function esc(e) {
  return String(e || "").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function rr(e, t, a, l, o, r) {
  const s = Math.min(r, l / 2, o / 2);
  e.beginPath(), e.moveTo(t + s, a), e.arcTo(t + l, a, t + l, a + o, s), e.arcTo(t + l, a + o, t, a + o, s), e.arcTo(t, a + o, t, a, s), e.arcTo(t, a, t + l, a, s), e.closePath()
}

function wrap(e, t, a) {
  const l = [];
  return String(t || "").split("\n").forEach((t => {
    const o = t.trim().split(/\s+/).filter(Boolean);
    if (!o.length) return void l.push("");
    let r = o[0];
    for (let t = 1; t < o.length; t++) {
      const s = r + " " + o[t];
      e.measureText(s).width <= a ? r = s : (l.push(r), r = o[t])
    }
    l.push(r)
  })), l
}

function getTpl(e) {
  return ALL_TEMPLATES.find((t => t.id === (e || state.tplId))) || ALL_TEMPLATES[0]
}

function progPct() {
  const e = Math.max(0, Number(state.d.counterCur) || 0),
    t = Math.max(1, Number(state.d.counterTot) || 1);
  return Math.max(0, Math.min(100, e / t * 100))
}

function drawSlot(e, t, a, l, o, r, s = {}) {
  const i = s.circle ? 0 : s.radius || 0,
    n = !!s.circle,
    d = !1 !== s.record;
  e.save(), n ? (e.beginPath(), e.arc(a + o / 2, l + r / 2, Math.min(o, r) / 2, 0, 2 * Math.PI), e.clip()) : i > 0 ? (rr(e, a, l, o, r, i), e.clip()) : (e.beginPath(), e.rect(a, l, o, r), e.clip());
  const c = e.createRadialGradient(a + o / 2, l + .35 * r, 8, a + o / 2, l + r / 2, .75 * Math.max(o, r));
  if (c.addColorStop(0, "#211718"), c.addColorStop(1, "#0B090A"), e.fillStyle = c, e.fillRect(a, l, o, r), t && t.img) {
    const s = t.img.naturalWidth || t.img.width,
      i = t.img.naturalHeight || t.img.height,
      n = (t.cropL || 0) / 100,
      d = (t.cropR || 0) / 100,
      c = (t.cropT || 0) / 100,
      S = (t.cropB || 0) / 100,
      p = a + o * n,
      h = l + r * c,
      u = Math.max(4, o * Math.max(.05, 1 - n - d)),
      m = Math.max(4, r * Math.max(.05, 1 - c - S)),
      _msImg = window._M_STATE,
      _sKey = (typeof s.slotIndex === "number") ? `slot_${s.slotIndex}` : "",
      _sCfg = (_msImg && _msImg.active && _sKey && _msImg.itemMotion && _msImg.itemMotion[_sKey] && _msImg.itemMotion[_sKey].enabled) ? _msImg.itemMotion[_sKey] : null,
      _imMul = 1, _imDx = 0, _imDy = 0,
      _imNoop = _sCfg ? (() => {
        const amt = Math.max(0, Math.min(30, Number(_sCfg.intensity) || 8)) / 100;
        const tSec = _msImg.tSec || 0;
        const dly = Math.max(0, Number(_sCfg.delay) || 0);
        const dur = Math.max(0.2, Number(_sCfg.duration) || 4);
        const u = Math.max(0, Math.min(1, (tSec - dly) / dur));
        const ia = _sCfg.effect || "ken_burns_in";
        if (ia === "ken_burns_in") _imMul = 1 + amt * u;
        else if (ia === "ken_burns_out") _imMul = (1 + amt) - amt * u;
        else if (ia === "pan_left") { _imMul = 1 + amt; _imDx = (amt * 0.45 * o) * (0.5 - u); }
        else if (ia === "pan_right") { _imMul = 1 + amt; _imDx = (amt * 0.45 * o) * (u - 0.5); }
        else if (ia === "float") { _imMul = 1 + amt * 0.4; _imDy = Math.sin(u * Math.PI * 2) * (amt * 48); }
        return 0;
      })() : 0,
      f = Math.max(o / s, r / i) * (t.zoom || 1) * _imMul,
      g = s * f,
      E = i * f,
      A = a + (o - g) / 2 + (t.x || 0) + _imDx,
      b = l + (r - E) / 2 + (t.y || 0) + _imDy;
    e.save(), e.beginPath(), e.rect(p, h, u, m), e.clip(), e.drawImage(t.img, A, b, g, E);
    const _ = t && t.redTint ? t.redTint / 100 : 0;
    _ > 0 && (e.globalCompositeOperation = "multiply", e.fillStyle = `rgba(166,28,40,${.72*_})`, e.fillRect(p, h, u, m), e.globalCompositeOperation = "screen", e.fillStyle = `rgba(122,13,24,${.3*_})`, e.fillRect(p, h, u, m)), e.restore()
  } else e.strokeStyle = "rgba(181,148,78,0.42)", e.lineWidth = 2, e.setLineDash([10, 8]), e.strokeRect(a + 20, l + 20, Math.max(10, o - 40), Math.max(10, r - 40)), e.setLineDash([]), e.fillStyle = COL.gold, e.font = "600 22px Inter,sans-serif", e.textAlign = "center", e.textBaseline = "middle", e.fillText(s.placeholder || "PHOTO", a + o / 2, l + r / 2);
  if (e.restore(), !1 !== s.border) {
    e.save();
    const t = e.createLinearGradient(a, l, a + o, l + r);
    if (t.addColorStop(0, "#F5E2AA"), t.addColorStop(.45, s.borderColor || COL.rule), t.addColorStop(1, "rgba(181,148,78,0.48)"), e.strokeStyle = s.borderColor ? s.borderColor : t, e.lineWidth = s.borderWidth || 3.8, s.mini || (e.shadowColor = "rgba(0,0,0,0.68)", e.shadowBlur = 24, e.shadowOffsetY = 8), n ? (e.beginPath(), e.arc(a + o / 2, l + r / 2, Math.min(o, r) / 2, 0, 2 * Math.PI), e.stroke()) : i > 0 ? (rr(e, a, l, o, r, i), e.stroke()) : e.strokeRect(a, l, o, r), e.shadowBlur = 0, e.shadowOffsetY = 0, !n && i >= 6) {
      const t = Math.max(2, i - 2);
      e.beginPath(), e.moveTo(a + t, l + 2), e.lineTo(a + o - t, l + 2), e.strokeStyle = "rgba(255,248,228,0.22)", e.lineWidth = 1.2, e.stroke()
    }
    e.restore()
  }
  d && "number" == typeof s.slotIndex && addHit("slot", a, l, o, r, s.slotIndex)
}

window._M_STATE = null;
function _mItemP(idx, baseDelay = 0) {
  const ms = window._M_STATE;
  if (!ms || !ms.active) return 1;
  const st = Math.max(0, Number(ms.stagger) || 0.12);
  const dur = Math.max(0.18, Number(ms.introFrac) || 0.25);
  const start = Math.min(0.65, baseDelay + idx * st * 0.28);
  const raw = (ms.u - start) / dur;
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  return Math.max(0, Math.min(1, (ms.easeFn || (x => x))(raw)));
}
function drawCard(e, t, a, l, o, r = 12, s = {}) {
  e.save();
  !1 !== s.shadow && (e.shadowColor = "rgba(0,0,0,0.62)", e.shadowBlur = 10, e.shadowOffsetY = 10), rr(e, t, a, l, o, r);
  const i = e.createLinearGradient(t, a, t + .5 * l, a + o);
  i.addColorStop(0, s.top || "rgba(58,34,38,0.44)"), i.addColorStop(.48, "rgba(24,14,17,0.54)"), i.addColorStop(1, s.bot || "rgba(12,8,10,0.64)"), e.fillStyle = i, e.fill(), e.shadowBlur = 0, e.shadowOffsetY = 0, e.save(), rr(e, t + 1, a + 1, l - 2, o - 2, Math.max(1, r - 1)), e.clip();
  const n = e.createLinearGradient(t, a, t + .62 * l, a + .62 * o);
  n.addColorStop(0, "rgba(168,30,44,0.12)"), n.addColorStop(.32, "rgba(122,18,28,0.05)"), n.addColorStop(.62, "rgba(122,18,28,0)"), n.addColorStop(1, "rgba(212,175,90,0.06)"), e.fillStyle = n, e.fillRect(t, a, l, o);
  const d = e.createLinearGradient(t, a, t + .38 * l, a + .28 * o);
  d.addColorStop(0, "rgba(255,228,224,0.075)"), d.addColorStop(1, "rgba(255,228,224,0)"), e.fillStyle = d, e.beginPath(), e.moveTo(t, a), e.lineTo(t + .42 * l, a), e.lineTo(t, a + Math.min(.42 * o, 120)), e.closePath(), e.fill(), rr(e, t + 2, a + 2, l - 4, o - 4, Math.max(1, r - 2)), e.strokeStyle = "rgba(243,212,196,0.09)", e.lineWidth = 1.1, e.stroke(), e.restore();
  const c = e.createLinearGradient(t, a, t + l, a + o);
  c.addColorStop(0, s.stroke || "rgba(243,218,138,0.78)"), c.addColorStop(.4, s.strokeMid || "rgba(212,175,90,0.52)"), c.addColorStop(.75, "rgba(181,148,78,0.32)"), c.addColorStop(1, "rgba(243,218,138,0.56)"), rr(e, t, a, l, o, r), e.strokeStyle = s.solidStroke || c, e.lineWidth = s.lw || 2.2, e.stroke();
  const S = e.createLinearGradient(t + r, 0, t + l - r, 0);
  S.addColorStop(0, "rgba(243,218,138,0.28)"), S.addColorStop(.5, "rgba(243,218,138,0.16)"), S.addColorStop(1, "rgba(212,175,90,0.05)"), e.beginPath(), e.moveTo(t + r, a + 1.2), e.lineTo(t + l - r, a + 1.2), e.strokeStyle = S, e.lineWidth = 1.4, e.stroke(), e.restore()
}

function drawBadge(e, t, a, l, o = {}, r = !0, s = "badge") {
  const i = String(t || "").trim().toUpperCase();
  if (!i) return;
  const sc = o.mini ? 1 : Math.max(0.5, Math.min(2, Number(o.scale) || 1));
  const fs = Math.round((o.fontSize || 21) * sc);
  e.save(), e.font = `600 ${fs}px Inter,sans-serif`;
  const n = Math.round((o.height || 42) * sc),
    d = Math.max(Math.round(84 * sc), e.measureText(i).width + 2 * Math.round((o.padX || 22) * sc)),
    c = o.center ? a - d / 2 : a;
  o.mini || (e.shadowColor = "rgba(122,13,24,0.45)", e.shadowBlur = 5), rr(e, c, l, d, n, n / 2);
  const S = e.createLinearGradient(c, l, c, l + n);
  S.addColorStop(0, "rgba(128,16,28,0.88)"), S.addColorStop(1, "rgba(46,4,10,0.92)"), e.fillStyle = o.bg || S, e.fill(), e.shadowBlur = 0, e.save(), rr(e, c + 2, l + 2, d - 4, .46 * n, n / 4), e.fillStyle = "rgba(255,248,235,0.13)", e.fill(), e.restore(), rr(e, c, l, d, n, n / 2), e.strokeStyle = o.border || "rgba(232,202,122,0.82)", e.lineWidth = 1.6, e.stroke(), e.fillStyle = o.color || "#F3DFA8", e.textAlign = "center", e.textBaseline = "middle", e.fillText(i, c + d / 2, l + n / 2 + 1), e.restore(), r && addHit(s, c, l, d, n)
}

function drawDividerV(e, t, a, l) {
  e.save();
  const o = e.createLinearGradient(t - 16, 0, t + 16, 0);
  o.addColorStop(0, "rgba(0,0,0,0)"), o.addColorStop(.5, "rgba(243,218,138,0.48)"), o.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = o, e.fillRect(t - 16, a, 32, l - a);
  const r = e.createLinearGradient(0, a, 0, l);
  r.addColorStop(0, "rgba(243,218,138,0.2)"), r.addColorStop(.5, COL.goldHi), r.addColorStop(1, "rgba(243,218,138,0.2)"), e.fillStyle = r, e.fillRect(t - 1.5, a, 3, l - a), e.restore()
}

function drawGrain(e) {
  const t = e.createPattern(grainCanvas, "repeat");
  t && (e.save(), e.fillStyle = t, e.fillRect(0, 0, W, H), e.restore())
}

function drawBracket(e, t = 1185, a = 1318) {
  e.save();
  const l = e.createLinearGradient(0, t, 0, a);
  l.addColorStop(0, "rgba(181,148,78,0)"), l.addColorStop(.55, "rgba(212,175,90,0.45)"), l.addColorStop(1, "#C9A452"), e.strokeStyle = l, e.lineWidth = 2.5, e.beginPath(), e.moveTo(SAFE_L, t), e.lineTo(SAFE_L, a), e.stroke(), e.beginPath(), e.moveTo(SAFE_R, t), e.lineTo(SAFE_R, a), e.stroke();
  const o = e.createLinearGradient(SAFE_L, 0, SAFE_R, 0);
  o.addColorStop(0, "#C9A452"), o.addColorStop(.28, "rgba(181,148,78,0.18)"), o.addColorStop(.72, "rgba(181,148,78,0.18)"), o.addColorStop(1, "#C9A452"), e.strokeStyle = o, e.beginPath(), e.moveTo(SAFE_L, a), e.lineTo(SAFE_R, a), e.stroke(), e.restore()
}

function drawSolidCurtains(e) {
  e.save();
  // Subtle realistic depth shadows cast onto images sitting behind the curtains
  const shL = e.createLinearGradient(0, 0, 210, 0);
  shL.addColorStop(0, "rgba(0,0,0,0.46)"), shL.addColorStop(0.55, "rgba(0,0,0,0.18)"), shL.addColorStop(1, "rgba(0,0,0,0)");
  e.fillStyle = shL, e.fillRect(0, 0, 210, H);
  const shR = e.createLinearGradient(W, 0, W - 210, 0);
  shR.addColorStop(0, "rgba(0,0,0,0.46)"), shR.addColorStop(0.55, "rgba(0,0,0,0.18)"), shR.addColorStop(1, "rgba(0,0,0,0)");
  e.fillStyle = shR, e.fillRect(W - 210, 0, 210, H);
  const shT = e.createLinearGradient(0, 0, 0, 230);
  shT.addColorStop(0, "rgba(0,0,0,0.42)"), shT.addColorStop(0.6, "rgba(0,0,0,0.14)"), shT.addColorStop(1, "rgba(0,0,0,0)");
  e.fillStyle = shT, e.fillRect(0, 0, W, 230);
  curtainBacking && e.drawImage(curtainBacking, 0, 0, W, H);
  if (hasImg(ASSETS.curtains)) {
    e.shadowColor = "rgba(0,0,0,0.58)";
    e.shadowBlur = 12;
    e.shadowOffsetX = 0;
    e.shadowOffsetY = 8;
    e.drawImage(ASSETS.curtains, 0, 0, W, H);
  }
  e.restore();
}

function drawBottomScrim(e) {
  e.save();
  const t = e.createLinearGradient(0, 880, 0, 1080);
  t.addColorStop(0, "rgba(8,7,9,0)");
  t.addColorStop(0.55, "rgba(8,7,9,0.72)");
  t.addColorStop(1, "#09080A");
  e.fillStyle = t;
  e.fillRect(0, 880, W, 200);
  e.fillStyle = "#09080A";
  e.fillRect(0, 1080, W, H - 1080);
  e.restore();
}

function getChartCfg(a) {
  const raw = (a && typeof a.chartCfg === "object" && a.chartCfg) ? a.chartCfg : {};
  return {
    scaleMode: (raw.scaleMode || "auto").toLowerCase(),
    min: Number.isFinite(Number(raw.min)) ? Number(raw.min) : 0,
    max: (Number.isFinite(Number(raw.max)) && Number(raw.max) > 0) ? Number(raw.max) : 100,
    prefix: typeof raw.prefix === "string" ? raw.prefix : "",
    suffix: typeof raw.suffix === "string" ? raw.suffix : "",
    decimals: Math.max(0, Math.min(3, Number.isFinite(Number(raw.decimals)) ? Math.round(Number(raw.decimals)) : 0)),
    showValue: raw.showValue !== false,
    showPercent: raw.showPercent !== false,
    centerMode: (raw.centerMode || "percent").toLowerCase(),
    centerText: typeof raw.centerText === "string" ? raw.centerText : "",
    overallLabel: (typeof raw.overallLabel === "string" && raw.overallLabel.trim()) ? raw.overallLabel.trim() : "OVERALL SCORE",
    gapLabel: (typeof raw.gapLabel === "string" && raw.gapLabel.trim()) ? raw.gapLabel.trim() : "POINT GAP",
    starMax: Math.max(1, Math.min(10, Number.isFinite(Number(raw.starMax)) ? Math.round(Number(raw.starMax)) : 5)),
    showGrid: raw.showGrid !== false
  };
}
function fmtChartVal(val, cfg, sumForPct) {
  const num = Number(val) || 0;
  const numStr = cfg.decimals > 0 ? num.toFixed(cfg.decimals) : String(Math.round(num * 100) / 100);
  const parts = [];
  if (cfg.showValue) parts.push(`${cfg.prefix}${numStr}${cfg.suffix}`);
  if (cfg.showPercent && !(cfg.suffix && cfg.suffix.includes("%"))) {
    const base = cfg.scaleMode === "custom" ? Math.max(1e-9, cfg.max - cfg.min) : (sumForPct || 100);
    const pct = cfg.scaleMode === "custom" ? ((num - cfg.min) / base) * 100 : (num / Math.max(1e-9, base)) * 100;
    const pctTxt = `${Math.round(Math.max(0, pct))}%`;
    parts.push(cfg.showValue ? `(${pctTxt})` : pctTxt);
  }
  return parts.join(" ");
}
function normChartRatio(val, cfg, autoMax) {
  const num = Number(val) || 0;
  if (cfg.scaleMode === "custom") {
    const span = Math.max(1e-9, cfg.max - cfg.min);
    return Math.max(0, Math.min(1, (num - cfg.min) / span));
  }
  if (cfg.scaleMode === "percent") return Math.max(0, Math.min(1, num / 100));
  return Math.max(0, Math.min(1, num / Math.max(1e-9, autoMax || 1)));
}
function renderTemplate(e, t, a, l = !1, o = !1) {
  const r = !l && !o;
  r && (HIT_REGIONS = []), e.fillStyle = "#080709", e.fillRect(0, 0, W, H);
  const s = e.createRadialGradient(540, 520, 60, 540, 675, 940);
  s.addColorStop(0, "#1B1314"), s.addColorStop(.55, "#100C0D"), s.addColorStop(1, "#070608"), e.fillStyle = s, e.fillRect(0, 0, W, H);
  const i = t.layout,
    n = "outro" === t.sec && "outro" === t.layout;
  if (!i.startsWith("curtain_") && !n) {
    const t = e.createRadialGradient(1030, 60, 20, 990, 110, 690);
    t.addColorStop(0, "rgba(168,22,36,0.58)"), t.addColorStop(.42, "rgba(98,10,19,0.28)"), t.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = t, e.fillRect(0, 0, W, H);
    const a = e.createRadialGradient(50, 1290, 20, 80, 1230, 640);
    a.addColorStop(0, "rgba(152,18,30,0.52)"), a.addColorStop(.46, "rgba(84,8,16,0.24)"), a.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = a, e.fillRect(0, 0, W, H);
    const l = e.createRadialGradient(540, 680, 40, 540, 680, 540);
    l.addColorStop(0, "rgba(182,118,62,0.20)"), l.addColorStop(.55, "rgba(110,16,26,0.13)"), l.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = l, e.fillRect(0, 0, W, H)
  }
  const d = l ? t.defH : a.headline,
    c = l ? t.defS : a.subheadline,
    S = l ? t.badge || t.cat : a.badge,
    p = DEF_META[t.layout] || {},
    h = (e, t) => String(null != e ? e : t || ""),
    u = l ? h(t.quote ?? p.quote, a.quote) : h(a.quote, p.quote),
    m = l ? h(t.meta ?? p.meta, a.meta) : h(a.meta, p.meta),
    f = l ? h(t.lbl1 ?? p.lbl1, "SIDE A") : h(a.lbl1, p.lbl1),
    g = l ? h(t.lbl2 ?? p.lbl2, "SIDE B") : h(a.lbl2, p.lbl2),
    E = l ? h(t.t1 ?? p.t1, "OPTION A") : h(a.t1, p.t1),
    A = l ? h(t.t2 ?? p.t2, "OPTION B") : h(a.t2, p.t2),
    b = l ? 68 : Math.round((a.headlineSize || 66) * Math.max(0.5, Math.min(2, (Number(a.headlineScale) || 100) / 100))),
    _ = l ? 32 : Math.round((a.subSize || 32) * Math.max(0.5, Math.min(2, (Number(a.subScale) || 100) / 100))),
    scOf = k => l ? 1 : Math.max(0.5, Math.min(2, (Number(a[k]) || 100) / 100)),
    bSc = scOf("badgeScale"),
    l1Sc = scOf("lbl1Scale"),
    l2Sc = scOf("lbl2Scale"),
    t1Sc = scOf("t1Scale"),
    t2Sc = scOf("t2Scale"),
    mSc = scOf("metaScale"),
    qSc = scOf("quoteScale"),
    cSc = scOf("counterScale"),
    gs = l ? 1 : gScale(),
    x = (e, t) => l ? t : e && "auto" !== e ? e : t,
    F = (e, t, a) => "left" === e ? t : "right" === e ? t + a : t + a / 2,
    L = () => {
      if (!r || !state.selected) return;
      const t = HIT_REGIONS.find((e => e.type === state.selected.type && e.idx === (state.selected.idx || 0)));
      t && (e.save(), e.strokeStyle = COL.goldHi, e.lineWidth = 4, e.setLineDash([12, 8]), rr(e, Math.max(4, t.x - 6), Math.max(4, t.y - 6), Math.min(W - 8, t.w + 12), Math.min(H - 8, t.h + 12), 10), e.stroke(), e.setLineDash([]), e.restore())
    };
  if (n) {
    // Realistic top-to-bottom volumetric glow light beam
    e.save();
    const beamOuter = e.createLinearGradient(540, 0, 540, 1140);
    beamOuter.addColorStop(0, "rgba(255,240,190,0.32)"), beamOuter.addColorStop(0.22, "rgba(243,218,138,0.16)"), beamOuter.addColorStop(0.55, "rgba(166,28,40,0.09)"), beamOuter.addColorStop(1, "rgba(0,0,0,0)");
    e.fillStyle = beamOuter, e.beginPath(), e.moveTo(330, 0), e.lineTo(750, 0), e.lineTo(1060, 1140), e.lineTo(20, 1140), e.closePath(), e.fill();
    const beamCore = e.createLinearGradient(540, 0, 540, 940);
    beamCore.addColorStop(0, "rgba(255,248,220,0.40)"), beamCore.addColorStop(0.32, "rgba(243,218,138,0.18)"), beamCore.addColorStop(0.7, "rgba(212,175,90,0.05)"), beamCore.addColorStop(1, "rgba(0,0,0,0)");
    e.fillStyle = beamCore, e.beginPath(), e.moveTo(430, 0), e.lineTo(650, 0), e.lineTo(860, 940), e.lineTo(220, 940), e.closePath(), e.fill();
    const bloom = e.createRadialGradient(540, 40, 10, 540, 180, 520);
    bloom.addColorStop(0, "rgba(255,246,214,0.46)"), bloom.addColorStop(0.38, "rgba(243,218,138,0.18)"), bloom.addColorStop(1, "rgba(0,0,0,0)");
    e.fillStyle = bloom, e.fillRect(0, 0, W, 760);
    e.restore(), l || drawGrain(e), drawSolidCurtains(e);
    const s = l ? t.icon || "share" : state.outroIcon,
      i = ASSETS[s];
    if (hasImg(i)) {
      const t = Math.min(285 / i.width, 285 / i.height);
      e.save(), e.shadowColor = "rgba(243,218,138,0.16)", e.shadowBlur = 10, e.drawImage(i, 540 - i.width * t / 2, 470 - i.height * t / 2, i.width * t, i.height * t), e.restore(), r && addHit("icon", 380, 310, 320, 320)
    }
    const n = x(a.headAlign, "center"),
      S = x(a.subAlign, "center");
    e.save(), e.font = `700 ${l?70:b}px Oswald,sans-serif`, e.fillStyle = COL.white, e.textAlign = n, e.textBaseline = "top";
    const p = wrap(e, (d || "").toUpperCase(), 800).slice(0, 3),
      h = 1.06 * (l ? 70 : b);
    p.forEach(((t, a) => e.fillText(t, F(n, 140, 800), 675 + a * h))), e.restore(), r && addHit("headline", 120, 665, 840, Math.max(90, p.length * h + 16)), e.save(), e.font = `500 ${l?36:_}px Inter,sans-serif`, e.fillStyle = COL.champ, e.textAlign = S, e.textBaseline = "top";
    const u = 675 + p.length * h + 24,
      m = wrap(e, c || "", 720).slice(0, 2);
    if (m.forEach(((t, a) => e.fillText(t, F(S, 180, 720), u + a * (l ? 36 : _) * 1.25))), e.restore(), r && addHit("sub", 160, u - 6, 760, Math.max(60, 44 * m.length + 12)), hasImg(ASSETS.actionBar)) {
      const t = 820,
        a = t * (ASSETS.actionBar.height / ASSETS.actionBar.width);
      e.drawImage(ASSETS.actionBar, 540 - t / 2, 1110, t, a)
    }
    return drawBracket(e, 1210, 1318), void L()
  }
  if (i.startsWith("curtain_")) {
    if (["curtain_single", "curtain_badge", "curtain_rank", "curtain_quote"].includes(i)) {
      const t = "full";
      "circle" === t ? drawSlot(e, a.slots[0], 290, 295, 500, 500, {
        slotIndex: 0,
        circle: !0,
        borderColor: COL.gold,
        borderWidth: 4,
        record: r
      }) : "wide" === t ? drawSlot(e, a.slots[0], 115, 320, 850, 478, {
        slotIndex: 0,
        radius: 12,
        borderColor: COL.gold,
        borderWidth: 3,
        record: r
      }) : "landscape" === t ? drawSlot(e, a.slots[0], 145, 270, 790, 592, {
        slotIndex: 0,
        radius: 14,
        borderColor: COL.gold,
        borderWidth: 3.2,
        record: r
      }) : "square" === t ? drawSlot(e, a.slots[0], 255, 250, 570, 570, {
        slotIndex: 0,
        radius: 18,
        borderColor: COL.gold,
        borderWidth: 3.5,
        record: r
      }) : "portrait" === t ? drawSlot(e, a.slots[0], 275, 215, 530, 662, {
        slotIndex: 0,
        radius: 18,
        borderColor: COL.gold,
        borderWidth: 3.5,
        record: r
      }) : drawSlot(e, a.slots[0], 0, 0, W, H, {
        slotIndex: 0,
        border: !1,
        record: r
      })
    } else if ("curtain_split_v" === i || "curtain_split_lbl" === i) drawSlot(e, a.slots[0], 0, 0, 540, H, {
      slotIndex: 0,
      border: !1,
      placeholder: "LEFT",
      record: r
    }), drawSlot(e, a.slots[1], 540, 0, 540, H, {
      slotIndex: 1,
      border: !1,
      placeholder: "RIGHT",
      record: r
    }), drawDividerV(e, 540, 110, 990);
    else if ("curtain_split_h" === i) drawSlot(e, a.slots[0], 0, 0, W, 535, {
      slotIndex: 0,
      border: !1,
      placeholder: "TOP",
      record: r
    }), drawSlot(e, a.slots[1], 0, 535, W, H - 535, {
      slotIndex: 1,
      border: !1,
      placeholder: "BOTTOM",
      record: r
    }), e.fillStyle = COL.goldHi, e.fillRect(90, 533, W - 180, 3);
    else if ("curtain_triple" === i) {
      for (let t = 0; t < 3; t++) drawSlot(e, a.slots[t], 360 * t, 0, 360, H, {
        slotIndex: t,
        border: !1,
        placeholder: `#${t+1}`,
        record: r
      });
      drawDividerV(e, 360, 140, 970), drawDividerV(e, 720, 140, 970)
    } else if ("curtain_quad" === i)
      for (let t = 0; t < 2; t++)
        for (let l = 0; l < 2; l++) drawSlot(e, a.slots[2 * t + l], 110 + 438 * l, 235 + 346 * t, 422, 330, {
          slotIndex: 2 * t + l,
          radius: 10,
          placeholder: `${2*t+l+1}`,
          record: r
        });
    l || drawGrain(e), drawBottomScrim(e), drawSolidCurtains(e), "curtain_split_lbl" === i && (drawBadge(e, l ? t.lbl1 : a.lbl1, 310, 290, {
      center: !0, scale: l1Sc, mini: l
    }, r, "lbl1"), drawBadge(e, l ? t.lbl2 : a.lbl2, 770, 290, {
      center: !0, scale: l2Sc, mini: l
    }, r, "lbl2")), "curtain_badge" === i && drawBadge(e, S, 540, (typeof a.badgeY === "number" ? a.badgeY : 916), {
      center: !0, scale: bSc, mini: l
    }, r, "badge"), "curtain_rank" === i && (e.save(), e.globalAlpha = (typeof a.badgeOpacity === "number" ? Math.max(0, Math.min(100, a.badgeOpacity)) : 100) / 100, e.font = `700 ${Math.round(220*bSc)}px Oswald,sans-serif`, e.fillStyle = "rgba(212,175,90,0.22)", e.strokeStyle = "rgba(243,218,138,0.5)", e.lineWidth = 3, e.textAlign = "center", e.fillText(S, 540, 955), e.strokeText(S, 540, 955), e.restore(), r && addHit("badge", 340, Math.round(955-205*bSc), 400, Math.round(220*bSc))), "curtain_quote" === i && (() => { const qg = a.quoteGlyph !== undefined ? a.quoteGlyph : "“"; const qys = typeof a.quoteIconY === "number" ? a.quoteIconY : 948; const qsc = (typeof a.quoteIconScale === "number" ? a.quoteIconScale : 100) / 100; if (qg) { e.save(); e.font = `700 ${Math.round(120*qsc)}px Georgia,serif`; e.fillStyle = "rgba(212,175,90,0.88)"; e.textAlign = "center"; e.textBaseline = "bottom"; e.fillText(qg, 540, qys); e.restore(); } r && addHit("quoteIcon", 440, Math.round(qys - 120 * qsc), 200, Math.round(130 * qsc)); })();
    const o = x(a.headAlign, "center"),
      s = x(a.subAlign, "center");
    e.save();
    const n = l ? 84 : b;
    e.font = `700 ${n}px Oswald,sans-serif`, e.fillStyle = COL.white, e.textAlign = o, e.textBaseline = "top", e.shadowColor = "rgba(0,0,0,0.72)", e.shadowBlur = 6;
    const p = wrap(e, (d || "").toUpperCase(), 880).slice(0, 2),
      h = 1.04 * n,
      u = 1 === p.length ? 1030 : 978;
    p.forEach(((t, a) => e.fillText(t, F(o, 100, 880), u + a * h))), e.restore(), r && addHit("headline", 90, u - 8, 900, Math.max(84, p.length * h + 16)), e.save();
    const m = l ? 36 : _;
    e.font = `500 ${m}px Inter,sans-serif`, e.fillStyle = COL.champ, e.textAlign = s, e.textBaseline = "top";
    const f = u + p.length * h + 22,
      g = wrap(e, c || "", 720).slice(0, 2);
    if (g.forEach(((t, a) => e.fillText(t, F(s, 180, 720), f + a * m * 1.28))), e.restore(), r && addHit("sub", 150, f - 6, 780, Math.max(54, g.length * m * 1.3 + 12)), drawBracket(e, 1185, 1318), hasImg(ASSETS.swipe)) {
      const t = 196,
        a = t * (ASSETS.swipe.height / ASSETS.swipe.width);
      e.drawImage(ASSETS.swipe, SAFE_R - t - 20, 1296 - a, t, a)
    }
    return void L()
  }
  l || drawGrain(e), drawBadge(e, S, SAFE_L, 58, {
    fontSize: 21,
    height: 42,
    scale: 1,
    mini: l
  }, r, "badge");
  const progH = 6;
  const barY = 118;
  const cbRaw = (!l && a.counterBtn && typeof a.counterBtn === "object") ? a.counterBtn : { a: "", img: null };
  const cbTxt = (cbRaw.a !== undefined && String(cbRaw.a).trim() !== "") ? String(cbRaw.a).trim() : String(l ? 3 : (a.counterCur || 1));
  const cbObj = { a: cbTxt, img: cbRaw.img || null };
  const cbCx = SAFE_R - 26, cbCy = 79, cbR = 24;
  e.save();
  e.beginPath();
  e.arc(cbCx, cbCy, cbR, 0, Math.PI * 2);
  const cbg = e.createLinearGradient(cbCx - cbR, cbCy - cbR, cbCx + cbR, cbCy + cbR);
  cbg.addColorStop(0, "rgba(122,13,24,0.92)");
  cbg.addColorStop(1, "rgba(42,6,11,0.96)");
  e.fillStyle = cbg;
  e.fill();
  e.strokeStyle = COL.goldHi;
  e.lineWidth = 2;
  e.stroke();
  e.restore();
  drawBadgeContent(e, cbObj, cbCx, cbCy, cbR - 3, COL.goldHi, "Oswald,sans-serif");
  r && addHit("counter", cbCx - cbR - 8, cbCy - cbR - 8, (cbR + 8) * 2, (cbR + 8) * 2);
  const C = l ? 38 : progPct();
  if (rr(e, SAFE_L, barY, SAFE_W, progH, progH / 2), e.fillStyle = "rgba(255,255,255,0.09)", e.fill(), C > 0) {
    const pw = Math.max(progH + 2, SAFE_W * C / 100),
      pg = e.createLinearGradient(SAFE_L, 0, SAFE_L + pw, 0);
    pg.addColorStop(0, "#B88D38"), pg.addColorStop(.58, "#F3DA8A"), pg.addColorStop(1, "#D4AF5A"), e.save(), l || (e.shadowColor = "rgba(212,175,90,0.42)", e.shadowBlur = 12), rr(e, SAFE_L, barY, pw, progH, progH / 2), e.fillStyle = pg, e.fill(), e.beginPath(), e.arc(SAFE_L + pw, barY + progH / 2, Math.max(progH * 0.72, 4.5), 0, 2 * Math.PI), e.fillStyle = "#FFF3CC", e.fill(), e.restore()
  }
  r && addHit("counter", SAFE_L, barY - 12, SAFE_W, progH + 24);
  const y = (t, o, s, i, n = !1) => {
      const c = x(a.headAlign, n ? "center" : "left");
      e.save();
      const S = "center" === c ? t + i / 2 - 28 : "right" === c ? t + i - 56 : t,
        p = e.createLinearGradient(S, 0, S + 56, 0);
      p.addColorStop(0, "#8A0E1B"), p.addColorStop(1, "#C42030"), e.fillStyle = p, e.fillRect(S, o, 56, 6), l || (e.shadowColor = "rgba(0,0,0,0.55)", e.shadowBlur = 12, e.shadowOffsetY = 4), e.font = `700 ${s}px Oswald,sans-serif`, e.fillStyle = COL.white, e.textAlign = c, e.textBaseline = "top";
      const h = wrap(e, (d || "").toUpperCase(), i).slice(0, 2),
        u = 1.06 * s;
      h.forEach(((a, l) => e.fillText(a, F(c, t, i), o + 22 + l * u))), e.restore();
      const m = 22 + h.length * u;
      return r && addHit("headline", t, o, i, m + 6), o + m
    },
    v = (t, l, o, s, i = !1) => {
      const n = x(a.subAlign, i ? "center" : "left");
      e.save(), e.font = `400 ${o}px Inter,sans-serif`, e.fillStyle = COL.body, e.textAlign = n, e.textBaseline = "top";
      const d = wrap(e, c || "", s).slice(0, 4);
      d.forEach(((a, r) => e.fillText(a, F(n, t, s), l + r * o * 1.4))), e.restore(), r && addHit("sub", t, l - 4, s, Math.max(54, d.length * o * 1.4 + 8));
      return l + Math.max(1, d.length) * o * 1.4
    };
  if ("news_cover" === i) { const t = y(SAFE_L, 170, b + 8, SAFE_W); const subEnd = v(SAFE_L, t + 14, Math.round(_ * 30 / 32), SAFE_W); const imgY = Math.min(620, Math.max(330, (Number.isFinite(subEnd) ? subEnd : t + 64) + 22)); const imgH = Math.max(420, 1085 - imgY); drawSlot(e, a.slots[0], SAFE_L, imgY, SAFE_W, imgH, { slotIndex: 0, radius: 12, record: r }); const lineY = imgY + imgH + 22; e.fillStyle = COL.gold; e.fillRect(SAFE_L, lineY, 160, 4); e.save(); e.font = `600 ${Math.round(20*mSc)}px Inter,sans-serif`; e.fillStyle = COL.champ; e.textAlign = "left"; e.textBaseline = "middle"; e.fillText(m, SAFE_L, lineY + 32, SAFE_W - 80); e.restore(); r && addHit("meta", SAFE_L, lineY + 10, SAFE_W - 80, 44)
  } else if ("news_masthead" === i) {
    drawCard(e, SAFE_L, 180, SAFE_W, 880, 16, {
      shadow: !l
    });
    const t = e.createLinearGradient(SAFE_L, 0, SAFE_R, 0);
    t.addColorStop(0, "#7A0D18"), t.addColorStop(.5, "#A61C28"), t.addColorStop(1, "#4A060E"), rr(e, SAFE_L + 2, 182, SAFE_W - 4, 12, 6), e.fillStyle = t, e.fill();
    const nmHeadEnd = y(SAFE_L + 52, 260, b + 18, SAFE_W - 104);
    const nmSubEnd = v(SAFE_L + 52, nmHeadEnd + 26, Math.round(_ * 34 / 32), SAFE_W - 104);
    if (!l && state.d.showMastheadImg) {
      const nmImgY = Math.min(660, Math.max(400, (Number.isFinite(nmSubEnd) ? nmSubEnd : nmHeadEnd + 96) + 24));
      const nmImgH = Math.max(120, 796 - nmImgY);
      drawSlot(e, state.d.slots[0], SAFE_L + 52, nmImgY, SAFE_W - 104, nmImgH, { slotIndex: 0, radius: 14, record: r, mini: l, placeholder: "MASTHEAD PHOTO" });
    }
    e.fillStyle = COL.gold, e.fillRect(SAFE_L + 52, 820, 120, 5), e.save(), e.font = `600 ${Math.round(24*mSc)}px Inter,sans-serif`, e.fillStyle = COL.champ, e.textAlign = "left", e.textBaseline = "middle", e.fillText(m, SAFE_L + 52, 865, SAFE_W - 104), e.restore(), r && addHit("meta", SAFE_L + 44, 838, SAFE_W - 88, 54)
  } else if ("meme_caption" === i) {
    const t = y(SAFE_L, 168, b + 4, SAFE_W, !0);
    drawSlot(e, a.slots[0], SAFE_L, Math.max(330, t + 30), SAFE_W, 660, {
      slotIndex: 0,
      radius: 14,
      borderWidth: 3,
      borderColor: COL.gold,
      record: r
    }), v(SAFE_L, 1045, Math.round(_ * 32 / 32), SAFE_W, !0)
  } else if ("meme_tier" === i) {
    const t = y(SAFE_L, 168, b, SAFE_W),
      o = getCards(i, a, l).slice(0, 6),
      s = Math.min(148, Math.floor(750 / Math.max(1, o.length)));
    o.forEach(((a, o) => {
      const r = t + 38 + o * s,
        i = s - 22;
      drawCard(e, SAFE_L, r, SAFE_W, i, 12, {
        shadow: !l
      });
      const n = e.createLinearGradient(SAFE_L, r, SAFE_L + 116, r + i);
      n.addColorStop(0, 0 === o ? "#F8E6AC" : 1 === o ? "#EAD29A" : 2 === o ? "#C82333" : 3 === o ? "#7A0D18" : "#3A3230"), n.addColorStop(1, 0 === o ? "#B5892E" : 1 === o ? "#A68A52" : 2 === o ? "#6E0C16" : 3 === o ? "#340409" : "#1E1918"), e.save(), !l && o < 3 && (e.shadowColor = o < 2 ? "rgba(212,175,90,0.48)" : "rgba(196,32,48,0.48)", e.shadowBlur = 6), rr(e, SAFE_L, r, 116, i, 12), e.fillStyle = n, e.fill(), e.restore(), e.save(), rr(e, SAFE_L + 2, r + 2, 112, .44 * i, 8), e.fillStyle = "rgba(255,250,240,0.16)", e.fill(), e.restore(), drawBadgeContent(e, a, SAFE_L + 58, r + i / 2, 52, o < 2 ? COL.void : COL.white), e.font = "600 28px Inter,sans-serif", e.fillStyle = COL.body, e.textAlign = "left", e.textBaseline = "middle", e.fillText(String(a.b || ""), SAFE_L + 148, r + i / 2, SAFE_W - 176)
    })), r && addHit("data", SAFE_L, t + 38, SAFE_W, Math.max(180, o.length * s))
  } else if ("meme_bingo" === i) {
    const t = y(SAFE_L, 168, b, SAFE_W, !0),
      o = getCards(i, a, l),
      s = 298,
      n = 24,
      d = SAFE_L,
      c = Math.max(330, t + 28);
    for (let t = 0; t < 3; t++)
      for (let a = 0; a < 3; a++) {
        const r = 3 * t + a,
          i = d + a * (s + n),
          S = c + t * (s - 60 + n),
          p = 4 === r;
        drawCard(e, i, S, s, s - 60, 12, {
          shadow: !l,
          top: p ? "#5E0B14" : "#1A1314",
          bot: p ? "#260408" : "#0C090A",
          solidStroke: p ? COL.gold : null,
          lw: p ? 2.5 : 1.6
        }), e.font = `700 ${p?28:22}px Oswald,sans-serif`, e.fillStyle = p ? COL.goldHi : COL.white, e.textAlign = "center", e.textBaseline = "middle";
        const h = o[r] ? String(o[r].a ?? "") : p ? "FREE SPACE" : `TILE ${r+1}`;
        wrap(e, h, s - 34).slice(0, 3).forEach(((t, a, l) => e.fillText(t, i + s / 2, S + (s - 60) / 2 + 30 * (a - (l.length - 1) / 2))))
      }
    r && addHit("data", d, c, SAFE_W, 780)
  } else if ("meme_chat" === i) {
    const t = y(SAFE_L, 168, b, SAFE_W),
      o = getCards(i, a, l).slice(0, 4),
      s = Math.max(360, t + 42);
    o.forEach(((t, a) => {
      const o = "ME" === String(t.a || "").toUpperCase(),
        r = s + 168 * a,
        i = o ? SAFE_R - 680 : SAFE_L;
      drawCard(e, i, r, 680, 120, 24, {
        shadow: !l,
        top: o ? "#5E0B14" : "#1A1314",
        bot: o ? "#260408" : "#0C090A",
        solidStroke: o ? COL.gold : null
      }), e.font = "500 26px Inter,sans-serif", e.fillStyle = COL.white, e.textAlign = o ? "right" : "left", e.textBaseline = "middle", wrap(e, `${(t.a||"THEM").toUpperCase()}: ${t.b||""}`, 616).slice(0, 2).forEach(((t, a, l) => e.fillText(t, o ? i + 680 - 32 : i + 32, r + 60 + 32 * (a - (l.length - 1) / 2))))
    })), r && addHit("data", SAFE_L, s, SAFE_W, Math.max(200, 168 * o.length))
  } else if ("photo_feature" === i) {
    const t = "wide",
      o = "bottom",
      s = {
        slotIndex: 0,
        radius: "circle" === t ? 0 : 14,
        circle: "circle" === t,
        borderColor: COL.gold,
        borderWidth: 3.6,
        record: r,
        mini: l
      };
    if ("split" === o) {
      const l = 452,
        o = "square" === t || "circle" === t ? 452 : 640,
        r = 175 + Math.max(0, (640 - o) / 2);
      drawSlot(e, a.slots[0], SAFE_L, r, l, o, s);
      const i = y(SAFE_L + l + 38, 220, b, SAFE_W - l - 38);
      v(SAFE_L + l + 38, i + 18, _, SAFE_W - l - 38)
    } else if ("top" === o) {
      const l = y(SAFE_L, 170, b, SAFE_W, "circle" === t) + 26,
        o = {
          wide: 620,
          landscape: 500,
          square: 540,
          portrait: 580,
          tall: 620,
          circle: 460
        },
        r = {
          wide: SAFE_W,
          landscape: SAFE_W,
          square: 540,
          portrait: 480,
          tall: 440,
          circle: 460
        } [t] || SAFE_W,
        i = Math.min(o[t] || 460, 1080 - l - 90),
        n = SAFE_L + (SAFE_W - r) / 2;
      drawSlot(e, a.slots[0], n, l, r, i, s), v(SAFE_L, Math.min(1090, l + i + 26), _, SAFE_W, "circle" === t)
    } else {
      const l = {
          wide: SAFE_W,
          landscape: SAFE_W,
          square: 580,
          portrait: 520,
          tall: 620,
          circle: 480
        } [t] || SAFE_W,
        o = {
          wide: 560,
          landscape: 536,
          square: 580,
          portrait: 640,
          tall: 720,
          circle: 480
        } [t] || 536,
        r = SAFE_L + (SAFE_W - l) / 2;
      drawSlot(e, a.slots[0], r, 162, l, o, s);
      const i = y(SAFE_L, 162 + o + 34, "tall" === t ? b : b, SAFE_W, "circle" === t);
      v(SAFE_L, i + 16, "tall" === t ? _ : _, SAFE_W, "circle" === t)
    }
    m && (e.font = "600 21px Inter,sans-serif", e.fillStyle = COL.champ, e.textAlign = "left", e.fillText(m.toUpperCase(), SAFE_L, 1128, SAFE_W - 60), r && addHit("meta", SAFE_L, 1112, SAFE_W - 60, 44))
  } else if ("photo_top_head" === i) y(SAFE_L, 170, b, SAFE_W), drawSlot(e, a.slots[0], SAFE_L, 318, SAFE_W, 540, {
    slotIndex: 0,
    radius: 10,
    record: r
  }), v(SAFE_L, 905, _, SAFE_W);
  else if ("photo_tall" === i) {
    drawSlot(e, a.slots[0], 190, 160, 700, 740, {
      slotIndex: 0,
      radius: 10,
      record: r
    });
    const t = y(SAFE_L, 938, b, SAFE_W);
    v(SAFE_L, t + 14, Math.round(_ * 29 / 32), SAFE_W)
  } else if ("photo_wide" === i) {
    drawSlot(e, a.slots[0], SAFE_L, 220, SAFE_W, 420, {
      slotIndex: 0,
      radius: 10,
      record: r
    });
    const t = y(SAFE_L, 700, b, SAFE_W);
    v(SAFE_L, t + 22, _, SAFE_W)
  } else if ("photo_square" === i) {
    drawSlot(e, a.slots[0], 240, 162, 600, 600, {
      slotIndex: 0,
      radius: 10,
      record: r
    });
    const t = y(SAFE_L, 812, b, SAFE_W);
    v(SAFE_L, t + 18, _, SAFE_W)
  } else if ("photo_circle" === i) {
    drawSlot(e, a.slots[0], 300, 175, 480, 480, {
      slotIndex: 0,
      circle: !0,
      borderColor: COL.gold,
      borderWidth: 4,
      record: r
    });
    const t = y(SAFE_L, 705, b, SAFE_W, !0);
    v(SAFE_L + 40, t + 22, _, SAFE_W - 80, !0)
  } else if ("photo_quote" === i) {
    drawSlot(e, a.slots[0], SAFE_L, 160, SAFE_W, 490, {
      slotIndex: 0,
      radius: 10,
      record: r
    });
    const t = y(SAFE_L, 690, b, SAFE_W);
    v(SAFE_L, t + 12, Math.round(_ * 28 / 32), SAFE_W), drawCard(e, SAFE_L, 960, SAFE_W, 180, 12, {
      shadow: !l
    }), e.fillStyle = COL.ruby, e.fillRect(SAFE_L, 960, 6, 180);
    const o = x(a.quoteAlign, "left");
    e.font = `italic 500 ${Math.round(28*qSc)}px Inter,sans-serif`, e.fillStyle = COL.white, e.textAlign = o, e.textBaseline = "top", wrap(e, `“${u}”`, SAFE_W - 72).slice(0, 4).forEach(((t, a) => e.fillText(t, F(o, SAFE_L + 36, SAFE_W - 72), 990 + Math.round(28*qSc*1.38) * a))), r && addHit("quote", SAFE_L, 960, SAFE_W, 180)
  } else if ("photo_side_notes" === i) {
    drawSlot(e, a.slots[0], SAFE_L, 175, 450, 680, {
      slotIndex: 0,
      radius: 10,
      record: r
    });
    const psnHeadEnd = y(548, 195, b, 464);
    const psnSubEnd = v(548, psnHeadEnd + 18, Math.round(_ * 28 / 32), 464);
    const psnList = l ? [{a:"CUE 01",b:"Visual contrast guides the eye."},{a:"CUE 02",b:"Framing builds silent tension."}] : (Array.isArray(a.psnCards) ? a.psnCards : [{a:"CUE 01",b:"Visual contrast guides the eye."},{a:"CUE 02",b:"Framing builds silent tension."}]);
    if (psnList.length > 0) {
      const startY = Math.min(720, Math.max(380, (Number.isFinite(psnSubEnd) ? psnSubEnd : psnHeadEnd + 90) + 26));
      const avail = Math.max(120, 855 - startY);
      const step = Math.min(180, Math.floor(avail / psnList.length));
      const ch = Math.max(78, step - 14);
      psnList.slice(0, 4).forEach((pc, pi) => {
        const cy = startY + pi * step;
        drawCard(e, 548, cy, 464, ch, 14, { shadow: !l });
        e.save();
        e.fillStyle = COL.gold, e.fillRect(548, cy + 16, 4, ch - 32);
        e.font = "700 22px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "top";
        e.fillText(String(pc.a || "").toUpperCase(), 570, cy + 16, 422);
        e.font = "400 21px Inter,sans-serif", e.fillStyle = COL.body;
        wrap(e, String(pc.b || ""), 422).slice(0, Math.max(1, Math.floor((ch - 50) / 26))).forEach((ln, li) => e.fillText(ln, 570, cy + 48 + li * 26));
        e.restore();
      });
      r && addHit("psn_cards", 548, startY, 464, psnList.length * step);
    }
    if (a.showQuoteCard !== !1) { drawCard(e, SAFE_L, 920, SAFE_W, 165, 12, {
      shadow: !l
    });
    const t = x(a.quoteAlign, "left");
    e.save(), e.font = "500 28px Inter,sans-serif", e.fillStyle = COL.body, e.textAlign = t, e.textBaseline = "top";
    const o = wrap(e, u || "", SAFE_W - 64).slice(0, 3),
      s = 38 * o.length;
    o.forEach(((a, l) => e.fillText(a, F(t, SAFE_L + 32, SAFE_W - 64), 920 + (165 - s) / 2 + 38 * l))), e.restore(), r && addHit("quote", SAFE_L, 920, SAFE_W, 165) }
  } else if ("split_compare" === i) drawSlot(e, a.slots[0], SAFE_L, 175, 456, 605, {
    slotIndex: 0,
    radius: 12,
    placeholder: "LEFT",
    record: r
  }), drawBadge(e, l ? t.lbl1 || "SIDE A" : a.lbl1, SAFE_L + 18, 196, {
    fontSize: 17,
    height: 35,
    scale: l1Sc,
    mini: l,
    bg: "rgba(10,10,12,0.88)"
  }, r, "lbl1"), drawSlot(e, a.slots[1], 560, 175, 456, 605, {
    slotIndex: 1,
    radius: 12,
    placeholder: "RIGHT",
    record: r
  }), drawBadge(e, l ? t.lbl2 || "SIDE B" : a.lbl2, 578, 196, {
    fontSize: 17,
    height: 35,
    scale: l2Sc,
    mini: l,
    bg: COL.crimson
  }, r, "lbl2"), drawDividerV(e, 540, 190, 910), e.save(), e.font = `700 ${Math.round(42*t1Sc)}px Oswald,sans-serif`, e.fillStyle = COL.white, e.textAlign = "center", e.textBaseline = "top", e.fillText((l ? t.t1 || "OPTION A" : a.t1).toUpperCase(), SAFE_L + 228, 818, 430), e.font = `700 ${Math.round(42*t2Sc)}px Oswald,sans-serif`, e.fillText((l ? t.t2 || "OPTION B" : a.t2).toUpperCase(), 788, 818, 430), e.restore(), r && (addHit("t1", SAFE_L, 810, 456, Math.max(62, Math.round(52*t1Sc))), addHit("t2", 560, 810, 456, Math.max(62, Math.round(52*t2Sc)))), v(120, 928, Math.round(_ * 32 / 32), 840, !0);
  else if ("stack_2" === i) {
    drawSlot(e, a.slots[0], SAFE_L, 165, SAFE_W, 325, {
      slotIndex: 0,
      radius: 10,
      record: r
    }), drawSlot(e, a.slots[1], SAFE_L, 510, SAFE_W, 325, {
      slotIndex: 1,
      radius: 10,
      record: r
    });
    const t = y(SAFE_L, 882, b, SAFE_W);
    v(SAFE_L, t + 16, Math.round(_ * 30 / 32), SAFE_W)
  } else if ("grid_3" === i) {
    !l && a.gridFlip ? (drawSlot(e, a.slots[0], SAFE_L, 160, 466, 285, {
      slotIndex: 0,
      radius: 10,
      record: r
    }), drawSlot(e, a.slots[1], 550, 160, 466, 285, {
      slotIndex: 1,
      radius: 10,
      record: r
    }), drawSlot(e, a.slots[2], SAFE_L, 465, SAFE_W, 400, {
      slotIndex: 2,
      radius: 10,
      record: r
    })) : (drawSlot(e, a.slots[0], SAFE_L, 160, SAFE_W, 400, {
      slotIndex: 0,
      radius: 10,
      record: r
    }), drawSlot(e, a.slots[1], SAFE_L, 580, 466, 285, {
      slotIndex: 1,
      radius: 10,
      record: r
    }), drawSlot(e, a.slots[2], 550, 580, 466, 285, {
      slotIndex: 2,
      radius: 10,
      record: r
    }));
    const t = y(SAFE_L, 910, b, SAFE_W);
    v(SAFE_L, t + 16, Math.round(_ * 30 / 32), SAFE_W)
  } else if ("grid_3_inv" === i) {
    drawSlot(e, a.slots[0], SAFE_L, 160, 466, 285, {
      slotIndex: 0,
      radius: 10,
      record: r
    }), drawSlot(e, a.slots[1], 550, 160, 466, 285, {
      slotIndex: 1,
      radius: 10,
      record: r
    }), drawSlot(e, a.slots[2], SAFE_L, 465, SAFE_W, 400, {
      slotIndex: 2,
      radius: 10,
      record: r
    });
    const t = y(SAFE_L, 910, b, SAFE_W);
    v(SAFE_L, t + 16, Math.round(_ * 30 / 32), SAFE_W)
  } else if ("strip_3" === i) {
    for (let t = 0; t < 3; t++) drawSlot(e, a.slots[t], SAFE_L, 160 + 240 * t, SAFE_W, 224, {
      slotIndex: t,
      radius: 8,
      record: r
    });
    const t = y(SAFE_L, 912, b, SAFE_W);
    v(SAFE_L, t + 16, Math.round(_ * 30 / 32), SAFE_W)
  } else if ("portrait_3" === i) {
    for (let t = 0; t < 3; t++) drawSlot(e, a.slots[t], SAFE_L + 324 * t, 195, 304, 540, {
      slotIndex: t,
      radius: 10,
      record: r
    });
    const t = y(SAFE_L, 790, b, SAFE_W);
    v(SAFE_L, t + 18, _, SAFE_W)
  } else if ("grid_4" === i) {
    for (let t = 0; t < 2; t++)
      for (let l = 0; l < 2; l++) drawSlot(e, a.slots[2 * t + l], SAFE_L + 486 * l, 170 + 332 * t, 466, 312, {
        slotIndex: 2 * t + l,
        radius: 10,
        record: r
      });
    const t = y(SAFE_L, 872, b, SAFE_W);
    v(SAFE_L, t + 16, Math.round(_ * 30 / 32), SAFE_W)
  } else if ("grid_6" === i) {
    for (let t = 0; t < 3; t++)
      for (let l = 0; l < 2; l++) drawSlot(e, a.slots[2 * t + l], SAFE_L + 485 * l, 168 + 238 * t, 467, 220, {
        slotIndex: 2 * t + l,
        radius: 10,
        record: r
      });
    const t = y(SAFE_L, 912, b, SAFE_W);
    v(SAFE_L, t + 16, Math.round(_ * 30 / 32), SAFE_W)
  } else if ("quote_editorial" === i || "quote_hero" === i) {
    const t = y(SAFE_L, 205, b, SAFE_W, "quote_hero" === i);
    v(SAFE_L, t + 22, _, SAFE_W, "quote_hero" === i), drawCard(e, SAFE_L, 610, SAFE_W, 320, 14, {
      shadow: !l
    });
    const o = "quote_hero" === i || !l && "hero" === a.quoteStyle;
    if (o) {
      e.fillStyle = COL.goldHi, e.fillRect(496, 610, 88, 6);
      const qg = l ? "“" : (a.quoteGlyph !== undefined ? a.quoteGlyph : "“");
      if (qg) {
        e.save(), e.font = "700 84px Georgia,serif", e.fillStyle = "rgba(243,218,138,0.92)", e.textAlign = "center", e.textBaseline = "middle", e.fillText(qg, 540, 560), e.restore();
      }
      r && addHit("quoteIcon", 460, 508, 160, 96);
    } else {
      e.fillStyle = COL.ruby, e.fillRect(SAFE_L, 610, 7, 320);
    }
    const s = x(a.quoteAlign, o ? "center" : "left");
    e.save(), e.font = `italic 500 ${Math.round(36*qSc)}px Inter,sans-serif`, e.fillStyle = COL.white, e.textAlign = s, e.textBaseline = "top";
    const qeLh = Math.round(36*qSc*1.36), n = wrap(e, `“${u}”`, SAFE_W - 108).slice(0, 5),
      d = 610 + Math.max(16, (320 - qeLh * n.length) / 2);
    n.forEach(((t, a) => e.fillText(t, F(s, SAFE_L + 52, SAFE_W - 104), d + qeLh * a))), e.restore(), r && addHit("quote", SAFE_L, 610, SAFE_W, 320)
  } else if ("big_number" === i) {
    drawCard(e, SAFE_L, 180, SAFE_W, 820, 20, {
      shadow: !l,
      top: "rgba(68,26,32,0.48)",
      bot: "rgba(12,8,10,0.72)"
    }), e.save(), l || (e.shadowColor = "rgba(243,218,138,0.18)", e.shadowBlur = 8);
    const t = e.createLinearGradient(SAFE_L, 195, SAFE_L, 440);
    t.addColorStop(0, "#FFF0C2"), t.addColorStop(.5, "#D4AF5A"), t.addColorStop(1, "#8C661F"), e.font = `700 ${Math.round(220*mSc)}px Oswald,sans-serif`, e.fillStyle = t, e.textAlign = "left", e.textBaseline = "top", e.fillText(m.toUpperCase(), SAFE_L + 48, 225, SAFE_W - 96), e.restore(), r && addHit("meta", SAFE_L + 40, 218, SAFE_W - 80, Math.max(120, Math.round(220*mSc*1.07)));
    const a = y(SAFE_L + 48, 505, b, SAFE_W - 96);
    v(SAFE_L + 48, a + 24, _, SAFE_W - 96)
  } else if ("two_col" === i) {
    const t = y(SAFE_L, 180, b, SAFE_W);
    v(SAFE_L, t + 14, Math.round(_ * 28 / 32), SAFE_W);
    const o = 458,
      s = 388,
      i = 680;
    [
      [SAFE_L, a.lbl1 || "SIDE A", COL.gold],
      [SAFE_L + o + 36, a.lbl2 || "SIDE B", COL.ruby]
    ].forEach((([t, n, d], c) => {
      drawCard(e, t, s, o, i, 14, {
        shadow: !l,
        solidStroke: d,
        lw: 1.8
      }), drawBadge(e, n, t + 24, s + 24, {
        fontSize: 18,
        height: 36,
        scale: c ? l2Sc : l1Sc,
        mini: l,
        bg: c ? COL.burgundy : "rgba(212,175,90,0.16)",
        border: d,
        color: c ? COL.white : COL.goldHi
      }, r, c ? "lbl2" : "lbl1"), (c && a.listItems.length > 3 ? a.listItems.slice(3, 6) : a.listItems.slice(0, 3)).forEach(((a, l) => {
        e.font = "700 26px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.title, t + 24, s + 96 + 165 * l, o - 48), e.font = "400 23px Inter,sans-serif", e.fillStyle = COL.body, wrap(e, a.desc, o - 48).slice(0, 3).forEach(((a, o) => e.fillText(a, t + 24, s + 136 + 165 * l + 30 * o)))
      }))
    })), r && (addHit("two_col_0", SAFE_L, s + 64, o, i - 64), addHit("two_col_1", SAFE_L + o + 36, s + 64, o, i - 64))
  } else if ("timeline_v" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 14, Math.round(_ * 28 / 32), SAFE_W);
    const o = a.listItems.slice(0, 5),
      s = Math.max(355, t + 82),
      n = Math.min(156, Math.floor((1150 - s) / Math.max(1, o.length))),
      d = SAFE_L + 34,
      c = o.length >= 3 ? 2 : 0;
    if (o.length > 1) {
      const t = e.createLinearGradient(0, s + 44, 0, s + (o.length - 1) * n + 44);
      t.addColorStop(0, "rgba(212,175,90,0.65)"), t.addColorStop(1, "rgba(181,148,78,0.28)"), e.save(), e.strokeStyle = t, e.lineWidth = 2.5, e.beginPath(), e.moveTo(d, s + 44), e.lineTo(d, s + (o.length - 1) * n + 44), e.stroke(), e.restore()
    }
    o.forEach(((t, a) => {
      const o = s + a * n,
        r = n - 18,
        S = o + r / 2,
        p = a === c && "timeline_v" === i;
      if (drawCard(e, SAFE_L + 86, o, SAFE_W - 86, r, 12, {
          shadow: !l,
          top: p ? "#221315" : "#181213",
          bot: "#0C090A"
        }), p) {
        e.save(), rr(e, SAFE_L + 86, o + 4, 6, r - 8, 3);
        const t = e.createLinearGradient(0, o, 0, o + r);
        t.addColorStop(0, "#C82333"), t.addColorStop(1, "#7A0D18"), e.fillStyle = t, e.fill(), e.restore()
      }
      e.save(), !l && p ? (e.shadowColor = "rgba(196,32,48,0.85)", e.shadowBlur = 8) : l || (e.shadowColor = "rgba(0,0,0,0.6)", e.shadowBlur = 12);
      const h = e.createRadialGradient(d - 8, S - 10, 4, d, S, 30);
      h.addColorStop(0, "#F8E6AA"), h.addColorStop(.55, "#D4AF5A"), h.addColorStop(1, "#8B6722"), e.beginPath(), e.arc(d, S, 28, 0, 2 * Math.PI), e.fillStyle = h, e.fill(), e.shadowBlur = 0, e.strokeStyle = p ? "#F3DA8A" : "rgba(243,218,138,0.55)", e.lineWidth = 1.8, e.stroke(), e.font = "700 24px Oswald,sans-serif", e.fillStyle = "#0D0A0B", e.textAlign = "center", e.textBaseline = "middle", e.fillText(String(a + 1).padStart(2, "0"), d, S + 1), e.restore(), e.font = "700 27px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "top", e.fillText((t.title || "").toUpperCase(), SAFE_L + 116, o + Math.max(18, .2 * r), SAFE_W - 148), e.font = "400 23px Inter,sans-serif", e.fillStyle = COL.body, e.fillText(t.desc || "", SAFE_L + 116, o + Math.max(58, .52 * r), SAFE_W - 148)
    })), r && addHit("data", SAFE_L, s, SAFE_W, o.length * n)
  } else if (["chart_bars", "chart_vbars", "chart_trend", "chart_donut", "table_matrix", "kpi_deck"].includes(i)) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 23 / 32), SAFE_W), drawCard(e, SAFE_L, 352, SAFE_W, 720, 16, {
      shadow: !l
    }), r && addHit("data", SAFE_L, 352, SAFE_W, 720);
    const o = a.bars.slice(0, 7),
      s = o.reduce(((e, t) => e + Math.max(0, Number(t.value) || 0)), 0) || 1,
      n = Math.max(...o.map((e => Math.max(0, Number(e.value) || 0))), 1),
      cc = getChartCfg(a);
    if ("chart_bars" === i) {
      const bStep = Math.min(130, Math.floor(580 / Math.max(1, o.length)));
      const bH = Math.min(76, Math.max(38, bStep - 26));
      const bStart = Math.round(712 - (o.length * bStep - (bStep - bH)) / 2);
      const bRad = Math.min(14, Math.round(bH * 0.28));
      const hasAnyIcon = o.some(b => (b.a && String(b.a).trim()) || (b.icon && String(b.icon).trim()) || b.img);
      const showIcons = a.showBarIcons !== false && hasAnyIcon;
      const barX = 418;
      const barW = 392;
      const iconR = Math.min(24, Math.round(bH * 0.38));
      const lblX = showIcons ? (SAFE_L + iconR * 2 + 28) : (SAFE_L + 16);
      const lblMaxW = Math.max(120, barX - 18 - lblX);
      const wrapBarLbl = (txt, maxW) => {
        const words = String(txt || "").toUpperCase().split(/\s+/).filter(Boolean);
        if (!words.length) return [""];
        const out = [];
        let cur = words[0];
        for (let k = 1; k < words.length; k++) {
          const test = cur + " " + words[k];
          if (e.measureText(test).width <= maxW) cur = test;
          else { out.push(cur); cur = words[k]; if (out.length === 1) { cur = words.slice(k).join(" "); break; } }
        }
        out.push(cur);
        return out.slice(0, 2);
      };
      o.forEach(((t, idx) => {
        const y0 = bStart + bStep * idx,
          r = Math.max(16, normChartRatio(Math.max(0, Number(t.value) || 0), cc, n) * barW);
        // Optional icon/emoji/alphabet/image badge on far left
        if (showIcons) {
          const badgeObj = { a: (t.a || t.icon || "").trim(), img: t.img || null };
          if (badgeObj.a || badgeObj.img) {
            drawBadgeContent(e, badgeObj, SAFE_L + 10 + iconR, y0 + bH / 2, iconR, idx % 2 ? "#FF8E99" : COL.goldHi);
          }
        }
        // Left-aligned wrapping label (1 or 2 lines)
        withGraphShadow(e, l, () => {
          const fSz = Math.round(19 * Math.max(0.75, Math.min(1.18, gs)));
          e.font = `700 ${fSz}px Inter,sans-serif`;
          e.fillStyle = COL.white;
          e.textAlign = "left";
          e.textBaseline = "middle";
          const ls = wrapBarLbl(t.label, lblMaxW);
          if (ls.length === 1) {
            e.fillText(ls[0], lblX, y0 + bH / 2, lblMaxW);
          } else {
            const lh = Math.round(fSz * 1.18);
            e.fillText(ls[0], lblX, y0 + bH / 2 - lh / 2, lblMaxW);
            e.fillText(ls[1], lblX, y0 + bH / 2 + lh / 2, lblMaxW);
          }
        });
        // Bar track shifted right
        rr(e, barX, y0, barW, bH, bRad), e.fillStyle = "rgba(255,255,255,0.05)", e.fill(), e.strokeStyle = "rgba(243,218,138,0.14)", e.lineWidth = 1, e.stroke();
        const ig = e.createLinearGradient(barX, 0, barX + r, 0);
        idx % 2 ? (ig.addColorStop(0, "rgba(122,13,24,0.88)"), ig.addColorStop(1, "#E12D3F")) : (ig.addColorStop(0, "rgba(158,118,40,0.88)"), ig.addColorStop(1, "#FFE7A0"));
        e.save(), l || (e.shadowColor = idx % 2 ? "rgba(225,45,63,0.22)" : "rgba(243,218,138,0.20)", e.shadowBlur = 6), rr(e, barX, y0, r, bH, bRad), e.fillStyle = ig, e.fill(), e.restore();
        e.save(), rr(e, barX + 2, y0 + 2, Math.max(4, r - 4), Math.round(bH * 0.36), Math.max(4, bRad - 2)), e.fillStyle = "rgba(255,250,240,0.20)", e.fill(), e.restore();
        // Value + % cleanly at right of bar
        withGraphShadow(e, l, () => {
          const valX = barX + r + 14;
          const pctTxt = cc.showValue || cc.showPercent ? fmtChartVal(t.value, cc, s) : `${t.value}`;
          e.font = `700 ${Math.round(19 * Math.max(0.75, Math.min(1.18, gs)))}px Inter,sans-serif`;
          const room = SAFE_R - valX - 6;
          if (room >= 85) {
            e.fillStyle = COL.goldHi; e.textAlign = "left"; e.textBaseline = "middle";
            e.fillText(pctTxt, valX, y0 + bH / 2, room);
          } else {
            e.fillStyle = "#17120E"; e.textAlign = "right"; e.textBaseline = "middle";
            e.fillText(pctTxt, barX + r - 12, y0 + bH / 2, Math.max(50, r - 20));
          }
        });
      }));
    }
    else if ("chart_vbars" === i) {
      const t = 780 / Math.max(1, o.length);
      if (cc.showGrid) {
        e.save(), e.setLineDash([6, 6]), e.strokeStyle = "rgba(243,218,138,0.12)";
        for (let t = 0; t <= 4; t++) {
          const a = 440 + 112.5 * t;
          e.beginPath(), e.moveTo(130, a), e.lineTo(950, a), e.stroke()
        }
        e.restore();
      }
      o.forEach(((a, o) => {
        const r = Math.max(16, normChartRatio(a.value, cc, n) * 450),
          s = 150 + o * t + 18,
          i = 890 - r,
          d = t - 36;
        rr(e, s, 440, d, 450, 10), e.fillStyle = "rgba(255,255,255,0.035)", e.fill(), e.strokeStyle = "rgba(243,218,138,0.10)", e.lineWidth = 1, e.stroke();
        const c = e.createLinearGradient(0, i, 0, 890);
        o % 2 ? (c.addColorStop(0, "#E12D3F"), c.addColorStop(1, "rgba(78,8,16,0.72)")) : (c.addColorStop(0, "#FFE7A0"), c.addColorStop(1, "rgba(140,102,32,0.72)")), e.save(), l || (e.shadowColor = o % 2 ? "rgba(225,45,63,0.22)" : "rgba(243,218,138,0.20)", e.shadowBlur = 6), rr(e, s, i, d, r, 10), e.fillStyle = c, e.fill(), e.restore(), e.save(), rr(e, s + 3, i + 3, Math.max(4, .36 * d), Math.max(8, r - 6), 6), e.fillStyle = "rgba(255,250,240,0.16)", e.fill(), e.restore(), withGraphShadow(e, l, () => { e.font = `700 ${Math.round(22*gs)}px Oswald,sans-serif`; e.fillStyle = COL.goldHi; e.textAlign = "center"; e.textBaseline = "bottom"; e.fillText(fmtChartVal(a.value, cc, s), s + d / 2, i - 10); e.font = `600 ${Math.round(16*gs)}px Inter,sans-serif`; e.fillStyle = COL.body; e.textBaseline = "top"; e.fillText(String(a.label || ""), s + d / 2, 908, t - 10); })
      }));
      const vbNote = (l ? "SOURCE: VERIFIED DATA" : (a.meta || "")).trim();
      if (vbNote) {
        e.save();
        const vbFs = Math.round(22 * mSc);
        e.font = `600 ${vbFs}px Inter,sans-serif`;
        e.fillStyle = COL.champ;
        e.textAlign = "center";
        e.textBaseline = "top";
        e.fillText(vbNote, 540, 1094, SAFE_W - 24);
        e.restore();
      }
      r && addHit("meta", SAFE_L, 1082, SAFE_W, Math.max(54, Math.round(32 * mSc) + 20));
    } else if ("chart_donut" === i) {
      const t = ["#D4AF5A", "#C82333", "#2E9E8F", "#4A7EC7", "#D97A34", "#8B5CF6", "#E06D94"];
      let a = -Math.PI / 2;
      e.save(), l || (e.shadowColor = "rgba(0,0,0,0.32)", e.shadowBlur = 8), o.forEach(((l, o) => {
        const r = l.value / s * Math.PI * 2;
        e.beginPath(), e.moveTo(350, 710), e.arc(350, 710, 205, a, a + r), e.closePath(), e.fillStyle = t[o % t.length], e.fill(), a += r
      })), e.restore(), e.save(), l || (e.shadowColor = "rgba(243,218,138,0.14)", e.shadowBlur = 6), e.beginPath(), e.arc(350, 710, 208, 0, 2 * Math.PI), e.strokeStyle = "rgba(243,218,138,0.26)", e.lineWidth = 2, e.stroke(), e.restore(), e.beginPath(), e.arc(350, 710, 116, 0, 2 * Math.PI), e.fillStyle = "#100B0D", e.fill(), e.strokeStyle = "rgba(243,218,138,0.48)", e.lineWidth = 2.5, e.stroke(), e.font = "700 50px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", (() => {
        const dm = cc.centerMode;
        const cTxt = dm === "none" ? "" : dm === "custom" ? (cc.centerText || "") : (dm === "sum" || dm === "value") ? `${cc.prefix}${cc.decimals > 0 ? s.toFixed(cc.decimals) : Math.round(s)}${cc.suffix}` : "100%";
        if (cTxt) e.fillText(cTxt, 350, 710, 200);
      })(), o.forEach(((a, l) => {
        const o = 475 + 76 * l;
        rr(e, 610, o, 22, 22, 5), e.fillStyle = t[l % t.length], e.fill(), withGraphShadow(e, l, () => { const dFs = Math.round(21*gs); const pctStr = cc.showPercent ? ` ${Math.round(a.value/s*100)}%` : (cc.showValue ? ` ${cc.prefix}${cc.decimals > 0 ? (Number(a.value)||0).toFixed(cc.decimals) : Math.round(Number(a.value)||0)}${cc.suffix}` : ''); e.font = `600 ${dFs}px Inter,sans-serif`; e.textAlign = "left"; e.textBaseline = "middle"; const maxLw = SAFE_R - 668; const pctW = e.measureText(pctStr).width; const lblStr = String(a.label || ""); const lblMax = Math.max(40, maxLw - pctW - 4); e.fillStyle = COL.white; e.fillText(lblStr, 646, o + 11, lblMax); const drawnLblW = Math.min(e.measureText(lblStr).width, lblMax); e.fillStyle = COL.muted; e.fillText(pctStr, 646 + drawnLblW, o + 11); })
      }))
    } else if ("kpi_deck" === i) a.kpis.slice(0, 3).forEach(((t, a) => {
      const o = 405 + 210 * a;
      drawCard(e, SAFE_L + 30, o, SAFE_W - 60, 175, 14, {
        shadow: !l,
        top: "#181112",
        bot: "#0A0708"
      }), e.font = "600 20px Inter,sans-serif", e.fillStyle = COL.muted, e.textAlign = "left", e.textBaseline = "middle", e.fillText(t.label, SAFE_L + 64, o + 48, SAFE_W - 240), e.save(), l || (e.shadowColor = "rgba(212,175,90,0.28)", e.shadowBlur = 5), e.font = "700 72px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.fillText(t.value, SAFE_L + 64, o + 116, SAFE_W - 240), e.restore(), t.delta && (e.font = "700 26px Inter,sans-serif", e.fillStyle = COL.gold, e.textAlign = "right", e.fillText(t.delta, SAFE_R - 64, o + 116))
    }));
    else if ("table_matrix" === i) {
      const t = a.tableCols.slice(0, 5),
        l = a.tableRows.slice(0, 6),
        o = SAFE_W / t.length,
        r = e.createLinearGradient(SAFE_L, 353, SAFE_L, 425);
      r.addColorStop(0, "#5C0A12"), r.addColorStop(1, "#2A0408"), rr(e, SAFE_L + 1, 353, SAFE_W - 2, 72, 14), e.fillStyle = r, e.fill(), e.fillRect(SAFE_L + 1, 389, SAFE_W - 2, 36), t.forEach(((t, a) => {
        e.font = "700 20px Inter,sans-serif", e.fillStyle = COL.champ, e.textAlign = 0 === a ? "left" : "right", e.textBaseline = "middle", e.fillText(t, 0 === a ? SAFE_L + 28 : SAFE_L + (a + 1) * o - 24, 389, o - 36)
      })), l.forEach(((a, l) => {
        const r = 425 + 100 * l;
        l % 2 && (e.fillStyle = "rgba(255,255,255,0.025)", e.fillRect(SAFE_L + 2, r, SAFE_W - 4, 100)), e.strokeStyle = "rgba(181,148,78,0.16)", e.lineWidth = 1, e.beginPath(), e.moveTo(SAFE_L, r), e.lineTo(SAFE_R, r), e.stroke(), t.forEach(((t, l) => {
          e.font = "500 22px Inter,sans-serif", e.fillStyle = 0 === l ? COL.white : COL.goldHi, e.textAlign = 0 === l ? "left" : "right", e.textBaseline = "middle", e.fillText(String(a[l] || ""), 0 === l ? SAFE_L + 28 : SAFE_L + (l + 1) * o - 24, r + 50, o - 36)
        }))
      }))
    } else if ("chart_trend" === i) {
      const t = a.trendSeries1,
        o = a.trendSeries2,
        yMin = cc.scaleMode === "custom" ? cc.min : 0,
        r = cc.scaleMode === "custom" ? Math.max(yMin + 1, cc.max) : cc.scaleMode === "percent" ? 100 : 1.18 * Math.max(...t, ...o, 1),
        s = 165,
        i = 760,
        n = 930,
        d = 440,
        c = (e, t) => s + i * e / Math.max(1, t - 1),
        S = e => n - Math.max(0, Math.min(1, (e - yMin) / Math.max(1e-9, r - yMin))) * d;
      e.font = "600 18px Inter,sans-serif", e.textBaseline = "middle", e.textAlign = "left", [
        [SAFE_L + 44, COL.goldHi, l ? "SERIES A" : (a.trendName1 || "SERIES A")],
        [SAFE_L + 260, COL.ruby, l ? "SERIES B" : (a.trendName2 || "SERIES B")]
      ].forEach((([lx, col, lbl]) => {
        e.beginPath(), e.arc(lx, 410, 9, 0, 2 * Math.PI), e.fillStyle = col, e.fill(), withGraphShadow(e, l, () => { e.font = `700 ${Math.round(18*gs)}px Inter,sans-serif`; e.fillStyle = COL.white; e.fillText(String(lbl).toUpperCase(), lx + 18, 411, 180); })
      })), e.save(), e.setLineDash([7, 7]), e.lineWidth = 1, e.font = "500 18px Inter,sans-serif", e.textAlign = "right";
      for (let t = 0; t <= 4; t++) {
        const a = n - t / 4 * d,
          gv = yMin + (r - yMin) * t / 4,
          l = `${cc.prefix}${cc.decimals > 0 ? gv.toFixed(cc.decimals) : Math.round(gv)}${cc.suffix}`;
        if (cc.showGrid) { e.strokeStyle = 0 === t ? "rgba(181,148,78,0.28)" : "rgba(255,255,255,0.09)", e.beginPath(), e.moveTo(s - 10, a), e.lineTo(s + i + 10, a), e.stroke(); }
        e.setLineDash([]), e.fillStyle = COL.muted, e.fillText(l, s - 22, a + 1), e.setLineDash([7, 7])
      }
      e.restore();
      const p = (t, a, o, r) => {
        if (!t.length) return;
        const s = t.map(((e, a) => [c(a, t.length), S(e), e])),
          i = e.createLinearGradient(0, n - d, 0, n);
        i.addColorStop(0, o), i.addColorStop(1, "rgba(0,0,0,0)"), e.beginPath(), s.forEach((([t, a], l) => l ? e.lineTo(t, a) : e.moveTo(t, a))), e.lineTo(s[s.length - 1][0], n), e.lineTo(s[0][0], n), e.closePath(), e.fillStyle = i, e.fill(), e.save(), l || (e.shadowColor = a, e.shadowBlur = 5), e.beginPath(), s.forEach((([t, a], l) => l ? e.lineTo(t, a) : e.moveTo(t, a))), e.strokeStyle = a, e.lineWidth = 6, e.lineJoin = "round", e.stroke(), e.restore(), s.forEach((([t, o, s]) => {
          e.save(), l || (e.shadowColor = a, e.shadowBlur = 8), e.beginPath(), e.arc(t, o, 11, 0, 2 * Math.PI), e.fillStyle = a, e.fill(), e.shadowBlur = 0, e.beginPath(), e.arc(t, o, 4.5, 0, 2 * Math.PI), e.fillStyle = "#FFF8EA", e.fill(), e.restore(), withGraphShadow(e, l, () => { e.font = `700 ${Math.round(22*gs)}px Inter,sans-serif`; e.fillStyle = a; e.textAlign = "center"; e.textBaseline = r < 0 ? "bottom" : "top"; e.fillText(`${cc.prefix}${cc.decimals > 0 ? (Number(s)||0).toFixed(cc.decimals) : Math.round(Number(s)||0)}${cc.suffix}`, t, o + r); })
        }))
      };
      p(o, COL.ruby, "rgba(166,28,40,0.34)", 18), p(t, COL.goldHi, "rgba(212,175,90,0.30)", -18), a.trendLabels.forEach(((t, l) => {
        withGraphShadow(e, false, () => { e.font = `600 ${Math.round(20*gs)}px Inter,sans-serif`; e.fillStyle = COL.body; e.textAlign = "center"; e.textBaseline = "top"; e.fillText(t, c(l, a.trendLabels.length), n + 20); })
      }))
    }
  } else if ("biz_cover" === i) {
    drawSlot(e, a.slots[0], 0, 0, W, 760, {
      slotIndex: 0,
      border: !1,
      record: r,
      mini: l,
      placeholder: "CASE STUDY PHOTO"
    }), e.save(), e.beginPath(), e.moveTo(0, 650), e.lineTo(W, 520), e.lineTo(W, H), e.lineTo(0, H), e.closePath();
    const t = e.createLinearGradient(0, 520, 0, H);
    t.addColorStop(0, "rgba(26,11,14,0.96)"), t.addColorStop(.55, "rgba(12,8,10,0.98)"), t.addColorStop(1, "#070608"), e.fillStyle = t, e.fill(), e.beginPath(), e.moveTo(0, 650), e.lineTo(W, 520), e.strokeStyle = COL.goldHi, e.lineWidth = 4.5, l || (e.shadowColor = "rgba(212,175,90,0.6)", e.shadowBlur = 6), e.stroke(), e.restore();
    const o = y(SAFE_L, 730, b + 14, SAFE_W);
    v(SAFE_L, o + 14, Math.round(_ * 30 / 32), SAFE_W), drawCard(e, SAFE_L, 1045, SAFE_W, 96, 16, {
      shadow: !l,
      top: "rgba(122,13,24,0.52)"
    }), e.save(), e.font = "700 26px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", e.fillText(m, 540, 1093, SAFE_W - 40), e.restore(), r && addHit("meta", SAFE_L, 1045, SAFE_W, 96)
  } else if ("trend_pulse_cover" === i) {
    const t = y(SAFE_L, 176, b + 6, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 26 / 32), SAFE_W), drawSlot(e, a.slots[0], SAFE_L, 415, SAFE_W, 560, {
      slotIndex: 0,
      radius: 18,
      borderWidth: 3.8,
      record: r,
      mini: l,
      placeholder: "TREND VISUAL"
    }), drawCard(e, SAFE_L, 1015, SAFE_W, 118, 20, {
      shadow: !l,
      top: "rgba(166,28,40,0.34)"
    }), e.save(), e.beginPath(), e.arc(SAFE_L + 48, 1074, 12, 0, 2 * Math.PI), e.fillStyle = "#FF4D5E", e.fill(), e.font = "700 24px Inter,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "middle", e.fillText(f, SAFE_L + 76, 1074, 620), e.font = "700 28px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "right", e.fillText(m, SAFE_R - 36, 1074, 220), e.restore(), r && (addHit("lbl1", SAFE_L, 1015, 680, 118), addHit("meta", SAFE_R - 260, 1015, 260, 118))
  } else if ("sci_cover" === i) {
    const t = y(SAFE_L, 172, b + 8, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 26 / 32), SAFE_W, !0), e.save(), e.strokeStyle = "rgba(212,175,90,0.32)", e.lineWidth = 2, e.setLineDash([8, 8]), e.beginPath(), e.arc(540, 725, 315, 0, 2 * Math.PI), e.stroke(), e.setLineDash([]), e.strokeStyle = "rgba(166,28,40,0.45)", e.lineWidth = 2, e.beginPath(), e.ellipse(540, 725, 375, 130, -.25, 0, 2 * Math.PI), e.stroke(), e.restore(), drawSlot(e, a.slots[0], 275, 460, 530, 530, {
      slotIndex: 0,
      circle: !0,
      borderWidth: 4.2,
      borderColor: COL.goldHi,
      record: r,
      mini: l,
      placeholder: "SPACE / LAB"
    }), e.save(), e.font = "600 20px Inter,sans-serif", e.fillStyle = COL.champ, e.textAlign = "center", e.textBaseline = "middle", e.fillText(m, 540, 1110, SAFE_W), e.restore(), r && addHit("meta", SAFE_L, 1082, SAFE_W, 56)
  } else if ("tech_cover" === i) {
    drawCard(e, SAFE_L, 180, SAFE_W, 955, 24, {
      shadow: !l
    }), e.save(), ["#A61C28", "#D4AF5A", "#6B655D"].forEach(((t, a) => {
      e.beginPath(), e.arc(SAFE_L + 38 + 28 * a, 220, 8, 0, 2 * Math.PI), e.fillStyle = t, e.fill()
    })), e.font = "600 18px Inter,sans-serif", e.fillStyle = COL.muted, e.textAlign = "right", e.textBaseline = "middle", e.fillText(f, SAFE_R - 34, 220, 620), e.fillStyle = "rgba(212,175,90,0.2)", e.fillRect(SAFE_L + 24, 252, SAFE_W - 48, 1.5), e.restore(), r && addHit("lbl1", SAFE_L + 180, 194, SAFE_W - 200, 52);
    const t = y(SAFE_L + 40, 286, b + 8, SAFE_W - 80);
    v(SAFE_L + 40, t + 10, Math.round(_ * 26 / 32), SAFE_W - 80), drawSlot(e, a.slots[0], SAFE_L + 40, 540, SAFE_W - 80, 470, {
      slotIndex: 0,
      radius: 16,
      borderWidth: 3.8,
      record: r,
      mini: l,
      placeholder: "UI / DEMO SCREEN"
    }), e.save(), e.font = "700 22px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "middle", e.fillText(m, SAFE_L + 44, 1072, SAFE_W - 88), e.restore(), r && addHit("meta", SAFE_L + 32, 1044, SAFE_W - 64, 56)
  } else if ("fin_cover" === i) {
    drawCard(e, SAFE_L, 178, SAFE_W, 250, 20, {
      shadow: !l,
      top: "rgba(122,13,24,0.36)"
    });
    const t = y(SAFE_L + 38, 210, b + 6, SAFE_W - 76);
    v(SAFE_L + 38, t + 8, Math.round(_ * 24 / 32), SAFE_W - 76), drawSlot(e, a.slots[0], SAFE_L, 466, SAFE_W, 520, {
      slotIndex: 0,
      radius: 18,
      borderWidth: 3.8,
      record: r,
      mini: l,
      placeholder: "FINANCE VISUAL"
    }), getCards(i, a, l).slice(0, 3).forEach(((t, a) => {
      const o = SAFE_L + 326 * a;
      drawCard(e, o, 1022, 300, 114, 16, {
        shadow: !l
      }), e.save(), e.font = "600 18px Inter,sans-serif", e.fillStyle = COL.muted, e.textAlign = "center", e.fillText(t.a, o + 150, 1054, 280), e.font = "700 42px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.fillText(t.b, o + 150, 1100, 280), e.restore(), r && addHit("scard_" + a, o, 1022, 300, 114)
    }))
  } else if ("fit_cover" === i) {
    drawSlot(e, a.slots[0], SAFE_L, 176, SAFE_W, 640, {
      slotIndex: 0,
      radius: 20,
      borderWidth: 3.8,
      record: r,
      mini: l,
      placeholder: "TRAINING PHOTO"
    }), drawBadge(e, m, SAFE_L + 24, 202, {
      fontSize: 19,
      height: 46,
      bg: "rgba(122,13,24,0.88)"
    }, r, "meta");
    const t = y(SAFE_L, 858, b + 10, SAFE_W);
    v(SAFE_L, t + 12, Math.round(_ * 28 / 32), SAFE_W)
  } else if ("hist_cover" === i) {
    drawCard(e, SAFE_L, 178, SAFE_W, 956, 16, {
      shadow: !l
    }), drawBadge(e, m, 540, 212, {
      center: !0,
      fontSize: 20,
      height: 46,
      bg: "rgba(122,13,24,0.75)"
    }, r, "meta"), drawSlot(e, a.slots[0], SAFE_L + 44, 288, SAFE_W - 88, 490, {
      slotIndex: 0,
      radius: 10,
      borderWidth: 3.8,
      borderColor: COL.gold,
      record: r,
      mini: l,
      placeholder: "ARCHIVAL PHOTO"
    });
    const t = y(SAFE_L + 44, 818, b + 6, SAFE_W - 88, !0);
    v(SAFE_L + 44, t + 10, Math.round(_ * 26 / 32), SAFE_W - 88, !0)
  } else if ("trv_cover" === i) {
    drawCard(e, SAFE_L, 180, SAFE_W, 950, 26, {
      shadow: !l
    }), e.save(), e.font = "700 22px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "middle", e.fillText(f, SAFE_L + 38, 228, 380), e.font = "600 18px Inter,sans-serif", e.fillStyle = COL.muted, e.textAlign = "right", e.fillText(m, SAFE_R - 38, 228, 460), e.setLineDash([8, 8]), e.strokeStyle = "rgba(212,175,90,0.38)", e.lineWidth = 2, e.beginPath(), e.moveTo(SAFE_L + 24, 264), e.lineTo(SAFE_R - 24, 264), e.stroke(), e.setLineDash([]), e.restore(), r && (addHit("lbl1", SAFE_L + 24, 200, 420, 56), addHit("meta", SAFE_R - 480, 200, 456, 56)), drawSlot(e, a.slots[0], SAFE_L + 32, 294, SAFE_W - 64, 520, {
      slotIndex: 0,
      radius: 16,
      borderWidth: 3.8,
      record: r,
      mini: l,
      placeholder: "DESTINATION PHOTO"
    });
    const t = y(SAFE_L + 38, 852, b + 4, SAFE_W - 76);
    v(SAFE_L + 38, t + 10, Math.round(_ * 25 / 32), SAFE_W - 76)
  } else if ("mind_cover" === i) {
    drawCard(e, SAFE_L + 20, 220, SAFE_W - 40, 860, 32, {
      shadow: !l,
      top: "rgba(54,24,28,0.42)"
    });
    const mcG = l ? "“" : (a.quoteGlyph !== undefined ? a.quoteGlyph : "“");
    if (mcG) {
      e.save(), e.font = `700 ${mcG.length > 2 ? 30 : 88}px ${mcG.length > 2 ? "Oswald,sans-serif" : "Georgia,serif"}`,
      e.fillStyle = "rgba(243,218,138,0.92)", e.textAlign = "center", e.textBaseline = "middle";
      const mcW = Math.max(96, Math.round(e.measureText(mcG).width + 52));
      rr(e, 540 - mcW / 2, 272, mcW, 76, 38), e.fillStyle = "rgba(212,175,90,0.18)", e.fill(), e.strokeStyle = "#F3DA8A", e.lineWidth = 2.4, e.stroke();
      e.fillStyle = "#F3DA8A", e.fillText(mcG, 540, mcG.length > 2 ? 311 : 326), e.restore();
    }
    r && addHit("quoteIcon", 420, 256, 240, 108);
    const t = y(SAFE_L + 70, 440, b + 18, SAFE_W - 140, !0);
    v(SAFE_L + 70, t + 28, Math.round(_ * 32 / 32), SAFE_W - 140, !0), e.save(), e.fillStyle = COL.gold, e.fillRect(480, 920, 120, 4), e.font = "600 20px Inter,sans-serif", e.fillStyle = COL.champ, e.textAlign = "center", e.fillText(m, 540, 968, SAFE_W - 120), e.restore(), r && addHit("meta", SAFE_L + 60, 940, SAFE_W - 120, 56)
  } else if ("sci_formula" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 25 / 32), SAFE_W, !0), drawCard(e, SAFE_L, t + 92, SAFE_W, 250, 24, {
      shadow: !l,
      top: "rgba(122,13,24,0.38)"
    }), e.save(), l || (e.shadowColor = "rgba(212,175,90,0.22)", e.shadowBlur = 8), e.font = "700 104px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", e.fillText(m, 540, t + 217, SAFE_W - 60), e.restore(), r && addHit("meta", SAFE_L, t + 92, SAFE_W, 250), getCards(i, a, l).slice(0, 3).forEach(((a, o) => {
      const r = SAFE_L + 326 * o,
        s = t + 382;
      drawCard(e, r, s, 300, 270, 20, {
        shadow: !l
      }), e.save(), e.font = "700 60px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "top", drawBadgeContent(e, a, r + 150, s + 64, 54, COL.goldHi), e.font = "700 26px Oswald,sans-serif", e.fillStyle = COL.white, e.fillText(String(a.b || "").toUpperCase(), r + 150, s + 122, 272), e.font = "400 21px Inter,sans-serif", e.fillStyle = COL.body, wrap(e, a.c, 264).slice(0, 2).forEach(((t, a) => e.fillText(t, r + 150, s + 170 + 28 * a))), e.restore()
    })), r && addHit("data", SAFE_L, t + 382, SAFE_W, 270)
  } else if ("sci_experiment" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = ["#A61C28", "#D4AF5A", "#E6C36B"],
      s = getCards(i, a, l).slice(0, 6),
      cnt = Math.max(1, s.length),
      gap = cnt >= 6 ? 14 : cnt >= 5 ? 18 : 26,
      n = Math.min(212, Math.floor((cnt >= 6 ? 708 : 672) / cnt));
    s.forEach(((a, rIdx) => {
      const cy = t + 82 + rIdx * n,
        ch = Math.max(82, n - gap),
        barPad = Math.max(14, Math.min(24, Math.round(ch * 0.18))),
        hdrFs = cnt >= 6 ? 16 : cnt >= 5 ? 18 : 20,
        bodyFs = cnt >= 6 ? 20 : cnt >= 5 ? 23 : 27,
        lineH = Math.round(bodyFs * 1.3),
        hdrY = cy + Math.max(14, Math.round(ch * 0.16)),
        bodyY = hdrY + hdrFs + (cnt >= 6 ? 10 : 14),
        maxLines = Math.max(1, Math.min(2, Math.floor((cy + ch - bodyY - 10) / lineH)));
      drawCard(e, SAFE_L, cy, SAFE_W, ch, cnt >= 6 ? 16 : 20, {
        shadow: !l
      }), e.save(), e.fillStyle = o[rIdx % 3], rr(e, SAFE_L + 20, cy + barPad, 10, Math.max(24, ch - barPad * 2), 5), e.fill(), e.font = `700 ${hdrFs}px Inter,sans-serif`, e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "top", e.fillText(`${a.a?`STEP ${a.a}  •  `:""}${String(a.b||"").toUpperCase()}`, SAFE_L + 50, hdrY, SAFE_W - 84), e.font = `500 ${bodyFs}px Inter,sans-serif`, e.fillStyle = COL.white, wrap(e, a.c || "", SAFE_W - 92).slice(0, maxLines).forEach(((ln, li) => e.fillText(ln, SAFE_L + 50, bodyY + lineH * li, SAFE_W - 84))), e.restore()
    })), r && addHit("data", SAFE_L, t + 82, SAFE_W, s.length * n)
  } else if ("tech_stack" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = ["#A61C28", "#B5892E", "#7A0D18", "#6E5626"],
      s = getCards(i, a, l).slice(0, 5),
      n = Math.min(168, Math.floor(680 / Math.max(1, s.length)));
    s.forEach(((a, r) => {
      const s = 22 * r,
        i = SAFE_W - 2 * s,
        d = SAFE_L + s,
        c = t + 84 + r * n,
        S = n - 24;
      drawCard(e, d, c, i, S, 20, {
        shadow: !l
      }), e.save(), e.fillStyle = o[r % 4], rr(e, d + 16, c + 20, 10, S - 40, 5), e.fill(), e.font = "700 18px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.a, d + 44, c + 20, i - 68), e.font = "700 36px Oswald,sans-serif", e.fillStyle = COL.white, e.fillText(a.b, d + 44, c + 44, i - 68), e.font = "400 21px Inter,sans-serif", e.fillStyle = COL.body, e.fillText(a.c, d + 44, c + 92, i - 68), e.restore()
    })), r && addHit("data", SAFE_L, t + 84, SAFE_W, s.length * n)
  } else if ("tech_workflow" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W, !0);
    const o = getCards(i, a, l).slice(0, 4),
      s = Math.min(220, Math.floor(690 / Math.max(1, o.length)));
    o.forEach(((a, r) => {
      const i = t + 96 + r * s,
        n = s - 64;
      drawCard(e, SAFE_L + 40, i, SAFE_W - 80, n, 22, {
        shadow: !l,
        top: 1 === r ? "rgba(122,13,24,0.44)" : void 0
      }), e.save(), e.font = "700 40px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", drawBadgeContent(e, a, SAFE_L + 118, i + n / 2, 38, COL.goldHi), e.font = "700 36px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.fillText(a.b, SAFE_L + 176, i + .36 * n, SAFE_W - 276), e.font = "400 24px Inter,sans-serif", e.fillStyle = COL.body, e.fillText(a.c, SAFE_L + 176, i + .66 * n, SAFE_W - 276), r < o.length - 1 && (e.font = "700 44px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.fillText("↓", 540, i + n + 32)), e.restore()
    })), r && addHit("data", SAFE_L, t + 96, SAFE_W, o.length * s)
  } else if ("fin_budget" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = getCards(i, a, l).slice(0, 4),
      s = ["#D4AF5A", "#A61C28", "#E6C36B", "#7A0D18"],
      n = o.map((e => Math.max(1, parseFloat(e.b) || 0))),
      d = n.reduce(((e, t) => e + t), 0) || 1,
      c = t + 84,
      S = 96;
    drawCard(e, SAFE_L, c, SAFE_W, S, 20, {
      shadow: !l
    });
    let p = SAFE_L + 12;
    const h = SAFE_W - 24;
    o.forEach(((t, a) => {
      const l = Math.round(n[a] / d * 100),
        r = Math.max(36, Math.round(h * (n[a] / d)) - (a < o.length - 1 ? 6 : 0));
      e.save(), e.fillStyle = s[a % 4], rr(e, p, c + 12, r, S - 24, 12), e.fill(), e.font = "700 30px Oswald,sans-serif", e.fillStyle = a % 2 == 1 ? "#FFF" : "#140D0E", e.textAlign = "center", e.textBaseline = "middle", e.fillText(`${l}%`, p + r / 2, c + S / 2), e.restore(), p += r + 6
    }));
    const fbCnt = Math.max(1, o.length),
      fbGap = fbCnt >= 4 ? 14 : 20,
      u = Math.min(150, Math.floor(520 / fbCnt));
    o.forEach(((t, idx) => {
      const cy = c + 128 + idx * u,
        ch = Math.max(88, u - fbGap),
        pct = Math.round(n[idx] / d * 100),
        pctFs = fbCnt >= 4 ? 46 : 56,
        titleFs = fbCnt >= 4 ? 28 : 34,
        descFs = fbCnt >= 4 ? 20 : 23,
        innerGap = fbCnt >= 4 ? 6 : 8,
        totalTextH = titleFs + innerGap + descFs,
        textTop = cy + Math.max(12, Math.round((ch - totalTextH) / 2));
      drawCard(e, SAFE_L, cy, SAFE_W, ch, 18, {
        shadow: !l
      }), e.save(), e.font = `700 ${pctFs}px Oswald,sans-serif`, e.fillStyle = s[idx % 4], e.textAlign = "left", e.textBaseline = "middle", e.fillText(`${pct}%`, SAFE_L + 36, cy + ch / 2), e.textBaseline = "top", e.font = `700 ${titleFs}px Oswald,sans-serif`, e.fillStyle = COL.white, e.fillText(t.a || "", SAFE_L + 180, textTop, SAFE_W - 216), e.font = `400 ${descFs}px Inter,sans-serif`, e.fillStyle = COL.body, e.fillText(t.c || "", SAFE_L + 180, textTop + titleFs + innerGap, SAFE_W - 216), e.restore()
    })), r && addHit("data", SAFE_L, c, SAFE_W, 128 + o.length * u)
  } else if ("fin_compound" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W), drawCard(e, SAFE_L, t + 80, SAFE_W, 640, 22, {
      shadow: !l
    });
    const numOnly = v => { const cl = String(v || "").replace(/[^0-9.]/g, ""); return parseFloat(cl) || 0; };
    const o = getCards(i, a, l).slice(0, 6),
      s = Math.max(...o.map((e => numOnly(e.b))), 1),
      n = (SAFE_W - 84) / Math.max(1, o.length),
      d = Math.min(142, n - 26);
    o.forEach(((a, r) => {
      const i = Math.max(.08, numOnly(a.b) / s),
        c = SAFE_L + 42 + r * n + (n - d) / 2,
        S = Math.round(420 * i),
        p = t + 610 - S,
        h = e.createLinearGradient(0, p, 0, t + 610);
      h.addColorStop(0, r === o.length - 1 ? "#F7E29B" : "#C82333"), h.addColorStop(1, r === o.length - 1 ? "#B5892E" : "#5C0811"), e.save(), l || r !== o.length - 1 || (e.shadowColor = "rgba(212,175,90,0.55)", e.shadowBlur = 8), rr(e, c, p, d, S, 12), e.fillStyle = h, e.fill(), e.restore(), e.save(), e.font = "700 24px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.fillText(a.b, c + d / 2, p - 16, n - 6), e.font = "600 20px Inter,sans-serif", e.fillStyle = COL.body, e.fillText(a.a, c + d / 2, t + 648, n - 6), e.restore()
    })), r && addHit("data", SAFE_L, t + 80, SAFE_W, 640)
  } else if ("fit_workout" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = getCards(i, a, l).slice(0, 6),
      s = Math.min(126, Math.floor(660 / Math.max(1, o.length)));
    o.forEach(((a, o) => {
      const r = t + 82 + o * s,
        i = s - 20,
        n = String(a.c || "").split("•").map((e => e.trim())),
        boxTxt = a.d !== undefined ? String(a.c || "") : (n[0] || ""),
        restTxt = a.d !== undefined ? String(a.d || "") : (n[1] || "");
      drawCard(e, SAFE_L, r, SAFE_W, i, 18, {
        shadow: !l
      }), e.save(), e.fillStyle = "#7A0D18", rr(e, SAFE_L + 18, r + 18, 70, i - 36, 14), e.fill(), e.strokeStyle = COL.gold, e.lineWidth = 2, e.stroke(), e.font = "700 30px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", drawBadgeContent(e, a, SAFE_L + 53, r + i / 2, 30, COL.goldHi), e.font = "700 32px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.fillText(a.b, SAFE_L + 114, r + .36 * i, SAFE_W - 350), e.font = "500 20px Inter,sans-serif", e.fillStyle = COL.champ, e.fillText(restTxt ? `Rest: ${restTxt}` : "", SAFE_L + 114, r + .72 * i, SAFE_W - 350), rr(e, SAFE_R - 210, r + i / 2 - 29, 186, 58, 14), e.fillStyle = "rgba(212,175,90,0.16)", e.fill(), e.strokeStyle = COL.gold, e.lineWidth = 1.8, e.stroke(), e.font = "700 26px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.fillText(boxTxt, SAFE_R - 117, r + i / 2 + 1, 168), e.restore()
    })), r && addHit("data", SAFE_L, t + 82, SAFE_W, o.length * s)
  } else if ("fit_macros" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = ["#D4AF5A", "#A61C28", "#E6C36B", "#7A0D18"],
      s = getCards(i, a, l).slice(0, 4),
      n = Math.min(198, Math.floor(690 / Math.max(1, s.length)));
    s.forEach(((a, r) => {
      const sy = t + 88 + r * n,
        ch = n - 20,
        bh = Math.min(26, Math.max(16, Math.round(ch * 0.19))),
        by = sy + ch - bh - 22,
        _cc = getChartCfg(a),
        _raw = Math.max(0, parseFloat(a.c) || 0),
        _mx = _cc.scaleMode === "custom" ? Math.max(1e-9, _cc.max - _cc.min) : 100,
        _mn = _cc.scaleMode === "custom" ? _cc.min : 0,
        d = Math.max(0, Math.min(1, (_raw - _mn) / _mx)),
        _pctTxt = _cc.showPercent ? ` (${Math.round(d * 100)}%)` : "",
        _valTxt = `${_cc.prefix}${_cc.decimals > 0 ? _raw.toFixed(_cc.decimals) : Math.round(_raw * 100) / 100}${_cc.suffix}`,
        _disp = a.b ? `${a.b}${_pctTxt}` : `${_valTxt}${_pctTxt}`;
      drawCard(e, SAFE_L, sy, SAFE_W, ch, 22, {
        shadow: !l
      }), e.save(), e.font = "700 30px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.a, SAFE_L + 36, sy + 24, 460), e.font = "700 38px Oswald,sans-serif", e.fillStyle = o[r % 4], e.textAlign = "right", e.fillText(_disp, SAFE_R - 36, sy + 18, 420), rr(e, SAFE_L + 36, by, SAFE_W - 72, bh, Math.round(bh / 2)), e.fillStyle = "rgba(255,255,255,0.06)", e.fill(), rr(e, SAFE_L + 36, by, Math.max(bh, Math.round((SAFE_W - 72) * d)), bh, Math.round(bh / 2)), e.fillStyle = o[r % 4], e.fill(), e.restore()
    })), r && addHit("data", SAFE_L, t + 88, SAFE_W, s.length * n)
  } else if ("plan_abc" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W, !0);
    const o = ["#9A9284", "#D4AF5A", "#A61C28"];
    getCards(i, a, l).slice(0, 3).forEach(((a, r) => {
      const s = 1 === r,
        i = SAFE_L + 326 * r,
        n = t + (s ? 104 : 140);
      drawCard(e, i, n, 300, s ? 540 : 470, 24, {
        shadow: !l,
        top: s ? "rgba(122,13,24,0.48)" : void 0,
        solidStroke: s ? COL.goldHi : void 0
      }), e.save(), s && (() => { const recTxt = (l ? "RECOMMENDED" : (a.meta && String(a.meta).trim() ? String(a.meta).trim() : "RECOMMENDED")).toUpperCase(); e.font = "700 16px Inter,sans-serif"; const pillW = Math.max(156, Math.min(276, Math.round(e.measureText(recTxt).width + 38))); rr(e, i + 150 - pillW / 2, n - 18, pillW, 36, 18); e.fillStyle = "#D4AF5A"; e.fill(); e.fillStyle = "#140D0E"; e.textAlign = "center"; e.textBaseline = "middle"; e.fillText(recTxt, i + 150, n, pillW - 20); })(), e.font = "700 22px Inter,sans-serif", e.fillStyle = o[r % 3], e.textAlign = "center", e.textBaseline = "top", e.fillText(a.a, i + 150, n + 52, 272), e.font = "700 42px Oswald,sans-serif", e.fillStyle = COL.white, e.fillText(a.b, i + 150, n + 98, 272), e.fillStyle = "rgba(212,175,90,0.28)", e.fillRect(i + 36, n + 168, 228, 1.5), e.font = "400 23px Inter,sans-serif", e.fillStyle = COL.body, wrap(e, a.c, 252).slice(0, 4).forEach(((t, a) => e.fillText(t, i + 150, n + 206 + 34 * a))), e.restore()
    })), r && ([0,1,2].forEach(ci => addHit("scard_" + ci, SAFE_L + 326 * ci, t + (1 === ci ? 104 : 140), 300, 1 === ci ? 540 : 470)), addHit("meta", SAFE_L + 326 + 150 - 95, t + 104 - 24, 190, 48))
  } else if ("biz_funnel" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W, !0);
    const o = ["#FF5E6C", "#FF4D5E", "#F3DA8A", "#D4AF5A"],
      s = getCards(i, a, l).slice(0, 5),
      n = Math.min(154, Math.floor(680 / Math.max(1, s.length)));
    s.forEach(((a, r) => {
      const col = a.theme === "red" ? "#FF5E6C" : a.theme === "yellow" ? "#F3DA8A" : o[r % 4];
      const sw = SAFE_W - 130 * r,
        sy = t + 88 + r * n,
        sh = n - 22;
      drawCard(e, 540 - sw / 2, sy, Math.max(380, sw), sh, 20, {
        shadow: !l,
        solidStroke: col
      }), e.save(), e.font = "700 34px Oswald,sans-serif", e.fillStyle = col, e.textAlign = "center", e.textBaseline = "middle", e.fillText(`${a.a}  •  ${a.b}`, 540, sy + .38 * sh, Math.max(330, sw - 36)), e.font = "400 22px Inter,sans-serif", e.fillStyle = COL.body, e.fillText(a.c, 540, sy + .72 * sh, Math.max(330, sw - 36)), e.restore()
    })), r && addHit("data", SAFE_L, t + 88, SAFE_W, s.length * n)
  } else if ("hist_era" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = getCards(i, a, l).slice(0, 5),
      s = Math.min(152, Math.floor(700 / Math.max(1, o.length))),
      ch = s - 22;
    e.save(), e.strokeStyle = "rgba(212,175,90,0.45)", e.lineWidth = 3, e.beginPath(), e.moveTo(SAFE_L + 175, t + 88 + ch / 2), e.lineTo(SAFE_L + 175, t + 88 + Math.max(0, o.length - 1) * s + ch / 2), e.stroke(), e.restore(), o.forEach(((a, o) => {
      const sy = t + 88 + o * s,
        mid = sy + ch / 2;
      e.save(), rr(e, SAFE_L, mid - 28, 132, 56, 14), e.fillStyle = "#7A0D18", e.fill(), e.strokeStyle = COL.gold, e.lineWidth = 2.5, e.stroke(), e.font = "700 30px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", drawBadgeContent(e, a, SAFE_L + 66, mid, 28, COL.goldHi), e.beginPath(), e.arc(SAFE_L + 175, mid, 11, 0, 2 * Math.PI), e.fillStyle = COL.goldHi, e.fill(), e.restore(), drawCard(e, SAFE_L + 218, sy, 734, ch, 18, {
        shadow: !l
      }), e.save(), e.font = "700 30px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.b, SAFE_L + 248, sy + Math.max(14, ch * .18), 680), e.font = "400 22px Inter,sans-serif", e.fillStyle = COL.body, e.fillText(a.c, SAFE_L + 248, sy + Math.max(52, ch * .56), 680), e.restore()
    })), r && addHit("data", SAFE_L, t + 88, SAFE_W, o.length * s)
  } else if ("hist_artifact" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    drawSlot(e, a.slots[0], SAFE_L, t + 24, SAFE_W, 560, {
      slotIndex: 0,
      radius: 14,
      borderWidth: 3.8,
      borderColor: COL.gold,
      record: r,
      mini: l,
      placeholder: "ARTIFACT PHOTO"
    }), drawCard(e, SAFE_L, t + 612, SAFE_W, 198, 18, {
      shadow: !l
    }), e.save(), e.font = "700 18px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "top", e.fillText(m, SAFE_L + 36, t + 640, SAFE_W - 72), e.restore(), r && addHit("meta", SAFE_L + 24, t + 628, SAFE_W - 48, 44), v(SAFE_L + 36, t + 678, Math.round(_ * 26 / 32), SAFE_W - 72)
  } else if ("travel_route" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = getCards(i, a, l).slice(0, 5),
      s = Math.min(152, Math.floor(700 / Math.max(1, o.length))),
      ch = s - 22;
    e.save(), e.setLineDash([10, 10]), e.strokeStyle = COL.gold, e.lineWidth = 3.5, e.beginPath(), e.moveTo(SAFE_L + 52, t + 88 + ch / 2), e.lineTo(SAFE_L + 52, t + 88 + Math.max(0, o.length - 1) * s + ch / 2), e.stroke(), e.setLineDash([]), e.restore(), o.forEach(((a, o) => {
      const sy = t + 88 + o * s,
        mid = sy + ch / 2;
      e.save(), e.fillStyle = "#A61C28", e.beginPath(), e.arc(SAFE_L + 52, mid, 26, 0, 2 * Math.PI), e.fill(), e.strokeStyle = COL.goldHi, e.lineWidth = 3, e.stroke(), e.font = "700 22px Oswald,sans-serif", e.fillStyle = "#FFF", e.textAlign = "center", e.textBaseline = "middle", e.fillText(String(o + 1), SAFE_L + 52, mid), e.restore(), drawCard(e, SAFE_L + 108, sy, 844, ch, 20, {
        shadow: !l
      }), e.save(), e.font = "700 19px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.a, SAFE_L + 140, sy + Math.max(18, ch * .21), 110), e.font = "700 31px Oswald,sans-serif", e.fillStyle = COL.white, e.fillText(a.b, SAFE_L + 236, sy + Math.max(12, ch * .15), 690), e.font = "400 21px Inter,sans-serif", e.fillStyle = COL.body, e.fillText(a.c, SAFE_L + 140, sy + Math.max(54, ch * .56), 790), e.restore()
    })), r && addHit("data", SAFE_L, t + 88, SAFE_W, o.length * s)
  } else if ("trv_tips" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W), getCards(i, a, l).slice(0, 4).forEach(((a, o) => {
      const r = SAFE_L + o % 2 * 490,
        s = t + 92 + 282 * Math.floor(o / 2);
      drawCard(e, r, s, 462, 250, 22, {
        shadow: !l
      }), e.save(), e.font = "700 44px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.a, r + 34, s + 30, 394), e.font = "700 30px Oswald,sans-serif", e.fillStyle = COL.white, e.fillText(a.b, r + 34, s + 102, 394), e.font = "400 23px Inter,sans-serif", e.fillStyle = COL.body, wrap(e, a.c, 394).slice(0, 2).forEach(((t, a) => e.fillText(t, r + 34, s + 154 + 32 * a))), e.restore()
    })), r && addHit("data", SAFE_L, t + 92, SAFE_W, 536)
  } else if ("trend_radar" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W, !0), getCards(i, a, l).slice(0, 4).forEach(((a, o) => {
      const r = SAFE_L + o % 2 * 490,
        s = t + 92 + 284 * Math.floor(o / 2);
      drawCard(e, r, s, 462, 256, 20, {
        shadow: !l,
        top: 1 === o ? "rgba(122,13,24,0.46)" : void 0,
        solidStroke: 1 === o ? COL.goldHi : void 0
      }), e.save(), e.textAlign = "center", e.textBaseline = "middle";
      const hasC = !!(a.c && String(a.c).trim());
      e.font = "700 36px Oswald,sans-serif", e.fillStyle = 1 === o ? COL.goldHi : COL.white, e.fillText(a.a || "", r + 231, s + (hasC ? 82 : 106), 426);
      e.font = "500 23px Inter,sans-serif", e.fillStyle = COL.champ, e.fillText(a.b || "", r + 231, s + (hasC ? 128 : 156), 426);
      if (hasC) {
        e.font = "400 19px Inter,sans-serif", e.fillStyle = COL.body, e.textBaseline = "top";
        wrap(e, String(a.c), 410).slice(0, 2).forEach((ln, li) => e.fillText(ln, r + 231, s + 156 + li * 26, 416));
      }
      e.restore(), (!l && addHit("scard_" + o, r, s, 462, 256))
    }))
  } else if ("trend_velocity" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W), drawCard(e, SAFE_L, t + 86, SAFE_W, 590, 22, {
      shadow: !l
    });
    const o = getCards(i, a, l).slice(0, 6),
      s = o.map(((e, a) => [150 + 760 * a / Math.max(1, o.length - 1), t + 580 - Math.max(0, Math.min(100, parseFloat(e.b) || 0)) / 100 * 360, e.a]));
    e.save(), e.beginPath(), s.forEach((([t, a], l) => l ? e.lineTo(t, a) : e.moveTo(t, a))), e.strokeStyle = COL.goldHi, e.lineWidth = 6, e.lineJoin = "round", l || (e.shadowColor = "rgba(212,175,90,0.6)", e.shadowBlur = 6), e.stroke(), e.restore(), s.forEach((([t, a, l], o) => {
      e.save(), e.beginPath(), e.arc(t, a, 14, 0, 2 * Math.PI), e.fillStyle = 2 === o ? "#A61C28" : COL.goldHi, e.fill(), e.strokeStyle = "#FFF", e.lineWidth = 2.5, e.stroke(), withGraphShadow(e, false, () => { e.font = `700 ${Math.round(20*gs)}px Inter,sans-serif`; e.fillStyle = COL.white; e.textAlign = "center"; e.fillText(l, t, a - 30, 180); }), e.restore()
    })), r && addHit("data", SAFE_L, t + 86, SAFE_W, 590)
  } else if ("mind_swap" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W, !0);
    const o = getCards(i, a, l).slice(0, 4),
      s = Math.min(192, Math.floor(610 / Math.max(1, o.length)));
    o.forEach(((a, o) => {
      const r = t + 104 + o * s,
        i = s - 38;
      drawCard(e, SAFE_L, r, 420, i, 22, {
        shadow: !l,
        top: "rgba(56,14,18,0.6)",
        solidStroke: "rgba(166,28,40,0.65)"
      }), drawCard(e, SAFE_R - 420, r, 420, i, 22, {
        shadow: !l,
        top: "rgba(42,30,14,0.62)",
        solidStroke: COL.gold
      }), e.save(), e.font = "700 18px Inter,sans-serif", e.fillStyle = "#FF7B87", e.textAlign = "center", e.textBaseline = "top", e.fillText(`✕  ${f || "OLD THOUGHT"}`, SAFE_L + 210, r + 24), e.font = "500 24px Inter,sans-serif", e.fillStyle = COL.body, wrap(e, a.a, 360).slice(0, 2).forEach(((t, a) => e.fillText(t, SAFE_L + 210, r + 60 + 32 * a))), e.font = "700 18px Inter,sans-serif", e.fillStyle = COL.goldHi, e.fillText(`✓  ${g || "REFRAME"}`, SAFE_R - 210, r + 24), e.font = "600 24px Inter,sans-serif", e.fillStyle = COL.white, wrap(e, a.b, 360).slice(0, 2).forEach(((t, a) => e.fillText(t, SAFE_R - 210, r + 60 + 32 * a))), e.font = "700 44px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textBaseline = "middle", e.fillText("→", 540, r + i / 2), e.restore()
    })), r && o.forEach((_, ri) => { const ry = t + 104 + ri * s; addHit("scard_L_" + ri, SAFE_L, ry, 420, s - 38); addHit("scard_R_" + ri, SAFE_R - 420, ry, 420, s - 38); })
  } else if ("edu_vocab" === i) {
    drawCard(e, SAFE_L, 218, SAFE_W, 830, 28, {
      shadow: !l
    }), e.save(), e.font = "600 20px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "top", e.fillText(f, SAFE_L + 54, 276, SAFE_W - 108), e.restore(), r && addHit("lbl1", SAFE_L + 40, 260, SAFE_W - 80, 48);
    const t = y(SAFE_L + 54, 326, b + 18, SAFE_W - 108);
    e.save(), e.font = "italic 28px Georgia,serif", e.fillStyle = COL.champ, e.textAlign = "left", e.textBaseline = "top", e.fillText(m, SAFE_L + 54, t + 14, SAFE_W - 108), e.fillStyle = "rgba(212,175,90,0.34)", e.fillRect(SAFE_L + 54, t + 72, SAFE_W - 108, 2), e.font = "600 19px Inter,sans-serif", e.fillStyle = COL.ruby, e.fillText(g || "DEFINITION", SAFE_L + 54, t + 106), r && addHit("lbl2", SAFE_L + 40, t + 94, 320, 44), e.restore(), r && addHit("meta", SAFE_L + 40, t + 6, SAFE_W - 80, 52), v(SAFE_L + 54, t + 146, Math.round(_ * 34 / 32), SAFE_W - 108), drawCard(e, SAFE_L + 48, 822, SAFE_W - 96, 162, 18, {
      shadow: !l,
      top: "rgba(122,13,24,0.38)"
    }), e.save(), e.font = "600 18px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.fillText("IN PRACTICE", SAFE_L + 80, 856), e.font = "400 25px Inter,sans-serif", e.fillStyle = COL.champ, wrap(e, u, SAFE_W - 160).slice(0, 2).forEach(((t, a) => e.fillText(t, SAFE_L + 80, 898 + 32 * a))), e.restore(), r && addHit("quote", SAFE_L + 48, 822, SAFE_W - 96, 162)
  } else if ("edu_faq" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = getCards(i, a, l).slice(0, 4),
      s = Math.min(210, Math.floor(710 / Math.max(1, o.length))),
      ch = s - 18,
      is4 = o.length >= 4;
    o.forEach(((a, o) => {
      const sy = t + 84 + o * s,
        divY = sy + (is4 ? 66 : 84),
        ansY = divY + (is4 ? 14 : 20),
        bsz = is4 ? 40 : 48;
      drawCard(e, SAFE_L, sy, SAFE_W, ch, 20, {
        shadow: !l
      }), e.save(), rr(e, SAFE_L + 26, sy + (is4 ? 14 : 20), bsz, bsz, 12), e.fillStyle = "#A61C28", e.fill(), e.font = "700 24px Oswald,sans-serif", e.fillStyle = "#FFF", e.textAlign = "center", e.textBaseline = "middle", drawBadgeContent(e, a, SAFE_L + 26 + bsz / 2, sy + (is4 ? 14 : 20) + bsz / 2, is4 ? 21 : 25, "#FFF"), e.font = `700 ${is4?27:30}px Oswald,sans-serif`, e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "middle", e.fillText(a.b, SAFE_L + 40 + bsz, sy + (is4 ? 14 : 20) + bsz / 2, SAFE_W - 120), e.fillStyle = "rgba(212,175,90,0.22)", e.fillRect(SAFE_L + 26, divY, SAFE_W - 52, 1.5), e.font = `500 ${is4?22:25}px Inter,sans-serif`, e.fillStyle = COL.white, wrap(e, a.c, SAFE_W - 76).slice(0, 2).forEach(((t, a) => e.fillText(t, SAFE_L + 30, ansY + (is4 ? 28 : 32) * a))), e.restore()
    })), r && addHit("data", SAFE_L, t + 84, SAFE_W, o.length * s)
  } else if ("chapter_div" === i) {
    const t = e.createRadialGradient(540, 620, 20, 540, 620, 420);
    t.addColorStop(0, "rgba(212,175,90,0.22)"), t.addColorStop(.45, "rgba(166,28,40,0.28)"), t.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = t, e.fillRect(0, 0, W, H), e.save(), e.strokeStyle = "rgba(243,218,138,0.42)", e.lineWidth = 2, e.beginPath(), e.moveTo(220, 430), e.lineTo(860, 430), e.moveTo(220, 890), e.lineTo(860, 890), e.stroke(), e.font = `700 ${Math.round(28*mSc)}px Inter,sans-serif`, e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", e.fillText(m, 540, 495, 760), e.restore(), r && addHit("meta", 220, 468, 640, 54);
    const a = y(SAFE_L + 40, 550, b + 30, SAFE_W - 80, !0);
    v(SAFE_L + 80, a + 28, Math.round(_ * 32 / 32), SAFE_W - 160, !0)
  } else if ("critic_clash" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const list = getCards(i, a, l);
    const c1 = list[0] || { a: "🍅", b: "CRITICS SCORE", c: "44" };
    const c2 = list[1] || { a: "🍿", b: "AUDIENCE SCORE", c: "84" };
    const extras = list.slice(2, 4);
    const cc = getChartCfg(a);
    const cMax = cc.scaleMode === "custom" ? Math.max(1e-9, cc.max) : 100;
    const cMin = cc.scaleMode === "custom" ? cc.min : 0;
    const v1 = Math.max(cMin, Math.min(cMax, parseFloat(c1.c) || 0));
    const v2 = Math.max(cMin, Math.min(cMax, parseFloat(c2.c) || 0));
    const gapRaw = Math.abs(v2 - v1);
    const gap = cc.decimals > 0 ? gapRaw.toFixed(cc.decimals) : Math.round(gapRaw);
    const sc = gScale();
    const numSc = Math.max(0.75, Math.min(1.12, sc));
    const lblSc = Math.max(0.8, Math.min(1.18, sc));
    const cardW = (SAFE_W - 28) / 2;
    const cardY = t + 100;
    const cardH = extras.length > 0 ? 390 : 450;
    [
      { item: c1, val: v1, x: SAFE_L, col: "#A61C28", hi: "#FF8E99", glow: "rgba(166,28,40,0.20)" },
      { item: c2, val: v2, x: SAFE_L + cardW + 28, col: "#D4AF5A", hi: COL.goldHi, glow: "rgba(212,175,90,0.18)" }
    ].forEach(p => {
      drawCard(e, p.x, cardY, cardW, cardH, 24, { shadow: !l, solidStroke: p.hi });
      const cx = p.x + cardW / 2;
      const rad = extras.length > 0 ? 100 : 112;
      const cy = cardY + rad + 42;
      e.save();
      // Background track ring
      e.lineWidth = 17;
      e.strokeStyle = "rgba(255,255,255,0.09)";
      e.beginPath(); e.arc(cx, cy, rad, 0, Math.PI * 2); e.stroke();
      // Active colored arc
      e.strokeStyle = p.col;
      e.lineCap = "round";
      if (!l) { e.shadowColor = p.glow; e.shadowBlur = 5; }
      e.beginPath(); e.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + Math.max(0, Math.min(1, (p.val - cMin) / Math.max(1e-9, cMax - cMin))) * Math.PI * 2); e.stroke();
      e.shadowBlur = 0;
      e.restore();
      // Percentage text clamped so it NEVER touches the ring
      withGraphShadow(e, l, () => {
        const pctSize = Math.round((extras.length > 0 ? 56 : 64) * numSc);
        e.font = `700 ${pctSize}px Oswald,sans-serif`;
        e.fillStyle = p.hi; e.textAlign = "center"; e.textBaseline = "middle";
        e.fillText(`${cc.prefix}${cc.decimals > 0 ? p.val.toFixed(cc.decimals) : Math.round(p.val)}${cc.suffix || (cc.showPercent ? '%' : '')}`, cx, cy, rad * 1.48);
      });
      // Badge icon + Label below ring
      const rowY = cardY + cardH - 54;
      drawBadgeContent(e, p.item, p.x + 48, rowY, 22, p.hi);
      withGraphShadow(e, l, () => {
        e.font = `700 ${Math.round(21 * lblSc)}px Inter,sans-serif`;
        e.fillStyle = COL.white; e.textAlign = "left"; e.textBaseline = "middle";
        e.fillText(p.item.b, p.x + 80, rowY, cardW - 102);
      });
    });
    // Gap pill in the middle
    const gapY = cardY + cardH + 26;
    const gapH = 74;
    drawCard(e, SAFE_L + 140, gapY, SAFE_W - 280, gapH, 37, { shadow: !l, top: "rgba(122,13,24,0.55)", solidStroke: COL.goldHi });
    withGraphShadow(e, l, () => {
      e.font = `700 ${Math.round(29 * lblSc)}px Oswald,sans-serif`;
      e.fillStyle = COL.goldHi; e.textAlign = "center"; e.textBaseline = "middle";
      e.fillText(`${gap} ${cc.gapLabel}`, 540, gapY + gapH / 2);
    });
    // Extra bottom cards (Card 3 = IMDb Rating, optional Card 4)
    let totalH = (gapY + gapH) - cardY;
    if (extras.length > 0) {
      const exStartY = gapY + gapH + 28;
      const exH = extras.length === 1 ? 128 : 114;
      const exGap = 18;
      extras.forEach((ex, idx) => {
        const ey = exStartY + idx * (exH + exGap);
        const valStr = String(ex.c ?? "").trim();
        const slashM = valStr.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
        const pctM = valStr.match(/^([+-]?\d+(?:\.\d+)?)\s*%$/);
        const numM = valStr.match(/^(\d+(?:\.\d+)?)$/);
        let disp = valStr || "—";
        let barPct = 0;
        let showBar = true;
        if (slashM) {
          const num = parseFloat(slashM[1]), den = Math.max(1, parseFloat(slashM[2]));
          barPct = Math.max(0, Math.min(100, (num / den) * 100));
          disp = valStr;
        } else if (pctM) {
          barPct = Math.max(0, Math.min(100, Math.abs(parseFloat(pctM[1]))));
          disp = valStr;
        } else if (numM) {
          const raw = Math.max(0, Math.min(100, parseFloat(numM[1])));
          const isImdb = /imdb/i.test(ex.b || "");
          if (isImdb && raw > 10) {
            disp = `${(raw / 10).toFixed(1)} / 10`;
            barPct = raw;
          } else if (isImdb) {
            disp = `${raw.toFixed(1)} / 10`;
            barPct = raw * 10;
          } else {
            disp = `${Math.round(raw)}%`;
            barPct = raw;
          }
        } else {
          disp = valStr || "—";
          showBar = false;
        }
        drawCard(e, SAFE_L, ey, SAFE_W, exH, 20, { shadow: !l, top: "rgba(122,13,24,0.38)", solidStroke: "rgba(212,175,90,0.65)" });
        drawBadgeContent(e, ex, SAFE_L + 54, ey + exH / 2, 30, COL.goldHi);
        withGraphShadow(e, l, () => {
          e.font = `700 ${Math.round(25 * lblSc)}px Oswald,sans-serif`;
          e.fillStyle = COL.white; e.textAlign = "left"; e.textBaseline = "middle";
          e.fillText(ex.b || "RATING", SAFE_L + 102, showBar ? (ey + exH / 2 - 18) : (ey + exH / 2), 430);
          e.font = `700 ${Math.round((disp.length > 10 ? 30 : 42) * numSc)}px Oswald,sans-serif`;
          e.fillStyle = COL.goldHi; e.textAlign = "right"; e.textBaseline = "middle";
          e.fillText(disp, SAFE_R - 34, ey + exH / 2, 260);
        });
        // Progress bar under label (only for numeric/percentage/ratio values)
        if (showBar) {
          const bx = SAFE_L + 102, bw = 420, by = ey + exH / 2 + 12, bh = 16;
          rr(e, bx, by, bw, bh, 8);
          e.fillStyle = "rgba(255,255,255,0.09)"; e.fill();
          const fw = Math.max(12, Math.round((barPct / 100) * bw));
          const gr = e.createLinearGradient(bx, 0, bx + fw, 0);
          gr.addColorStop(0, "#A61C28"); gr.addColorStop(1, "#F3DA8A");
          rr(e, bx, by, fw, bh, 8);
          e.fillStyle = gr; e.fill();
        }
      });
      totalH = (exStartY + extras.length * exH + (extras.length - 1) * exGap) - cardY;
    }
    r && addHit("data", SAFE_L, cardY, SAFE_W, totalH);
  } else if ("scorecard" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const cc = getChartCfg(a),
      scMax = cc.scaleMode === "custom" ? Math.max(1e-9, cc.max) : 100,
      scMin = cc.scaleMode === "custom" ? cc.min : 0,
      o = getCards(i, a, l).slice(0, 5),
      s = Math.min(116, Math.floor(580 / Math.max(1, o.length)));
    o.forEach(((a, o) => {
      const r = t + 84 + o * s,
        val = Math.max(scMin, Math.min(scMax, parseFloat(a.c) || 0)),
        ratio = Math.max(0, Math.min(1, (val - scMin) / Math.max(1e-9, scMax - scMin))),
        disp = `${cc.prefix}${cc.decimals > 0 ? val.toFixed(cc.decimals) : Math.round(val * 100) / 100}${cc.suffix || (cc.showPercent ? '%' : '')}`;
      drawCard(e, SAFE_L, r, SAFE_W, s - 16, 16, {
        shadow: !l
      }), drawBadgeContent(e, a, SAFE_L + 46, r + (s - 16) / 2, 30, COL.goldHi), e.save(), e.font = "700 26px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "middle", e.fillText(a.b, SAFE_L + 90, r + (s - 16) / 2, 240);
      const n = SAFE_L + 340,
        d = r + (s - 16) / 2 - 11;
      rr(e, n, d, 480, 22, 11), e.fillStyle = "rgba(255,255,255,0.08)", e.fill();
      const c = Math.max(16, Math.round(ratio * 480)),
        S = e.createLinearGradient(n, 0, n + c, 0);
      S.addColorStop(0, "#A61C28"), S.addColorStop(1, "#F3DA8A"), l || (e.shadowColor = "rgba(243,218,138,0.20)", e.shadowBlur = 5), rr(e, n, d, c, 22, 11), e.fillStyle = S, e.fill(), e.shadowBlur = 0, e.font = "700 28px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "right", e.fillText(disp, SAFE_R - 26, r + (s - 16) / 2), e.restore()
    })), r && addHit("data", SAFE_L, t + 84, SAFE_W, o.length * s), drawCard(e, SAFE_L, 1010, SAFE_W, 112, 20, {
      shadow: !l,
      top: "rgba(122,13,24,0.48)",
      solidStroke: COL.goldHi
    }), e.save(), e.font = "600 22px Inter,sans-serif", e.fillStyle = COL.champ, e.textAlign = "left", e.textBaseline = "middle", e.fillText(cc.overallLabel, SAFE_L + 36, 1066), e.font = `700 ${Math.round(62*mSc)}px Oswald,sans-serif`, e.fillStyle = COL.goldHi, e.textAlign = "right", e.fillText(m, SAFE_R - 36, 1068), e.restore(), r && addHit("meta", SAFE_R - 320, 1010, 320, 112)
  } else if ("myth_fact" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W, !0);
    const o = getCards(i, a, l).slice(0, 4),
      s = Math.min(198, Math.floor(620 / Math.max(1, o.length)));
    o.forEach(((a, o) => {
      const r = t + 96 + o * s,
        i = s - 28;
      drawCard(e, SAFE_L, r, 462, i, 18, {
        shadow: !l,
        top: "rgba(68,12,18,0.58)",
        solidStroke: "rgba(166,28,40,0.7)"
      }), drawCard(e, SAFE_R - 462, r, 462, i, 18, {
        shadow: !l,
        top: "rgba(42,30,14,0.58)",
        solidStroke: COL.gold
      }), e.save(), e.font = "700 17px Inter,sans-serif", e.fillStyle = "#FF7B87", e.textAlign = "left", e.textBaseline = "top", e.fillText(`✕  ${a.a||"MYTH"}`, SAFE_L + 24, r + 22), e.font = "500 23px Inter,sans-serif", e.fillStyle = COL.body, wrap(e, a.b, 414).slice(0, 3).forEach(((t, a) => e.fillText(t, SAFE_L + 24, r + 58 + 30 * a))), e.font = "700 17px Inter,sans-serif", e.fillStyle = COL.goldHi, e.fillText("✓  FACT", SAFE_R - 438, r + 22), e.font = "600 23px Inter,sans-serif", e.fillStyle = COL.white, wrap(e, a.c, 414).slice(0, 3).forEach(((t, a) => e.fillText(t, SAFE_R - 438, r + 58 + 30 * a))), e.restore()
    })), r && o.forEach((_, ri) => { const ry = t + 96 + ri * s; addHit("scard_L_" + ri, SAFE_L, ry, 462, s - 28); addHit("scard_R_" + ri, SAFE_R - 462, ry, 462, s - 28); })
  } else if ("before_after" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W), getCards(i, a, l).slice(0, 2).forEach(((a, o) => {
      const r = t + 96 + 300 * o,
        s = 1 === o;
      drawCard(e, SAFE_L, r, SAFE_W, 230, 24, {
        shadow: !l,
        top: s ? "rgba(122,13,24,0.48)" : "rgba(24,18,20,0.68)",
        solidStroke: s ? COL.goldHi : "rgba(181,148,78,0.28)"
      }), e.save(), e.font = "700 20px Inter,sans-serif", e.fillStyle = s ? COL.goldHi : COL.muted, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.a, SAFE_L + 36, r + 30, SAFE_W - 72), e.font = "700 44px Oswald,sans-serif", e.fillStyle = s ? COL.white : COL.body, e.fillText(a.b, SAFE_L + 36, r + 68, SAFE_W - 72), e.font = "400 25px Inter,sans-serif", e.fillStyle = s ? COL.champ : COL.muted, e.fillText(a.c, SAFE_L + 36, r + 142, SAFE_W - 72), e.restore()
    })), e.save(), e.font = "700 46px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", e.fillText("↓", 540, t + 362), e.restore(), r && addHit("data", SAFE_L, t + 96, SAFE_W, 530), drawBadge(e, m, 540, t + 654, {
      center: !0,
      fontSize: 22,
      height: 50,
      bg: "#7A0D18"
    }, r, "meta")
  } else if ("recap_toc" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = getCards(i, a, l).slice(0, 6),
      s = Math.min(138, Math.floor(720 / Math.max(1, o.length))),
      ch = s - 16,
      tight = o.length >= 6;
    o.forEach(((a, o) => {
      const sy = t + 84 + o * s;
      drawCard(e, SAFE_L, sy, SAFE_W, ch, 16, {
        shadow: !l
      }), drawBadgeContent(e, a, SAFE_L + 52, sy + ch / 2, tight ? 28 : 34, COL.goldHi), e.save(), e.strokeStyle = "rgba(212,175,90,0.28)", e.lineWidth = 1.5, e.beginPath(), e.moveTo(SAFE_L + 102, sy + 16), e.lineTo(SAFE_L + 102, sy + ch - 16), e.stroke(), e.font = `700 ${tight?26:30}px Oswald,sans-serif`, e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.b, SAFE_L + 128, sy + Math.max(14, ch * .18), SAFE_W - 160), e.font = `400 ${tight?19:22}px Inter,sans-serif`, e.fillStyle = COL.champ, e.fillText(a.c, SAFE_L + 128, sy + Math.max(48, ch * .56), SAFE_W - 160), e.restore()
    })), r && addHit("data", SAFE_L, t + 84, SAFE_W, o.length * s)
  } else if ("review_proof" === i) {
    drawCard(e, SAFE_L, 210, SAFE_W, 820, 28, {
      shadow: !l,
      top: "rgba(122,13,24,0.36)",
      solidStroke: COL.gold
    }), e.save(), (() => {
      const showS = a.showStars !== !1;
      const cleanTxt = String(m || "").replace(/[★☆]/g, "").trim();
      const numMatch = cleanTxt.match(/([0-9]+(?:\.[0-9]+)?)/);
      const starMax = getChartCfg(a).starMax;
      const rating = numMatch ? Math.max(0, Math.min(starMax, parseFloat(numMatch[1]))) : starMax;
      if (showS) {
        const starSz = starMax > 6 ? 16 : 22, gap = starMax > 6 ? 6 : 10, totalW = starMax * (starSz * 2) + (starMax - 1) * gap;
        const sx0 = 540 - totalW / 2 - 48, sy0 = 304;
        const draw5 = () => {
          for (let k = 0; k < starMax; k++) {
            const cx = sx0 + starSz + k * (starSz * 2 + gap);
            e.beginPath();
            for (let p = 0; p < 10; p++) {
              const ang = -Math.PI / 2 + p * Math.PI / 5;
              const rad = p % 2 === 0 ? starSz : starSz * 0.44;
              const px = cx + Math.cos(ang) * rad, py = sy0 + Math.sin(ang) * rad;
              p === 0 ? e.moveTo(px, py) : e.lineTo(px, py);
            }
            e.closePath(); e.fill();
          }
        };
        e.save(), e.fillStyle = "rgba(212,175,90,0.22)", draw5(), e.restore();
        e.save(), e.beginPath(), e.rect(sx0, sy0 - starSz - 4, totalW * (rating / starMax), starSz * 2 + 8), e.clip(), e.fillStyle = COL.goldHi, draw5(), e.restore();
        e.font = "700 36px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "middle", e.fillText(cleanTxt, sx0 + totalW + 18, sy0 + 2);
      } else {
        e.font = "700 36px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", e.fillText(cleanTxt, 540, 304, SAFE_W - 80);
      }
    })(), e.restore(), r && addHit("meta", SAFE_L + 40, 268, SAFE_W - 80, 68);
    const t = y(SAFE_L + 54, 376, b, SAFE_W - 108, !0);
    v(SAFE_L + 68, t + 28, Math.round(_ * 36 / 32), SAFE_W - 136, !0), drawBadge(e, f, 540, 822, {
      center: !0,
      fontSize: 18,
      height: 42
    }, r, "lbl1"), e.save(), e.font = "700 26px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "center", e.textBaseline = "top", e.fillText(E, 540, 886, SAFE_W - 96), e.restore(), r && addHit("t1", SAFE_L + 60, 876, SAFE_W - 120, 52)
  } else if ("decision_tree" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W, !0), drawCard(e, SAFE_L + 90, t + 96, SAFE_W - 180, 148, 22, {
      shadow: !l,
      top: "rgba(122,13,24,0.48)",
      solidStroke: COL.goldHi
    }), e.save(), e.font = "700 34px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", e.fillText(m, 540, t + 170, SAFE_W - 220), e.strokeStyle = "rgba(243,218,138,0.55)", e.lineWidth = 3.5, e.beginPath(), e.moveTo(540, t + 244), e.lineTo(540, t + 308), e.moveTo(295, t + 308), e.lineTo(785, t + 308), e.moveTo(295, t + 308), e.lineTo(295, t + 352), e.moveTo(785, t + 308), e.lineTo(785, t + 352), e.stroke(), e.restore(), r && addHit("meta", SAFE_L + 90, t + 96, SAFE_W - 180, 148), getCards(i, a, l).slice(0, 2).forEach(((a, o) => {
      const r = SAFE_L + 494 * o,
        s = t + 352;
      drawCard(e, r, s, 458, 286, 22, {
        shadow: !l,
        solidStroke: o ? COL.goldHi : COL.ruby
      }), e.save(), e.fillStyle = o ? "rgba(212,175,90,0.2)" : "rgba(166,28,40,0.4)", e.beginPath(), e.arc(r + 229, s + 64, 34, 0, 2 * Math.PI), e.fill(), e.restore(), drawBadgeContent(e, a, r + 229, s + 64, 30, COL.goldHi), e.save(), e.font = "700 36px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "center", e.textBaseline = "top", e.fillText(a.b, r + 229, s + 124, 418), e.font = "400 24px Inter,sans-serif", e.fillStyle = COL.champ, wrap(e, a.c, 406).slice(0, 2).forEach(((t, a) => e.fillText(t, r + 229, s + 184 + 32 * a))), e.restore()
    })), r && addHit("data", SAFE_L, t + 352, SAFE_W, 286)
  } else if ("red_flags" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = getCards(i, a, l).slice(0, 5),
      s = Math.min(156, Math.floor(710 / Math.max(1, o.length))),
      ch = s - 18;
    o.forEach(((a, o) => {
      const sy = t + 84 + o * s;
      drawCard(e, SAFE_L, sy, SAFE_W, ch, 18, {
        shadow: !l,
        top: "rgba(88,12,20,0.58)",
        solidStroke: "rgba(200,35,51,0.72)"
      }), drawBadgeContent(e, a, SAFE_L + 56, sy + ch / 2, Math.min(36, Math.round(ch * .3)), "#FF7B87"), e.save(), e.font = `700 ${o.length>=5?29:32}px Oswald,sans-serif`, e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.b, SAFE_L + 114, sy + Math.max(16, ch * .18), SAFE_W - 148), e.font = `400 ${o.length>=5?21:23}px Inter,sans-serif`, e.fillStyle = COL.champ, e.fillText(a.c, SAFE_L + 114, sy + Math.max(54, ch * .56), SAFE_W - 148), e.restore()
    })), r && addHit("data", SAFE_L, t + 84, SAFE_W, o.length * s)
  } else if ("design_cover" === i) {
    e.save(), e.strokeStyle = "rgba(243,218,138,0.09)", e.lineWidth = 1;
    for (let t = SAFE_L; t <= SAFE_R; t += 95) e.beginPath(), e.moveTo(t, 160), e.lineTo(t, 1120), e.stroke();
    for (let t = 160; t <= 1120; t += 95) e.beginPath(), e.moveTo(SAFE_L, t), e.lineTo(SAFE_R, t), e.stroke();
    e.restore();
    const t = y(SAFE_L, 176, b + 12, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 26 / 32), SAFE_W), drawSlot(e, a.slots[0], SAFE_L, 424, SAFE_W, 560, {
      slotIndex: 0,
      radius: 18,
      borderWidth: 3.8,
      borderColor: COL.goldHi,
      record: r,
      mini: l,
      placeholder: "UI / MOCKUP"
    }), drawBadge(e, m, 540, 1026, {
      center: !0,
      fontSize: 20,
      height: 48
    }, r, "meta")
  } else if ("design_palette" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const o = getCards(i, a, l).slice(0, 4),
      s = (SAFE_W - 54) / 4;
    o.forEach(((a, o) => {
      const r = SAFE_L + o * (s + 18),
        i = t + 108;
      drawCard(e, r, i, s, 540, 22, {
        shadow: !l
      });
      const swImg = a.img ? getBadgeImg(a.img) : null;
      if (swImg && swImg.complete && swImg.naturalWidth > 0) {
        e.save(), rr(e, r + 12, i + 12, s - 24, 330, 14), e.clip();
        const sc = Math.max((s - 24) / swImg.naturalWidth, 330 / swImg.naturalHeight);
        e.drawImage(swImg, r + 12 + (s - 24 - swImg.naturalWidth * sc) / 2, i + 12 + (330 - swImg.naturalHeight * sc) / 2, swImg.naturalWidth * sc, swImg.naturalHeight * sc);
        e.restore();
      } else {
        rr(e, r + 12, i + 12, s - 24, 330, 14), e.fillStyle = /^#[0-9a-f]{3,8}$/i.test(a.a || "") ? a.a : "#7A0D18", e.fill();
      }
      rr(e, r + 12, i + 12, s - 24, 330, 14), e.strokeStyle = "rgba(243,218,138,0.28)", e.lineWidth = 1.5, e.stroke(), e.save(), e.font = "700 26px Oswald,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "top", e.fillText(a.a, r + s / 2, i + 374, s - 20), e.font = "700 22px Inter,sans-serif", e.fillStyle = COL.white, e.fillText(a.b, r + s / 2, i + 422, s - 20), e.font = "400 18px Inter,sans-serif", e.fillStyle = COL.champ, (a.c ? e.fillText(a.c, r + s / 2, i + 468, s - 20) : 0), e.restore(), (!l && addHit("scard_" + o, r, i, s, 540))
    }))
  } else if ("design_type" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W), [
      [f, E, "Oswald,sans-serif", 78, "lbl1", "t1"],
      [g, A, "Inter,sans-serif", 36, "lbl2", "t2"]
    ].forEach((([a, o, s, i, n, d], c) => {
      const S = t + 104 + 280 * c;
      drawCard(e, SAFE_L, S, SAFE_W, 238, 22, {
        shadow: !l
      }), e.save(), e.font = "700 19px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "left", e.textBaseline = "top", e.fillText(a, SAFE_L + 36, S + 30, SAFE_W - 72), e.font = `700 ${Math.round(i*(c?t2Sc:t1Sc))}px ${s}`, e.fillStyle = COL.white, wrap(e, o, SAFE_W - 72).slice(0, 3).forEach(((t, a) => e.fillText(t, SAFE_L + 36, S + 78 + a * (Math.round(i*(c?t2Sc:t1Sc)) + 10)))), e.restore(), r && (addHit(n, SAFE_L + 24, S + 18, SAFE_W - 48, 48), addHit(d, SAFE_L + 24, S + 70, SAFE_W - 48, 148))
    }))
  } else if ("career_cover" === i) {
    drawSlot(e, a.slots[0], SAFE_L, 176, SAFE_W, 590, {
      slotIndex: 0,
      radius: 22,
      borderWidth: 3.8,
      record: r,
      mini: l,
      placeholder: "PORTRAIT / WORKSPACE"
    }), drawBadge(e, m, SAFE_L + 24, 202, {
      fontSize: 19,
      height: 44,
      bg: "rgba(122,13,24,0.88)"
    }, r, "meta"), e.save(), e.fillStyle = COL.goldHi, e.fillRect(SAFE_L, 806, 120, 6), e.restore();
    const t = y(SAFE_L, 834, b + 12, SAFE_W);
    v(SAFE_L, t + 12, Math.round(_ * 28 / 32), SAFE_W)
  } else if ("career_matrix" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W, !0);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W, !0), getCards(i, a, l).slice(0, 4).forEach(((a, o) => {
      const r = SAFE_L + o % 2 * 490,
        s = t + 96 + 280 * Math.floor(o / 2);
      drawCard(e, r, s, 462, 248, 22, {
        shadow: !l,
        top: 0 === o ? "rgba(122,13,24,0.48)" : void 0,
        solidStroke: 0 === o ? COL.goldHi : void 0
      }), drawBadgeContent(e, a, r + 52, s + 56, 34, COL.goldHi), e.save(), e.font = "700 34px Oswald,sans-serif", e.fillStyle = COL.white, e.textAlign = "left", e.textBaseline = "top", e.fillText(a.b, r + 32, s + 118, 398), e.font = "400 23px Inter,sans-serif", e.fillStyle = COL.champ, e.fillText(a.c, r + 32, s + 170, 398), e.restore()
    })), r && addHit("data", SAFE_L, t + 96, SAFE_W, 528)
  } else if ("career_habitchain" === i) {
    const t = y(SAFE_L, 176, b, SAFE_W);
    v(SAFE_L, t + 10, Math.round(_ * 24 / 32), SAFE_W);
    const totalDays = [28, 29, 30, 31].includes(+a.habitDays) ? +a.habitDays : 30;
    const rows = Math.ceil(totalDays / 7);
    const cardH = 128 + rows * 92;
    drawCard(e, SAFE_L, t + 86, SAFE_W, cardH, 24, { shadow: !l });
    // Top-left editable month name inside canvas
    e.save();
    e.font = "700 28px Oswald,sans-serif";
    e.fillStyle = COL.goldHi;
    e.textAlign = "left";
    e.textBaseline = "middle";
    const monLbl = (a.lbl1 || "DECEMBER").toUpperCase();
    e.fillText(`${monLbl}  •  ${totalDays} DAYS`, SAFE_L + 42, t + 132);
    e.restore();
    r && addHit("lbl1", SAFE_L + 30, t + 104, 480, 52);
    const hmap = (a.habitMap && typeof a.habitMap === "object") ? a.habitMap : {};
    const hVal = d => { const v = hmap[d]; return v === 2 ? 2 : (v === 1 || v === true) ? 1 : 0; };
    // Dynamic legend balls explaining active colors (2 balls if 2 colors, 3 balls if 3 colors)
    const lgItems = [
      { c: "#D4AF5A", s: "#F3DA8A", lbl: a.habitLbl1 || "DONE" },
      { c: "#E12D3F", s: "#FF7B87", lbl: a.habitLbl2 || "MISSED" }
    ];
    if (lgItems.length >= 2) {
      e.save();
      let lx = SAFE_R - 42;
      for (let k = lgItems.length - 1; k >= 0; k--) {
        const it = lgItems[k];
        e.font = "600 16px Inter,sans-serif";
        const tw = e.measureText(it.lbl.toUpperCase()).width;
        lx -= tw;
        e.fillStyle = COL.champ, e.textAlign = "left", e.textBaseline = "middle", e.fillText(it.lbl.toUpperCase(), lx, t + 132);
        lx -= 20;
        e.beginPath(), e.arc(lx, t + 132, 9, 0, Math.PI * 2), e.fillStyle = it.c, e.fill(), e.strokeStyle = it.s, e.lineWidth = 1.6, e.stroke();
        lx -= 24;
      }
      e.restore();
    }
    for (let d = 1; d <= totalDays; d++) {
      const idx = d - 1, col = idx % 7, row = Math.floor(idx / 7);
      const bx = SAFE_L + 42 + 128 * col, by = t + 174 + 92 * row;
      const st = hVal(d);
      rr(e, bx, by, 108, 76, 14);
      e.fillStyle = st === 1 ? "rgba(212,175,90,0.88)" : st === 2 ? "rgba(200,35,51,0.86)" : "rgba(255,255,255,0.04)";
      e.fill();
      e.strokeStyle = st === 1 ? "#F3DA8A" : st === 2 ? "#FF7B87" : "rgba(181,148,78,0.28)";
      e.lineWidth = st > 0 ? 2.4 : 1.6;
      e.stroke();
      e.save();
      e.font = "700 26px Oswald,sans-serif";
      e.fillStyle = st === 1 ? "#140D0E" : st === 2 ? "#FFF8F0" : COL.champ;
      e.textAlign = "center";
      e.textBaseline = "middle";
      e.fillText(String(d), bx + 54, by + 38);
      e.restore();
      r && addHit("habit_" + d, bx, by, 108, 76);
    }
    const doneCount = Object.keys(hmap).filter(k => +k >= 1 && +k <= totalDays && hVal(+k) === 1).length;
    drawBadge(e, m || `${doneCount} / ${totalDays} DAYS`, 540, t + 86 + cardH + 34, {
      center: !0, fontSize: 22, height: 54, bg: "#7A0D18"
    }, r, "meta")
  } else if (["outro_briefing", "outro_poll", "fit_outro", "biz_outro", "hist_outro", "mind_outro", "design_outro", "career_outro"].includes(i)) {
    drawCard(e, SAFE_L, 224, SAFE_W, 820, 32, {
      shadow: !l,
      top: "rgba(122,13,24,0.42)"
    }), e.save(), e.font = "700 21px Inter,sans-serif", e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "top", e.fillText(m, 540, 290, SAFE_W - 80), e.restore(), r && addHit("meta", SAFE_L + 40, 274, SAFE_W - 80, 52);
    const t = y(SAFE_L + 54, 344, b + 16, SAFE_W - 108, !0);
    if (v(SAFE_L + 64, t + 24, Math.round(_ * 30 / 32), SAFE_W - 128, !0), "outro_poll" === i)[[f, E, "lbl1", "t1"], [g, A, "lbl2", "t2"]].forEach((([t, a, o, s], i) => {
      const n = SAFE_L + 54 + 436 * i;
      drawCard(e, n, 710, 408, 134, 22, {
        shadow: !l,
        top: 0 === i ? "rgba(122,13,24,0.52)" : "rgba(48,36,16,0.52)",
        solidStroke: COL.goldHi
      }), e.save(), e.font = `700 ${Math.round(34*(i?l2Sc:l1Sc))}px Oswald,sans-serif`, e.fillStyle = COL.goldHi, e.textAlign = "center", e.textBaseline = "middle", e.fillText(t, n + 204, 756, 376), e.font = `500 ${Math.round(22*(i?t2Sc:t1Sc))}px Inter,sans-serif`, e.fillStyle = COL.white, e.fillText(a, n + 204, 800, 376), e.restore(), r && (addHit(o, n, 710, 408, 66), addHit(s, n, 776, 408, 68))
    }));
    else {
      drawBadge(e, f, 540, 738, {
        center: !0,
        fontSize: 28,
        height: 68,
        padX: 38,
        scale: l1Sc,
        mini: l
      }, r, "lbl1")
    }
    e.save(), e.font = `500 ${Math.round(22*qSc)}px Inter,sans-serif`, e.fillStyle = COL.champ, e.textAlign = "center", e.fillText(u, 540, 916, SAFE_W - 96), e.restore(), r && addHit("quote", SAFE_L + 48, 888, SAFE_W - 96, Math.max(52, Math.round(36*qSc)))
  }
  if (drawBracket(e, 1185, 1318), hasImg(ASSETS.chevron)) {
    const t = 48,
      a = t * (ASSETS.chevron.height / ASSETS.chevron.width);
    e.drawImage(ASSETS.chevron, SAFE_R - t - 8, 1288 - a, t, a)
  }
  L()
}
const STORE_KEY = "hzf_studio_state_v1";
let _saveTimer = null,
  _hydrating = !1;
const CLEAN_SLOTS = Array.from({
  length: 6
}, mkSlot);

function clearSlots() {
  state.d.slots = Array.from({
    length: 6
  }, mkSlot), state.activeSlot = 0, state.selected = null
}

function serializeState() {
  return {
    view: state.view,
    homeTab: state.homeTab,
    seqScope: state.seqScope,
    niche: state.niche,
    section: state.section,
    tplMode: state.tplMode,
    search: state.search,
    cat: state.cat,
    openGroups: state.openGroups,
    tplId: state.tplId,
    outroIcon: state.outroIcon,
    activeSlot: 0,
    d: {
      ...state.d,
      slots: CLEAN_SLOTS.map((() => ({
        imgSrc: null,
        zoom: 1,
        x: 0,
        y: 0,
        redTint: 0,
        cropL: 0,
        cropR: 0,
        cropT: 0,
        cropB: 0
      })))
    }
  }
}

function saveState(e = !1) {
  if (_hydrating) return;
  const t = () => {
    try {
      const e = serializeState();
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(e))
      } catch {
        e.d.slots = e.d.slots.map((e => ({
          ...e,
          imgSrc: null
        }))), localStorage.setItem(STORE_KEY, JSON.stringify(e))
      }
    } catch {}
  };
  if (e) return clearTimeout(_saveTimer), void t();
  clearTimeout(_saveTimer), _saveTimer = setTimeout(t, 180)
}

function restoreState() {
  let e = null;
  try {
    e = JSON.parse(localStorage.getItem(STORE_KEY) || "null")
  } catch {}
  if (!e || "object" != typeof e) return !1;
  _hydrating = !0;
  try {
    ["view", "homeTab", "seqScope", "niche", "section", "tplMode", "search", "cat", "tplId", "outroIcon"].forEach((t => {
      "string" == typeof e[t] && (state[t] = e[t])
    })), "number" == typeof e.activeSlot && (state.activeSlot = Math.max(0, Math.min(5, e.activeSlot))), e.openGroups && "object" == typeof e.openGroups && (state.openGroups = e.openGroups), e.d && "object" == typeof e.d && (Object.keys(state.d).forEach((t => {
      "slots" !== t && void 0 !== e.d[t] && (state.d[t] = e.d[t])
    })), Array.isArray(e.d.slots) && (state.d.slots = Array.from({
      length: 6
    }, ((t, a) => {
      const l = e.d.slots[a];
      if (!l || "object" != typeof l) return mkSlot();
      const o = {
        ...mkSlot(),
        zoom: l.zoom ?? 1,
        x: l.x ?? 0,
        y: l.y ?? 0,
        redTint: l.redTint ?? 0,
        cropL: l.cropL ?? 0,
        cropR: l.cropR ?? 0,
        cropT: l.cropT ?? 0,
        cropB: l.cropB ?? 0
      };
      if ("string" == typeof l.imgSrc && l.imgSrc.startsWith("data:")) {
        const e = new Image;
        e.onload = () => {
          o.img = e, "editor" === state.view && redraw()
        }, e.src = l.imgSrc
      }
      return o
    })))), Array.isArray(state.d.cards) && state.d.cards.length || (state.d.cards = cloneCards(getTpl().layout)), state.d.frameShape = "full", state.d.framePos = "bottom", state.d.frameScale = 100, ["home", "pick", "library", "editor"].includes(state.view) || (state.view = "home")
  } finally {
    _hydrating = !1
  }
  return !0
}

function historySnap(e = null) {
  return {
    hzf: 1,
    view: state.view,
    niche: state.niche,
    section: state.section,
    tplId: state.tplId,
    modal: e
  }
}

function setView(e, t = {}) {
  const a = !1 !== t.push,
    l = !!t.keepSel;
  "editor" === state.view && "editor" !== e && clearSlots(), state.view = e, document.body.classList.toggle("editor-lock", "editor" === e), ["Home", "Pick", "Library", "Editor"].forEach((t => document.getElementById("view" + t).classList.toggle("hidden", e !== t.toLowerCase()))), document.getElementById("btnBack").classList.toggle("hidden", "home" === e);
  const o = document.getElementById("numRail");
  o && "home" !== e && o.classList.add("hidden"), document.getElementById("btnExportTop").classList.toggle("hidden", "editor" !== e), document.getElementById("btnBackLabel").textContent = "pick" === e ? "Niches" : "library" === e ? (NICHES.find((e => e.id === state.niche)) || NICHES[0]).name.split(" ")[0] : "Templates", "home" === e && renderHome(), "pick" === e && renderPick(), "library" === e && renderLibrary(), "editor" === e && (l || (state.selected = null), redraw(), renderContextDock());
  const r = "#" + e;
  if (a) try {
    history.pushState(historySnap(null), "", r)
  } catch {} else if (t.replace) try {
    history.replaceState(historySnap(null), "", r)
  } catch {}
  saveState(!0)
}

function closeModals() {
  document.getElementById("previewModal").classList.add("hidden"), document.getElementById("aiModal").classList.add("hidden")
}

function openModal(e) {
  document.getElementById(e).classList.remove("hidden");
  try {
    history.pushState(historySnap(e), "", "#" + state.view)
  } catch {}
}

function dismissModal(e) {
  const t = document.getElementById(e);
  t.classList.contains("hidden") || (history.state && history.state.hzf && history.state.modal === e ? history.back() : t.classList.add("hidden"))
}

function goBack() {
  const e = !document.getElementById("previewModal").classList.contains("hidden"),
    t = !document.getElementById("aiModal").classList.contains("hidden");
  e ? dismissModal("previewModal") : t ? dismissModal("aiModal") : history.state && history.state.hzf && "home" !== state.view ? history.back() : "editor" === state.view ? setView("library", {
    replace: !0,
    push: !1
  }) : "library" === state.view ? setView("pick", {
    replace: !0,
    push: !1
  }) : "pick" === state.view && setView("home", {
    replace: !0,
    push: !1
  })
}
const GROUP_ORDER = [
  "Intros & Hooks",
  "Single-Image Slides",
  "Double-Image & Split Photos",
  "Multi-Image Grids (3+)",
  "Graphs, Charts & Data",
  "Comparisons & Debates",
  "Timelines, Steps & Routines",
  "Editorial, Quotes & Stories",
  "Memes & Culture",
  "Outros & CTAs"
];

const NICHE_MAP = {
  outro_briefing: ["affairs","science","tech","finance","fitness","business","history","travel","mindset","trending","design","career","memes"],
  outro_poll: ["memes","movies","trending","affairs","tech","business","fitness","mindset","career"],
  chart_bars: ["affairs","finance","business","tech","science","trending","fitness","career"],
  chart_vbars: ["affairs","finance","business","tech","science","trending","fitness"],
  chart_trend: ["affairs","finance","business","tech","science","trending"],
  chart_donut: ["affairs","finance","business","fitness","tech","science"],
  table_matrix: ["affairs","finance","business","tech","science","fitness","travel","career"],
  kpi_deck: ["affairs","finance","business","tech","fitness","trending","career"],
  photo_feature: ["movies","history","travel","design","affairs","trending","fitness","science","tech"],
  photo_quote: ["movies","history","mindset","travel","affairs","business"],
  photo_side_notes: ["movies","history","design","tech","science","travel","business"],
  stack_2: ["movies","travel","design","fitness","history","trending"],
  two_col: ["movies","business","career","mindset","affairs","fitness","tech","finance"],
  split_compare: ["movies","tech","design","fitness","affairs","business","trending"],
  grid_3: ["movies","travel","design","history","trending"],
  strip_3: ["movies","travel","history","design"],
  portrait_3: ["movies","history","trending"],
  grid_4: ["movies","travel","design","history","trending"],
  grid_6: ["movies","design","travel","history"],
  quote_editorial: ["movies","mindset","business","career","history","affairs"],
  chapter_div: ["movies","history","business","mindset","career","science","tech"],
  recap_toc: ["business","career","tech","finance","science","mindset","affairs","travel","fitness","movies"],
  review_proof: ["business","movies","tech","fitness","travel","career"],
  myth_fact: ["affairs","science","tech","finance","fitness","business","mindset","history"],
  mind_swap: ["mindset","career","fitness","finance","business"],
  before_after: ["tech","design","fitness","business","career","mindset","finance","movies"],
  decision_tree: ["trending","business","career","tech","finance","mindset"],
  plan_abc: ["business","finance","career","fitness","travel","tech"],
  timeline_v: ["movies","history","business","tech","science","career"],
  hist_era: ["history","movies","science","tech","affairs"],
  travel_route: ["travel","history","fitness"],
  big_number: ["movies","business","finance","tech","science","fitness","trending","affairs"],
  scorecard: ["movies","tech","business","travel","fitness","trending"],
  critic_clash: ["movies","trending","affairs","memes"],
  career_habitchain: ["career","fitness","mindset","finance","business"],
  career_matrix: ["career","business","mindset","tech"],
  red_flags: ["memes","movies","mindset","career","finance","trending","business"],
  design_palette: ["design","movies","business","travel"],
  design_type: ["design","movies","business","career"],
  edu_vocab: ["mindset","science","tech","finance","career","history"],
  edu_faq: ["mindset","business","career","tech","finance","fitness","travel"],
  fin_budget: ["finance","business","career"],
  fin_compound: ["finance","business","career","trending"],
  fit_workout: ["fitness","career"],
  fit_macros: ["fitness","science"],
  biz_funnel: ["business","tech","finance","trending"],
  sci_formula: ["science","tech","finance"],
  sci_experiment: ["science","tech","fitness","business"],
  tech_stack: ["tech","design","business","career"],
  tech_workflow: ["tech","business","career","design"],
  trend_radar: ["trending","tech","business","finance","affairs","movies"],
  trend_velocity: ["trending","tech","business","finance","affairs"],
  meme_caption: ["memes","movies","trending"],
  meme_tier: ["memes","movies","trending","tech","fitness","travel"],
  meme_bingo: ["memes","movies","travel","career","trending"],
  meme_chat: ["memes","movies","trending","mindset"],
  mind_cover: ["mindset","career","business","movies"]
};

function getTplNiches(e) {
  const s = new Set([e.niche]);
  (NICHE_MAP[e.layout] || []).forEach(n => s.add(n));
  return [...s];
}

function getTplGroups(e) {
  const t = [];
  const L = e.layout;
  if ("intro" === e.sec || L.startsWith("curtain_") || L.endsWith("_cover")) t.push("Intros & Hooks");
  if ("outro" === e.sec || L.startsWith("outro")) t.push("Outros & CTAs");
  if (1 === e.slots) t.push("Single-Image Slides");
  if (2 === e.slots) t.push("Double-Image & Split Photos");
  if (e.slots >= 3) t.push("Multi-Image Grids (3+)");
  if (L.startsWith("chart_") || ["kpi_deck","table_matrix","big_number","fin_budget","fin_compound","fit_macros","biz_funnel","trend_radar","trend_velocity","scorecard","critic_clash"].includes(L)) t.push("Graphs, Charts & Data");
  if (["split_compare","stack_2","two_col","curtain_split_v","curtain_split_h","curtain_split_lbl","plan_abc","mind_swap","myth_fact","before_after","decision_tree"].includes(L)) t.push("Comparisons & Debates");
  if (["timeline_v","hist_era","travel_route","fit_workout","tech_workflow","sci_experiment","tech_stack","career_habitchain"].includes(L)) t.push("Timelines, Steps & Routines");
  if (["quote_editorial","photo_quote","photo_side_notes","news_masthead","chapter_div","recap_toc","review_proof","mind_cover","edu_vocab","edu_faq","hist_artifact","sci_formula","design_palette","design_type","career_matrix"].includes(L)) t.push("Editorial, Quotes & Stories");
  if (["meme_caption","meme_tier","meme_bingo","meme_chat","red_flags"].includes(L)) t.push("Memes & Culture");
  if (!t.length) t.push("Editorial, Quotes & Stories");
  return [...new Set(t)];
}

function renderGroupsHTML(e) {
  const t = {};
  return GROUP_ORDER.forEach((e => t[e] = [])), e.forEach((e => getTplGroups(e.t).forEach((a => {
    (t[a] = t[a] || []).push(e)
  })))), `<div class="space-y-3">${GROUP_ORDER.filter((e=>t[e]&&t[e].length)).map((e=>{const a=t[e],l=e.startsWith("↳ "),o=void 0!==state.openGroups[e]?state.openGroups[e]:"Intros & Hooks"===e;return`<div class="rounded-2xl overflow-hidden liquid-glass ${l?"ml-4":""}">\n      <button data-group="${esc(e)}" class="w-full px-4 py-3 flex items-center justify-between text-left" style="background:rgba(28,19,21,0.45);">\n        <span class="font-oswald font-bold ${l?"text-sm":"text-base"} uppercase tracking-wider" style="color:#F3DA8A;">${e} <span class="text-xs font-sans" style="color:#9A9284;">(${a.length})</span></span>\n        <span style="color:#D4AF5A;">${o?"▾":"▸"}</span>\n      </button>\n      ${o?`<div class="p-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">${a.map((e=>cardHTML(e.t,e.n))).join("")}</div>`:""}\n    </div>`})).join("")}</div>`
}

function renderHome() {
  const e = state.homeTab || "sequence";
  document.querySelectorAll(".htab-btn").forEach((t => {
    const a = t.dataset.htab === e;
    t.style.background = a ? "rgba(122,13,24,0.82)" : "transparent", t.style.color = a ? "#F3DA8A" : "#9A9284", t.style.border = a ? "1px solid rgba(212,175,90,0.45)" : "1px solid transparent"
  }));
  const t = document.getElementById("homeSearch"),
    a = document.getElementById("homeBody"),
    l = document.getElementById("nicheGrid"),
    o = document.getElementById("numRail");
  if ("niches" === e) return o && o.classList.add("hidden"), t.classList.add("hidden"), a.classList.add("hidden"), l.classList.remove("hidden"), void(l.innerHTML = NICHES.map((e => `\n      <button data-niche="${e.id}" class="text-left rounded-2xl p-5 liquid-glass transition hover:-translate-y-0.5 active:scale-[0.98]">\n        <div class="flex items-center justify-between mb-2">\n          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest" style="background:rgba(122,13,24,0.72);border:1px solid rgba(212,175,90,0.55);color:#F3DA8A;">${ALL_TEMPLATES.filter((t=>getTplNiches(t).includes(e.id))).length}</span>\n          <span class="text-xs font-bold uppercase tracking-wider" style="color:#F3DA8A;">→</span>\n        </div>\n        <h2 class="font-oswald font-bold text-2xl uppercase mb-1" style="color:#F2EFE9;">${e.name}</h2>\n        <p class="text-xs" style="color:#9A9284;">${e.desc}</p>\n      </button>`)).join(""));
  t.classList.remove("hidden"), t.value !== state.search && (t.value = state.search), a.classList.remove("hidden"), l.classList.add("hidden");
  const r = state.search.trim().toLowerCase(),
    s = UNIQUE_TEMPLATES.map(((e, t) => ({
      t: e,
      n: t + 1
    }))).filter((({
      t: e
    }) => !r || e.name.toLowerCase().includes(r) || e.cat.toLowerCase().includes(r) || e.niche.toLowerCase().includes(r) || e.layout.toLowerCase().includes(r)));
  if (a.innerHTML = "groups" === e ? renderGroupsHTML(s) : `<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">${s.map((e=>cardHTML(e.t,e.n))).join("")}</div>`, o) {
    const t = "sequence" === e && s.length >= 8 && "home" === state.view;
    o.classList.toggle("hidden", !t), o.classList.toggle("rail-hit", t), o.dataset.total = String(s.length), "function" == typeof window._syncNumThumb && window._syncNumThumb()
  }
  requestAnimationFrame(paintMiniPreviews)
}

function renderPick() {
  const e = NICHES.find((e => e.id === state.niche)) || NICHES[0];
  document.getElementById("pickNicheTag").textContent = e.name.toUpperCase();
  const t = ALL_TEMPLATES.filter((e => getTplNiches(e).includes(state.niche) && "intro" === e.sec)).length,
    a = ALL_TEMPLATES.filter((e => getTplNiches(e).includes(state.niche) && "middle" === e.sec)).length;
  document.getElementById("pickIntroBadge").textContent = `Browse ${t} →`, document.getElementById("pickMidBadge").textContent = `Browse ${a} →`;
  const l = ALL_TEMPLATES.filter((e => getTplNiches(e).includes(state.niche) && "outro" === e.sec)).length;
  document.getElementById("pickOutBadge").textContent = "movies" === state.niche ? "Browse 5 Icons →" : `Browse ${l} →`
}

function cardHTML(e, t) {
  return `\n    <div data-seq-num="${t}" class="tpl-card p-2.5 flex flex-col gap-2">\n      <button data-open-tpl="${e.id}" class="relative w-full rounded-lg overflow-hidden block" style="aspect-ratio:4/5;background:#0A0A0C;border:1px solid rgba(181,148,78,0.28);">\n        <img data-mini="${e.id}" alt="" decoding="async" class="w-full h-full block object-cover" style="background:#110E0F;">\n        <span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold tabular" style="background:rgba(10,10,12,0.88);border:1px solid rgba(212,175,90,0.45);color:#F3DA8A;">${String(t).padStart(2,"0")}</span>\n      </button>\n      <div class="flex items-center justify-between gap-2 px-0.5">\n        <button data-open-tpl="${e.id}" class="min-w-0 flex-1 text-left">\n          <div class="text-xs font-bold truncate" style="color:#F2EFE9;">${e.name}</div>\n          <div class="text-[10px] truncate" style="color:#9A9284;">${e.cat} • ${0===e.slots?"Text/Data":`${e.slots} Photo`}</div>\n        </button>\n        <button data-preview="${e.id}" title="Full Preview" class="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center" style="background:#1A1415;border:1px solid rgba(181,148,78,0.35);color:#F3DA8A;">\n          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>\n        </button>\n      </div>\n    </div>`
}
const thumbCache = new Map,
  thumbCanvas = document.createElement("canvas");
thumbCanvas.width = 216, thumbCanvas.height = 270;
const thumbCtx = thumbCanvas.getContext("2d");
let thumbQueue = [],
  thumbRaf = null,
  thumbObserver = null,
  thumbGenToken = 0;

function renderOneThumb(e) {
  if (thumbCache.has(e)) return thumbCache.get(e);
  const t = getTpl(e);
  if (!t || !thumbCtx) return "";
  try {
    thumbCtx.setTransform(1, 0, 0, 1, 0, 0), thumbCtx.clearRect(0, 0, 216, 270), thumbCtx.save(), thumbCtx.scale(216 / W, 270 / H), renderTemplate(thumbCtx, t, {
      ...state.d,
      slots: CLEAN_SLOTS
    }, !0, !0), thumbCtx.restore();
    let a = thumbCanvas.toDataURL("image/webp", .72);
    return a && a.startsWith("data:image/webp") || (a = thumbCanvas.toDataURL("image/jpeg", .72)), thumbCache.set(e, a), a
  } catch (e) {
    return ""
  }
}

function flushThumbQueue(e) {
  if (e !== thumbGenToken) return;
  let t = 0;
  for (; thumbQueue.length && t < 2;) {
    const e = thumbQueue.shift();
    if (!e || !e.isConnected) continue;
    const a = renderOneThumb(e.dataset.mini);
    a && (e.src = a), t++
  }
  thumbRaf = thumbQueue.length ? requestAnimationFrame((() => flushThumbQueue(e))) : null
}

function enqueueThumb(e, t) {
  if (!e || !e.dataset || !e.dataset.mini) return;
  const a = thumbCache.get(e.dataset.mini);
  a ? e.src = a : (thumbQueue.includes(e) || thumbQueue.push(e), thumbRaf || (thumbRaf = requestAnimationFrame((() => flushThumbQueue(t)))))
}

function paintMiniPreviews(e = !1) {
  e && thumbCache.clear(), thumbGenToken++;
  const t = thumbGenToken;
  thumbQueue = [], thumbRaf && (cancelAnimationFrame(thumbRaf), thumbRaf = null), thumbObserver && (thumbObserver.disconnect(), thumbObserver = null);
  const a = Array.from(document.querySelectorAll("img[data-mini]"));
  if (!a.length) return;
  const l = [];
  for (const e of a) {
    const t = thumbCache.get(e.dataset.mini);
    t ? e.src = t : l.push(e)
  }
  if (l.length)
    if ("IntersectionObserver" in window) {
      thumbObserver = new IntersectionObserver((e => {
        if (t === thumbGenToken)
          for (const a of e)
            if (a.isIntersecting) {
              const e = a.target;
              thumbObserver.unobserve(e), enqueueThumb(e, t)
            }
      }), {
        rootMargin: "180px 0px"
      });
      for (const e of l) thumbObserver.observe(e)
    } else
      for (const e of l) enqueueThumb(e, t)
}

function renderLibrary() {
  const e = NICHES.find((e => e.id === state.niche)) || NICHES[0],
    t = document.getElementById("libTitle"),
    a = document.getElementById("libCount"),
    l = document.getElementById("libFilterWrap"),
    o = document.getElementById("libModeToggle"),
    r = document.getElementById("libBody");
  if (document.querySelectorAll(".tmode-btn").forEach((e => {
      const t = e.dataset.tmode === state.tplMode;
      e.style.background = t ? "#3A050B" : "transparent", e.style.color = t ? "#F3DA8A" : "#9A9284"
    })), "outro" === state.section && "movies" === state.niche) return t.textContent = `${e.name} • Outro`, a.textContent = "5 locked brushed-gold CTA icons", l.classList.add("hidden"), o.classList.add("hidden"), void(r.innerHTML = `<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">${OUTRO_ICONS.map(((e,t)=>`\n      <button data-open-outro="${e.id}" class="tpl-card p-3 flex flex-col items-center gap-2 text-center">\n        <div class="w-16 h-16 rounded-xl flex items-center justify-center p-2" style="background:#0A0A0C;border:1px solid #D4AF5A;"><img src="${svgIconUrl(e.id)}" class="w-full h-full object-contain"></div>\n        <div class="text-xs font-bold uppercase">${String(t+1).padStart(2,"0")} • ${e.label}</div>\n      </button>`)).join("")}</div>`);
  o.classList.remove("hidden");
  const s = "grouped" === state.tplMode,
    i = s ? ALL_TEMPLATES.filter((e => getTplNiches(e).includes(state.niche))) : ALL_TEMPLATES.filter((e => getTplNiches(e).includes(state.niche) && e.sec === state.section)),
    n = ["All", ...Array.from(new Set(i.map((e => e.cat))))];
  t.textContent = s ? `${e.name} • Groups (${i.length})` : `${e.name} • ${state.section.toUpperCase()} (${i.length})`, l.classList.toggle("hidden", i.length < 10);
  const d = document.getElementById("libSearch");
  d && d.value !== state.search && (d.value = state.search), document.getElementById("libCatChips").innerHTML = n.map((e => `\n    <button data-cat="${esc(e)}" class="shrink-0 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider" style="background:${state.cat===e?"#3A050B":"rgba(23,19,20,0.75)"};color:${state.cat===e?"#F3DA8A":"#9A9284"};border:1px solid ${state.cat===e?"#D4AF5A":"rgba(181,148,78,0.24)"};">${e}</button>`)).join("");
  const c = state.search.trim().toLowerCase(),
    S = i.map(((e, t) => ({
      t: e,
      n: t + 1
    }))).filter((({
      t: e
    }) => ("All" === state.cat || e.cat === state.cat) && (!c || e.name.toLowerCase().includes(c) || e.cat.toLowerCase().includes(c) || e.best.toLowerCase().includes(c))));
  if (s) {
    const e = new Set(S.flatMap((e => getTplGroups(e.t)))).size;
    a.textContent = `${e} groups`, r.innerHTML = renderGroupsHTML(S)
  } else a.textContent = `${S.length} templates (01 → ${String(i.length).padStart(2,"0")})`, r.innerHTML = `<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">${S.map((e=>cardHTML(e.t,e.n))).join("")}</div>`;
  requestAnimationFrame(paintMiniPreviews)
}
const previewCanvas = document.getElementById("previewCanvas"),
  pCtx = previewCanvas.getContext("2d");
let _redrawRaf = null;

function _doRedraw() {
  const e = "outro" === state.section && "movies" === state.niche ? {
    sec: "outro",
    layout: "outro"
  } : getTpl();
  renderTemplate(pCtx, e, state.d, !1, !1);
  const t = state.d.slots[state.activeSlot],
    a = !!(state.selected && "slot" === state.selected.type && t && t.img);
  document.getElementById("frameActions").classList.toggle("hidden", !a);
  const l = document.getElementById("icoLock");
  l && t && (l.innerHTML = t.locked ? '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' : '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>'), updateSeqNav()
}

function redraw() {
  _redrawRaf || (_redrawRaf = requestAnimationFrame((() => {
    _redrawRaf = null, _doRedraw()
  })))
}

function alignBtnsHTML(e) {
  return `<div class="flex items-center gap-1 pt-1"><span class="text-[10px] uppercase tracking-wider mr-1" style="color:#9A9284;">Align</span>${["auto","left","center","right"].map((t=>`<button type="button" data-align="${t}" class="flex-1 min-w-[46px] py-1.5 px-1 rounded-md text-[10px] font-bold uppercase" style="background:${(e||"auto")===t?"rgba(122,13,24,0.78)":"rgba(255,255,255,0.04)"};border:1px solid ${(e||"auto")===t?"#D4AF5A":"rgba(181,148,78,0.22)"};color:${(e||"auto")===t?"#F3DA8A":"#9A9284"};">${t}</button>`)).join("")}</div>`
}

function bindAlign(e) {
  document.querySelectorAll("#ctxBody [data-align]").forEach((t => t.onclick = () => {
    state.d[e] = t.dataset.align, renderContextDock(), redraw(), saveState(!0)
  }))
}

function updateSeqNav() {
  const e = document.getElementById("seqNavPos"),
    t = document.getElementById("seqNavName");
  if (e && t)
    if ("all" !== state.seqScope && "outro" === state.section && "movies" === state.niche) {
      const a = Math.max(0, OUTRO_ICONS.findIndex((e => e.id === state.outroIcon)));
      e.textContent = `${String(a+1).padStart(2,"0")} / ${String(OUTRO_ICONS.length).padStart(2,"0")}`, t.textContent = `Outro • ${OUTRO_ICONS[a].label}`
    } else {
      const a = "all" === state.seqScope ? UNIQUE_TEMPLATES : ALL_TEMPLATES.filter((e => getTplNiches(e).includes(state.niche) && e.sec === state.section)),
        l = Math.max(0, a.findIndex((e => e.id === state.tplId)));
      e.textContent = `${String(l+1).padStart(2,"0")} / ${String(a.length).padStart(2,"0")}`, t.textContent = a[l] ? a[l].name : ""
    }
}

function triggerStagePop(){const sw=document.getElementById("stageWrap");if(!sw)return;sw.classList.remove("slide-pop");void sw.offsetWidth;sw.classList.add("slide-pop")}
function stepSeq(e) {triggerStagePop();
  if ("all" !== state.seqScope && "outro" === state.section && "movies" === state.niche) {
    const t = (Math.max(0, OUTRO_ICONS.findIndex((e => e.id === state.outroIcon))) + e + OUTRO_ICONS.length) % OUTRO_ICONS.length,
      a = OUTRO_ICONS[t];
    return state.outroIcon = a.id, state.d.headline = a.defH, state.d.subheadline = a.defS, updateSeqNav(), redraw(), void saveState(!0)
  }
  const t = "all" === state.seqScope ? UNIQUE_TEMPLATES : ALL_TEMPLATES.filter((e => getTplNiches(e).includes(state.niche) && e.sec === state.section));
  if (!t.length) return;
  const a = (Math.max(0, t.findIndex((e => e.id === state.tplId))) + e + t.length) % t.length;
  openTpl(t[a].id, state.seqScope)
}

function renderContextDock() {
  if (state.selected && /^two_col_([01])$/.test(state.selected.type || "")) {
    const side = +RegExp.$1, startIdx = side * 3;
    const e = document.getElementById("ctxTitle"), t = document.getElementById("ctxBody"), a = document.getElementById("ctxClear"), o = state.d;
    e.textContent = side === 0 ? `Side A Card (${o.lbl1 || "SIDE A"})` : `Side B Card (${o.lbl2 || "SIDE B"})`;
    a && a.classList.remove("hidden");
    while (o.listItems.length < startIdx + 3) o.listItems.push({ title: "Point", desc: "Detail" });
    t.innerHTML = [0,1,2].map(k => {
      const idx = startIdx + k, it = o.listItems[idx] || { title: "", desc: "" };
      return `<div class="rounded-xl p-2.5 space-y-1.5" style="background:rgba(255,255,255,0.03);border:1px solid ${side?"rgba(166,28,40,0.45)":"rgba(212,175,90,0.35)"};"><input data-tci="${idx}" data-tcf="title" value="${esc(it.title||"")}" placeholder="Title" class="w-full rounded-lg px-2.5 py-1.5 text-xs font-bold outline-none" style="background:#171314;color:#F3DA8A;border:1px solid rgba(181,148,78,0.28);"><input data-tci="${idx}" data-tcf="desc" value="${esc(it.desc||"")}" placeholder="Description" class="w-full rounded-lg px-2.5 py-1.5 text-xs outline-none" style="background:#171314;color:#E4DFD6;border:1px solid rgba(181,148,78,0.2);"></div>`;
    }).join("") + `<button type="button" id="btnEditSideBadge" class="w-full py-2 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(122,13,24,0.8);border:1px solid #D4AF5A;color:#F3DA8A;">Edit "${esc(side?o.lbl2||"SIDE B":o.lbl1||"SIDE A")}" Button Text & Style</button>`;
    t.querySelectorAll("[data-tci]").forEach(inp => inp.oninput = ev => { o.listItems[+ev.target.dataset.tci][ev.target.dataset.tcf] = ev.target.value; redraw(); saveState(); });
    document.getElementById("btnEditSideBadge").onclick = () => { state.selected = { type: side ? "lbl2" : "lbl1" }; renderContextDock(); };
    return;
  }
  if (state.selected && /^scard_(?:(L|R)_)?(\d+)$/.test(state.selected.type || "")) {
    const lr = RegExp.$1, idx = +RegExp.$2;
    const e = document.getElementById("ctxTitle"), t = document.getElementById("ctxBody"), a = document.getElementById("ctxClear"), o = state.d;
    const lay = getTpl().layout;
    const cards = getCards(lay, o, false);
    const card = cards[idx];
    if (!card) { state.selected = null; renderContextDock(); return; }
    a && a.classList.remove("hidden");
    const saveCards = () => { o.cards = cards; redraw(); saveState(); };
    if (lr === "L" || lr === "R") {
      const isMyth = lay === "myth_fact";
      const k = lr === "L" ? (isMyth ? "b" : "a") : (isMyth ? "c" : "b");
      const label = lr === "L" ? (isMyth ? "MYTH (Red Card)" : "OLD THOUGHT (Red Card)") : (isMyth ? "FACT (Gold Card)" : "REFRAME (Gold Card)");
      e.textContent = `Row ${idx + 1} • ${label}`;
      t.innerHTML = `<textarea id="scSingleTa" rows="3" class="w-full rounded-lg p-2.5 text-sm outline-none" style="background:#171314;border:1px solid ${lr==="L"?"#A61C28":"#D4AF5A"};color:#F2EFE9;">${esc(card[k]||"")}</textarea><div class="flex gap-2"><button type="button" id="scAddRow" class="flex-1 py-1.5 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(122,13,24,0.8);border:1px solid #D4AF5A;color:#F3DA8A;">+ Add Row</button><button type="button" id="scDelRow" class="flex-1 py-1.5 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(58,5,11,0.7);border:1px solid #A61C28;color:#FF7B87;">Delete Row ${idx+1}</button></div>`;
      document.getElementById("scSingleTa").oninput = ev => { card[k] = ev.target.value; saveCards(); };
      document.getElementById("scAddRow").onclick = () => { if (cards.length < 4) { cards.push(isMyth ? { a: "MYTH", b: "New myth", c: "New fact" } : { a: "Old thought", b: "New reframe", c: "" }); state.selected = { type: "scard_" + lr + "_" + (cards.length - 1) }; saveCards(); renderContextDock(); } else showToast("Max 4 rows"); };
      document.getElementById("scDelRow").onclick = () => { cards.splice(idx, 1); state.selected = null; saveCards(); renderContextDock(); };
      return;
    }
    e.textContent = `Card #${idx + 1} Editor`;
    const isPal = "design_palette" === lay;
    t.innerHTML = `<div class="space-y-2">${isPal?`<div class="flex gap-2"><button type="button" id="scImpImg" class="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:#3A050B;border:1px solid #D4AF5A;color:#F3DA8A;">${card.img?"Replace Image":"Import Image"}</button>${card.img?'<button type="button" id="scClrImg" class="px-3 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:#1E1617;border:1px solid #A61C28;color:#FF8E99;">Clear</button>':""}</div>`:""}<div class="text-[10px] font-bold uppercase" style="color:#D9C598;">Field 1 (Top / Bold / Code)</div><input id="scF1" value="${esc(card.a||"")}" class="w-full rounded-lg p-2 text-sm font-bold outline-none" style="background:#171314;border:1px solid #D4AF5A;color:#F3DA8A;"><div class="text-[10px] font-bold uppercase" style="color:#D9C598;">Field 2 (Title / Detail)</div><input id="scF2" value="${esc(card.b||"")}" class="w-full rounded-lg p-2 text-sm outline-none" style="background:#171314;border:1px solid rgba(181,148,78,0.3);color:#F2EFE9;"><div class="text-[10px] font-bold uppercase" style="color:#D9C598;">Field 3 (Bottom / Clear to Remove)</div><input id="scF3" value="${esc(card.c||"")}" class="w-full rounded-lg p-2 text-sm outline-none" style="background:#171314;border:1px solid rgba(181,148,78,0.25);color:#D9C598;"><div class="flex gap-2 pt-1"><button type="button" id="scAdd" class="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(122,13,24,0.8);border:1px solid #D4AF5A;color:#F3DA8A;">+ Add Card</button><button type="button" id="scDel" class="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(58,5,11,0.7);border:1px solid #A61C28;color:#FF7B87;">Delete Card</button></div></div>`;
    const impBtn = document.getElementById("scImpImg");
    impBtn && (impBtn.onclick = () => { buzz(); window._badgeTarget = { arr: cards, i: idx, size: 512, done: () => { saveCards(); renderContextDock(); } }; document.getElementById("hiddenBadgeFile").click(); });
    const clrImg = document.getElementById("scClrImg");
    clrImg && (clrImg.onclick = () => { buzz(); card.img = null; saveCards(); renderContextDock(); });
    document.getElementById("scF1").oninput = ev => { card.a = ev.target.value; saveCards(); };
    document.getElementById("scF2").oninput = ev => { card.b = ev.target.value; saveCards(); };
    document.getElementById("scF3").oninput = ev => { card.c = ev.target.value; saveCards(); };
    document.getElementById("scAdd").onclick = () => { cards.push({ a: "NEW", b: "Detail", c: "" }); state.selected = { type: "scard_" + (cards.length - 1) }; saveCards(); renderContextDock(); };
    document.getElementById("scDel").onclick = () => { cards.splice(idx, 1); state.selected = null; saveCards(); renderContextDock(); };
    return;
  }
  if (state.selected && state.selected.type === "quoteIcon" && "mind_cover" === getTpl().layout) {
    const e = document.getElementById("ctxTitle"), t = document.getElementById("ctxBody"), a = document.getElementById("ctxClear"), o = state.d;
    a && a.classList.remove("hidden");
    const opts = [["“","“"],["❝","❝"],["✦","✦"],["★","★"],["◆","◆"],["—","—"],["NOTE","NOTE"],["IDEA","IDEA"],["RULE","RULE"],["KEY","KEY"],["01","01"],["","∅"]];
    const curG = o.quoteGlyph !== undefined ? o.quoteGlyph : "“";
    e.textContent = "Top Quote Button";
    t.innerHTML = `<div class="grid grid-cols-4 gap-1.5">${opts.map(([g,lbl])=>`<button type="button" data-mcg="${g}" class="py-2 rounded-lg text-xs font-bold" style="background:${curG===g?"rgba(212,175,90,0.28)":"rgba(255,255,255,0.04)"};border:1px solid ${curG===g?"#F3DA8A":"rgba(181,148,78,0.24)"};color:#F3DA8A;">${lbl}</button>`).join("")}</div>`;
    t.querySelectorAll("[data-mcg]").forEach(btn => btn.onclick = () => { buzz(5); o.quoteGlyph = btn.dataset.mcg; renderContextDock(); redraw(); saveState(true); });
    return;
  }
  if (state.selected && state.selected.type === "quoteIcon") { state.selected = { ...state.selected, type: "quote" }; }
  if (state.selected && state.selected.type === "psn_cards") {
    const e = document.getElementById("ctxTitle"), t = document.getElementById("ctxBody"), a = document.getElementById("ctxClear"), o = state.d;
    a && a.classList.remove("hidden");
    if (!Array.isArray(o.psnCards)) o.psnCards = [{a:"CUE 01",b:"Visual contrast guides the eye."},{a:"CUE 02",b:"Framing builds silent tension."}];
    e.textContent = `Side Cards (${o.psnCards.length}/4)`;
    const qOn = o.showQuoteCard !== !1;
    t.innerHTML = `<div class="flex gap-2"><button type="button" id="psnAdd" class="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(122,13,24,0.85);border:1px solid #D4AF5A;color:#F3DA8A;">+ Add Card</button><button type="button" id="psnClearAll" class="px-3 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(58,5,11,0.72);border:1px solid #A61C28;color:#FF8E99;">Remove All</button></div><div class="space-y-2">${o.psnCards.map((pc, idx) => `<div class="p-2 rounded-lg flex items-start gap-2" style="background:rgba(255,255,255,0.03);border:1px solid rgba(212,175,90,0.28);"><div class="flex-1 space-y-1"><input data-pa="${idx}" value="${esc(pc.a||"")}" placeholder="Title" class="w-full rounded px-2 py-1 text-xs font-bold uppercase outline-none" style="background:#171314;color:#F3DA8A;border:1px solid rgba(181,148,78,0.28);"><input data-pb="${idx}" value="${esc(pc.b||"")}" placeholder="Detail" class="w-full rounded px-2 py-1 text-[11px] outline-none" style="background:#171314;color:#E4DFD6;border:1px solid rgba(181,148,78,0.2);"></div><button type="button" data-pdel="${idx}" class="del-row" title="Remove card">×</button></div>`).join("") || '<div class="text-[11px] text-center py-2" style="color:#9A9284;">All side cards removed. Tap + Add Card anytime.</div>'}</div><button type="button" id="psnBotToggle" class="w-full py-1.5 rounded-lg text-[10px] font-bold uppercase" style="background:rgba(255,255,255,0.04);border:1px solid rgba(181,148,78,0.24);color:#D9C598;">${qOn?"Remove Bottom Quote Card":"Add Bottom Quote Card"}</button>`;
    document.getElementById("psnAdd").onclick = () => { if (o.psnCards.length < 4) { o.psnCards.push({ a: `CUE 0${o.psnCards.length + 1}`, b: "New side note." }); renderContextDock(); redraw(); saveState(true); } else showToast("Max 4 cards"); };
    document.getElementById("psnClearAll").onclick = () => { o.psnCards = []; renderContextDock(); redraw(); saveState(true); };
    document.getElementById("psnBotToggle").onclick = () => { o.showQuoteCard = !qOn; renderContextDock(); redraw(); saveState(true); };
    t.querySelectorAll("[data-pa]").forEach(inp => inp.oninput = () => { o.psnCards[+inp.dataset.pa].a = inp.value; redraw(); saveState(); });
    t.querySelectorAll("[data-pb]").forEach(inp => inp.oninput = () => { o.psnCards[+inp.dataset.pb].b = inp.value; redraw(); saveState(); });
    t.querySelectorAll("[data-pdel]").forEach(btn => btn.onclick = () => { o.psnCards.splice(+btn.dataset.pdel, 1); renderContextDock(); redraw(); saveState(true); });
    return;
  }
  if (state.selected && /^habit_(\d+)$/.test(state.selected.type || "")) {
    const day = +RegExp.$1;
    state.d.habitMap = (state.d.habitMap && typeof state.d.habitMap === "object") ? state.d.habitMap : {};
    const cur = state.d.habitMap[day] === 2 ? 2 : (state.d.habitMap[day] === 1 || state.d.habitMap[day] === true) ? 1 : 0;
    state.d.habitMap[day] = (cur + 1) % 3;
    state.selected = null;
    redraw(); saveState(!0);
    return;
  }
  const e = document.getElementById("ctxTitle"),
    t = document.getElementById("ctxBody"),
    a = document.getElementById("ctxClear"),
    l = state.selected,
    o = state.d;
  if (l) {
    if (a.classList.remove("hidden"), t.classList.remove("dock-pop"), t.offsetWidth, t.classList.add("dock-pop"), "slot" === l.type) {
      state.activeSlot = l.idx || 0;
      const a = o.slots[state.activeSlot];
      const isMhSlot = "news_masthead" === getTpl().layout;
      e.textContent = `Image Frame #${state.activeSlot+1}`, t.innerHTML = `${isMhSlot?'<button type="button" id="btnMhRmSlot" class="w-full py-2 mb-2 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(58,5,11,0.75);border:1px solid #A61C28;color:#FF8E99;">Remove Image Frame</button>':""}${CURTAIN_FRAME_INFO[getTpl().layout] ? `<div class="text-[10px] px-2.5 py-1.5 rounded-lg mb-2" style="background:rgba(122,13,24,0.28);border:1px solid rgba(212,175,90,0.3);color:#F3DA8A;">${CURTAIN_FRAME_INFO[getTpl().layout]}</div>` : `<div class="text-[10px] mb-1.5" style="color:#9A9284;">Default locked frame (no frame size switching)</div>`}\n      <div class="flex gap-2">\n        <button id="ctxUpload" class="flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider" style="background:#3A050B;border:1px solid #D4AF5A;color:#F3DA8A;">${a.img?"Replace Photo":"Add Photo"}</button>\n        ${a.img?'<button id="ctxFit" class="px-3 py-2 rounded-lg text-xs font-bold uppercase" style="background:#1A1516;border:1px solid #B5944E;color:#F3DA8A;">Fit / Reset</button>':""}\n      </div>\n      \n      ${a.img?`\n      <div class="space-y-2.5">\n        <div><div class="flex justify-between text-[11px] mb-1"><span style="color:#D9C598;">Zoom</span><span id="vZ" class="tabular font-bold" style="color:#F3DA8A;">${Math.round(100*a.zoom)}%</span></div>${window.hzfGearSliderHTML("slZ",0.5,4,0.01,a.zoom)}</div>\n        <div class="grid grid-cols-2 gap-3">\n          <div><div class="flex justify-between text-[11px] mb-1"><span style="color:#D9C598;">Crop Left</span><span id="vCL" class="tabular font-bold" style="color:#F3DA8A;">${a.cropL}%</span></div>${window.hzfGearSliderHTML("slCL",0,45,1,a.cropL)}</div>\n          <div><div class="flex justify-between text-[11px] mb-1"><span style="color:#D9C598;">Crop Right</span><span id="vCR" class="tabular font-bold" style="color:#F3DA8A;">${a.cropR}%</span></div>${window.hzfGearSliderHTML("slCR",0,45,1,a.cropR)}</div>\n          <div><div class="flex justify-between text-[11px] mb-1"><span style="color:#D9C598;">Crop Top</span><span id="vCT" class="tabular font-bold" style="color:#F3DA8A;">${a.cropT}%</span></div>${window.hzfGearSliderHTML("slCT",0,45,1,a.cropT)}</div>\n          <div><div class="flex justify-between text-[11px] mb-1"><span style="color:#D9C598;">Crop Bottom</span><span id="vCB" class="tabular font-bold" style="color:#F3DA8A;">${a.cropB}%</span></div>${window.hzfGearSliderHTML("slCB",0,45,1,a.cropB)}</div>\n          <div><div class="flex justify-between text-[11px] mb-1"><span style="color:#D9C598;">Move X</span><span id="vX" class="tabular">${Math.round(a.x)}</span></div>${window.hzfGearSliderHTML("slX",-450,450,1,a.x)}</div>\n          <div><div class="flex justify-between text-[11px] mb-1"><span style="color:#D9C598;">Move Y</span><span id="vY" class="tabular">${Math.round(a.y)}</span></div>${window.hzfGearSliderHTML("slY",-450,450,1,a.y)}</div>\n        </div>\n        <div><div class="flex justify-between text-[11px] mb-1"><span style="color:#D9C598;">Reddish Tint Opacity</span><span id="vT" class="tabular font-bold" style="color:#F3DA8A;">${a.redTint}%</span></div>${window.hzfGearSliderHTML("slT",0,100,1,a.redTint,"gsl-tint")}</div>\n      </div>`:'<p class="text-[11px]" style="color:#9A9284;">After adding a photo, use 1 finger to drag, 2 fingers to pinch-zoom, or Crop Left / Right / Top / Bottom sliders.</p>'}`, document.getElementById("ctxUpload").onclick = () => document.getElementById("hiddenFile").click();
      const r = document.getElementById("ctxFit");
      r && (r.onclick = () => {
        a.zoom = 1, a.x = 0, a.y = 0, a.cropL = 0, a.cropR = 0, a.cropT = 0, a.cropB = 0, renderContextDock(), redraw(), saveState(!0)
      });
      const s = (e, t, l, o = "") => {
        window.hzfBindGearSlider(e, (val, commit) => {
          a[t] = +val;
          const lblEl = document.getElementById(l);
          lblEl && (lblEl.textContent = `${"zoom"===t?Math.round(100*a[t]):Math.round(a[t])}${o}`);
          redraw();
          saveState(!!commit);
        });
      };
      const mhRm = document.getElementById("btnMhRmSlot"); mhRm && (mhRm.onclick = () => { o.showMastheadImg = !1; state.selected = null; renderContextDock(); redraw(); saveState(!0); });
      s("slZ", "zoom", "vZ", "%"), s("slCL", "cropL", "vCL", "%"), s("slCR", "cropR", "vCR", "%"), s("slCT", "cropT", "vCT", "%"), s("slCB", "cropB", "vCB", "%"), s("slX", "x", "vX"), s("slY", "y", "vY"), s("slT", "redTint", "vT", "%");

    } else if ("headline" === l.type) e.textContent = "Headline Text", t.innerHTML = `<textarea id="ctxTxt" rows="2" class="w-full rounded-lg p-2.5 text-sm font-semibold outline-none" style="background:rgba(23,19,20,0.8);border:1px solid #B5944E;color:#F2EFE9;">${esc(o.headline)}</textarea>${alignBtnsHTML(o.headAlign)}`, document.getElementById("ctxTxt").oninput = e => {
      o.headline = e.target.value, redraw(), saveState()
    }, bindAlign("headAlign");
    else if ("sub" === l.type) e.textContent = "Small Text", t.innerHTML = `<textarea id="ctxTxt" rows="2" class="w-full rounded-lg p-2.5 text-sm outline-none" style="background:rgba(23,19,20,0.8);border:1px solid #B5944E;color:#F2EFE9;">${esc(o.subheadline)}</textarea>${alignBtnsHTML(o.subAlign)}`, document.getElementById("ctxTxt").oninput = e => {
      o.subheadline = e.target.value, redraw(), saveState()
    }, bindAlign("subAlign");
    else if (["badge", "lbl1", "lbl2", "t1", "t2", "meta", "quote"].includes(l.type)) {
      const isTopBadge = "badge" === l.type;
      if (e.textContent = isTopBadge ? "TOP BADGE TEXT" : l.type.toUpperCase(), t.innerHTML = `<textarea id="ctxTxt" rows="${"quote"===l.type?3:1}" class="w-full rounded-lg p-2.5 text-sm outline-none" style="background:rgba(23,19,20,0.8);border:1px solid #B5944E;color:#F2EFE9;">${esc(o[l.type]||"")}</textarea>${"quote"===l.type?alignBtnsHTML(o.quoteAlign):""}`, document.getElementById("ctxTxt").oninput = e => {
          o[l.type] = e.target.value, redraw(), saveState()
        },
        "badge" === l.type && "curtain_badge" === getTpl().layout && (() => {
          const yw = document.createElement("div");
          yw.className = "space-y-1 pt-2";
          const curY = typeof o.badgeY === "number" ? o.badgeY : 916;
          yw.innerHTML = `<div class="flex justify-between text-[11px]"><span style="color:#9A9284;">Move Up / Down</span><span class="font-bold tabular" id="vBdY" style="color:#F3DA8A;">${curY}px</span></div>${window.hzfGearSliderHTML("slBdY",260,1020,2,curY)}`;
          t.appendChild(yw);
          window.hzfBindGearSlider("slBdY", (val, commit) => { o.badgeY = +val; document.getElementById("vBdY").textContent = Math.round(o.badgeY) + "px"; redraw(); saveState(!!commit); });
        })(),
        "badge" === l.type && "curtain_rank" === getTpl().layout && (() => {
          const ow = document.createElement("div");
          ow.className = "space-y-1 pt-2";
          const curOp = typeof o.badgeOpacity === "number" ? o.badgeOpacity : 100;
          ow.innerHTML = `<div class="flex justify-between text-[11px]"><span style="color:#9A9284;">Opacity</span><span class="font-bold tabular" id="vBdOp" style="color:#F3DA8A;">${curOp}%</span></div>${window.hzfGearSliderHTML("slBdOp",0,100,1,curOp)}`;
          t.appendChild(ow);
          window.hzfBindGearSlider("slBdOp", (val, commit) => { o.badgeOpacity = +val; document.getElementById("vBdOp").textContent = Math.round(o.badgeOpacity) + "%"; redraw(); saveState(!!commit); });
        })(),
        "quote" === l.type && "curtain_quote" === getTpl().layout && (() => {
          const qw = document.createElement("div");
          qw.className = "space-y-2 pt-2";
          const glyphs = [["“","“"],["”","”"],["❝","❝"],["—","—"],["✦","✦"],["★","★"],["«","«"],["»","»"],["|","|"],["","∅"]];
          const curG = o.quoteGlyph !== undefined ? o.quoteGlyph : "“";
          const curS = typeof o.quoteIconScale === "number" ? o.quoteIconScale : 100;
          const curY = typeof o.quoteIconY === "number" ? o.quoteIconY : 948;
          qw.innerHTML = `<div class="text-[11px] font-bold uppercase" style="color:#D9C598;">Quote Icon Variation</div><div class="grid grid-cols-5 gap-1">${glyphs.map(([g,lbl])=>`<button type="button" data-qglyph="${g}" class="py-1.5 rounded-lg text-sm font-bold" style="background:${curG===g?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.04)"};border:1px solid ${curG===g?"#F3DA8A":"rgba(181,148,78,0.22)"};color:#F3DA8A;">${lbl}</button>`).join("")}</div><div class="space-y-1"><div class="flex justify-between text-[11px]"><span style="color:#9A9284;">Icon Scale</span><span class="font-bold tabular" id="vQIS" style="color:#F3DA8A;">${curS}%</span></div>${window.hzfGearSliderHTML("slQIS",40,200,2,curS)}</div><div class="space-y-1"><div class="flex justify-between text-[11px]"><span style="color:#9A9284;">Icon Up / Down</span><span class="font-bold tabular" id="vQIY" style="color:#F3DA8A;">${curY}px</span></div>${window.hzfGearSliderHTML("slQIY",250,1060,2,curY)}</div>`;
          t.appendChild(qw);
          qw.querySelectorAll("[data-qglyph]").forEach(btn => btn.onclick = () => { o.quoteGlyph = btn.dataset.qglyph; renderContextDock(); redraw(); saveState(true); });
          window.hzfBindGearSlider("slQIS", (val, commit) => { o.quoteIconScale = +val; document.getElementById("vQIS").textContent = Math.round(o.quoteIconScale) + "%"; redraw(); saveState(!!commit); });
          window.hzfBindGearSlider("slQIY", (val, commit) => { o.quoteIconY = +val; document.getElementById("vQIY").textContent = Math.round(o.quoteIconY) + "px"; redraw(); saveState(!!commit); });
        })(),
        "lbl1" === l.type && "career_habitchain" === getTpl().layout && (() => {
          const dw = document.createElement("div");
          dw.className = "space-y-1.5 pt-2";
          const curD = [28,29,30,31].includes(+o.habitDays) ? +o.habitDays : 30;
          dw.innerHTML = `<div class="text-[11px] font-bold uppercase" style="color:#D9C598;">Days in Month</div><div class="grid grid-cols-4 gap-1.5">${[28,29,30,31].map(d=>`<button type="button" data-hdays="${d}" class="py-1.5 rounded-lg text-xs font-bold" style="background:${curD===d?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.04)"};border:1px solid ${curD===d?"#F3DA8A":"rgba(181,148,78,0.22)"};color:#F3DA8A;">${d}</button>`).join("")}</div><div class="text-[11px] font-bold uppercase pt-2" style="color:#D9C598;">Legend Ball Labels (Yellow &amp; Red)</div><div class="grid grid-cols-2 gap-1.5"><input id="hl1" value="${esc(o.habitLbl1||"DONE")}" placeholder="Yellow" class="rounded px-2 py-1 text-[10px] font-bold uppercase outline-none" style="background:#171314;border:1px solid #D4AF5A;color:#F3DA8A;"><input id="hl2" value="${esc(o.habitLbl2||"MISSED")}" placeholder="Red" class="rounded px-2 py-1 text-[10px] font-bold uppercase outline-none" style="background:#171314;border:1px solid #E12D3F;color:#FF8E99;"></div>`;
          t.appendChild(dw);
          dw.querySelectorAll("[data-hdays]").forEach(btn => btn.onclick = () => { o.habitDays = +btn.dataset.hdays; renderContextDock(); redraw(); saveState(true); });
          ["0","1","2"].forEach(k => { const el = document.getElementById("hl"+k); el && (el.oninput = () => { o["habitLbl"+k] = el.value; redraw(); saveState(); }); });
        })(),
        "meta" === l.type && "review_proof" === getTpl().layout && (() => {
          const sw = document.createElement("div");
          sw.className = "pt-2";
          const on = o.showStars !== !1;
          sw.innerHTML = `<button type="button" id="btnToggleStars" class="w-full py-2 rounded-lg text-xs font-bold uppercase" style="background:${on?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.05)"};border:1px solid ${on?"#F3DA8A":"rgba(181,148,78,0.25)"};color:#F3DA8A;">${on?"No Stars (Hide Stars)":"Show Stars"}</button>`;
          t.appendChild(sw);
          document.getElementById("btnToggleStars").onclick = () => { o.showStars = !on; renderContextDock(); redraw(); saveState(true); };
        })(),
        ["quote","headline","sub"].includes(l.type) && "photo_side_notes" === getTpl().layout && (() => {
          const bw = document.createElement("div");
          bw.className = "pt-2 space-y-1.5";
          const on = o.showQuoteCard !== !1;
          const curCnt = Array.isArray(o.psnCards) ? o.psnCards.length : 2;
          bw.innerHTML = `<button type="button" id="btnOpenPsnCards" class="w-full py-2 rounded-lg text-xs font-bold uppercase" style="background:rgba(122,13,24,0.85);border:1px solid #D4AF5A;color:#F3DA8A;">Edit Side Cards (${curCnt}) • Add / Remove</button><button type="button" id="btnTogglePsnCard" class="w-full py-1.5 rounded-lg text-[11px] font-bold uppercase" style="background:${on?"rgba(58,5,11,0.72)":"rgba(255,255,255,0.05)"};border:1px solid ${on?"#A61C28":"rgba(181,148,78,0.25)"};color:${on?"#FF8E99":"#F3DA8A"};">${on?"Remove Bottom Quote Card":"Add Bottom Quote Card"}</button>`;
          t.appendChild(bw);
          document.getElementById("btnOpenPsnCards").onclick = () => { state.selected = { type: "psn_cards" }; renderContextDock(); };
          document.getElementById("btnTogglePsnCard").onclick = () => { o.showQuoteCard = !on; renderContextDock(); redraw(); saveState(true); };
        })(),
        ["headline","sub","meta"].includes(l.type) && "news_masthead" === getTpl().layout && (() => {
          const mw = document.createElement("div");
          mw.className = "pt-2";
          const on = !!o.showMastheadImg;
          mw.innerHTML = `<button type="button" id="btnToggleMhImg" class="w-full py-2 rounded-lg text-xs font-bold uppercase" style="background:${on?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.05)"};border:1px solid ${on?"#F3DA8A":"rgba(181,148,78,0.25)"};color:#F3DA8A;">${on?"Remove Image Frame":"Add Optional Image Frame"}</button>`;
          t.appendChild(mw);
          document.getElementById("btnToggleMhImg").onclick = () => { o.showMastheadImg = !on; renderContextDock(); redraw(); saveState(true); };
        })(), "quote" === l.type && (bindAlign("quoteAlign"), "quote_editorial" === getTpl().layout)) {
        const e = document.createElement("div");
        e.className = "flex gap-1 pt-1", e.innerHTML = ["bar", "hero"].map((e => `<button type="button" data-qsty="${e}" class="flex-1 min-w-[46px] py-1.5 px-1 rounded-md text-[10px] font-bold uppercase" style="background:${(o.quoteStyle||"bar")===e?"rgba(122,13,24,0.82)":"rgba(255,255,255,0.04)"};border:1px solid ${(o.quoteStyle||"bar")===e?"#F3DA8A":"rgba(181,148,78,0.22)"};color:${(o.quoteStyle||"bar")===e?"#F3DA8A":"#9A9284"};">${"bar"===e?"Editorial Bar":"Hero Centered"}</button>`)).join(""), t.appendChild(e), e.querySelectorAll("[data-qsty]").forEach((e => e.onclick = () => {
          buzz(6), o.quoteStyle = e.dataset.qsty, renderContextDock(), redraw(), saveState(!0)
        }));
        if ("hero" === (o.quoteStyle || "bar")) {
          const ig = document.createElement("div");
          ig.className = "space-y-1 pt-2";
          const glyphs = [["“","“"],["”","”"],["❝","❝"],["❞","❞"],["—","—"],["✦","✦"],["★","★"],["◆","◆"],["«","«"],["»","»"],["§","§"],["","∅"]];
          const curG = o.quoteGlyph !== undefined ? o.quoteGlyph : "“";
          ig.innerHTML = `<div class="text-[10px] font-bold uppercase" style="color:#D9C598;">Hero Icon</div><div class="grid grid-cols-6 gap-1">${glyphs.map(([g,lbl])=>`<button type="button" data-qeg="${g}" class="py-1.5 rounded-lg text-sm font-bold" style="background:${curG===g?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.04)"};border:1px solid ${curG===g?"#F3DA8A":"rgba(181,148,78,0.22)"};color:#F3DA8A;">${lbl}</button>`).join("")}</div>`;
          t.appendChild(ig);
          ig.querySelectorAll("[data-qeg]").forEach(btn => btn.onclick = () => { buzz(5); o.quoteGlyph = btn.dataset.qeg; renderContextDock(); redraw(); saveState(true); });
        }
      }
    } else if ("counter" === l.type) {
      if (!o.counterBtn || typeof o.counterBtn !== "object") o.counterBtn = { a: "", img: null };
      const cCur = Math.max(0, parseInt(o.counterCur, 10) || 0);
      const cTot = Math.max(1, parseInt(o.counterTot, 10) || 1);
      const emU = !o.counterBtn.img && typeof hzfEmojiUrl === "function" ? hzfEmojiUrl(o.counterBtn.a) : "";
      const previewHTML = o.counterBtn.img ? `<img src="${o.counterBtn.img}" class="w-full h-full object-cover rounded-full">` : (emU ? `<img src="${emU}" class="w-7 h-7 object-contain">` : esc((o.counterBtn.a && String(o.counterBtn.a).trim()) ? o.counterBtn.a : String(cCur)));
      e.textContent = `Slider & Button (${cCur} / ${cTot})`;
      t.innerHTML = `<div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="text-[11px] font-bold uppercase" style="color:#D9C598;">Progress Slider</div>
          <span id="vProgPos" class="text-[11px] font-bold tabular" style="color:#F3DA8A;">${cCur} / ${cTot}</span>
        </div>
        ${window.hzfGearSliderHTML("slProgBar", 0, cTot, 1, Math.min(cCur, cTot))}
        <div class="flex items-center gap-2">
          <span class="text-[10px] font-bold uppercase shrink-0" style="color:#9A9284;">Total Slides</span>
          <input id="cTot" type="number" min="1" max="999" inputmode="numeric" value="${cTot}" class="w-20 rounded-lg px-2 py-1.5 text-center text-xs font-bold tabular outline-none" style="background:#171314;border:1px solid #B5944E;color:#F2EFE9;">
          <button type="button" id="btnPickCounterBtn" class="flex-1 flex items-center justify-center gap-2 py-1.5 px-2.5 rounded-lg text-[11px] font-bold uppercase" style="background:#3A050B;border:1px solid #D4AF5A;color:#F3DA8A;">
            <span class="w-6 h-6 rounded-full inline-flex items-center justify-center overflow-hidden" style="background:#140D0E;border:1px solid #F3DA8A;">${previewHTML}</span>
            <span>Button Icon / Text</span>
          </button>
        </div>
      </div>`;
      window.hzfBindGearSlider("slProgBar", (val, commit) => {
        o.counterCur = Math.max(0, Math.round(val));
        const totNow = Math.max(1, parseInt(o.counterTot, 10) || 1);
        document.getElementById("vProgPos").textContent = `${o.counterCur} / ${totNow}`;
        e.textContent = `Slider & Button (${o.counterCur} / ${totNow})`;
        redraw();
        saveState(!!commit);
      });
      document.getElementById("cTot").oninput = () => {
        o.counterTot = Math.max(1, parseInt(document.getElementById("cTot").value, 10) || 1);
        if (o.counterCur > o.counterTot) o.counterCur = o.counterTot;
        renderContextDock(); redraw(); saveState();
      };
      document.getElementById("btnPickCounterBtn").onclick = () => {
        buzz(6);
        window.openUniversalBadgePicker(t, [o.counterBtn], 0, "Slider Button", () => { renderContextDock(); redraw(); saveState(true); });
      };
    } else if ("icon" === l.type) e.textContent = "Hero Gold Icon", t.innerHTML = `<div class="grid grid-cols-5 gap-1.5">${OUTRO_ICONS.map((e=>`<button data-pick-icon="${e.id}" class="p-2 rounded-xl flex flex-col items-center gap-1" style="background:${state.outroIcon===e.id?"#3A050B":"#171314"};border:1.5px solid ${state.outroIcon===e.id?"#D4AF5A":"rgba(181,148,78,0.22)"};"><img src="${svgIconUrl(e.id)}" class="w-8 h-8 object-contain"><span class="text-[9px] font-bold uppercase">${e.label}</span></button>`)).join("")}</div>`, t.querySelectorAll("[data-pick-icon]").forEach((e => e.onclick = () => {
      state.outroIcon = e.dataset.pickIcon;
      const t = OUTRO_ICONS.find((e => e.id === state.outroIcon));
      t && (o.headline = t.defH, o.subheadline = t.defS), renderContextDock(), redraw(), saveState(!0)
    }));
    else if ("data" === l.type) {
      const a = getTpl().layout,
        l = () => {
          renderContextDock(), redraw(), saveState(!0)
        },
        r = "w-full bg-transparent outline-none",
        s = "background:#181314;border:1px solid rgba(181,148,78,0.24);",
        i = (e, t = "") => `${t?`<div class="text-[10px] mb-1.5" style="color:#9A9284;">${t}</div>`:""}<div class="grid gap-1.5 px-2 mb-1" style="grid-template-columns:${e.grid};">${e.labels.map((e=>`<span class="col-hdr">${e}</span>`)).join("")}</div>`,
        n = (e, t = !1) => `<div class="flex gap-1.5 mb-1.5">${e?`<button id="dAdd" type="button" class="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:rgba(58,5,11,0.85);border:1px solid #D4AF5A;color:#F3DA8A;">${e}</button>`:""}${t?'<button id="btnOpenAi" type="button" class="px-3 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:#171314;border:1px solid #B5944E;color:#F3DA8A;">JSON</button>':""}</div>`,
        d = e => `<button type="button" data-del="${e}" title="Remove item" class="del-row">×</button>`,
        c = e => `<div class="space-y-1.5">${e}</div>`,
        S = (e, t) => { const emU = !e.img && typeof hzfEmojiUrl === "function" ? hzfEmojiUrl(e.a) : ""; return `<button type="button" data-badge-idx="${t}" title="Tap to change letter, number, custom emoji, or image" class="badge-chip">${e.img?`<img src="${e.img}">`:emU?`<img class="hzf-em-img" src="${emU}" alt="${esc(e.a)}">`:esc(void 0!==e.a&&""!==e.a?e.a:"+")}</button>`; },
        p = (e, a, l) => {
          const o = e[a];
          let r = o.img ? "img" : (resolveCustomEmoji(o.a) ? "em" : "az");
          const s = () => {
            const isImgMode = r === "img";
            const gridHTML = isImgMode
              ? `<div class="rounded-xl p-3 flex flex-col items-center gap-2.5" style="background:#0F0C0D;border:1px dashed rgba(212,175,90,0.42);">
                  ${o.img ? `<img src="${o.img}" class="w-16 h-16 rounded-full object-cover" style="border:2px solid #F3DA8A;">` : `<div class="w-16 h-16 rounded-full flex items-center justify-center text-[10px] font-bold uppercase" style="background:#1A1315;border:1px solid rgba(181,148,78,0.35);color:#9A9284;">No Image</div>`}
                  <div class="flex gap-2 w-full">
                    <button type="button" id="bpImg" class="flex-1 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:#3A050B;border:1px solid #D4AF5A;color:#F3DA8A;">${o.img ? "Replace Image" : "Upload Image"}</button>
                    ${o.img ? `<button type="button" id="bpClrImg" class="px-3 py-2 rounded-lg text-[11px] font-bold uppercase" style="background:#1E1617;border:1px solid #A61C28;color:#FF8E99;">Remove</button>` : ""}
                  </div>
                  <div class="text-[10px] text-center" style="color:#9A9284;">Image-only mode: upload or remove the badge image here.</div>
                </div>`
              : r === "em"
                ? `<div class="grid grid-cols-6 gap-1.5 max-h-48 overflow-y-auto slim-scroll">${(window.HZF_CUSTOM_EMOJIS||[]).map(em => `<button type="button" data-bpv="${esc(em.code)}" title="${esc(em.label)} (${esc(em.code)})" class="emoji-tile"><img src="${hzfEmojiUrl(em.id)}" alt="${esc(em.label)}"></button>`).join("")}</div>`
                : `<div class="grid grid-cols-6 gap-1 max-h-40 overflow-y-auto slim-scroll">${(r === "az" ? AZ : NUMS).map(v => `<button type="button" data-bpv="${esc(v)}" class="picker-cell">${v}</button>`).join("")}</div>`;
            const topInputHTML = isImgMode ? "" : `<div class="flex gap-1">
              <input id="bpCustom" value="${esc(o.a??"")}" placeholder="${r==="em"?"Type :hzf_fire: code...":"Type letter or number"}" class="flex-1 rounded-lg px-2.5 py-1.5 text-xs font-bold outline-none" style="background:#0F0C0D;border:1px solid #D4AF5A;color:#F3DA8A;">
              <button type="button" id="bpClr" class="px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase" style="background:#1E1617;border:1px solid #A61C28;color:#FF8E99;">Clear</button>
            </div>`;
            t.innerHTML = `<div class="space-y-2 dock-pop">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase" style="color:#F3DA8A;">Badge #${a+1} ${isImgMode?"• Image":"• "+r.toUpperCase()}</span>
                <button type="button" id="bpBack" class="px-2.5 py-1 rounded text-[10px] font-bold uppercase" style="background:#2A2422;color:#F3DA8A;">← Back</button>
              </div>
              <div class="flex gap-1">
                ${[["az","A–Z"],["num","1–9"],["em","Emoji"],["img","Image"]].map(([k,lbl]) => `<button type="button" data-bpm="${k}" class="picker-tab flex-1" style="background:${r===k?"#7A0D18":"rgba(255,255,255,0.05)"};border:1px solid ${r===k?"#F3DA8A":"rgba(181,148,78,0.22)"};color:${r===k?"#F3DA8A":"#9A9284"};">${lbl}</button>`).join("")}
              </div>
              ${topInputHTML}
              ${gridHTML}
            </div>`;
            document.getElementById("bpBack").onclick = () => { buzz(), l() };
            const cus = document.getElementById("bpCustom");
            cus && (cus.oninput = ev => { o.img = null, o.a = ev.target.value, redraw(), saveState() });
            const clr = document.getElementById("bpClr");
            clr && (clr.onclick = () => { buzz(), o.a = "", o.img = null, redraw(), saveState(!0), s() });
            const imgBtn = document.getElementById("bpImg");
            imgBtn && (imgBtn.onclick = () => {
              buzz(), window._badgeTarget = { arr: e, i: a, done: () => { l() } }, document.getElementById("hiddenBadgeFile").click()
            });
            const clrImg = document.getElementById("bpClrImg");
            clrImg && (clrImg.onclick = () => { buzz(), o.img = null, redraw(), saveState(!0), s() });
            t.querySelectorAll("[data-bpm]").forEach(btn => btn.onclick = () => {
              buzz(5), r = btn.dataset.bpm, s()
            });
            t.querySelectorAll("[data-bpv]").forEach(btn => btn.onclick = () => {
              buzz(6), o.img = null, o.a = btn.dataset.bpv, redraw(), saveState(!0), l()
            });
          };
          s();
        },
        h = (e, a = 1) => t.querySelectorAll("[data-del]").forEach((t => t.onclick = () => {
          const o = +t.dataset.del;
          e.length <= a ? showToast(`Keep at least ${a}`) : (buzz(10), e.splice(o, 1), l())
        }));
      if (["timeline_v", "two_col"].includes(a)) {
        const S = "two_col" === a ? 6 : 5;
        e.textContent = "two_col" === a ? `Items (${o.listItems.length}/6 • A:1–3, B:4–6)` : `Items (${o.listItems.length}/${S})`, t.innerHTML = n("+ Add Item") + i({
          grid: "1fr 24px",
          labels: ["Title & Description", ""]
        }) + c(o.listItems.slice(0, S).map(((e, t) => `<div class="p-2 rounded-lg flex items-start gap-2" style="${s}"><div class="flex-1 space-y-1"><input data-lt="${t}" value="${esc(e.title??"")}" class="${r} text-xs font-bold uppercase"><input data-ld="${t}" value="${esc(e.desc??"")}" class="${r} text-[11px]" style="color:#9A9284;"></div>${d(t)}</div>`)).join("")), document.getElementById("dAdd").onclick = () => {
          o.listItems.length < S ? (buzz(), o.listItems.push({
            title: "NEW POINT",
            desc: "Short description"
          }), l()) : showToast(`Max ${S}`)
        }, h(o.listItems, 1), t.querySelectorAll("[data-lt]").forEach((e => e.oninput = () => {
          o.listItems[+e.dataset.lt].title = e.value, redraw(), saveState()
        })), t.querySelectorAll("[data-ld]").forEach((e => e.oninput = () => {
          o.listItems[+e.dataset.ld].desc = e.value, redraw(), saveState()
        }))
      } else if ("meme_bingo" === a)(!Array.isArray(o.cards) || o.cards.length < 9) && (o.cards = cloneCards("meme_bingo")), e.textContent = "Bingo Tiles (3×3)", t.innerHTML = `<div class="text-[10px] mb-1.5" style="color:#9A9284;">Edit any tile directly. Center tile is highlighted in gold.</div><div class="grid grid-cols-3 gap-1.5">${o.cards.slice(0,9).map(((e,t)=>`<input data-ca="${t}" value="${esc(e.a??"")}" class="rounded-lg p-2 text-[11px] font-bold text-center outline-none" style="background:#181314;border:1px solid ${4===t?"#D4AF5A":"rgba(181,148,78,0.22)"};color:${4===t?"#F3DA8A":"#F2EFE9"};">`)).join("")}</div>`, t.querySelectorAll("[data-ca]").forEach((e => e.oninput = () => {
        o.cards[+e.dataset.ca].a = e.value, redraw(), saveState()
      }));
      else if ("meme_chat" === a) Array.isArray(o.cards) && o.cards.length || (o.cards = cloneCards("meme_chat")), e.textContent = `Messages (${o.cards.length}/4)`, t.innerHTML = n("+ Add Message") + i({
        grid: "48px 1fr 24px",
        labels: ["Who", "Text", ""]
      }, "Tap THEM / ME to flip message side.") + c(o.cards.slice(0, 4).map(((e, t) => `<div class="p-2 rounded-lg flex items-center gap-2" style="${s}"><button type="button" data-who="${t}" class="px-2 py-1 rounded text-[10px] font-bold uppercase shrink-0" style="background:${"ME"===e.a?"#7A0D18":"#2A2422"};color:#F3DA8A;">${esc(e.a||"THEM")}</button><input data-cb="${t}" value="${esc(e.b??"")}" class="${r} text-xs flex-1">${d(t)}</div>`)).join("")), document.getElementById("dAdd").onclick = () => {
        o.cards.length < 4 ? (buzz(), o.cards.push({
          a: o.cards.length % 2 ? "ME" : "THEM",
          b: "New message...",
          c: ""
        }), l()) : showToast("Max 4")
      }, h(o.cards, 1), t.querySelectorAll("[data-who]").forEach((e => e.onclick = () => {
        buzz(6);
        const t = +e.dataset.who;
        o.cards[t].a = "ME" === o.cards[t].a ? "THEM" : "ME", l()
      })), t.querySelectorAll("[data-cb]").forEach((e => e.oninput = () => {
        o.cards[+e.dataset.cb].b = e.value, redraw(), saveState()
      }));
      else if (["chart_bars", "chart_vbars", "chart_donut"].includes(a)) {
        const isHB = ("chart_bars" === a);
        const iconsOn = o.showBarIcons !== false;
        const togHTML = isHB ? `<button type="button" id="btnBarIconsTog" class="w-full py-1.5 mb-2 rounded-lg text-[10.5px] font-bold uppercase tracking-wider" style="background:${iconsOn ? "rgba(58,5,11,0.75)" : "rgba(255,255,255,0.05)"};border:1px solid ${iconsOn ? "#D4AF5A" : "rgba(212,175,90,0.28)"};color:${iconsOn ? "#F3DA8A" : "#9A9284"};">Bar Icons / Badges: ${iconsOn ? "ON" : "OFF"}</button>` : "";
        e.textContent = `Bars (${o.bars.length}/7)`;
        t.innerHTML = n("+ Add Bar", !0) + togHTML + i({
          grid: isHB ? "42px 1fr 68px 24px" : "1fr 74px 24px",
          labels: isHB ? ["Icon", "Label", "Value", ""] : ["Label", "Value", ""]
        }, isHB ? "Tap badge to set A-Z, 1-9, Emoji, or Image. Leave empty or toggle OFF to hide." : "Bars & percentages recalculate automatically from Value.") + c(o.bars.map(((e, idx) => `<div class="p-2 rounded-lg flex items-center gap-2" style="${s}">${isHB ? `<button type="button" data-bar-badge="${idx}" title="Pick icon/letter/image" class="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 overflow-hidden" style="background:rgba(58,5,11,0.72);border:1px solid #B5944E;color:#F3DA8A;font-size:14px;font-weight:800;">${e.img ? `<img src="${e.img}" class="w-full h-full object-cover">` : esc((e.a || e.icon || "+").toString())}</button>` : ""}<input data-bl="${idx}" value="${esc(e.label??"")}" class="${r} text-xs font-bold uppercase flex-1"><input data-bv="${idx}" type="number" value="${e.value}" class="w-16 bg-transparent text-right text-xs font-bold tabular outline-none" style="color:#F3DA8A;">${d(idx)}</div>`)).join(""));
        const bt = document.getElementById("btnBarIconsTog");
        bt && (bt.onclick = () => { buzz(6); o.showBarIcons = !iconsOn; l(); });
        document.getElementById("dAdd").onclick = () => {
          o.bars.length < 7 ? (buzz(), o.bars.push({
            a: "",
            label: `ITEM ${o.bars.length+1}`,
            value: 50
          }), l()) : showToast("Max 7")
        };
        h(o.bars, 1);
        document.getElementById("btnOpenAi").onclick = openAiModal;
        isHB && t.querySelectorAll("[data-bar-badge]").forEach(btn => btn.onclick = () => {
          buzz(6);
          p(o.bars, +btn.dataset.barBadge, () => { l(); });
        });
        t.querySelectorAll("[data-bl]").forEach((e => e.oninput = () => {
          o.bars[+e.dataset.bl].label = e.value, redraw(), saveState()
        }));
        t.querySelectorAll("[data-bv]").forEach((e => e.oninput = () => {
          o.bars[+e.dataset.bv].value = Number(e.value) || 0, redraw(), saveState()
        }));
      }
      else if ("kpi_deck" === a) e.textContent = `KPIs (${o.kpis.length}/3)`, t.innerHTML = n("+ Add KPI", !0) + i({
        grid: "1fr 1fr 72px 24px",
        labels: ["Metric", "Big Value", "Change", ""]
      }) + c(o.kpis.map(((e, t) => `<div class="p-2 rounded-lg flex items-center gap-1.5" style="${s}"><input data-kl="${t}" value="${esc(e.label??"")}" class="${r} text-[11px] uppercase flex-1"><input data-kv="${t}" value="${esc(e.value??"")}" class="${r} text-xs font-bold text-center flex-1" style="color:#F3DA8A;"><input data-kd="${t}" value="${esc(e.delta??"")}" class="w-16 bg-transparent text-[11px] text-right outline-none" style="color:#D4AF5A;">${d(t)}</div>`)).join("")), document.getElementById("dAdd").onclick = () => {
        o.kpis.length < 3 ? (buzz(), o.kpis.push({
          label: "METRIC",
          value: "100",
          delta: "+10%"
        }), l()) : showToast("Max 3")
      }, h(o.kpis, 1), document.getElementById("btnOpenAi").onclick = openAiModal, t.querySelectorAll("[data-kl]").forEach((e => e.oninput = () => {
        o.kpis[+e.dataset.kl].label = e.value, redraw(), saveState()
      })), t.querySelectorAll("[data-kv]").forEach((e => e.oninput = () => {
        o.kpis[+e.dataset.kv].value = e.value, redraw(), saveState()
      })), t.querySelectorAll("[data-kd]").forEach((e => e.oninput = () => {
        o.kpis[+e.dataset.kd].delta = e.value, redraw(), saveState()
      }));
      else if ("chart_trend" === a) e.textContent = `Trend Points (${o.trendLabels.length}/8)`, t.innerHTML = `<div class="grid grid-cols-2 gap-1.5 mb-2"><input id="trN1" value="${esc(o.trendName1||"SERIES A")}" placeholder="Gold line name" class="rounded-lg px-2 py-1.5 text-[11px] font-bold uppercase outline-none" style="background:#181314;border:1px solid #F3DA8A;color:#F3DA8A;"><input id="trN2" value="${esc(o.trendName2||"SERIES B")}" placeholder="Red line name" class="rounded-lg px-2 py-1.5 text-[11px] font-bold uppercase outline-none" style="background:#181314;border:1px solid #A61C28;color:#FF8E99;"></div>` + n("+ Add Point", !0) + i({
        grid: "1fr 64px 64px 24px",
        labels: ["X-Label", "Gold Line", "Red Line", ""]
      }, "Each row plots one point on both trend lines.") + c(o.trendLabels.map(((e, t) => `<div class="p-2 rounded-lg flex items-center gap-1.5" style="${s}"><input data-tl="${t}" value="${esc(e??"")}" class="${r} text-xs font-bold flex-1"><input data-t1="${t}" type="number" value="${o.trendSeries1[t]??0}" class="w-14 bg-transparent text-xs text-center tabular outline-none" style="color:#F3DA8A;"><input data-t2="${t}" type="number" value="${o.trendSeries2[t]??0}" class="w-14 bg-transparent text-xs text-center tabular outline-none" style="color:#FF7B87;">${d(t)}</div>`)).join("")), document.getElementById("dAdd").onclick = () => {
        if (o.trendLabels.length < 8) {
          buzz();
          const e = o.trendLabels.length + 1;
          o.trendLabels.push(`P${e}`), o.trendSeries1.push((o.trendSeries1[o.trendSeries1.length - 1] || 50) + 8), o.trendSeries2.push((o.trendSeries2[o.trendSeries2.length - 1] || 35) + 6), l()
        } else showToast("Max 8")
      }, t.querySelectorAll("[data-del]").forEach((e => e.onclick = () => {
        const t = +e.dataset.del;
        o.trendLabels.length <= 2 ? showToast("Min 2 points") : (buzz(10), o.trendLabels.splice(t, 1), o.trendSeries1.splice(t, 1), o.trendSeries2.splice(t, 1), l())
      })), (() => { const _n1 = document.getElementById("trN1"), _n2 = document.getElementById("trN2"); _n1 && (_n1.oninput = () => { o.trendName1 = _n1.value; redraw(); saveState(); }); _n2 && (_n2.oninput = () => { o.trendName2 = _n2.value; redraw(); saveState(); }); })(), document.getElementById("btnOpenAi").onclick = openAiModal, t.querySelectorAll("[data-tl]").forEach((e => e.oninput = () => {
        o.trendLabels[+e.dataset.tl] = e.value, redraw(), saveState()
      })), t.querySelectorAll("[data-t1]").forEach((e => e.oninput = () => {
        o.trendSeries1[+e.dataset.t1] = Number(e.value) || 0, redraw(), saveState()
      })), t.querySelectorAll("[data-t2]").forEach((e => e.oninput = () => {
        o.trendSeries2[+e.dataset.t2] = Number(e.value) || 0, redraw(), saveState()
      }));
      else if ("table_matrix" === a) e.textContent = `Table (${o.tableRows.length}/6 rows)`, t.innerHTML = n("+ Add Row", !0) + `<div class="text-[10px] mb-1" style="color:#9A9284;">Top row sets column headers; click × on any row to remove it.</div><div class="grid gap-1 mb-1" style="grid-template-columns:repeat(${o.tableCols.length},minmax(0,1fr)) 24px;">${o.tableCols.map(((e,t)=>`<input data-tc="${t}" value="${esc(e??"")}" class="rounded px-1.5 py-1 text-[10px] font-bold uppercase outline-none" style="background:#3A050B;color:#F3DA8A;">`)).join("")}<span></span></div>` + c(o.tableRows.map(((e, t) => `<div class="grid gap-1 items-center" style="grid-template-columns:repeat(${o.tableCols.length},minmax(0,1fr)) 24px;">${o.tableCols.map(((a,l)=>`<input data-tr="${t}" data-tci="${l}" value="${esc(e[l]??"")}" class="rounded px-1.5 py-1 text-[11px] outline-none" style="${s}">`)).join("")}${d(t)}</div>`)).join("")), document.getElementById("dAdd").onclick = () => {
        o.tableRows.length < 6 ? (buzz(), o.tableRows.push(o.tableCols.map(((e, t) => 0 === t ? "NEW" : "—"))), l()) : showToast("Max 6")
      }, h(o.tableRows, 1), document.getElementById("btnOpenAi").onclick = openAiModal, t.querySelectorAll("[data-tc]").forEach((e => e.oninput = () => {
        o.tableCols[+e.dataset.tc] = e.value, redraw(), saveState()
      })), t.querySelectorAll("[data-tr]").forEach((e => e.oninput = () => {
        const t = +e.dataset.tr,
          a = +e.dataset.tci;
        o.tableRows[t] || (o.tableRows[t] = []), o.tableRows[t][a] = e.value, redraw(), saveState()
      }));
      else if (DEF_CARDS[a]) {
        Array.isArray(o.cards) || (o.cards = cloneCards(a));
        const u = BADGE_LAYOUTS.has(a),
          m = {
            meme_tier: {
              max: 6,
              lbl: ["Badge", "Label"]
            },
            fin_cover: {
              max: 3,
              fixed: 1,
              lbl: ["Label", "Value"]
            },
            sci_formula: {
              max: 3,
              fixed: 1,
              lbl: ["Symbol", "Name", "Meaning"]
            },
            sci_experiment: {
              max: 6,
              lbl: ["Num", "Label", "Description"]
            },
            tech_stack: {
              max: 5,
              lbl: ["Tag", "Title", "Description"]
            },
            tech_workflow: {
              max: 4,
              lbl: ["Icon", "Stage", "Description"]
            },
            fin_budget: {
              max: 4,
              lbl: ["Bucket", "Share", "Description"]
            },
            fin_compound: {
              max: 6,
              lbl: ["Year", "Value"]
            },
            fit_workout: {
              max: 6,
              lbl: ["#", "Exercise", "Sets • Rest"]
            },
            fit_macros: {
              max: 4,
              lbl: ["Macro", "Grams", "Bar %"]
            },
            plan_abc: {
              max: 3,
              fixed: 1,
              lbl: ["Badge", "Title", "Description"]
            },
            biz_funnel: {
              max: 5,
              lbl: ["Stage", "%", "Description"]
            },
            hist_era: {
              max: 5,
              lbl: ["Year", "Title", "Description"]
            },
            travel_route: {
              max: 5,
              lbl: ["Time", "Stop", "Note"]
            },
            trv_tips: {
              max: 4,
              fixed: 1,
              lbl: ["#", "Title", "Tip"]
            },
            trend_radar: {
              max: 4,
              fixed: 1,
              lbl: ["Quadrant", "Subtitle", "Description"]
            },
            trend_velocity: {
              max: 6,
              lbl: ["Stage", "Height 1–100"]
            },
            mind_swap: {
              max: 4,
              lbl: ["Old Thought", "Reframe"]
            },
            edu_faq: {
              max: 4,
              lbl: ["Tag", "Question", "Answer"]
            },
            critic_clash: {
              max: 4,
              lbl: ["Icon", "Label", "Score 0–100"]
            },
            scorecard: {
              max: 5,
              lbl: ["Icon", "Category", "Score 0–100"]
            },
            myth_fact: {
              max: 4,
              lbl: ["Label", "Myth", "Fact"]
            },
            before_after: {
              max: 2,
              fixed: 1,
              lbl: ["Tag", "Headline", "Detail"]
            },
            recap_toc: {
              max: 6,
              lbl: ["Num", "Section", "Note"]
            },
            decision_tree: {
              max: 2,
              fixed: 1,
              lbl: ["Badge", "Path", "Detail"]
            },
            red_flags: {
              max: 5,
              lbl: ["Icon", "Warning", "Note"]
            },
            design_palette: {
              max: 4,
              fixed: 1,
              lbl: ["Hex", "Name", "Role"]
            },
            career_matrix: {
              max: 4,
              fixed: 1,
              lbl: ["Badge", "Quadrant", "Note"]
            },
            career_habitchain: {
              max: 7,
              fixed: 1,
              lbl: ["Day", "Habit", "Done 1/0"]
            }
          } [a] || {
            max: 5,
            lbl: ["Title", "Subtitle", "Note"]
          };
        e.textContent = `Cards (${o.cards.length}/${m.max})`;
        const f = u ? "Tap any gold badge on the left to pick A–Z, 1–9, Emoji, or import an Image." : "";
        t.innerHTML = (m.fixed ? "" : n("+ Add Card")) + i({
          grid: u ? "34px 1fr 24px" : "1fr 24px",
          labels: u ? ["Badge", m.lbl.slice(1).join(" / "), (m.fixed, "")] : [m.lbl.join(" / "), (m.fixed, "")]
        }, f) + c(o.cards.slice(0, m.max).map(((e, t) => {
          const isWo = "fit_workout" === a;
          const isFn = "biz_funnel" === a;
          const pts = String(e.c || "").split("•").map(z => z.trim());
          const boxV = e.d !== undefined ? (e.c || "") : (pts[0] || "");
          const restV = e.d !== undefined ? (e.d || "") : (pts[1] || "");
          const curTh = e.theme === "red" || e.theme === "yellow" ? e.theme : (t < 2 ? "red" : "yellow");
          return `<div class="p-2 rounded-lg flex items-center gap-2" style="${s}">${u?S(e,t):""}<div class="flex-1 space-y-1 min-w-0"><div class="flex gap-1.5">${u?"":`<input data-ca="${t}" value="${esc(e.a??"")}" placeholder="${m.lbl[0]}" class="${r} text-[11px] font-bold uppercase ${2===m.lbl.length?"flex-1":"w-20"}" style="color:#F3DA8A;">`}<input data-cb="${t}" value="${esc(e.b??"")}" placeholder="${m.lbl[1]}" class="${r} text-xs font-bold flex-1"></div>${isWo?`<div class="grid grid-cols-2 gap-1.5"><input data-cwbox="${t}" value="${esc(boxV)}" placeholder="Box (e.g. 4×10)" class="${r} text-[11px]" style="color:#F3DA8A;"><input data-cwrest="${t}" value="${esc(restV)}" placeholder="Rest (e.g. 90s)" class="${r} text-[11px]" style="color:#D9C598;"></div>`:(m.lbl[2]?`<input data-cc="${t}" value="${esc(e.c??"")}" placeholder="${m.lbl[2]}" class="${r} text-[11px]" style="color:#9A9284;">`:"")}${isFn?`<div class="flex gap-1 pt-0.5"><button type="button" data-fth="${t}" data-th="red" class="flex-1 py-1 rounded text-[10px] font-bold uppercase" style="background:${curTh==="red"?"rgba(255,94,108,0.28)":"rgba(255,255,255,0.04)"};border:1px solid ${curTh==="red"?"#FF5E6C":"rgba(255,255,255,0.1)"};color:#FF8E99;">Red</button><button type="button" data-fth="${t}" data-th="yellow" class="flex-1 py-1 rounded text-[10px] font-bold uppercase" style="background:${curTh==="yellow"?"rgba(243,218,138,0.24)":"rgba(255,255,255,0.04)"};border:1px solid ${curTh==="yellow"?"#F3DA8A":"rgba(255,255,255,0.1)"};color:#F3DA8A;">Yellow</button></div>`:""}</div>${m.fixed?"":d(t)}</div>`;
        })).join("")),
        t.querySelectorAll("[data-cwbox]").forEach(el => el.oninput = () => { const c = o.cards[+el.dataset.cwbox]; if (c.d === undefined) { const p = String(c.c||"").split("•").map(z=>z.trim()); c.d = p[1] || ""; } c.c = el.value; redraw(); saveState(); }),
        t.querySelectorAll("[data-cwrest]").forEach(el => el.oninput = () => { const c = o.cards[+el.dataset.cwrest]; if (c.d === undefined) { const p = String(c.c||"").split("•").map(z=>z.trim()); c.c = p[0] || ""; } c.d = el.value; redraw(); saveState(); }),
        t.querySelectorAll("[data-fth]").forEach(btn => btn.onclick = () => { o.cards[+btn.dataset.fth].theme = btn.dataset.th; l(); }),
        m.fixed || (document.getElementById("dAdd").onclick = () => {
          o.cards.length < m.max ? (buzz(), o.cards.push({
            a: u ? String(o.cards.length + 1) : `0${o.cards.length+1}`,
            b: "NEW ITEM",
            c: m.lbl[2] ? "Short note" : ""
          }), l()) : showToast(`Max ${m.max}`)
        }, h(o.cards, 1)), t.querySelectorAll("[data-badge-idx]").forEach((e => e.onclick = () => {
          buzz(6), p(o.cards, +e.dataset.badgeIdx, (() => renderContextDock()))
        })), t.querySelectorAll("[data-ca]").forEach((e => e.oninput = () => {
          o.cards[+e.dataset.ca].a = e.value, redraw(), saveState()
        })), t.querySelectorAll("[data-cb]").forEach((e => e.oninput = () => {
          o.cards[+e.dataset.cb].b = e.value, redraw(), saveState()
        })), t.querySelectorAll("[data-cc]").forEach((e => e.oninput = () => {
          o.cards[+e.dataset.cc].c = e.value, redraw(), saveState()
        }))
      } else e.textContent = "Data", t.innerHTML = '<button id="btnOpenAi" type="button" class="w-full py-2 rounded-lg text-xs font-bold uppercase" style="background:#171314;border:1px solid #B5944E;color:#F3DA8A;">Edit via JSON</button>', document.getElementById("btnOpenAi").onclick = openAiModal

      if (GRAPH_LAYOUTS.has(a)) {
        const gBox = document.createElement("div");
        gBox.className = "space-y-2 pt-2 mt-2 border-t";
        gBox.style.borderColor = "rgba(181,148,78,0.25)";
        const gGuide = getGraphGuide(a);
        const shOn = o.graphShadow !== false;
        gBox.innerHTML = `
          <div class="flex gap-1.5">
            <button id="btnGraphShadow" type="button" class="flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold uppercase" style="background:${shOn?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.05)"};border:1px solid ${shOn?"#F3DA8A":"rgba(181,148,78,0.26)"};color:${shOn?"#F3DA8A":"#9A9284"};">Graph Shadow: ${shOn?"ON":"OFF"}</button>
            <button id="btnCopyGuide" type="button" class="flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold uppercase" style="background:#1A1516;border:1px solid #B5944E;color:#F3DA8A;">Copy Controls</button>
          </div>
          <div class="mt-2 pt-2 space-y-1.5" style="border-top:1px solid rgba(181,148,78,0.2);">
            <div class="col-hdr">Flexible Graph Scale (chartCfg)</div>
            <div class="grid grid-cols-3 gap-1.5">
              <select id="ccScale" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#F3DA8A;">
                <option value="auto" ${getChartCfg(o).scaleMode==="auto"?"selected":""}>Auto</option>
                <option value="custom" ${getChartCfg(o).scaleMode==="custom"?"selected":""}>Custom</option>
                <option value="percent" ${getChartCfg(o).scaleMode==="percent"?"selected":""}>100%</option>
              </select>
              <input id="ccMin" type="number" step="any" value="${getChartCfg(o).min}" placeholder="Min" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
              <input id="ccMax" type="number" step="any" value="${getChartCfg(o).max}" placeholder="Max" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
            </div>
            <div class="grid grid-cols-3 gap-1.5">
              <input id="ccPrefix" type="text" value="${esc(getChartCfg(o).prefix)}" placeholder="Prefix $" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
              <input id="ccSuffix" type="text" value="${esc(getChartCfg(o).suffix)}" placeholder="Suffix /10" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
              <input id="ccDec" type="number" min="0" max="3" value="${getChartCfg(o).decimals}" placeholder="Dec" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
            </div>
            <div class="flex gap-1.5">
              <button id="btnCcPct" type="button" class="flex-1 py-1 px-2 rounded-lg text-[10px] font-bold" style="background:${getChartCfg(o).showPercent?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.05)"};border:1px solid ${getChartCfg(o).showPercent?"#F3DA8A":"rgba(181,148,78,0.26)"};color:${getChartCfg(o).showPercent?"#F3DA8A":"#9A9284"};">% : ${getChartCfg(o).showPercent?"ON":"OFF"}</button>
              <button id="btnCcVal" type="button" class="flex-1 py-1 px-2 rounded-lg text-[10px] font-bold" style="background:${getChartCfg(o).showValue?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.05)"};border:1px solid ${getChartCfg(o).showValue?"#F3DA8A":"rgba(181,148,78,0.26)"};color:${getChartCfg(o).showValue?"#F3DA8A":"#9A9284"};">Val: ${getChartCfg(o).showValue?"ON":"OFF"}</button>
              <button id="btnCcGrid" type="button" class="flex-1 py-1 px-2 rounded-lg text-[10px] font-bold" style="background:${getChartCfg(o).showGrid?"rgba(122,13,24,0.85)":"rgba(255,255,255,0.05)"};border:1px solid ${getChartCfg(o).showGrid?"#F3DA8A":"rgba(181,148,78,0.26)"};color:${getChartCfg(o).showGrid?"#F3DA8A":"#9A9284"};">Grid: ${getChartCfg(o).showGrid?"ON":"OFF"}</button>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <select id="ccCenter" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#F3DA8A;">
                <option value="percent" ${getChartCfg(o).centerMode==="percent"?"selected":""}>Donut: 100%</option>
                <option value="sum" ${getChartCfg(o).centerMode==="sum"?"selected":""}>Donut: Sum</option>
                <option value="custom" ${getChartCfg(o).centerMode==="custom"?"selected":""}>Donut: Custom</option>
                <option value="none" ${getChartCfg(o).centerMode==="none"?"selected":""}>Donut: Hidden</option>
              </select>
              <input id="ccCenterTxt" type="text" value="${esc(getChartCfg(o).centerText)}" placeholder="Center text" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
            </div>
          </div>
          <div class="graph-ctrl-box">
            <div class="col-hdr mb-1">Graph Controls (Copy-Paste)</div>
            <pre class="copy-guide-pre">${esc(gGuide)}</pre>
          </div>`;
        t.appendChild(gBox);
        const setCc = (patch, reRenderDock) => {
          o.chartCfg = Object.assign(getChartCfg(o), patch);
          if (reRenderDock) renderContextDock();
          redraw(); saveState(!0);
        };
        document.getElementById("ccScale").onchange = ev => setCc({ scaleMode: ev.target.value }, !1);
        document.getElementById("ccMin").oninput = ev => setCc({ min: parseFloat(ev.target.value) || 0 }, !1);
        document.getElementById("ccMax").oninput = ev => setCc({ max: Math.max(0.001, parseFloat(ev.target.value) || 100) }, !1);
        document.getElementById("ccPrefix").oninput = ev => setCc({ prefix: ev.target.value }, !1);
        document.getElementById("ccSuffix").oninput = ev => setCc({ suffix: ev.target.value }, !1);
        document.getElementById("ccDec").oninput = ev => setCc({ decimals: Math.max(0, Math.min(3, parseInt(ev.target.value, 10) || 0)) }, !1);
        document.getElementById("ccCenter").onchange = ev => setCc({ centerMode: ev.target.value }, !1);
        document.getElementById("ccCenterTxt").oninput = ev => setCc({ centerText: ev.target.value }, !1);
        document.getElementById("btnCcPct").onclick = () => { buzz(6); setCc({ showPercent: !getChartCfg(o).showPercent }, !0); };
        document.getElementById("btnCcVal").onclick = () => { buzz(6); setCc({ showValue: !getChartCfg(o).showValue }, !0); };
        document.getElementById("btnCcGrid").onclick = () => { buzz(6); setCc({ showGrid: !getChartCfg(o).showGrid }, !0); };
        document.getElementById("btnGraphShadow").onclick = () => { buzz(6); o.graphShadow = !(o.graphShadow !== false); renderContextDock(); redraw(); saveState(!0); };
        document.getElementById("btnCopyGuide").onclick = () => { buzz(6); copyTextSafe(gGuide, "Controls guide copied!"); };
      }
    }
    // === SELECTED ITEM MOTION (Properties panel ONLY — no floating button!) ===
    (() => {
      const mKey = "slot" === l.type ? `slot_${l.slotIndex ?? 0}` : String(l.type || "");
      if (!mKey) return;
      if (!o.itemMotion || typeof o.itemMotion !== "object") o.itemMotion = {};
      const curM = Object.assign({ enabled: false, effect: "slot" === l.type ? "ken_burns_in" : "slide_up", delay: 0, duration: "slot" === l.type ? 4 : 0.9, intensity: 10 }, o.itemMotion[mKey] || {});
      const mBox = document.createElement("div");
      mBox.className = "p-2.5 rounded-xl space-y-2 mt-2";
      mBox.style.background = "#120D0E";
      mBox.style.border = "1px solid rgba(181,148,78,0.28)";
      mBox.innerHTML = `
        <div class="flex items-center justify-between">
          <div class="col-hdr">Item Motion — ${esc(mKey.toUpperCase())}</div>
          <button id="btnImToggle" type="button" class="py-1 px-2.5 rounded-lg text-[10px] font-bold uppercase" style="background:${curM.enabled?"rgba(122,13,24,0.9)":"rgba(255,255,255,0.06)"};border:1px solid ${curM.enabled?"#F3DA8A":"rgba(181,148,78,0.3)"};color:${curM.enabled?"#F3DA8A":"#9A9284"};">${curM.enabled?"ON":"OFF"}</button>
        </div>
        <div class="text-[9px]" style="color:#9A9284;">Only this selected item moves. Everything else stays fixed.</div>
        <div class="grid grid-cols-2 gap-1.5">
          <select id="imEffect" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#F3DA8A;">
            <option value="fade_in" ${curM.effect==="fade_in"?"selected":""}>Fade In</option>
            <option value="slide_up" ${curM.effect==="slide_up"?"selected":""}>Slide Up</option>
            <option value="slide_left" ${curM.effect==="slide_left"?"selected":""}>Slide Left</option>
            <option value="zoom_in" ${curM.effect==="zoom_in"?"selected":""}>Zoom In</option>
            <option value="ken_burns_in" ${curM.effect==="ken_burns_in"?"selected":""}>Ken Burns In</option>
            <option value="ken_burns_out" ${curM.effect==="ken_burns_out"?"selected":""}>Ken Burns Out</option>
            <option value="pan_left" ${curM.effect==="pan_left"?"selected":""}>Pan Left</option>
            <option value="pan_right" ${curM.effect==="pan_right"?"selected":""}>Pan Right</option>
            <option value="float" ${curM.effect==="float"?"selected":""}>Float</option>
          </select>
          <input id="imDelay" type="number" step="0.1" min="0" max="10" value="${curM.delay}" title="Delay (sec)" placeholder="Delay s" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
        </div>
        <div class="grid grid-cols-2 gap-1.5">
          <input id="imDur" type="number" step="0.1" min="0.2" max="20" value="${curM.duration}" title="Duration (sec)" placeholder="Duration s" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
          <input id="imInt" type="number" step="1" min="0" max="30" value="${curM.intensity}" title="Intensity" placeholder="Intensity" class="rounded-lg px-2 py-1 text-[10px]" style="background:#1A1516;border:1px solid rgba(181,148,78,0.35);color:#FFF8EA;" />
        </div>
        <div class="flex gap-1.5">
          <button id="btnImPlay" type="button" class="flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold uppercase" style="background:#1A1516;border:1px solid #B5944E;color:#F3DA8A;">▶ Preview</button>
          <button id="btnImExport" type="button" class="flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold uppercase" style="background:linear-gradient(135deg,#D4AF5A,#8C661F);color:#140B0C;">⬇ Export Video</button>
        </div>
        <div id="imStatus" class="text-[9px] font-semibold" style="color:#F3DA8A;"></div>`;
      t.appendChild(mBox);
      const saveM = (patch, reDock) => {
        if (!o.itemMotion || typeof o.itemMotion !== "object") o.itemMotion = {};
        o.itemMotion[mKey] = Object.assign(curM, patch);
        saveState(!0);
        if (reDock) renderContextDock();
        if (!window._imPlaying) redraw();
      };
      document.getElementById("btnImToggle").onclick = () => { buzz(6); saveM({ enabled: !curM.enabled }, !0); };
      document.getElementById("imEffect").onchange = ev => saveM({ effect: ev.target.value, enabled: true }, !0);
      document.getElementById("imDelay").oninput = ev => saveM({ delay: Math.max(0, parseFloat(ev.target.value) || 0) }, !1);
      document.getElementById("imDur").oninput = ev => saveM({ duration: Math.max(0.2, parseFloat(ev.target.value) || 0.9) }, !1);
      document.getElementById("imInt").oninput = ev => saveM({ intensity: Math.max(0, Math.min(30, parseFloat(ev.target.value) || 0)) }, !1);
      document.getElementById("btnImPlay").onclick = () => { if (typeof window._toggleItemMotionPreview === "function") window._toggleItemMotionPreview(); };
      document.getElementById("btnImExport").onclick = () => { if (typeof window._exportItemMotionVideo === "function") window._exportItemMotionVideo(document.getElementById("imStatus")); };
    })();
  } else {
    e.textContent = "Tap any item on the slide to edit", a.classList.add("hidden");
    const l = getTpl();
    t.innerHTML = '<p class="text-xs" style="color:#9A9284;">Tap any <strong style="color:#F2EFE9;">image frame</strong>, <strong style="color:#F2EFE9;">headline</strong>, <strong style="color:#F2EFE9;">small text</strong>, <strong style="color:#F2EFE9;">badge</strong>, <strong style="color:#F2EFE9;">progress bar</strong>, or <strong style="color:#F2EFE9;">graph/card</strong> on the preview above.</p>';
  }
}
const ptrs = new Map;
let dragStart = null,
  lastDist = null,
  moved = !1;
const toCanvas = (e, t) => {
    const a = previewCanvas.getBoundingClientRect();
    return {
      x: (e - a.left) / a.width * W,
      y: (t - a.top) / a.height * H
    }
  },
  stageWrapEl = document.getElementById("stageWrap");
let swStart = null,
  swLock = !1,
  swBusy = !1;

function animateSeq(e) {
  swBusy || (swBusy = !0, stageWrapEl.style.transform = `translateX(${e>0?-34:34}px) scale(0.97)`, stageWrapEl.style.opacity = "0.35", setTimeout((() => {
    stepSeq(e), stageWrapEl.classList.add("swiping"), stageWrapEl.style.transform = `translateX(${e>0?28:-28}px) scale(0.985)`, requestAnimationFrame((() => {
      stageWrapEl.classList.remove("swiping"), stageWrapEl.style.transform = "", stageWrapEl.style.opacity = "1", setTimeout((() => {
        swBusy = !1
      }), 180)
    }))
  }), 130))
}

function openAiModal() {
  const e = state.d, lay = getTpl().layout;
  const gb = document.getElementById("aiGuideBox");
  if (gb) gb.value = getGraphGuide(lay);
  document.getElementById("aiPromptBox").value = `Return ONLY valid JSON matching:\n${JSON.stringify({headline:e.headline,subheadline:e.subheadline,kpis:e.kpis,bars:e.bars,tableCols:e.tableCols,tableRows:e.tableRows,listItems:e.listItems,cards:e.cards,trendName1:e.trendName1,trendName2:e.trendName2,trendLabels:e.trendLabels,trendSeries1:e.trendSeries1,trendSeries2:e.trendSeries2},null,2)}`, document.getElementById("aiJsonInput").value = "", openModal("aiModal")
}
previewCanvas.addEventListener("pointerdown", (e => {
  previewCanvas.setPointerCapture(e.pointerId);
  const t = toCanvas(e.clientX, e.clientY);
  if (ptrs.set(e.pointerId, t), moved = !1, 1 === ptrs.size) {
    swStart = {
      x: e.clientX,
      y: e.clientY,
      t: Date.now(),
      dx: 0
    }, swLock = !1;
    let a = null;
    for (let e = HIT_REGIONS.length - 1; e >= 0; e--) {
      const l = HIT_REGIONS[e];
      if (t.x >= l.x && t.x <= l.x + l.w && t.y >= l.y && t.y <= l.y + l.h) {
        a = l;
        break
      }
    }
    if (a) {
      if (state.selected = {
          type: a.type,
          idx: a.idx
        }, "slot" === a.type) {
        const e = !(!state.selected || "slot" !== state.selected.type || state.activeSlot !== a.idx);
        state.activeSlot = a.idx;
        const l = state.d.slots[state.activeSlot];
        dragStart = l && l.img && !l.locked ? {
          px: t.x,
          py: t.y,
          sx: l.x,
          sy: l.y,
          armed: !1
        } : null, buzz(6)
      } else dragStart = null;
      renderContextDock(), redraw()
    } else state.selected = null, dragStart = null, renderContextDock(), redraw()
  } else if (2 === ptrs.size) {
    swStart = null;
    const [e, t] = Array.from(ptrs.values());
    lastDist = Math.hypot(e.x - t.x, e.y - t.y)
  }
})), previewCanvas.addEventListener("pointermove", (e => {
  if (!ptrs.has(e.pointerId)) return;
  const t = toCanvas(e.clientX, e.clientY);
  ptrs.set(e.pointerId, t);
  const a = state.selected && "slot" === state.selected.type ? state.d.slots[state.activeSlot] : null;
  if (2 === ptrs.size && a && a.img) {
    const [e, t] = Array.from(ptrs.values()), l = Math.hypot(e.x - t.x, e.y - t.y);
    if (lastDist && l > 8) {
      a.zoom = Math.max(.5, Math.min(4, a.zoom * (l / lastDist)));
      const e = document.getElementById("slZ");
      e && (e.value = a.zoom, document.getElementById("vZ").textContent = `${Math.round(100*a.zoom)}%`), redraw()
    }
    return lastDist = l, void(moved = !0)
  }
  if (1 === ptrs.size && dragStart && a && a.img && !a.locked) {
    const e = t.x - dragStart.px,
      l = t.y - dragStart.py;
    if (!dragStart.armed) {
      if (Math.hypot(e, l) < 14) return;
      dragStart.armed = !0
    }
    moved = !0, a.x = Math.max(-450, Math.min(450, dragStart.sx + e)), a.y = Math.max(-450, Math.min(450, dragStart.sy + l));
    const o = document.getElementById("slX");
    o && (o.value = a.x, document.getElementById("vX").textContent = Math.round(a.x));
    const r = document.getElementById("slY");
    return r && (r.value = a.y, document.getElementById("vY").textContent = Math.round(a.y)), void redraw()
  }
  if (1 === ptrs.size && swStart && !dragStart) {
    const t = e.clientX - swStart.x,
      a = e.clientY - swStart.y;
    !swLock && Math.abs(t) > 12 && Math.abs(t) > 1.25 * Math.abs(a) && (swLock = !0, stageWrapEl.classList.add("swiping")), swLock && (swStart.dx = t, moved = !0, stageWrapEl.style.transform = `translateX(${.28*t}px) scale(0.985)`, stageWrapEl.style.opacity = String(Math.max(.68, 1 - Math.abs(t) / 460)))
  }
})), previewCanvas.addEventListener("pointerup", (e => {
  if (ptrs.delete(e.pointerId), ptrs.size < 2 && (lastDist = null), swLock && swStart) {
    const e = swStart.dx,
      t = Math.abs(e) / Math.max(1, Date.now() - swStart.t);
    return stageWrapEl.classList.remove("swiping"), Math.abs(e) > 70 || t > .45 && Math.abs(e) > 32 ? animateSeq(e < 0 ? 1 : -1) : (stageWrapEl.style.transform = "", stageWrapEl.style.opacity = "1"), swStart = null, swLock = !1, void(dragStart = null)
  }
  swStart = null, swLock = !1, moved || !state.selected || "slot" !== state.selected.type || state.d.slots[state.activeSlot].img || document.getElementById("hiddenFile").click(), 0 === ptrs.size && (dragStart = null, moved && saveState())
})), previewCanvas.addEventListener("pointercancel", (e => {
  ptrs.delete(e.pointerId), dragStart = null, lastDist = null, swStart = null, swLock = !1, stageWrapEl.classList.remove("swiping"), stageWrapEl.style.transform = "", stageWrapEl.style.opacity = "1"
})), document.getElementById("hiddenFile").addEventListener("change", (e => {
  const t = e.target.files && e.target.files[0];
  if (!t) return;
  const a = URL.createObjectURL(t),
    l = new Image;
  l.onload = () => {
    try {
      const e = 1400,
        t = Math.min(1, e / Math.max(l.naturalWidth || 1, l.naturalHeight || 1)),
        o = Math.max(1, Math.round((l.naturalWidth || 1) * t)),
        r = Math.max(1, Math.round((l.naturalHeight || 1) * t)),
        s = document.createElement("canvas");
      s.width = o, s.height = r, s.getContext("2d").drawImage(l, 0, 0, o, r), URL.revokeObjectURL(a);
      const i = new Image;
      i.onload = () => {
        state.d.slots[state.activeSlot] = {
          ...mkSlot(),
          img: i,
          redTint: state.d.slots[state.activeSlot].redTint || 0
        }, renderContextDock(), redraw(), saveState(!0), showToast("Photo added — use Crop or drag!")
      }, i.src = s.toDataURL("image/jpeg", .9)
    } catch (e) {
      URL.revokeObjectURL(a), showToast("Could not load photo")
    }
  }, l.onerror = () => {
    URL.revokeObjectURL(a), showToast("Invalid image file")
  }, l.src = a, e.target.value = ""
})), document.getElementById("btnFloatLock").onclick = () => {
  const e = state.d.slots[state.activeSlot];
  e && (e.locked = !e.locked, buzz(8), redraw(), showToast(e.locked ? "Photo locked — safe from bumps" : "Photo unlocked — drag to move"))
}, document.getElementById("hiddenBadgeFile").addEventListener("change", (e => {
  const t = e.target.files && e.target.files[0],
    a = window._badgeTarget;
  if (!t || !a) return void(e.target.value = "");
  const l = new FileReader;
  l.onload = () => {
    const e = new Image;
    e.onload = () => {
      const sz = a.size || 128;
      const t = document.createElement("canvas");
      t.width = sz, t.height = sz;
      const l = t.getContext("2d"),
        o = Math.max(sz / e.width, sz / e.height);
      l.drawImage(e, (sz - e.width * o) / 2, (sz - e.height * o) / 2, e.width * o, e.height * o), a.arr[a.i].img = t.toDataURL("image/webp", .84), redraw(), saveState(!0), a.done(), showToast("Image added!")
    }, e.src = l.result
  }, l.readAsDataURL(t), e.target.value = ""
})), document.getElementById("btnFloatDel").onclick = () => {
  state.d.slots[state.activeSlot] = mkSlot(), renderContextDock(), redraw(), saveState(!0), showToast("Photo deleted")
}, document.getElementById("btnFloatFit").onclick = () => {
  const e = state.d.slots[state.activeSlot]; if (!e) return;
  e.zoom = 1, e.x = 0, e.y = 0, e.cropL = 0, e.cropR = 0, e.cropT = 0, e.cropB = 0, renderContextDock(), redraw(), saveState(!0), showToast("Reset to fit frame")
}, document.getElementById("btnCloseAi").onclick = document.getElementById("btnCloseAi2").onclick = () => dismissModal("aiModal"), (document.getElementById("btnCopyModalGuide") && (document.getElementById("btnCopyModalGuide").onclick = () => copyTextSafe(document.getElementById("aiGuideBox").value, "Controls guide copied!"))), document.getElementById("btnCopyAiPrompt").onclick = () => copyTextSafe(document.getElementById("aiPromptBox").value, "AI prompt copied!"), document.getElementById("btnLoadCurrentJson").onclick = () => {
  const e = state.d;
  document.getElementById("aiJsonInput").value = JSON.stringify({
    headline: e.headline,
    subheadline: e.subheadline,
    kpis: e.kpis,
    bars: e.bars,
    tableCols: e.tableCols,
    tableRows: e.tableRows,
    listItems: e.listItems,
    cards: e.cards,
    trendLabels: e.trendLabels,
    trendSeries1: e.trendSeries1,
    trendSeries2: e.trendSeries2
  }, null, 2)
}, document.getElementById("btnApplyJson").onclick = () => {
  try {
    const _raw = JSON.parse(document.getElementById("aiJsonInput").value.replace(/```json|```/g, "").trim());
    const e = window.HZFPermissions ? window.HZFPermissions.sanitizeAIObject(_raw) : {};
    Object.keys(e).forEach((t => {
      void 0 !== state.d[t] && (state.d[t] = e[t])
    })), dismissModal("aiModal"), redraw(), saveState(!0), showToast("Updated safely!")
  } catch {
    showToast("Invalid JSON")
  }
};
let pvId = null;

function openPreview(e) {
  pvId = e;
  const t = getTpl(e);
  document.getElementById("pvModalTitle").textContent = t.name, document.getElementById("pvModalSub").textContent = t.best, renderTemplate(document.getElementById("pvModalCanvas").getContext("2d"), t, state.d, !0, !0), openModal("previewModal")
}

function openTpl(e, t) {
  t && (state.seqScope = t);
  const a = state.tplId !== e;
  a && clearSlots(), state.tplId = e;
  const l = getTpl(e),
    o = DEF_META[l.layout] || {};
  l.niche && (state.niche = l.niche), l.sec && (state.section = l.sec), state.d.headline = l.defH, state.d.subheadline = l.defS, l.badge && (state.d.badge = l.badge), state.d.lbl1 = l.lbl1 || o.lbl1 || "SIDE A", state.d.lbl2 = l.lbl2 || o.lbl2 || "SIDE B", state.d.t1 = l.t1 || o.t1 || "OPTION A", state.d.t2 = l.t2 || o.t2 || "OPTION B", state.d.quote = l.quote || o.quote || "Cinema is what is in the frame and what is left out.", state.d.meta = void 0 !== l.meta ? l.meta : void 0 !== o.meta ? o.meta : "", a && (state.d.cards = cloneCards(l.layout), state.d.frameShape = "curtain_single" === l.layout ? "full" : "wide", state.d.framePos = "bottom", state.d.frameScale = 100), state.activeSlot = 0, setView("editor")
}
async function exportHD() {
  showToast("Exporting 1080×1350 PNG...");
  try {
    document.fonts && await document.fonts.ready
  } catch {}
  const e = document.createElement("canvas");
  e.width = W, e.height = H;
  const t = "outro" === state.section && "movies" === state.niche ? {
    sec: "outro",
    layout: "outro"
  } : getTpl();
  renderTemplate(e.getContext("2d"), t, state.d, !1, !0), e.toBlob((e => {
    if (!e) return showToast("Export failed");
    const t = URL.createObjectURL(e),
      a = document.createElement("a");
    a.href = t, a.download = `HZF_${state.niche}_${state.section}_1080x1350.png`, document.body.appendChild(a), a.click(), document.body.removeChild(a), setTimeout((() => URL.revokeObjectURL(t)), 1500), showToast("Saved 1080×1350 PNG!")
  }), "image/png", 1)
}
document.getElementById("btnClosePv").onclick = () => dismissModal("previewModal"), document.getElementById("btnUsePvTpl").onclick = () => {
  if (!pvId) return; closeModals(), openTpl(pvId)
}, document.getElementById("btnLogo").onclick = () => {
  "home" !== state.view && setView("home")
}, document.getElementById("btnBack").onclick = goBack, document.getElementById("ctxClear").onclick = () => {
  state.selected = null, renderContextDock(), redraw()
}, document.getElementById("btnExportTop").onclick = exportHD, document.getElementById("btnExportMain").onclick = exportHD, document.getElementById("btnSeqPrev").onclick = () => animateSeq(-1), document.getElementById("btnSeqNext").onclick = () => animateSeq(1), document.getElementById("homeTabs").addEventListener("click", (e => {
  const t = e.target.closest(".htab-btn");
  t && (state.homeTab = t.dataset.htab, renderHome(), saveState(!0))
})), (() => {
  const e = document.getElementById("numRail"),
    t = document.getElementById("numThumb"),
    a = document.getElementById("numBubble");
  if (!e || !t || !a) return;
  let l = !1,
    o = 0,
    r = null;
  const s = () => {
    if (e.classList.contains("hidden") || l) return;
    const a = Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
      o = Math.max(0, Math.min(1, window.scrollY / a)),
      r = e.clientHeight || Math.max(120, .76 * window.innerHeight),
      s = t.offsetHeight || 44;
    t.style.top = `${Math.round(o*Math.max(0,r-s))}px`
  };
  window._syncNumThumb = s, window.addEventListener("scroll", (() => {
    "home" === state.view && "sequence" === state.homeTab && (s(), e.classList.contains("hidden") || (e.classList.add("rail-on"), clearTimeout(r), l || (r = setTimeout((() => e.classList.remove("rail-on")), 1100))))
  }), {
    passive: !0
  });
  const i = l => {
    const r = e.getBoundingClientRect(),
      s = Math.max(0, Math.min(1, (l - r.top) / Math.max(1, r.height))),
      i = t.offsetHeight || 52;
    t.style.top = `${Math.round(s*Math.max(0,r.height-i))}px`;
    const n = Array.from(document.querySelectorAll("#homeBody [data-seq-num]"));
    if (!n.length) return;
    const d = Math.min(n.length - 1, Math.round(s * (n.length - 1))),
      c = n[d],
      S = Number(c.dataset.seqNum) || d + 1;
    a.textContent = String(S).padStart(2, "0"), a.style.top = `${Math.max(54,Math.min(window.innerHeight-54,l))}px`, a.classList.add("show"), S !== o && (o = S, c.scrollIntoView({
      block: "center",
      behavior: "auto"
    }))
  };
  e.addEventListener("pointerdown", (t => {
    l = !0, clearTimeout(r), e.classList.add("rail-on", "dragging"), e.setPointerCapture(t.pointerId), i(t.clientY)
  })), e.addEventListener("pointermove", (e => {
    l && i(e.clientY)
  }));
  const n = () => {
    l = !1, o = 0, e.classList.remove("dragging"), a.classList.remove("show"), r = setTimeout((() => e.classList.remove("rail-on")), 900)
  };
  e.addEventListener("pointerup", n), e.addEventListener("pointercancel", n)
})(), document.getElementById("homeSearch").addEventListener("input", (e => {
  state.search = e.target.value, renderHome(), saveState()
})), document.getElementById("homeBody").addEventListener("click", (e => {
  const t = e.target.closest("[data-group]");
  if (t) {
    const e = t.dataset.group;
    return state.openGroups[e] = !(void 0 !== state.openGroups[e] ? state.openGroups[e] : "Intros & Hooks" === e), renderHome(), void saveState(!0)
  }
  const a = e.target.closest("[data-preview]");
  if (a) return e.stopPropagation(), void openPreview(a.dataset.preview);
  const l = e.target.closest("[data-open-tpl]");
  l && openTpl(l.dataset.openTpl, "all")
})), document.getElementById("nicheGrid").addEventListener("click", (e => {
  const t = e.target.closest("[data-niche]");
  t && (state.niche = t.dataset.niche, state.cat = "All", state.search = "", setView("pick"))
})), document.querySelectorAll("[data-pick]").forEach((e => e.onclick = () => {
  state.section = e.dataset.pick, state.cat = "All", state.search = "", setView("library")
})), document.getElementById("libModeToggle").addEventListener("click", (e => {
  const t = e.target.closest(".tmode-btn");
  t && (state.tplMode = t.dataset.tmode, renderLibrary(), saveState(!0))
})), document.getElementById("libSearch").addEventListener("input", (e => {
  state.search = e.target.value, renderLibrary(), saveState()
})), document.getElementById("libCatChips").addEventListener("click", (e => {
  const t = e.target.closest("[data-cat]");
  t && (state.cat = t.dataset.cat, renderLibrary(), saveState(!0))
})), document.getElementById("libBody").addEventListener("click", (e => {
  const t = e.target.closest("[data-group]");
  if (t) {
    const e = t.dataset.group;
    return state.openGroups[e] = !(void 0 !== state.openGroups[e] ? state.openGroups[e] : "Intros & Hooks" === e), renderLibrary(), void saveState(!0)
  }
  const a = e.target.closest("[data-preview]");
  if (a) return e.stopPropagation(), void openPreview(a.dataset.preview);
  const l = e.target.closest("[data-open-outro]");
  if (l) {
    state.outroIcon = l.dataset.openOutro;
    const e = OUTRO_ICONS.find((e => e.id === state.outroIcon));
    return e && (state.d.headline = e.defH, state.d.subheadline = e.defS), void setView("editor")
  }
  const o = e.target.closest("[data-open-tpl]");
  o && openTpl(o.dataset.openTpl, "niche")
})), ["previewModal", "aiModal"].forEach((e => {
  document.getElementById(e).addEventListener("click", (t => {
    t.target.id === e && dismissModal(e)
  }))
})), document.addEventListener("keydown", (e => {
  const t = e.target && e.target.tagName || "";
  if ("editor" === state.view && !["INPUT", "TEXTAREA"].includes(t) && ("ArrowLeft" === e.key || "ArrowRight" === e.key)) return void animateSeq("ArrowRight" === e.key ? 1 : -1);
  if ("Escape" !== e.key) return;
  const a = !document.getElementById("previewModal").classList.contains("hidden"),
    l = !document.getElementById("aiModal").classList.contains("hidden");
  a ? dismissModal("previewModal") : l ? dismissModal("aiModal") : state.selected && (state.selected = null, renderContextDock(), redraw())
})), window.addEventListener("popstate", (e => {
  const t = e.state;
  if (closeModals(), t && t.hzf) t.niche && (state.niche = t.niche), t.section && (state.section = t.section), t.tplId && (state.tplId = t.tplId), setView(t.view || "home", {
    push: !1,
    replace: !1
  }), t.modal && document.getElementById(t.modal).classList.remove("hidden");
  else {
    const e = location.hash.replace("#", "");
    ["home", "pick", "library", "editor"].includes(e) ? setView(e, {
      push: !1,
      replace: !1
    }) : setView("home", {
      push: !1,
      replace: !1
    })
  }
})), window.addEventListener("pagehide", (() => {
  clearSlots(), saveState(!0)
})), document.addEventListener("visibilitychange", (() => {
  "hidden" === document.visibilityState && saveState(!0)
})), restoreState();
const _hashV = location.hash.replace("#", "");
["home", "pick", "library", "editor"].includes(_hashV) && (state.view = _hashV), setView(state.view, {
  push: !1,
  replace: !0
}), loadAssets((() => {
  ("home" === state.view || "library" === state.view) && paintMiniPreviews(!0), "editor" === state.view && redraw(), document.fonts && document.fonts.ready.then((() => {
    "library" === state.view && paintMiniPreviews(!0), "editor" === state.view && redraw()
  }))
}));
