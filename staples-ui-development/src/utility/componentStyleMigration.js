import { COMPONENT_STYLE_MIGRATION_COOKIE } from './cookieConstants'

export const USE_MIGRATED_COMPONENT_STYLES_BY_DEFAULT = false

const falseValues = ['false', '0', 'off', 'styled-components']
const trueValues = ['true', '1', 'on', 'scss']

const getCookieValue = (name) => {
  if (typeof document === 'undefined' || !document.cookie) {
    return ''
  }

  const cookie = document.cookie
    .split(';')
    .map(item => item.trim())
    .find(item => item.startsWith(`${name}=`))

  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)).toLowerCase() : ''
}

export const shouldUseMigratedComponentStyles = () => {
  const cookieValue = getCookieValue(COMPONENT_STYLE_MIGRATION_COOKIE)

  if (falseValues.includes(cookieValue)) {
    return false
  }

  if (trueValues.includes(cookieValue)) {
    return true
  }

  return USE_MIGRATED_COMPONENT_STYLES_BY_DEFAULT
}
