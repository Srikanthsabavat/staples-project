# Level Access Quick Reference

Use this guide to triage and resolve Level Access findings in Staples UI and Storybook. For component axe-core tests, also see [Axe Core Testing](./axe-core-testing.md) and [Axe-Core Test Tracking](./axe-core-test-tracking.md).

## Test Automation and Playwright

The Level Access **Tools & Extensions** page lists separate integrations for Cucumber, Jest, Mocha, Cypress, and WebdriverIO, with a disclaimer that its testing frameworks are no longer supported or maintained and will receive no updates or security patches. Playwright was not listed.

The downloaded `jest-ea-v2026.4.0.zip` package is a Jest/Selenium sample, not a Playwright integration. Its sample uses Jest 27, Selenium WebDriver, and ChromeDriver. The included `vendor` library is configured with the platform URL, API key, digital property ID, scan tag ID, and base URL; its sample initializes a Selenium driver, scans a page, sends results to the platform, and closes the scan session. These instructions do not configure this repository's Storybook test runner.

The Level Access API settings page supplies API tokens and workspace/digital asset IDs used by integrations; it is not itself a Playwright runner or package. Keep this separate from Storybook's `@storybook/test-runner` and the repository's `@storybook/addon-a11y`/axe-core checks.

The same Level Access page lists a Chrome extension separately for live browser scanning. Playwright can launch Chromium with extensions in some configurations, but that alone does not establish that this extension supports automated scan triggering or reporting from Playwright. Treat this as unverified, not as a supported CI integration. Before attempting it, ask Level Access support whether the extension can be driven by Playwright and upload results, or whether they offer a supported Playwright integration. Do not add the legacy Jest/Selenium package to the Storybook setup as a substitute.

## Quick Triage

1. **Reproduce the finding.** Open the reported page and state, then record the WCAG criterion, element type, HTML, and whether it is inside an iframe.
2. **Inspect the live element.** Use the browser's current DOM and accessibility tree. Level Access selectors often contain generated IDs or long `nth-child` paths; use them to locate the element, not as implementation selectors.
3. **Identify ownership.** Decide whether the element belongs to a Staples UI component, Storybook's Docs UI, or another tool. Fix the source that owns the markup.
4. **Choose the semantic fix.** Give meaningful content an accessible name; hide only content that is truly decorative.
5. **Verify the result.** Reload the page, test the affected state, inspect the accessible name or role, and rerun the Level Access scan.

## Identify the Source

Findings in Storybook Docs may come from generated controls or navigation rather than the component being documented. Check the element's ancestors and nearby visible text:

* A control in an Args table is generally part of Storybook's Docs UI. Fix it in the shared Storybook configuration when the issue repeats across stories.
* Markup rendered inside a component preview may belong to the component. Fix the component and add focused tests when its behavior or semantics change.
* Markup outside the preview may belong to Storybook Manager or an accessibility extension. Do not change a component to compensate for unrelated tooling.

When a finding says it was discovered inside an iframe, inspect that frame's document. Confirm the page and element are still present after a reload; a previous scan can describe a stale DOM.

## Common Findings

### Inputs with no accessible name

Prefer a visible `<label>` associated with the input. If the design cannot include a visible label, use a concise `aria-label` or `aria-labelledby` that identifies the setting, not just its value or placeholder.

Storybook control inputs should be named from the argument they edit. Check number and text controls, textareas, and controls that appear only after choosing an action such as “Set number.” A Storybook Docs fix should work for dynamically rendered controls and should not rely on generated class names.

### Radio buttons with suspicious names

Each option needs a name that communicates both the setting and the option. A short token such as `lg` is ambiguous by itself; a contextual name such as `padding: lg` identifies the option. Keep the radio group's legend as well, and preserve the visible option label in its accessible name.

Do not pad a name just to make it longer. It must still describe the setting and selected option.

### SVG elements missing accessible names

Decide whether the SVG communicates information:

* **Decorative icon:** hide it from assistive technology with `aria-hidden="true"`. Do not hide an icon that is the only name for an interactive control.
* **Meaningful image:** provide an accessible name, typically with `role="img"` and a `<title>` referenced by `aria-labelledby`, or an appropriate `aria-label`.
* **Icon inside a named button or link:** the control's name should describe the action. The icon is usually decorative and should not duplicate that name.

For Storybook Docs icons, scope any shared fix to Docs UI elements and leave meaningful component-preview SVGs alone.

## Storybook Fixes and Verification

Shared Storybook fixes belong in `.storybook/preview.js` when they apply to Docs UI across stories. Keep selectors scoped to stable Storybook structures, and account for content added or changed after initial render. Avoid selectors based on CSS-in-JS class hashes or positional `nth-child` paths.

After changing `.storybook/preview.js`, restart Storybook if the browser still shows stale markup; preview configuration changes do not always appear in an existing iframe immediately. Then:

1. Open the reported Docs page and verify the element in the iframe.
2. Check its accessible name and role in the browser accessibility tree, not only its HTML attributes.
3. Visit another story with the same control or icon pattern to verify the shared fix.
4. Exercise controls that add or replace fields, then verify the new elements too.
5. Refresh the Level Access scan. If the finding remains, inspect its current HTML and selector again before adding another workaround.

Storybook-only UI fixes do not change component axe-core coverage. For component-owned findings, add or update focused axe-core or ADA-functional tests following the linked testing guidance. Associate completed work with the correct Jira ticket and staged release note; do not invent a ticket number.
