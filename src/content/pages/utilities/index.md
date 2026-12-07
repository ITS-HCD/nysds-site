---
permalink: /utilities/
redirect_from: /foundations/utilities/
title: "Utilities"
description: "CSS utility classes for grid, layout, spacing, visibility, and responsive behavior in the NYS Design System."
section: Utilities
layout: layouts/3-col.njk
navOrder: 1
---

{% block content %}

<section id="overview">

# Utilities

Utility classes are single-purpose CSS classes that apply one specific style — like hiding an element, adding spacing, or controlling layout direction. They're available through `@nysds/styles` and complement NYSDS components by handling the layout and spacing between them.

All utility classes use the `nys-` prefix. Most support [responsive variants](/utilities/responsive/) that let you apply styles at specific breakpoints.

</section>

<section id="utility-categories">

<a class="card card--horizontal" href="/utilities/grid">
    <div class="card__inner">
    <div class="card__media">
        <img src="/assets/img/components/grid.svg" alt="">
    </div>
    <div class="card__content">
        <div class="card__eyebrow">
            Utilities
        </div>
        <div class="card__title">
            Layout Grid
        </div>
        <div class="card__desc">
        Use our flexible grid system to structure website content. The grid is mobile-first, powered by flexbox, and based on a 12-column system.<br>
        <nys-icon name="arrow_forward" size="5xl"></nys-icon>
        </div>
    </div>
    </div>
</a>

<div class="nys-grid-row nys-grid-gap" style="--nys-card-height: 100%">
<nys-card
    class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
    heading="Display"
    description="Control element visibility and display behavior"
    href="/utilities/display/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Flexbox"
  description="Build flexible one-dimensional layouts with alignment and ordering"
  href="/utilities/flex/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Float"
  description="Float elements left or right within a container"
  href="/utilities/float/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Margin &amp; Padding"
  description="Add consistent spacing inside and outside elements"
  href="/utilities/margin-padding/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Opacity"
  description="Control element transparency"
  href="/utilities/opacity/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Overflow"
  description="Manage content overflow and scrolling behavior"
  href="/utilities/overflow/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Position"
  description="Control element positioning (static, relative, absolute, fixed, sticky)"
  href="/utilities/position/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Responsive"
  description="Apply utility classes at specific screen-width breakpoints"
  href="/utilities/responsive/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Typography"
  description="Apply font size, weight, and style presets"
  href="/utilities/typography/"
></nys-card>
<nys-card
  class="nys-grid-col-12 nys-tablet:nys-grid-col-4"
  heading="Z-index"
  description="Control stacking order of overlapping elements"
  href="/utilities/zindex/"
></nys-card>

</section>

{% endblock %}

{% block styles %}
{% endblock %}

{% block scripts %}
{% endblock %}
