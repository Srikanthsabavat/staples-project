import React, { useMemo, useState } from 'react'
import styled from 'styled-components'
import { SubSearch } from '../components/SubSearch/SubSearch'
import { tokens } from '../styles/tokens'
import { adaComplianceStatusRows } from './adaComplianceStatusData'
import { getStorybookRoutePath } from './storybookRoutes'

const statusMeta = {
  complete: {
    label: 'Active axe-core coverage',
    color: tokens.color_green_100,
    textColor: tokens.color_green_800,
  },
  skipped: {
    label: 'Skipped axe-core coverage',
    color: tokens.color_yellow_100,
    textColor: tokens.color_yellow_800,
  },
  queued: {
    label: 'Coverage queued',
    color: tokens.color_gray_100,
    textColor: tokens.color_gray_700,
  },
  notApplicable: {
    label: 'N/A',
    color: tokens.color_gray_200,
    textColor: tokens.color_text_primary,
  },
  notSet: {
    label: 'Needs review',
    color: tokens.color_red_100,
    textColor: tokens.color_red_800,
  },
}

const getAxeCoreStatus = (row) => {
  if (row.axeCoreUnitTests > 0) {
    return 'complete'
  }

  if (row.skippedAxeCoreUnitTests > 0) {
    return 'skipped'
  }

  if (row.axeCore === false) {
    return 'queued'
  }

  if (row.axeCore === null) {
    return 'notApplicable'
  }

  return 'notSet'
}

const getSummary = (rows) =>
  rows.reduce(
    (summary, row) => {
      const status = getAxeCoreStatus(row)

      return {
        ...summary,
        total: summary.total + 1,
        [status]: summary[status] + 1,
        withAxeCoreTests: summary.withAxeCoreTests + (row.axeCoreUnitTests > 0 || row.skippedAxeCoreUnitTests > 0 ? 1 : 0),
        axeCoreUnitTests: summary.axeCoreUnitTests + row.axeCoreUnitTests,
        skippedAxeCoreUnitTests: summary.skippedAxeCoreUnitTests + row.skippedAxeCoreUnitTests,
        adaFunctionalTests: summary.adaFunctionalTests + row.adaFunctionalTests,
      }
    },
    {
      total: 0,
      withAxeCoreTests: 0,
      complete: 0,
      skipped: 0,
      queued: 0,
      notApplicable: 0,
      notSet: 0,
      axeCoreUnitTests: 0,
      skippedAxeCoreUnitTests: 0,
      adaFunctionalTests: 0,
    }
  )

const Page = styled.div`
  color: ${tokens.color_text_primary};
  line-height: 1.5;
  padding: 24px;
`

const Intro = styled.div`
  max-width: 960px;

  h1 {
    margin: 0 0 8px;
  }

  p {
    margin: 0 0 12px;
  }
`

const ComponentLink = styled.a`
  color: ${tokens.color_text_link};
  font-weight: 700;
`

const SummaryGrid = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  margin: 24px 0;
  max-width: 1180px;
`

const SummaryCard = styled.div`
  background: ${tokens.background_primary};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  padding: 14px;

  strong {
    display: block;
    font-size: 28px;
    line-height: 1.1;
    margin-bottom: 4px;
  }

  span {
    color: ${tokens.color_gray_600};
    font-size: 13px;
    font-weight: 700;
  }
`

const Controls = styled.div`
  align-items: end;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 0 0 16px;
`

const Field = styled.label`
  display: grid;
  font-size: 13px;
  font-weight: 700;
  gap: 4px;

  input,
  select {
    border: 1px solid ${tokens.color_border_primary};
    border-radius: 4px;
    color: ${tokens.color_text_primary};
    font: inherit;
    min-height: 36px;
    min-width: 180px;
    padding: 6px 8px;
  }
`

const SearchField = styled.div`
  display: grid;
  font-size: 13px;
  font-weight: 700;
  gap: 4px;
  width: 260px;

  > div {
    padding: 0;
  }
`

const TableWrap = styled.div`
  max-height: 78vh;
  overflow: auto;
`

const Table = styled.table`
  border-collapse: separate;
  border-spacing: 0;
  min-width: 940px;
  width: 100%;
`

const HeaderCell = styled.th`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  color: ${tokens.color_text_primary};
  padding: 8px;
  position: sticky;
  text-align: left;
  top: 0;
  z-index: 2;
`

const Cell = styled.td`
  border: 1px solid ${tokens.color_border_primary};
  padding: 8px;
  vertical-align: top;
`

const NumberCell = styled(Cell)`
  text-align: right;
`

const StatusBadge = styled.span`
  background: ${({ status }) => statusMeta[status].color};
  border-radius: 999px;
  color: ${({ status }) => statusMeta[status].textColor};
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  min-width: 132px;
  padding: 4px 10px;
  text-align: center;
`

const getUniqueGroups = (rows) => ['All groups', ...Array.from(new Set(rows.map(({ group }) => group))).sort()]

const ADAComplianceStatusDemo = () => {
  const [groupFilter, setGroupFilter] = useState('All groups')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [searchValue, setSearchValue] = useState('')
  const summary = useMemo(() => getSummary(adaComplianceStatusRows), [])
  const groups = useMemo(() => getUniqueGroups(adaComplianceStatusRows), [])
  const rows = useMemo(
    () =>
      adaComplianceStatusRows
        .filter((row) => groupFilter === 'All groups' || row.group === groupFilter)
        .filter((row) => statusFilter === 'All statuses' || getAxeCoreStatus(row) === statusFilter)
        .filter((row) => row.name.toLowerCase().includes(searchValue.trim().toLowerCase()))
        .sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name)),
    [groupFilter, searchValue, statusFilter]
  )

  return (
    <Page>
      <Intro>
        <h1>
          ADA Compliance Status
        </h1>
      </Intro>

      <SummaryGrid>
        <SummaryCard>
          <strong>
            {summary.total}
          </strong>
          <span>
            Total components tracked
          </span>
        </SummaryCard>
        <SummaryCard>
          <strong>
            {summary.withAxeCoreTests}
          </strong>
          <span>
            Components with axe-core tests
          </span>
        </SummaryCard>
        <SummaryCard>
          <strong>
            {summary.complete}
          </strong>
          <span>
            Components with active axe-core coverage
          </span>
        </SummaryCard>
        <SummaryCard>
          <strong>
            {summary.skipped}
          </strong>
          <span>
            Components with skipped axe-core coverage
          </span>
        </SummaryCard>
        <SummaryCard>
          <strong>
            {summary.queued}
          </strong>
          <span>
            Components queued for axe-core
          </span>
        </SummaryCard>
        <SummaryCard>
          <strong>
            {summary.notApplicable}
          </strong>
          <span>
            Components outside ADA scope
          </span>
        </SummaryCard>
        <SummaryCard>
          <strong>
            {summary.notSet}
          </strong>
          <span>
            Components needing review
          </span>
        </SummaryCard>
        <SummaryCard>
          <strong>
            {summary.skippedAxeCoreUnitTests}
          </strong>
          <span>
            Skipped axe-core unit tests
          </span>
        </SummaryCard>
        <SummaryCard>
          <strong>
            {summary.adaFunctionalTests}
          </strong>
          <span>
            ADA functional tests
          </span>
        </SummaryCard>
      </SummaryGrid>

      <Controls>
        <SearchField>
          <span>
            Search component
          </span>
          <SubSearch
            ariaLabel="Search component"
            handleChange={(event, value) => setSearchValue(value)}
            inputType="text"
            maxLength={40}
            onClearInput={() => setSearchValue('')}
            placeHolder="Search component"
            showDropdown={false}
            size="sm"
            textValue={searchValue}
          />
        </SearchField>
        <Field>
          Group
          <select
            onChange={(event) => setGroupFilter(event.target.value)}
            value={groupFilter}
          >
            {groups.map((group) => (
              <option
                key={group}
              >
                {group}
              </option>
            ))}
          </select>
        </Field>
        <Field>
          Axe-core status
          <select
            onChange={(event) => setStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option>
              All statuses
            </option>
            <option
              value="complete"
            >
              {statusMeta.complete.label}
            </option>
            <option
              value="skipped"
            >
              {statusMeta.skipped.label}
            </option>
            <option
              value="queued"
            >
              {statusMeta.queued.label}
            </option>
            <option
              value="notApplicable"
            >
              {statusMeta.notApplicable.label}
            </option>
            <option
              value="notSet"
            >
              {statusMeta.notSet.label}
            </option>
          </select>
        </Field>
      </Controls>

      <TableWrap>
        <Table>
          <thead>
            <tr>
              <HeaderCell>
                Group
              </HeaderCell>
              <HeaderCell>
                Component
              </HeaderCell>
              <HeaderCell>
                Axe-core coverage
              </HeaderCell>
              <HeaderCell>
                Active axe-core tests
              </HeaderCell>
              <HeaderCell>
                Skipped axe-core tests
              </HeaderCell>
              <HeaderCell>
                ADA functional tests
              </HeaderCell>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const status = getAxeCoreStatus(row)

              return (
                <tr
                  key={`${row.group}-${row.name}`}
                >
                  <Cell>
                    {row.group}
                  </Cell>
                  <Cell>
                    {row.storyRouteKey ? <ComponentLink
                      href={getStorybookRoutePath(row.storyRouteKey)}
                    >
                      {row.name}
                    </ComponentLink> : row.name}
                  </Cell>
                  <Cell>
                    <StatusBadge
                      status={status}
                    >
                      {statusMeta[status].label}
                    </StatusBadge>
                  </Cell>
                  <NumberCell>
                    {row.axeCoreUnitTests}
                  </NumberCell>
                  <NumberCell>
                    {row.skippedAxeCoreUnitTests}
                  </NumberCell>
                  <NumberCell>
                    {row.adaFunctionalTests}
                  </NumberCell>
                </tr>
              )
            })}
          </tbody>
        </Table>
      </TableWrap>
    </Page>
  )
}

export const ADAComplianceStatus = (args) => (
  <ADAComplianceStatusDemo
    {...args}
  />
)

export default {
  component: ADAComplianceStatus,
  title: 'Misc',
  tags: ['!autodocs', 'internal'],
}
