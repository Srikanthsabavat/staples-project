export const hideStorybookDocsDecorativeSvgs = (root = document) => {
  root.querySelectorAll('.docblock-argstable svg').forEach((svg) => {
    if (
      svg.hasAttribute('aria-hidden')
      || svg.hasAttribute('aria-label')
      || svg.hasAttribute('aria-labelledby')
      || svg.hasAttribute('role')
      || svg.querySelector('title')
      || svg.closest(
        'button, a, [role="button"], [role="checkbox"], [role="img"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="meter"], [role="option"], [role="progressbar"], [role="radio"], [role="scrollbar"], [role="separator"], [role="slider"], [role="switch"], [role="tab"]'
      )
    ) return

    svg.setAttribute('aria-hidden', 'true')
  })
}
