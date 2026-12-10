// Internal draft audit data. Do not expose this matrix in consumer-facing stories until it has been reviewed.
import { adaComplianceStatusRows } from './adaComplianceStatusData'

export const wcagVersions = [
  {
    name: 'WCAG 2.0',
    level: 'A / AA / AAA',
    description: 'Reference baseline for inherited success criteria.',
    href: 'https://www.w3.org/TR/WCAG20/',
  },
  {
    name: 'WCAG 2.1',
    level: 'A / AA / AAA',
    description: 'Reference baseline that adds criteria for mobile, low vision, and cognitive access.',
    href: 'https://www.w3.org/TR/WCAG21/',
  },
  {
    name: 'WCAG 2.2',
    level: 'A / AA / AAA',
    description: 'Current target for new audits and remediation planning.',
    href: 'https://www.w3.org/TR/WCAG22/',
  },
]

const publicComponentNames = ['Accordion', 'Badge', 'BreadBox', 'Breadcrumbs', 'Breakpoint', 'Button', 'Card', 'Carousel', 'CarouselTitle', 'CheckBox', 'CircleIcon', 'Column', 'Container', 'DoubleIcon', 'Drawer', 'Dropdown', 'Droplet', 'DropletHighlight', 'ErrorMessage', 'ErrorPage', 'Filter', 'FlexContainer', 'FormikElement', 'FormikWrapper', 'HeroCarousel', 'HorizontalCarousel', 'Icon', 'Image', 'Label', 'LinearThermometer', 'Link', 'LocationSearchInput', 'Logo', 'Modal', 'NotificationBubble', 'OffsetCarousel', 'OptionPicker', 'Pagination', 'Popover', 'ProductHighlight', 'ProgressIndicator', 'Quantity', 'QuantityBadge', 'RadialThermometer', 'Radio', 'RangeDatePicker', 'Rating', 'ResponsiveImage', 'Row', 'Selector', 'SingleDatePicker', 'Spinner', 'StackIcons', 'StickyContainer', 'SubSearch', 'Swipe', 'Table', 'Tabs', 'TextArea', 'TextInput', 'Thumbnails', 'ThumbNailCarousel', 'ToastBar', 'Toggle', 'ToggleIcon', 'Tooltip', 'TricolorDroplet', 'VerticalCarousel', 'VisualFilter']

const knownBlockers = {
  Carousel: 'Not met in the assessed state: arrow controls are focusable divs with aria-label but no valid role, causing aria-prohibited-attr.',
  Drawer: 'Not met in the assessed state: the dialog markup does not expose an accessible name, causing aria-dialog-name.',
  Dropdown: 'Not met in the assessed state: a button-style control contains a focusable input, causing nested-interactive.',
  ImageCarousel: 'Not met in the assessed state: arrow controls are focusable divs with aria-label but no valid role, causing aria-prohibited-attr.',
  Modal: 'Not met in the assessed state: the dialog markup does not expose an accessible name, causing aria-dialog-name.',
  OffsetCarousel: 'Not met in the assessed state: the carousel list renders aria-orientation on role=list, causing aria-allowed-attr.',
  Pagination: 'Not met in the assessed state: controls render as anchors without valid link or button semantics, causing aria-prohibited-attr.',
  SegmentedControls: 'Not met in the assessed state: tab items render without a tablist parent, causing aria-required-parent.',
  Selector: 'Not met in the assessed state: radio option elements do not have accessible names, causing aria-toggle-field-name.',
  SubSearch: 'Not met in the assessed state: the typeahead has empty combobox state attributes and an aria-owns reference without a matching element.',
  Tabs: 'Not met in the assessed state: tab, tablist, tabpanel, and list-item relationships do not satisfy the required ARIA structure.',
  ThumbNailCarousel: 'Not assessed: the isolated axe-core suite currently exceeds the Jest heap before violations can be evaluated.',
  VerticalCarousel: 'Not met in the assessed state: thumbnail buttons use unsupported aria-selected and arrow controls use focusable divs with aria-label but no valid role.',
  VisualFilter: 'Not met in the assessed state: the underlying carousel list renders aria-orientation on role=list, causing aria-allowed-attr.',
}

const additionalTrackedComponents = {
  Calendar: 'Covered by the date picker test inventory; validate the complete date-picker interaction in the consuming page.',
  Grid: 'Layout-only grouping of Container, Row, and Column; it does not create a standalone interaction model.',
  Images: 'Content and alt text are supplied by the consumer; validate each image use and alternative text in context.',
  ResponsiveImages: 'Responsive image behavior has automated coverage; the consumer must still provide meaningful alternative text.',
  ResponsiveImage: 'Responsive image behavior has automated coverage; the consumer must still provide meaningful alternative text.',
  Timer: 'Automated axe-core coverage exists; validate time limits, pause/extend controls, and status announcements for the consuming workflow.',
  Image: 'Automated axe-core coverage exists; the consumer must still provide meaningful alternative text and validate the image in page context.',
}

const unassessedPublicComponents = {
  FormikElement: 'Not assessed as a standalone control: the consumer supplies the field semantics, label, error message, and validation state.',
  FormikWrapper: 'Not assessed as a standalone control: the consumer supplies the form structure, field semantics, and error handling.',
  HorizontalCarousel: 'Not assessed: no dedicated WCAG row or axe-core result is recorded for this legacy carousel implementation.',
  StackIcons: "Not applicable as a decorative layout helper when used with decorative icons; interactive icon meaning remains the consumer's responsibility.",
}

const getStatus = (name) => {
  if (name === 'Breakpoint' || name === 'StackIcons') {
    return 'Not applicable'
  }

  if (unassessedPublicComponents[name]) {
    return 'Not assessed'
  }

  if (knownBlockers[name] && name !== 'ThumbNailCarousel') {
    return 'Not met in assessed state'
  }

  if (name === 'ThumbNailCarousel') {
    return 'Not assessed'
  }

  return 'Evidence available'
}

const getRationale = (name, sourceRow) => {
  if (name === 'Breakpoint') {
    return 'Not applicable: Breakpoint exposes responsive state and does not render user-facing content or controls.'
  }

  if (unassessedPublicComponents[name]) {
    return unassessedPublicComponents[name]
  }

  if (knownBlockers[name]) {
    return knownBlockers[name]
  }

  if (additionalTrackedComponents[name]) {
    return additionalTrackedComponents[name]
  }

  if (!sourceRow) {
    return 'Not assessed: this public component is not yet represented in the shared accessibility status inventory.'
  }

  return `Evidence available: ${sourceRow.axeCoreUnitTests} active axe-core test${sourceRow.axeCoreUnitTests === 1 ? '' : 's'} and ${sourceRow.adaFunctionalTests} focused accessibility test${sourceRow.adaFunctionalTests === 1 ? '' : 's'} are recorded. This is component evidence, not a full-page conformance claim; validate labels, content, contrast, keyboard flow, and integration in the consuming page.`
}

const getVersionStatus = (status, versionName) => {
  if (status === 'Not applicable') {
    return 'N/A'
  }

  if (status === 'Not met in assessed state') {
    return 'Not met'
  }

  if (status === 'Not assessed') {
    return 'Not assessed'
  }

  return versionName === 'WCAG 2.2' ? 'Conditional / target' : 'Conditional'
}

const adaRowsByName = Object.fromEntries(adaComplianceStatusRows.map((row) => [row.name, row]))
const trackedNames = [...new Set([...adaComplianceStatusRows.map(({ name }) => name), ...publicComponentNames])]

export const wcagComplianceRows = trackedNames.map((name) => {
  const sourceRow = adaRowsByName[name]
  const status = getStatus(name)

  return {
    name,
    group: sourceRow?.group || 'Public API',
    storyRouteKey: sourceRow?.storyRouteKey,
    status,
    rationale: getRationale(name, sourceRow),
    versions: Object.fromEntries(wcagVersions.map(({ name: versionName }) => [versionName, getVersionStatus(status, versionName)])),
  }
})

export const wcagComplianceSummary = {
  total: wcagComplianceRows.length,
  evidenceAvailable: wcagComplianceRows.filter(({ status }) => status === 'Evidence available').length,
  notMet: wcagComplianceRows.filter(({ status }) => status === 'Not met in assessed state').length,
  notAssessed: wcagComplianceRows.filter(({ status }) => status === 'Not assessed').length,
  notApplicable: wcagComplianceRows.filter(({ status }) => status === 'Not applicable').length,
}
