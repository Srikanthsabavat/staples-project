import {
  COMPONENT_STYLE_MIGRATION_COOKIE,
  DYNAMIC_FONT_FILES_COOKIE,
} from './cookieConstants'

const cookieMaxAge = 60 * 60 * 24 * 30

const features = {
  styledComponentMigration: {
    cookie: COMPONENT_STYLE_MIGRATION_COOKIE,
    label: 'Styled component migration',
    enabledValue: '1',
  },
  dynamicFontFiles: {
    cookie: DYNAMIC_FONT_FILES_COOKIE,
    label: 'Dynamic font files',
    enabledValue: '1',
  },
}

const getCookieValue = (name) => {
  if (typeof document === 'undefined' || !document.cookie) {
    return ''
  }

  const cookie = document.cookie
    .split(';')
    .map(item => item.trim())
    .find(item => item.startsWith(`${name}=`))

  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : ''
}

const setCookie = (name, value) => {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${cookieMaxAge}; SameSite=Lax`
}

const removeCookie = (name) => {
  document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`
}

const reloadPage = (reload = true) => {
  if (reload && typeof window !== 'undefined') {
    window.location.reload()
  }
}

const getFeature = (featureName) => {
  const feature = features[featureName]

  if (!feature) {
    throw new Error(`Unknown SUIAPI feature "${featureName}". Run SUIAPI.help() for available commands.`)
  }

  return feature
}

const getFeatureStatus = (featureName) => {
  const feature = getFeature(featureName)
  const value = getCookieValue(feature.cookie)

  return {
    cookie: feature.cookie,
    exists: Boolean(value),
    enabled: value === feature.enabledValue,
    value: value || null,
  }
}

const enableFeature = (featureName, options = {}) => {
  const feature = getFeature(featureName)

  setCookie(feature.cookie, feature.enabledValue)
  reloadPage(options.reload !== false)

  return `${feature.label} enabled.`
}

const disableFeature = (featureName, options = {}) => {
  const feature = getFeature(featureName)

  removeCookie(feature.cookie)
  reloadPage(options.reload !== false)

  return `${feature.label} disabled and returned to the library default.`
}

export const createSuiApi = () => ({
  help: () => [
    'SUIAPI.status()',
    'SUIAPI.enableStyledComponentMigration()',
    'SUIAPI.disableStyledComponentMigration()',
    'SUIAPI.enableDynamicFontFiles()',
    'SUIAPI.disableDynamicFontFiles()',
  ],
  status: () => Object.keys(features).reduce((status, featureName) => ({
    ...status,
    [featureName]: getFeatureStatus(featureName),
  }), {}),
  enableStyledComponentMigration: (options = {}) =>
    enableFeature('styledComponentMigration', options),
  disableStyledComponentMigration: (options = {}) =>
    disableFeature('styledComponentMigration', options),
  enableDynamicFontFiles: (options = {}) =>
    enableFeature('dynamicFontFiles', options),
  disableDynamicFontFiles: (options = {}) =>
    disableFeature('dynamicFontFiles', options),
})

export const isDynamicFontFilesEnabled = () =>
  getFeatureStatus('dynamicFontFiles').enabled
