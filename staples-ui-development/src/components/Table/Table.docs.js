export const docs = `
  The Table component docs.
  
//props or args

  data,
  onClickHandler,
  isMultiSelect,
  selectable,
  isStickyHeader,
  moreOptions,
  isStickyColumn,
  resetRowSelection,
  onScrollEnd,
  height,
  singleCheckboxEvent,
  selectAllCheckBoxEvent,
  disabledRows,
  showRowCount,
  showCopy,
  showDelete,
  showEdit,
  showMore
  `

export const BaseExample = `
  <Table 
  data: {
    headings: [
      {
        title: 'USER',
        sortable: false,
      },
      {
        title: 'SUPERVISOR',
        sortable: false,
      },
      {
        title: 'TYPE',
        sortable: false,
      },
      {
        title: 'EMAIL',
        sortable: false,
      },
      {
        title: 'LOCATION',
        sortable: false,
      },
    ],
    rows: [
      ['Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
      ['Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe'],
      ['Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic'],
      ['Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United'],
      ['Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines'],
      ['Baker Debbie', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Algeria'],
      ['Holt Debra', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Alan Islands'],
      ['Roberts Nathan', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Bahrain'],
      ['Weaver Curtis', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Saint Barthelemy'],
      ['Curtis, Deanna', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Pakistan'],
      ['Lawson Alma', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Vietnam'],
      ['Mitc Michael', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Iran'],
      ['Law Jack', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
    ],
  },
  />
  `

export const RowSelectionExample = `
  <Table 
  data: {
    headings: [
      {
        title: 'USER',
        sortable: false,
      },
      {
        title: 'SUPERVISOR',
        sortable: false,
      },
      {
        title: 'TYPE',
        sortable: false,
      },
      {
        title: 'EMAIL',
        sortable: false,
      },
      {
        title: 'LOCATION',
        sortable: false,
      },
    ],
    rows: [
      ['Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
      ['Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe'],
      ['Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic'],
      ['Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United'],
      ['Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines'],
      ['Baker Debbie', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Algeria'],
      ['Holt Debra', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Alan Islands'],
      ['Roberts Nathan', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Bahrain'],
      ['Weaver Curtis', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Saint Barthelemy'],
      ['Curtis, Deanna', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Pakistan'],
      ['Lawson Alma', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Vietnam'],
      ['Mitc Michael', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Iran'],
      ['Law Jack', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
    ],
  },
  selectable: true,
  isMultiSelect: true,
  />
  `

export const FixedHeaderExample = `
  <Table 
  data: {
    headings: [
      {
        title: 'USER',
        sortable: false,
      },
      {
        title: 'SUPERVISOR',
        sortable: false,
      },
      {
        title: 'TYPE',
        sortable: false,
      },
      {
        title: 'EMAIL',
        sortable: false,
      },
      {
        title: 'LOCATION',
        sortable: false,
      },
    ],
    rows: [
      ['Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
      ['Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe'],
      ['Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic'],
      ['Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United'],
      ['Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines'],
      ['Baker Debbie', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Algeria'],
      ['Holt Debra', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Alan Islands'],
      ['Roberts Nathan', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Bahrain'],
      ['Weaver Curtis', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Saint Barthelemy'],
      ['Curtis, Deanna', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Pakistan'],
      ['Lawson Alma', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Vietnam'],
      ['Mitc Michael', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Iran'],
      ['Law Jack', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
    ],
  },
  selectable: true,
  isMultiSelect: true,
  isStickyHeader: true,
    />
  `

export const StickyColumnExample = `
  <Table
  data: {
    headings: [
      {
        title: 'USER',
        sortable: false,
      },
      {
        title: 'SUPERVISOR',
        sortable: false,
      },
      {
        title: 'TYPE',
        sortable: false,
      },
      {
        title: 'EMAIL',
        sortable: false,
      },
      {
        title: 'LOCATION',
        sortable: false,
      },
    ],
    rows: [
      ['Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
      ['Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe'],
      ['Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic'],
      ['Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United'],
      ['Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines'],
      ['Baker Debbie', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Algeria'],
      ['Holt Debra', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Alan Islands'],
      ['Roberts Nathan', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Bahrain'],
      ['Weaver Curtis', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Saint Barthelemy'],
      ['Curtis, Deanna', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Pakistan'],
      ['Lawson Alma', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Vietnam'],
      ['Mitc Michael', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Iran'],
      ['Law Jack', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
    ],
  },
  selectable: true,
  isMultiSelect: true,
  isStickyHeader: false,
  isStickyColumn: true, 
      />
  `

export const SortingExample = `
  <Table
  data: {
    headings: [
      {
        title: 'USER',
        sortable: false,
      },
      {
        title: 'SUPERVISOR',
        sortable: false,
      },
      {
        title: 'TYPE',
        sortable: false,
      },
      {
        title: 'EMAIL',
        sortable: false,
      },
      {
        title: 'LOCATION',
        sortable: false,
      },
    ],
    rows: [
      ['Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
      ['Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe'],
      ['Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic'],
      ['Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United'],
      ['Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines'],
      ['Baker Debbie', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Algeria'],
      ['Holt Debra', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Alan Islands'],
      ['Roberts Nathan', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Bahrain'],
      ['Weaver Curtis', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Saint Barthelemy'],
      ['Curtis, Deanna', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Pakistan'],
      ['Lawson Alma', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Vietnam'],
      ['Mitc Michael', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Iran'],
      ['Law Jack', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
    ],
  },
  selectable: true,
  isMultiSelect: true,
        />
  `
