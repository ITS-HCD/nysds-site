// Filters for rendering component properties read from custom-elements.json
// (see scripts/gen-component-docs.js and partials/component-page-sections/properties.njk).
const markdownIt = require("markdown-it");

// html: false so raw tags in JSDoc (e.g. "<checkbox other>") are escaped, not rendered.
const md = markdownIt({ html: false, linkify: false, typographer: false });

// Render a CEM description (markdown, possibly multi-paragraph) to HTML.
// The output never contains blank lines, so it can sit inside a markdown HTML block.
function cemMarkdown(text) {
  if (!text) return "";
  return md.render(String(text)).replace(/\n+$/, "").replace(/\n{2,}/g, "\n");
}

// Split a TS type at top-level "|" only, so "((e: Event) => void) | null"
// becomes ["((e: Event) => void)", "null"] and object/generic types stay whole.
function typeUnion(type) {
  const text = String(type ?? "").trim();
  if (!text) return [];
  const parts = [];
  let depth = 0;
  let current = "";
  for (const ch of text) {
    if ("([{<".includes(ch)) depth++;
    else if (")]}>".includes(ch) && depth > 0 && !current.endsWith("=")) depth--;
    if (ch === "|" && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  parts.push(current.trim());
  return parts.filter(Boolean);
}

// True when a CEM default is a code value ("md", 0, false, null, [], {}).
// Anything else is a human-readable summary from a JSDoc @default
// (e.g. "English, Spanish, ...") and should render as wrapping plain text.
const LITERAL_RE =
  /^(?:"[\s\S]*"|'[\s\S]*'|`[\s\S]*`|-?\d[\d_.e]*|true|false|null|undefined|\[[\s\S]*\]|\{[\s\S]*\})$/;

function isLiteralDefault(value) {
  return LITERAL_RE.test(String(value ?? "").trim());
}

module.exports = { cemMarkdown, typeUnion, isLiteralDefault };
