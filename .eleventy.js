// @ts-nocheck
/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */

// Collections
const components = require("./src/_11ty/collections/components");
const { loadA11yTests } = require("./src/_11ty/a11yTestsSource");
const a11yTestCounts = require("./src/_11ty/filters/a11yTestCounts");
const sections = require("./src/_11ty/collections/sections");
const tokens = require("./src/_11ty/collections/tokens");
const updates = require("./src/_11ty/collections/updates");
const videos = require("./src/_11ty/collections/videos");

// Filters
const authorAvatar = require("./src/_11ty/filters/authorAvatar.js");
const breadcrumbList = require("./src/_11ty/filters/breadcrumbList.js");
const byCategory = require("./src/_11ty/filters/byCategory.js");
const dateFeed = require("./src/_11ty/filters/date.js").dateFeed;
const dateFull = require("./src/_11ty/filters/date.js").dateFull;
const dateFullWeekday = require("./src/_11ty/filters/date.js").dateFullWeekday;
const dateWeekday = require("./src/_11ty/filters/date.js").dateWeekday;
const dateWeekdayDay = require("./src/_11ty/filters/date.js").dateWeekdayDay;
const dateISO = require("./src/_11ty/filters/date.js").dateISO;
const dateYear = require("./src/_11ty/filters/date.js").dateYear;
const editOnGitHubUrl = require("./src/_11ty/filters/editOnGitHubUrl.js");
const excludeDrafts = require("./src/_11ty/filters/excludeDrafts.js");
const excludeFuture = require("./src/_11ty/filters/excludeFuture.js");
const excludeNoIndex = require("./src/_11ty/filters/excludeNoIndex.js");
const gitLastModified = require("./src/_11ty/filters/gitLastModified.js");
const hasArticleTag = require("./src/_11ty/filters/hasArticleTag.js");
const hasReleaseTag = require("./src/_11ty/filters/hasReleaseTag.js");
const jsonLd = require("./src/_11ty/filters/jsonLd.js");
const limit = require("./src/_11ty/filters/limit.js");
const onlySeries = require("./src/_11ty/filters/onlySeries.js");
const shuffle = require("./src/_11ty/filters/shuffle.js");
const sortBySeriesOrder = require("./src/_11ty/filters/sortBySeriesOrder.js");

// Plugins
const eleventyPluginNavigation = require("@11ty/eleventy-navigation");
const eleventyPluginRss = require("@11ty/eleventy-plugin-rss");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const timeToRead = require("eleventy-plugin-time-to-read");
const { execSync } = require("child_process");

module.exports = async function (eleventyConfig) {
  // This script adds ids to all headings in the DOM
  const { IdAttributePlugin } = await import("@11ty/eleventy");

  eleventyConfig.addPlugin(IdAttributePlugin, {
    selector: "h1,h2,h3,h4,h5,h6", // default

    // swaps html entities (like &amp;) to their counterparts before slugify-ing
    decodeEntities: true,

    // check for duplicate `id` attributes in application code?
    checkDuplicates: "error", // `false` to disable

    // by default we use Eleventy’s built-in `slugify` filter:
    slugify: eleventyConfig.getFilter("slugify"),

    filter: function ({ page }) {
      if (page.inputPath.endsWith("test-skipped.html")) {
        return false; // skip
      }

      return true;
    },
  });

  // Collections
  eleventyConfig.addCollection("components", components);
  eleventyConfig.addCollection("sections", sections);
  eleventyConfig.addCollection("tokens", tokens);
  eleventyConfig.addCollection("updates", updates);
  eleventyConfig.addCollection("videos", videos);

  // Redirects: any page can declare `redirect_from` (string or array of old
  // URLs) in its front matter. This collection flattens those into {from, to}
  // pairs, which src/redirects.njk paginates into static redirect stubs — the
  // GitHub Pages-friendly way to keep old URLs working after a page moves.
  eleventyConfig.addCollection("redirects", (collectionApi) => {
    const redirects = [];
    for (const page of collectionApi.getAll()) {
      const from = page.data.redirect_from;
      if (!from) continue;
      const froms = Array.isArray(from) ? from : [from];
      for (const url of froms) {
        // Normalize: strip trailing slash so the permalink can append one.
        redirects.push({ from: url.replace(/\/+$/, ""), to: page.url });
      }
    }
    return redirects;
  });

  // CSS
  eleventyConfig.addWatchTarget("./src/css/");

  // Data
  // Accessibility tests come from @nysds/components/a11y-tests.json. See
  // src/_11ty/a11yTestsSource.js. src/_data/a11yTests.js holds the tests.
  const a11yTestsData = loadA11yTests();
  eleventyConfig.addGlobalData("a11yCategories", a11yTestsData.categories);
  eleventyConfig.addGlobalData("a11yChecklistGroups", a11yTestsData.checklistGroups);

  // Filters
  eleventyConfig.addFilter("a11yTestCounts", a11yTestCounts);
  eleventyConfig.addFilter("authorAvatar", authorAvatar);
  eleventyConfig.addFilter("breadcrumbList", breadcrumbList);
  eleventyConfig.addFilter("byCategory", byCategory);
  eleventyConfig.addFilter("dateFeed", dateFeed);
  eleventyConfig.addFilter("dateFull", dateFull);
  eleventyConfig.addFilter("dateFullWeekday", dateFullWeekday);
  eleventyConfig.addFilter("dateISO", dateISO);
  eleventyConfig.addFilter("dateYear", dateYear);
  eleventyConfig.addFilter("dateWeekday", dateWeekday);
  eleventyConfig.addFilter("dateWeekdayDay", dateWeekdayDay);
  eleventyConfig.addFilter("editOnGitHubUrl", editOnGitHubUrl);
  eleventyConfig.addFilter("excludeDrafts", excludeDrafts);
  eleventyConfig.addFilter("excludeFuture", excludeFuture);
  eleventyConfig.addFilter("excludeNoIndex", excludeNoIndex);
  eleventyConfig.addFilter("gitLastModified", gitLastModified);
  eleventyConfig.addFilter("hasArticleTag", hasArticleTag);
  eleventyConfig.addFilter("hasReleaseTag", hasReleaseTag);
  eleventyConfig.addFilter("jsonLd", jsonLd);
  eleventyConfig.addFilter("limit", (arr, limit) => arr.slice(0, limit));
  eleventyConfig.addFilter("limit", limit);
  eleventyConfig.addFilter("offset", (arr, start) => arr.slice(start));
  eleventyConfig.addFilter("onlySeries", onlySeries);
  eleventyConfig.addFilter("shuffle", shuffle);
  eleventyConfig.addFilter("sortBySeriesOrder", sortBySeriesOrder);
  // Trims leading/trailing blank lines and removes common indentation,
  // while preserving interior blank lines and relative indentation.
  eleventyConfig.addFilter("trimCode", (str) => {
    const lines = String(str ?? "")
      .replace(/\r\n/g, "\n")
      .replace(/^(?:[ \t]*\n)+/, "")
      .replace(/(?:\n[ \t]*)+$/, "")
      .split("\n");
    const indents = lines
      .filter((l) => l.trim())
      .map((l) => l.match(/^[ \t]*/)[0].length);
    const min = indents.length ? Math.min(...indents) : 0;
    return lines.map((l) => (l.trim() ? l.slice(min) : "")).join("\n");
  });

  // Markdown ends an HTML block at a blank line, wrapping what follows in <p>.
  // Swap each newline that precedes another newline for an entity so the
  // rendered <pre> keeps its blank lines without any blank lines in the source.
  eleventyConfig.addFilter("preserveBlankLines", (str) =>
    String(str ?? "").replace(/\n(?=[ \t]*\n)/g, "&#10;").replace(/&#10;[ \t]+\n/g, "&#10;\n"),
  );

  // Rendered previews are raw HTML; blank lines would end the markdown HTML
  // block and wrap the rest in <p>, so drop them (insignificant in markup).
  eleventyConfig.addFilter("stripBlankLines", (str) =>
    String(str ?? "").replace(/^[ \t]*\n/gm, ""),
  );

  // Pagefind
  eleventyConfig.on("eleventy.after", () => {
    execSync(`npx pagefind --site _site --glob \"**/*.html\"`, {
      encoding: "utf-8",
    });
  });

  // Image compression on watch
  // Runs before every build (including watch rebuilds)
  eleventyConfig.on("eleventy.before", async () => {
    warnUntestedComponents();
    await import("./scripts/compress-images.js");
  });

  // Passthrough copy
  eleventyConfig.addPassthroughCopy({ "./src/static/": "/" });
  eleventyConfig.addPassthroughCopy("./src/assets/img/");
  eleventyConfig.addPassthroughCopy("./src/assets/i/"); // Images reference in pages
  eleventyConfig.addPassthroughCopy("./src/assets/fonts/");
  eleventyConfig.addPassthroughCopy("./src/assets/css/");
  eleventyConfig.addPassthroughCopy("./src/assets/js/");
  eleventyConfig.addPassthroughCopy("./src/assets/files/");
  eleventyConfig.addPassthroughCopy("./src/assets/nysa11y/");
  eleventyConfig.addPassthroughCopy("./src/robots.txt");
  eleventyConfig.addPassthroughCopy("./src/favicon.svg");
  eleventyConfig.addPassthroughCopy("./src/favicon.ico");
  eleventyConfig.addPassthroughCopy("./src/apple-touch-icon.png");
  eleventyConfig.addPassthroughCopy("./CNAME");
  eleventyConfig.addPassthroughCopy("./src/stepper-pages/");

  // Plugins
  eleventyConfig.addPlugin(eleventyPluginNavigation);
  eleventyConfig.addPlugin(eleventyPluginRss);
  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.addPlugin(timeToRead, { style: "short" });

  // Shortcodes
  eleventyConfig.addShortcode("youtube", (videoURL, title) => {
    const url = new URL(videoURL);
    const id = url.searchParams.get("v");
    return `<iframe class="yt-shortcode"
                    src="https://www.youtube-nocookie.com/embed/${id}"
                    title="YouTube video player${title ? ` for ${title}` : ""}"
                    frameborder="0"
                    allowfullscreen>
            </iframe>`;
  });

  eleventyConfig.addCollection("videoPageCollection", function (collectionApi) {
    // 1. Grab all files in your specific directory
    return collectionApi.getFilteredByGlob("./src/content/videos/*.md").sort((a, b) => {
      // 2. Sort by the 'series_order' front matter key (default to 0 if missing)
      const orderA = a.data.series_order || 0;
      const orderB = b.data.series_order || 0;
      return orderA - orderB;
    });
  });

  // ------------+
  // Base config +
  // ------------+
  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "md"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};

// Lists component pages that have no accessibility tests in
// @nysds/components. Those components get no test page or status table until
// nysds adds packages/nys-{name}/src/nys-{name}.a11y.json5.
function warnUntestedComponents() {
  const fs = require("node:fs");
  const path = require("node:path");
  const dir = path.join(__dirname, "src/content/components");
  const { components, file } = loadA11yTests();
  const untested = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, "index.md")))
    .map((d) => d.name)
    .filter((slug) => !components[slug]);
  if (untested.length) {
    console.warn(`[a11yTests] No accessibility tests in ${file} for: ${untested.join(", ")}`);
  }
}
