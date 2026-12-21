---
permalink: /components/fileinput/
title: File Input
description: Used for selecting and uploading one or more files from the user’s device.
image: /assets/img/components/fileinput.svg
image_alt: An illustration of a file input.
image_header: /assets/img/components/fileinput-header.svg
stable: true
figma_link: https://www.figma.com/design/U2QpuSUXRTxbgG64Fzi9bu/%F0%9F%92%A0-NYS-Design-System?node-id=4739-1994&t=Fz3PChrCAbfpr60Y-4
---

{% extends "layouts/component.njk" %}

{% block longdescription %}

The `<nys-fileinput>` component is a reusable web component that allows users to select and upload one or more files from their device (like a computer or phone) to a server or app.

{% endblock %}

{% block example %}
{% set preview %}
<nys-fileinput
  id="fileinput1"
  name="fileinput1"
  label="Upload a file"
  description="Accepted file types: .jpg, .png, .pdf"
  accept="image/png, image/jpeg, .pdf"
></nys-fileinput>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% set showTip = true %}
{% include "partials/code-preview.njk" %}
{% endblock %}

{% block accessibility %}

The `<nys-fileinput>` component includes the following accessibility-focused features:

- Uses `ElementInternals` for form association and validation.
- Keyboard navigable with `Tab` key
- Implements ARIA attributes for required and invalid states.

{% endblock %}

{% block options %}

The `accept` attribute sets the allowed file types using MIME types or file extensions (i.e. image/png, .pdf).
**IMPORTANT:** This component relies on the file extension or MIME type provided by the browser to determine if a file is acceptable. If a file does not match the allowed types, it will still appear in the list with an error message for the user, but it will be excluded from form submission.

### Dropzone

Use the `dropzone` attribute to allow users to drag and drop files instead of (or in addition to) clicking the "Choose file" button.

{% set preview %}
<nys-fileinput
  label="Upload a file"
  description="Accepted file types: .jpg, .png, .pdf"
  accept="image/png, image/jpeg, .pdf"
  dropzone
></nys-fileinput>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Width

Available width values are: `full` (default) and `lg`

{% set preview %}
<nys-fileinput
  id="fileinput1"
  name="fileinput1"
  label="Upload a file"
  description="Accepted file types: .jpg, .png, .pdf"
  accept="image/png, image/jpeg, .pdf"
></nys-fileinput>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Multiple files

Set `multiple` to `true` to allow the selection of more than one file. Each selected file will display its own item in the list with progress and validation feedback.

{% set preview %}
<nys-fileinput
  id="fileinput1"
  name="fileinput1"
  label="Upload a file"
  description="Accepted file types: .jpg, .png, .pdf"
  accept="image/png, image/jpeg, .pdf"
  multiple
></nys-fileinput>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Disabled

Set `disabled` to prevent interaction with the file input. Useful when the input should not be used under certain form conditions.

{% set preview %}
<nys-fileinput
  id="fileinput1"
  name="fileinput1"
  label="Upload a file"
  description="Accepted file types: .jpg, .png, .pdf"
  accept="image/png, image/jpeg, .pdf"
  disabled
></nys-fileinput>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Description Slot

You can supply a description via our `description` prop for plain text or by embedding HTML within our component via our slot for higher customization.

{% set preview %}
<nys-fileinput
  id="fileinput-slot"
  name="fileinput-slot"
  label="Upload a file"
  width="full"
>
  <span slot="description">
    Learn more at
    <a href="https://www.ny.gov" target="_blank" rel="noopener">ny.gov</a>
  </span>
</nys-fileinput>
{% endset %}
{% set backgroundSolid = true %}
{% set code = preview %}
{% include "partials/code-preview.njk" %}

### Inverted

Set the inverted when the component is on a dark background.

{% set preview %}
<nys-fileinput
  id="fileinput1"
  name="fileinput1"
  label="Upload a file"
  description="Accepted file types: .jpg, .png, .pdf"
  accept="image/png, image/jpeg, .pdf"
  inverted
></nys-fileinput>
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
      <td><code>width</code></td>
      <td><code>"full"</code> , <code>"lg"</code></td>
      <td><code>"full"</code></td>
    </tr>
    <tr>
      <td><code>multiple</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>accept</code></td>
      <td>String</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>required</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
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
      <td><code>showError</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>dropzone</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>optional</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td><code>form</code></td>
      <td>String , <code>null</code></td>
      <td><code>null</code></td>
    </tr>
    <tr>
      <td><code>tooltip</code></td>
      <td>String</td>
      <td><code>""</code></td>
    </tr>
    <tr>
      <td><code>inverted</code></td>
      <td>boolean</td>
      <td><code>false</code></td>
    </tr>
  </table>
</nys-table>

### Form Prop

The `form` property associates this component with a `<form>` element by ID, even if the component is not a descendant of that form. See [Form Patterns](/foundations/forms/) for details on form association and ElementInternals.

{% endblock %}

{% block cssvariables %}{% include "partials/css-vars.njk" %}{% endblock %}

{% block events %}

<nys-alert type="info"><span>Some components emit `nys-` events with a `detail` object instead of relying on native events alone. Pick one approach per interaction. Don't mix native and `nys-` listeners for the same thing.</span></nys-alert>

The `<nys-fileinput>` component emits **three** custom Javascript event:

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
      <td>Fired when the file list is updated, either by selecting new files or removing existing ones.</td>
      <td>
        <ul>
          <li><code>id</code> (string): The id of the file input.</li>
          <li><code>files</code> (array): The full current selection.</li>
          <li><code>changedFiles</code> (array): The entries added or removed by this action.</li>
        </ul></br>
        <p>Each entry (in both <code>files</code> and <code>changedFiles</code>) has:</p>
        <ul>
          <li><code>file</code> (File)</li>
          <li><code>progress</code> (number, 0–100)</li>
          <li><code>status</code> (<code>"pending"</code> | <code>"processing"</code> | <code>"done"</code> | <code>"error"</code>)</li>
          <li><code>errorMsg</code> (string, optional)</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><code>nys-focus</code></td>
      <td>Fired when focus enters the component from outside.</td>
      <td>-</td>
    </tr>
    <tr>
      <td><code>nys-blur</code></td>
      <td>Fired when focus leaves the component. Triggers validation.</td>
      <td>-</td>
    </tr>
  </table>
</nys-table>

<br/>

You can listen to these events using JavaScript:

{% set code %}
// Select the file input component
const fileinput = document.querySelector('nys-fileinput');

// Listen for the 'nys-change' event
fileinput.addEventListener('nys-change', (event) => {
  // id: component id
  // files: every file currently selected
  // changedFiles: only the files that were added or updated in this event
  const { id, files, changedFiles } = event.detail;

  console.log(`Fileinput (${id}) changed:`);

  changedFiles.forEach(({ file, progress, status, errorMsg }) => {
    console.log(`- ${file.name} (${status}, ${progress}%)`, errorMsg || '');
  });

  console.log('Full current selection:', files);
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
