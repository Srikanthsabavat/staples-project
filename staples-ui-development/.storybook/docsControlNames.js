export const fixStorybookDocsControlNames = (root = document) => {
  const controls = root.querySelectorAll(
    '.docblock-argstable input:not([type="radio"]), .docblock-argstable textarea'
  )

  controls.forEach((input) => {
    const currentLabel = input.getAttribute('aria-label')?.trim()

    if ((currentLabel && currentLabel.length >= 4) || input.hasAttribute('aria-labelledby')) return

    const cells = input.closest('tr')?.querySelectorAll('td')
    const rowName = cells?.[0]?.textContent?.replace(/\s+/g, ' ').trim()
    const name = rowName || input.name || currentLabel
    const description = cells?.[1]?.textContent?.replace(/\s+/g, ' ').trim()
    const label = name && description ? `${name}: ${description}` : name && `Edit ${name} value`

    if (label) {
      input.setAttribute('aria-label', label)
    }
  })
}
