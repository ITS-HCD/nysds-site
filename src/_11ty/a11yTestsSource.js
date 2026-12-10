// Loads the component accessibility tests from @nysds/components.
//
// The tests live with each component in ITS-HCD/nysds
// (packages/nys-{name}/src/nys-{name}.a11y.json5). The nysds build combines
// them into dist/a11y-tests.json, published as
// "@nysds/components/a11y-tests.json", the same way gen:docs reads
// "@nysds/components/custom-elements.json". Edit tests in nysds, not here.
//
// To preview tests from a local nysds checkout:
//   - `npm run link` links ../nysds, so the package resolves to its dist/, or
//   - NYSDS_A11Y_TESTS=../nysds/dist/a11y-tests.json npm start
// In nysds, run `npm run build:a11y-tests` first to write that file.
const fs = require("node:fs");
const path = require("node:path");

function resolveFile() {
  if (process.env.NYSDS_A11Y_TESTS) {
    return path.resolve(process.env.NYSDS_A11Y_TESTS);
  }
  try {
    return require.resolve("@nysds/components/a11y-tests.json");
  } catch {
    throw new Error(
      "Can't find @nysds/components/a11y-tests.json. Upgrade @nysds/components to a release that ships it, " +
        "run `npm run link` to use a local nysds build, or set NYSDS_A11Y_TESTS to the file's path.",
    );
  }
}

/**
 * @returns {{
 *   file: string,
 *   version: string,
 *   categories: Record<string, string>,  // test categories, in page order
 *   checklistGroups: string[],           // design checklist groups, in page order
 *   components: Record<string, object>,  // each component's tests, keyed by slug
 * }}
 */
function loadA11yTests() {
  const file = resolveFile();
  return { file, ...JSON.parse(fs.readFileSync(file, "utf8")) };
}

module.exports = { loadA11yTests };
