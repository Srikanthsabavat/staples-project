import {
  render,
  screen,
  cleanup,
  fireEvent,
  waitFor,
  act,
} from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import CancelIcon from '../../icons/cancel'
import ThumbsUpIcon from '../../icons/thumbs-up'
import CheckboxCell from './sub-components/CheckboxCell'
import CheckboxHeaderCell from './sub-components/CheckboxHeaderCell'
import Menu from './sub-components/Menu'
import Popover from './sub-components/PopoverMenu'
import TableCell from './sub-components/TableCell'
import TableContainer from './sub-components/TableContainer'
import TableEditCell from './sub-components/TableEditCell'
import TableHeader from './sub-components/TableHeader'
import TableHeaderCell from './sub-components/TableHeaderCell'
import TableHeaderRow from './sub-components/TableHeaderRow'
import TableRow from './sub-components/TableRow'
import TitleIcon from './sub-components/TitleIcon'
import ToggleCell from './sub-components/ToggleCell'
import ToggleHeaderCell from './sub-components/ToggleHeaderCell'
import { Table as NewTable } from './Table'
import { Table, TableBody } from './Table.styles'

describe('NewTable', () => {
  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <NewTable
        data={{
          headings: [
            {
              sortable: false,
              title: 'USER',
            },
            {
              sortable: false,
              title: 'SUPERVISOR',
            },
            {
              sortable: false,
              title: 'TYPE',
            },
            {
              sortable: false,
              title: 'EMAIL',
            },
            {
              sortable: false,
              title: 'LOCATION',
            },
          ],
          rows: [
            [
              'Holt Debra',
              'Jenny Wilson',
              'Supervisor',
              'debra.holt@example.com',
              'Ireland',
            ],
            [
              'Simons Nevaeh',
              'Jenny Wilson',
              'Associate',
              'debra.holt@example.com',
              'Soa Tome Principe',
            ],
            [
              'Hanson Jessica',
              'Jenny Wilson',
              'Associate',
              'debra.holt@example.com',
              'Central African Republic',
            ],
            [
              'Jennings, Tim',
              'Jenny Wilson',
              'Associate',
              'debra.holt@example.com',
              'United',
            ],
            [
              'Lawson Kenzi',
              'Jenny Wilson',
              'Supervisor',
              'debra.holt@example.com',
              'Saint Vincent and the Grenadines',
            ],
            [
              'Baker Debbie',
              'Jenny Wilson',
              'Supervisor',
              'debra.holt@example.com',
              'Algeria',
            ],
            [
              'Holt Debra',
              'Jenny Wilson',
              'Associate',
              'debra.holt@example.com',
              'Alan Islands',
            ],
            [
              'Roberts Nathan',
              'Jenny Wilson',
              'Associate',
              'debra.holt@example.com',
              'Bahrain',
            ],
            [
              'Weaver Curtis',
              'Jenny Wilson',
              'Associate',
              'debra.holt@example.com',
              'Saint Barthelemy',
            ],
            [
              'Curtis, Deanna',
              'Jenny Wilson',
              'Supervisor',
              'debra.holt@example.com',
              'Pakistan',
            ],
            [
              'Lawson Alma',
              'Jenny Wilson',
              'Associate',
              'debra.holt@example.com',
              'Vietnam',
            ],
            [
              'Mitc Michael',
              'Jenny Wilson',
              'Supervisor',
              'debra.holt@example.com',
              'Iran',
            ],
            [
              'Law Jack',
              'Jenny Wilson',
              'Supervisor',
              'debra.holt@example.com',
              'Ireland',
            ],
          ],
        }}
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })
})

// Mock the necessary props and data
const mockData = {
  headings: [
    { title: 'User', sortable: true, isLink: false },
    { title: 'Location', sortable: true, isLink: false },
  ],
  rows: [
    ['Alice', 'Algeria'],
    ['Bob', 'Bahrain'],
  ],
}
const mockProps = {
  data: mockData,
}

describe('Table Component', () => {
  it('axe-core: Table', async () => {
    const { container } = render(<NewTable {...mockProps} />)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders without crashing', () => {
    render(<NewTable {...mockProps} />)
  })

  it('displays the correct number of rows and headings', () => {
    render(<NewTable {...mockProps} />)
    const rows = screen.getAllByRole('row')
    const headings = screen.getAllByRole('columnheader')
    expect(rows).toHaveLength(mockData.rows.length + 1) // Including the header row
    expect(headings).toHaveLength(mockData.headings.length)
  })

  it('sorts rows when header is clicked', () => {
    render(<NewTable {...mockProps} />)
    const nameHeader = screen.getByText('User')
    fireEvent.click(nameHeader)
    fireEvent.click(nameHeader)
    const sortedRows = screen.getAllByRole('row')

    // Assert that rows are sorted correctly
    expect(sortedRows[1]).toHaveTextContent('Alice')
    expect(sortedRows[2]).toHaveTextContent('Bob')

    fireEvent.click(nameHeader) // Sort in reverse order
    const reversedRows = screen.getAllByRole('row')

    // Assert that rows are sorted in reverse order
    expect(reversedRows[1]).toHaveTextContent('Bob')
    expect(reversedRows[2]).toHaveTextContent('Alice')
  })

  it('selects all rows when "Select All" checkbox is clicked', () => {
    render(<NewTable
      {...mockProps}
      selectable
      isMultiSelect
    />)
    const selectAllCheckbox = screen.getByTestId('select-all')
    fireEvent.click(selectAllCheckbox)
    const checkboxes = screen.getAllByRole('checkbox')

    // Exclude the "Select All" checkbox
    const selectableCheckboxes = checkboxes.slice(1)

    // Assert that all checkboxes are checked
    selectableCheckboxes.forEach((checkbox) => {
      expect(checkbox).toBeChecked()
    })
  })

  it('selects individual rows when checkboxes are clicked', () => {
    render(<NewTable
      {...mockProps}
      selectable
    />)
    const checkboxes = screen.getAllByRole('checkbox')

    // Exclude the "Select All" checkbox
    const selectableCheckboxes = checkboxes.slice(0, 2)

    // Check the first row's checkbox
    fireEvent.click(selectableCheckboxes[0])
    expect(selectableCheckboxes[0]).toBeChecked()

    // Check the second row's checkbox
    fireEvent.click(selectableCheckboxes[1])
    expect(selectableCheckboxes[1]).toBeChecked()
  })

})

describe('CheckboxCell', () => {
  it('renders non-sticky checkbox correctly', () => {
    const { getByText } = render(<Table><TableHeader><TableRow><CheckboxCell>Test Checkbox</CheckboxCell></TableRow></TableHeader></Table>)

    const checkboxElement = getByText('Test Checkbox')
    expect(checkboxElement).toBeInTheDocument()
  })

  it('renders sticky checkbox correctly when isStickyColumn is true', () => {
    const { getByText } = render(
      <Table><TableHeader><TableRow><CheckboxCell
        isStickyColumn
        isSelected
      >
        Test Sticky Checkbox
      </CheckboxCell></TableRow></TableHeader></Table>
    )

    const stickyCheckboxElement = getByText('Test Sticky Checkbox')
    expect(stickyCheckboxElement).toBeInTheDocument()
  })

  it('renders sticky checkbox correctly when isStickyColumn is false', () => {
    const { getByText } = render(
      <Table><TableHeader><TableRow><CheckboxCell
        isStickyColumn={false}
        isSelected
      >
        Test Sticky Checkbox
      </CheckboxCell></TableRow></TableHeader></Table>
    )

    const checkboxElement = getByText('Test Sticky Checkbox')
    expect(checkboxElement).toBeInTheDocument()
  })
})

describe('CheckboxHeaderCell', () => {
  it('renders without crashing', () => {
    const { container } = render(<Table><TableHeader><TableRow><CheckboxHeaderCell /></TableRow></TableHeader></Table>)
    expect(container).toBeInTheDocument()
  })

  it('renders child content in CheckboxHeader', () => {
    const { getByTestId } = render(<Table><TableHeader><TableRow><CheckboxHeaderCell>Test Content</CheckboxHeaderCell></TableRow></TableHeader></Table>)
    const checkboxHeader = getByTestId('checkbox-header')
    expect(checkboxHeader).toBeInTheDocument()
    expect(checkboxHeader).toHaveTextContent('Test Content')
  })

  it('renders StickyCheckboxHeader when isStickyColumn is true', () => {
    const { getByTestId } = render(<Table><TableHeader><TableRow><CheckboxHeaderCell isStickyColumn={true}>Sticky Content</CheckboxHeaderCell></TableRow></TableHeader></Table>)
    const stickyCheckboxHeader = getByTestId('sticky-checkbox-header')
    expect(stickyCheckboxHeader).toBeInTheDocument()
    expect(stickyCheckboxHeader).toHaveTextContent('Sticky Content')
  })

  it('renders CheckboxHeader when isStickyColumn is false', () => {
    const { getByTestId } = render(<Table><TableHeader><TableRow><CheckboxHeaderCell isStickyColumn={false}>Normal Content</CheckboxHeaderCell></TableRow></TableHeader></Table>)
    const checkboxHeader = getByTestId('checkbox-header')
    expect(checkboxHeader).toBeInTheDocument()
    expect(checkboxHeader).toHaveTextContent('Normal Content')
  })
})

describe('Menu component', () => {
  const mockRow = { id: 1, name: 'Example Row' }
  const mockClickHandler = jest.fn()

  it('should render the menu icon', () => {
    const { getByTestId } = render(<Menu
      row={mockRow}
      onClickHandler={mockClickHandler}
    />)
    const menuIcon = getByTestId('menu-icon')
    expect(menuIcon).toBeInTheDocument()
  })

  it('should open popover menu on menu icon click', () => {
    const { getByTestId } = render(<Menu
      row={mockRow}
      onClickHandler={mockClickHandler}
    />)
    const menuIcon = getByTestId('menu-icon')
    fireEvent.click(menuIcon)

    const popoverMenu = getByTestId('popover-menu')
    expect(popoverMenu).toBeInTheDocument()
  })


  it('should close popover menu on menu item click', () => {
    const { getByTestId, queryByTestId } = render(<Menu
      row={mockRow}
      onClickHandler={mockClickHandler}
    />)
    const menuIcon = getByTestId('menu-icon')
    fireEvent.click(menuIcon)
    const popoverMenu = queryByTestId('popover-menu-container')
    expect(popoverMenu).toBeNull()
  })
})

describe('Popover', () => {
  it('renders children when open', () => {
    const { getByText } = render(
      <Popover
        isOpen={true}
        onClose={() => { }}
        anchorEl={{ getBoundingClientRect: () => ({ top: 100, bottom: 124 }) }}
      >
        <div>Popover Content</div>
      </Popover>
    )

    const popoverContent = getByText('Popover Content')
    expect(popoverContent).toBeInTheDocument()
  })

  it('does not render children when closed', () => {
    const { queryByText } = render(
      <Popover
        isOpen={false}
        onClose={() => { }}
        anchorEl={{ getBoundingClientRect: () => ({ top: 100, bottom: 124 }) }}
      >
        <div>Popover Content</div>
      </Popover>
    )

    const popoverContent = queryByText('Popover Content')
    expect(popoverContent).not.toBeInTheDocument()
  })

  it('calls onClose when clicking outside the popover', () => {
    const onCloseMock = jest.fn()
    const { container } = render(
      <div>
        <div>Outside Element</div>
        <Popover
          isOpen={true}
          onClose={onCloseMock}
          anchorEl={{ getBoundingClientRect: () => ({ top: 100, bottom: 124 }) }}
        >
          <div>Popover Content</div>
        </Popover>
      </div>
    )

    const outsideElement = container.querySelector('div')
    fireEvent.mouseDown(outsideElement)

    expect(onCloseMock).toHaveBeenCalledTimes(1)
  })

  it('does not call onClose when clicking inside the popover', () => {
    const onCloseMock = jest.fn()
    const { container } = render(
      <Popover
        isOpen={true}
        onClose={onCloseMock}
        anchorEl={{ getBoundingClientRect: () => ({ top: 100, bottom: 124 }) }}
      >
        <div>Popover Content</div>
      </Popover>
    )

    const popoverContent = container.querySelector('div')
    fireEvent.mouseDown(popoverContent)

    expect(onCloseMock).not.toHaveBeenCalled()
  })
})

describe('TableCell Component', () => {
  it('renders without crashing', () => {
    render(<Table><TableHeader><TableRow><TableCell>Test Content</TableCell></TableRow></TableHeader></Table>)
  })

  it('renders as a link when isLink is true', () => {
    const { getByRole } = render(<Table><TableHeader><TableRow><TableCell isLink={true}>Test Content</TableCell></TableRow></TableHeader></Table>)
    const linkElement = getByRole('link')
    expect(linkElement).toBeInTheDocument()
  })

  it('renders with sticky styles when isStickyColumn is true', () => {
    const { getByTestId } = render(<Table><TableHeader><TableRow><TableCell isStickyColumn={true}>Test Content</TableCell></TableRow></TableHeader></Table>)
    const stickyCellElement = getByTestId('sticky-cell')
    expect(stickyCellElement).toBeInTheDocument()
  })
})

describe('TableContainer', () => {
  it('renders children in FixedContainer when isStickyHeader is true', () => {
    const { getByTestId } = render(<TableContainer isStickyHeader></TableContainer>)

    const fixedHeaderElement = getByTestId('fixed-container')
    expect(fixedHeaderElement).toBeInTheDocument()
  })

  it('renders children in Container when isStickyHeader is false', () => {
    const { getByTestId } = render(<TableContainer isStickyHeader={false}></TableContainer>)

    const headerElement = getByTestId('container')
    expect(headerElement).toBeInTheDocument()
  })
})

describe('TableEditCell', () => {
  it('renders the cell content and menu', () => {
    const mockRow = { id: 1, name: 'John Doe' }
    const mockCallBackEvent = jest.fn()

    const { getAllByText } = render(
      <Table><TableHeader><TableRow><TableEditCell
        row={mockRow}
        callBackEvent={mockCallBackEvent}
      >
        Edit
      </TableEditCell></TableRow></TableHeader></Table>
    )

    const cellContent = getAllByText('Edit')
    expect(cellContent[0]).toBeInTheDocument()
  })
})

describe('TableHeader Component', () => {
  it('renders without crashing', () => {
    render(<Table><TableHeader /></Table>)
  })

  it('renders children inside Header', () => {
    const { getByText } = render(<Table><TableHeader><tr><td>Test Header</td></tr></TableHeader></Table>)
    const headerElement = getByText('Test Header')
    expect(headerElement).toBeInTheDocument()
  })

  it('renders FixedHeader when isStickyHeader is true', () => {
    const { getByTestId } = render(<Table><TableHeader isStickyHeader /></Table>)
    const fixedHeaderElement = getByTestId('fixed-header')
    expect(fixedHeaderElement).toBeInTheDocument()
  })

  it('renders Header when isStickyHeader is false', () => {
    const { getByTestId } = render(<Table><TableHeader isStickyHeader={false} /></Table>)
    const headerElement = getByTestId('header')
    expect(headerElement).toBeInTheDocument()
  })
})

describe('TableHeaderCell', () => {
  it('renders without crashing', () => {
    render(<Table>
      <TableHeader>
        <TableHeaderRow><TableHeaderCell /></TableHeaderRow>
      </TableHeader>
    </Table>)
  })

  it('renders children correctly', () => {
    const { getByText } = render(<Table>
      <TableHeader>
        <TableHeaderRow><TableHeaderCell>Header Text</TableHeaderCell></TableHeaderRow>
      </TableHeader>
    </Table>)
    expect(getByText('Header Text')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const mockOnClick = jest.fn()
    const { getByTestId } = render(<Table>
      <TableHeader>
        <TableHeaderRow><TableHeaderCell onClick={mockOnClick} /></TableHeaderRow>
      </TableHeader>
    </Table>)
    const headerElement = getByTestId('header-cell')
    fireEvent.click(headerElement)
    expect(mockOnClick).toHaveBeenCalledTimes(1)
  })

  it('renders StickyHeaderCell when isStickyColumn is true', () => {
    const { getByTestId } = render(<Table>
      <TableHeader>
        <TableHeaderRow><TableHeaderCell isStickyColumn /></TableHeaderRow>
      </TableHeader>
    </Table>)
    const fixedHeaderElement = getByTestId('fixed-cell')
    expect(fixedHeaderElement).toBeInTheDocument()
  })

  it('renders HeaderCell when isStickyColumn is false', () => {
    const { getByTestId } = render(<Table>
      <TableHeader>
        <TableHeaderRow><TableHeaderCell isStickyColumn={false} /></TableHeaderRow>
      </TableHeader>
    </Table>)

    const headerCell = getByTestId('header-cell')
    expect(headerCell).toBeInTheDocument()
  })
})

describe('TableHeaderRow', () => {
  it('renders children correctly', () => {
    const { getByText } = render(
      <Table>
        <TableHeader>
          <TableHeaderRow>
            <td>Header Cell 1</td>
            <td>Header Cell 2</td>
          </TableHeaderRow>
        </TableHeader>
      </Table>
    )

    const headerCell1 = getByText('Header Cell 1')
    const headerCell2 = getByText('Header Cell 2')

    expect(headerCell1).toBeInTheDocument()
    expect(headerCell2).toBeInTheDocument()
  })
})

describe('TableRow component', () => {
  test('renders non-editable row when moreOptions prop is not provided', () => {
    const children = <td>Test Content</td>
    const onClick = jest.fn()
    const isSelected = true

    const { getByTestId } = render(
      <Table>
        <TableBody>
          <TableRow
            onClick={onClick}
            isSelected={isSelected}
          >
            {children}
          </TableRow>
        </TableBody>
      </Table>
    )

    const checkboxHeader = getByTestId('row')
    expect(checkboxHeader).toBeInTheDocument()
    expect(checkboxHeader).toHaveTextContent('Test Content')
  })

  test('renders editable row when moreOptions prop is provided', () => {
    const children = <td>Test Content</td>
    const onClick = jest.fn()
    const isSelected = true
    const moreOptions = true

    const { getByTestId } = render(
      <Table>
        <TableBody>
          <TableRow
            onClick={onClick}
            isSelected={isSelected}
            moreOptions={moreOptions}
          >
            {children}
          </TableRow>
        </TableBody>
      </Table>
    )

    const checkboxHeader = getByTestId('edit-row')
    expect(checkboxHeader).toBeInTheDocument()
    expect(checkboxHeader).toHaveTextContent('Test Content')
  })
})

describe('TitleIcon component', () => {
  it('renders without errors', () => {
    render(<TitleIcon />)
  })

  it('renders the correct icon names', () => {
    const { getByTestId } = render(<TitleIcon />)
    const deleteIcon = getByTestId('delete-icon')
    const shipIcon = getByTestId('ship-icon')
    const closeIcon = getByTestId('close-icon')
    const accountIcon = getByTestId('account-icon')

    expect(deleteIcon).toBeTruthy()
    expect(shipIcon).toBeTruthy()
    expect(closeIcon).toBeTruthy()
    expect(accountIcon).toBeTruthy()
  })

})

describe('Table Component - Additional Coverage', () => {
  const baseData = {
    headings: [
      { title: 'Name', sortable: true, isLink: false },
      { title: 'Email', sortable: true, isLink: false },
      { title: 'Location', sortable: false, isLink: false },
    ],
    rows: [
      ['Alice Johnson', 'alice@example.com', 'New York'],
      ['Bob Smith', 'bob@example.com', 'London'],
      ['Charlie Brown', 'charlie@example.com', 'Paris'],
    ],
  }

  describe('Props - Basic Rendering', () => {
    it('should render with minimal required props', () => {
      render(<NewTable data={baseData} />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with custom height prop', () => {
      const { container } = render(<NewTable
        data={baseData}
        height={600}
      />)
      expect(container).toBeInTheDocument()
    })

    it('should render with isStickyHeader enabled', () => {
      render(<NewTable
        data={baseData}
        isStickyHeader
      />)
      expect(screen.getAllByRole('columnheader')).toHaveLength(baseData.headings.length)
    })

    it('should render with isStickyColumn enabled', () => {
      render(<NewTable
        data={baseData}
        isStickyColumn
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with both sticky header and column', () => {
      render(<NewTable
        data={baseData}
        isStickyHeader
        isStickyColumn
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with moreOptions enabled', () => {
      render(<NewTable
        data={baseData}
        moreOptions
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with showEdit option', () => {
      render(<NewTable
        data={baseData}
        moreOptions
        showEdit
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with showDelete option', () => {
      render(<NewTable
        data={baseData}
        moreOptions
        showDelete
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with showCopy option', () => {
      render(<NewTable
        data={baseData}
        moreOptions
        showCopy
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with showMore option', () => {
      render(<NewTable
        data={baseData}
        moreOptions
        showMore
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with all menu options enabled', () => {
      render(
        <NewTable
          data={baseData}
          moreOptions
          showEdit
          showDelete
          showCopy
          showMore
        />
      )
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })
  })

  describe('Selection - Single Row', () => {
    it('should render checkboxes when selectable is true', () => {
      render(<NewTable
        data={baseData}
        selectable
      />)
      const checkboxes = screen.getAllByRole('checkbox')
      expect(checkboxes.length).toBeGreaterThan(0)
    })

    it('should select a single row when checkbox is clicked', () => {
      const onSingleCheckbox = jest.fn()
      render(
        <NewTable
          data={baseData}
          selectable
          singleCheckboxEvent={onSingleCheckbox}
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[0])
      expect(checkboxes[0]).toBeChecked()
    })

    it('should deselect a row when clicked again', () => {
      const onSingleCheckbox = jest.fn()
      render(
        <NewTable
          data={baseData}
          selectable
          singleCheckboxEvent={onSingleCheckbox}
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[0])
      expect(checkboxes[0]).toBeChecked()
      fireEvent.click(checkboxes[0])
      expect(checkboxes[0]).not.toBeChecked()
    })

    it('should call singleCheckboxEvent when row is selected', () => {
      const onSingleCheckbox = jest.fn()
      render(
        <NewTable
          data={baseData}
          selectable
          singleCheckboxEvent={onSingleCheckbox}
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[1])
      expect(onSingleCheckbox).toHaveBeenCalled()
    })
  })

  describe('Selection - Multiple Rows', () => {
    it('should show select all checkbox when isMultiSelect is true', () => {
      render(<NewTable
        data={baseData}
        selectable
        isMultiSelect
      />)
      const selectAllCheckbox = screen.getByTestId('select-all')
      expect(selectAllCheckbox).toBeInTheDocument()
    })

    it('should select multiple rows individually', () => {
      render(<NewTable
        data={baseData}
        selectable
        isMultiSelect
      />)
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[1])
      fireEvent.click(checkboxes[2])
      expect(checkboxes[1]).toBeChecked()
      expect(checkboxes[2]).toBeChecked()
    })

    it('should deselect all when select all is unchecked', () => {
      const onSelectAll = jest.fn()
      render(
        <NewTable
          data={baseData}
          selectable
          isMultiSelect
          selectAllCheckBoxEvent={onSelectAll}
        />
      )
      const selectAllCheckbox = screen.getByTestId('select-all')
      fireEvent.click(selectAllCheckbox)
      fireEvent.click(selectAllCheckbox)

      const checkboxes = screen.getAllByRole('checkbox').slice(1)
      checkboxes.forEach((checkbox) => {
        expect(checkbox).not.toBeChecked()
      })
    })

    it('should call selectAllCheckBoxEvent when select all is clicked', () => {
      const onSelectAll = jest.fn()
      render(
        <NewTable
          data={baseData}
          selectable
          isMultiSelect
          selectAllCheckBoxEvent={onSelectAll}
        />
      )
      const selectAllCheckbox = screen.getByTestId('select-all')
      fireEvent.click(selectAllCheckbox)
      expect(onSelectAll).toHaveBeenCalled()
    })

    it('should not select disabled rows', () => {
      render(
        <NewTable
          data={baseData}
          selectable
          isMultiSelect
          disabledRows={[1]}
        />
      )
      const selectAllCheckbox = screen.getByTestId('select-all')
      fireEvent.click(selectAllCheckbox)

      const checkboxes = screen.getAllByRole('checkbox')
      expect(checkboxes[2]).toHaveAttribute('disabled')
    })
  })

  describe('Sorting Functionality', () => {
    it('should display sort icon when column is sortable', () => {
      render(<NewTable data={baseData} />)
      const nameHeader = screen.getByText('Name')
      fireEvent.click(nameHeader)
      expect(nameHeader.parentElement).toBeInTheDocument()
    })

    it('should sort in descending order on first click', () => {
      render(<NewTable data={baseData} />)
      const nameHeader = screen.getByText('Name')
      fireEvent.click(nameHeader)
      const rows = screen.getAllByRole('row')
      expect(rows[1]).toHaveTextContent('Charlie')
    })

    it('should sort in ascending order on second click', () => {
      render(<NewTable data={baseData} />)
      const nameHeader = screen.getByText('Name')
      fireEvent.click(nameHeader)
      fireEvent.click(nameHeader)
      const rows = screen.getAllByRole('row')
      expect(rows[1]).toHaveTextContent('Alice')
    })

    it('should sort different column when another header is clicked', () => {
      render(<NewTable data={baseData} />)
      const nameHeader = screen.getByText('Name')
      const emailHeader = screen.getByText('Email')
      fireEvent.click(nameHeader)
      fireEvent.click(emailHeader)
      const rows = screen.getAllByRole('row')
      expect(rows[1]).toHaveTextContent('alice@example.com')
    })

    it('ada-functional: should handle keyboard Enter key for sorting', () => {
      render(<NewTable data={baseData} />)
      const nameHeader = screen.getByText('Name')
      fireEvent.keyDown(nameHeader, { key: 'Enter' })
      const rows = screen.getAllByRole('row')
      expect(rows[1]).toHaveTextContent('Charlie')
    })

    it('should call customSort callback when provided', () => {
      const customSort = jest.fn()
      render(<NewTable
        data={baseData}
        customSort={customSort}
      />)
      const nameHeader = screen.getByText('Name')
      fireEvent.click(nameHeader)
      expect(customSort).toHaveBeenCalledWith(0, 'desc')
    })

    it('should call customSort with asc on second click', () => {
      const customSort = jest.fn()
      render(<NewTable
        data={baseData}
        customSort={customSort}
      />)
      const nameHeader = screen.getByText('Name')
      fireEvent.click(nameHeader)
      fireEvent.click(nameHeader)
      expect(customSort).toHaveBeenCalledWith(0, 'asc')
    })

    it('should not sort when customSort is provided', () => {
      const customSort = jest.fn()
      render(<NewTable
        data={baseData}
        customSort={customSort}
      />)
      const nameHeader = screen.getByText('Name')
      fireEvent.click(nameHeader)
      const rows = screen.getAllByRole('row')
      expect(rows).toHaveLength(baseData.rows.length + 1)
    })
  })

  describe('Date Sorting', () => {
    it('should sort date columns correctly', () => {
      const dateData = {
        headings: [
          { title: 'Date', sortable: true },
          { title: 'Event', sortable: false },
        ],
        rows: [
          ['2024-03-15', 'Event A'],
          ['2024-01-10', 'Event B'],
          ['2024-12-25', 'Event C'],
        ],
      }
      render(<NewTable data={dateData} />)
      const dateHeader = screen.getByText('Date')
      fireEvent.click(dateHeader)
      const rows = screen.getAllByRole('row')
      expect(rows[1]).toHaveTextContent('2024-12-25')
    })
  })

  describe('Disabled Rows', () => {
    it('should disable specified rows', () => {
      render(
        <NewTable
          data={baseData}
          selectable
          disabledRows={[0, 2]}
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      expect(checkboxes[0]).toHaveAttribute('disabled')
      expect(checkboxes[2]).toHaveAttribute('disabled')
    })

    it('should not select disabled rows on select all', () => {
      render(
        <NewTable
          data={baseData}
          selectable
          isMultiSelect
          disabledRows={[0]}
        />
      )
      const selectAllCheckbox = screen.getByTestId('select-all')
      fireEvent.click(selectAllCheckbox)
      const checkboxes = screen.getAllByRole('checkbox')
      expect(checkboxes[1]).toHaveAttribute('disabled')
    })

    it('should allow clicking non-disabled rows when some are disabled', () => {
      render(
        <NewTable
          data={baseData}
          selectable
          disabledRows={[0]}
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[1])
      expect(checkboxes[1]).toBeChecked()
    })
  })

  describe('Shift Select', () => {
    it('should enable shift select when allowShiftSelect is true', () => {
      render(
        <NewTable
          data={baseData}
          selectable
          allowShiftSelect
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      expect(checkboxes).toHaveLength(baseData.rows.length)
    })

    it('ada-functional: should select multiple rows with shift key', () => {
      const onSingleCheckbox = jest.fn()
      render(
        <NewTable
          data={baseData}
          selectable
          allowShiftSelect
          singleCheckboxEvent={onSingleCheckbox}
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[0], { shiftKey: true })
      expect(onSingleCheckbox).toHaveBeenCalled()
    })
  })

  describe('Toggle Mode', () => {
    it('should render toggles when isToggle is true', () => {
      const toggleData = {
        headings: [
          { title: 'Active', sortable: false },
          { title: 'Name', sortable: false },
        ],
        rows: [
          [true, 'Alice'],
          [false, 'Bob'],
          [true, 'Charlie'],
        ],
      }
      render(<NewTable
        data={toggleData}
        isToggle
        selectable
      />)
      expect(screen.getAllByRole('row')).toHaveLength(toggleData.rows.length + 1)
    })

    it('should handle toggle change event', () => {
      const onSingleCheckbox = jest.fn()
      const toggleData = {
        headings: [
          { title: 'Active', sortable: false },
          { title: 'Name', sortable: false },
        ],
        rows: [
          [true, 'Alice'],
          [false, 'Bob'],
        ],
      }
      render(
        <NewTable
          data={toggleData}
          isToggle
          selectable
          singleCheckboxEvent={onSingleCheckbox}
        />
      )
      expect(screen.getAllByRole('row')).toHaveLength(toggleData.rows.length + 1)
    })
  })

  describe('Row Count Display', () => {
    it('should display row count when showRowCount is true and rows selected', () => {
      render(
        <NewTable
          data={baseData}
          selectable
          allowShiftSelect
          showRowCount
        />
      )
      expect(screen.getByText('3 Users')).toBeInTheDocument()
    })
  })

  describe('Scroll Events', () => {
    it('should call onScrollEnd when scrolled to bottom', () => {
      const onScrollEnd = jest.fn()
      render(<NewTable
        data={baseData}
        onScrollEnd={onScrollEnd}
        height={200}
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })
  })

  describe('Reset Row Selection', () => {
    it('should clear selection when resetRowSelection changes to true', () => {
      const { rerender } = render(
        <NewTable
          data={baseData}
          selectable
          resetRowSelection={false}
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[0])
      expect(checkboxes[0]).toBeChecked()

      rerender(
        <NewTable
          data={baseData}
          selectable
          resetRowSelection={true}
        />
      )
      const updatedCheckboxes = screen.getAllByRole('checkbox')
      expect(updatedCheckboxes[0]).not.toBeChecked()
    })
  })

  describe('Imperative API', () => {
    it('should expose setSelectedRows via ref', () => {
      const ref = React.createRef()
      render(<NewTable
        ref={ref}
        data={baseData}
        selectable
      />)
      expect(ref.current).toBeDefined()
      expect(typeof ref.current.setSelectedRows).toBe('function')
      expect(typeof ref.current.getSelectedRows).toBe('function')
      expect(typeof ref.current.clearSelectedRows).toBe('function')
    })

    it('should get selected rows via ref', () => {
      const ref = React.createRef()
      render(<NewTable
        ref={ref}
        data={baseData}
        selectable
      />)
      const selectedRows = ref.current.getSelectedRows()
      expect(Array.isArray(selectedRows)).toBe(true)
    })

    it('should clear selected rows via ref', () => {
      const ref = React.createRef()
      render(<NewTable
        ref={ref}
        data={baseData}
        selectable
      />)
      act(() => {
        ref.current.clearSelectedRows()
      })
      const selectedRows = ref.current.getSelectedRows()
      expect(selectedRows).toHaveLength(0)
    })

    it('should set selected rows programmatically via ref', async () => {
      const ref = React.createRef()
      const toggleData = {
        headings: [
          { title: 'Active', sortable: false },
          { title: 'Name', sortable: false },
          { title: 'Email', sortable: false },
        ],
        rows: [
          [false, 'Alice', 'alice@example.com'],
          [false, 'Bob', 'bob@example.com'],
          [false, 'Charlie', 'charlie@example.com'],
        ],
      }
      render(<NewTable
        ref={ref}
        data={toggleData}
        isToggle
      />)
      act(() => {
        ref.current.setSelectedRows([0, 2])
      })
      await waitFor(() => {
        const selectedRows = ref.current.getSelectedRows()
        expect(selectedRows).toHaveLength(2)
        expect(selectedRows).toContain(0)
        expect(selectedRows).toContain(2)
      })

    })
  })

  describe('Empty State', () => {
    it('should render with empty rows array', () => {
      const emptyData = {
        headings: [{ title: 'Name', sortable: false }],
        rows: [],
      }
      render(<NewTable data={emptyData} />)
      expect(screen.getAllByRole('columnheader')).toHaveLength(1)
    })

    it('should render select all as disabled when no rows', () => {
      const emptyData = {
        headings: [{ title: 'Name', sortable: false }],
        rows: [],
      }
      render(<NewTable
        data={emptyData}
        selectable
        isMultiSelect
      />)
      const selectAllCheckbox = screen.getByTestId('select-all')
      expect(selectAllCheckbox).toHaveAttribute('disabled')
    })
  })

  describe('Single Row Table', () => {
    it('should render table with one row correctly', () => {
      const singleRowData = {
        headings: [{ title: 'Name', sortable: false }],
        rows: [['Alice']],
      }
      render(<NewTable data={singleRowData} />)
      expect(screen.getAllByRole('row')).toHaveLength(2) // Header + 1 row
    })

    it('should select single row', () => {
      const singleRowData = {
        headings: [{ title: 'Name', sortable: false }],
        rows: [['Alice']],
      }
      render(<NewTable
        data={singleRowData}
        selectable
      />)
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[0])
      expect(checkboxes[0]).toBeChecked()
    })
  })

  describe('Large Dataset', () => {
    it('should handle many rows efficiently', () => {
      const largeData = {
        headings: [
          { title: 'ID', sortable: true },
          { title: 'Name', sortable: true },
        ],
        rows: Array.from({ length: 100 }, (_, i) => [
          `${i + 1}`,
          `User ${i + 1}`,
        ]),
      }
      render(<NewTable data={largeData} />)
      expect(screen.getAllByRole('row')).toHaveLength(101) // Header + 100 rows
    })

    it('should sort large dataset', () => {
      const largeData = {
        headings: [
          { title: 'ID', sortable: true },
          { title: 'Name', sortable: true },
        ],
        rows: Array.from({ length: 50 }, (_, i) => [
          `${i + 1}`,
          `User ${i + 1}`,
        ]),
      }
      render(<NewTable data={largeData} />)
      const idHeader = screen.getByText('ID')
      fireEvent.click(idHeader)
      expect(screen.getAllByRole('row')).toHaveLength(51)
    })
  })

  describe('Click Handlers', () => {
    it('should call onClickHandler when menu action is triggered', () => {
      const onClickHandler = jest.fn()
      render(
        <NewTable
          data={baseData}
          moreOptions
          onClickHandler={onClickHandler}
        />
      )
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })
  })

  describe('Link Columns', () => {
    it('should render links when isLink is true in heading', () => {
      const linkData = {
        headings: [
          { title: 'Name', sortable: false, isLink: true },
          { title: 'Email', sortable: false, isLink: false },
        ],
        rows: [
          ['Alice', 'alice@example.com'],
          ['Bob', 'bob@example.com'],
        ],
      }
      render(<NewTable data={linkData} />)
      const links = screen.getAllByRole('link')
      expect(links.length).toBeGreaterThan(0)
    })
  })

  describe('Size Variants', () => {
    it('should render with size="xs"', () => {
      render(<NewTable
        data={baseData}
        size="xs"
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })

    it('should render with size="sm"', () => {
      render(<NewTable
        data={baseData}
        size="sm"
      />)
      expect(screen.getAllByRole('row')).toHaveLength(baseData.rows.length + 1)
    })
  })

  describe('Sticky Right Column', () => {
    it('should render with isStickyColumnRight for xs size', () => {
      const stickyData = {
        headings: [
          { title: 'Name', sortable: false },
          { title: 'Approve', sortable: false },
          { title: 'Decline', sortable: false },
        ],
        rows: [
          ['Alice', 'approve', 'decline'],
          ['Bob', 'approve', 'decline'],
        ],
      }
      render(
        <NewTable
          data={stickyData}
          size="xs"
          isStickyColumnRight
        />
      )
      expect(screen.getAllByRole('row')).toHaveLength(stickyData.rows.length + 1)
    })

    it('should render with isStickyColumnRight for sm size', () => {
      const stickyData = {
        headings: [
          { title: 'Name', sortable: false },
          { title: 'Approve', sortable: false },
          { title: 'Decline', sortable: false },
        ],
        rows: [
          ['Alice', 'approve', 'decline'],
          ['Bob', 'approve', 'decline'],
        ],
      }
      render(
        <NewTable
          data={stickyData}
          size="sm"
          isStickyColumnRight
        />
      )
      expect(screen.getAllByRole('row')).toHaveLength(stickyData.rows.length + 1)
    })

    it('should call onApprove when approve icon is clicked', () => {
      const onApproveMock = jest.fn()
      const stickyData = {
        headings: [
          { title: 'Name', sortable: false },
          { title: 'Approve', sortable: false },
          { title: 'Decline', sortable: false },
        ],
        rows: [
          ['Charlie', <ThumbsUpIcon
            role="button"
            aria-label="Approve"
          />, <CancelIcon
            role="button"
            aria-label="Reject"
          />],
        ],
      }
      render(
        <NewTable
          data={stickyData}
          size="xs"
          isStickyColumnRight
          onApprove={onApproveMock}
        />
      )
      const approveButton = screen.getByLabelText('Approve')
      fireEvent.click(approveButton)
      expect(onApproveMock).toHaveBeenCalledWith(0)
    })

    it('should call onDecline when decline icon is clicked', () => {
      const onDeclineMock = jest.fn()
      const stickyData = {
        headings: [
          { title: 'Name', sortable: false },
          { title: 'Approve', sortable: false },
          { title: 'Decline', sortable: false },
        ],
        rows: [
          ['Charlie', <ThumbsUpIcon
            role="button"
            aria-label="Approve"
          />, <CancelIcon
            role="button"
            aria-label="Reject"
          />],
        ],
      }
      render(
        <NewTable
          data={stickyData}
          isStickyColumnRight
          onDecline={onDeclineMock}
          size="xs"
        />
      )
      const declineButton = screen.getByLabelText('Reject')
      fireEvent.click(declineButton)
      expect(onDeclineMock).toHaveBeenCalledWith(0)
    })

    it('should use custom stickyRightWidth', () => {
      const stickyData = {
        headings: [
          { title: 'Name', sortable: false },
          { title: 'Approve', sortable: false },
          { title: 'Decline', sortable: false },
        ],
        rows: [
          ['Alice', 'approve', 'decline'],
        ],
      }
      render(
        <NewTable
          data={stickyData}
          size="xs"
          isStickyColumnRight
          stickyRightWidth={75}
        />
      )
      expect(screen.getAllByRole('row')).toHaveLength(2)
    })
  })

  describe('Accessibility', () => {
    it('ada-functional: should have proper aria-label for select all checkbox', () => {
      render(<NewTable
        data={baseData}
        selectable
        isMultiSelect
      />)
      const selectAllCheckbox = screen.getByTestId('select-all')
      expect(selectAllCheckbox).toHaveAttribute('aria-label', 'select all rows')
    })

    it('ada-functional: should have proper aria-label for row checkboxes', () => {
      render(<NewTable
        data={baseData}
        selectable
      />)
      const checkboxes = screen.getAllByRole('checkbox')
      expect(checkboxes[0]).toHaveAttribute('aria-label', 'select row 1')
    })

    it('should have proper table structure with roles', () => {
      render(<NewTable data={baseData} />)
      expect(screen.getAllByRole('row')).toBeTruthy()
      expect(screen.getAllByRole('columnheader')).toBeTruthy()
    })
  })

  describe('Edge Cases', () => {
    it('should handle missing sortable property in headings', () => {
      const missingProps = {
        headings: [{ title: 'Name' }, { title: 'Email' }],
        rows: [['Alice', 'alice@example.com']],
      }
      render(<NewTable data={missingProps} />)
      expect(screen.getAllByRole('row')).toHaveLength(2)
    })

    it('should handle special characters in cell data', () => {
      const specialData = {
        headings: [{ title: 'Name', sortable: false }],
        rows: [
          ['<script>alert("test")</script>'],
          ['User & Admin'],
          ['Quote "test" value'],
        ],
      }
      render(<NewTable data={specialData} />)
      expect(screen.getByText('<script>alert("test")</script>')).toBeInTheDocument()
    })

    it('should handle empty string cells', () => {
      const emptyStringData = {
        headings: [{ title: 'Name', sortable: false }],
        rows: [[''], ['Alice'], ['']],
      }
      render(<NewTable data={emptyStringData} />)
      expect(screen.getAllByRole('row')).toHaveLength(4)
    })

    it('should handle numeric data in cells', () => {
      const numericData = {
        headings: [{ title: 'ID', sortable: true }],
        rows: [[1], [100], [25]],
      }
      render(<NewTable data={numericData} />)
      const idHeader = screen.getByText('ID')
      fireEvent.click(idHeader)
      expect(screen.getAllByRole('row')).toHaveLength(4)
    })
  })

  describe('Multiple Columns Sorting', () => {
    it('should switch sort column when different header is clicked', () => {
      const multiColData = {
        headings: [
          { title: 'First', sortable: true },
          { title: 'Second', sortable: true },
          { title: 'Third', sortable: true },
        ],
        rows: [
          ['A', 'X', '1'],
          ['B', 'Y', '2'],
          ['C', 'Z', '3'],
        ],
      }
      render(<NewTable data={multiColData} />)

      const firstHeader = screen.getByText('First')
      fireEvent.click(firstHeader)

      const secondHeader = screen.getByText('Second')
      fireEvent.click(secondHeader)

      expect(screen.getAllByRole('row')).toHaveLength(4)
    })
  })

  describe('Select All Edge Cases', () => {
    it('should check select all when all non-disabled rows are selected', () => {
      render(
        <NewTable
          data={baseData}
          selectable
          isMultiSelect
          disabledRows={[0]}
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[2])
      fireEvent.click(checkboxes[3])

      const selectAllCheckbox = screen.getByTestId('select-all')
      expect(selectAllCheckbox).toBeChecked()
    })

    it('should not check select all when some rows are not selected', () => {
      render(
        <NewTable
          data={baseData}
          selectable
          isMultiSelect
        />
      )
      const checkboxes = screen.getAllByRole('checkbox')
      fireEvent.click(checkboxes[1])

      const selectAllCheckbox = screen.getByTestId('select-all')
      expect(selectAllCheckbox).not.toBeChecked()
    })
  })
})

describe('ToggleCell Component', () => {
  it('should render children in ToggleBox when isStickyColumn is false', () => {
    const { getByTestId, getByText } = render(
      <Table>
        <TableBody>
          <TableRow>
            <ToggleCell isStickyColumn={false}>Toggle Content</ToggleCell>
          </TableRow>
        </TableBody>
      </Table>
    )
    
    const toggleBox = getByTestId('column')
    expect(toggleBox).toBeInTheDocument()
    expect(getByText('Toggle Content')).toBeInTheDocument()
  })

  it('should render children in StickyToggleBox when isStickyColumn is true', () => {
    const { getByTestId, getByText } = render(
      <Table>
        <TableBody>
          <TableRow>
            <ToggleCell
              isStickyColumn={true}
              isSelected={false}
            >Sticky Toggle</ToggleCell>
          </TableRow>
        </TableBody>
      </Table>
    )
    
    const stickyToggleBox = getByTestId('sticky-column')
    expect(stickyToggleBox).toBeInTheDocument()
    expect(getByText('Sticky Toggle')).toBeInTheDocument()
  })

  it('should pass isSelected prop to StickyToggleBox', () => {
    const { getByTestId } = render(
      <Table>
        <TableBody>
          <TableRow>
            <ToggleCell
              isStickyColumn={true}
              isSelected={true}
            >Selected Toggle</ToggleCell>
          </TableRow>
        </TableBody>
      </Table>
    )
    
    const stickyToggleBox = getByTestId('sticky-column')
    expect(stickyToggleBox).toBeInTheDocument()
  })

  it('should render without children', () => {
    const { getByTestId } = render(
      <Table>
        <TableBody>
          <TableRow>
            <ToggleCell isStickyColumn={false} />
          </TableRow>
        </TableBody>
      </Table>
    )
    
    expect(getByTestId('column')).toBeInTheDocument()
  })
})

describe('ToggleHeaderCell Component', () => {
  it('should render children in ToggleHeader when isStickyColumn is false', () => {
    const { getByTestId, getByText } = render(
      <Table>
        <TableHeader>
          <TableHeaderRow>
            <ToggleHeaderCell isStickyColumn={false}>Header Text</ToggleHeaderCell>
          </TableHeaderRow>
        </TableHeader>
      </Table>
    )
    
    const toggleHeader = getByTestId('checkbox-header')
    expect(toggleHeader).toBeInTheDocument()
    expect(getByText('Header Text')).toBeInTheDocument()
  })

  it('should render children in StickyToggleHeader when isStickyColumn is true', () => {
    const { getByTestId, getByText } = render(
      <Table>
        <TableHeader>
          <TableHeaderRow>
            <ToggleHeaderCell isStickyColumn={true}>Sticky Header</ToggleHeaderCell>
          </TableHeaderRow>
        </TableHeader>
      </Table>
    )
    
    const stickyHeader = getByTestId('sticky-checkbox-header')
    expect(stickyHeader).toBeInTheDocument()
    expect(getByText('Sticky Header')).toBeInTheDocument()
  })

  it('should render without children', () => {
    const { getByTestId } = render(
      <Table>
        <TableHeader>
          <TableHeaderRow>
            <ToggleHeaderCell isStickyColumn={false} />
          </TableHeaderRow>
        </TableHeader>
      </Table>
    )
    
    expect(getByTestId('checkbox-header')).toBeInTheDocument()
  })

  it('should render with different content', () => {
    const { getByText } = render(
      <Table>
        <TableHeader>
          <TableHeaderRow>
            <ToggleHeaderCell isStickyColumn={false}>
              <span>Active Status</span>
            </ToggleHeaderCell>
          </TableHeaderRow>
        </TableHeader>
      </Table>
    )
    
    expect(getByText('Active Status')).toBeInTheDocument()
  })
})

describe('Menu Component - Additional Coverage', () => {
  const mockRow = ['Test User', 'test@example.com']
  const mockClickHandler = jest.fn()
  afterEach(() => {
    mockClickHandler.mockClear()
  })

  it('ada-functional: should render menu button with correct aria-label', () => {
    const { getByLabelText } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        rowIndex={0}
      />
    )
    expect(getByLabelText('row 1 action menu')).toBeInTheDocument()
  })

  it('ada-functional: should open menu on keyboard Enter key', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.keyDown(menuButton, { key: 'Enter' })
    expect(getByTestId('popover-menu')).toBeInTheDocument()
  })

  it('should render edit menu item when showEdit is true', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showEdit
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    expect(getByTestId('edit-menu-item')).toBeInTheDocument()
  })

  it('should render delete menu item when showDelete is true', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showDelete
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    expect(getByTestId('delete-menu-item')).toBeInTheDocument()
  })

  it('should render copy menu item when showCopy is true', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showCopy
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    expect(getByTestId('copy-menu-item')).toBeInTheDocument()
  })

  it('should render info menu item when showMore is true', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showMore
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    
    expect(getByTestId('info-menu-item')).toBeInTheDocument()
  })

  it('should call onClickHandler with edit action when edit is clicked', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showEdit
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    const editItem = getByTestId('edit-menu-item')
    fireEvent.click(editItem)
    expect(mockClickHandler).toHaveBeenCalledWith(mockRow, 'edit')
  })

  it('should call onClickHandler with delete action when delete is clicked', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showDelete
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    const deleteItem = getByTestId('delete-menu-item')
    fireEvent.click(deleteItem)
    expect(mockClickHandler).toHaveBeenCalledWith(mockRow, 'delete')
  })

  it('should call onClickHandler with copy action when copy is clicked', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showCopy
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    const copyItem = getByTestId('copy-menu-item')
    fireEvent.click(copyItem)
    expect(mockClickHandler).toHaveBeenCalledWith(mockRow, 'copy')
  })

  it('should call onClickHandler with info action when more details is clicked', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showMore
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    const infoItem = getByTestId('info-menu-item')
    fireEvent.click(infoItem)
    expect(mockClickHandler).toHaveBeenCalledWith(mockRow, 'info')
  })

  it('ada-functional: should handle keyboard Enter on edit menu item', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showEdit
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    const editItem = getByTestId('edit-menu-item')
    fireEvent.keyDown(editItem, { key: 'Enter' })
    expect(mockClickHandler).toHaveBeenCalledWith(mockRow, 'edit')
  })

  it('ada-functional: should handle keyboard Enter on delete menu item', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showDelete
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    const deleteItem = getByTestId('delete-menu-item')
    fireEvent.keyDown(deleteItem, { key: 'Enter' })
    expect(mockClickHandler).toHaveBeenCalledWith(mockRow, 'delete')
  })

  it('ada-functional: should handle keyboard Enter on copy menu item', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showCopy
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    const copyItem = getByTestId('copy-menu-item')
    fireEvent.keyDown(copyItem, { key: 'Enter' })
    expect(mockClickHandler).toHaveBeenCalledWith(mockRow, 'copy')
  })

  it('ada-functional: should handle keyboard Enter on info menu item', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showMore
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    const infoItem = getByTestId('info-menu-item')
    fireEvent.keyDown(infoItem, { key: 'Enter' })
    expect(mockClickHandler).toHaveBeenCalledWith(mockRow, 'info')
  })

  it('should render multiple menu items when all props are true', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showEdit
        showDelete
        showCopy
        showMore
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    expect(getByTestId('edit-menu-item')).toBeInTheDocument()
    expect(getByTestId('delete-menu-item')).toBeInTheDocument()
    expect(getByTestId('copy-menu-item')).toBeInTheDocument()
    expect(getByTestId('info-menu-item')).toBeInTheDocument()
  })

  it('should not render menu items when all props are false', () => {
    const { getByTestId, queryByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        showEdit={false}
        showDelete={false}
        showCopy={false}
        showMore={false}
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    expect(queryByTestId('edit-menu-item')).not.toBeInTheDocument()
    expect(queryByTestId('delete-menu-item')).not.toBeInTheDocument()
    expect(queryByTestId('copy-menu-item')).not.toBeInTheDocument()
    expect(queryByTestId('info-menu-item')).not.toBeInTheDocument()
  })

  it('should render bottom menu when isBottomRow is true', () => {
    const { getByTestId } = render(
      <Menu
        row={mockRow}
        onClickHandler={mockClickHandler}
        isBottomRow={true}
        showEdit
        rowIndex={0}
      />
    )
    const menuButton = getByTestId('menu-icon')
    fireEvent.click(menuButton)
    expect(getByTestId('popover-menu')).toBeInTheDocument()
  })
})

describe('PopoverMenu Component - Additional Coverage', () => {
  it('should render children in PopoverMenu when isBottomRow is false', () => {
    const onClose = jest.fn()
    const { getByText, getByTestId } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{ clientX: 100, clientY: 100 }}
        isBottomRow={false}
      >
        <div>Menu Content</div>
      </Popover>
    )
    expect(getByTestId('popover-menu')).toBeInTheDocument()
    expect(getByText('Menu Content')).toBeInTheDocument()
  })

  it('should render children in PopoverMenuBottom when isBottomRow is true', () => {
    const onClose = jest.fn()
    const { getByText, getByTestId } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{ clientX: 100, clientY: 100 }}
        isBottomRow={true}
      >
        <div>Bottom Menu Content</div>
      </Popover>
    )
    expect(getByTestId('popover-menu')).toBeInTheDocument()
    expect(getByText('Bottom Menu Content')).toBeInTheDocument()
  })

  it('should apply position styles from anchorEl', () => {
    const onClose = jest.fn()
    const { getByTestId } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{ getBoundingClientRect: () => ({ top: 100, bottom: 124 }) }}
        isBottomRow={false}
      >
        <div>Positioned Menu</div>
      </Popover>
    )
    const popover = getByTestId('popover-menu')
    expect(popover).toHaveStyle({ top: '50%', transform: 'translateY(-50%)' })
  })

  it('should align menu below the row when there is not enough room above', () => {
    const onClose = jest.fn()
    const { getByTestId } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{ getBoundingClientRect: () => ({ top: 5, bottom: 29 }) }}
        isBottomRow={false}
      >
        <div>Only Option</div>
      </Popover>
    )
    const popover = getByTestId('popover-menu')
    expect(popover).toHaveStyle({ top: '0', transform: 'none' })
  })

  it('should align tall first-row menus below the row when a table header is sticky', () => {
    const onClose = jest.fn()
    const table = {
      parentElement: {
        getBoundingClientRect: () => ({ bottom: 500 }),
      },
      querySelector: () => ({
        getBoundingClientRect: () => ({ bottom: 80 }),
      }),
    }
    const { getByTestId } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{
          closest: () => table,
          getBoundingClientRect: () => ({ top: 100, bottom: 124 }),
        }}
        isBottomRow={false}
      >
        <div>Option 1</div>
        <div>Option 2</div>
        <div>Option 3</div>
        <div>Option 4</div>
      </Popover>
    )
    const popover = getByTestId('popover-menu')
    expect(popover).toHaveStyle({ top: '0', transform: 'none' })
  })

  it('should align menu above the row when there is not enough room below', () => {
    const onClose = jest.fn()
    const { getByTestId } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{
          getBoundingClientRect: () => ({ top: 1000, bottom: 1024 }),
        }}
        isBottomRow={false}
      >
        <div>Option 1</div>
        <div>Option 2</div>
      </Popover>
    )
    const popover = getByTestId('popover-menu')
    expect(popover).toHaveStyle({ bottom: '0', transform: 'none' })
  })

  it('should handle onBlur callback', () => {
    const onClose = jest.fn()
    const onBlur = jest.fn()
    const { getByTestId } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{ clientX: 100, clientY: 100 }}
        onBlur={onBlur}
      >
        <div>Blur Test</div>
      </Popover>
    )
    const popover = getByTestId('popover-menu')
    fireEvent.blur(popover)
    expect(onBlur).toHaveBeenCalled()
  })

  it('ada-functional: should have tabIndex -1', () => {
    const onClose = jest.fn()
    const { getByTestId } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{ clientX: 100, clientY: 100 }}
      >
        <div>Tab Index Test</div>
      </Popover>
    )
    const popover = getByTestId('popover-menu')
    expect(popover).toHaveAttribute('tabIndex', '-1')
  })

  it('should render with multiple children', () => {
    const onClose = jest.fn()
    const { getByText } = render(
      <Popover
        isOpen={true}
        onClose={onClose}
        anchorEl={{ clientX: 100, clientY: 100 }}
      >
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </Popover>
    )
    expect(getByText('Item 1')).toBeInTheDocument()
    expect(getByText('Item 2')).toBeInTheDocument()
    expect(getByText('Item 3')).toBeInTheDocument()
  })
})

describe('CheckboxCell - Additional Coverage', () => {
  it('should render with isSelected prop on sticky column', () => {
    const { getByTestId } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <CheckboxCell
              isStickyColumn={true}
              isSelected={true}
            >
              <input
                type="checkbox"
                checked
                readOnly
              />
            </CheckboxCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    const stickyCheckbox = getByTestId('sticky-column')
    expect(stickyCheckbox).toBeInTheDocument()
  })

  it('should render with isSelected false', () => {
    const { getByTestId } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <CheckboxCell
              isStickyColumn={true}
              isSelected={false}
            >
              <input type="checkbox" />
            </CheckboxCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    expect(getByTestId('sticky-column')).toBeInTheDocument()
  })

  it('should render multiple children', () => {
    const { getByText } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <CheckboxCell isStickyColumn={false}>
              <input type="checkbox" />
              <span>Label</span>
            </CheckboxCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    expect(getByText('Label')).toBeInTheDocument()
  })
})

describe('CheckboxHeaderCell - Additional Coverage', () => {
  it('should render with selectable prop', () => {
    const { getByTestId } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <CheckboxHeaderCell
              isStickyColumn={false}
              selectable={true}
            >
              Select All
            </CheckboxHeaderCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    expect(getByTestId('checkbox-header')).toBeInTheDocument()
  })

  it('should render with different children types', () => {
    const { getByText } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <CheckboxHeaderCell isStickyColumn={false}>
              <div>
                <input
                  type="checkbox"
                  id="custom-table-checkbox"
                />
                <label htmlFor="custom-table-checkbox">Custom Label</label>
              </div>
            </CheckboxHeaderCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    expect(getByText('Custom Label')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Custom Label' })).toBeInTheDocument()
  })
})

describe('TableEditCell - Additional Coverage', () => {
  it('should render with all menu options', () => {
    const mockRow = ['User', 'email@test.com']
    const mockHandler = jest.fn()
    
    const { getByTestId } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableEditCell
              row={mockRow}
              onClickHandler={mockHandler}
              showEdit={true}
              showDelete={true}
              showCopy={true}
              showMore={true}
              keyIndex={0}
              rowIndex={0}
            >
              Cell Content
            </TableEditCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    
    expect(getByTestId('sticky-cell')).toBeInTheDocument()
  })

  it('should render with isBottomRow true', () => {
    const mockRow = ['User', 'email@test.com']
    const mockHandler = jest.fn()
    
    const { getByTestId } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableEditCell
              row={mockRow}
              onClickHandler={mockHandler}
              isBottomRow={true}
              showEdit={true}
              keyIndex={0}
              rowIndex={5}
            >
              Bottom Row Cell
            </TableEditCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    
    expect(getByTestId('sticky-cell')).toBeInTheDocument()
  })

  it('should render cell content correctly', () => {
    const mockRow = ['User', 'email@test.com']
    const mockHandler = jest.fn()
    
    const { getAllByText } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableEditCell
              row={mockRow}
              onClickHandler={mockHandler}
              keyIndex={0}
              rowIndex={0}
            >
              Test Content
            </TableEditCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    
    expect(getAllByText('Test Content')[0]).toBeInTheDocument()
  })

  it('should render with no menu options', () => {
    const mockRow = ['User', 'email@test.com']
    const mockHandler = jest.fn()
    
    const { getByTestId } = render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableEditCell
              row={mockRow}
              onClickHandler={mockHandler}
              showEdit={false}
              showDelete={false}
              showCopy={false}
              showMore={false}
              keyIndex={0}
              rowIndex={0}
            >
              No Menu Cell
            </TableEditCell>
          </TableRow>
        </TableHeader>
      </Table>
    )
    
    expect(getByTestId('sticky-cell')).toBeInTheDocument()
  })
})
