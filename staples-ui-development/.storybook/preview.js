
import { DocsContainer } from '@storybook/addon-docs/blocks'
import React from 'react'
import 'core-js/stable'
import 'regenerator-runtime/runtime'
import { ThemeProvider } from 'styled-components'
import { ModernStorybookDocsPage } from '../src/doc-components/ModernStorybookDocs'
import ShareIcon from '../src/icons/share'
import { StorybookNavigation } from '../src/stories/StorybookNavigation'
import { getStorybookStoryShareUrl } from '../src/stories/storybookRoutes'
import ResetCSS from '../src/styles/ele-ui/components/ResetCSS'
import { GlobalStyle } from '../src/styles/global'
import { themes } from '../src/styles/theme'
import { tokens } from '../src/styles/tokens'
import { CustomStyles } from './customStyles'
import { fixStorybookDocsControlNames } from './docsControlNames'
import { hideStorybookDocsDecorativeSvgs } from './docsDecorativeSvgs'
import { FontStyles } from './fonts'

const withThemeProvider = (Story, context) => {
  const theme = themes[context.globals.theme] || themes.default

  return (
    <>
      <ResetCSS />
      <FontStyles />
      <GlobalStyle />
      <CustomStyles />
      <ThemeProvider theme={theme}>
        <Story {...context} />
      </ThemeProvider>
    </>
  )
}

const withStorybookNavigation = (Story, context) => {
  return (
    <StorybookNavigation>
      <Story
        {...context}
      />
    </StorybookNavigation>
  )
}

const copyText = (value) => {
  if (navigator?.clipboard?.writeText) {
    return navigator.clipboard.writeText(value)
  }

  const textarea = document.createElement('textarea')

  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)

  return Promise.resolve()
}

const getStoryIdFromDocsAction = (event) => {
  const actionBar = event?.currentTarget?.closest?.('.sbdocs-preview-actions')
  const preview = actionBar?.previousElementSibling
  const storyElement = preview?.querySelector?.('[id^="story--"]')
  const storyElementId = storyElement?.id || ''

  return storyElementId.replace(/^story--/, '')
}

const shareStoryFromDocsAction = (event) => {
  const storyId = getStoryIdFromDocsAction(event)
  const shareUrl = getStorybookStoryShareUrl(storyId)

  if (shareUrl) {
    copyText(shareUrl)
  }
}

const shareStoryAction = {
  ariaLabel: 'Copy share link',
  title: (
    <>
      <ShareIcon
        size={16}
        color="color_icon_primary"
      />
      {' '}
      Share
    </>
  ),
  onClick: shareStoryFromDocsAction,
}

// Storybook preview accessibility fixes.
// These address Storybook Docs UI issues, not staples-ui component issues.
const docsCodeToggleControls = new WeakMap()

const fixStorybookDocsCodeToggleAriaControls = () => {
  document.querySelectorAll('.docblock-code-toggle').forEach((button) => {
    const controls = button.getAttribute('aria-controls')

    if (controls) {
      docsCodeToggleControls.set(button, controls)
    }

    const original = docsCodeToggleControls.get(button)

    if (!original) return

    const ids = original.trim().split(/\s+/)
    const valid = ids.every((id) => document.getElementById(id))

    if (!valid && controls) {
      button.removeAttribute('aria-controls')
    } else if (valid && !controls) {
      button.setAttribute('aria-controls', original)
    }
  })
}

const fixStorybookDocsHeadingLinkNames = () => {
  document.querySelectorAll('a[aria-label="Copy heading URL to address bar"][href^="#"]').forEach((link) => {
    const fragment = link.getAttribute('href').slice(1)
    const target = document.getElementById(fragment)
    const headingSelector = 'h1, h2, h3, h4, h5, h6'
    const heading = link.closest(headingSelector)
      || target?.closest(headingSelector)
      || target?.querySelector(headingSelector)
    const name = heading?.textContent?.replace(/\s+/g, ' ').trim()

    if (!name) return

    link.setAttribute('aria-label', `Link to ${name} section`)
  })
}

const fixStorybookDocsScrollableRegions = () => {
  const viewports = document.querySelectorAll(
    '.sbdocs-wrapper [data-radix-scroll-area-viewport][tabindex="0"]'
  )

  viewports.forEach((viewport, index) => {
    // Only modify Storybook's code viewers.
    if (!viewport.querySelector('pre, code')) return

    if (!viewport.hasAttribute('role')) {
      viewport.setAttribute('role', 'region')
    }

    if (!viewport.hasAttribute('aria-label') && !viewport.hasAttribute('aria-labelledby')) {
      viewport.setAttribute('aria-label', `Scrollable code example ${index + 1}`)
    }
  })
}

const fixStorybookDocsArgsTableRole = () => {
  document.querySelectorAll('table.docblock-argstable').forEach((table) => {
    // Treat Storybook ArgsTable as presentational for Level Access.
    table.removeAttribute('aria-label')

    if (table.getAttribute('role') !== 'presentation') {
      table.setAttribute('role', 'presentation')
    }
  })
}

const fixStorybookDocsRadioControlNames = () => {
  document.querySelectorAll('.docblock-argstable input[type="radio"]').forEach((input) => {
    const optionName = input.labels?.[0]?.textContent?.replace(/\s+/g, ' ').trim()
    const controlName = input.closest('tr')?.querySelector('td')?.textContent?.replace(/\s+/g, ' ').trim()
    const label = controlName && optionName ? `${controlName}: ${optionName}` : optionName
    const currentLabel = input.getAttribute('aria-label')

    if (label && (!currentLabel || currentLabel === optionName) && currentLabel !== label) {
      input.setAttribute('aria-label', label)
    }
  })
}

const applyStorybookAccessibilityFixes = () => {
  fixStorybookDocsCodeToggleAriaControls()
  fixStorybookDocsHeadingLinkNames()
  fixStorybookDocsScrollableRegions()
  fixStorybookDocsArgsTableRole()
  hideStorybookDocsDecorativeSvgs()
  fixStorybookDocsRadioControlNames()
  fixStorybookDocsControlNames()
}

applyStorybookAccessibilityFixes()

const accessibilityObserver = new MutationObserver(() => {
  applyStorybookAccessibilityFixes()
})

accessibilityObserver.observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['aria-controls', 'aria-expanded', 'aria-label'],
})

// Global decorator to apply the styles to all stories
export const decorators = [withStorybookNavigation, withThemeProvider]

export const tags = ['autodocs']

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Global white label theme for components',
    defaultValue: 'default',
    toolbar: {
      icon: 'circlehollow',
      // Array of theme values
      items: ['default', 'SWS'],
      // Property that specifies if the name of the item will be displayed
      name: true,
    },
  },
}

const customViewports = {
  desktop: {
    name: 'Desktop',
    styles: {
      width: '1400px',
      height: '1080px',
    },
  },
  laptop: {
    name: 'Laptop',
    styles: {
      width: '1200px',
      height: '1024px',
    },
  },
  tablet: {
    name: 'Tablet',
    styles: {
      width: '992px',
      height: '900px',
    },
  },
  iPad: {
    name: 'IPad',
    styles: {
      width: '768px',
      height: '896px',
    },
  },
  mobileLg: {
    name: 'Large Mobile',
    styles: {
      width: '600px',
      height: '896px',
    },
  },
  mobileSm: {
    name: 'Small Mobile',
    styles: {
      width: '320px',
      height: '812px',
    },
  },
}

export const parameters = {
  options: {
    storySort: {
      includeNames: true,
      order: ['Overview', ['Home', 'Releases', 'Release Schedule', 'Migration Status Tracker'], 'Components', ['Layout', 'Forms', 'Navigation', 'Display', 'Icons', 'Feedback', 'Overlays', 'Carousels', 'Example'], 'Utilities', ['Themes', 'Typography', 'Styles', 'Colors', 'Tokens', 'Swipe'], 'Documentation', ['Migrations', ['Overview', 'Token Migrations', 'Dynamic Font Files', 'Icon Imports', 'Icon Imports AI Guide', 'Styled Components']], '*', 'Misc', ['ADA Compliance Status', 'Component Overview', 'AI Usage Guide', 'Staples UI CLI', 'Staples UI API']],
      locales: '',
    },
  },
  actions: { argTypesRegex: '^on[A-Z].*' },
  a11y: {
    // sets the execution mode for the addon
    manual: false,
    test: 'error',
  },
  controls: {
    matchers: {
      date: /Date$/,
    },
    expanded: true,
  },
  viewport: { viewports: customViewports },
  backgrounds: {
    default: 'white',
    values: [
      {
        name: 'white',
        value: tokens.color_white,
      },
      {
        name: 'gray',
        value: tokens.color_gray_200,
      },
      {
        name: 'black',
        value: tokens.color_black,
      },
    ],
  },
  docs: {
    container: DocsContainer, // renders the docs panel
    page: ModernStorybookDocsPage, // renders the docs content
    canvas: {
      additionalActions: [shareStoryAction],
    },
    stories: {
      filter: (story) => !story.id.endsWith('--change-notes'),
    },
  },
}
