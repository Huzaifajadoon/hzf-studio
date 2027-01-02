(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.HZFPermissions = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const normalize = key => String(key).replace(/[^a-z0-9]/gi, "").toLowerCase();
  const protectedKeys = new Set([
    "img","image","images","photo","photos","photodata","imagedata","src",
    "sourceurl","imageurl","photourl","file","filename","blob","dataurl","base64",
    "crop","cropx","cropy","cropw","croph","cropleft","cropright","croptop","cropbottom",
    "cropscale","zoom","photozoom","imagezoom","photoposition","imageposition",
    "photox","photoy","imagex","imagey","photooffsetx","photooffsety",
    "pan","panx","pany","photopan","imagepan","tint","phototint","imagetint",
    "slots","imageslots","photoslots","showmastheadimg","showphoto","showimage","photovisible","imagevisible",
    "frameshape","framescale","frameradius","framepos","frameposition","frameborder",
    "brandpalette","brandcolors","brandcolor","themecolor","primarybrandcolor",
    "accentbrandcolor","goldbrandcolor","crimsonbrandcolor","lockedbrandassets"
  ]);
  const protectedMotionKeys = new Set([
    "imageanim","imageintensity","photoanim","photointensity","imageeffect",
    "photoeffect","backgroundanim","backgroundphotoanim","backgroundimageanim","bgphotoanim"
  ]);
  const photoEffects = new Set([
    "kenburnsin","kenburnsout","panleft","panright","photopan","photozoom",
    "imagezoom","imagepan","zoomphoto","floatphoto","panphoto"
  ]);
  const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);

  function clean(value, path) {
    if (Array.isArray(value)) {
      return value.map((item, index) => clean(item, path.concat(String(index))))
        .filter(item => item !== undefined);
    }
    if (!isObject(value)) return value;

    const out = {};
    const parent = normalize(path[path.length - 1] || "");
    for (const [key, child] of Object.entries(value)) {
      const nk = normalize(key);
      if (protectedKeys.has(nk)) continue;
      if (parent === "motion" && protectedMotionKeys.has(nk)) continue;
      if (parent === "itemmotion" && /^slot\d+$/i.test(nk)) continue;
      if (parent === "itemmotion" && isObject(child)) {
        const effect = normalize(child.effect || child.animation || "");
        if (photoEffects.has(effect)) continue;
      }
      const next = clean(child, path.concat(key));
      if (next !== undefined) out[key] = next;
    }
    return out;
  }

  function sanitizeAIObject(payload) {
    return isObject(payload) ? clean(payload, []) : {};
  }

  function getPolicy() {
    return Object.freeze({
      aiMayControl: Object.freeze([
        "template selection", "text content", "permitted typography",
        "content arrays", "charts and data", "non-photo graphics",
        "permitted layout adaptations", "global non-photo motion",
        "per-element non-photo motion"
      ]),
      aiMustNeverControl: Object.freeze([
        "photo bytes or URLs", "photo replacement or deletion",
        "photo crop, zoom, pan, position or tint", "photo-slot image visibility",
        "protected photo-frame settings", "brand palette and locked brand assets"
      ])
    });
  }

  return Object.freeze({
    sanitizeAIObject,
    getPolicy,
    isProtectedKey: key => protectedKeys.has(normalize(key))
  });
});
