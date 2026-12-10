
import React from 'react'
import { Table } from '../components/Table/Table'
import { Heading, Page } from '../doc-components'

const SchedulePage = () => (
  <Page>
    <Heading>
      Staples UI Publish Schedule
    </Heading>
    {scheduleQuarters.map((scheduleQuarter) => (
      <React.Fragment
        key={scheduleQuarter.quarter}
      >
        <Heading>
          {scheduleQuarter.quarter}
          {' '}
          Publish Schedule
        </Heading>
        <Table
          data={getTableData(scheduleQuarter)}
          moreOptions={false}
          isStickyHeader
          height="auto"
          defaultSortColumn={0}
        />
      </React.Fragment>
    ))}
  </Page>
)

export const ReleaseSchedule = {
  name: 'Release Schedule',
  render: () => <SchedulePage />,
}

const scheduleQuarters = [
  {
    quarter: '26Q4',
    sprints: [
      {
        name: 'Sprint 1',
        version: '1.106.x',
        dates: ['Thursday, Nov 5, 2026', 'Monday, Nov 9, 2026', 'Wednesday, Nov 11, 2026', 'Wednesday, Nov 18, 2026'],
      },
      {
        name: 'Sprints 2 and 3',
        version: '1.107.x',
        dates: ['Thursday, Dec 3, 2026', 'Monday, Dec 7, 2026', 'Wednesday, Dec 9, 2026', 'Wednesday, Dec 16, 2026'],
      },
      {
        name: 'Sprint 4',
        version: '1.108.x',
        dates: ['Thursday, Dec 17, 2026', 'Monday, Dec 21, 2026', 'Wednesday, Jan 13, 2027', 'Wednesday, Jan 20, 2027'],
      },
      {
        name: 'Sprint 5',
        version: '1.109.x',
        dates: ['Thursday, Jan 7, 2027', 'Monday, Jan 11, 2027', 'Wednesday, Jan 13, 2027', 'Wednesday, Jan 20, 2027'],
      },
      {
        name: 'Sprint 6',
        version: '1.110.x',
        dates: ['Thursday, Jan 21, 2027', 'Monday, Jan 25, 2027', 'Wednesday, Jan 27, 2027', 'Wednesday, Feb 3, 2027'],
      },
    ],
  },
]

const getTableData = ({ sprints }) => ({
  headings: [
    {
      title: 'Sprint',
      sortable: false,
    },
    {
      title: 'Beta publish',
      sortable: false,
    },
    {
      title: 'Final publish',
      sortable: false,
    },
    {
      title: 'Code cut',
      sortable: false,
    },
    {
      title: 'Ecomm release',
      sortable: false,
    },
  ],
  rows: sprints.map((sprint) => [
    (
      <div>
        <div>
          {sprint.name}
        </div>
        <div>
          {sprint.version}
        </div>
      </div>
    ),
    ...sprint.dates,
  ]),
})

export default {
  component: SchedulePage,
  parameters: {
    previewTabs: {
      'storybook/docs/panel': { hidden: true },
    },
  },
  title: 'Overview',
  tags: ['!autodocs', 'internal', 'release', 'publish', 'version'],
}
