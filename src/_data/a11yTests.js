// Each component's accessibility tests, keyed by slug (such as "accordion"),
// from @nysds/components/a11y-tests.json. See src/_11ty/a11yTestsSource.js.
const { loadA11yTests } = require("../_11ty/a11yTestsSource");

module.exports = () => loadA11yTests().components;
