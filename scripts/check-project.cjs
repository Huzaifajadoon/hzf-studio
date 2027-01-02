const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const refs = [...html.matchAll(/(?:src|href)="(\.\/[^"?#]+)"/g)].map(match => match[1]);
const missing = refs.filter(ref => !fs.existsSync(path.join(root, ref.slice(2))));
const jsFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".js")) jsFiles.push(full);
  }
}
walk(path.join(root, "js"));
const duplicates = [];
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const seen = new Set();
for (const id of ids) {
  if (seen.has(id)) duplicates.push(id);
  seen.add(id);
}
if (missing.length || duplicates.length) {
  console.error({ missing, duplicateStaticIds: duplicates });
  process.exit(1);
}
console.log(`Static project check passed: ${refs.length} local references, ${jsFiles.length} JS modules, ${ids.length} unique static IDs.`);
