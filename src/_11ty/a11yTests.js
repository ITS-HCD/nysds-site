// Shared rules for the accessibility test data in src/_data/a11yTests/.
// `validateA11yTests` runs before every build and stops the build when a
// data file breaks a rule, so a typo can't publish a wrong status or link.
const fs = require("fs");
const path = require("path");
const JSON5 = require("json5");

// Test categories, in page order. The key is the data file's field name.
const CATEGORIES = {
  keyboard: "Keyboard navigation",
  mouse: "Mouse",
  screenReader: "Desktop screen reader",
  screenReaderMobile: "Mobile screen reader",
  voice: "Voice",
  zoom: "Zoom",
};

// Design-stage checklist groups, in page order.
const CHECKLIST_GROUPS = ["blindness", "cognitive", "color perception", "deaf and hard of hearing", "low vision", "motor"];

const STATUSES = ["pass", "fail", "todo"];

const ALLOWED_FIELDS = ["watch", "lastTested", "checklist", ...Object.keys(CATEGORIES)];

const srcDir = path.join(__dirname, "..");

function validateA11yTests() {
  const dataDir = path.join(srcDir, "_data/a11yTests");
  const componentsDir = path.join(srcDir, "content/components");
  const wcag = JSON.parse(fs.readFileSync(path.join(srcDir, "_data/wcag.json"), "utf8"));
  const errors = [];

  const files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".json5"));
  for (const file of files) {
    const slug = path.basename(file, ".json5");
    const where = `src/_data/a11yTests/${file}`;
    let data;
    try {
      data = JSON5.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
    } catch (err) {
      errors.push(`${where}: ${err.message}`);
      continue;
    }

    if (!fs.existsSync(path.join(componentsDir, slug, "index.md"))) {
      errors.push(`${where}: no component page at src/content/components/${slug}/index.md`);
    }
    for (const field of Object.keys(data)) {
      if (!ALLOWED_FIELDS.includes(field)) errors.push(`${where}: unknown field "${field}"`);
    }
    if (!Array.isArray(data.watch) || data.watch.length === 0) {
      errors.push(`${where}: "watch" must list at least one package, such as "nys-${slug}"`);
    }
    if (data.lastTested != null && !(data.lastTested.version && data.lastTested.date)) {
      errors.push(`${where}: "lastTested" needs both "version" and "date", or null`);
    }

    const ids = new Set();
    for (const key of Object.keys(CATEGORIES)) {
      for (const [i, test] of (data[key] || []).entries()) {
        const at = `${where}: ${key}[${i}]`;
        if (!test.id) errors.push(`${at} has no "id"`);
        else if (!/^[a-z0-9-]+$/.test(test.id)) errors.push(`${at}: id "${test.id}" may use only a-z, 0-9, and hyphens`);
        else if (ids.has(test.id)) errors.push(`${at}: id "${test.id}" is used more than once`);
        ids.add(test.id);
        if (!test.scenario) errors.push(`${at} has no "scenario"`);
        if (!Array.isArray(test.requirements) || test.requirements.length === 0) {
          errors.push(`${at} needs at least one requirement`);
        }
        if (!STATUSES.includes(test.status)) {
          errors.push(`${at}: status "${test.status}" must be one of ${STATUSES.join(", ")}`);
        }
      }
    }

    for (const [group, items] of Object.entries(data.checklist || {})) {
      if (!CHECKLIST_GROUPS.includes(group)) {
        errors.push(`${where}: checklist group "${group}" must be one of ${CHECKLIST_GROUPS.join(", ")}`);
      }
      for (const [i, item] of items.entries()) {
        if (!item.text) errors.push(`${where}: checklist "${group}"[${i}] has no "text"`);
        if (item.sc && !wcag[item.sc]) {
          errors.push(`${where}: checklist "${group}"[${i}] cites "${item.sc}", which isn't a WCAG 2.2 success criterion in src/_data/wcag.json`);
        }
      }
    }
  }

  // Every component page needs a test data file.
  const missing = fs
    .readdirSync(componentsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(componentsDir, d.name, "index.md")))
    .map((d) => d.name)
    .filter((slug) => !files.includes(`${slug}.json5`));
  for (const slug of missing) {
    errors.push(`src/content/components/${slug}/ has no test data. Add src/_data/a11yTests/${slug}.json5.`);
  }

  if (errors.length) {
    throw new Error(`Accessibility test data has ${errors.length} problem(s):\n  - ${errors.join("\n  - ")}`);
  }
}

module.exports = { CATEGORIES, CHECKLIST_GROUPS, STATUSES, validateA11yTests };

// Run directly: node src/_11ty/a11yTests.js
if (require.main === module) {
  try {
    validateA11yTests();
    console.log("Accessibility test data is valid.");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}
