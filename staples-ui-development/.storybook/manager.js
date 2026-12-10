
// The Storybook 10 package exports resolve in webpack but not in this repo's legacy ESLint resolver.
// eslint-disable-next-line import/no-unresolved
import { STORY_CHANGED } from 'storybook/internal/core-events'
// eslint-disable-next-line import/no-unresolved
import { addons } from 'storybook/manager-api'
import { getStorybookDocsRouteForStoryPath } from '../src/stories/storybookRoutes'
import staplesUITheme from './staplesUITheme'

const directStoryRoutePattern = /^\/(?:story|docs)\//
const sidebarFilterStorageKeys = ['tags-filter', 'status-filter', 'static-filter']
const sidebarFilterQueryParams = ['tags', 'statuses']
const onboardingChecklistSelector = '#storybook-checklist-widget'
const managerOverridesSelector = '[data-staples-ui-manager-overrides="true"]'
const accessibilityOverridesSelector = '[data-staples-ui-accessibility-overrides="true"]'
const docsTabChangedEvent = 'staplesUiDocsTabChanged'
const docsTabStoryQueryParam = 'docsTabStory'

const getStorybookPath = () => {
  const params = new URLSearchParams(window.location.search)

  return params.get('path') || ''
}

const clearPersistedSidebarFilters = () => {
  sidebarFilterStorageKeys.forEach((key) => {
    localStorage.removeItem(key)
    sessionStorage.removeItem(key)
  })
}

const clearSidebarFilterQueryParams = () => {
  const url = new URL(window.location.href)
  const hadFilterParams = sidebarFilterQueryParams.some((key) => url.searchParams.has(key))

  if (!hadFilterParams) return

  sidebarFilterQueryParams.forEach((key) => url.searchParams.delete(key))
  window.history.replaceState(window.history.state, '', url)
}

clearPersistedSidebarFilters()
clearSidebarFilterQueryParams()

addons.setConfig({
  sidebar: {
    filters: {
      docsOnly: (item) => item.type !== 'story' || item.title?.startsWith('Overview/') || !item.tags?.includes('autodocs'),
    },
  },
  theme: staplesUITheme,
})

const redirectStoryRoutesToDocs = () => {
  const storyPath = getStorybookPath()

  if (!storyPath.startsWith('/story/')) return

  const docsRoute = getStorybookDocsRouteForStoryPath(storyPath)

  if (!docsRoute) return

  const url = new URL(window.location.href)

  url.searchParams.set('path', docsRoute.path)
  url.searchParams.set('docsTab', 'demos')
  url.searchParams.set(docsTabStoryQueryParam, docsRoute.path)
  url.hash = `#${docsRoute.hash}`
  window.history.replaceState(window.history.state, '', url)
}

const clearPersistedSidebarFiltersForDirectLinks = () => {
  if (!directStoryRoutePattern.test(getStorybookPath())) return

  clearPersistedSidebarFilters()
}

const applyManagerOverrides = () => {
  document.querySelectorAll(onboardingChecklistSelector).forEach((element) => element.remove())

  if (document.querySelector(managerOverridesSelector)) return

  const style = document.createElement('style')

  style.setAttribute('data-staples-ui-manager-overrides', 'true')
  style.textContent = `
     ${onboardingChecklistSelector} {
       display: none !important;
     }

     .sidebar-item[data-item-id='overview'],
     .sidebar-item[data-item-id='misc'] {
       margin-bottom: 4px;
       margin-top: 16px;
     }

     .sidebar-item[data-item-id='overview'] > button,
     .sidebar-item[data-item-id='misc'] > button {
       font-weight: 700;
       letter-spacing: 0.16em;
       text-transform: uppercase;
     }

     .sidebar-item[data-item-id='overview'] > button > div > svg:last-child,
     .sidebar-item[data-item-id='misc'] > button > div > svg:last-child {
       display: none;
     }
   `

  document.head.appendChild(style)
}

// Storybook manager accessibility fixes.
// These address Storybook UI issues, not staples-ui component issues.
const sidebarAriaControls = new WeakMap()
const sidebarPatchedAriaControls = new WeakMap()

const applyAccessibilityStyles = () => {
  if (document.querySelector(accessibilityOverridesSelector)) return

  const style = document.createElement('style')

  style.setAttribute('data-staples-ui-accessibility-overrides', 'true')
  style.textContent = `
     #storybook-explorer-menu a[href="#storybook-preview-wrapper"] {
       color: #2e3338 !important;
       background-color: #f6f9fc !important;
     }

     #storybook-explorer-menu a[href="#storybook-preview-wrapper"]:focus {
       position: fixed !important;
       top: 8px !important;
       left: 8px !important;
       width: auto !important;
       height: auto !important;
       margin: 0 !important;
       padding: 8px 12px !important;
       overflow: visible !important;
       clip: auto !important;
       clip-path: none !important;
       opacity: 1 !important;
       z-index: 9999 !important;
       outline: 2px solid #2e3338 !important;
     }
   `

  document.head.appendChild(style)
}

const hideDecorativeSvg = (svg) => {
  if (svg.getAttribute('aria-hidden') !== 'true') {
    svg.setAttribute('aria-hidden', 'true')
  }

  if (svg.getAttribute('focusable') !== 'false') {
    svg.setAttribute('focusable', 'false')
  }
}

const hideStorybookIconSprite = () => {
  document.querySelectorAll('svg[data-chromatic="ignore"]').forEach((svg) => {
    if (svg.querySelector('symbol[id^="icon--"]')) {
      hideDecorativeSvg(svg)
    }
  })
}

const hideSettingsIcon = () => {
  document.querySelectorAll('button[aria-label="Settings"] > svg').forEach(hideDecorativeSvg)
}

const hideStorybookSearchIcon = () => {
  document.querySelectorAll('.search-field > div > svg').forEach(hideDecorativeSvg)
}

const fixStorybookExplorerRole = () => {
  const explorerMenu = document.getElementById('storybook-explorer-menu')

  if (!explorerMenu) return

  if (!explorerMenu.hasAttribute('role')) {
    explorerMenu.setAttribute('role', 'group')
  }

  if (!explorerMenu.hasAttribute('aria-label') && !explorerMenu.hasAttribute('aria-labelledby')) {
    explorerMenu.setAttribute('aria-label', 'Stories')
  }
}

const fixStorybookSidebarAriaControls = () => {
  document.querySelectorAll('#storybook-explorer-menu button[id][aria-expanded]').forEach((button) => {
    const controls = button.getAttribute('aria-controls')
    const lastPatched = sidebarPatchedAriaControls.get(button)

    // Preserve references generated or updated by Storybook.
    if (controls && controls !== lastPatched) {
      sidebarAriaControls.set(button, controls)
    }

    const original = sidebarAriaControls.get(button)

    if (!original) return

    // Only reference elements currently present in the DOM.
    const validIds = original.split(/\s+/).filter((id) => document.getElementById(id))
    const validControls = validIds.length ? validIds.join(' ') : null

    if (controls === validControls) return

    if (validControls) {
      button.setAttribute('aria-controls', validControls)
    } else {
      button.removeAttribute('aria-controls')
    }

    sidebarPatchedAriaControls.set(button, validControls)
  })
}

const fixStorybookSidebarDocsLinkNames = () => {
  document.querySelectorAll('#storybook-explorer-menu a[id$="--docs"]').forEach((link) => {
    if (link.hasAttribute('aria-label') || link.hasAttribute('aria-labelledby')) return

    const name = link.textContent?.replace(/\s+/g, ' ').trim()

    if (!name) return

    link.setAttribute('aria-label', `${name} component documentation`)
  })
}

const applyStorybookAccessibilityFixes = () => {
  applyAccessibilityStyles()
  hideStorybookIconSprite()
  hideSettingsIcon()
  hideStorybookSearchIcon()
  fixStorybookExplorerRole()
  fixStorybookSidebarAriaControls()
  fixStorybookSidebarDocsLinkNames()
}

// Initialize manager behavior.
redirectStoryRoutesToDocs()
clearPersistedSidebarFiltersForDirectLinks()
applyManagerOverrides()
applyStorybookAccessibilityFixes()

addons.register('staples-ui/docs-tab-navigation', (api) => {
  api.on(docsTabChangedEvent, (tabId) => {
    api.setQueryParams({
      docsTab: tabId,
      [docsTabStoryQueryParam]: api.getUrlState().path,
    })
  })

  api.on(STORY_CHANGED, () => {
    api.applyQueryParams({
      docsTab: null,
      [docsTabStoryQueryParam]: null,
    }, { replace: true })
  })
})

const observer = new MutationObserver(() => {
  applyManagerOverrides()
  applyStorybookAccessibilityFixes()
})

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['aria-hidden', 'focusable', 'aria-controls', 'aria-expanded'],
})
