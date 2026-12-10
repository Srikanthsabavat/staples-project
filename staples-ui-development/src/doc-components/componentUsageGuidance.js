const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '')

const byName = {
  accordion: [
    {
      title: 'Integration Notes',
      content: [
        'Use stable item ids so each trigger stays tied to the correct panel across renders.',
        'Set ariaLabelGroup when multiple accordions appear on the same page or the surrounding heading does not name the group.',
        'Keep the trigger text descriptive; avoid titles like Details when several panels are present.',
      ],
    },
  ],
  badge: [
    {
      title: 'Accessibility Notes',
      content: [
        'Do not rely on badge color alone to communicate status; include visible text or nearby text with the same meaning.',
        'Use the id when external help text, tests, or analytics need a stable target.',
        'Avoid using Badge for live status changes unless the surrounding region announces the update.',
      ],
    },
  ],
  breadcrumbs: [
    {
      title: 'Integration Notes',
      content: [
        'Use Breadcrumbs for page hierarchy, not for a user journey or browser history.',
        'The current page should be identified as the current item and should not navigate back to itself.',
        'Keep link text specific enough to make sense out of context.',
      ],
    },
  ],
  breadbox: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use stable ids for each applied filter; do not generate a new id on every render.',
        'Make each ariaLabel describe the removal action, such as Remove brand HP filter.',
        'When filters change search results, announce the updated result count near the results region.',
      ],
    },
  ],
  bottomsheet: [
    {
      title: 'Integration Notes',
      content: [
        'Use BottomSheet for short, task-focused content that depends on the current page context.',
        'Provide ariaLabel when the sheet does not have a visible heading that names the task.',
        'Return focus to the trigger after close, especially when the sheet contains form controls or actions.',
      ],
    },
  ],
  button: [
    {
      title: 'Use When',
      content: [
        'The action submits, saves, confirms, opens, or changes page state.',
        'The user needs a clear primary or secondary action target.',
        'Icon-only buttons have a short accessible label.',
      ],
    },
    {
      title: 'Avoid When',
      content: [
        'The action is navigation to another page; use Link unless the UI pattern requires a button.',
        'The label would only repeat nearby static text without adding a real action.',
      ],
    },
  ],
  carousel: [
    {
      title: 'Accessibility Notes',
      content: [
        'Provide a specific ariaName that describes the carousel content, not just Carousel.',
        'Do not put essential checkout, form, or error information only inside off-screen carousel items.',
        'Keep slide order stable so keyboard and screen reader users do not lose their place after data refreshes.',
      ],
    },
  ],
  checkbox: [
    {
      title: 'Integration Notes',
      content: [
        'Every checkbox needs either visible label text or ariaLabel; prefer visible labels for form choices.',
        'Use a stable id when pairing the checkbox with external label, helper, or error text.',
        'Use Checkbox for independent yes/no choices; use Radio when the user must pick exactly one option in a group.',
      ],
    },
  ],
  custombadge: [
    {
      title: 'Accessibility Notes',
      content: [
        'Pair icon or color treatments with text that communicates the same status.',
        'Use concise labels when the badge appears inside dense product or order information.',
        'Avoid placing interactive controls inside a badge; put the action next to it instead.',
      ],
    },
  ],
  datepicker: [
    {
      title: 'Integration Notes',
      content: [
        'Use DatePicker when the user benefits from calendar context; use TextInput for known typed dates in compact workflows.',
        'Provide a stable id so the field label, error message, and trigger remain connected.',
        'Keep errorMessage specific, such as Choose a delivery date after May 4, instead of a generic invalid date.',
      ],
    },
  ],
  drawer: [
    {
      title: 'Integration Notes',
      content: [
        'Use Drawer for secondary panels that support the current page; use Modal when the task blocks the page.',
        'Provide a visible title or aria label that names the drawer purpose.',
        'Return focus to the trigger when the drawer closes.',
      ],
    },
  ],
  dropdown: [
    {
      title: 'Integration Notes',
      content: [
        'Provide a label or ariaLabel; do not depend on placeholder text as the only name.',
        'Use stable option values so selected state, analytics, and form submission do not depend on display text.',
        'When errorMsg is set, keep the message specific and tied to the field that needs attention.',
      ],
    },
  ],
  errormessage: [
    {
      title: 'Accessibility Notes',
      content: [
        'Place ErrorMessage next to the field or section it describes.',
        'Connect form errors to the field with the component id or the form framework relationship when available.',
        'Write the message as a fixable instruction, not just Invalid input.',
      ],
    },
  ],
  filter: [
    {
      title: 'Integration Notes',
      content: [
        'Use Filter for narrowing a results set, and pair changes with a visible results-count update.',
        'Keep filter labels aligned with the applied-filter labels shown in BreadBox.',
        'Avoid resetting user selections when new result data loads unless the query itself changed.',
      ],
    },
  ],
  formik: [
    {
      title: 'Integration Notes',
      content: [
        'Use the Formik examples as wiring references for validation state, touched state, and submit handling.',
        'Keep field ids stable so labels, errors, and analytics remain attached after validation rerenders.',
        'Surface server-side errors through the same field-level or form-level error pattern as client validation.',
      ],
    },
  ],
  icon: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use ariaLabel only when the icon carries meaning that is not already present in nearby text.',
        'Treat decorative icons as decorative; do not give them duplicate labels.',
        'Do not use icon color alone to communicate status or availability.',
      ],
    },
  ],
  image: [
    {
      title: 'Accessibility Notes',
      content: [
        'Provide alt text for meaningful images, including product and promotional images.',
        'Use empty alt text only when the image is decorative and nearby text already communicates the content.',
        'Keep image dimensions stable to avoid layout shifts while the asset loads.',
      ],
    },
  ],
  imagecarousel: [
    {
      title: 'Accessibility Notes',
      content: [
        'Give each image meaningful alt text, especially when the carousel is the primary way to inspect a product.',
        'Do not hide important differences only in images; include the product name, color, or state in nearby text when needed.',
        'Keep navigation controls available by keyboard and visible against the image content.',
      ],
    },
  ],
  label: [
    {
      title: 'Integration Notes',
      content: [
        'Use Label to name a form control, not as general body copy.',
        'Pair the label with a stable field id whenever the field does not render the label internally.',
        'Keep required or optional indicators consistent with the field validation rules.',
      ],
    },
  ],
  link: [
    {
      title: 'Integration Notes',
      content: [
        'Provide href for navigation. Use Button for actions that submit, open, save, or mutate state.',
        'Use stable ids when links are referenced by tests, analytics, skip links, or aria relationships.',
        'When target opens a new tab, include rel="noopener noreferrer" and make the link text or nearby copy clear.',
      ],
    },
    {
      title: 'Accessibility Notes',
      content: [
        'Link text should describe the destination; avoid repeated Click here or Learn more links without context.',
        'Use ariaLabel only to clarify ambiguous visible text, not to replace useful link text.',
        'Do not disable a link that still looks or behaves like navigation; remove it or explain why it is unavailable.',
      ],
    },
  ],
  locationsearchinput: [
    {
      title: 'Integration Notes',
      content: [
        'Provide a visible label that names the location being requested, such as Store ZIP code or Delivery ZIP code.',
        'Use errorMsg for failed validation or unavailable locations, and keep the message close to the field.',
        'Handle selection and blur callbacks separately so typed text is not mistaken for a confirmed location.',
      ],
    },
  ],
  modal: [
    {
      title: 'Integration Notes',
      content: [
        'Use Modal for blocking decisions or focused tasks; use Drawer or BottomSheet for supporting panels.',
        'Provide a heading or ariaLabels value that names the task inside the modal.',
        'Pass focusOnModalClosed when the trigger is outside the modal so focus returns to a sensible place.',
      ],
    },
  ],
  notificationbubble: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use the variant to support the message tone, but include text that communicates the same status.',
        'Place action links or buttons after the message so the user hears the context before the action.',
        'Use a live region outside this component when the message appears in response to a user action and needs announcement.',
      ],
    },
  ],
  offsetcarousel: [
    {
      title: 'Accessibility Notes',
      content: [
        'Set ariaName to describe the carousel content, such as Recently viewed products.',
        'Use stable item ids so lazy loading and resizing do not reset the user position unexpectedly.',
        'Do not place required information only in items that may be off screen.',
      ],
    },
  ],
  optionpicker: [
    {
      title: 'Integration Notes',
      content: [
        'Use OptionPicker for a small set of visual choices where comparing options matters.',
        'Each option needs a text label or ariaLabel that names the choice without relying on image or color alone.',
        'Keep selected state controlled by the application when the choice affects pricing, fulfillment, or validation.',
      ],
    },
  ],
  pagination: [
    {
      title: 'Integration Notes',
      content: [
        'Use Pagination for a stable list of pages; use infinite loading only when the user does not need direct page access.',
        'Keep the current page reflected in the URL or query state when results are shareable.',
        'Announce result changes near the results heading when page changes replace visible content.',
      ],
    },
  ],
  popover: [
    {
      title: 'Integration Notes',
      content: [
        'Use Popover for supplemental interactive content; use Tooltip for brief noninteractive help.',
        'The trigger should be a real button or link with a clear accessible name.',
        'Do not put critical form validation only inside a popover that can close or be missed.',
      ],
    },
  ],
  progressindicator: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use ProgressIndicator when progress has meaningful steps or percentage state.',
        'Provide nearby text for the current step or state; do not rely on the visual indicator alone.',
        'Avoid announcing every small progress change unless the user is waiting on a blocking task.',
      ],
    },
  ],
  quantity: [
    {
      title: 'Integration Notes',
      content: [
        'Use Quantity when users can increment or decrement an item count, usually in cart or product flows.',
        'Respect min, max, and inventory rules in the application state as well as the UI.',
        'Make the item being changed clear in nearby text when multiple quantity controls appear together.',
      ],
    },
  ],
  quantitybadge: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use ariaLabel when the count needs a name, such as 3 items in cart.',
        'Do not rely on the badge alone for critical state changes; update nearby cart or notification text too.',
        'Keep count formatting short enough to fit at small sizes.',
      ],
    },
  ],
  radialthermometer: [
    {
      title: 'Accessibility Notes',
      content: [
        'Provide visible text that states the measured value and target, not only the radial graphic.',
        'Use this for progress toward a known threshold, not for arbitrary decoration.',
        'Do not use color alone to communicate success, warning, or failure ranges.',
      ],
    },
  ],
  radio: [
    {
      title: 'Integration Notes',
      content: [
        'Use Radio when the user must choose exactly one option from a known set.',
        'Group related radios with a shared question or field label; each option label should make sense inside that group.',
        'Use stable ids and values so selection, validation, and form submission do not depend on display text.',
      ],
    },
  ],
  rating: [
    {
      title: 'Accessibility Notes',
      content: [
        'Pair the visual rating with text that includes the numeric value and review count when available.',
        'If the rating is a link, the link destination should match the visible purpose, such as customer reviews.',
        'Do not use stars alone to communicate product quality or eligibility.',
      ],
    },
  ],
  responsiveimages: [
    {
      title: 'Accessibility Notes',
      content: [
        'Provide alt text that describes the image content, not the selected breakpoint asset.',
        'Keep aspect ratio predictable so content does not jump while responsive sources load.',
        'Use decorative images only when nearby text already covers the meaning.',
      ],
    },
  ],
  segmentedcontrols: [
    {
      title: 'Integration Notes',
      content: [
        'Use SegmentedControls for mutually exclusive display modes or short choices, not for long forms.',
        'Each segment needs concise text that remains understandable when selected state is announced.',
        'Keep selected state controlled by application state when the choice changes URL, filtering, or saved preferences.',
      ],
    },
  ],
  selector: [
    {
      title: 'Integration Notes',
      content: [
        'Use Selector for tile-like choices where the option content is richer than a radio label.',
        'Each option still needs a clear text name; images and icons should not be the only differentiator.',
        'Use controlled selected state when the choice affects form submission or pricing.',
      ],
    },
  ],
  spinner: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use Spinner only for temporary loading states; show a message when loading may take more than a moment.',
        'Provide ariaLabel when the spinner is the only loading indication in the region.',
        'Avoid replacing focused interactive controls with only a spinner unless focus is moved or preserved intentionally.',
      ],
    },
  ],
  subsearch: [
    {
      title: 'Integration Notes',
      content: [
        'Use SubSearch for searching within an existing section or results set, not as the primary site search.',
        'Provide ariaLabel when the visible surrounding heading does not name the search scope.',
        'Announce or visibly update the result count when the search changes the visible list.',
      ],
    },
  ],
  table: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use Table for tabular data with meaningful row and column relationships; use layout components for visual grids.',
        'Provide column headers, row labels when needed, and a caption or nearby heading that names the data set.',
        'Keep sorting, selection, and pagination state visible in text, not only through icons or color.',
      ],
    },
  ],
  tabs: [
    {
      title: 'Use When',
      content: [
        'Users need to switch between related sections without leaving the current page.',
        'Each tab has enough content to justify a separate panel.',
      ],
    },
    {
      title: 'Avoid When',
      content: [
        'The choices are form inputs; use Radio or SegmentedControls instead.',
        'The tabs would hide information users need to compare side by side.',
      ],
    },
  ],
  textarea: [
    {
      title: 'Integration Notes',
      content: [
        'Use TextArea for multi-line free text; use TextInput for short values that should stay on one line.',
        'Provide a label and connect any error or hint text to the field through the component props.',
        'Use character limits only when the limit is real, and show remaining-count guidance before submission.',
      ],
    },
  ],
  textinput: [
    {
      title: 'Integration Notes',
      content: [
        'Provide a visible label; placeholders should show examples, not replace the label.',
        'Use a stable id when connecting hint, error, analytics, or test selectors to the field.',
        'Keep validation rules consistent between type, typeRegex, maxLength, errorMsg, and server-side validation.',
      ],
    },
  ],
  thumbnails: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use clear alt text or labels for each thumbnail when it changes the selected product image or state.',
        'Keep selected state visible beyond color alone.',
        'Do not use thumbnails as the only way to expose critical product differences.',
      ],
    },
  ],
  thumbnailcarousel: [
    {
      title: 'Accessibility Notes',
      content: [
        'Each thumbnail should have a label that identifies the image or product state it opens.',
        'Keep carousel controls keyboard reachable and visible against the content.',
        'Preserve selected thumbnail state when product media refreshes.',
      ],
    },
  ],
  toastbar: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use ToastBar for short feedback after an action, not for required decisions or form errors.',
        'Keep the message specific enough to explain what changed.',
        'Use an appropriate live-region strategy in the consuming flow when the toast appears dynamically.',
      ],
    },
  ],
  toggle: [
    {
      title: 'Integration Notes',
      content: [
        'Use Toggle for an immediate on/off setting, not for submitting a one-time answer.',
        'The label should name the setting, and the state should be clear when read with the label.',
        'Persist the changed state or show failure feedback when saving the setting does not succeed.',
      ],
    },
  ],
  tooltip: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use Tooltip for brief help text that is not required to complete the task.',
        'Do not place links, buttons, or form controls inside a tooltip; use Popover for interactive content.',
        'The trigger needs an accessible name without depending on the tooltip content.',
      ],
    },
  ],
  verticalcarousel: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use a clear label for the carousel region and keep controls keyboard reachable.',
        'Avoid placing required task content only in off-screen carousel items.',
        'Preserve the active item when new content loads.',
      ],
    },
  ],
  visualfilter: [
    {
      title: 'Integration Notes',
      content: [
        'Use VisualFilter when imagery helps users distinguish filter choices, such as category or color families.',
        'Each filter needs text or ariaLabel that identifies the choice without relying on the image.',
        'Keep selected state and applied-filter text synchronized with the results and BreadBox.',
      ],
    },
  ],
  breakpoint: [
    {
      title: 'Integration Notes',
      content: [
        'Use Breakpoint to adapt layout or choose assets, not to serve different information to different users.',
        'Avoid rendering duplicate interactive controls at different breakpoints; duplicate controls can create confusing focus order and repeated announcements.',
        'Keep mobile and desktop flows functionally equivalent when responsive rendering changes the layout.',
      ],
    },
  ],
  card: [
    {
      title: 'Integration Notes',
      content: [
        'Use Card to group related content and actions, not as a replacement for page sections.',
        'If the whole card is clickable, make sure there is only one primary destination and the accessible name is clear.',
        'Keep nested buttons and links distinct; avoid making a card clickable when it also contains several actions.',
      ],
    },
  ],
  carouseltitle: [
    {
      title: 'Integration Notes',
      content: [
        'Use CarouselTitle to name the carousel content, not just to add decorative text.',
        'If the title includes an action, the link or button text should describe what it opens.',
        'Keep the title and action outside the scrolling item list so users can find the carousel purpose before navigating items.',
      ],
    },
  ],
  circleicon: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use ariaLabel only when the circle icon communicates meaning that is not already in nearby text.',
        'Do not use the icon color alone to communicate status.',
        'Avoid using CircleIcon as an interactive control by itself; wrap it in Button or Link when it performs an action.',
      ],
    },
  ],
  doubleicon: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use DoubleIcon when the paired icons communicate a single combined concept.',
        'Provide one accessible label for the combined meaning instead of exposing each icon separately.',
        'Use Button or Link around the icon pair when it is interactive.',
      ],
    },
  ],
  droplet: [
    {
      title: 'Accessibility Notes',
      content: [
        'Provide ariaLabel when the droplet represents a meaningful product or brand signal.',
        'Treat decorative droplets as decorative so screen readers do not hear duplicate visual detail.',
        'Do not rely on droplet color alone for status or eligibility.',
      ],
    },
  ],
  droplethighlight: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use the highlight treatment only when the emphasized product state is also described in text.',
        'Provide ariaLabel when the icon is not decorative.',
        'Keep the highlighted state consistent with adjacent badges, labels, or product copy.',
      ],
    },
  ],
  errorpage: [
    {
      title: 'Integration Notes',
      content: [
        'Use ErrorPage for full-page failures where the user cannot continue the current flow.',
        'Provide recovery actions that match the failure, such as retry, go back, or contact support.',
        'Keep the heading specific enough for users and support teams to understand the failure context.',
      ],
    },
  ],
  flexcontainer: [
    {
      title: 'Integration Notes',
      content: [
        'Use FlexContainer for visual layout only; do not use it to change the reading order of content.',
        'Keep DOM order aligned with the expected keyboard and screen reader order.',
        'Use semantic elements inside the layout container for headings, lists, forms, and landmarks.',
      ],
    },
  ],
  gridlayout: [
    {
      title: 'Integration Notes',
      content: [
        'Use Grid layout components for responsive page structure, not for tabular data.',
        'Keep source order logical when columns wrap or reorder at smaller breakpoints.',
        'Use Table when users need row and column relationships announced.',
      ],
    },
  ],
  herocarousel: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use HeroCarousel only when each slide has meaningful campaign or merchandising content.',
        'Ensure slide text, image alt text, and call-to-action text communicate the offer without relying on the image alone.',
        'Avoid autoplaying critical content that users must read before it changes.',
      ],
    },
  ],
  linearthermometer: [
    {
      title: 'Accessibility Notes',
      content: [
        'Pair the visual meter with text that states the current value and target.',
        'Use LinearThermometer for progress toward a known threshold, not as a decorative divider.',
        'Do not use color alone to communicate whether the value is good, warning, or failing.',
      ],
    },
  ],
  logo: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use a text alternative when the logo identifies a brand or destination.',
        'If the logo links home, make the link purpose clear as the home destination.',
        'Do not expose decorative repeated logos to assistive technology.',
      ],
    },
  ],
  producthighlight: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use ProductHighlight to support product merchandising, not as the only source of eligibility or offer details.',
        'Include text that describes the highlighted feature or offer.',
        'Keep icon and color treatments consistent with nearby product badges or labels.',
      ],
    },
  ],
  stickycontainer: [
    {
      title: 'Integration Notes',
      content: [
        'Use StickyContainer for persistent controls or summaries that remain useful while scrolling.',
        'Make sure sticky content does not cover focused elements, skip-link targets, or validation messages.',
        'Avoid placing large content blocks in sticky regions on small viewports.',
      ],
    },
  ],
  toggleicon: [
    {
      title: 'Accessibility Notes',
      content: [
        'Use ToggleIcon only when the icon state is also exposed through text or an accessible label.',
        'Keep the selected and unselected meanings clear when the icon is read without visual context.',
        'Use a button wrapper when the icon changes state on user interaction.',
      ],
    },
  ],
  tricolordroplet: [
    {
      title: 'Accessibility Notes',
      content: [
        'Provide ariaLabel when the color combination communicates a product or brand meaning.',
        'Do not rely on the three colors alone to communicate state.',
        'Treat the droplet as decorative when nearby text already communicates the same meaning.',
      ],
    },
  ],
}

const aliases = {
  rangedatepicker: 'datepicker',
  singledatepicker: 'datepicker',
  images: 'image',
  column: 'gridlayout',
  container: 'gridlayout',
  row: 'gridlayout',
  utilitygrid: 'gridlayout',
}

export const getComponentUsageGuidance = ({ component, title }) => {
  const titleName = title?.split('/').pop()
  const keys = [
    component?.name,
    titleName,
    aliases[normalize(component?.name)],
    aliases[normalize(titleName)],
  ].map(normalize).filter(Boolean)

  const key = keys.find((item) => byName[item])

  return key ? byName[key] : []
}
