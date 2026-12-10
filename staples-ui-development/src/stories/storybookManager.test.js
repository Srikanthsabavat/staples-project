const mockManagerHandlers = {}
const mockManagerApi = {
  applyQueryParams: jest.fn(),
  getUrlState: () => ({
    path: new URL(window.location.href).searchParams.get('path'),
  }),
  on: (eventName, handler) => {
    mockManagerHandlers[eventName] = handler
  },
  setQueryParams: jest.fn(),
}
const mockAddons = {
  register: (name, register) => register(mockManagerApi),
  setConfig: jest.fn(),
}

jest.mock('storybook/manager-api', () => ({
  addons: mockAddons,
}), { virtual: true })

jest.mock('storybook/internal/core-events', () => ({
  STORY_CHANGED: 'storyChanged',
}), { virtual: true })

jest.mock('../../.storybook/staplesUITheme', () => ({
  __esModule: true,
  default: {},
}))

const loadManager = (url) => {
  window.history.replaceState({}, '', url)
  jest.resetModules()
  require('../../.storybook/manager')
}

describe('Storybook manager docs tab navigation', () => {
  beforeEach(() => {
    Object.keys(mockManagerHandlers).forEach((eventName) => {
      delete mockManagerHandlers[eventName]
    })
    jest.clearAllMocks()
  })

  it('keeps the selected docs tab when the current story is loaded or refreshed', () => {
    loadManager('/?path=/docs/components-forms-button--docs&docsTab=usage')

    expect(mockManagerApi.applyQueryParams).not.toHaveBeenCalled()
    expect(new URL(window.location.href).searchParams.get('docsTab')).toBe('usage')
  })

  it('clears the selected docs tab after Storybook changes stories', () => {
    loadManager('/?path=/docs/components-forms-button--docs&docsTab=usage')

    mockManagerHandlers.storyChanged()

    expect(mockManagerApi.applyQueryParams).toHaveBeenCalledWith(
      {
        docsTab: null,
        docsTabStory: null,
      },
      { replace: true }
    )
  })

  it('synchronizes docs tab clicks with the manager query state', () => {
    loadManager('/?path=/docs/components-forms-button--docs')

    mockManagerHandlers.staplesUiDocsTabChanged('status')

    expect(mockManagerApi.setQueryParams).toHaveBeenCalledWith({
      docsTab: 'status',
      docsTabStory: '/docs/components-forms-button--docs',
    })
  })

  it('continues to open direct component story links on the Demos tab', () => {
    loadManager('/?path=/story/components-forms-button--base')

    const searchParams = new URL(window.location.href).searchParams

    expect(searchParams.get('path')).toBe('/docs/components-forms-button--docs')
    expect(searchParams.get('docsTab')).toBe('demos')
    expect(searchParams.get('docsTabStory')).toBe('/docs/components-forms-button--docs')
    expect(window.location.hash).toBe('#story--components-forms-button--base')
  })
})
