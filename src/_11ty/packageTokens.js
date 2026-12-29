// Builds the token list for the /tokens/ pages from the @nysds/tokens package,
// so names, values, and order can't drift from what the package ships.

const fs = require("fs");
const fallbackDescriptions = require("../_data/tokenDescriptions.json");

// Package groups shown on the /tokens/ pages, and how the templates refer to them
const GROUPS = {
  "primitive.color.neutral": { type: "color", label: "Color Neutral" },
  "primitive.color.black-transparent": { type: "color", label: "Color Black Transparent" },
  "primitive.color.white-transparent": { type: "color", label: "Color White Transparent" },
  "color.theme": { type: "color", label: "Color Theme" },
  "applied.color": { type: "color", label: "Color" },
  "font.family": { type: "font-family", label: "Font Family," },
  "font.size": { type: "font-size", label: "Font Size," },
  "font.weight": { type: "font-weight", label: "Font Weight," },
  "font.lineheight": { type: "line-height", label: "Line Height," },
  "font.letterspacing": { type: "letter-spacing", label: "Letter Spacing," },
  space: { type: "space", label: "Space", sortByValue: true },
  size: { type: "size", label: "Size", sortByValue: true },
  radius: { type: "radius", label: "Radius" },
  shadow: { type: "shadow", label: "Shadow" },
};

const isAlias = (value) => typeof value === "string" && /^\{.+\}$/.test(value);
const getPath = (root, path) => path.split(".").reduce((node, key) => node?.[key], root);

// Matches variableName() in the package's terrazzo.config.js
const cssVariable = (path) =>
  `--nys-${path.replace(/^(primitive|applied)\./, "").replace(/\./g, "-")}`.replace(/-default$/, "");

// Follow aliases to the token that holds a real value
function resolve(root, value) {
  for (let depth = 0; isAlias(value); depth++) {
    const target = getPath(root, value.slice(1, -1));
    if (!target || depth > 10) throw new Error(`Can't resolve token alias ${value}`);
    value = target.$value;
  }
  return value;
}

// Write a token value as CSS. Handles the DTCG 2025.10 objects and the plain
// strings that @nysds/tokens used up to 1.24.2.
function toCSS(value) {
  if (Array.isArray(value)) return value.map(toCSS).join(", ");
  if (typeof value !== "object" || value === null) return String(value);
  if ("offsetX" in value) {
    const { inset, offsetX, offsetY, blur, spread, color } = value;
    return [inset && "inset", ...[offsetX, offsetY, blur, spread, color].map(toCSS)].filter(Boolean).join(" ");
  }
  if ("unit" in value) return `${value.value}${value.unit}`;
  if ("hex" in value) {
    const { hex, alpha = 1 } = value;
    return alpha === 1 ? hex : hex + Math.round(alpha * 255).toString(16).padStart(2, "0");
  }
  throw new Error(`Unknown token value ${JSON.stringify(value)}`);
}

const toPx = (css) => parseFloat(css) * (css.endsWith("rem") ? 16 : 1);

// "reverse-weak" → "Reverse Weak", "2xl" → "2XL"
const titleCase = (name) =>
  name
    .split("-")
    .map((word) => (/^(\d*x*[sl]|sm|md|lg)$/.test(word) ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
    .join(" ");

module.exports = function packageTokens() {
  // Read on every build rather than require() it, so a relinked package shows up while serving
  const root = JSON.parse(fs.readFileSync(require.resolve("@nysds/tokens"), "utf8"));

  return Object.entries(GROUPS).flatMap(([groupPath, { type, label, sortByValue }]) => {
    const group = getPath(root, groupPath);
    if (!group) throw new Error(`@nysds/tokens has no "${groupPath}" group`);

    const tokens = [];
    (function walk(node, keys) {
      if ("$value" in node) {
        const value = node.$value;
        const name = cssVariable([groupPath, ...keys].join("."));
        const suffix = keys.filter((key) => key !== "default").map(titleCase).join(" ");
        const resolved = toCSS(resolve(root, value));
        tokens.push({
          name,
          displayname: `${label} ${suffix}`.trim(),
          description: node.$description ?? fallbackDescriptions[name] ?? "",
          type,
          // Colors show the hex they resolve to; other aliases show the token they point at
          rawvalue: isAlias(value) && type !== "color" ? `var(${cssVariable(value.slice(1, -1))})` : resolved,
          resolved,
          isAlias: isAlias(value),
        });
        return;
      }
      for (const [key, child] of Object.entries(node)) {
        if (!key.startsWith("$")) walk(child, [...keys, key]);
      }
    })(group, []);

    // JSON puts number-like keys first, which would list 1px after 1200
    if (sortByValue) tokens.sort((a, b) => toPx(a.resolved) - toPx(b.resolved));
    return tokens;
  });
};
