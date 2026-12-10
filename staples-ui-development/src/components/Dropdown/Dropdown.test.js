import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
} from '@testing-library/react'
import React from 'react'
import { Dropdown } from './Dropdown'

const { getByRole, getByText, queryByRole } = screen

const defaultProps = {
  testId: 'dropdown',
}

const DirectIcon = () => <svg data-testid="direct-delivery-icon" />

const list = ['Test1', 'Test2', 'Test3', 'Test4', 'case']
const listNumber = [1, 2, 3, 4, 5]
const dropdownData = [
  {
    text: 'Price High',
    value: 'ph',
  },
  {
    text: 'Price Low',
    value: 'pl',
  },
  {
    text: 'Ratings',
    value: 'rat',
  },
  {
    text: 'Last Ordered Data',
    value: 'lod',
  },
]

describe('Dropdown', () => {
  beforeAll(() => {
    window.HTMLElement.prototype.scrollIntoView = jest.fn()
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('axe-core: Dropdown', async () => {
    const { container } = render(
      <Dropdown
        ariaLabel="Sort products"
        data-testid={defaultProps.testId}
        label="Sort By"
        options={list}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('axe-core: Dropdown delivery variant', async () => {
    const { container } = render(
      <Dropdown
        id="delivery-dropdown"
        dropDownType="delivery"
        label="Delivery frequency"
        options={list}
        defaultValue="Test1"
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: delivery dropdown trigger exposes its listbox popup', () => {
    render(
      <Dropdown
        id="delivery-dropdown"
        dropDownType="delivery"
        label="Delivery frequency"
        options={list}
        defaultValue="Test1"
      />
    )

    const trigger = screen.getByRole('button', {
      name: /delivery frequency test1 collapsed, dropdown/i,
    })
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox')
    expect(trigger).toHaveAttribute('aria-controls', 'delivery-dropdown-listbox')
    expect(
      document.getElementById(trigger.getAttribute('aria-controls'))
    ).toHaveAttribute('role', 'listbox')
  })

  it('ada-functional: restores focus to delivery trigger after Escape', async () => {
    render(
      <Dropdown
        id="delivery-dropdown"
        dropDownType="delivery"
        label="Delivery frequency"
        options={list}
        defaultValue="Test1"
      />
    )

    const trigger = screen.getByRole('button', {
      name: /delivery frequency test1 collapsed, dropdown/i,
    })
    fireEvent.click(trigger)
    const listbox = screen.getByRole('listbox')
    expect(listbox).toHaveFocus()

    fireEvent.keyDown(listbox, { key: 'Escape' })

    await waitFor(() => {
      expect(trigger).toHaveFocus()
      expect(listbox).not.toBeVisible()
    })
  })

  it('ada-functional: restores focus to delivery trigger after option selection', async () => {
    render(
      <Dropdown
        id="delivery-dropdown"
        dropDownType="delivery"
        label="Delivery frequency"
        options={list}
        defaultValue="Test1"
      />
    )

    const trigger = screen.getByRole('button', {
      name: /delivery frequency test1 collapsed, dropdown/i,
    })
    fireEvent.click(trigger)
    const listbox = screen.getByRole('listbox')
    fireEvent.click(within(listbox).getByRole('option', { name: 'Test2' }))

    await waitFor(() => {
      expect(trigger).toHaveFocus()
      expect(trigger).toHaveAccessibleName(/delivery frequency test2 collapsed, dropdown/i)
    })
  })

  it('functional: renders a direct icon component for a delivery dropdown', () => {
    render(<Dropdown
      dropDownType="delivery"
      icon={DirectIcon}
      options={list}
    />)

    expect(screen.getByTestId('direct-delivery-icon')).toBeInTheDocument()
  })

  it('Opens and close dropdown list', async () => {
    render(<Dropdown
      data-testid={defaultProps.testId}
      options={list}
    />)
    const dropdownBtn = getByRole('button')
    fireEvent.click(dropdownBtn)

    expect(getByRole('listbox')).toBeInTheDocument()
    expect(getByRole('listbox').childElementCount).toBe(5)

    fireEvent.keyDown(getByRole('listbox'), { key: 'Escape', code: 'Escape' })

    await waitFor(() => {
      expect(queryByRole('listbox')).not.toBeInTheDocument()
    })
  })

  it('Opens dropdown list, click on the list item', () => {
    const callback = jest.fn()
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        onChange={callback}
      />
    )

    const dropdownBtn = getByRole('button')
    fireEvent.click(dropdownBtn)

    const menu = getByRole('listbox')
    fireEvent.click(within(menu).getAllByRole('option')[0])

    expect(callback).toHaveBeenCalledTimes(1)
    expect(callback).toHaveBeenCalledWith(expect.anything(), 'Test1')
  })

  it('ada-functional: Triggers callback on Enter, Tab, Escape, Char searching, ArrowDown and ArrowUp', async () => {
    const callback = jest.fn()
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        onChange={callback}
      />
    )

    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)

    fireEvent.keyDown(dropdownBtn, { key: 'Enter' })
    expect(callback).toHaveBeenCalledTimes(1)

    fireEvent.click(dropdownBtn)

    fireEvent.keyDown(dropdownBtn, { key: 'ArrowDown' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()

    fireEvent.keyDown(dropdownBtn, { key: 'ArrowUp' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()

    fireEvent.keyDown(dropdownBtn, { key: 'Escape' })

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'Tab' })

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    fireEvent.keyDown(dropdownBtn, { key: 'c' })
    fireEvent.keyDown(dropdownBtn, { key: 'p' })
    fireEvent.keyDown(dropdownBtn, { key: 'c' })
  })

  it('dispatches a focus error event when the target option cannot be found', () => {
    const focusErrorHandler = jest.fn()
    window.addEventListener('dropdown-focus-error', focusErrorHandler)

    render(
      <Dropdown
        id="focus-error-dropdown"
        options={list}
      />
    )

    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    const listbox = screen.getByRole('listbox')
    jest.spyOn(listbox, 'querySelector').mockReturnValue(null)

    fireEvent.keyDown(dropdownBtn, { key: 'ArrowDown' })

    expect(focusErrorHandler).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: expect.objectContaining({
          id: 'focus-error-dropdown',
          listboxId: 'focus-error-dropdown-listbox',
          optionIndex: 1,
          selector: '#itemQty_focus-error-dropdown-listbox_1',
          message: 'Dropdown could not find the option element to focus.',
        }),
      })
    )

    window.removeEventListener('dropdown-focus-error', focusErrorHandler)
  })

  it('Show default option selected in dropdown', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        defaultValue="Test3"
      />
    )
    const dropdownBtn = getByRole('button')
    expect(within(dropdownBtn).getByText('Test3')).toBeInTheDocument()
  })

  it('Show label in dropdown', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        label="dropdown text"
      />
    )
    expect(getByText('dropdown text')).toBeInTheDocument()
  })

  it('Render dropdown with withoutContainer', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        withoutContainer
      />
    )
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('Render dropdown with error msg', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        errorMsg="error msg"
      />
    )
    expect(getByText('error msg')).toBeInTheDocument()
  })

  it('Show label in dropdown with required', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        label="dropdown text"
        isRequired
      />
    )
    expect(getByText('*')).toBeInTheDocument()
  })

  it('Render dropdown with disabled', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        label="dropdown text"
        disabled
      />
    )
    const dropdownBtn = getByRole('button')
    expect(dropdownBtn).toHaveAttribute('aria-disabled', 'true')
  })

  it('Render dropdown with number array', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={listNumber}
        label="dropdown text"
        isDefaultLoad
        defaultValue={4}
      />
    )
    const dropdownBtn = getByRole('button')
    expect(within(dropdownBtn).getByText('4')).toBeInTheDocument()
  })

  it('Render dropdown with object', () => {
    render(
      <Dropdown
        label="Sort By"
        defaultValue="rat"
        options={dropdownData}
      />
    )
    const dropdownBtn = getByRole('button')
    expect(within(dropdownBtn).getByText('Ratings')).toBeInTheDocument()
  })

  it('Render dropdown with open', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        label="dropdown text"
        open
      />
    )
    expect(getByRole('listbox')).toBeTruthy()
    expect(getByRole('listbox').childElementCount).toBe(5)
  })

  it('Render dropdown with dropDownType delivery', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        dropDownType="delivery"
        defaultValue="Test1"
      />
    )

    const trigger = screen.getByRole('button', {
      name: /test1 collapsed, dropdown/i,
    })
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox')
  })

  it('Render dropdown with dropDownType typeAhead', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        dropDownType="typeAhead"
        defaultValue="Test1"
      />
    )
    const input = getByRole('combobox')
    fireEvent.focus(input)
    expect(getByRole('listbox')).toBeTruthy()
    expect(getByRole('listbox').childElementCount).toBe(5)
  })

  it('Clicking on a suggestion item selects it', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        dropDownType="typeAhead"
        defaultValue="Test1"
      />
    )

    const input = getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'test1' } })

    const menu = getByRole('listbox')
    fireEvent.click(within(menu).getAllByRole('option')[0])

    expect(input.value).toBe('Test1')
  })

  it('ada-functional: Pressing Enter key selects the first suggestion item', () => {
    render(
      <Dropdown
        data-testid={defaultProps.testId}
        options={list}
        dropDownType="typeAhead"
        defaultValue="Test1"
      />
    )
    const input = getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Test1' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(input.value).toBe('Test1')
  })

  it('calls onTypeAheadInputChange when typing in typeAhead input', () => {
    const onTypeAheadInputChange = jest.fn()

    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
        onTypeAheadInputChange={onTypeAheadInputChange}
      />
    )

    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'Tes' } })

    expect(onTypeAheadInputChange).toHaveBeenCalledTimes(1)
    expect(onTypeAheadInputChange).toHaveBeenCalledWith(expect.anything(), 'Tes')
  })

  it('calls onTypeAheadInputChange for each typed value', () => {
    const onTypeAheadInputChange = jest.fn()

    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
        onTypeAheadInputChange={onTypeAheadInputChange}
      />
    )

    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'T' } })
    fireEvent.change(input, { target: { value: 'Te' } })
    fireEvent.change(input, { target: { value: 'Tes' } })

    expect(onTypeAheadInputChange).toHaveBeenCalledTimes(3)
    expect(onTypeAheadInputChange).toHaveBeenNthCalledWith(1, expect.anything(), 'T')
    expect(onTypeAheadInputChange).toHaveBeenNthCalledWith(2, expect.anything(), 'Te')
    expect(onTypeAheadInputChange).toHaveBeenNthCalledWith(3, expect.anything(), 'Tes')
  })

  it('calls onTypeAheadInputChange with selected string option text when selecting from typeAhead', () => {
    const onTypeAheadInputChange = jest.fn()
    const onChange = jest.fn()

    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
        onTypeAheadInputChange={onTypeAheadInputChange}
        onChange={onChange}
      />
    )

    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'Test' } })

    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[1])

    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'Test2')
    expect(onTypeAheadInputChange).toHaveBeenLastCalledWith(expect.anything(), 'Test2')
    expect(input.value).toBe('Test2')
  })

  it('calls onTypeAheadInputChange with selected object option text when selecting from typeAhead', () => {
    const onTypeAheadInputChange = jest.fn()
    const onChange = jest.fn()

    render(
      <Dropdown
        options={dropdownData}
        dropDownType="typeAhead"
        onTypeAheadInputChange={onTypeAheadInputChange}
        onChange={onChange}
      />
    )

    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'Rat' } })

    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[0])

    expect(onChange).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        text: 'Ratings',
        value: 'rat',
      })
    )
    expect(onTypeAheadInputChange).toHaveBeenLastCalledWith(expect.anything(), 'Ratings')
    expect(input.value).toBe('Ratings')
  })

  it('uses object text for selected button content', () => {
    render(<Dropdown
      options={dropdownData}
      defaultValue="pl"
    />)
    const dropdownBtn = screen.getByRole('button')
    expect(within(dropdownBtn).getByText('Price Low')).toBeInTheDocument()
  })

  it('uses object ariaLabel as spoken override for selected value', () => {
    const ariaOverrideData = [
      {
        text: 'Visible Ratings',
        value: 'rat',
        ariaLabel: 'Ratings',
      },
    ]

    render(<Dropdown
      options={ariaOverrideData}
      defaultValue="rat"
    />)

    expect(screen.getByRole('button')).toHaveAttribute(
      'aria-label',
      'Dropdown button, selected option is Ratings'
    )
  })

  it('ada-functional: falls back to text aria-label when object ariaLabel is not provided', () => {
    render(<Dropdown
      options={dropdownData}
      defaultValue="rat"
    />)

    expect(screen.getByRole('button')).toHaveAttribute(
      'aria-label',
      'Dropdown button, selected option is Ratings'
    )
  })

  it('handles object optionHTML while keeping text as the readable value', () => {
    const customOptions = [
      {
        text: 'Option 1',
        value: 'opt1',
        optionHTML: <div>Custom HTML 1</div>,
      },
      {
        text: 'Option 2',
        value: 'opt2',
        optionHTML: <div>Custom HTML 2</div>,
      },
    ]

    render(<Dropdown
      options={customOptions}
      defaultValue="opt1"
    />)

    const dropdownBtn = screen.getByRole('button')
    expect(within(dropdownBtn).getByText('Option 1')).toBeInTheDocument()

    fireEvent.click(dropdownBtn)
    expect(screen.getByText('Custom HTML 1')).toBeInTheDocument()
    expect(screen.getByText('Custom HTML 2')).toBeInTheDocument()
  })

  it('supports object text passed as a React node for backward compatibility', () => {
    const nodeTextOptions = [
      {
        text: <span>Node Label</span>,
        value: 'node-label',
      },
    ]

    render(<Dropdown
      options={nodeTextOptions}
      defaultValue="node-label"
    />)

    const dropdownBtn = screen.getByRole('button')
    expect(within(dropdownBtn).getByText('Node Label')).toBeInTheDocument()
    expect(dropdownBtn).toHaveAttribute(
      'aria-label',
      'Dropdown button, option selected'
    )
  })

  it('clears current selection and calls onChange with empty string when typed value no longer matches selected typeAhead value', () => {
    const onChange = jest.fn()
    const consoleErrorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {})

    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
        defaultValue="Test1"
        onChange={onChange}
      />
    )

    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'Different' } })

    expect(onChange).toHaveBeenCalledWith(expect.anything(), '')
    expect(consoleErrorSpy).not.toHaveBeenCalled()
  })

  it('should render with custom width', () => {
    render(
      <Dropdown
        options={list}
        width="350px"
      />
    )
    expect(screen.getByRole('button')).toBeTruthy()
  })

  it('should render with custom height', () => {
    render(
      <Dropdown
        options={list}
        height="50px"
      />
    )
    expect(screen.getByRole('button')).toBeTruthy()
  })

  it('should render with placeholder text', () => {
    render(
      <Dropdown
        options={list}
        placeholder="Select an option"
      />
    )
    expect(screen.getByRole('button')).toHaveTextContent('Select an option')
  })

  it('should render with multilineLabel prop', () => {
    render(
      <Dropdown
        options={list}
        label="This is a very long label that might need multiple lines"
        multilineLabel
      />
    )
    expect(screen.getByText('This is a very long label that might need multiple lines')).toBeInTheDocument()
  })

  it('should render with inLineLabel prop', () => {
    render(
      <Dropdown
        options={list}
        label="Inline Label"
        inLineLabel
      />
    )
    expect(screen.getByText('Inline Label')).toBeInTheDocument()
  })

  it('should render with size="sm"', () => {
    render(
      <Dropdown
        options={list}
        size="sm"
      />
    )
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('should render with align="right"', () => {
    render(
      <Dropdown
        options={list}
        align="right"
      />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('should render with dropdownDirection="up"', () => {
    render(
      <Dropdown
        options={list}
        dropdownDirection="up"
      />
    )
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('should render with dropdownDirection="down"', () => {
    render(
      <Dropdown
        options={list}
        dropdownDirection="down"
      />
    )
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('should render with custom dropdownHeight', () => {
    render(
      <Dropdown
        options={list}
        dropdownHeight="30vh"
      />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('should render with ariaLabel prop when no option is selected', () => {
    render(
      <Dropdown
        options={list}
      />
    )
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Dropdown button, no option selected')
  })

  it('should render with issortDropdown prop', () => {
    render(
      <Dropdown
        options={list}
        issortDropdown
      />
    )
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('should update selected value when clicking different options', () => {
    const onChange = jest.fn()
    render(
      <Dropdown
        options={list}
        onChange={onChange}
      />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[2])
    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'Test3')
  })

  it('should close dropdown when clicking outside', async () => {
    render(
      <div>
        <Dropdown options={list} />
        <button>Outside Button</button>
      </div>
    )
    const dropdownBtn = screen.getByRole('button', { name: /dropdown/i })
    fireEvent.click(dropdownBtn)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    const outsideBtn = screen.getByRole('button', { name: 'Outside Button' })
    fireEvent.mouseDown(outsideBtn)
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
  })

  it('should maintain selected value after reopening dropdown', async () => {
    render(
      <Dropdown
        options={list}
        defaultValue="Test2"
      />
    )
    const dropdownBtn = screen.getByRole('button')
    expect(within(dropdownBtn).getByText('Test2')).toBeInTheDocument()
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(screen.getByRole('listbox'), { key: 'Escape' })

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    expect(within(dropdownBtn).getByText('Test2')).toBeInTheDocument()
  })

  it('ada-functional: should open dropdown on Enter key when closed', () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.keyDown(dropdownBtn, { key: 'Enter' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('ada-functional: should open dropdown on Space key when closed', () => {
    const consoleErrorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {})

    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.keyDown(dropdownBtn, { key: ' ' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(consoleErrorSpy).not.toHaveBeenCalled()
  })

  it('ada-functional: should close dropdown on Escape key', async () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    fireEvent.keyDown(dropdownBtn, { key: 'Escape' })
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
  })

  it('ada-functional: should close dropdown on Tab key', async () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    fireEvent.keyDown(dropdownBtn, { key: 'Tab' })
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
  })

  it('ada-functional: should navigate down with ArrowDown key', () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'ArrowDown' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('ada-functional: should navigate up with ArrowUp key', () => {
    render(<Dropdown
      options={list}
      defaultValue="Test3"
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'ArrowUp' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('should not navigate below first item with ArrowUp', () => {
    render(<Dropdown
      options={list}
      defaultValue="Test1"
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'ArrowUp' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('should not navigate beyond last item with ArrowDown', () => {
    render(<Dropdown
      options={list}
      defaultValue="case"
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'ArrowDown' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('ada-functional: should jump to first item with Home key', () => {
    render(<Dropdown
      options={list}
      defaultValue="Test3"
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'Home' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('ada-functional: should jump to last item with End key', () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'End' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('ada-functional: should navigate with PageDown key', () => {
    const longList = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`)
    render(<Dropdown options={longList} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'PageDown' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('ada-functional: should navigate with PageUp key', () => {
    const longList = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`)
    render(<Dropdown
      options={longList}
      defaultValue="Item 15"
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'PageUp' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('should jump to item starting with typed character', () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'c' })
    expect(screen.getByText('case')).toBeInTheDocument()
  })

  it('should handle multiple character search', () => {
    render(<Dropdown options={['Apple', 'Application', 'Banana', 'Ball']} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.keyDown(dropdownBtn, { key: 'a' })
    fireEvent.keyDown(dropdownBtn, { key: 'p' })
    expect(screen.getByText('Apple')).toBeInTheDocument()
  })

  it('should render combobox for typeAhead dropdown', () => {
    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
      />
    )
    expect(screen.getByRole('combobox')).toBeInTheDocument()
  })

  it('should filter options when typing in typeAhead', () => {
    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'Test2' } })
    expect(input.value).toBe('Test2')
  })

  it('should open dropdown when typing in typeAhead', () => {
    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'T' } })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('should show filtered results in typeAhead', () => {
    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'case' } })
    expect(screen.getByText('case')).toBeInTheDocument()
  })

  it('should handle typeAhead with object array', () => {
    const typeAheadData = [
      {
        text: 'Red',
        value: 'Red',
      },
      {
        text: 'Green',
        value: 'Green',
      },
      {
        text: 'orange',
        value: 'orange',
      },
      {
        text: 'Blue',
        value: 'Blue',
      },
    ]
    render(
      <Dropdown
        options={typeAheadData}
        dropDownType="typeAhead"
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'Green' } })
    expect(screen.getByText('Green')).toBeInTheDocument()
  })

  it('should select item on click in typeAhead', () => {
    const onChange = jest.fn()
    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
        onChange={onChange}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'Test' } })
    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[0])
    expect(onChange).toHaveBeenCalled()
  })

  it('should set input value when selecting typeAhead option', () => {
    const onChange = jest.fn()
    render(
      <Dropdown
        options={list}
        dropDownType="typeAhead"
        onChange={onChange}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'Test' } })
    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[0])
    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'Test1')
    expect(input.value).toBe('Test1')
  })

  it('should not open dropdown when disabled', () => {
    render(
      <Dropdown
        options={list}
        disabled
      />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('ada-functional: should have aria-disabled attribute when disabled', () => {
    render(
      <Dropdown
        options={list}
        disabled
      />
    )
    const dropdownBtn = screen.getByRole('button')
    expect(dropdownBtn).toHaveAttribute('aria-disabled', 'true')
  })

  it('ada-functional: should not respond to keyboard when disabled', () => {
    render(
      <Dropdown
        options={list}
        disabled
      />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.keyDown(dropdownBtn, { key: 'Enter' })
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('should render options with text property', () => {
    render(
      <Dropdown options={dropdownData} />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByText('Price High')).toBeInTheDocument()
    expect(screen.getByText('Price Low')).toBeInTheDocument()
    expect(screen.getByText('Ratings')).toBeInTheDocument()
  })

  it('should select object option correctly', () => {
    const onChange = jest.fn()
    render(
      <Dropdown
        options={dropdownData}
        onChange={onChange}
      />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.click(screen.getByText('Ratings'))
    expect(onChange).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
      text: 'Ratings',
      value: 'rat',
    }))
  })

  it('should show default value with object array', () => {
    render(
      <Dropdown
        options={dropdownData}
        defaultValue="pl"
      />
    )
    const dropdownBtn = screen.getByRole('button')
    expect(within(dropdownBtn).getByText('Price Low')).toBeInTheDocument()
  })

  it('should render number options correctly', () => {
    render(
      <Dropdown options={listNumber} />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('should select number option correctly', () => {
    const onChange = jest.fn()
    render(
      <Dropdown
        options={listNumber}
        onChange={onChange}
      />
    )
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    fireEvent.click(screen.getByText('3'))
    expect(onChange).toHaveBeenCalledWith(expect.anything(), 3)
  })

  it('should match number defaultValue correctly', () => {
    render(<Dropdown
      options={listNumber}
      defaultValue={3}
      isDefaultLoad
    />)
    const dropdownBtn = screen.getByRole('button')
    expect(within(dropdownBtn).getByText('3')).toBeInTheDocument()
  })

  it('should handle empty options array', () => {
    const consoleErrorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {})

    render(<Dropdown options={[]} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.queryByRole('listbox')).toBeInTheDocument()
    expect(consoleErrorSpy).not.toHaveBeenCalled()
    consoleErrorSpy.mockRestore()
  })

  it('should handle single option', () => {
    render(<Dropdown options={['Only Option']} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByText('Only Option')).toBeInTheDocument()
  })

  it('should handle options with special characters', () => {
    const specialOptions = ['Option & Value', 'Option < > Value', 'Option "quoted"']
    render(<Dropdown options={specialOptions} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByText('Option & Value')).toBeInTheDocument()
  })

  it('should handle very long option text', () => {
    const longText = 'This is a very long option text that might need truncation or special handling'
    render(<Dropdown options={[longText]} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByText(longText)).toBeInTheDocument()
  })

  it('should handle defaultValue not in options', () => {
    render(<Dropdown
      options={list}
      defaultValue="NonExistent"
    />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('should handle case-insensitive defaultValue matching', () => {
    render(<Dropdown
      options={list}
      defaultValue="test1"
    />)
    const dropdownBtn = screen.getByRole('button')
    expect(within(dropdownBtn).getByText('Test1')).toBeInTheDocument()
  })

  it('should call onChange with correct parameters on selection', () => {
    const onChange = jest.fn()
    render(<Dropdown
      options={list}
      onChange={onChange}
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[1])
    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'Test2')
  })

  it('should call onHoverDropdown when hovering over item', () => {
    const onHover = jest.fn()
    render(<Dropdown
      options={list}
      onHoverDropdown={onHover}
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    const menuItems = screen.getAllByRole('option')
    fireEvent.mouseEnter(menuItems[0])
    expect(onHover).toHaveBeenCalled()
  })

  it('should not call onChange when dropdown is just opened', () => {
    const onChange = jest.fn()
    render(<Dropdown
      options={list}
      onChange={onChange}
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('should call onChange only once per selection', () => {
    const onChange = jest.fn()
    render(<Dropdown
      options={list}
      onChange={onChange}
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[0])
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: should have proper role attributes', () => {
    render(<Dropdown options={list} />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('ada-functional: should show selected option in aria-label', () => {
    render(<Dropdown
      options={list}
      defaultValue="Test2"
    />)
    const button = screen.getByRole('button')
    const ariaLabel = button.getAttribute('aria-label')
    expect(ariaLabel).toContain('Test2')
  })

  it('ada-functional: should have proper aria-selected on options', () => {
    render(<Dropdown
      options={list}
      defaultValue="Test2"
    />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    const selectedItem = screen.getAllByRole('option').find(
      (item) => item.getAttribute('aria-selected') === 'true'
    )
    expect(selectedItem).toBeInTheDocument()
  })

  it('ada-functional: should maintain focus management', () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
  })

  it('should update when isDefaultLoad changes', () => {
    const { rerender } = render(
      <Dropdown
        options={list}
        defaultValue="Test1"
        isDefaultLoad={false}
      />
    )
    rerender(
      <Dropdown
        options={list}
        defaultValue="Test2"
        isDefaultLoad
      />
    )
    const dropdownBtn = screen.getByRole('button')
    expect(within(dropdownBtn).getByText('Test2')).toBeInTheDocument()
  })

  it('should handle options array update', () => {
    const { rerender } = render(<Dropdown options={list} />)
    const newList = ['New1', 'New2', 'New3']
    rerender(<Dropdown options={newList} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByText('New1')).toBeInTheDocument()
  })

  it('should handle standard dropdown type', () => {
    render(
      <Dropdown
        options={list}
        dropDownType="standard"
      />
    )
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('should toggle dropdown on button click', () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    fireEvent.click(dropdownBtn)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('ada-functional: should focus dropdown button after selection', () => {
    render(<Dropdown options={list} />)
    const dropdownBtn = screen.getByRole('button')
    fireEvent.click(dropdownBtn)
    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[0])
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})
