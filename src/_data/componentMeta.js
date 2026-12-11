// Front matter of every component page, keyed by folder name (for example
// `accordion`). Templates that generate component sub-pages, such as the
// accessibility tests pages, use it so the component's title and header
// image are defined once, on the component page.
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const componentsDir = path.join(__dirname, "../content/components");

module.exports = function () {
  const meta = {};
  for (const entry of fs.readdirSync(componentsDir, { withFileTypes: true })) {
    const indexFile = path.join(componentsDir, entry.name, "index.md");
    if (!entry.isDirectory() || !fs.existsSync(indexFile)) continue;
    meta[entry.name] = matter(fs.readFileSync(indexFile, "utf8")).data;
  }
  return meta;
};
