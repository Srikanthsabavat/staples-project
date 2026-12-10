import { useEffect } from 'react'
import { getStorybookManagerUrl } from './storybookRoutes'

const shouldUseBrowserNavigation = (event, anchor) => (
  event.button !== 0
  || event.altKey
  || event.ctrlKey
  || event.metaKey
  || event.shiftKey
  || (anchor.target && anchor.target !== '_self')
)

const getNavigationWindow = () => {
  if (window.parent && window.parent !== window) {
    return window.parent
  }

  return window
}

const navigateWithinStorybook = (url) => {
  const navigationWindow = getNavigationWindow()

  try {
    navigationWindow.history.pushState(navigationWindow.history.state, '', url)
    navigationWindow.dispatchEvent(new PopStateEvent('popstate', { state: navigationWindow.history.state }))
  } catch (error) {
    navigationWindow.location.href = url
  }
}

export const StorybookNavigation = ({ children }) => {
  useEffect(() => {
    const handleClick = (event) => {
      const anchor = event.target.closest?.('a[href]')

      if (!anchor || event.defaultPrevented) {
        return
      }

      const managerUrl = getStorybookManagerUrl(anchor.getAttribute('href'))

      if (managerUrl === anchor.getAttribute('href')) {
        return
      }

      if (shouldUseBrowserNavigation(event, anchor)) {
        anchor.href = managerUrl

        return
      }

      event.preventDefault()
      navigateWithinStorybook(managerUrl)
    }

    document.addEventListener('click', handleClick)

    return () => document.removeEventListener('click', handleClick)
  }, [])

  return children
}
