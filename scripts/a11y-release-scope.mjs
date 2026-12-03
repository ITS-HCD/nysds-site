#!/usr/bin/env node
// Drafts the accessibility test assignment for an NYSDS release.
//
// Lists the ITS-HCD/nysds pull requests merged since the last release tag,
// maps their changed files to components through each component's `watch`
// list in src/_data/a11yTests/, and picks the test categories each change
// could break. Prints a GitHub issue body in the shape of the nysds
// "Accessibility Task" template. It doesn't file or assign anything.
//
// Usage:
//   npm run a11y:scope -- <last-release-tag> [options]
//
// Options:
//   --to <ref>        Branch or tag that holds the next release (default: develop)
//   --preview <url>   Where the tester tests the release, such as the release PR's preview
//   --out <file>      Write the issue body to a file instead of stdout
//
// Guide: docs/a11y-release-scoping.md

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSON5 from "json5";

const REPO = "ITS-HCD/nysds";
const SITE = "https://designsystem.ny.gov";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(root, "src/_data/a11yTests");

// Shared packages: a change here can affect every component, so the script
// flags it for a person to decide instead of assigning all components.
const SHARED_PACKAGES = ["tokens", "styles", "internals"];

// Packages that never change how a component behaves in the browser.
const IGNORED_PACKAGES = ["mcp-server", "codegen", "react", "angular", "vue"];

// PRs that touch every package without changing behavior.
const IGNORED_TITLES = [/bump version/i, /^NYS Design System\b/i];

const INTERACTIVE = ["keyboard", "mouse", "screenReader", "screenReaderMobile", "voice"];
const VISUAL = ["zoom", "mouse"];

const CATEGORY_LABELS = {
  keyboard: "Keyboard",
  mouse: "Mouse",
  screenReader: "Desktop screen reader",
  screenReaderMobile: "Mobile screen reader",
  voice: "Voice",
  zoom: "Zoom",
};

function parseArgs(argv) {
  const args = { to: "develop" };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--to") args.to = argv[++i];
    else if (arg === "--preview") args.preview = argv[++i];
    else if (arg === "--out") args.out = argv[++i];
    else if (arg === "--help" || arg === "-h") args.help = true;
    else rest.push(arg);
  }
  args.from = rest[0];
  return args;
}

function gh(args) {
  return JSON.parse(execFileSync("gh", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }));
}

function refDate(ref) {
  const commit = gh(["api", `repos/${REPO}/commits/${encodeURIComponent(ref)}`]);
  return commit.commit.committer.date;
}

// True when every added or removed line in a diff is a comment or blank,
// such as a JSDoc wording change. Those changes can't affect behavior.
function commentOnly(patch) {
  if (!patch) return false;
  const changed = patch
    .split("\n")
    .filter((l) => /^[+-]/.test(l) && !/^(\+\+\+|---)/.test(l))
    .map((l) => l.slice(1).trim());
  return changed.every((l) => l === "" || /^(\/\/|\/\*|\*)/.test(l));
}

// Classifies one changed file. Returns null when the change needs no testing.
function classify({ filename: file, patch }) {
  const parts = file.split("/");
  if (parts[0] !== "packages" || parts.length < 3) return null;
  const pkg = parts[1];
  if (IGNORED_PACKAGES.includes(pkg)) return null;
  const name = parts[parts.length - 1];
  if (/\.(stories|test|spec|figma)\.[jt]sx?$/.test(name)) return null;
  if (/\.(md|mdx|json)$/.test(name)) return null;
  if (/\.(s?css)$/.test(name)) return { pkg, kind: "visual" };
  if (/\.[jt]sx?$/.test(name)) return commentOnly(patch) ? null : { pkg, kind: "interactive" };
  return { pkg, kind: "unknown" };
}

function loadComponents() {
  const components = {};
  for (const file of fs.readdirSync(dataDir).filter((f) => f.endsWith(".json5"))) {
    const slug = path.basename(file, ".json5");
    components[slug] = JSON5.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
  }
  return components;
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.from) {
    console.error("Usage: npm run a11y:scope -- <last-release-tag> [--to develop] [--preview <url>] [--out <file>]");
    process.exit(args.help ? 0 : 1);
  }

  const since = refDate(args.from);
  const until = refDate(args.to);
  const prs = gh([
    "pr", "list", "-R", REPO, "--state", "merged", "--limit", "200",
    "--search", `merged:${since}..${until}`,
    "--json", "number,title,url",
  ]).sort((a, b) => a.number - b.number);

  const components = loadComponents();
  const packageToComponents = {};
  for (const [slug, data] of Object.entries(components)) {
    for (const pkg of data.watch || []) {
      (packageToComponents[pkg] ||= []).push(slug);
    }
  }

  const scope = {}; // slug -> { categories: Set, prs: Map(number -> pr) }
  const shared = new Map(); // pr number -> pr
  const unmapped = new Map(); // package -> Set of pr numbers
  const skipped = [];

  for (const pr of prs) {
    if (IGNORED_TITLES.some((re) => re.test(pr.title))) {
      skipped.push(`#${pr.number} ${pr.title} (version bump or release merge)`);
      continue;
    }
    // Up to 100 files. Larger PRs are release merges or version bumps, skipped above.
    const files = gh(["api", `repos/${REPO}/pulls/${pr.number}/files?per_page=100`]);
    const changes = files.map(classify).filter(Boolean);
    if (changes.length === 0) {
      skipped.push(`#${pr.number} ${pr.title} (no component code changed)`);
      continue;
    }
    for (const { pkg, kind } of changes) {
      if (SHARED_PACKAGES.includes(pkg)) {
        shared.set(pr.number, pr);
        continue;
      }
      const slugs = packageToComponents[pkg];
      if (!slugs) {
        (unmapped.get(pkg) || unmapped.set(pkg, new Set()).get(pkg)).add(pr.number);
        continue;
      }
      const categories = kind === "visual" ? VISUAL : kind === "interactive" ? INTERACTIVE : [...INTERACTIVE, "zoom"];
      for (const slug of slugs) {
        scope[slug] ||= { categories: new Set(), prs: new Map(), visual: false };
        categories.forEach((c) => scope[slug].categories.add(c));
        if (kind !== "interactive") scope[slug].visual = true;
        // The first package in a watch list is the component's own package.
        const via = components[slug].watch[0] === pkg ? null : pkg;
        // Keep a direct match (null) over a match through a dependency.
        if (!scope[slug].prs.has(pr.number) || via === null) scope[slug].prs.set(pr.number, via);
      }
    }
  }

  // Build the issue body.
  const lines = [];
  // A component whose own package changed gets its full test list. One that
  // changed only through a dependency gets a spot check, so one shared fix
  // doesn't put every component that uses it on the list.
  const isDirect = (slug) => [...scope[slug].prs.values()].some((via) => via === null);
  const slugs = Object.keys(scope).sort().filter(isDirect);
  const spotChecks = Object.keys(scope).sort().filter((slug) => !isDirect(slug));
  lines.push(`# Accessibility regression tests: ${args.from} to ${args.to}`, "");
  lines.push(
    `Run the listed tests on the components that changed since ${args.from}. ` +
      "Tick each test that passes. For each failure, file an Accessibility Bug with the test's link, and link the bug next to the test.",
    "",
  );
  if (args.preview) lines.push(`**Test on:** ${args.preview}`, "");
  lines.push(
    "When you finish, open a PR in ITS-HCD/nysds-site that updates each tested component's `status` values and `lastTested` in `src/_data/a11yTests/`.",
    "",
  );
  lines.push("## AT Battery", "");
  lines.push(
    "- [ ] **Core battery**",
    "  - [ ] JAWS (Windows, Chrome)",
    "  - [ ] Keyboard (Windows, Chrome)",
    "  - [ ] NVDA (Windows, Chrome)",
    "  - [ ] Reflow (Chrome)",
    "  - [ ] Reflow (iOS, Safari)",
    "  - [ ] Resize (Chrome)",
    "  - [ ] Resize (iOS, Safari)",
    "  - [ ] TalkBack (Android, Chrome)",
    "  - [ ] VoiceOver (iOS, Safari)",
    "",
  );

  lines.push(`## Components to test (${slugs.length})`, "");
  if (slugs.length === 0) lines.push("No component code changed in this release.", "");
  for (const slug of slugs) {
    const { categories, prs: compPrs, visual } = scope[slug];
    const data = components[slug];
    const page = `${SITE}/components/${slug}/accessibility-tests/`;
    lines.push(`### ${slug}`, "");
    const changedBy = [...compPrs.entries()].map(([n, via]) => (via ? `#${n} (through \`${via}\`)` : `#${n}`));
    lines.push(`Changed by: ${changedBy.join(", ")}`);
    lines.push(`Checklist: ${page}`, "");
    for (const key of Object.keys(CATEGORY_LABELS)) {
      if (!categories.has(key) || !data[key]?.length) continue;
      lines.push(`**${CATEGORY_LABELS[key]}**`, "");
      for (const test of data[key]) {
        lines.push(`- [ ] [${test.id}](${page}#${slug}-${test.id}): ${stripHtml(test.scenario)}`);
      }
      lines.push("");
    }
    if (visual && data.checklist) {
      const groups = ["low vision", "color perception"].filter((g) => data.checklist[g]);
      if (groups.length) {
        lines.push(`**Design-stage checklist** (styles changed): recheck the ${groups.join(" and ")} items on the checklist page.`, "");
      }
    }
  }

  if (spotChecks.length) {
    lines.push(`## Spot checks (${spotChecks.length})`, "");
    lines.push(
      "These components didn't change, but a package they use did. On each one, run the tests on its checklist page that cover the part the changed package renders, such as its button or tooltip.",
      "",
    );
    for (const slug of spotChecks) {
      const via = [...new Set(scope[slug].prs.values())].map((p) => `\`${p}\``).join(", ");
      const nums = [...scope[slug].prs.keys()].map((n) => `#${n}`).join(", ");
      lines.push(`- [ ] [${slug}](${SITE}/components/${slug}/accessibility-tests/): uses ${via}, changed by ${nums}`);
    }
    lines.push("");
  }

  const needsCall = [];
  for (const pr of shared.values()) {
    needsCall.push(`- #${pr.number} ${pr.title}: changes a shared package (tokens, styles, or internals). Decide whether to add a focus, contrast, and zoom pass across all components.`);
  }
  for (const [pkg, numbers] of unmapped) {
    needsCall.push(`- \`${pkg}\` (${[...numbers].map((n) => `#${n}`).join(", ")}): no component's \`watch\` list includes this package. Add it to a \`watch\` list, or confirm it needs no testing.`);
  }
  if (needsCall.length) lines.push("## Needs a decision before assigning", "", ...needsCall, "");
  if (skipped.length) lines.push("## Not tested", "", ...skipped.map((s) => `- ${s}`), "");

  const missing = slugs.filter((s) => !components[s]);
  if (missing.length) lines.push(`Components without test data: ${missing.join(", ")}`, "");

  const body = lines.join("\n");
  if (args.out) {
    fs.writeFileSync(args.out, body);
    console.error(`Wrote ${args.out}. Review it, then file it with:`);
    console.error(`  gh issue create -R ${REPO} --title "TASK: Accessibility regression tests for ${args.to}" --label Accessibility --label "a11y team" --body-file ${args.out}`);
  } else {
    process.stdout.write(body);
  }
}

main();
