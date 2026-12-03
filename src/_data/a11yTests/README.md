# Accessibility test data

Each file in this folder holds the accessibility tests for one component. The site builds a page at `/components/{name}/accessibility-tests/` for every file, and shows a test status table on the component page.

The file name must match the component's folder in `src/content/components/`. For example, `accordion.json5` belongs to `src/content/components/accordion/`.

To check your changes without a full build, run:

```bash
npm run a11y:check
```

The build runs the same check and stops if a file breaks a rule in this guide.

## File format

Files use [JSON5](https://json5.org/), so you can add comments.

```json5
{
  // Packages whose changes can affect this component. Release scoping uses
  // this list to decide what to test. List the component's own package first.
  watch: ["nys-accordion", "nys-icon"],

  // The release and date of the last full test run, or null.
  lastTested: { version: "1.24.0", date: "2026-11-20" },

  // Test categories. Leave out a category that doesn't apply to the component.
  keyboard: [
    {
      id: "kb-1",
      scenario: "WHEN I use <kbd>Tab</kbd> to move focus to an accordion",
      requirements: [
        "THEN I see focus is strongly visually indicated on the header by outline and background color.",
      ],
      status: "pass",
    },
  ],
  mouse: [],
  screenReader: [],
  screenReaderMobile: [],
  voice: [],
  zoom: [],

  // Design-stage checklist, grouped by disability.
  checklist: {
    "low vision": [
      { text: "Text has a 4.5:1 minimum contrast ratio", sc: "1.4.3" },
    ],
  },
}
```

## Rules

- **Test categories.** Use only `keyboard`, `mouse`, `screenReader`, `screenReaderMobile`, `voice`, and `zoom`. Pages show them in that order.
- **Test IDs.** Each test needs an `id` that's unique within the file. Use only lowercase letters, numbers, and hyphens. The page uses it as an anchor, such as `#accordion-kb-1`, so release issues and bug reports can link to one test.
- **Keep IDs stable.** Don't renumber existing tests. Give a new test the next unused number in its category.
- **Status.** Use `pass`, `fail`, or `todo`. A new test starts as `todo`. The page counts statuses, so there's no total to update.
- **Scenarios and requirements.** Write scenarios as `WHEN …` and requirements as `THEN …`. For a condition, wrap the line in `<mark>`, such as `<mark>If there is no focusable element in the active tabpanel</mark>`. Use `<kbd>` for keys.
- **Checklist groups.** Use only `blindness`, `cognitive`, `color perception`, `deaf and hard of hearing`, `low vision`, and `motor`. Leave out a group that doesn't apply.
- **Success criteria.** Give `sc` as the number only, such as `"1.4.12"`. The page looks up the title, level, and link in `src/_data/wcag.json`. Leave out `sc` for an item that doesn't map to one success criterion.

## Recording test results

For the full release process, including how the tests to run are chosen, see [Accessibility testing for each release](../../../docs/a11y-release-scoping.md).

After a test run, open a pull request that updates each tested component's `status` values and its `lastTested` version and date. File each failure in [ITS-HCD/nysds](https://github.com/ITS-HCD/nysds/issues/new/choose) with the Accessibility Bug template, and give the test's anchor in the bug.
