const packageTokens = require("../packageTokens");

// Convert HEX to RGB
function hexToRgb(hex) {
  if (!hex) {
      console.error("hexToRgb received undefined value");
      return [0, 0, 0]; // Fallback to black
  }

  hex = hex.replace("#", ""); // Remove # if present

  // Convert shorthand HEX (#f00 → #ff0000)
  if (hex.length === 3) {
      hex = hex.split("").map(h => h + h).join("");
  }

  let bigint = parseInt(hex, 16);
  if (isNaN(bigint)) {
      console.error(`Invalid HEX color: ${hex}`);
      return [0, 0, 0]; // Fallback to black
  }

  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

// Convert RGB to relative luminance
function getLuminance(rgb) {
  function adjust(c) {
      c /= 255.0;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  let [r, g, b] = rgb.map(adjust);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Calculate WCAG Contrast Ratio (always comparing foreground to background)
function getContrastRatio(fg_hex, bg_hex) {
  if (!fg_hex || !bg_hex) {
      return "N/A";
  }

  let fg_luminance = getLuminance(hexToRgb(fg_hex));
  let bg_luminance = getLuminance(hexToRgb(bg_hex));

  let L1 = Math.max(fg_luminance, bg_luminance);
  let L2 = Math.min(fg_luminance, bg_luminance);

  let ratio = (L1 + 0.05) / (L2 + 0.05);
  return Math.round(ratio * 100) / 100; // Round to 2 decimal places (let's be sensible)
}

// Text colors to recommend on a swatch. Each is a pair for opposite kinds of surface, and the swatch shows whichever
// has more contrast, so mid-range colors can land on either side depending on the agency theme.
const TEXT_PAIR = ["--nys-color-text", "--nys-color-text-reverse"];
const LINK_PAIR = ["--nys-color-link", "--nys-color-link-reverse"];

function getColorCategory(name) {
  if (name.includes('-transparent-')) return 'transparency';
  if (name.startsWith('--nys-color-theme')) return 'theme';
  if (/^--nys-color-(accent|info|success|warning|danger|emergency)/.test(name)) return 'intent';
  if (name.startsWith('--nys-color-neutral-')) return 'neutral';
  return 'semantic';
}

// Semantic sizes are named for where they're used (h1, body-md); the rest are the primitive scale
function getTypographyCategory(token) {
  if (token.type === "font-family") return token.isAlias ? "semantic" : "primitive";
  return /^--nys-font-[a-z]+-(h\d|body|ui|display|agency)\b/.test(token.name) ? "semantic" : "primitive";
}

// Which text colors to show on a swatch. Only surfaces that text sits on get any; links only suit the light tints.
function getRecommendedText(token, rawValues) {
  if (!/^--nys-color-(theme|accent|info|success|warning|danger|emergency|base)/.test(token.name)) return undefined;

  const pickBest = (pair) => {
      const candidates = pair.map(name => ({
          variableName: name,
          color: rawValues[name],
          contrastRatio: getContrastRatio(rawValues[name], token.rawvalue)
      }));
      const best = candidates.reduce((a, b) => (b.contrastRatio > a.contrastRatio ? b : a));
      return { ...best, candidates: pair }; // candidates lets the theme switcher pick again
  };

  const recommended = { [TEXT_PAIR[0]]: pickBest(TEXT_PAIR) };
  if (/-(weak|weaker|faint)$/.test(token.name)) {
      const link = pickBest(LINK_PAIR);
      if (link.contrastRatio >= 4.5) recommended[LINK_PAIR[0]] = link;
  }
  return recommended;
}

module.exports = function() {
  const tokens = packageTokens();
  const rawValues = Object.fromEntries(tokens.map(token => [token.name, token.rawvalue]));

  return tokens.reduce((acc, token) => {
      if (token.type === "color") {
          token.colorCategory = getColorCategory(token.name);
          token.recommendedtype = getRecommendedText(token, rawValues);
      } else if (token.type.startsWith("font-") || token.type === "line-height" || token.type === "letter-spacing") {
          token.typographyCategory = getTypographyCategory(token);
      }
      (acc[token.type] ??= []).push(token);
      return acc;
  }, {});
};
