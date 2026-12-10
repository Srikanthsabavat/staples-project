import React, { useMemo, useState } from 'react'
import styled from 'styled-components'
import { Page, StatusChip } from '../doc-components'
import { componentCoverageGeneratedAt, componentCoverageTotals } from '../doc-components/componentCoverageData'
import { getComponentCoverageMetrics, getComponentCoverageSummary, getTestCategoryTotals } from '../doc-components/componentTestCounts'
import { typography } from '../styles/fonts'
import { tokens } from '../styles/tokens'
import { adaComplianceComponentStatus } from './adaComplianceStatusConfig'
import { getStorybookRoutePath } from './storybookRoutes'

const groups = ['All', 'Forms', 'Navigation', 'Layout', 'Feedback', 'Display', 'Icons', 'Carousels', 'Overlays', 'Utilities']

const getAxeLabel = (axeCore) => {
  if (axeCore === true) return 'Accessibility reviewed'
  if (axeCore === false) return 'Accessibility queued'
  if (axeCore === null) return 'N/A'

  return 'Unclassified'
}

const getAxeTone = (axeCore) => {
  if (axeCore === true) return 'success'
  if (axeCore === false) return 'warning'

  return 'neutral'
}

const getCoverageCellColors = (pct) => {
  if (pct >= 80) {
    return {
      background: '#e6f4ea',
      border: '#a6d9b3',
      color: '#116329',
    }
  }

  if (pct >= 50) {
    return {
      background: '#fff4d6',
      border: '#f3cf70',
      color: '#6f4d00',
    }
  }

  return {
    background: '#fde8e8',
    border: '#f5b4b4',
    color: '#8a1f1f',
  }
}

const formatCoveragePercent = (pct) => `${Math.round(pct)}%`

const formatCount = (count) => count || '-'

const getAxeSortValue = (axeCore) => {
  if (axeCore === false) return 0
  if (axeCore === undefined) return 1
  if (axeCore === null) return 2

  return 3
}

const getCoverageGeneratedLabel = (generatedAt) => {
  const date = new Date(generatedAt)

  if (Number.isNaN(date.getTime())) return 'Coverage data generated from Istanbul output.'

  return `Coverage data generated ${date.toLocaleDateString()} from Istanbul output.`
}

const sortColumns = {
  adaSemantic: {
    label: 'ADA',
    getValue: ({ testCounts }) => testCounts.adaSemantic,
  },
  axeCore: {
    label: 'Axe',
    getValue: ({ testCounts }) => testCounts.axeCore,
  },
  accessibility: {
    label: 'Accessibility',
    getValue: ({ component }) => getAxeSortValue(component.axeCore),
  },
  branches: {
    label: 'Branches',
    getValue: ({ coverage }) => coverage.branches.pct,
  },
  component: {
    label: 'Component',
    getValue: ({ component }) => component.name,
  },
  files: {
    label: 'Files',
    getValue: ({ coverage }) => coverage.files,
  },
  functions: {
    label: 'Functions',
    getValue: ({ coverage }) => coverage.functions.pct,
  },
  functional: {
    label: 'Functional',
    getValue: ({ testCounts }) => testCounts.functional,
  },
  group: {
    label: 'Group',
    getValue: ({ component }) => component.group,
  },
  lines: {
    label: 'Lines',
    getValue: ({ coverage }) => coverage.lines.pct,
  },
  snapshots: {
    label: 'Snapshots',
    getValue: ({ testCounts }) => testCounts.snapshot,
  },
  statements: {
    label: 'Statements',
    getValue: ({ coverage }) => coverage.statements.pct,
  },
  styleVisual: {
    label: 'Style',
    getValue: ({ testCounts }) => testCounts.styleVisual,
  },
  tests: {
    label: 'Tests',
    getValue: ({ testCounts }) => testCounts.count,
  },
}

const getSortedRows = (rows, sortConfig) => (
  [...rows].sort((firstRow, secondRow) => {
    const firstValue = sortColumns[sortConfig.key].getValue(firstRow)
    const secondValue = sortColumns[sortConfig.key].getValue(secondRow)
    const direction = sortConfig.direction === 'asc' ? 1 : -1

    if (typeof firstValue === 'string' || typeof secondValue === 'string') {
      return String(firstValue).localeCompare(String(secondValue)) * direction
    }

    if (firstValue === secondValue) {
      return firstRow.component.name.localeCompare(secondRow.component.name)
    }

    return (firstValue - secondValue) * direction
  })
)

const Hero = styled.section`
  border-bottom: 1px solid #d8dadd;
  margin-bottom: 22px;
  padding: 6px 0 22px;
`

const Eyebrow = styled.div`
  color: ${tokens.brand_primary};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0;
  margin-bottom: 8px;
  text-transform: uppercase;
`

const Title = styled.h1`
  color: ${tokens.brand_primary};
  font-family: ${typography.type.motiva_medium};
  font-size: 40px;
  line-height: 1.15;
  margin: 0 0 12px;
`

const Intro = styled.p`
  color: #3f4650;
  font-size: 16px;
  line-height: 1.55;
  margin: 0;
  max-width: 780px;
`

const FilterBar = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 22px;
`

const Legend = styled.div`
  border: 1px solid #d8dadd;
  border-radius: 6px;
  display: grid;
  gap: 10px;
  margin-bottom: 22px;
  padding: 14px 16px;
`

const LegendTitle = styled.h2`
  color: #1f2933;
  font-family: ${typography.type.motiva_medium};
  font-size: 18px;
  margin: 0;
`

const CoverageSummary = styled.div`
  border: 1px solid #d8dadd;
  border-radius: 6px;
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  margin-bottom: 22px;
  padding: 14px 16px;
`

const CoverageMetric = styled.div`
  display: grid;
  gap: 4px;
`

const CoverageMetricValue = styled.div`
  color: #1f2933;
  font-family: ${typography.type.motiva_medium};
  font-size: 22px;
  line-height: 1.1;
`

const CoverageMetricLabel = styled.div`
  color: #5f6670;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
`

const LegendCopy = styled.p`
  color: #3f4650;
  font-size: 14px;
  line-height: 1.45;
  margin: 0;
`

const LegendList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
`

const LegendItem = styled.div`
  align-items: center;
  display: inline-flex;
  gap: 8px;
`

const LegendText = styled.span`
  color: #3f4650;
  font-size: 13px;
`

const FilterButton = styled.button`
  background: ${({ $selected }) => ($selected ? tokens.brand_primary : '#fff')};
  border: 1px solid ${({ $selected }) => ($selected ? tokens.brand_primary : '#c7c9cc')};
  border-radius: 999px;
  color: ${({ $selected }) => ($selected ? '#fff' : '#1f2933')};
  cursor: pointer;
  font-family: ${typography.type.motiva_medium};
  font-size: 13px;
  font-weight: 700;
  min-height: 34px;
  padding: 7px 12px;

  &:focus {
    outline: 2px solid ${tokens.color_blue_500};
    outline-offset: 2px;
  }
`

const ComponentName = styled.a`
  color: #005ea8;
  font-family: ${typography.type.motiva_medium};
  font-size: 14px;
  line-height: 1.25;
  text-decoration: none;

  &:hover,
  &:focus {
    color: ${tokens.brand_primary};
    text-decoration: underline;
  }
`

const ComponentGroup = styled.div`
  color: #5f6670;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
`

const TestCount = styled.span`
  color: #5f6670;
  font-size: 13px;
`

const TableFrame = styled.div`
  border: 1px solid #d8dadd;
  border-radius: 6px;
  max-height: 75vh;
  overflow: auto;
`

const CoverageTable = styled.table`
  border-collapse: separate;
  border-spacing: 0;
  min-width: 1120px;
  width: 100%;
`

const TableHeaderCell = styled.th`
  background: #f4f5f6;
  border-bottom: 1px solid #c7c9cc;
  color: #1f2933;
  font-size: 12px;
  padding: 0;
  position: sticky;
  text-align: left;
  top: 0;
  vertical-align: bottom;
  z-index: 2;
`

const HeaderButton = styled.button`
  align-items: center;
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  display: flex;
  font-family: ${typography.type.motiva_medium};
  font-size: 12px;
  font-weight: 700;
  gap: 5px;
  justify-content: ${({ $align }) => ($align === 'right' ? 'flex-end' : 'flex-start')};
  min-height: 42px;
  padding: 8px 10px;
  text-align: ${({ $align }) => $align || 'left'};
  text-transform: uppercase;
  width: 100%;

  &:focus {
    outline: 2px solid ${tokens.color_blue_500};
    outline-offset: -2px;
  }
`

const TableCell = styled.td`
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  color: #1f2933;
  font-size: 13px;
  padding: 9px 10px;
  vertical-align: middle;
`

const NumberCell = styled(TableCell)`
  font-variant-numeric: tabular-nums;
  text-align: right;
`

const CoverageCell = styled(NumberCell)`
  background: ${({ $pct }) => getCoverageCellColors($pct).background};
  border-bottom-color: ${({ $pct }) => getCoverageCellColors($pct).border};
  color: ${({ $pct }) => getCoverageCellColors($pct).color};
  font-family: ${typography.type.motiva_medium};
  font-weight: 700;
`

const CountCell = styled(NumberCell)`
  background: ${({ $hasCoverage }) => ($hasCoverage ? '#eef7ff' : '#f7f9fb')};
  color: ${({ $hasCoverage }) => ($hasCoverage ? '#005ea8' : '#5f6670')};
`

const ComponentCell = styled(TableCell)`
  min-width: 190px;
`

const ComponentCellContent = styled.div`
  display: grid;
  gap: 3px;
`

const EmptyState = styled.div`
  border: 1px solid #d8dadd;
  border-radius: 6px;
  color: #5f6670;
  font-size: 14px;
  padding: 18px;
`

const SortIndicator = ({ active, direction }) => (
  <span
    aria-hidden="true"
  >
    {active ? (direction === 'asc' ? '^' : 'v') : '-'}
  </span>
)

const SortHeader = ({ align, children, columnKey, sortConfig, onSort }) => {
  const active = sortConfig.key === columnKey

  return (
    <TableHeaderCell
      aria-sort={active ? (sortConfig.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
    >
      <HeaderButton
        $align={align}
        type="button"
        onClick={() => onSort(columnKey)}
      >
        <span>
          {children}
        </span>
        <SortIndicator
          active={active}
          direction={sortConfig.direction}
        />
      </HeaderButton>
    </TableHeaderCell>
  )
}

const PercentCell = ({ metric }) => (
  <CoverageCell
    $pct={metric.pct}
  >
    {formatCoveragePercent(metric.pct)}
  </CoverageCell>
)

const TestCategoryCell = ({ count }) => (
  <CountCell
    $hasCoverage={count > 0}
  >
    {formatCount(count)}
  </CountCell>
)

export const ComponentOverview = () => {
  const [activeGroup, setActiveGroup] = useState('All')
  const [sortConfig, setSortConfig] = useState({
    direction: 'asc',
    key: 'lines',
  })
  const testCategoryTotals = useMemo(() => getTestCategoryTotals(adaComplianceComponentStatus), [])
  const componentRows = useMemo(() => (
    adaComplianceComponentStatus.map((component) => ({
      component,
      coverage: getComponentCoverageMetrics({ component }),
      testCounts: getComponentCoverageSummary({ component }),
    }))
  ), [])
  const filteredRows = useMemo(() => (
    activeGroup === 'All'
      ? componentRows
      : componentRows.filter(({ component }) => component.group === activeGroup)
  ), [activeGroup, componentRows])
  const sortedRows = useMemo(() => getSortedRows(filteredRows, sortConfig), [filteredRows, sortConfig])

  const handleSort = (key) => {
    setSortConfig((currentSort) => ({
      direction: currentSort.key === key && currentSort.direction === 'asc' ? 'desc' : 'asc',
      key,
    }))
  }

  return (
    <Page>
      <Hero>
        <Eyebrow>
          Component library
        </Eyebrow>
        <Title>
          Component Overview
        </Title>
        <Intro>
          Browse Staples UI components by product area, compare Istanbul coverage, and sort by the signal that matters for the current testing pass.
        </Intro>
      </Hero>

      <Legend>
        <LegendTitle>
          Status Labels
        </LegendTitle>
        <LegendCopy>
          Coverage cells are color coded by percentage: green is 80% or higher, yellow is 50-79%, and red is below 50%. Test-count cells show a dash when a category is not currently tracked.
        </LegendCopy>
        <LegendList>
          <LegendItem>
            <StatusChip
              tone="success"
            >
              Accessibility reviewed
            </StatusChip>
            <LegendText>
              Axe-core unit coverage exists.
            </LegendText>
          </LegendItem>
          <LegendItem>
            <StatusChip
              tone="warning"
            >
              Accessibility queued
            </StatusChip>
            <LegendText>
              Coverage is tracked but not complete.
            </LegendText>
          </LegendItem>
          <LegendItem>
            <StatusChip
              tone="neutral"
            >
              N/A
            </StatusChip>
            <LegendText>
              Axe-core coverage is not applicable.
            </LegendText>
          </LegendItem>
        </LegendList>
      </Legend>

      <CoverageSummary
        aria-label="Testing coverage summary"
      >
        <CoverageMetric>
          <CoverageMetricValue>
            {formatCoveragePercent(componentCoverageTotals.lines.pct)}
          </CoverageMetricValue>
          <CoverageMetricLabel>
            Line coverage
          </CoverageMetricLabel>
        </CoverageMetric>
        <CoverageMetric>
          <CoverageMetricValue>
            {formatCoveragePercent(componentCoverageTotals.statements.pct)}
          </CoverageMetricValue>
          <CoverageMetricLabel>
            Statement coverage
          </CoverageMetricLabel>
        </CoverageMetric>
        <CoverageMetric>
          <CoverageMetricValue>
            {formatCoveragePercent(componentCoverageTotals.branches.pct)}
          </CoverageMetricValue>
          <CoverageMetricLabel>
            Branch coverage
          </CoverageMetricLabel>
        </CoverageMetric>
        <CoverageMetric>
          <CoverageMetricValue>
            {formatCoveragePercent(componentCoverageTotals.functions.pct)}
          </CoverageMetricValue>
          <CoverageMetricLabel>
            Function coverage
          </CoverageMetricLabel>
        </CoverageMetric>
        <CoverageMetric>
          <CoverageMetricValue>
            {testCategoryTotals.withUnitTestCoverage}
            /
            {testCategoryTotals.components}
          </CoverageMetricValue>
          <CoverageMetricLabel>
            Components with tests
          </CoverageMetricLabel>
        </CoverageMetric>
        <CoverageMetric>
          <CoverageMetricValue>
            {testCategoryTotals.unitTests}
          </CoverageMetricValue>
          <CoverageMetricLabel>
            Unit tests tracked
          </CoverageMetricLabel>
        </CoverageMetric>
        <CoverageMetric>
          <CoverageMetricValue>
            {componentCoverageTotals.files}
          </CoverageMetricValue>
          <CoverageMetricLabel>
            Source files covered
          </CoverageMetricLabel>
        </CoverageMetric>
        <CoverageMetric>
          <TestCount>
            {getCoverageGeneratedLabel(componentCoverageGeneratedAt)}
          </TestCount>
        </CoverageMetric>
      </CoverageSummary>

      <FilterBar
        aria-label="Filter components by group"
        role="toolbar"
      >
        {groups.map((group) => (
          <FilterButton
            aria-pressed={activeGroup === group}
            key={group}
            type="button"
            $selected={activeGroup === group}
            onClick={() => setActiveGroup(group)}
          >
            {group}
          </FilterButton>
        ))}
      </FilterBar>

      {sortedRows.length > 0 ? (
        <TableFrame>
          <CoverageTable>
            <thead>
              <tr>
                <SortHeader
                  columnKey="component"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Component
                </SortHeader>
                <SortHeader
                  columnKey="group"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Group
                </SortHeader>
                <SortHeader
                  columnKey="lines"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Lines
                </SortHeader>
                <SortHeader
                  columnKey="statements"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Statements
                </SortHeader>
                <SortHeader
                  columnKey="branches"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Branches
                </SortHeader>
                <SortHeader
                  columnKey="functions"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Functions
                </SortHeader>
                <SortHeader
                  columnKey="tests"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Tests
                </SortHeader>
                <SortHeader
                  columnKey="functional"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Functional
                </SortHeader>
                <SortHeader
                  columnKey="styleVisual"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Style
                </SortHeader>
                <SortHeader
                  columnKey="snapshots"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Snapshots
                </SortHeader>
                <SortHeader
                  columnKey="adaSemantic"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  ADA
                </SortHeader>
                <SortHeader
                  columnKey="axeCore"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Axe
                </SortHeader>
                <SortHeader
                  columnKey="accessibility"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Accessibility
                </SortHeader>
                <SortHeader
                  columnKey="files"
                  align="right"
                  sortConfig={sortConfig}
                  onSort={handleSort}
                >
                  Files
                </SortHeader>
              </tr>
            </thead>
            <tbody>
              {sortedRows.map(({ component, coverage, testCounts }) => (
                <tr
                  key={component.key}
                >
                  <ComponentCell>
                    <ComponentCellContent>
                      <ComponentName
                        href={getStorybookRoutePath(component.storyRouteKey)}
                      >
                        {component.name}
                      </ComponentName>
                      <TestCount>
                        {testCounts.count}
                        {' '}
                        {testCounts.count === 1 ? 'unit test' : 'unit tests'}
                      </TestCount>
                    </ComponentCellContent>
                  </ComponentCell>
                  <TableCell>
                    <ComponentGroup>
                      {component.group}
                    </ComponentGroup>
                  </TableCell>
                  <PercentCell
                    metric={coverage.lines}
                  />
                  <PercentCell
                    metric={coverage.statements}
                  />
                  <PercentCell
                    metric={coverage.branches}
                  />
                  <PercentCell
                    metric={coverage.functions}
                  />
                  <NumberCell>
                    {testCounts.count}
                  </NumberCell>
                  <TestCategoryCell
                    count={testCounts.functional}
                  />
                  <TestCategoryCell
                    count={testCounts.styleVisual}
                  />
                  <TestCategoryCell
                    count={testCounts.snapshot}
                  />
                  <TestCategoryCell
                    count={testCounts.adaSemantic}
                  />
                  <TestCategoryCell
                    count={testCounts.axeCore}
                  />
                  <TableCell>
                    <StatusChip
                      tone={getAxeTone(component.axeCore)}
                    >
                      {getAxeLabel(component.axeCore)}
                    </StatusChip>
                  </TableCell>
                  <NumberCell>
                    {coverage.files}
                  </NumberCell>
                </tr>
              ))}
            </tbody>
          </CoverageTable>
        </TableFrame>
      ) : (
        <EmptyState>
          No components match this filter.
        </EmptyState>
      )}
    </Page>
  )
}

export default {
  component: ComponentOverview,
  parameters: {
    previewTabs: {
      'storybook/docs/panel': { hidden: true },
    },
  },
  title: 'Misc',
  tags: ['!autodocs', 'stable'],
}
