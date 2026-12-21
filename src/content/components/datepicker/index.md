---
permalink: /components/datepicker/
title: Datepicker
description: Allows users to select a date from a visual calendar or type a date into the input field.
image: /assets/img/components/datepicker.svg
image_alt: An illustration of a date picker.
image_header: /assets/img/components/datepicker-header.svg
stable: true
figma_link: https://www.figma.com/design/U2QpuSUXRTxbgG64Fzi9bu/%F0%9F%92%A0-NYS-Design-System?node-id=15514-6117&t=YFURmePNl1sEj6Vj-4
---

{% extends "layouts/component.njk" %}

{% block longdescription %}

The `<nys-datepicker>` component lets users select a single date by typing into the input field or choosing from a calendar popup. On Safari and mobile devices, it falls back to the native date picker.

{% endblock %}

{% block example %}
{% set preview %}
<nys-datepicker
  id="appointment-date"
  name="appointment-date"
  label="Schedule your DMV appointment"
  description="Enter in MM/DD/YYYY format"
  required
></nys-datepicker>
{% endset %}
{% set showTip = true %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% set showTip = true %}
{% include "partials/code-preview.njk" %}
{% endblock %}

{% block accessibility %}

The `<nys-datepicker>` component includes the following accessibility features:

- Built on a native `<input type="date">`, so screen readers announce the field correctly
- The calendar button has `aria-haspopup="dialog"` and `aria-expanded` to communicate popup state
- The calendar popup uses `role="dialog"` with `aria-modal` and traps focus when open
- Press **Space** on the input to open the calendar; press **Escape** to close it and return focus to the input
- **Tab** and **Shift+Tab** cycle through focusable elements inside the calendar without escaping
- When `required` is set, `aria-required="true"` is applied and validation fires on blur
- Error messages are rendered via `<nys-errormessage>` and associated with the input for assistive technology
{% endblock %}

{% block options %}

<nys-alert heading="Browser behavior" type="info">
  <p>The calendar popup does not appear in Safari or mobile browsers (iOS and Android). In those environments, users enter dates manually or use the native date picker provided by the operating system.</p>
</nys-alert>

### Value and form output

The `value` prop accepts a `Date` object or an ISO date string (`YYYY-MM-DD`). The input displays the date in `MM/DD/YYYY` format. Internally, the component stores and submits the value as a string in ISO format (`YYYY-MM-DD`).
<br /><br />
<nys-alert heading="Date object warning" type="warning">
  <p>
    Passing <code>new Date("YYYY-MM-DD")</code> to <code>value</code> can shift the date by one day. JavaScript parses that format as UTC midnight, then displays it in local time, so users west of UTC see the previous day. The component avoids this when you pass an ISO string attribute.
    <br />
    <a href="https://stackoverflow.com/questions/7556591/is-the-javascript-date-object-always-one-day-off">Read more about the off-by-one date issue</a>.
  </p>
  <p>
    Prefer setting the value as an ISO string attribute: <code>&lt;nys-datepicker value="2025-06-01"&gt;</code>. If you must use a <code>Date</code> object in JavaScript, construct it with explicit year/month/day to avoid UTC shifting: <code>new Date(2025, 5, 1)</code>.
  </p>
</nys-alert>

#### Valid value examples
{% set code %}
// Using a Date object (month is 0-indexed)
datepicker.value = new Date(2025, 5, 1); // June 1, 2025

// Using an ISO string (recommended)
datepicker.value = "2025-06-01";
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = true %}
{% set codeLanguage = "js" %}
{% include "partials/code-preview.njk" %}
{% set code %}
<nys-datepicker
  label="Benefits enrollment deadline"
  value="2025-06-01"
></nys-datepicker>
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = true %}
{% set codeLanguage = "html" %}
{% include "partials/code-preview.njk" %}

{% set code %}
// FormData submits the value as a string in YYYY-MM-DD format
// e.g. "2025-06-01"
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = true %}
{% set codeLanguage = "js" %}
{% include "partials/code-preview.njk" %}

### Width

  <nys-alert heading="Default Width Changed (version 1.19.2+)" type="warning">
    <p>The default width for datepicker has been changed from <code>md</code> to <code>full</code> starting from v1.19.2</p>
  </nys-alert>
  <br/>

Set the `width` prop to adjust the width of the input field. Supported values:

- `md`: 200px
- `lg`: 384px
- `full`: takes the full width of the parent container _(default)_
{% set preview %}
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <nys-datepicker label="Medium width" width="md"></nys-datepicker>
    <nys-datepicker label="Large width" width="lg"></nys-datepicker>
    <nys-datepicker label="Full width" width="full"></nys-datepicker>
  </div>
{% endset %}
{% set codeLanguage = "html" %}
{% set codeExpanded = false %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Custom Start Date

Set `startDate` to open the calendar to a specific month. This is helpful when the expected date is far from today, such as a fiscal year start or a future project deadline. The value must be in `YYYY-MM-DD` format.
{% set preview %}
<nys-datepicker
  label="Fiscal year start date"
  description="Select the first day of the fiscal year"
  startDate="2026-04-01"
></nys-datepicker>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Date Range

Set `minDate` and `maxDate` to limit which dates a user can pick. Both use `YYYY-MM-DD` format, and the dates you set are included. Anything outside the range is disabled in the calendar.

The input doesn't show the range on its own, so state it in `description`.
{% set preview %}
<nys-datepicker
  label="Application submission date"
  description="Select a date between 04/05/2026 and 07/15/2026"
  minDate="2026-04-05"
  maxDate="2026-07-15"
  startDate="2026-04-05"
></nys-datepicker>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Hiding Buttons

The calendar popup includes "Today" and "Clear" buttons by default. Hide them with `hideTodayButton` and `hideClearButton` when you need users to intentionally select a specific date.
{% set preview %}
<nys-datepicker
  label="Court appearance date"
  hideTodayButton
  hideClearButton
></nys-datepicker>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Required

Set `required` to make the date field mandatory. The component displays a "Required" flag next to the label and validates on blur.
{% set preview %}
<nys-datepicker
  label="Application submission date"
  description="Only dates within April 4/5/2026 - 4/15/2026 are selectable"
  minDate="2026-04-05"
  maxDate="2026-04-15"
></nys-datepicker>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Optional

Set `optional` to display an "Optional" flag. Use this when most fields in the form are required and you need to call out the few that are not.
{% set preview %}
<nys-datepicker
  label="Preferred callback date"
  optional
></nys-datepicker>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Tooltip

Set `tooltip` to display an info icon with hover text that provides additional context about the field.
{% set preview %}
<nys-datepicker
  label="Inspection date"
  tooltip="The date your vehicle was last inspected by an authorized station"
></nys-datepicker>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Error Message

Set `errorMessage` to define custom error text. The message only appears when `showError` is also set. When used with `required`, the component automatically validates on blur and shows errors after the first interaction.
{% set preview %}
<nys-datepicker
  label="Permit expiration date"
  showError
  errorMessage="A valid expiration date is required to continue"
></nys-datepicker>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Disabled

Set `disabled` to prevent interaction. The calendar button and input are both disabled, and the field is excluded from form submission.
{% set preview %}
<nys-datepicker
  label="Registration date"
  disabled
  value="2025-01-15"
></nys-datepicker>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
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
      <td><code>name</code></td>
      <td>string</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>label</code></td>
      <td>string</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>description</code></td>
      <td>string</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>value</code></td>
      <td>string | Date | undefined</td>
      <td><code>undefined</code></td>
    </tr>
    <tr>
      <td><code>width</code></td>
      <td><code>"md"</code> | <code>"lg"</code> | <code>"full"</code></td>
      <td><code>"full"</code></td>
    </tr>
    <tr>
      <td><code>startDate</code></td>
      <td>string (format <code>YYYY-MM-DD</code>)</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>minDate</code></td>
      <td>string (format <code>YYYY-MM-DD</code>)</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>maxDate</code></td>
      <td>string (format <code>YYYY-MM-DD</code>)</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>required</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>optional</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>disabled</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>showError</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>errorMessage</code></td>
      <td>string</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>minDate</code></td>
      <td>string</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>maxDate</code></td>
      <td>string</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>tooltip</code></td>
      <td>string</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>type</code></td>
      <td>string</td>
      <td><code>"date"</code></td>
    </tr>
    <tr>
      <td><code>inverted</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>hideTodayButton</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>hideClearButton</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>form</code></td>
      <td>string | <code>null</code></td>
      <td><code>null</code></td>
    </tr>
  </table>
</nys-table>

### Form Prop

The `form` property associates this component with a `<form>` element by ID, even if the component is not a descendant of that form. See [Form Patterns](/foundations/forms/) for details on form association and ElementInternals.

{% endblock %}

{% block cssvariables %}{% include "partials/css-vars.njk" %}{% endblock %}

{% block events %}

<nys-alert type="info"><span>Some components emit `nys-` events with a `detail` object instead of relying on native events alone. Pick one approach per interaction. Don't mix native and `nys-` listeners for the same thing.</span></nys-alert>

The `<nys-datepicker>` component emits **four** custom JavaScript events:

### Event details

<nys-table striped>
  <table>
    <tr>
      <th>Name</th>
      <th>Description</th>
      <th>Return details</th>
    </tr>
    <tr>
      <td><code>nys-input</code></td>
      <td>Fired when the user selects or types a valid date.</td>
      <td>
        <ul>
          <li><code>id</code> (string): The id of the datepicker component.</li>
          <li><code>value</code> (Date): The selected date as a <code>Date</code> object.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><code>nys-blur</code></td>
      <td>Fired when the input or calendar loses focus. Triggers validation.</td>
      <td>—</td>
    </tr>
    <tr>
      <td><code>nys-change</code></td>
      <td>Fired on committed selection: calendar pick, valid typed date on blur, Today, Clear.</td> 
      <td> <ul>
          <li><code>id</code> (string): The id of the datepicker component.</li>
          <li><code>name</code> (string): The datepicker's name attribute.</li>
          <li><code>value</code> (Date): The selected date as a <code>Date</code> object.</li>
        </ul></td>
    </tr>
    <tr>
      <td><code>nys-focus</code></td>
      <td>Fired when focus enters the component from outside.</td>
      <td>—</td>
    </tr>
  </table>
</nys-table>

<br/>

You can listen to these events using JavaScript:
{% set code %}
// Select the datepicker component
const datepicker = document.querySelector("nys-datepicker");

// Listen for date selection
datepicker.addEventListener("nys-input", (event) => {
  const { id, value } = event.detail;
  console.log(`Datepicker (${id}) date selected:`, value);
});

// Listen for blur (triggers validation)
datepicker.addEventListener("nys-blur", () => {
  console.log("Datepicker lost focus");
});
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = true %}
{% set codeLanguage = "js" %}
{% include "partials/code-preview.njk" %}

{% endblock %}

{% block dependencies %}

{% set dependencies = [
  "<nys-button>", "<nys-errormessage>", "<nys-icon>", "<nys-label>"
] %}

{% include "partials/dependencies.njk" %}

{% endblock %}

{% block updates %}{% endblock %}
