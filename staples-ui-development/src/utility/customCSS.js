import { useEffect, useMemo } from 'react'

const CUSTOM_CSS_STYLE_ID = 'sui-custom-css'
const CUSTOM_CSS_ATTRIBUTE = 'data-sui-custom-css'
const customCSSRegistry = new Map()

const getCustomCSSId = (value) => {
  let hash = 0

  for (let index = 0; index < value.length; index += 1) {
    hash = ((hash << 5) - hash) + value.charCodeAt(index)
    hash |= 0
  }

  return Math.abs(hash).toString(36)
}

const hyphenateStyleName = (property) => (
  property
    .replace(/^ms/, '-ms')
    .replace(/[A-Z]/g, match => `-${match.toLowerCase()}`)
)

const normalizeCustomCSSObject = (customCSS) => (
  Object.keys(customCSS)
    .map(property => {
      const value = customCSS[property]

      if (
        value === null ||
        value === undefined ||
        typeof value === 'boolean' ||
        typeof value === 'function'
      ) {
        return ''
      }

      return `${hyphenateStyleName(property)}: ${value};`
    })
    .join(' ')
)

const normalizeCustomCSS = (customCSS = '') => {
  if (typeof customCSS === 'string') {
    return customCSS
  }

  if (Array.isArray(customCSS)) {
    return customCSS
      .map(value => normalizeCustomCSS(value))
      .join('')
  }

  if (customCSS && typeof customCSS === 'object') {
    return normalizeCustomCSSObject(customCSS)
  }

  return ''
}

const sanitizeCustomCSS = (customCSS = '') => normalizeCustomCSS(customCSS).trim()

const findMatchingBrace = (css, startIndex) => {
  let depth = 0

  for (let index = startIndex; index < css.length; index += 1) {
    if (css[index] === '{') {
      depth += 1
    }

    if (css[index] === '}') {
      depth -= 1

      if (depth === 0) {
        return index
      }
    }
  }

  return -1
}

const splitPrelude = (prelude) => {
  const lastDeclarationIndex = prelude.lastIndexOf(';')

  if (lastDeclarationIndex === -1) {
    return {
      declarations: '',
      selector: prelude.trim(),
    }
  }

  return {
    declarations: prelude.slice(0, lastDeclarationIndex + 1).trim(),
    selector: prelude.slice(lastDeclarationIndex + 1).trim(),
  }
}

const combineSelectors = (parentSelector, selector) => (
  selector
    .split(',')
    .map(item => {
      const trimmedItem = item.trim()

      return trimmedItem.includes('&')
        ? trimmedItem.replace(/&/g, parentSelector)
        : `${parentSelector} ${trimmedItem}`
    })
    .join(', ')
)

const appendRule = (output, rule) => {
  if (!rule) {
    return output
  }

  return output ? `${output}\n${rule}` : rule
}

const renderDeclarations = (selector, declarations) => (
  declarations.trim() ? `${selector} { ${declarations.trim()} }` : ''
)

export const scopeCustomCSS = (selector, customCSS = '') => {
  const css = sanitizeCustomCSS(customCSS)

  if (!css) {
    return ''
  }

  let output = ''
  let cursor = 0

  while (cursor < css.length) {
    const openBraceIndex = css.indexOf('{', cursor)

    if (openBraceIndex === -1) {
      output = appendRule(output, renderDeclarations(selector, css.slice(cursor)))
      break
    }

    const closeBraceIndex = findMatchingBrace(css, openBraceIndex)

    if (closeBraceIndex === -1) {
      const { declarations } = splitPrelude(css.slice(cursor, openBraceIndex))
      output = appendRule(output, renderDeclarations(selector, declarations))
      break
    }

    const prelude = css.slice(cursor, openBraceIndex)
    const { declarations, selector: nestedSelector } = splitPrelude(prelude)
    output = appendRule(output, renderDeclarations(selector, declarations))

    const block = css.slice(openBraceIndex + 1, closeBraceIndex)

    if (nestedSelector.startsWith('@')) {
      output = appendRule(output, `${nestedSelector} {\n${scopeCustomCSS(selector, block)}\n}`)
    } else if (nestedSelector) {
      output = appendRule(output, scopeCustomCSS(combineSelectors(selector, nestedSelector), block))
    }

    cursor = closeBraceIndex + 1
  }

  return output
}

const getCustomCSSStyleElement = () => {
  if (typeof document === 'undefined') {
    return null
  }

  let styleElement = document.getElementById(CUSTOM_CSS_STYLE_ID)

  if (!styleElement) {
    styleElement = document.createElement('style')
    styleElement.id = CUSTOM_CSS_STYLE_ID
    styleElement.setAttribute(CUSTOM_CSS_ATTRIBUTE, 'true')
    document.head.appendChild(styleElement)
  }

  return styleElement
}

const syncCustomCSSStyleElement = () => {
  const styleElement = getCustomCSSStyleElement()

  if (!styleElement) {
    return
  }

  if (customCSSRegistry.size === 0) {
    styleElement.remove()
    return
  }

  styleElement.textContent = Array.from(customCSSRegistry.values())
    .map(item => item.css)
    .join('\n')
}

export const useScopedCustomCSS = (baseClassName, customCSS = null) => {
  const normalizedCustomCSS = sanitizeCustomCSS(customCSS)
  const customCSSId = getCustomCSSId(`${baseClassName}:${normalizedCustomCSS}`)
  const customClassName = normalizedCustomCSS ? `${baseClassName}--custom-${customCSSId}` : ''
  const scopedCSS = useMemo(
    () => scopeCustomCSS(`.${customClassName}`, normalizedCustomCSS),
    [customClassName, normalizedCustomCSS]
  )

  useEffect(() => {
    if (!normalizedCustomCSS || !scopedCSS) {
      return undefined
    }

    const currentEntry = customCSSRegistry.get(customClassName)

    customCSSRegistry.set(customClassName, {
      css: scopedCSS,
      count: currentEntry ? currentEntry.count + 1 : 1,
    })
    syncCustomCSSStyleElement()

    return () => {
      const nextEntry = customCSSRegistry.get(customClassName)

      if (nextEntry && nextEntry.count > 1) {
        customCSSRegistry.set(customClassName, {
          css: nextEntry.css,
          count: nextEntry.count - 1,
        })
      } else {
        customCSSRegistry.delete(customClassName)
      }

      syncCustomCSSStyleElement()
    }
  }, [customClassName, normalizedCustomCSS, scopedCSS])

  return customClassName
}
