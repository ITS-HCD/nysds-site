// Counts the accessibility tests in one component's test data, by status.
// Usage: {% set counts = a11yTests[slug] | a11yTestCounts %}
const { CATEGORIES } = require("../a11yTests");

module.exports = function a11yTestCounts(data) {
  const counts = { total: 0, pass: 0, fail: 0, todo: 0 };
  if (!data) return counts;
  for (const key of Object.keys(CATEGORIES)) {
    for (const test of data[key] || []) {
      counts.total += 1;
      counts[test.status] += 1;
    }
  }
  return counts;
};
