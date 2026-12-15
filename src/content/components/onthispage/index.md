---
permalink: /components/onthispage/
title: On this page
description: An in-page navigation that lists the headings on a page and links to each section.
image: /assets/img/components/onthispage.svg
image_alt: An illustration of an on this page navigation.
image_header: /assets/img/components/onthispage-header.svg
stable: true
figma_link: https://www.figma.com/design/U2QpuSUXRTxbgG64Fzi9bu/%F0%9F%92%A0-NYS-Design-System?node-id=32122-2750&t=rGlnSJ2BC8Udcq21-4
---

{% extends "layouts/component.njk" %}

{% block longdescription %}

The `<nys-onthispage>` component builds a list of links from the headings on a page. Users can jump to a section, and the link for the section in view is highlighted as they scroll. It doesn't render with fewer than two trackable headings.

{% endblock %}

{% block example %}
{% set preview %}
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-onthispage scope="#onthispage-example" headingTracker="h4"></nys-onthispage>
    </aside>

    <article id="onthispage-example" class="nys-desktop:nys-grid-col-fill">
      <h3>Apply for a permit</h3>

      <h4>Eligibility</h4>
      <p>You must be a New York State resident aged 18 or older.</p>

      <h4>How to apply</h4>
      <p>Complete the online form and upload your supporting documents.</p>

      <h4>Required documents</h4>
      <p>Bring a valid proof of identity and proof of address.</p>

      <h4>What happens next</h4>
      <p>We review applications within 10 business days.</p>
    </article>

  </div>
</div>
{% endset %}
{% set showTip = true %}
{% set backgroundSolid = true %}
{% set code %}
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-onthispage></nys-onthispage>
    </aside>

    <main class="nys-desktop:nys-grid-col-fill">
      <h3>Apply for a permit</h3>

      <h2>Eligibility</h2>
      <p>You must be a New York State resident aged 18 or older.</p>

      <h2>How to apply</h2>
      <p>Complete the online form and upload your supporting documents.</p>

      <h2>Required documents</h2>
      <p>Bring a valid proof of identity and proof of address.</p>

      <h2>What happens next</h2>
      <p>We review applications within 10 business days.</p>
    </main>

  </div>
</div>
{% endset %}
{% include "partials/code-preview.njk" %}
{% endblock %}

{% block accessibility %}

The `<nys-onthispage>` component includes the following accessibility features:

- Links are wrapped in a `<nav>` landmark that is labeled by the visible heading
- The link for the active section has `aria-current="location"`
- Clicking a link moves focus to the target heading, so keyboard and screen reader users land in the right section
- The target heading gets a temporary `tabindex="-1"` so it can take focus. It's removed on blur
- Smooth scrolling is turned off automatically for users with `prefers-reduced-motion` enabled
- Every link is a real anchor with an `href` that points to the heading `id`
- Place the component before `<main>` in the source so reading and tab order match its position above the content on mobile and tablet. Use the grid and `order` classes to move it to the side on desktop
{% endblock %}

{% block options %}

<nys-alert heading="Read before adding this component" type="info">
  <p>Placement matters, especially on mobile and tablet. See <a href="#page-layout">Page layout</a> before you build.</p>
</nys-alert>

### How the list is generated

The component creates the list from your page's headings and updates it as they change. It skips headings that are hidden, empty, inside a `<nys-accordion>`, or marked with `data-nys-onthispage-ignore`.

### Scope

Headings inside `<main>` are tracked by default. Set `scope` to a CSS selector, like `#guide`, to track a different container. If it matches more than one element, the first is used.
{% set showTip = false %}
{% set backgroundSolid = true %}
{% set preview %}
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-onthispage scope="#scope-example" headingTracker="h4"></nys-onthispage>
    </aside>

    <article id="scope-example" class="nys-desktop:nys-grid-col-fill">
      <h3>Apply for a permit</h3>

      <h4>Eligibility</h4>
      <p>You must be a New York State resident aged 18 or older.</p>

      <h4>How to apply</h4>
      <p>Complete the online form and upload your supporting documents.</p>
    </article>

  </div>
</div>
{% endset %}
{% set code %}
<nys-onthispage scope="#guide"></nys-onthispage>

<article id="guide">
  <h2>Eligibility</h2>
  <h2>How to apply</h2>
</article>
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = true %}
{% set codeLanguage = "html" %}
{% include "partials/code-preview.njk" %}

### Heading level

`h2` headings are tracked by default. Set `headingTracker` to `h3` through `h6` to track a different level. `h1` is never tracked.
{% set preview %}
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-onthispage headingTracker="h3" scope="#onthispage-level"></nys-onthispage>
    </aside>
    <article id="onthispage-level" class="nys-desktop:nys-grid-col-fill">
      <h3>This is a &lt;h3&gt; tag</h3>
      <h3>This is another &lt;h3&gt; tag</h3>
      <h3>This is also a &lt;h3&gt; tag</h3>
      <h4>This is a &lt;h4&gt; tag</h4>
    </article>
  </div>
</div>
{% endset %}
{% set code %}
<nys-onthispage headingTracker="h3"></nys-onthispage>
{% endset %}
{% set codeLanguage = "html" %}
{% set codeExpanded = false %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Excluding a heading

Add `data-nys-onthispage-ignore` to a heading, <!-- or to a parent or grandparent container, --> to leave it out of the navigation. <!-- Every heading inside that container is excluded too.-->

<!-- For example, adding it to a `<div>` excludes every heading inside it. -->
{% set preview %}
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-onthispage scope="#onthispage-ignore" headingTracker="h4"></nys-onthispage>
    </aside>
    <section nys-desktop:nys-grid-col-fill id="onthispage-ignore">
      <h3>Eligibility</h3>
      <div>
        <h4 data-nys-onthispage-ignore>Related links</h4>
        <div>
          <h4>External resources</h4>
        </div>
      </div>
      <h4>How to apply</h4>
    </section>
  </div>
</div>
{% endset %}
{% set code %}
<nys-onthispage></nys-onthispage>

<main>
  <h1>Eligibility</h1>

  <div>
    <h2 data-nys-onthispage-ignore>Related links</h2>
    <div>
      <h2>External resources</h2>
    </div>
  </div>

  <h2>How to apply</h2>
</main>
{% endset %}
{% set codeLanguage = "html" %}
{% set codeExpanded = false %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Page layout

<nys-alert heading="Placement on desktop" type="info">
  <p>On desktop, place the component in a side column (for left-to-right languages):</p>
  <ul>
    <li><strong>Left</strong> by default.</li>
    <li><strong>Right</strong> if the site has vertical navigation. Keep it on the right on every page, even when the vertical navigation isn't shown.</li>
  </ul>
</nys-alert>
<br/>
<nys-alert heading="Always show this component on mobile and tablet" type="warning">
  <p>Don't hide it on small screens. Put each side navigation in its own <code>&lt;aside&gt;</code> and place the asides before <code>&lt;main&gt;</code> so they sit above the content. Add <code>nys-desktop:nys-order-last</code> to the "on this page" <code>&lt;aside&gt;</code> to move it to the right on desktop.</p>
</nys-alert>

<br/>

On mobile and tablet, the navigation stacks above the content. On desktop, it moves to a side column. Use the [`nys-order-*` utility classes](/utilities/grid/#order) to set its visual position. Use `nys-desktop:nys-grid-col-auto` on the side columns. A fixed width like `col-2` is too narrow, so the nav overflows.

{% set preview = "" %}
{% set code %}
<div class="nys-grid-container">
  <h1 class="nys-grid-row">Welcome to the Empire State of Mind</h1>
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-verticalnav heading="NYS Info" headingLevel="h2">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/explore">About</a></li>
          <li>
            <h3>Season Explore</h3>
            <ul>
              <li><a href="">Spring</a></li>
              <li><a href="">Summer</a></li>
              <li><a href="">Fall</a></li>
              <li><a href="">Winter</a></li>
            </ul>
          </li>
        </ul>
      </nys-verticalnav>
    </aside>

    <aside class="nys-desktop:nys-grid-col-auto nys-order-first nys-desktop:nys-order-last">
      <nys-onthispage offset="24" scope="#onthispage-layout"></nys-onthispage>
    </aside>

    <main id="onthispage-layout" class="nys-desktop:nys-grid-col-fill">
      <h2>Apple picking season</h2>
      <p>Orchards from the Hudson Valley to the Finger Lakes are open.</p>
      <h2>Pizza by the slice</h2>
      <p>Fold it. Do not eat it with a fork!</p>
      <h2>Road trip to Niagara Falls</h2>
      <p>Pack snacks and enjoy one of the most beautiful natural wonders in the world.</p>
    </main>
  </div>
</div>
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = false %}
{% set codeLanguage = "html" %}
{% include "partials/code-preview.njk" %}

### Sticky behavior

The component is already sticky. Place it directly inside the `<aside>`, without a wrapper `<div>`, which has no extra height for it to stick in. You don't need to add `position: sticky`.

### Disable Sticky

The navigation is sticky by default and stays at the top of the viewport as the user scrolls. This only applies on viewports 480px or wider. Set `disableSticky` to let it scroll with the page.

{% set preview %}
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-onthispage disableSticky scope="#onthispage-sticky" headingTracker="h3"></nys-onthispage>
    </aside>
    <article id="onthispage-sticky">
      <h3>Eligibility</h3>
      <p>You must be a New York State resident aged 18 or older.</p>
      <h3>How to apply</h3>
      <p>Complete the online form and upload your supporting documents.</p>
    </article>
  </div>
</div>
{% endset %}
{% set code %}
<nys-onthispage disableSticky></nys-onthispage>
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = false %}
{% set codeLanguage = "html" %}
{% include "partials/code-preview.njk" %}

### Offset

`offset` is the distance in pixels from the top of the viewport to the trigger line. A heading becomes active when its top edge reaches this line. It also sets `scroll-margin-top` on tracked headings and `top` on the sticky navigation. The default is `80`.

Increase `offset` if the page has a fixed header, so headings don't end up behind it after a click.

### Custom heading

Set `heading` to change the title above the list. The default is "On this page".
{% set preview %}
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-onthispage heading="In this guide" scope="#onthispage-heading" headingTracker="h3"></nys-onthispage>
    </aside>
    <article id="onthispage-heading" class="nys-desktop:nys-grid-col-fill">
      <h3>Eligibility</h3>
      <p>You must be a New York State resident aged 18 or older.</p>
      <h3>How to apply</h3>
      <p>Complete the online form and upload your supporting documents.</p>
      <h3>What happens next</h3>
      <p>We review applications within 10 business days.</p>
    </article>
  </div>
</div>
{% endset %}
{% set code %}
<nys-onthispage heading="In this guide"></nys-onthispage>
{% endset %}
{% set codeLanguage = "html" %}
{% set codeExpanded = false %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Heading ids

Links point to the heading `id`. If a heading has none, one is generated from its text, like `#how-to-apply`. Duplicates get a number, like `#how-to-apply-2`. Ids you set are never changed.
{% set preview = "" %}
{% set code %}
<h2 id="eligibility">Eligibility</h2>  <!-- #eligibility -->
<h2>How to apply</h2>                  <!-- #how-to-apply -->
<h2>How to apply</h2>                  <!-- #how-to-apply-2 -->
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = true %}
{% set codeLanguage = "html" %}
{% include "partials/code-preview.njk" %}

### Updating the URL

Set `hashBehavior` to control what happens to the URL when a link is clicked.

- `none`: leaves the URL alone _(default)_
- `hash`: adds a history entry for each click
- `replace`: updates the URL without adding a history entry
{% set code %}
<nys-onthispage hashBehavior="replace"></nys-onthispage>
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = false %}
{% set codeLanguage = "html" %}
{% include "partials/code-preview.njk" %}

### Smooth scrolling

Links scroll smoothly by default. Set `disableSmoothScroll` to jump straight to the section. Users with `prefers-reduced-motion` enabled always get instant scrolling.
{% set preview %}{% endset %}
{% set code %}
<nys-onthispage disableSmoothScroll></nys-onthispage>
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = false %}
{% set codeLanguage = "html" %}
{% include "partials/code-preview.njk" %}

{% endblock %}

{% block properties %}

<nys-table striped>
  <table>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
    <tr>
      <td><code>id</code></td>
      <td>string</td>
      <td><code>""</code> (auto-generated)</td>
    </tr>
    <tr>
      <td><code>headingTracker</code></td>
      <td><code>"h2"</code> | <code>"h3"</code> | <code>"h4"</code> | <code>"h5"</code> | <code>"h6"</code></td>
      <td><code>"h2"</code></td>
    </tr>
    <tr>
      <td><code>heading</code></td>
      <td>string</td>
      <td><code>"On this page"</code></td>
    </tr>
    <tr>
      <td><code>scope</code></td>
      <td>string (CSS selector)</td>
      <td><code>"main"</code></td>
    </tr>
    <tr>
      <td><code>disableSticky</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>offset</code></td>
      <td>number (px)</td>
      <td><code>80</code></td>
    </tr>
    <tr>
      <td><code>disableSmoothScroll</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>hashBehavior</code></td>
      <td><code>"none"</code> | <code>"hash"</code> | <code>"replace"</code></td>
      <td><code>"none"</code></td>
    </tr>
  </table>
</nys-table>

<nys-table striped>
  <table>
    <tr>
      <th>Attribute</th>
      <th>Used on</th>
      <th>Description</th>
    </tr>
    <tr>
      <td><code>data-nys-onthispage-ignore</code></td>
      <td>Heading (<code>h2</code> to <code>h6</code>) or any container</td>
      <td>Leaves the heading, or every heading inside the container, out of the list.</td>
    </tr>
  </table>
</nys-table>

{% endblock %}

{% block cssvariables %}{% include "partials/css-vars.njk" %}{% endblock %}

{% block events %}

<nys-alert type="info"><span>Some components emit `nys-` events with a `detail` object instead of relying on native events alone. Pick one approach per interaction. Don't mix native and `nys-` listeners for the same thing.</span></nys-alert>

The `<nys-onthispage>` component emits **one** custom event:

### Event details

<nys-table striped>
  <table>
    <tr>
      <th>Name</th>
      <th>Description</th>
      <th>Return details</th>
    </tr>
    <tr>
      <td><code>nys-click</code></td>
      <td>Fired when a link is activated.</td>
      <td>
        <ul>
          <li><code>id</code> (string): The <code>id</code> of the target heading.</li>
          <li><code>label</code> (string): The link text, taken from the heading text.</li>
          <li><code>index</code> (number): The zero-based position of the link in the list.</li>
        </ul>
      </td>
    </tr>
  </table>
</nys-table>

<br/>

You can listen to this event using JavaScript:
{% set code %}
// Select the onthispage component
const toc = document.querySelector("nys-onthispage");

// Listen for link activation
toc.addEventListener("nys-click", (event) => {
  const { id, label, index } = event.detail;

  /**
  * In the first example on this page, clicking "How to apply" logs:
  * Clicked "How to apply" (#how-to-apply, position 1)
  */
  console.log(`Clicked "${label}" (#${id}, position ${index})`);
});
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = true %}
{% set codeLanguage = "js" %}
{% include "partials/code-preview.njk" %}

{% endblock %}

{% block dependencies %}

This component has no dependencies on other NYSDS components.

{% endblock %}

{% block updates %}{% endblock %}
