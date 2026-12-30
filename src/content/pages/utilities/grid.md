---
permalink: /utilities/grid/
redirect_from: /foundations/utilities/grid/
title: Grid
description: A responsive 12-column flexbox grid system for structuring page layouts in the NYS Design System.
section: Utilities
layout: layouts/3-col.njk
---

{% block content %}

<section id="how-it-works">

# Grid

Use our flexible grid system to structure website content. The grid is mobile-first, powered by flexbox, and based on a 12-column system.

## How it works

The grid system uses a series of containers, rows, and columns to lay out and align content. The following row and corresponding code are an example of and in-depth look at how the grid comes together.

{% set preview %}
<div class="docs-grid-example">
  <div class="nys-grid-container">
    <div class="nys-grid-row">
      <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
      <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
      <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
    </div>
  </div>
</div>{% endset %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

This example code creates three equal-width columns on tablet, desktop, and widescreen devices by using our predefined grid classes. Those columns are centered in the page with the parent `nys-grid-container` container.

The following sections break the layout grid down and describe how it works.

### Containers, rows, and columns

**Containers:** `nys-grid-container` centers the container and gives it a maximum width of `nys-desktop` (1024px). If you would like the grid to span the full width of the page, do not use `nys-grid-container`.

- `nys-grid-container` can also accept any breakpoint width: `nys-mobile-lg`, `nys-tablet`, and `nys-desktop`.
- By default, `nys-grid-container` has a `padding-x` of 2 at narrow widths, and a `padding-x` of 4 at `nys-desktop` and wider.

**Rows:** Columns must have a `nys-grid-row` as a parent.

**Columns:** `nys-grid-col-[1-12]` indicates the number of columns the item spans out of a possible 12 per row. So, if you want three equal-width columns across, use `nys-grid-col-4` for each item.

### Additional functionality

- **Equal-width columns:** With flexbox, grid columns without a specified width will display as equal-width columns. For example, four instances of `nys-grid-col` will display as one-quarter-width columns across all sizes. Refer to the [auto-layout columns](#auto-layout-columns) section for more examples.
- **Gutters:** Rows and columns don’t have any gutters by default, but gutters can be added by including `nys-grid-gap-2px`, `nys-grid-gap`, or `nys-grid-gap-300` at the row level. Refer to [gutters](#gutters) for more info.
- **Media queries:** Grid breakpoints are based on minimum-width media queries, meaning they apply to that specific width and all greater widths (e.g., `nys-tablet:nys-grid-col-4` applies to tablet, desktop, and widescreen devices but not at `nys-mobile-lg` or any width below the tablet breakpoint). Refer to [responsive classes](#responsive-classes) for a full list.
</section>

<section id="auto-layout-columns">

## Auto layout columns

### Variable-width content

`.nys-grid-col-auto` items fit the natural width of their content.

`.nys-grid-col` and `.nys-grid-col-fill` items flex to fill the available space as illustrated in the following example row and code.

{% set preview %}
<div class="docs-grid-example">
  <div class="nys-grid-container">
    <div class="nys-grid-row">
      <div class="nys-grid-col-auto">.nys-grid-col-auto</div>
      <div class="nys-grid-col-fill">.nys-grid-col-fill</div>
    </div>
  </div>
</div>{% endset %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

</section>
<section id="responsive-classes">

## Responsive classes

### Same at all breakpoints

For columns that should maintain the same proportion at any viewport width, use the `.nys-grid-col` and `.nys-grid-col-*` classes. Specify a numbered class when you need a column of a specific width; otherwise, use `.nys-grid-col`.

`.nys-grid-col-[1-12]` sets a fixed width of \[n\] grid columns in a 12-column grid.

{% set preview %}
<div class="nys-grid-row border-left bg-white">
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">1</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">2</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">3</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">4</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">5</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">6</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">7</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">8</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">9</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">10</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">11</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">12</div>
  </div>
</div>
<div class="docs-grid-example">
<div class="nys-grid-row">
  <div class="nys-grid-col-1">.nys-grid-col-1</div>
  <div class="nys-grid-col-2">.nys-grid-col-2</div>
  <div class="nys-grid-col-3">.nys-grid-col-3</div>
  <div class="nys-grid-col-4">.nys-grid-col-4</div>
  <div class="nys-grid-col-2">.nys-grid-col-2</div>
</div>
<div class="nys-grid-row">
  <div class="nys-grid-col-8">.nys-grid-col-8</div>
  <div class="nys-grid-col-2">.nys-grid-col-2</div>
  <div class="nys-grid-col-2">.nys-grid-col-2</div>
</div>
</div>{% endset %}
{% set code%}
<div class="nys-grid-row">
  <div class="nys-grid-col-1">.nys-grid-col-1</div>
  <div class="nys-grid-col-2">.nys-grid-col-2</div>
  <div class="nys-grid-col-3">.nys-grid-col-3</div>
  <div class="nys-grid-col-4">.nys-grid-col-4</div>
  <div class="nys-grid-col-2">.nys-grid-col-2</div>
</div>
<div class="nys-grid-row">
  <div class="nys-grid-col-8">.nys-grid-col-8</div>
  <div class="nys-grid-col-2">.nys-grid-col-2</div>
  <div class="nys-grid-col-2">.nys-grid-col-2</div>
</div>{% endset %}
{% include "partials/code-preview.njk" %}


### Stacked columns at narrow widths
Columns are full-width until the narrowest breakpoint specified in a `.nys-grid-col` class. For instance, using a single set of `nys-tablet:nys-grid-col-*` classes, you can create a basic grid system that starts out stacked before displaying as columns at the tablet breakpoint (`nys-tablet:`) as illustrated in the following rows and corresponding code.

{% set preview %}<div class="docs-grid-example">
  <div class="nys-grid-row">
    <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
    <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
    <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
  </div>
  <div class="nys-grid-row">
    <div class="nys-tablet:nys-grid-col-4">.nys-tablet:nys-grid-col-4</div>
    <div class="nys-tablet:nys-grid-col-8">.nys-tablet:nys-grid-col-8</div>
  </div>
</div>{% endset %}
{% set code %}<div class="nys-grid-row">
  <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
  <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
  <div class="nys-tablet:nys-grid-col">.nys-tablet:nys-grid-col</div>
</div>
<div class="nys-grid-row">
  <div class="nys-tablet:nys-grid-col-4">.nys-tablet:nys-grid-col-4</div>
  <div class="nys-tablet:nys-grid-col-8">.nys-tablet:nys-grid-col-8</div>
</div>
{% endset %}
{% include "partials/code-preview.njk" %}

### Mix and match
Don't want your columns to simply stack in some breakpoints? Use a combination of different classes for each breakpoint as needed. See the following example rows and corresponding code for a better idea of how it all works.

{% set preview %}
<div class="nys-grid-row border-left bg-white">
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">1</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">2</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">3</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">4</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">5</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">6</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">7</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">8</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">9</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">10</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">11</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">12</div>
  </div>
</div>
<div class="docs-grid-example">
<div class="nys-grid-row">
  <div class="nys-tablet:nys-grid-col-8">.nys-tablet:nys-grid-col-8</div>
  <div class="nys-grid-col-6 nys-tablet:nys-grid-col-4">.nys-grid-col-6 .nys-tablet:nys-grid-col-4</div>
</div>
Stack the columns on mobile by making one full-width and the other half-width
<div class="nys-grid-row">
  <div class="nys-grid-col-6 nys-tablet:nys-grid-col-4">.nys-grid-col-6 .nys-tablet:nys-grid-col-4</div>
  <div class="nys-grid-col-6 nys-tablet:nys-grid-col-4">.nys-grid-col-6 .nys-tablet:nys-grid-col-4</div>
  <div class="nys-grid-col-6 nys-tablet:nys-grid-col-4">.nys-grid-col-6 .nys-tablet:nys-grid-col-4</div>
</div>
Columns start at 50% wide on mobile and bump up to 33.3% wide on desktop
<div class="nys-grid-row">
  <div class="nys-grid-col-6">.nys-grid-col-6</div>
  <div class="nys-grid-col-6">.nys-grid-col-6</div>
</div>
Columns are always 50% wide, on mobile and desktop
</div>{% endset %}
{% set code%}<!-- Stack the columns on mobile by making one full-width and the other half-width -->
<div class="nys-grid-row">
  <div class="nys-tablet:nys-grid-col-8">.nys-tablet:nys-grid-col-8</div>
  <div class="nys-grid-col-6 nys-tablet:nys-grid-col-4">.nys-grid-col-6 .nys-tablet:nys-grid-col-4</div>
</div>
<!-- Columns start at 50% wide on mobile and bump up to 33.3% wide on desktop -->
<div class="nys-grid-row">
  <div class="nys-grid-col-6 nys-tablet:nys-grid-col-4">.nys-grid-col-6 .nys-tablet:nys-grid-col-4</div>
  <div class="nys-grid-col-6 nys-tablet:nys-grid-col-4">.nys-grid-col-6 .nys-tablet:nys-grid-col-4</div>
  <div class="nys-grid-col-6 nys-tablet:nys-grid-col-4">.nys-grid-col-6 .nys-tablet:nys-grid-col-4</div>
</div>
<!-- Columns are always 50% wide, on mobile and desktop -->
<div class="nys-grid-row">
  <div class="nys-grid-col-6">.nys-grid-col-6</div>
  <div class="nys-grid-col-6">.nys-grid-col-6</div>
</div>
{% endset %}
{% include "partials/code-preview.njk" %}

</section>
<section id="offsetting-columns">

## Offsetting columns
`.nys-grid-offset-[1-12]` offsets an item by the specified number of grid columns as shown in the following example. Additionally, if you don't wish to offset an item you can use `.nys-grid-offset-none`

{% set preview%}
<div class="nys-grid-row border-left bg-white">
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">1</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">2</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">3</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">4</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">5</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">6</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">7</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">8</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">9</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">10</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">11</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">12</div>
  </div>
</div>
<div class="docs-grid-example">
  <div class="nys-grid-row">
    <div class="nys-grid-col-8 nys-grid-offset-4">.nys-grid-col-8.nys-grid-offset-4</div>
  </div>
</div>{% endset %}
{% set code%}<div class="nys-grid-row">
  <div class="nys-grid-col-8 nys-grid-offset-4">.nys-grid-col-8.nys-grid-offset-4</div>
</div>
{% endset %}
{% include "partials/code-preview.njk" %}

</section>
<section id="column-wrapping">

## Column wrapping
Items wrap when the sum of the grid columns is more than 12 as shown in the following example.

{% set preview %}<div class="nys-grid-row border-left bg-white">
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">1</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">2</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">3</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">4</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">5</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">6</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">7</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">8</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">9</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">10</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">11</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">12</div>
  </div>
</div>
<div class="docs-grid-example">
  <div class="nys-grid-row">
    <div class="nys-grid-col-8">.nys-grid-col-8</div>
    <div class="nys-grid-col-3">.nys-grid-col-3</div>
    <div class="nys-grid-col-5">.nys-grid-col-5</div>
  </div>
</div>{% endset %}

{% set code %}<div class="nys-grid-row">
  <div class="nys-grid-col-8">.nys-grid-col-8</div>
  <div class="nys-grid-col-3">.nys-grid-col-3</div>
  <div class="nys-grid-col-5">.nys-grid-col-5</div>
</div>{% endset %}
{% include "partials/code-preview.njk" %}

</section>
<section id="order">

## Order

Order utilities change the visual order of grid columns without changing the DOM order. Use `.nys-order-first` to move a column to the beginning, `.nys-order-last` to the end, or `.nys-order-0` through `.nys-order-11` for specific positions. Apply them directly to `.nys-grid-col-*` items inside a `.nys-grid-row`.

<nys-table striped>
<table>
<thead>
<tr>
<th>Class</th>
<th>CSS value</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>.nys-order-first</code></td>
<td><code>order: -1</code></td>
</tr>
<tr>
<td><code>.nys-order-last</code></td>
<td><code>order: 999</code></td>
</tr>
<tr>
<td><code>.nys-order-initial</code></td>
<td><code>order: 0</code></td>
</tr>
<tr>
<td><code>.nys-order-0</code> – <code>.nys-order-11</code></td>
<td><code>order: 0</code> – <code>order: 11</code></td>
</tr>
</tbody>
</table>
</nys-table>

All order utilities support [responsive prefixes](/utilities/responsive/) (e.g., `nys-tablet:nys-order-first`). For example, you can keep the DOM order on mobile and reorder columns at the tablet breakpoint and wider. Also see [Flexbox order](/utilities/flex/#order).

{% set preview %}

<div class="nys-grid-row nys-grid-gap-2px">
    <div class="nys-grid-col-auto nys-order-11">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 1</span>
        <span class="utility-class">.nys-order-11</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-10">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 2</span>
        <span class="utility-class">.nys-order-10</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-9">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 3</span>
        <span class="utility-class">.nys-order-9</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-8">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 4</span>
        <span class="utility-class">.nys-order-8</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-7">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 5</span>
        <span class="utility-class">.nys-order-7</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-6">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 6</span>
        <span class="utility-class">.nys-order-6</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-5">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 7</span>
        <span class="utility-class">.nys-order-5</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-4">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 8</span>
        <span class="utility-class">.nys-order-4</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-3">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 9</span>
        <span class="utility-class">.nys-order-3</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-2">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 10</span>
        <span class="utility-class">.nys-order-2</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-1">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 11</span>
        <span class="utility-class">.nys-order-1</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-0">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 12</span>
        <span class="utility-class">.nys-order-0</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-initial">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 13</span>
        <span class="utility-class">.nys-order-initial</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-last">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 14</span>
        <span class="utility-class">.nys-order-last</span>
      </div>
    </div>
    <div class="nys-grid-col-auto nys-order-first">
      <div class="padding-x-1 padding-y-1 border border-secondary-light bg-white margin-y-1px nys-display-flex nys-flex-column nys-flex-align-start">
        <span class="font-lang-3xs text-red-warm-50v margin-bottom-2">initial: 15</span>
        <span class="utility-class">.nys-order-first</span>
      </div>
    </div>
</div>
{% endset %}
{% set code %}<div class="nys-grid-row">
  <div class="nys-grid-col nys-order-11"></div>
  <div class="nys-grid-col nys-order-10"></div>
  <div class="nys-grid-col nys-order-9"></div>
  <div class="nys-grid-col nys-order-8"></div>
  <div class="nys-grid-col nys-order-7"></div>
  <div class="nys-grid-col nys-order-6"></div>
  <div class="nys-grid-col nys-order-5"></div>
  <div class="nys-grid-col nys-order-4"></div>
  <div class="nys-grid-col nys-order-3"></div>
  <div class="nys-grid-col nys-order-2"></div>
  <div class="nys-grid-col nys-order-1"></div>
  <div class="nys-grid-col nys-order-0"></div>
  <div class="nys-grid-col nys-order-initial"></div>
  <div class="nys-grid-col nys-order-last"></div>
  <div class="nys-grid-col nys-order-first"></div>
</div>{% endset %}
{% include "partials/code-preview.njk" %}

</section>
<section id="gutters">

## Gutters
### Default gutter

Add `nys-grid-gap` to a grid row to add a gap (or gutter) between each column in the row. The default gap width sets a column gap of 0.5rem and a row gap of 1rem, then 1rem and 2rem at 64em (`desktop` and higher).

{% set preview%}<div class="nys-grid-row border-left bg-white">
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">1</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">2</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">3</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">4</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">5</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">6</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">7</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">8</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">9</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">10</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">11</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">12</div>
  </div>
</div>
<div class="docs-grid-example margin-top-2">
  <div class="nys-grid-row nys-grid-gap">
    <div class="nys-grid-col-4">
      <div>.nys-grid-col-4</div>
    </div>
    <div class="nys-grid-col-4">
      <div>.nys-grid-col-4</div>
    </div>
    <div class="nys-grid-col-4">
      <div>.nys-grid-col-4</div>
    </div>
  </div>
</div>{% endset%}
{% set code%}<div class="nys-grid-row nys-grid-gap">
  <div class="nys-grid-col-4">
    <div>.nys-grid-col-4</div>
  </div>
  <div class="nys-grid-col-4">
    <div>.nys-grid-col-4</div>
  </div>
  <div class="nys-grid-col-4">
    <div>.nys-grid-col-4</div>
  </div>
</div>{% endset %}
{% include "partials/code-preview.njk" %}

### Gutter sizing

The default directional gaps are:
* `nys-grid-gap-x`
* `nys-grid-gap-y`

`nys-grid-gap-*` classes allow you to customize the gutter width. The following options are available:

*   `nys-grid-gap-1px` — 1px gap
*   `nys-grid-gap-2px` — 2px gap
*   `nys-grid-gap-50` — 4px gap (0.25rem)
*   `nys-grid-gap-100` — 8px gap (0.5rem)
*   `nys-grid-gap-150` — 12px gap (0.75rem)
*   `nys-grid-gap-200` — 16px gap (1rem)
*   `nys-grid-gap-250` — 20px gap (1.25rem)
*   `nys-grid-gap-300` — 24px gap (1.5rem)
*   `nys-grid-gap-400` — 32px gap (2rem)
*   `nys-grid-gap-500` — 40px gap (2.5rem)
*   `nys-grid-gap-600` — 48px gap (3rem)
*   `nys-grid-gap-700` — 56px gap (3.5rem)
*   `nys-grid-gap-800` — 64px gap (4rem)
*   `nys-grid-gap-1200` — 96px gap (6rem)

<nys-alert type="warning" heading="Gutter variables have changed!"  primaryLabel="See full conversion guide" primaryAction="/updates/1.18.0-release/#breaking-changes">
<p>The previous semantic gutter variables (<code>-sm</code>, <code>-md</code>, and <code>-lg</code>) and the <code>nys-grid-gap-[1-6]</code> ramp, have been updated to align with current size/space ramps. If you were previously using one of the old gutter variables, update your code to use the new options as soon as possible to avoid any issues with future releases.</p>
</nys-alert>

{% set preview %}<div class="nys-grid-row border-left bg-white">
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">1</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">2</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">3</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">4</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">5</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">6</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">7</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">8</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">9</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">10</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">11</div>
  </div>
  <div class="nys-grid-col-1 border-right">
    <div class="text-center">12</div>
  </div>
</div>
<div class="docs-grid-example">
  <div class="nys-grid-row nys-grid-gap-50">
    <div class="nys-grid-col-4">
      <div>.nys-grid-col-4</div>
    </div>
    <div class="nys-grid-col-4">
      <div>.nys-grid-col-4</div>
    </div>
    <div class="nys-grid-col-4">
      <div>.nys-grid-col-4</div>
    </div>
  </div>
</div>{% endset %}
{% set code %}<div class="nys-grid-row nys-grid-gap-50">
  <div class="nys-grid-col-4">
    <div>.nys-grid-col-4</div>
  </div>
  <div class="nys-grid-col-4">
    <div>.nys-grid-col-4</div>
  </div>
  <div class="nys-grid-col-4">
    <div>.nys-grid-col-4</div>
  </div>
</div>
{% endset %}
{% include "partials/code-preview.njk" %}

</section>
{% endblock %}

{% block styles %}
<link rel="stylesheet" href="{{ site.url | url}}/assets/css/utilities.css">
{% endblock %}

## Style Override
Style overrides are CSS custom properties exposed for customizing a component's appearance beyond the defaults. Set them on the component selector or the `:root` (recommended for grid system) to override the default styles.

`--nys-max-width--content` sets the max width of the inner content within `.nys-grid-container` (or `.nys-grid-container-[suffix]`) `> .nys-grid-row` and every header, footer, and breadcrumb component at once. Set it on `:root` so it cascades everywhere. Setting it on a single component only affects that instance.


<nys-table striped>
  <table id="grid-style-overrides" name="grid-style-overrides">
    <caption>Grid Style Overrides</caption>
    <tr>
      <th>CSS Variable</th>
      <th>Description</th>
    </tr>
    <tr>
      <td><code>--nys-max-width--content</code></td>
      <td>Overrides the max width of the inner content area on the grid container's rows and all header/footer/breadcrumb components at once. Set this at a higher level (e.g. <code>:root</code>) so it cascades down to every instance — setting it directly on one component only affects that instance. Takes priority over the size-specific variable below.</td>
    </tr>
  </table>
</nys-table>

{% set code %}
:root {
  --nys-max-width--content: 1024px;
}
{% endset %}
{% set accordionLabel = "Recommended usage" %}
{% set codeExpanded = true %}
{% set codeLanguage = "css" %}
{% include "partials/code-preview.njk" %}


{% block scripts %}
{% endblock %}