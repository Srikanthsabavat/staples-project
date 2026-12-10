# Test Warning Cleanup

Use this workflow when reducing React, prop-type, or DOM warnings from Jest tests.

For Storybook runtime errors such as `Rendered more hooks than during the previous render` with `jsxDecorator` in the stack, follow [Storybook troubleshooting](./storybook-troubleshooting.md). Passing Jest component tests alone does not verify a Storybook preview fix.

## Fast Workflow

1. Use the developer's stated target or the current warning output to choose the next suite.
2. Count only actual warning headers, not stack-frame helper names:

   ```powershell
   Select-String -Path .tmp/test-output.txt -Pattern '^\s*Warning:' | Measure-Object | Select-Object -ExpandProperty Count
   ```

3. Identify the next suite with warnings from captured output when available:

   ```powershell
   Select-String -Path .tmp/test-output.txt -Pattern '^PASS|^FAIL|^\s*Warning:' | Select-Object -First 120
   ```

4. Run only that suite while fixing it:

   ```powershell
   New-Item -ItemType Directory -Force .tmp | Out-Null
   npm run test:fast -- Formik *> .tmp/suite-output.txt
   Select-String -Path .tmp/suite-output.txt -Pattern '^\s*Warning:' | Measure-Object | Select-Object -ExpandProperty Count
   ```

5. Repeat isolated suite runs until that suite reports zero warnings.
6. Move to the next suite from the current output or the developer's target.
7. Run the full suite again only after several suites are cleaned, before handoff when requested, or when changes touch shared behavior.

## Focused Test Shortcut

Use the package script for focused local test runs when coverage is not the concern:

```powershell
npm run test:fast -- ComponentName
```

or:

```powershell
yarn test:fast -- ComponentName
```

The component name is passed to Jest as a pattern, so a separate package script for every test file is not needed. For example, `npm run test:fast -- VisualFilter` runs suites matching `VisualFilter`.

For warning cleanup where output needs to be inspected afterward, run the same package script with output redirected to `.tmp/suite-output.txt`, as shown in the fast workflow above. Keep full coverage runs for final validation, CI-style checks, or when coverage output is explicitly requested.

## Cost and Runtime Controls

Use these defaults to keep cleanup turns fast and low-noise:

* Do not use `Tee-Object` for Jest warning cleanup. It streams every warning stack into the conversation and makes the run much more expensive. Redirect to `.tmp/suite-output.txt` with `*>` instead, then query the file.
* Do not run multiple Jest suites in parallel. React Scripts, coverage setup, and warning output are easier to reason about one suite at a time, and parallel runs can leave temp files locked.
* After an isolated run, report only the Jest summary and warning count unless the failure requires specific stack details.
* Use `Select-String` to inspect targeted warning lines instead of opening the whole output file:

  ```powershell
  Select-String -Path .tmp/suite-output.txt -Pattern '^PASS|^FAIL|^\s*Warning:' | Select-Object -First 80
  ```

* Use `.tmp/test-output.txt` for a full-suite warning snapshot and `.tmp/suite-output.txt` for the latest isolated suite output. Delete or overwrite either file when it is no longer useful.
* If cleanup of temp output files or leftover Jest/Node processes is blocked by Windows locks or permissions, do not keep retrying cleanup. Leave the exact `Remove-Item` and, when applicable, `Stop-Process` commands in the final handoff so the developer can run them from their shell.
* If an isolated suite is already at zero warnings, move on. Do not rerun it just to reconfirm unless related files changed after the run.

## Full Baseline Command

Use this when a new baseline is actually needed:

```powershell
npm run test:warnings:update
Select-String -Path .tmp/test-output.txt -Pattern '^\s*Warning:' | Measure-Object | Select-Object -ExpandProperty Count
```

Notes:

* `npm run test:warnings:update` delegates to `npm run test:fast` so the warning baseline uses non-watch, run-in-band, no-coverage Jest defaults.
* Use `npm run test:fast -- ComponentName` for isolated warning fixes. Coverage adds time and does not help identify warning sources.
* PowerShell may report a native command error when warning output is written to stderr even if Jest passes. Check Jest's summary in the captured file.
* Replace `.tmp/test-output.txt` whenever a fresh global warning count is needed. Common stale signals are broad source changes, dependency updates, or a developer request for a fresh global warning count.

## Warning Triage Rules

Fix the warning source when it is a real component issue:

* Missing React keys in mapped children.
* Invalid prop types from component code.
* Invalid DOM attributes or event listener props.
* Controlled/uncontrolled input transitions.

Fix the test when the component behavior is valid and the warning comes from test mechanics:

* Imperative ref methods that update state should be called inside `act`.
* Async assertions should be awaited.
* Test data should match public prop types unless the test is intentionally checking invalid input.
* User-event interactions should be awaited.

When a prop-type warning suggests the test data is invalid, verify the component's actual public usage before padding the test data. Check nearby docs, stories, and implementation defaults for signs that the PropTypes contract is stale, especially when a prop has a default value or the component has a valid fallback path without that prop. If stories intentionally exercise the warned shape, prefer correcting the component prop contract over changing tests away from supported usage.

## Act Cleanup Patterns

When a suite reports `not wrapped in act(...)` warnings, check whether the stack points to state changes from focus, document listeners, keyboard handlers, or async callbacks triggered by the test interaction.

* Import `act` from `react`. Do not import it from `react-dom/test-utils`; that import creates a React 18 deprecation warning.
* Wrap `userEvent` calls in `await act(async () => { ... })` when awaited `userEvent` alone still leaves component state updates unsettled.
* Wrap synchronous `fireEvent` calls in `act(() => { ... })` when they trigger component state changes.
* After fixing, rerun the isolated suite and count warning headers again. A passing Jest summary is not enough when the task is warning cleanup.

Avoid broad suppression unless the test intentionally verifies that warning path. If suppression is needed, scope it to that test and assert the expected warning.

## Release Notes

Warning cleanup often changes tests and sometimes component code. Follow `ai-general-docs/versioning-and-change-management.md`:

* Component source changes need a component-specific release note because consumers may need to regression test that component.
* Test-only fixture, snapshot, or test helper changes should use `components.test.id`, even when the warning came from a named component suite.
* Story-only example fixture changes should use `components.storybook.id` unless paired with test-only changes, where `components.test.id` is acceptable.
* Do not use a component-specific release-note entry when no component implementation, public API, rendered behavior, or styling changed; that would imply consumer-facing regression scope that does not exist.
* Documentation changes need a staged entry unless the developer explicitly says no release note is needed.
* When adding or updating an active release-note entry, cross-check the release object's `version` with `package.json` and package lock metadata so the documented beta or alpha suffix stays current. On `development`, pull first because beta publish builds can auto-increment package metadata after earlier pushes.
