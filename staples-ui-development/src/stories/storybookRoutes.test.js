import { getStorybookDocsRouteForStoryPath, getStorybookManagerUrl, getStorybookRoutePath, getStorybookStoryShareUrl } from './storybookRoutes'

describe('storybookRoutes', () => {
  it('keeps configured story routes as manager query paths', () => {
    expect(getStorybookRoutePath('componentButton')).toBe('?path=/story/components-forms-button--base')
  })

  it('uses story routes for authored Overview pages', () => {
    expect(getStorybookRoutePath('adaComplianceStatus')).toBe('?path=/story/misc--ada-compliance-status')
    expect(getStorybookRoutePath('themes')).toBe('?path=/story/utilities--themes')
    expect(getStorybookRoutePath('overviewComponents')).toBe('?path=/story/misc--component-overview')
    expect(getStorybookRoutePath('overviewReleases')).toBe('?path=/story/overview--releases')
    expect(getStorybookRoutePath('overviewSchedule')).toBe('?path=/story/overview--release-schedule')
    expect(getStorybookRoutePath('overviewStatusTracker')).toBe('?path=/story/overview--status-tracker')
    expect(getStorybookRoutePath('tokenMigrationOverview')).toBe('?path=/story/documentation-migrations-token-migrations--token-migration-overview')
    expect(getStorybookRoutePath('tokenLegacyColorMigration')).toBe('?path=/story/documentation-migrations-token-migrations--legacy-color-migration')
    expect(getStorybookRoutePath('tokenContextualColorUpdates')).toBe('?path=/story/documentation-migrations-token-migrations--contextual-token-color-updates')
    expect(getStorybookRoutePath('iconImportsAiMigration')).toBe('?path=/story/documentation-migrations-icon-imports-ai-guide--icon-imports-ai-migration')
    expect(getStorybookRoutePath('iconImportsMigration')).toBe('?path=/story/documentation-migrations-icon-imports--icon-import-migration')
    expect(getStorybookRoutePath('migrationOverview')).toBe('?path=/story/documentation-migrations-overview--migration-overview')
    expect(getStorybookRoutePath('staplesUiCliOverview')).toBe('?path=/story/misc--staples-uicli')
  })

  it('normalizes iframe story links back to the Storybook manager URL', () => {
    const currentLocation = new URL('http://localhost:6006/iframe.html?id=overview--home')

    expect(getStorybookManagerUrl('?path=/story/overview--releases', currentLocation)).toBe('http://localhost:6006/?path=/story/overview--releases')
  })

  it('preserves deployed Storybook base paths when escaping the iframe', () => {
    const currentLocation = new URL('https://qe1.staples.com/staplesui/iframe.html?id=overview--home')

    expect(getStorybookManagerUrl('?path=/story/overview--release-schedule', currentLocation)).toBe('https://qe1.staples.com/staplesui/?path=/story/overview--release-schedule')
  })

  it('leaves non-Storybook links untouched', () => {
    const currentLocation = new URL('http://localhost:6006/iframe.html?id=overview--home')

    expect(getStorybookManagerUrl('https://www.staples.com', currentLocation)).toBe('https://www.staples.com')
  })

  it('builds docs redirect routes for component stories', () => {
    expect(getStorybookDocsRouteForStoryPath('/story/components-forms-button--base')).toEqual({
      hash: 'story--components-forms-button--base',
      path: '/docs/components-forms-button--docs',
    })
  })

  it('does not build docs redirect routes for authored overview stories', () => {
    expect(getStorybookDocsRouteForStoryPath('/story/overview--releases')).toBeNull()
  })

  it('builds docs share URLs for stories from the manager page', () => {
    const currentLocation = new URL('http://localhost:6006/?path=/docs/components-forms-button--docs&globals=theme:default')

    expect(getStorybookStoryShareUrl('components-forms-button--base', currentLocation)).toBe('http://localhost:6006/?path=/docs/components-forms-button--docs&docsTab=demos&docsTabStory=%2Fdocs%2Fcomponents-forms-button--docs&globals=theme%3Adefault#story--components-forms-button--base')
  })

  it('builds docs share URLs for stories from the iframe page', () => {
    const currentLocation = new URL('https://qe1.staples.com/staplesui/iframe.html?id=components-forms-button--base&args=size:sm')

    expect(getStorybookStoryShareUrl('components-forms-button--base', currentLocation)).toBe('https://qe1.staples.com/staplesui/?path=/docs/components-forms-button--docs&docsTab=demos&docsTabStory=%2Fdocs%2Fcomponents-forms-button--docs&args=size%3Asm#story--components-forms-button--base')
  })

  it('builds story share URLs for authored overview stories', () => {
    const currentLocation = new URL('https://qe1.staples.com/staplesui/iframe.html?id=overview--releases')

    expect(getStorybookStoryShareUrl('overview--releases', currentLocation)).toBe('https://qe1.staples.com/staplesui/?path=/story/overview--releases')
  })
})
