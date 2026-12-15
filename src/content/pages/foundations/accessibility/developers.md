---
permalink: /foundations/accessibility/developers/
redirect_from: /foundations/accessibility/digital-experiences/
title: Accessibility for Developers
navTitle: Developers
description: Tools, guides, and resources for building accessible websites and applications for New York State.
parent: Accessibility
layout: layouts/3-col.njk
navOrder: 1
---

{% block content %}

# Accessibility for Developers

Building accessible web applications means writing markup, styles, and interactions that work for everyone — including people using screen readers, keyboard navigation, voice control, and other assistive technologies.

The NYSDS components handle many accessibility patterns for you: ARIA attributes, keyboard interactions, focus management, and screen reader announcements. But components alone do not make an accessible page. You are responsible for the structure and content that surrounds them.

## What You Are Responsible For

Even when using NYSDS components, your pages need:

- **Logical heading hierarchy** — One `h1` per page, followed by `h2`, `h3`, etc. in order. Do not skip levels.
- **Landmark regions** — Use `<main>`, `<nav>`, `<header>`, `<footer>`, and `<aside>` so screen readers can navigate by region.
- **Meaningful link text** — "Apply for benefits" instead of "Click here." Links should make sense out of context.
- **Alternative text** — Descriptive alt text on informational images. Empty `alt=""` on decorative images.
- **Visible focus indicators** — Do not remove the default focus outline with `outline: none` unless you replace it with an equally visible indicator.
- **Language attribute** — Set `lang="en"` (or the appropriate language) on the `<html>` element.
- **Page titles** — Every page needs a unique, descriptive `<title>`.
- **Skip navigation** — Use the [`nys-skipnav` component](/components/skipnav/) to let keyboard users bypass repetitive navigation.

<section id="testing-tools">

## Testing Tools

Automated tools catch roughly 30-40% of accessibility issues. Manual testing catches the rest. Use both.

### Primary Recommended Tools

**[Accessibility Insights](https://accessibilityinsights.io/)** (Microsoft) — The best single tool for starting accessibility testing. Accessibility Insights combines automated checks, guided manual testing workflows, and detailed reporting. It works in Chrome and Edge and includes both quick scans for common issues and comprehensive assessments. Start here.

**[NVDA](https://webaim.org/articles/nvda/)** — Free screen reader for Windows. NVDA is the most common screen reader among users and is essential for understanding how your content sounds when read aloud. Navigate your pages using only the keyboard and screen reader — do not look at the screen.

### Additional Automated Testing Tools

Run these during development to catch common issues:

- **[Deque Axe](https://www.deque.com/axe/)** — Chrome and Firefox extension for quick in-browser accessibility scans.
- **[Google Lighthouse](https://developers.google.com/web/tools/lighthouse)** — Built into Chrome DevTools. Runs accessibility audits alongside performance.
- **[Wave](https://wave.webaim.org/extension/)** — Browser extension that visually overlays accessibility errors and warnings on your page.
- **[HTML CodeSniffer](https://squizlabs.github.io/HTML_CodeSniffer/)** — Bookmarklet that checks the current page against WCAG criteria in real time.
- **[a11y.css](https://ffoodd.github.io/a11y.css/)** — A CSS file that highlights potential accessibility issues by flagging problematic markup visually.

### CI/CD Integration

Incorporate automated checks into your build pipeline:

- **[Pa11y](https://pa11y.org/)** — Command-line tool for running WCAG checks in CI. Supports multiple reporters.
- **[accessibility-checker](https://www.npmjs.com/package/accessibility-checker)** — IBM's Node.js module for automated accessibility scanning. Works in test frameworks.

### Other Screen Readers

Beyond NVDA, test with:

- **VoiceOver** — Built into macOS and iOS. Activate with Cmd+F5 on Mac.
- **TalkBack** — Built into Android devices.

Test at minimum with NVDA on Windows and VoiceOver on macOS.

</section>

<section id="coding-techniques">

## Coding Techniques

### Forms

NYSDS form components ([Text Input](/components/textinput/), [Select](/components/select/), [Checkbox](/components/checkbox/), [Radio Button](/components/radiobutton/), [Textarea](/components/textarea/)) handle label association, error messaging, and required field announcements automatically. When building custom form patterns:

- Always associate labels with inputs using `for`/`id` pairs or wrapping the input in a `<label>`.
- Group related fields with `<fieldset>` and `<legend>`.
- Announce errors in context — place error text next to the field and link it with `aria-describedby`.
- Never rely on color alone to indicate errors. Include text and, where appropriate, an icon.

See [Creating Accessible Forms (WebAIM)](https://webaim.org/techniques/forms/) for a thorough reference.

### Dynamic Content

When content changes without a full page reload:

- Use `aria-live` regions to announce updates to screen readers. Use `aria-live="polite"` for non-urgent updates and `aria-live="assertive"` sparingly for critical alerts.
- Manage focus intentionally. When a modal opens, move focus into it. When it closes, return focus to the element that triggered it. NYSDS components like [`nys-modal`](/components/modal/) handle this automatically.
- Avoid moving focus unexpectedly. If a user action triggers a content change, let the user initiate the next navigation step.

#### When an action removes the focused row

If changing a status makes a row disappear from a filtered table, focus can fall back to the document. Test the whole interaction with the keyboard:

1. Turn on a filter, tab to a row's status control, and choose a status that takes the row out of the results.
2. Check that focus stays visible on a control that lets the user continue, such as the next row's action or the filter. Press **Tab** to check that navigation continues in a logical order.
3. Repeat with the only visible row. Check that focus moves to a control the user can still use, such as the filter or a button to clear it.

In this [keyboard test with sample service requests](https://spreadsheettoapp.ai/compare/service-request-app-demos#keyboard-focus), resolving the last urgent request returns focus to the filter. Pressing **Tab** then reaches **Reset**.

### Images and Media

- Informational images: `<img src="chart.png" alt="Bar chart showing 2024 application processing times by county">`
- Decorative images: `<img src="decorative-wave.svg" alt="" role="presentation">`
- Complex images (charts, diagrams): provide a text summary in the alt attribute and a detailed description nearby or linked.
- Video: include synchronized captions and a transcript.

</section>

<section id="nys-internal-resources">

<h2>NYS internal resources</h2>

<p>The following guidance, tools, and courses are available to New York State staff:</p>

<div class="nys-grid-row">
  <div class="nys-grid-col-12">
    <a class="card card--horizontal" href="https://on.ny.gov/a11yteam" target="_blank" rel="noopener" aria-label="Join ITS Accessibility Community">
      <div class="card__inner">
        <div class="card__media card__media--thin">
          <img src="/assets/img/teams-channel.svg" alt="" role="presentation" />
        </div>
        <div class="card__content">
          <div class="card__category nys-margin-b-200"><nys-badge label="For NYS staff" prefixIcon="lock_filled"></nys-badge></div>
          <div class="card__title">Join ITS Accessibility Community</div>
          <div class="card__desc">Ask questions, share findings, get alerted about internal office hours, and get help from the accessibility community across NYS agencies.</div>
        </div>
      </div>
    </a>
  </div>
</div>

<div class="nys-grid-row nys-grid-gap-300">
  <div class="nys-grid-col-12 nys-tablet:nys-grid-col-4 nys-display-flex">
    <a class="card nys-flex-fill" href="https://nysemail.sharepoint.com/:u:/r/teams/its.365.DigitalAccessibility/SitePages/Get-started.aspx?csf=1&web=1&share=IQB9OPiWlWK1QKiLwKnt_SlnAVxD3SO_eebbKlc69RlRYqc&e=vC8jYt" aria-label="Get started, by role">
      <div class="card__inner">
        <div class="card__category nys-margin-b-200"><nys-badge label="For NYS Staff" intent="neutral" size="sm" prefixIcon="lock_filled"></nys-badge></div>
        <div class="card__title">Get started, by role</div>
        <div class="card__desc">Target the accessibility priorities and resources for your individual job role.</div>
      </div>
    </a>
  </div>
  <div class="nys-grid-col-12 nys-tablet:nys-grid-col-4 nys-display-flex">
    <a class="card nys-flex-fill" href="https://nysemail.sharepoint.com/:u:/t/its.365.DigitalAccessibility/IQBIx-MmHr1GQ4uxf38xsCJ6AeLh-P7wopABIBERADnNM6o?e=hmbMw1" aria-label="Tools and Guides">
      <div class="card__inner">
        <div class="card__category nys-margin-b-200"><nys-badge label="For NYS Staff" intent="neutral" size="sm" prefixIcon="lock_filled"></nys-badge></div>
        <div class="card__title">Tools & Guides</div>
        <div class="card__desc">Get up to speed on the basics on accessibility and accessibility tools, including NYS-specific guidance.</div>
      </div>
    </a>
  </div>
  <div class="nys-grid-col-12 nys-tablet:nys-grid-col-4 nys-display-flex">
    <a class="card nys-flex-fill" href="https://nysemail.sharepoint.com/:u:/r/teams/its.365.DigitalAccessibility/SitePages/POUR%20-%202%20-%20Perceivable.aspx?csf=1&web=1&share=IQAB9ZZ94vMPRoUR8ylezZ-mAYgCg3vubPaZJHvFk_f2KfM&e=c0pJHD" aria-label="Understand WCAG">
      <div class="card__inner">
        <div class="card__category nys-margin-b-200"><nys-badge label="For NYS Staff" intent="neutral" size="sm" prefixIcon="lock_filled"></nys-badge></div>
        <div class="card__title">Understand WCAG</div>
        <div class="card__desc">Use the "POUR" principle to learn accessibility standards in plain language.</div>
      </div>
    </a>
  </div>
</div>

</section>


<section id="further-reading">

## Further Reading

- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/) — The filterable, practical version of the full guidelines.
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) — Patterns and examples for complex interactive widgets.
- [Deque University: Accessibility for Front-End Developers](https://on.ny.gov/4eksOwH) (SLMS login) — NYS-available online course.
- See our [Learning Resources](/foundations/accessibility/learn/) page for additional courses and references.

</section>

{% endblock %}

{% block styles %}
{% endblock %}

{% block scripts %}
{% endblock %}
