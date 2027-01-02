const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const permissions = require("../js/ai/permissions.js");
const motion = require("../js/motion/engine.js");

test("AI cannot overwrite photos, photo geometry, frame settings or protected brand assets", () => {
  const result = permissions.sanitizeAIObject({
    headline: "New headline",
    showMastheadImg: false,
    frameScale: 150,
    counterBtn: { a: "★", img: "data:image/png;base64,abc" },
    photo: "https://example.com/p.jpg",
    PHOTO_URL: "https://example.com/other.jpg",
    photo_zoom: 2,
    imagePan: 12,
    brandPalette: ["#000", "#fff"],
    slots: [{ img: "data:image/png;base64,abc", zoom: 4, x: 20, y: 30, redTint: 80 }],
    nested: { cropLeft: 20, textScale: 120 }
  });
  assert.equal(result.headline, "New headline");
  assert.equal(result.showMastheadImg, undefined);
  assert.equal(result.frameScale, undefined);
  assert.deepEqual(result.counterBtn, { a: "★" });
  assert.equal(result.photo, undefined);
  assert.equal(result.PHOTO_URL, undefined);
  assert.equal(result.photo_zoom, undefined);
  assert.equal(result.imagePan, undefined);
  assert.equal(result.brandPalette, undefined);
  assert.equal(result.slots, undefined);
  assert.deepEqual(result.nested, { textScale: 120 });
});

test("AI can animate text but cannot animate photo slots or image channels", () => {
  const result = permissions.sanitizeAIObject({
    itemMotion: {
      headline: { enabled: true, effect: "slide_up" },
      slot_0: { enabled: true, effect: "ken_burns_in" },
      "SLOT-1": { enabled: true, effect: "fade_in" },
      badge: { enabled: true, effect: "zoom_in" }
    },
    motion: {
      enabled: true,
      duration: 4,
      imageAnim: "pan_left",
      photoIntensity: 22,
      textAnim: "rise_fade"
    }
  });
  assert.ok(result.itemMotion.headline);
  assert.ok(result.itemMotion.badge);
  assert.equal(result.itemMotion.slot_0, undefined);
  assert.equal(result.itemMotion["SLOT-1"], undefined);
  assert.equal(result.motion.imageAnim, undefined);
  assert.equal(result.motion.photoIntensity, undefined);
  assert.equal(result.motion.duration, 4);
  assert.equal(result.motion.textAnim, "rise_fade");
});

test("motion timing is deterministic and supports easing selection", () => {
  const first = motion.progressAt(1.5, 0.5, 2, "linear");
  const second = motion.progressAt(1.5, 0.5, 2, "linear");
  assert.deepEqual(first, second);
  assert.equal(first.raw, 0.5);
  assert.equal(first.eased, 0.5);
  assert.ok(motion.progressAt(1, 0, 2, "easeOutCubic").eased > 0.5);
});

test("frame time uses frame index divided by fps", () => {
  assert.equal(motion.frameTime(45, 30), 1.5);
  assert.equal(motion.frameTime(60, 60), 1);
});

test("template registry reports all 80 original templates without duplicate IDs", () => {
  const source = fs.readFileSync(require.resolve("../js/legacy/02-legacy.js"), "utf8");
  const start = source.indexOf("function mkTpl(");
  const end = source.indexOf("const ALL_TEMPLATES = buildAllTemplates()");
  assert.ok(start >= 0 && end > start, "template builder boundaries should exist");
  const context = {};
  vm.createContext(context);
  vm.runInContext(source.slice(start, end) + "; this.templates = buildAllTemplates();", context);
  const templates = context.templates;
  assert.equal(templates.length, 80);
  assert.equal(new Set(templates.map(template => template.id)).size, 80);
  assert.equal(new Set(templates.map(template => template.layout)).size, 80);
  assert.equal(new Set(templates.map(template => template.niche)).size, 14);
});

test("the open-slide AI JSON path applies the central sanitizer", () => {
  const source = fs.readFileSync(require.resolve("../js/legacy/05-legacy.js"), "utf8");
  assert.match(source, /const parsed = JSON\.parse\(jsonCandidate\);\s*const obj = window\.HZFPermissions \? window\.HZFPermissions\.sanitizeAIObject\(parsed\) : parsed;/);
});

test("the template registry is loaded after the original catalogue", () => {
  const html = fs.readFileSync(require.resolve("../index.html"), "utf8");
  const legacy = html.indexOf('./js/legacy/02-legacy.js');
  const registry = html.indexOf('./js/templates/registry.js');
  assert.ok(legacy >= 0 && registry > legacy);
});

const _path = require("node:path");
test("btnApplyJson modal sanitizes JSON through HZFPermissions", () => {
  const src02 = fs.readFileSync(_path.join(__dirname, "../js/legacy/02-legacy.js"), "utf8");
  assert.match(src02, /btnApplyJson[\s\S]{0,300}sanitizeAIObject/);
});

test("plain-text AI parser blocks frameBorder and photo slot motion, wires HZFTemplateRegistry and HZFMotionPresets", () => {
  const src05 = fs.readFileSync(_path.join(__dirname, "../js/legacy/05-legacy.js"), "utf8");
  assert.doesNotMatch(src05, /d\.frameBorder\s*=/);
  assert.match(src05, /HZFTemplateRegistry\.get/);
  assert.match(src05, /HZFMotionPresets\[m\[1\]\.toLowerCase\(\)\]/);
  assert.match(src05, /blockedSlot/);
});
