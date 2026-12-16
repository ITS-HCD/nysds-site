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
  // Collect each tag's own usage, grouped by package so related components
  // (e.g. nys-radiobutton / nys-radiogroup) can share dos & don'ts.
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

  for (const members of packages.values()) {
    for (const member of members) {
      // Own usage first, then every sibling's, de-duplicated.
      const ordered = [member, ...members.filter((m) => m !== member)];
      const items = [...new Set(ordered.flatMap((m) => m.items))];

      if (!items.length) {
        missing.push(member.tagName);
      } else if (items.length > member.items.length) {
        const sources = members
          .filter((m) => m !== member && m.items.length)
          .map((m) => m.tagName);
        borrowed.push([member.tagName, sources.join(", ")]);
      }

      usage[member.tagName] = {
        dos: items.filter((s) => !DONT_RE.test(s.trim())),
        donts: items.filter((s) => DONT_RE.test(s.trim())),
      };
    }
  }

  if (borrowed.length) {
    const width = Math.max(...borrowed.map(([tag]) => tag.length));
    console.log("[componentDocsContent] Merged usage from package siblings:");
    for (const [tag, sources] of borrowed) {
      console.log(`  ${tag.padEnd(width)}  ←  ${sources}`);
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
