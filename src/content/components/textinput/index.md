---
permalink: /components/textinput/
title: Text Input
description: Field for entering short text strings, like email, number, password, and more.
image: /assets/img/components/textinput.svg
image_alt: An illustration of a text input field.
image_header: /assets/img/components/textinput-header.svg
stable: true
figma_link: https://www.figma.com/design/U2QpuSUXRTxbgG64Fzi9bu/%F0%9F%92%A0-NYS-Design-System?node-id=4023-3154&t=EXsXvlMbCdRw10ir-4
---

{% extends "layouts/component.njk" %}

{% block longdescription %}

The `<nys-textinput>` is a reusable web component for use in New York State digital products. It allows users to input data to be collected.

{% endblock %}

{% block example %}
{% set preview %}
<nys-textinput label="This is a text input"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% set showTip = true %}
{% include "partials/code-preview.njk" %}
{% endblock %}

{% block accessibility %}

The `<nys-textinput>` component includes the following accessibility-focused features:

- Proper ARIA roles and attributes to ensure screen readers can interpret the label correctly.
- Keyboard navigation support, allowing users to tab into the input using the keyboard.
- Visual focus indicators to help users navigate the component.
- Include a label property to provide accessible text for screen readers.
  {% endblock %}
- Supports `autocomplete` so browsers and assistive technology can identify the purpose of fields that collect user information.

{% block options %}

### Width

If no `width` is provided, the `<nys-textinput>` will default to `full`. Supported widths are `sm`, `md`, `lg`, and `full`.

Width full will take up the full width of the parent container.

If an invalid option is assigned to `width`, it will be ignored and default to `full`.

{% set preview %}
<nys-textinput width="sm" label="This label is sm"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Type

Accepted `types` are: `text`, `email`, `number`, `password`, `search`, `tel`, `url`

Any other input defaults to `type="text"`

{% set preview %}
<nys-textinput type="password" label="Password"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Placeholder

{% set preview %}
<nys-textinput label="Placeholder" placeholder="this is a placeholder"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Aria Label

Use the visible `label` property for nearly every field. It provides a visible, programmatically associated label, which is what most forms need and is required for accessibility.

Use the `ariaLabel` property only for narrow cases where a visible label genuinely doesn't fit the pattern, such as a standalone "other" input next to a checkbox. It gives the field an accessible name for screen readers without rendering visible label text.

If a visible `label` (or `description`) is provided, it takes precedence and `ariaLabel` is ignored. Do not use `placeholder` as a substitute for either, as it is not exposed as an accessible label.

{% set preview %}
<nys-textinput ariaLabel="Other reason" placeholder="Other reason"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Autocomplete

Use `autocomplete` on fields that collect information about the user, like name, email, and phone. It tells the browser what the field expects so it can autofill it, and it helps users who rely on assistive technology.

Set it to a valid [autocomplete token](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete), such as `name`, `email`, or `tel`.

{% set preview %}
<nys-textinput label="Full Name" name="name" autocomplete="name"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Disabled

{% set preview %}
<nys-textinput label="Disabled" disabled></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Readonly

{% set preview %}
<nys-textinput readonly label="Readonly" value="Read only value"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Min Max and step

`max`, `min`, and `step` only apply when `type="number"`

{% set preview %}
<nys-textinput type="number" min="0"  max="100" step="10" label="Max/Min Example" description="Must be between 0 and 100" ></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Maxlength

{% set preview %}
<nys-textinput maxlength="10" label="Max Length" description="You cannot type more than 10 characters in the below field"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Pattern

Takes any valid regex value.
{% set preview %}
<nys-textinput placeholder="N00000000" pattern="N[0-9]{8}" label="Please enter your Employee number" description="include the N prefix" maxlength="9" id="nID"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Required

Set `required` to `<nys-textinput>` to make it mandatory.
{% set preview %}
<nys-textinput name="myTextInput7" required label="label"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Optional

Adding the `optional` prop will add an optional flag to the input.
{% set preview %}
<nys-textinput name="myTextInput7" optional label="label"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Slotted Description

Add a description using the `description` prop for plain text, or use the description slot to include custom HTML for more flexibility.
Takes any valid regex value.
{% set preview %}
<nys-textinput name="descriptionSlot" label="Label">
<label slot="description">Slot: description</label>
</nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Slotted Button

You can add a button to the input by adding a `slot="startButton"` or `slot="endButton"`. This will add a button to the left or right of the input respectively.

**Note**: Use a `<nys-button>` for the slotted button. Do not use both `startButton` and `endButton` on the same input.

**Note**: The slotted button will automatically be `size="sm"` and `variant="filled"` and support the disabled state of the input.

**Note**: Use `width="lg"` or `width="full"` on `<nys-textinput>` to give users enough space to enter text when a button is present.

{% set preview %}
<nys-textinput
name="searchInput"
type="search"
placeholder="Search"
id="searchInput"

>

<nys-button
slot="endButton"
type="submit"
label="Search"
prefixIcon="search"
id="searchButton"

> </nys-button>

</nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

### Error Message

Set an error message and choose to activate it. The error message will appear ONLY when the `showError` attribute is set to `true`. Setting only `errorMessage` will not display the error message by default.
Note: The `showError` attribute is a boolean that toggles automatically based on other validation. setting `showError` to `true` manually will only set the error message to be visible on initial render, once the user interacts with the component, `showError` will toggle based on validation rules (e.g., required, pattern, etc.)

{% set preview %}
<nys-textinput errorMessage="This is an error message" showError label="Label with error"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

{% set preview %}
<nys-textinput showError errorMessage="Cannot be left blank" label="Full Name"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

{% set preview %}
<nys-textinput errorMessage="This is an error message" showError label="Label with error"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
{% include "partials/code-preview.njk" %}

{% set preview %}
<nys-textinput showError errorMessage="Cannot be left blank" label="Full Name"></nys-textinput>
{% endset %}
{% set code = preview %}
{% set backgroundSolid = true %}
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
        <td>String</td>
        <td><code>""</code></td>
    </tr>
    <tr>
        <td><code>name</code></td>
        <td>String</td>
        <td><code>""</code></td>
    </tr>
    <tr>
        <td><code>label</code></td>
        <td>String</td>
        <td><code>""</code></td>
    </tr>
    <tr>
        <td><code>description</code></td>
        <td>String</td>
        <td><code>""</code></td>
    </tr>
    <tr>
        <td><code>ariaLabel</code></td>
        <td>String</td>
        <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>autocomplete</code></td>
      <td>String</td>
      <td><code>""</code></td>
    </tr>
    <tr>
        <td><code>tooltip</code></td>
        <td>String</td>
        <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>disabled</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
        <td><code>errorMessage</code></td>
        <td>String</td>
        <td><code>""</code></td>
    </tr>
    <tr>
        <td><code>max</code></td>
        <td>integer</td>
        <td><code>null</code></td>
    </tr>
    <tr>
        <td><code>maxlength</code></td>
        <td>integer</td>
        <td><code>null</code></td>
    </tr>
    <tr>
        <td><code>min</code></td>
        <td>integer</td>
        <td><code>null</code></td>
    </tr>
    <tr>
      <td><code>pattern</code></td>
      <td>REGEX</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>optional</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>placeholder</code></td>
      <td>String</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>readonly</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>inverted</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>required</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>showError</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>step</code></td>
      <td>integer</td>
      <td><code>null</code></td>
    </tr>
    <tr>
      <td><code>type</code></td>
      <td><code>"email"</code> , <code>"number"</code> , <code>"password"</code> , <code>"search"</code> , <code>"tel"</code> , <code>"text"</code> , <code>"url"</code></td>
      <td><code>"text"</code></td>
    </tr>
    <tr>
      <td><code>value</code></td>
      <td>String</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>width</code></td>
      <td><code>"sm"</code> , <code>"md"</code> , <code>"lg"</code> , <code>"full"</code></td>
      <td><code>"full"</code></td>
    </tr>
    <tr>
      <td><code>form</code></td>
      <td>String , <code>null</code></td>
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

The `<nys-textinput>` component emits **four** custom Javascript events:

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
      <td>Fired when the textinput state changes.</td>
      <td>
        <ul>
          <li><code>id</code> (string): The id of the textinput.</li>
          <li><code>value</code> (string): The current value of the textinput.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><code>nys-focus</code></td>
      <td>Fired when the textinput gains focus.</td>
      <td>—</td>
    </tr>
    <tr>
      <td><code>nys-blur</code></td>
      <td>Fired when the textinput loses focus.</td>
      <td>—</td>
    </tr>
    <tr>
      <td><code>nys-change</code></td>
      <td>Fired when the value is committed, on blur or Enter.</td>
      <td>
        <ul>
          <li><code>id</code> (string): The id of the textinput.</li>
          <li><code>name</code> (string): The name of the textinput.</li>
          <li><code>value</code> (string): The current value of the textinput.</li>
        </ul>
      </td>
    </tr>
  </table>
</nys-table>

<br/>

You can listen to these events using JavaScript:
{% set code %}
// Select the textinput component
const textinput = document.querySelector('nys-textinput');

// Listen for the 'nys-input' event
textinput.addEventListener('nys-input', (event) => {
  const { id, value } = event.detail;
  console.log(`Text input (${id}) changed:`, value);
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
