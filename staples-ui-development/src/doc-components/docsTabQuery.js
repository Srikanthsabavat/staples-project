export const getDocsTabStateFromHref = (href, tabIds) => {
  try {
    const url = new URL(href)
    const requestedTab = url.searchParams.get('docsTab')
    const storyPath = url.searchParams.get('path')
    const tabStoryPath = url.searchParams.get('docsTabStory')
    const belongsToCurrentStory = !tabStoryPath || tabStoryPath === storyPath

    return {
      tabId: belongsToCurrentStory && tabIds.includes(requestedTab) ? requestedTab : null,
      tabStoryPath,
    }
  } catch (error) {
    return {}
  }
}
