// scripts/gen-usage.js
// Generates src/_data/componentDocsContent.json from @nysds/components custom-elements.json
const fs = require("node:fs");
const path = require("node:path");

const MANIFEST = require.resolve("@nysds/components/custom-elements.json");
const OUTPUT = path.join(__dirname, "..", "src", "_data", "componentDocsContent.json");

// Matches "Don't" / "Don’t" at the start of a bullet, case-insensitive
const DONT_RE = /^don['’]t\b/i;

// "packages/nys-radiobutton/src/nys-radiogroup.ts" -> "nys-radiobutton"
function packageOf(modulePath = "") {
  const match = modulePath.match(/(?:^|\/)packages\/([^/]+)\//);
  return match ? match[1] : modulePath;
}

function buildUsage(manifest) {
  // Collect each tag's own usage, grouped by package so sub-components
  // (e.g. nys-radiogroup) merge into their package's doc entry.
  const packages = new Map(); // pkg -> [{ tagName, items }]

  for (const mod of manifest.modules ?? []) {
    for (const decl of mod.declarations ?? []) {
      if (!decl.tagName) continue;

      const { usage: componentUsage } = decl;

      const ok =
        componentUsage === undefined ||
        (Array.isArray(componentUsage) &&
          componentUsage.every((s) => typeof s === "string"));
      if (!ok) {
        throw new Error(`${decl.tagName}: usage must be an array of strings`);
      }

      const pkg = packageOf(mod.path);
      if (!packages.has(pkg)) packages.set(pkg, []);
      packages.get(pkg).push({
        tagName: decl.tagName,
        items: componentUsage ?? [],
      });
    }
  }

  const usage = {};
  const missing = [];
  const borrowed = [];

  // One entry per package, keyed by the package name (which matches the
  // component doc page, e.g. nys-accordion). The package's own tag comes
  // first, then its sub-components (e.g. nys-accordionitem), de-duplicated.
  for (const [pkg, members] of packages) {
    const primary = members.filter((m) => m.tagName === pkg);
    const subs = members.filter((m) => m.tagName !== pkg);
    const items = [...new Set([...primary, ...subs].flatMap((m) => m.items))];

    if (!items.length) {
      missing.push(pkg);
    }
    for (const sub of subs) {
      borrowed.push([sub.tagName, pkg, sub.items.length > 0]);
    }

    usage[pkg] = {
      dos: items.filter((s) => !DONT_RE.test(s.trim())),
      donts: items.filter((s) => DONT_RE.test(s.trim())),
    };
  }

  if (borrowed.length) {
    const width = Math.max(...borrowed.map(([tag]) => tag.length));
    const pkgWidth = Math.max(...borrowed.map(([, pkg]) => pkg.length));
    console.log("[componentDocsContent] Merged sub-components into package entries:");
    for (const [tag, pkg, hasUsage] of borrowed) {
      const note = hasUsage ? "" : "  (no usage of its own)";
      console.log(`  ${tag.padEnd(width)}  →  ${pkg.padEnd(pkgWidth)}${note}`.trimEnd());
    }
  }
  if (missing.length) {
    console.warn("[componentDocsContent] No usage content found for:");
    for (const tag of missing) console.warn(`  ${tag}`);
  }
  return usage;
}

if (require.main === module) {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  const usage = buildUsage(manifest);

  fs.writeFileSync(OUTPUT, JSON.stringify(usage, null, 2) + "\n", "utf8");
  console.log(
    `\n[gen-usage] Generated ${Object.keys(usage).length} components in src/_data/componentDocsContent.json`,
  );
}

module.exports = { buildUsage, packageOf };
