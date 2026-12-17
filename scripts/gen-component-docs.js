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

// Collapse multi-line union types ("| \"a\"\n    | \"b\"") into `"a" | "b"`.
function normalizeType(text = "") {
  return text.replace(/\s+/g, " ").replace(/^\s*\|\s*/, "").trim();
}

function toProperty(src) {
  const prop = {
    name: src.name,
    type: normalizeType(src.type?.text),
    default: src.default ?? null,
    description: src.description ?? "",
  };
  if (src.deprecated) prop.deprecated = src.deprecated === true ? true : src.deprecated;
  return prop;
}

// Public API from the CEM: every attribute, plus public, writable,
// non-static fields that have no attribute (e.g. onClick, files, value).
function propertiesOf(decl) {
  const props = (decl.attributes ?? []).map((attr) => {
    // Attributes don't carry `deprecated`; pick it up from the matching field.
    const field = (decl.members ?? []).find(
      (m) => m.kind === "field" && m.name === (attr.fieldName ?? attr.name),
    );
    return toProperty({ ...attr, deprecated: attr.deprecated ?? field?.deprecated });
  });

  const fieldOnly = (decl.members ?? []).filter(
    (m) =>
      m.kind === "field" &&
      !m.attribute &&
      !m.static &&
      !m.readonly &&
      m.privacy !== "private" &&
      m.privacy !== "protected" &&
      !props.some((p) => p.name === m.name),
  );

  return [...props, ...fieldOnly.map(toProperty)];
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
        properties: propertiesOf(decl),
      });
    }
  }

  const usage = {};
  const missing = [];
  const borrowed = [];
  const undocumented = [];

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
      // One group per tag, package's own tag first, so sub-components
      // (e.g. nys-accordionitem) can render as their own table.
      properties: [...primary, ...subs].map((m) => ({
        tagName: m.tagName,
        items: m.properties,
      })),
    };

    for (const m of members) {
      for (const p of m.properties) {
        if (!p.description) undocumented.push(`${m.tagName}.${p.name}`);
      }
    }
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
  if (undocumented.length) {
    console.warn("[componentDocsContent] Properties with no description:");
    for (const prop of undocumented) console.warn(`  ${prop}`);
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
