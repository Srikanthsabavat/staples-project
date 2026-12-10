# Axe-Core Test Tracking

Use this file before adding axe-core coverage so the next candidate list is easy to find.

## Conventions

* Active axe unit tests should be named `axe-core: ComponentName`.
* Active ADA functional tests should be named `ada-functional: behavior under test`.
* Broader component unit-test coverage shown in Storybook Status is also categorized by naming convention: `functional: behavior under test`, `style: visual rule under test`, and `snapshot: render state under test`.
* Passing axe unit coverage should be reflected in `src/stories/adaComplianceStatusConfig.js` and consumed by component story metadata through `parameters.staplesCustom.axeCore`.
* Rendered status-page copy should stay consumer-facing. Keep config mechanics and status value meanings in markdown documentation, not in Storybook page notes.
* If a component exposes existing axe violations, keep the intended test as `xit('axe-core: ComponentName', ...)` in the component test file and document the blocker here.
* When ARIA attributes move off decorative elements, keep visual state on `data-*` attributes or props and add `style:` coverage for the affected selector.

## Added Coverage

These components have active axe-core unit tests and story metadata marked where stories exist:

* Accordion
* Calendar
* BottomSheet
* Breadcrumbs
* Column
* Container
* Droplet
* DropletHighlight
* ErrorPage
* Filter
* Formik
* HeroCarousel
* ImageCarousel
* LinearThermometer
* Link
* LocationSearchInput
* OptionPicker
* ProgressIndicator
* CarouselTitle
* Quantity
* RadialThermometer
* RangeDatePicker
* Rating
* ResponsiveImage
* Row
* SingleDatePicker
* StickyContainer
* Swipe
* Table
* Template
* TextArea
* Thumbnails
* Timer
* ToastBar
* Toggle
* TricolorDroplet

## Skipped Axe Tests

These components have skipped axe-core tests in place. Enable the test after fixing the listed blocker.

* Carousel: arrow controls render as focusable divs with `aria-label` and no valid role, causing `aria-prohibited-attr`.
* Drawer: dialog markup does not expose an accessible name, causing `aria-dialog-name`.
* Dropdown: button-style control nests a focusable input, causing `nested-interactive`.
* Modal: dialog markup does not expose an accessible name, causing `aria-dialog-name`.
* OffsetCarousel: carousel list renders `aria-orientation` on `role="list"`, causing `aria-allowed-attr`.
* Pagination: controls render as anchors without valid link/button semantics, causing `aria-prohibited-attr` violations for aria-labelled pagination controls.
* SegmentedControls: tab items render without a `tablist` parent, causing `aria-required-parent`.
* Selector: radio option elements do not have accessible names, causing `aria-toggle-field-name`.
* SubSearch: typeahead input has empty combobox state attributes and an `aria-owns` reference without a matching element, causing `aria-required-attr` and `aria-valid-attr-value`.
* Tabs: tab markup has structural ARIA violations around `tablist`, `tab`, `tabpanel`, and list item parentage.
* ThumbNailCarousel: isolated axe-core suite currently exceeds the Jest heap before violations can be evaluated.
* VerticalCarousel: thumbnail buttons render unsupported `aria-selected` and arrow controls render focusable divs with `aria-label` and no valid role, causing `aria-allowed-attr` and `aria-prohibited-attr`.
* VisualFilter: the underlying carousel list renders `aria-orientation` on `role="list"`, causing `aria-allowed-attr`.

## Focused Storybook Vitest Results

Storybook Vitest discovers tests from story files at run time. The ADA status page records unit-test coverage counts, but it does not store the latest Vitest execution result. Keep this dated log for focused component runs; a pass applies only to the listed story files and is not a full-suite or WCAG conformance result.

| Date | Component | Story files | Result |
|---|---|---|---|
| 2026-11-30 | Accordion | `src/components/Accordion/Accordion.stories.js` | Pass |
| 2026-11-30 | Breadcrumbs | `src/components/Breadcrumbs/Breadcrumbs.stories.js` | Pass |
| 2026-11-30 | DatePicker | `src/components/DatePicker/RangeDatePicker.stories.js`, `src/components/DatePicker/SingleDatePicker.stories.js` | Pass |
| 2026-11-30 | Droplet | `src/components/Droplet/Droplet.stories.js` | Pass |
| 2026-11-30 | DropletHighlight | `src/components/Droplet/DropletHighlight.stories.js` | Pass |
| 2026-11-30 | Filter | `src/components/Filter/Filter.stories.js` | Pass |
| 2026-11-30 | ImageCarousel | `src/components/Carousel/ImageCarousel/ImageCarousel.stories.js` | Pass* |
| 2026-11-30 | Link | `src/components/Link/Link.stories.js` | Pass |
| 2026-11-30 | ProgressIndicator | `src/components/ProgressIndicator/ProgressIndicator.stories.js` | Pass |
| 2026-11-30 | TricolorDroplet | `src/components/Droplet/TricolorDroplet.stories.js` | Pass |

The run for the first six components passed 7 story files and 32 generated tests; a separate Filter run passed 1 file and 9 generated tests. Vitest warned that the re-exported `VerticalCarouselWithImageCarousel` story could not be transformed from the ImageCarousel story file; treat that story as unverified until tested from its defining file. These focused results do not replace a full-suite run.

## Next Candidates

Search for component test directories that still do not include `axe-core:`:

```powershell
$tests = rg --files src/components -g '*.test.js'
$componentDirs = $tests | ForEach-Object { Split-Path $_ -Parent } | Sort-Object -Unique
foreach ($dir in $componentDirs) {
  $hasAxe = rg -l "axe-core:" $dir -g '*.test.js' | Select-Object -First 1
  if (-not $hasAxe) { Write-Output $dir }
}
```

Search for components that are still marked as not axe covered:

```powershell
rg -n "\[adaComplianceComponentKeys\..+\]: false" src/stories/adaComplianceStatusConfig.js
```

Search for ADA functional tests:

```powershell
rg -n "ada-functional:" src/components -g "*.test.js"
```
