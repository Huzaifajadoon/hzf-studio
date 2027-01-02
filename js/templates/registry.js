(function (root) {
  "use strict";
  const source = typeof ALL_TEMPLATES !== "undefined" && Array.isArray(ALL_TEMPLATES)
    ? ALL_TEMPLATES : [];
  const templates = source.map((template, index) => Object.freeze({
    ...template,
    index: index + 1,
    aspectRatio: "4:5",
    canvas: Object.freeze({ width: 1080, height: 1350 }),
    hasPhotoSlots: Number(template.slots || 0) > 0
  }));
  const byId = new Map(templates.map(template => [String(template.id).toLowerCase(), template]));
  const byLayout = new Map(templates.map(template => [String(template.layout).toLowerCase(), template]));
  const byName = new Map(templates.map(template => [String(template.name).toLowerCase(), template]));
  const byNiche = new Map();
  for (const template of templates) {
    const key = String(template.niche || "uncategorized");
    if (!byNiche.has(key)) byNiche.set(key, []);
    byNiche.get(key).push(template);
  }
  for (const [key, list] of byNiche) byNiche.set(key, Object.freeze(list.slice()));

  function get(spec) {
    if (typeof spec === "number" && Number.isInteger(spec)) return templates[spec - 1] || null;
    const key = String(spec || "").trim().toLowerCase();
    if (!key) return null;
    if (/^#?\d{1,3}$/.test(key)) return templates[Number(key.replace("#", "")) - 1] || null;
    return byId.get(key) || byLayout.get(key) || byName.get(key) || null;
  }
  function list(filters = {}) {
    return templates.filter(template =>
      (!filters.niche || template.niche === filters.niche) &&
      (!filters.section || template.sec === filters.section) &&
      (!filters.layout || template.layout === filters.layout) &&
      (!filters.photoOnly || template.hasPhotoSlots)
    );
  }
  function summary() {
    const niches = {};
    for (const [key, items] of byNiche) niches[key] = items.length;
    return Object.freeze({
      total: templates.length,
      uniqueIds: new Set(templates.map(t => t.id)).size,
      uniqueLayouts: new Set(templates.map(t => t.layout)).size,
      niches: Object.freeze(niches),
      canvas: Object.freeze({ width: 1080, height: 1350 }),
      aspectRatio: "4:5"
    });
  }
  root.HZFTemplateRegistry = Object.freeze({
    all: Object.freeze(templates),
    get,
    list,
    byNiche,
    summary
  });
})(typeof window !== "undefined" ? window : globalThis);
