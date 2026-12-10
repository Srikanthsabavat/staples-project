import { getDocsTabStateFromHref } from './docsTabQuery'

const tabIds = ['overview', 'usage', 'demos', 'status', 'updates']

describe('getDocsTabStateFromHref', () => {
  it('restores a tab scoped to the current story', () => {
    const href = 'http://localhost:6006/?path=/docs/components-forms-button--docs&docsTab=usage&docsTabStory=%2Fdocs%2Fcomponents-forms-button--docs'

    expect(getDocsTabStateFromHref(href, tabIds)).toEqual({
      tabId: 'usage',
      tabStoryPath: '/docs/components-forms-button--docs',
    })
  })

  it('rejects a tab scoped to a different story on the first transition', () => {
    const href = 'http://localhost:6006/?path=/docs/components-forms-tabs--docs&docsTab=usage&docsTabStory=%2Fdocs%2Fcomponents-forms-button--docs'

    expect(getDocsTabStateFromHref(href, tabIds)).toEqual({
      tabId: null,
      tabStoryPath: '/docs/components-forms-button--docs',
    })
  })

  it('accepts existing unscoped tab links so they can be normalized', () => {
    const href = 'http://localhost:6006/?path=/docs/components-forms-button--docs&docsTab=demos'

    expect(getDocsTabStateFromHref(href, tabIds)).toEqual({
      tabId: 'demos',
      tabStoryPath: null,
    })
  })
})
