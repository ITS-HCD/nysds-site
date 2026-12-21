---
permalink: /components/checkbox/
title: Checkbox
description: A checkbox is a form input for users to select options (zero, one, or multiple) from a collection of choices.
image: /assets/img/components/checkbox.svg
image_alt: An illustration of a checkbox.
image_header: /assets/img/components/checkbox-header.svg
stable: true
figma_link: https://www.figma.com/design/U2QpuSUXRTxbgG64Fzi9bu/%F0%9F%92%A0-NYS-Design-System?node-id=4020-68534&t=ehyQYJeb6ohvHYV0-4
---

{% extends "layouts/component.njk" %}

{% block longdescription %}

The `<nys-checkbox>` component is a form input for users to select options (zero, one, or multiple) from a collection of choices. It provides users with the ability to toggle a binary state (checked/unchecked). Indeterminate states are not (currently) supported.

**Optional:** `<nys-checkboxgroup>` can be used to group multiple checkboxes so they function as a single form control.

{% endblock %}

{% block example %}
{% set preview %}
<nys-checkboxgroup
  label="Select your favorite New York landmarks"
  description="Last year's winner is not eligible to win again."
>
  <nys-checkbox name="landmarks" value="adirondacks" label="Adirondacks" checked></nys-checkbox>
  <nys-checkbox name="landmarks" value="finger-lakes" label="Finger Lakes" checked></nys-checkbox>
  <nys-checkbox name="landmarks" value="catskills" label="Catskills"></nys-checkbox>
  <nys-checkbox name="landmarks" value="niagara-falls" label="Niagara Falls"></nys-checkbox>
  <nys-checkbox name="landmarks" value="coney-island" label="Coney Island"></nys-checkbox>
  <nys-checkbox
    name="landmarks"
    value="statue-liberty"
    label="Statue of Liberty (Last Year's Winner)"
    description="Disabled as it was the winner of the previous year."
    disabled
  ></nys-checkbox>
</nys-checkboxgroup>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% set showTip = true %}
{% include "partials/code-preview.njk" %}
{% endblock %}

{% block accessibility %}

The `<nys-checkbox>` component includes the following accessibility-focused features:

- Proper ARIA roles and attributes to ensure screen readers can interpret the checkbox correctly.
- Keyboard navigation support, allowing users to toggle the checkbox using the keyboard.
- Visual focus indicators to help users navigate the component.
- Include a label property to provide accessible text for screen readers.
  {% endblock %}

{% block options %}

### Checkbox group

The `<nys-checkboxgroup>` component can be used to group multiple checkboxes, allowing them to function as a single form control. This is useful when you want to allow users to select multiple options from a list.

{% set preview %}
<nys-checkboxgroup label="Do you attest to the following:" description="By checking below you agree to our terms">
  <nys-checkbox name="legal" label="I have read the terms and conditions." id="terms-conditions" value="terms-conditions"></nys-checkbox>
  <nys-checkbox name="legal" label="I agree to the NDA" id="legal" value="legal"></nys-checkbox>
</nys-checkboxgroup>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Disabled

{% set preview %}
<nys-checkbox
  disabled
  checked
  label="I agree to the terms and conditions"
  description="This option is currently unavailable."
  name="earlyVoting"
  value="early-voting"
></nys-checkbox>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Size

Set the size property of the `<nys-checkboxgroup>` to have all `<nys-checkbox>` be the same size. Our current sizes are:

- `sm` : Set to 24px in width and height
- `md` : The `default` size. Set to 32px in width and height.

{% set preview %}
<nys-checkboxgroup size="sm" label="Select your favorite New York landmarks" description="Choose from the options below">
  <nys-checkbox name="landmarks" value="adirondacks" label="Adirondacks" checked></nys-checkbox>
  <nys-checkbox name="landmarks" value="finger-lakes" label="Finger Lakes" checked></nys-checkbox>
  <nys-checkbox name="landmarks" value="catskills" label="Catskills" checked></nys-checkbox>
  <nys-checkbox name="landmarks" value="niagara-falls" label="Niagara Falls"></nys-checkbox>
  <nys-checkbox name="landmarks" value="coney-island" label="Coney Island"></nys-checkbox>
  <nys-checkbox name="landmarks" label="Mount Greylock" description="This is disabled because it's not in New York." disabled></nys-checkbox>
</nys-checkboxgroup>{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}
### Tile
The `tile` prop will change the styling of the checkbox to a tile. This is useful when you want a larger clickable area for the user.
- The `tile` prop can be applied to the `<nys-checkboxgroup>` or the `<nys-checkbox>` component. If applied to the `<nys-checkboxgroup>`, all checkboxes will be displayed as tiles. If applied to the `<nys-checkbox>`, only that checkbox will be displayed as a tile.
- Do not use the `tile` prop on a checkbox if it is inside a `<nys-checkboxgroup>`. All checkboxes in a group should be the same size and style.
{% set preview %}
<nys-checkboxgroup tile label="Select your favorite New York landmarks" description="Choose from the options below">
  <nys-checkbox name="landmarks" label="Adirondacks" value="adirondacks" checked></nys-checkbox>
  <nys-checkbox name="landmarks" value="finger-lakes" label="Finger Lakes" checked></nys-checkbox>
  <nys-checkbox name="landmarks" value="catskills" label="Catskills" checked></nys-checkbox>
  <nys-checkbox name="landmarks" value="niagara-falls" label="Niagara Falls"></nys-checkbox>
  <nys-checkbox name="landmarks" value="coney-island" label="Coney Island"></nys-checkbox>
  <nys-checkbox name="landmarks" label="Mount Greylock" description="This is disabled because it's not in New York." disabled></nys-checkbox>
</nys-checkboxgroup>{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}
### Required
Set `required` to make a checkbox or group of checkboxes mandatory. It can be applied to either `<nys-checkboxgroup>` (no need to add it to individual children) or directly to an individual `<nys-checkbox>`.

{% set preview %}
<nys-checkbox
  label="Subscribe to NYS Government Updates"
  description="Get notified via email about important updates and services."
  id="subscribe-checkbox-disabled-checked"
  name="subscribe"
  value="email-updates"
  required
></nys-checkbox>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Optional

Adding the `optional` prop will add an optional flag to the input.
{% set preview %}
  <nys-checkboxgroup label="Select your favorite New York landmarks" description="Choose from the options below" optional>
    <nys-checkbox name="landmarks" value="adirondacks" label="Adirondacks"></nys-checkbox>
    <nys-checkbox name="landmarks" value="finger-lakes" label="Finger Lakes"></nys-checkbox>
    <nys-checkbox name="landmarks" value="catskills" label="Catskills"></nys-checkbox>
  </nys-checkboxgroup>{% endset %}
  {% set backgroundSolid = true %}
  {% set code = preview %}
  {% include "partials/code-preview.njk" %}
  ### Other
  Use the `other` option to allow a custom response when none of the listed choices apply. When selected, a text input appears and the `<nys-checkbox>` value becomes whatever the user enters.
  If no `label` is provided, it defaults to "Other." You can provide a custom label such as "Something else" or "Other (please specify)."
  **Note:** Place this option as the last `<nys-checkbox>` within `<nys-checkboxgroup>`.
  {% set preview %}
  <nys-checkboxgroup label="Select your favorite New York landmarks" description="Choose from the options below">
    <nys-checkbox label="Adirondacks" name="landmarks" value="adirondacks" errorMessage="You must select this box to continue" checked></nys-checkbox>
    <nys-checkbox name="landmarks" value="finger-lakes" label="Finger Lakes" checked></nys-checkbox>
    <nys-checkbox name="landmarks" value="catskills" label="Catskills"></nys-checkbox>
    <nys-checkbox name="landmarks" other></nys-checkbox>
  </nys-checkboxgroup>{% endset %}
  {% set backgroundSolid = true %}
  {% set code = preview %}
  {% include "partials/code-preview.njk" %}
  ### Error
  Set an error message and choose to activate it. Setting `errorMessage` does not display the message without boolean prop `showError`.
  Errors can be assigned to both `<nys-checkboxgroup>` and individual `<nys-checkbox>` components.
  {% set preview %}
  <nys-checkboxgroup label="Select your favorite New York landmarks" description="Choose from the options below" showError errorMessage="You must select at least one option to continue.">
    <nys-checkbox name="landmarks" label="Adirondacks" value="adirondacks" ></nys-checkbox>
    <nys-checkbox name="landmarks" value="finger-lakes" label="Finger Lakes" ></nys-checkbox>
    <nys-checkbox name="landmarks" value="catskills" label="Catskills" ></nys-checkbox>
  </nys-checkboxgroup>{% endset %}
  {% set backgroundSolid = true %}
  {% set code = preview %}
  {% include "partials/code-preview.njk" %}
  ### Slotted Description
  When the description requires more complexity than a simple string, use the description slot to hold the text. This allows the developer to include HTML in the description, such as anchors or bold text.
  {% set preview %}
  <nys-checkbox label="Subscribe to NYS Government Updates" id="subscribe-updates" name="subscribe" value="email-updates">
    <label slot="description">Read about our <a href="https://www.ny.gov/" target="__blank">previous updates</a></label>
  </nys-checkbox>{% endset %}
  {% set backgroundSolid = true %}
  {% set code = preview %}
  {% include "partials/code-preview.njk" %}

  ### Inverted
  <nys-alert
    type="danger"
    heading="Work in progress"
    text="Dark mode for `inverted` isn't working yet. Color contrast requirements aren't met, and design is still working on it. Expect mistakes until this is fixed."></nys-alert>

  Set the `inverted` when the component is on a dark background.
  You can set `inverted` on `nys-checkboxgroup` to apply it to all checkboxes, or on a single `nys-checkbox` if only one needs it.
  {% set preview %}
  <nys-checkboxgroup
    label="Select your favorite New York landmarks"
    description="Choose from the options below"
    >
    <nys-checkbox
      label="Adirondacks"
      name="landmarks"
      value="adirondacks"
      errorMessage="You must select this box to continue"
      checked
      ></nys-checkbox>
      <nys-checkbox name="landmarks" value="finger-lakes" label="Finger Lakes" checked></nys-checkbox>
      <nys-checkbox name="landmarks" value="catskills" label="Catskills" checked></nys-checkbox>
      <nys-checkbox name="landmarks" value="niagara-falls" label="Niagara Falls" checked></nys-checkbox>
      <nys-checkbox name="landmarks" value="coney-island" label="Coney Island"></nys-checkbox>
      <nys-checkbox label="Mount Greylock" description="This is disabled because it's not in New York." disabled></nys-checkbox>
    </nys-checkboxgroup>
{% endset %}
{% set backgroundSolid = true %}
{% set inverted = true %}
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
      <th>Component</th>
    </tr>
    <tr>
      <td><code>id</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>name</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>label</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>value</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td><code>&lt;nys-checkbox&gt;</code></td>
    </tr>
    <tr>
      <td><code>checked</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td><code>&lt;nys-checkbox&gt;</code></td>
    </tr>
    <tr>
      <td><code>description</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>disabled</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>errorMessage</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>hideLabel</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>labelledBy</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>optional</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td><code>&lt;nys-checkboxgroup&gt;</code></td>
    </tr>
    <tr>
      <td><code>required</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>showError</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>size</code></td>
      <td><code>"sm"</code> | <code>"md"</code></td>
      <td><code>"md"</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>tile</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>other</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
      <td><code>&lt;nys-checkbox&gt;</code></td>
    </tr>
    <tr>
      <td><code>form</code></td>
      <td>String | <code>null</code></td>
      <td><code>null</code></td>
      <td>both</td>
    </tr>
    <tr>
      <td><code>tooltip</code></td>
      <td>String</td>
      <td><code>""</code></td>
      <td>both</td>
    </tr>
  </table>
</nys-table>

### Form Prop

The `form` property associates this component with a `<form>` element by ID, even if the component is not a descendant of that form. See [Form Patterns](/foundations/forms/) for details on form association and ElementInternals.

{% endblock %}

{% block cssvariables %}{% include "partials/css-vars.njk" %}{% endblock %}

{% block events %}

<nys-alert type="info"><span>Some components emit `nys-` events with a `detail` object instead of relying on native events alone. Pick one approach per interaction. Don't mix native and `nys-` listeners for the same thing.</span></nys-alert>

The `<nys-checkbox>` component emits **four** custom Javascript events:

### Event details

<nys-table striped>
  <table>
    <tr>
      <th>Name</th>
      <th>Description</th>
      <th>Return details</th>
    </tr>
    <tr>
      <td><code>nys-change</code></td>
      <td>Fired when the checkbox state changes (checked/unchecked).</td>
      <td>
        <ul>
          <li><code>id</code> (string): The id of the checkbox.</li>
          <li><code>checked</code> (boolean): Whether the checkbox is currently checked.</li>
          <li><code>name</code> (string): The checkbox's name attribute (useful in forms).</li>
          <li><code>value</code> (string): The checkbox's value attribute.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><code>nys-focus</code></td>
      <td>Fired when the checkbox gains focus.</td>
      <td>—</td>
    </tr>
    <tr>
      <td><code>nys-blur</code></td>
      <td>Fired when the checkbox loses focus.</td>
      <td>—</td>
    </tr>
    <tr>
      <td><code>nys-other-input</code></td>
      <td>Fired when "other" text input value changes.</td>
      <td>
        <ul>
          <li><code>id</code> (string): The id of the checkbox.</li>
          <li><code>name</code> (string): The checkbox's name attribute (useful in forms).</li>
          <li><code>value</code> (string): The checkbox's value attribute.</li>
        </ul>
      </td>
    </tr>
  </table>
</nys-table>

<br/>

You can listen to these events using JavaScript:
{% set code %}
// Select the checkbox component
const checkbox = document.querySelector('nys-checkbox');

// Listen for the 'nys-change' event
checkbox.addEventListener('nys-change', (event) => {
  const { id, checked, name, value } = event.detail;
  console.log(`Checkbox ${id} changed: checked=${checked}, name=${name}, value=${value}`);
});
{% endset %}
{% set accordionLabel = "Sample Code" %}
{% set codeExpanded = true %}
{% set codeLanguage = "js" %}
{% include "partials/code-preview.njk" %}
{% endblock %}

{% block dependencies %}

{% set dependencies = [
  "<nys-errormessage>", "<nys-icon>", "<nys-label>", "<nys-textinput>"
] %}

{% include "partials/dependencies.njk" %}

{% endblock %}

{% block updates %}{% endblock %}
