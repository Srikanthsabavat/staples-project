import { Description, DocsContext, Primary, Controls, Stories, Subtitle, Title, useOf } from '@storybook/addon-docs/blocks'
import React, { useContext, useEffect, useMemo, useState } from 'react'
// The Storybook 10 package exports resolve in webpack but not in this repo's legacy ESLint resolver.
// eslint-disable-next-line import/no-unresolved
import { UPDATE_QUERY_PARAMS } from 'storybook/internal/core-events'
// eslint-disable-next-line import/no-unresolved
import { addons } from 'storybook/preview-api'
import styled from 'styled-components'
import { components, stagedVersionData, versionData } from '../release-notes/versions'
import { typography } from '../styles/fonts'
import { tokens } from '../styles/tokens'
import { ComponentChangeNotes } from './ComponentChangeNotes'
import { getComponentCoverageMetrics, getComponentTestCount } from './componentTestCounts'
import { getComponentUsageGuidance } from './componentUsageGuidance'
import { getDocsTabStateFromHref } from './docsTabQuery'

const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '')

const docsTabQueryParam = 'docsTab'
const docsTabStoryQueryParam = 'docsTabStory'
const docsTabChangedEvent = 'staplesUiDocsTabChanged'

const getDocsTabWindow = () => {
  if (typeof window === 'undefined') return null

  try {
    return window.parent && window.parent !== window ? window.parent : window
  } catch (error) {
    return window
  }
}

const getDocsTabStateFromUrl = (tabs) => {
  const navigationWindow = getDocsTabWindow()

  if (!navigationWindow) return {}

  try {
    return getDocsTabStateFromHref(
      navigationWindow.location.href,
      tabs.filter((tab) => !tab.disabled).map((tab) => tab.id)
    )
  } catch (error) {
    return {}
  }
}

const getDocsTabFromUrl = (tabs) => getDocsTabStateFromUrl(tabs).tabId || null

const updateDocsTabUrl = (tabId) => {
  const navigationWindow = getDocsTabWindow()

  if (navigationWindow) {
    try {
      const url = new URL(navigationWindow.location.href)
      const storyPath = url.searchParams.get('path')

      url.searchParams.set(docsTabQueryParam, tabId)
      if (storyPath) {
        url.searchParams.set(docsTabStoryQueryParam, storyPath)
      }
      navigationWindow.history.replaceState(navigationWindow.history.state, '', url)
    } catch (error) {
      // Ignore iframe access issues and keep the in-page tab state working.
    }
  }

  addons.getChannel()?.emit(docsTabChangedEvent, tabId)
}

const scrollDocsHashIntoView = () => {
  const navigationWindow = getDocsTabWindow()

  if (!navigationWindow?.location.hash) return

  const targetId = decodeURIComponent(navigationWindow.location.hash.slice(1))
  const target = document.getElementById(targetId)

  target?.scrollIntoView?.({
    block: 'start',
    behavior: 'smooth',
  })
}

const getComponentFromTitle = (title = '') => {
  const titleName = title.split('/').pop()
  const normalizedTitle = normalize(titleName)

  return Object.entries(components).find(([key, component]) => (
    normalize(key) === normalizedTitle || normalize(component.name) === normalizedTitle
  ))?.[1]
}

const getAxeStatus = (axeCore) => {
  if (axeCore === true) {
    return {
      tone: 'success',
      label: 'Accessibility reviewed',
      summary: 'Internal axe-core unit coverage is tracked for this component.',
    }
  }

  if (axeCore === false) {
    return {
      tone: 'warning',
      label: 'Accessibility queued',
      summary: 'Internal axe-core unit coverage is tracked but not complete.',
    }
  }

  if (axeCore === null) {
    return {
      tone: 'neutral',
      label: 'Accessibility N/A',
      summary: 'Internal axe-core unit coverage is not applicable for this Storybook surface.',
    }
  }

  return {
    tone: 'neutral',
    label: 'Accessibility unclassified',
    summary: 'Internal axe-core unit coverage has not been classified for this Storybook surface yet.',
  }
}

const getReviewStatusLabel = (status = '') => {
  if (status === 'covered') return 'Covered'
  if (status === 'tracked') return 'Tracked'
  if (status === 'reviewed') return 'Reviewed'
  if (status === 'needs-review') return 'Needs review'
  if (status === 'in-progress') return 'In progress'
  if (status === 'not-started') return 'Not started'
  if (status === 'not-applicable') return 'Not applicable'

  return 'Not tracked'
}

const getReviewStatusTone = (status = '') => {
  if (status === 'covered') return 'success'
  if (status === 'tracked') return 'success'
  if (status === 'reviewed') return 'success'
  if (status === 'needs-review') return 'warning'
  if (status === 'in-progress') return 'warning'
  if (status === 'not-applicable') return 'neutral'

  return 'neutral'
}

const parseReleaseDate = (dateValue = '') => {
  const match = String(dateValue).match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/)

  if (!match) return null

  const month = Number(match[1]) - 1
  const day = Number(match[2])
  const yearValue = Number(match[3])
  const year = yearValue < 100 ? 2000 + yearValue : yearValue
  const date = new Date(year, month, day)

  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null

  return date
}

const getRelativeDateLabel = (dateValue) => {
  const date = parseReleaseDate(dateValue)

  if (!date) return dateValue

  const now = new Date()
  const elapsedMs = now.getTime() - date.getTime()
  const futurePrefix = elapsedMs < 0 ? 'in ' : ''
  const pastSuffix = elapsedMs < 0 ? '' : ' ago'
  const elapsedDays = Math.round(Math.abs(elapsedMs) / 86400000)

  if (elapsedDays === 0) return `today (${dateValue})`
  if (elapsedDays === 1) return `${futurePrefix}1 day${pastSuffix} (${dateValue})`
  if (elapsedDays < 45) return `${futurePrefix}${elapsedDays} days${pastSuffix} (${dateValue})`

  const elapsedMonths = Math.round(elapsedDays / 30.4375)

  if (elapsedMonths < 18) {
    return `${futurePrefix}${elapsedMonths} ${elapsedMonths === 1 ? 'month' : 'months'}${pastSuffix} (${dateValue})`
  }

  const elapsedYears = Math.round(elapsedDays / 365.25)

  return `${futurePrefix}${elapsedYears} ${elapsedYears === 1 ? 'year' : 'years'}${pastSuffix} (${dateValue})`
}

const reviewStatusLabels = {
  lastUpdated: 'Last updated',
  unitTests: 'Unit tests',
  functionalTests: 'Functional unit tests',
  styleVisualTests: 'Style/visual unit tests',
  snapshotTests: 'Snapshot tests',
  axeCoreTests: 'Axe-core unit tests',
  adaSemanticTests: 'ADA/semantic unit tests',
  lineCoverage: 'Line coverage',
  branchCoverage: 'Branch coverage',
  functionCoverage: 'Function coverage',
  statementCoverage: 'Statement coverage',
  uxReview: 'UX review',
  staplesUiReview: 'Staples UI review',
  manualAccessibilityReview: 'Manual accessibility review',
  documentationReview: 'Documentation review',
  codeReview: 'Code audit',
  styledComponentsMigration: 'Styled-components migration',
}

const getLatestComponentChangeStatus = (componentId) => {
  if (!componentId) return undefined

  const release = [...stagedVersionData, ...versionData].find(item => (
    item.changes.some(change => change.componentId === componentId)
  ))

  if (!release) return undefined

  const change = [...release.changes].reverse().find(item => item.componentId === componentId)

  return {
    status: 'tracked',
    reviewedBy: Array.isArray(change.developer)
      ? change.developer.join(', ')
      : change.developer,
    reviewedOn: release.releaseDate,
    notes: `Version ${release.version}`,
    dateLabel: 'Last updated',
    byLabel: 'Updated by',
  }
}

const getUnitTestStatus = ({ component, title }) => {
  const testCount = getComponentTestCount({ component, title })
  const suffix = testCount.count === 1 ? 'test' : 'tests'

  return {
    status: testCount.count > 0 ? 'covered' : '',
    statusLabel: `${testCount.count} ${suffix}`,
    metaLines: testCount.files.length > 0 ? [`Source: ${testCount.files.join(', ')}`] : ['Source:'],
  }
}

const getTestCategoryStatus = ({ component, title, category, description }) => {
  const testCount = getComponentTestCount({ component, title })
  const count = testCount[category] || 0
  const suffix = count === 1 ? 'test' : 'tests'

  return {
    status: count > 0 ? 'covered' : '',
    statusLabel: `${count} ${suffix}`,
    metaLines: [description],
  }
}

const getAxeCoreTestStatus = ({ component, title }) => {
  return getTestCategoryStatus({
    category: 'axeCore',
    component,
    description: 'Naming convention: axe-core: <component or behavior>.',
    title,
  })
}

const getAdaSemanticTestStatus = ({ component, title }) => {
  return getTestCategoryStatus({
    category: 'adaSemantic',
    component,
    description: 'Naming convention: ada-functional: <behavior>, or include aria, role, label, focus, keyboard, or tabIndex.',
    title,
  })
}

const getCoverageMetricStatus = ({ component, metric, title }) => {
  const coverage = getComponentCoverageMetrics({ component, title })
  const metricCoverage = coverage[metric] || { covered: 0, pct: 0, total: 0 }

  return {
    status: metricCoverage.pct >= 80 ? 'covered' : metricCoverage.pct > 0 ? 'in-progress' : '',
    statusLabel: `${Math.round(metricCoverage.pct)}%`,
    metaLines: [`${metricCoverage.covered}/${metricCoverage.total} ${metric} covered from Istanbul output.`],
  }
}

const PageShell = styled.div`
  color: #1f2933;
  font-family: ${typography.type.motiva};
  margin: 0 auto;
  max-width: 1180px;
  padding: 8px 8px 48px;

  .sbdocs-title {
    color: ${tokens.brand_primary};
    font-family: ${typography.type.motiva_medium};
    font-size: 36px;
    line-height: 1.15;
    margin-bottom: 10px;
  }

  .sbdocs-subtitle {
    color: #48515c;
    font-size: 16px;
    margin-bottom: 14px;
  }
`

const Header = styled.header`
  border-bottom: 1px solid #d8dadd;
  margin-bottom: 18px;
  padding: 8px 0 18px;
`

const Eyebrow = styled.div`
  color: #5f6670;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  margin-bottom: 8px;
  text-transform: uppercase;
`

const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
`

const Chip = styled.span`
  align-items: center;
  background: ${({ $tone }) => {
    if ($tone === 'success') return '#e6f4ea'
    if ($tone === 'warning') return '#fff4d6'
    if ($tone === 'danger') return '#fde8e8'
    return '#eef2f6'
  }};
  border: 1px solid ${({ $tone }) => {
    if ($tone === 'success') return '#a6d9b3'
    if ($tone === 'warning') return '#f3cf70'
    if ($tone === 'danger') return '#f5b4b4'
    return '#cfd6df'
  }};
  border-radius: 999px;
  color: ${({ $tone }) => {
    if ($tone === 'success') return '#116329'
    if ($tone === 'warning') return '#6f4d00'
    if ($tone === 'danger') return '#8a1f1f'
    return '#3f4650'
  }};
  display: inline-flex;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  padding: 7px 10px;
`

const TabList = styled.div`
  border-bottom: 1px solid #d8dadd;
  display: flex;
  gap: 4px;
  margin-bottom: 22px;
  overflow-x: auto;
`

const TabButton = styled.button`
  background: ${({ $selected }) => ($selected ? '#fff' : 'transparent')};
  border: 0;
  border-bottom: 3px solid ${({ $selected }) => ($selected ? tokens.brand_primary : 'transparent')};
  color: ${({ $selected }) => ($selected ? tokens.brand_primary : '#3f4650')};
  cursor: pointer;
  flex: 0 0 auto;
  font-family: ${typography.type.motiva_medium};
  font-size: 14px;
  font-weight: 700;
  min-height: 44px;
  padding: 10px 14px;

  &:disabled {
    cursor: default;
    opacity: 0.5;
  }

  &:focus {
    outline: 2px solid ${tokens.color_blue_500};
    outline-offset: 2px;
  }
`

const Panel = styled.section`
  display: ${({ $selected }) => ($selected ? 'block' : 'none')};
  padding-top: 10px;
`

const GuidanceGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  margin-bottom: 18px;
`

const GuidancePanel = styled.div`
  border: 1px solid #d8dadd;
  border-radius: 6px;
  padding: 18px;

  h3 {
    font-family: ${typography.type.motiva_medium};
    font-size: 18px;
    margin: 0 0 10px;
  }

  p,
  li {
    color: #3f4650;
    font-size: 14px;
    line-height: 1.5;
  }
`

const StatusRow = styled.div`
  align-items: flex-start;
  border-top: 1px solid #e5e7eb;
  display: grid;
  gap: 10px;
  grid-template-columns: minmax(160px, 1fr) auto;
  padding: 14px 0;

  &:first-of-type {
    border-top: 0;
    padding-top: 0;
  }
`

const StatusName = styled.div`
  color: #1f2933;
  font-family: ${typography.type.motiva_medium};
  font-size: 14px;
`

const StatusMeta = styled.div`
  color: #5f6670;
  display: grid;
  font-size: 13px;
  gap: 2px;
  line-height: 1.45;
  margin-top: 4px;
`

const EmptyNotes = styled.p`
  color: #5f6670;
  font-size: 14px;
`

const SectionHeading = styled.h2`
  color: #1f2933;
  font-family: ${typography.type.motiva_medium};
  font-size: 20px;
  margin: 24px 0 12px;
`

const TabSectionHeading = styled(SectionHeading)`
  font-size: 18px;
  margin-top: 0;
`

const renderUsageValue = (value) => {
  if (Array.isArray(value)) {
    return (
      <ul>
        {value.map((item) => (
          <li key={item}>
            {item}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <p>
      {value}
    </p>
  )
}

const renderReviewStatus = (key, value) => {
  const status = typeof value === 'string' ? value : value?.status
  const reviewedBy = value?.reviewedBy
  const reviewedOn = value?.reviewedOn
  const notes = value?.notes
  const dateLabel = value?.dateLabel || 'Last reviewed'
  const byLabel = value?.byLabel || 'Reviewed by'
  const metaLines = value?.metaLines

  return (
    <StatusRow key={key}>
      <div>
        <StatusName>
          {reviewStatusLabels[key]}
        </StatusName>
        {metaLines ? (
          <StatusMeta>
            {metaLines.map(line => (
              <span key={line}>
                {line}
              </span>
            ))}
          </StatusMeta>
        ) : (
          <StatusMeta>
            <span>
              {dateLabel}: {getRelativeDateLabel(reviewedOn)}
            </span>
            <span>
              {byLabel}: {reviewedBy}
            </span>
            {notes && (
              <span>
                {notes}
              </span>
            )}
          </StatusMeta>
        )}
      </div>
      <StatusChip tone={getReviewStatusTone(status)}>
        {value?.statusLabel || getReviewStatusLabel(status)}
      </StatusChip>
    </StatusRow>
  )
}

const ModernTabs = ({ tabs }) => {
  const defaultTabId = tabs[0].id
  const [activeTab, setActiveTab] = useState(() => getDocsTabFromUrl(tabs) || defaultTabId)

  const activateTab = (tabId) => {
    setActiveTab(tabId)
    updateDocsTabUrl(tabId)
  }

  useEffect(() => {
    const channel = addons.getChannel()

    if (!channel) return undefined

    const updateActiveTabFromQuery = () => {
      setActiveTab(getDocsTabFromUrl(tabs) || defaultTabId)
    }

    channel.on(UPDATE_QUERY_PARAMS, updateActiveTabFromQuery)

    return () => channel.off(UPDATE_QUERY_PARAMS, updateActiveTabFromQuery)
  }, [defaultTabId, tabs])

  useEffect(() => {
    const { tabId: requestedTab, tabStoryPath } = getDocsTabStateFromUrl(tabs)
    const nextActiveTab = requestedTab || defaultTabId

    setActiveTab((currentTab) => (nextActiveTab === currentTab ? currentTab : nextActiveTab))

    if (requestedTab && !tabStoryPath) {
      updateDocsTabUrl(requestedTab)
    }
  }, [defaultTabId, tabs])

  useEffect(() => {
    const navigationWindow = getDocsTabWindow()

    if (!navigationWindow) return undefined

    const onPopState = () => {
      setActiveTab(getDocsTabFromUrl(tabs) || defaultTabId)
    }

    navigationWindow.addEventListener('popstate', onPopState)

    return () => navigationWindow.removeEventListener('popstate', onPopState)
  }, [defaultTabId, tabs])

  useEffect(() => {
    window.requestAnimationFrame(scrollDocsHashIntoView)
  }, [activeTab])

  const onKeyDown = (event) => {
    const enabledTabs = tabs.filter((tab) => !tab.disabled)
    const currentIndex = enabledTabs.findIndex((tab) => tab.id === activeTab)
    const lastIndex = enabledTabs.length - 1
    let nextIndex = currentIndex

    if (event.key === 'ArrowRight') nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1
    if (event.key === 'ArrowLeft') nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = lastIndex

    if (nextIndex !== currentIndex) {
      event.preventDefault()
      activateTab(enabledTabs[nextIndex].id)
      document.getElementById(`${enabledTabs[nextIndex].id}-tab`)?.focus()
    }
  }

  return (
    <>
      <TabList
        aria-label="Component documentation sections"
        role="tablist"
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab) => (
          <TabButton
            aria-controls={`${tab.id}-panel`}
            aria-selected={activeTab === tab.id}
            disabled={tab.disabled}
            id={`${tab.id}-tab`}
            key={tab.id}
            role="tab"
            tabIndex={activeTab === tab.id ? 0 : -1}
            type="button"
            $selected={activeTab === tab.id}
            onClick={() => activateTab(tab.id)}
          >
            {tab.label}
          </TabButton>
        ))}
      </TabList>
      {tabs.map((tab) => (
        <Panel
          aria-labelledby={`${tab.id}-tab`}
          id={`${tab.id}-panel`}
          key={tab.id}
          role="tabpanel"
          $selected={activeTab === tab.id}
        >
          {tab.content}
        </Panel>
      ))}
    </>
  )
}

export const StatusChip = ({ children, tone }) => (
  <Chip $tone={tone}>
    {children}
  </Chip>
)

export const ModernStorybookDocsPage = () => {
  const resolvedOf = useOf('meta', ['meta'])
  const { componentStories, projectAnnotations, getStoryContext } = useContext(DocsContext)
  const storyFilter = projectAnnotations.parameters?.docs?.stories?.filter
  let demoStories = componentStories()
  if (storyFilter) demoStories = demoStories.filter((story) => storyFilter(story, getStoryContext(story)))
  // Match Stories filtering before excluding the primary example shown in Overview.
  if (demoStories.some((story) => story.tags?.includes('autodocs'))) {
    demoStories = demoStories.filter((story) => story.tags?.includes('autodocs') && !story.usesMount)
  }
  const hasDemos = demoStories.length > 1
  const preparedMeta = resolvedOf.preparedMeta || {}
  const isComponentPage = preparedMeta.title?.startsWith('Components/')
  const isDeprecated = preparedMeta.tags?.includes('deprecated')
  const axeStatus = getAxeStatus(preparedMeta.parameters?.staplesCustom?.axeCore)
  const component = useMemo(() => getComponentFromTitle(preparedMeta.title), [preparedMeta.title])
  const storyUsageSections = preparedMeta.parameters?.staplesCustom?.usage?.sections || []
  const accessibilityContent = preparedMeta.parameters?.staplesCustom?.accessibility?.content
  const defaultUsageSections = getComponentUsageGuidance({
    component,
    title: preparedMeta.title,
  })
  const statusMeta = preparedMeta.parameters?.staplesCustom?.status || {}
  const latestComponentChangeStatus = getLatestComponentChangeStatus(component?.id)
  const unitTestStatus = getUnitTestStatus({
    component,
    title: preparedMeta.title,
  })
  const functionalTestStatus = getTestCategoryStatus({
    category: 'functional',
    component,
    description: 'Naming convention: functional: <user behavior or state change>.',
    title: preparedMeta.title,
  })
  const styleVisualTestStatus = getTestCategoryStatus({
    category: 'styleVisual',
    component,
    description: 'Naming convention: style: <visual prop or CSS rule>.',
    title: preparedMeta.title,
  })
  const snapshotTestStatus = getTestCategoryStatus({
    category: 'snapshot',
    component,
    description: 'Naming convention: snapshot: <render state>.',
    title: preparedMeta.title,
  })
  const axeCoreTestStatus = getAxeCoreTestStatus({
    component,
    title: preparedMeta.title,
  })
  const adaSemanticTestStatus = getAdaSemanticTestStatus({
    component,
    title: preparedMeta.title,
  })
  const lineCoverageStatus = getCoverageMetricStatus({
    component,
    metric: 'lines',
    title: preparedMeta.title,
  })
  const branchCoverageStatus = getCoverageMetricStatus({
    component,
    metric: 'branches',
    title: preparedMeta.title,
  })
  const functionCoverageStatus = getCoverageMetricStatus({
    component,
    metric: 'functions',
    title: preparedMeta.title,
  })
  const statementCoverageStatus = getCoverageMetricStatus({
    component,
    metric: 'statements',
    title: preparedMeta.title,
  })
  const derivedStatusMeta = {
    lastUpdated: latestComponentChangeStatus,
    unitTests: unitTestStatus,
    functionalTests: functionalTestStatus,
    styleVisualTests: styleVisualTestStatus,
    snapshotTests: snapshotTestStatus,
    axeCoreTests: axeCoreTestStatus,
    adaSemanticTests: adaSemanticTestStatus,
    lineCoverage: lineCoverageStatus,
    branchCoverage: branchCoverageStatus,
    functionCoverage: functionCoverageStatus,
    statementCoverage: statementCoverageStatus,
    ...statusMeta,
  }
  const reviewStatusEntries = Object.entries(reviewStatusLabels)
  const usageSections = storyUsageSections.length > 0 ? storyUsageSections : defaultUsageSections
  const hasUsageContent = usageSections.length > 0
  const hasAccessibilityContent = Boolean(accessibilityContent)

  if (!isComponentPage) {
    return (
      <>
        <Title />
        <Subtitle />
        <Description />
        <Primary />
        <Controls />
        <Stories includePrimary={false} />
      </>
    )
  }

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <>
          <Description />
          <Primary />
          <SectionHeading>
            API
          </SectionHeading>
          <Controls />
        </>
      ),
    },
    {
      id: 'usage',
      label: 'Usage',
      disabled: !hasUsageContent,
      content: (
        <>
          {usageSections.length > 0 && (
            <GuidanceGrid>
              {usageSections.map((section) => (
                <GuidancePanel key={section.title}>
                  <h3>
                    {section.title}
                  </h3>
                  {renderUsageValue(section.content)}
                </GuidancePanel>
              ))}
            </GuidanceGrid>
          )}
        </>
      ),
    },
    {
      id: 'demos',
      label: 'Demos',
      disabled: !hasDemos,
      content: (
        <>
          <TabSectionHeading>
            Demos
          </TabSectionHeading>
          <Stories
            includePrimary={false}
            title={null}
          />
        </>
      ),
    },
    {
      id: 'accessibility',
      label: 'Accessibility',
      disabled: !hasAccessibilityContent,
      content: accessibilityContent,
    },
    {
      id: 'status',
      label: 'Status',
      content: (
        <>
          <GuidanceGrid>
            <GuidancePanel>
              <h3>
                Review tracking
              </h3>
              {reviewStatusEntries.map(([key]) => renderReviewStatus(key, derivedStatusMeta[key]))}
            </GuidancePanel>
          </GuidanceGrid>
        </>
      ),
    },
    {
      id: 'updates',
      label: 'Updates',
      disabled: !latestComponentChangeStatus,
      content: (
        <>
          {component ? (
            <ComponentChangeNotes id={component.id} />
          ) : (
            <EmptyNotes>
              Change history is not linked for this component yet.
            </EmptyNotes>
          )}
        </>
      ),
    },
  ].filter(Boolean)

  return (
    <PageShell>
      <Header>
        <Eyebrow>
          Component documentation
        </Eyebrow>
        <Title />
        <Subtitle />
        <ChipRow>
          {isDeprecated && <StatusChip
            tone="warning"
          >
            Deprecated
          </StatusChip>}
          <StatusChip
            tone={axeStatus.tone}
          >
            {axeStatus.label}
          </StatusChip>
        </ChipRow>
      </Header>
      <ModernTabs tabs={tabs} />
    </PageShell>
  )
}
