/* eslint-disable no-console */
import React, { useRef, useState } from 'react'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Table } from './Table'

export default {
  title: 'Components/Layout/Table',
  component: Table,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    data: {
      table: { category: 'Appearance' },
      description: 'The data used to fill the table.',
    },
    onClickHandler: {
      table: { category: 'Appearance' },
      description: 'To do Row select event (edit, delete, copy, more details).',
    },
    selectable: {
      table: { category: 'Appearance' },
      description: 'To do single row selection',
    },
    isMultiSelect: {
      table: { category: 'Appearance' },
      description: 'To do multiple rows selection.',
    },
    isStickyHeader: {
      table: { category: 'Appearance' },
      description: 'Determines if the header remains stationary on scroll.',
    },
    moreOptions: {
      table: { category: 'Appearance' },
      description: 'Allows to show the menu option(edit, delete, copy, more details).',
    },
    showEdit: {
      table: { category: 'Appearance' },
      description: 'To show the edit option',
    },
    showDelete: {
      table: { category: 'Appearance' },
      description: 'To show the delete option',
    },
    showCopy: {
      table: { category: 'Appearance' },
      description: 'To show the copy option',
    },
    showMore: {
      table: { category: 'Appearance' },
      description: 'To show the more option',
    },
    caption: {
      table: { category: 'ADA' },
      description: 'Used to describe table.',
    },
    isStickyColumn: {
      table: { category: 'Appearance' },
      description: 'Determines if the first column remains stationary on scroll.',
    },
    showRowCount: {
      table: { category: 'Appearance' },
      description: 'To show the selected row count',
    },
    resetRowSelection: {
      table: { category: 'Appearance' },
      description: 'To reset row selection',
    },
    onScrollEnd: {
      table: { category: 'Appearance' },
      description: 'To provide a callback for listening onScrollEnd event ',
    },
    height: {
      table: { category: 'Appearance' },
      description: 'Determines the height of the table.',
    },
    singleCheckboxEvent: {
      table: { category: 'Appearance' },
      description: 'To provide a callback for single checkbox selection event',
    },
    selectAllCheckBoxEvent: {
      table: { category: 'Appearance' },
      description: 'To provide a callback for select all checkbox event',
    },
    disabledRows: {
      table: { category: 'Appearance' },
      description: 'To disable rows based on row index',
    },
    customSort: {
      table: { category: 'Appearance' },
      description: 'To provide a callback for the sort function to allow custom sort',
    },
    allowShiftSelect: {
      table: { category: 'Appearance' },
      description: 'To do multi select/deselect with shift + click',
    },
    isToggle: {
      table: { category: 'Appearance' },
      description: 'To do toggle selection',
    },
    onApprove: {
      table: { category: 'Appearance' },
      description: 'Callback fired when the approve action is triggered for a row.',
    },
    onDecline: {
      table: { category: 'Appearance' },
      description: 'Callback fired when the decline action is triggered for a row.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.table,
    },
  },
}

export const Base = {
  args: {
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
    selectable: false,
    moreOptions: true,
    isMultiSelect: false,
    isStickyColumn: false,
    isStickyHeader: false,
    showRowCount: false,
    showEdit: true,
    showDelete: true,
    showCopy: true,
    showMore: true,
    height: 400,
    caption: 'hello world',
    onScrollEnd: () => {},
  },
}

export const OneRow = {
  args: {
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
      rows: [['Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland']],
    },
    selectable: false,
    moreOptions: true,
    showEdit: true,
    isMultiSelect: false,
    isStickyColumn: false,
    isStickyHeader: false,
    showRowCount: false,
    height: 400,
    caption: 'hello world',
    onScrollEnd: () => {},
  },
}

export const RowSelection = {
  args: {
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
    moreOptions: true,
    showDelete: true,
    isStickyColumn: false,
    isStickyHeader: false,
    showRowCount: false,
    height: 400,
    onScrollEnd: () => {},
    singleCheckboxEvent: () => {},
    selectAllCheckBoxEvent: () => {},
    disabledRows: [2],
  },
}
export const FixedHeader = {
  args: {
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
    moreOptions: true,
    showEdit: true,
    isStickyColumn: false,
    showRowCount: false,
    height: 400,
    onScrollEnd: () => {},
  },
}

export const StickyColumn = {
  args: {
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
        {
          title: 'CELL',
          sortable: false,
        },
        {
          title: 'PHONE',
          sortable: false,
        },
        {
          title: 'RELOCATION',
          sortable: false,
        },
        {
          title: 'GENDER',
          sortable: false,
        },
      ],
      rows: [
        ['Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland', '9876543210', '7629292921', 'Yes', 'Male'],
        ['Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe', '4567890321', '6297392028', 'No', 'Female'],
        ['Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic', '3456789021', '4278292748', 'Yes', 'Male'],
        ['Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United', '2345678901', '9289390126', 'No', 'Female'],
        ['Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines', '9289390126', '82643829107', 'Yes', 'Male'],
        ['Baker Debbie', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Algeria', '5618390217', '7626382190', 'No', 'Female'],
        ['Holt Debra', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Alan Islands', '6102839021', '9289390126', 'Yes', 'Male'],
        ['Roberts Nathan', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Bahrain', '7626382190', '5618390217', 'No', 'Female'],
        ['Weaver Curtis', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Saint Barthelemy', '82643829107', '5618390217', 'Yes', 'Male'],
        ['Curtis, Deanna', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Pakistan', '9289390126', '8620951840', 'No', 'Female'],
        ['Lawson Alma', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Vietnam', '4278292748', '3456789021', 'Yes', 'Male'],
        ['Mitc Michael', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Iran', '6297392028', '9876543210', 'No', 'Female'],
        ['Law Jack', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland', '7629292921', '2345678901', 'Yes', 'Male'],
      ],
    },
    selectable: true,
    isMultiSelect: true,
    isStickyHeader: false,
    isStickyColumn: true,
    moreOptions: true,
    showCopy: true,
    showRowCount: false,
    height: 400,
    onScrollEnd: () => {},
  },
}

export const Sorting = {
  args: {
    data: {
      headings: [
        {
          title: 'USER',
          sortable: true,
        },
        {
          title: 'SUPERVISOR',
          sortable: true,
        },
        {
          title: 'TYPE',
          sortable: true,
        },
        {
          title: 'EMAIL',
          sortable: true,
        },
        {
          title: 'LOCATION',
          sortable: true,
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
    moreOptions: true,
    showCopy: true,
    isStickyColumn: false,
    isStickyHeader: false,
    showRowCount: false,
    height: 400,
    onScrollEnd: () => {},
  },
}

export const CustomSorting = {
  args: {
    data: {
      headings: [
        {
          title: 'USER',
          sortable: true,
        },
        {
          title: 'SUPERVISOR',
          sortable: true,
        },
        {
          title: 'TYPE',
          sortable: true,
        },
        {
          title: 'EMAIL',
          sortable: true,
        },
        {
          title: 'LOCATION',
          sortable: true,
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
    moreOptions: true,
    isStickyColumn: false,
    isStickyHeader: false,
    showRowCount: false,
    showCopy: true,
    height: 400,
    onScrollEnd: () => {},
    customSort: (column, sortOrder) => {
      console.log(column, sortOrder)
    },
  },
}

export const TableWithHTML = {
  args: {
    data: {
      headings: [
        {
          title: 'Staples Rewards',
          sortable: true,
        },
        {
          title: 'Total spend',
          sortable: false,
        },
        {
          title: 'Coupons used',
          sortable: false,
        },
        {
          title: 'Qualifying spend',
          sortable: false,
        },
        {
          title: 'Product Image',
          sortable: false,
        },
      ],
      rows: [
        [
          '2% back in Rewards*',
          <a
            key="staples-link"
            aria-label="Staples Link"
            target="_blank"
            href="https://www.staples.com/"
            rel="noreferrer"
          >
            Staples Link
          </a>,
          '$150.00',
          '$150.00',
          <div
            key="img1"
          >
            <img
              alt="staples"
              src="https://www.staples-3p.com/s7/is/image/Staples/sp71196477_sc7?wid=70&hei=70"
            />
          </div>,
        ],
        [
          'Bonus events',
          '$20.00',
          '$150.00',
          '$0.00',
          <div
            key="img2"
          >
            <img
              alt="staples"
              src="https://www.staples-3p.com/s7/is/image/Staples/sp71196477_sc7?wid=70&hei=70"
            />
          </div>,
        ],
        [
          'October 2020 total',
          <a
            key="staples-link"
            aria-label="Staples Link"
            target="_blank"
            href="https://www.staples.com/"
            rel="noreferrer"
          >
            Staples Link
          </a>,
          '$150.00',
          '$150.00',
          <div
            key="img3"
          >
            <img
              alt="staples"
              src="https://www.staples-3p.com/s7/is/image/Staples/sp71196477_sc7?wid=70&hei=70"
            />
          </div>,
        ],
        [
          'Total Summary',
          '$0.00',
          '$150.00',
          <a
            key="staples-link"
            aria-label="Staples Link"
            target="_blank"
            href="https://www.staples.com/"
            rel="noreferrer"
          >
            Staples Link
          </a>,
          <div
            key="img4"
          >
            <img
              alt="staples"
              src="https://www.staples-3p.com/s7/is/image/Staples/sp71196477_sc7?wid=70&hei=70"
            />
          </div>,
        ],
      ],
    },
    selectable: true,
    isMultiSelect: true,
    moreOptions: true,
    isStickyColumn: false,
    isStickyHeader: true,
    showRowCount: false,
    showCopy: true,
    showEdit: true,
    showDelete: true,
    showMore: true,
    height: 400,
  },
}

export const ShiftSelect = {
  args: {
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
    isMultiSelect: false,
    moreOptions: true,
    showDelete: true,
    isStickyColumn: false,
    isStickyHeader: false,
    showRowCount: false,
    height: 400,
    onScrollEnd: () => {},
    singleCheckboxEvent: () => {},
    selectAllCheckBoxEvent: () => {},
    disabledRows: [2],
    allowShiftSelect: true,
  },
}

export const ToggleSelection = {
  args: {
    data: {
      headings: [
        {
          title: 'ASSIGNED',
          sortable: false,
        },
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
        [true, 'Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
        [false, 'Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe'],
        [true, 'Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic'],
        [false, 'Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United'],
        [true, 'Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines'],
        [false, 'Baker Debbie', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Algeria'],
        [true, 'Holt Debra', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Alan Islands'],
        [false, 'Roberts Nathan', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Bahrain'],
        [true, 'Weaver Curtis', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Saint Barthelemy'],
        [true, 'Curtis, Deanna', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Pakistan'],
        [false, 'Lawson Alma', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Vietnam'],
        [true, 'Mitc Michael', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Iran'],
        [true, 'Law Jack', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
      ],
    },
    selectable: false,
    isMultiSelect: false,
    moreOptions: false,
    showDelete: false,
    isStickyColumn: false,
    isStickyHeader: false,
    showRowCount: false,
    height: 400,
    onScrollEnd: () => {},
    singleCheckboxEvent: (selected) => {
      console.log(selected)
    },
    selectAllCheckBoxEvent: () => {},
    disabledRows: [],
    isToggle: true,
  },
}

// ---- Imperative Toggle API test ----
const ToggleImperativeDemo = (args) => {
  const tableRef = useRef(null)
  const [mirror, setMirror] = useState([])

  const setSome = () => {
    const rows = [0, 2, 4]
    tableRef.current?.setSelectedRows(rows)
    setMirror(rows)
  }

  const clearAll = () => {
    tableRef.current?.clearSelectedRows()
    setMirror([])
  }

  const read = () => {
    const r = tableRef.current?.getSelectedRows?.() || []
    alert(JSON.stringify(r))
  }

  return (
    <div
      style={{ display: 'grid', gap: 12, maxWidth: 800 }}
    >
      <Table
        ref={tableRef}
        {...args}
      />
      <div
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
      >
        <button
          type="button"
          onClick={setSome}
        >
          setSelectedRows([0,2,4])
        </button>
        <button
          type="button"
          onClick={clearAll}
        >
          clearSelectedRows()
        </button>
        <button
          type="button"
          onClick={read}
        >
          getSelectedRows()
        </button>
      </div>
      <small>
        mirror:
        {JSON.stringify(mirror)}
      </small>
    </div>
  )
}

export const ToggleImperative = {
  args: {
    data: {
      headings: [
        { title: 'ASSIGNED', sortable: false },
        { title: 'USER', sortable: false },
        { title: 'SUPERVISOR', sortable: false },
        { title: 'TYPE', sortable: false },
        { title: 'EMAIL', sortable: false },
        { title: 'LOCATION', sortable: false },
      ],
      rows: [
        [true, 'Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland'],
        [false, 'Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe'],
        [true, 'Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic'],
        [false, 'Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United'],
        [true, 'Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines'],
      ],
    },
    isToggle: true,
    selectable: false,
    isMultiSelect: false,
    moreOptions: false,
    showDelete: false,
    isStickyColumn: false,
    isStickyHeader: false,
    showRowCount: false,
    height: 300,
    onScrollEnd: () => {},
    singleCheckboxEvent: () => {},
    selectAllCheckBoxEvent: () => {},
    disabledRows: [],
  },
  render: (args) => (
    <ToggleImperativeDemo
      {...args}
    />
  ),
}

export const StickyColumnRightForXS = {
  args: {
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
        {
          title: 'CELL',
          sortable: false,
        },
        {
          title: 'PHONE',
          sortable: false,
        },
        {
          title: 'APPROVE',
          sortable: false,
        },
        {
          title: 'DECLINE',
          sortable: false,
        },
      ],
      rows: [
        ['Holt Debra', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland', '9876543210', '7629292921', 'Yes', 'Male'],
        ['Simons Nevaeh', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Soa Tome Principe', '4567890321', '6297392028', 'No', 'Female'],
        ['Hanson Jessica', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Central African Republic', '3456789021', '4278292748', 'Yes', 'Male'],
        ['Jennings, Tim', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'United', '2345678901', '9289390126', 'No', 'Female'],
        ['Lawson Kenzi', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Saint Vincent and the Grenadines', '9289390126', '82643829107', 'Yes', 'Male'],
        ['Baker Debbie', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Algeria', '5618390217', '7626382190', 'No', 'Female'],
        ['Holt Debra', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Alan Islands', '6102839021', '9289390126', 'Yes', 'Male'],
        ['Roberts Nathan', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Bahrain', '7626382190', '5618390217', 'No', 'Female'],
        ['Weaver Curtis', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Saint Barthelemy', '82643829107', '5618390217', 'Yes', 'Male'],
        ['Curtis, Deanna', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Pakistan', '9289390126', '8620951840', 'No', 'Female'],
        ['Lawson Alma', 'Jenny Wilson', 'Associate', 'debra.holt@example.com', 'Vietnam', '4278292748', '3456789021', 'Yes', 'Male'],
        ['Mitc Michael', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Iran', '6297392028', '9876543210', 'No', 'Female'],
        ['Law Jack', 'Jenny Wilson', 'Supervisor', 'debra.holt@example.com', 'Ireland', '7629292921', '2345678901', 'Yes', 'Male'],
      ],
    },
    selectable: false,
    isMultiSelect: false,
    isStickyHeader: false,
    isStickyColumn: false,
    moreOptions: false,
    showCopy: false,
    showRowCount: false,
    height: 400,
    isStickyColumnRight: true,
    stickyRightWidth: 50, // 100 for size sm
    size: 'xs',
    onScrollEnd: () => {},
    onApprove: (rowIndex) => {
      console.log('Approved row', rowIndex)
    },
    onDecline: (rowIndex) => {
      console.log('Declined row', rowIndex)
    },
  },
}
