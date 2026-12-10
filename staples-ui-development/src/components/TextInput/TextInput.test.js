import { within } from '@testing-library/dom'
import { render, screen, fireEvent } from '@testing-library/react'
import React, { act } from 'react'
import renderer from 'react-test-renderer'
import { TextInput } from './TextInput'

const objResults = [
  {
    text: 'Paper',
    id: '1098278',
  },
  {
    text: 'Paper & Stationery',
    id: '9382092',
  },
  {
    text: 'Copy Paper',
    id: '839202',
  },
]

const charLimit = {
  maxCharText: 'characters remaining',
  remainingCharText: 'characters remaining',
  limit: 500,
}

const fireKeyDown = (node, event) => {
  act(() => {
    fireEvent.keyDown(node, event)
  })
}

describe('TextInput', () => {
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <TextInput
        label={defaultProps.label}
        showCloseBtn={defaultProps.showCloseBtn}
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: TextInput', async () => {
    const { container } = render(
      <TextInput
        id="axe-text-input"
        ariaLabel="Search terms"
        label={defaultProps.label}
        showCloseBtn={false}
      />
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })

  it('should validate custom regex pattern for zip code input', () => {
    const { container } = render(
      <TextInput
        type="custom"
        typeRegex={(v) => {
          return v
            .replace(/\D/g, '')
            .slice(0, 9)
            .replace(/^(\d{5})(\d+)/, '$1-$2')
        }
        }
        placeholder="Please enter a zipcode (e.g.: 01725-8767)"
        showCloseBtn={false}
        showEdit={false}
        isDecimal={false}
        maxLength={10}
      />
    )
    const inputElement = container.querySelector('input')
    // Test with a valid zip code
    fireEvent.change(inputElement, { target: { value: '12345' } })
    expect(inputElement.value).toBe('12345') // Valid zip code, should not display an error
  })

  it('ada-functional: textInput focus triggers', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        onFocus={callback}
        textInputType="typeAhead"
        options={objResults}
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    const textbox = screen.getByLabelText('inputBoxWrapper')
    act(() => {
      inputNode.focus()
    })
    expect(inputNode).toHaveFocus()
    fireEvent.click(document)
    expect(textbox).toHaveStyle('border: 2px solid #086DD2')
  })

  it('onBlur triggers', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        onBlur={callback}
        textInputType="typeAhead"
        options={objResults}
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    fireEvent.focus(inputNode)
    fireEvent.blur(inputNode)
    expect(callback).toHaveBeenCalledTimes(1)
    expect(inputNode).not.toHaveFocus()
  })

  it('onClearBtn triggers', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        value="text"
        showCloseBtn={true}
        clearInput={callback}
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    const clearBtn = screen.getByLabelText('Clear search text')
    fireEvent.click(clearBtn)
    expect(inputNode.value).toBe('')
  })

  it('onchange triggers', () => {
    const callback = jest.fn()

    render(
      <TextInput
        ariaLabel="inputText"
        showCloseBtn={true}
        onChange={callback}
        charLimit={charLimit}
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    fireEvent.change(inputNode, { target: { value: '23' } })
    expect(inputNode.value).toBe('23')
  })

  it('showPassword button triggers', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        value="text"
        showCloseBtn={true}
        onChange={callback}
        type="password"
      >
        {defaultProps.text}
      </TextInput>
    )

    const showPwdBtn = screen.getByLabelText('Show password')
    fireEvent.click(showPwdBtn)
    expect(screen.getByLabelText('Hide password')).toBeInTheDocument()
    const hidePwdBtn = screen.getByLabelText('Hide password')
    fireEvent.click(hidePwdBtn)
    expect(screen.getByLabelText('Show password')).toBeInTheDocument()
  })

  it('edit button triggers', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        value="text"
        showCloseBtn={true}
        callbackFnOnEdit={callback}
        showEdit={true}
      >
        {defaultProps.text}
      </TextInput>
    )
    const editBtn = screen.getByLabelText('Edit')
    fireEvent.click(editBtn)
    expect(screen.getByLabelText('inputText')).toBeInTheDocument()
  })
  it('search button triggers', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        value="text"
        showCloseBtn={true}
        onSearch={callback}
        showSearchBtn={true}
      >
        {defaultProps.text}
      </TextInput>
    )

    const searcBtn = screen.getByLabelText('Search now')
    fireEvent.focus(searcBtn)
    fireEvent.click(searcBtn)
    const clearText = screen.getByLabelText('Clear search text')
    fireEvent.focus(clearText)
    expect(screen.getByLabelText('Search now')).toBeInTheDocument()
  })

  it('onKeyUp triggers', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        value="text"
        showCloseBtn={true}
        callbackFnOnEdit={callback}
        type="number"
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    fireEvent.keyUp(inputNode, { key: 'tab', keyCode: 9 })
    expect(screen.getByLabelText('inputText')).toBeInTheDocument()
  })

  it('onKeyDown handler with number', () => {
    render(
      <TextInput
        ariaLabel="inputText"
        value="text"
        showCloseBtn={true}
        type="number"
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    fireKeyDown(inputNode, { key: 'Escape', keyCode: 27 })
    fireKeyDown(inputNode, { key: 'Enter', keyCode: 13 })
    expect(screen.getByLabelText('inputText')).toBeInTheDocument()
  })

  it('onKeyDown handler with typeAhead', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        value="text"
        showCloseBtn={true}
        textInputType="typeAhead"
        options={objResults}
        onSelect={callback}
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    fireKeyDown(
      within(screen.getAllByRole('option')[0]).getByText('Paper'),
      {
        key: 'Enter',
        keyCode: 13,
      }
    )
    fireKeyDown(inputNode, { key: 'Escape', keyCode: 27 })
    fireKeyDown(inputNode, { key: 'Tab', keyCode: 9 })
    expect(screen.getByLabelText('inputText')).toBeInTheDocument()
  })

  it('TypeAHead triggers', () => {
    const callback = jest.fn()
    render(
      <TextInput
        ariaLabel="inputText"
        showCloseBtn={true}
        onChange={callback}
        onSelect={callback}
        options={objResults}
        textInputType="typeAhead"
        allowNewEntry={true}
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    fireEvent.change(inputNode, { target: { value: 'Paper & Stationery' } })
    const menuItem = screen.getByRole('option')
    fireEvent.click(menuItem)
    expect(inputNode.value).toBe('Paper & Stationery')
  })

  it('TypeAHead triggers with multiple props for multi selections of items', () => {
    const callbackoNDelete = jest.fn()

    render(
      <TextInput
        ariaLabel="inputText"
        showCloseBtn={true}
        options={objResults}
        textInputType="typeAhead"
        onDelete={callbackoNDelete}
        multiple
      />
    )
    const inputNode = screen.getByLabelText('inputText')
    fireEvent.focus(inputNode)
    const menuItem = screen.getByLabelText('dropdown')
    fireEvent.click(menuItem.firstChild)
    expect(callbackoNDelete).toHaveBeenCalledTimes(0)
  })

  it('ada-functional: useRef focus triggers', () => {
    const ref = React.createRef()
    render(
      <TextInput
        ariaLabel="inputText"
        value="text"
        type="number"
        ref={ref}
      >
        {defaultProps.text}
      </TextInput>
    )
    act(() => ref.current.focus())
    expect(screen.getByLabelText('inputText')).toBeInTheDocument()
  })

  it('reset value', () => {
    const callback = jest.fn()

    render(
      <TextInput
        ariaLabel="inputText"
        showCloseBtn={true}
        onChange={callback}
        charLimit={charLimit}
        value="23"
        resetInput
      >
        {defaultProps.text}
      </TextInput>
    )
    const inputNode = screen.getByLabelText('inputText')
    expect(inputNode.value).toBe('')
  })

  it('should handle email type input', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="emailInput"
        type="email"
        onChange={onChange}
        placeholder="Enter email"
      />
    )
    const inputNode = screen.getByLabelText('emailInput')
    fireEvent.change(inputNode, { target: { value: 'test@example.com' } })
    expect(inputNode.value).toBe('test@example.com')
    expect(onChange).toHaveBeenCalled()
  })

  it('should handle phone type input with formatting', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="phoneInput"
        type="phone"
        onChange={onChange}
        placeholder="Enter phone"
      />
    )
    const inputNode = screen.getByLabelText('phoneInput')
    fireEvent.change(inputNode, { target: { value: '1234567890' } })
    expect(onChange).toHaveBeenCalled()
  })


  it('should handle custom type without typeRegex', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="customInput"
        type="custom"
        onChange={onChange}
      />
    )
    const inputNode = screen.getByLabelText('customInput')
    fireEvent.change(inputNode, { target: { value: 'abc123def' } })
    expect(inputNode.value).toBe('abc123def')
  })

  it('should handle custom type with string typeRegex pattern', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="customRegexInput"
        type="custom"
        typeRegex="^[A-Z]{3}$"
        onChange={onChange}
      />
    )
    const inputNode = screen.getByLabelText('customRegexInput')
    fireEvent.change(inputNode, { target: { value: 'ABC' } })
    expect(inputNode.value).toBe('ABC')
  })

  it('should handle isMask prop', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="maskInput"
        isMask={true}
        onChange={onChange}
      />
    )
    const inputNode = screen.getByLabelText('maskInput')
    fireEvent.change(inputNode, { target: { value: 'abc123xyz' } })
    expect(inputNode.value).toBe('123')
  })

  it('should handle decimal number input', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="decimalInput"
        type="number"
        isDecimal={true}
        onChange={onChange}
      />
    )
    const inputNode = screen.getByLabelText('decimalInput')
    fireEvent.change(inputNode, { target: { value: '123.45' } })
    expect(onChange).toHaveBeenCalled()
  })

  it('should round decimal value on blur when roundedValue is true', () => {
    const onBlur = jest.fn()
    render(
      <TextInput
        ariaLabel="roundedInput"
        type="number"
        isDecimal={true}
        roundedValue={true}
        value="123.67"
        onBlur={onBlur}
      />
    )
    const inputNode = screen.getByLabelText('roundedInput')
    fireEvent.blur(inputNode)
    expect(onBlur).toHaveBeenCalled()
  })

  it('should render with multiline label', () => {
    render(
      <TextInput
        ariaLabel="multilineInput"
        label="This is a multiline label"
        multilineLabel={true}
      />
    )
    expect(screen.getByText('This is a multiline label')).toBeInTheDocument()
  })

  it('should render required field with asterisk', () => {
    const { container } = render(
      <TextInput
        id="requiredInput"
        label="Required Field"
        isRequired={true}
      />
    )
    const asterisk = container.querySelector('span[aria-hidden]')
    expect(asterisk).toBeInTheDocument()
    expect(asterisk.textContent).toBe('*')
  })

  it('ada-functional: should have aria-required attribute when isRequired is true', () => {
    render(
      <TextInput
        ariaLabel="requiredInput"
        isRequired={true}
      />
    )
    const inputNode = screen.getByLabelText('requiredInput')
    expect(inputNode).toHaveAttribute('aria-required', 'true')
    expect(inputNode).toHaveAttribute('required')
  })

  it('should render with custom labelBGColor', () => {
    render(
      <TextInput
        id="customLabelInput"
        label="Custom Label"
        labelBGColor="blue"
      />
    )
    expect(screen.getByText('Custom Label')).toBeInTheDocument()
  })

  it('should display initial char limit hint text', () => {
    render(
      <TextInput
        ariaLabel="charLimitInput"
        charLimit={charLimit}
      />
    )
    const inputNode = screen.getByLabelText('charLimitInput')
    fireEvent.focus(inputNode)
    expect(screen.getByText('500 characters remaining')).toBeInTheDocument()
  })

  it('should update char limit hint text on input change', () => {
    render(
      <TextInput
        ariaLabel="charLimitInput"
        charLimit={charLimit}
      />
    )
    const inputNode = screen.getByLabelText('charLimitInput')
    fireEvent.change(inputNode, { target: { value: 'Hello' } })
    fireEvent.focus(inputNode)
    expect(screen.getByText('495 characters remaining')).toBeInTheDocument()
  })

  it('should display custom hint text', () => {
    render(
      <TextInput
        ariaLabel="hintInput"
        hint="This is a helpful hint"
      />
    )
    const inputNode = screen.getByLabelText('hintInput')
    fireEvent.focus(inputNode)
    expect(screen.getByText('This is a helpful hint')).toBeInTheDocument()
  })

  it('ada-functional: should show hint text on focus when no initial hint', () => {
    render(
      <TextInput
        ariaLabel="focusHintInput"
        charLimit={charLimit}
      />
    )
    const inputNode = screen.getByLabelText('focusHintInput')
    fireEvent.focus(inputNode)
    expect(screen.getByText(/characters remaining/i)).toBeInTheDocument()
  })

  it('should render disabled input', () => {
    render(
      <TextInput
        ariaLabel="disabledInput"
        disabled={true}
        label="Disabled Field"
      />
    )
    const inputNode = screen.getByLabelText('disabledInput')
    expect(inputNode).toBeDisabled()
  })

  it('should filter typeAhead results with object options', () => {
    const onFilter = jest.fn()
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
        onFilter={onFilter}
        onSelect={onSelect}
      />
    )
    const inputNode = screen.getByLabelText('typeAheadInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Copy' } })
    expect(onFilter).toHaveBeenCalled()
  })

  it('ada-functional: should handle ArrowUp key navigation in typeAhead', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
      />
    )
    const inputNode = screen.getByLabelText('typeAheadInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    fireKeyDown(inputNode, { key: 'ArrowUp', keyCode: 38 })
    expect(inputNode).toBeInTheDocument()
  })

  it('ada-functional: should handle Enter key in typeAhead dropdown', () => {
    const onSelect = jest.fn()
    const onSearch = jest.fn()
    render(
      <TextInput
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
        onSearch={onSearch}
      />
    )
    const inputNode = screen.getByLabelText('typeAheadInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    fireKeyDown(inputNode, { key: 'Enter', keyCode: 13 })
    expect(inputNode.value).toBe('Paper')
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), objResults[0])
    expect(onSearch).not.toHaveBeenCalled()
  })

  it('ada-functional: should search typed value on Enter when no typeAhead option is highlighted', () => {
    const onSearch = jest.fn()
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
        onSearch={onSearch}
        onSelect={onSelect}
      />
    )
    const inputNode = screen.getByLabelText('typeAheadInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireKeyDown(inputNode, { key: 'Enter', keyCode: 13 })
    expect(onSearch).toHaveBeenCalledWith(expect.anything(), 'Paper')
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('should handle allowNewEntry prop with typeAhead', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        id="newEntryInput"
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
        allowNewEntry={true}
      />
    )
    const inputNode = screen.getByLabelText('typeAheadInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'New Entry' } })
    expect(inputNode.value).toBe('New Entry')
  })

  it('ada-functional: should handle Shift key in typeAhead', () => {
    render(
      <TextInput
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
      />
    )
    const inputNode = screen.getByLabelText('typeAheadInput')
    fireEvent.focus(inputNode)
    fireKeyDown(inputNode, { key: 'Shift', keyCode: 16 })
    const textbox = screen.getByLabelText('inputBoxWrapper')
    expect(textbox).toBeInTheDocument()
  })

  it('ada-functional: should close typeAhead dropdown on Tab without selecting highlighted item', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
      />
    )
    const inputNode = screen.getByLabelText('typeAheadInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    fireKeyDown(inputNode, { key: 'Tab', keyCode: 9 })
    expect(onSelect).not.toHaveBeenCalled()
    expect(inputNode).toHaveAttribute('aria-expanded', 'false')
  })

  it('ada-functional: should close typeAhead dropdown on Tab without selecting typed text', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
      />
    )
    const inputNode = screen.getByLabelText('typeAheadInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Test' } })
    fireKeyDown(inputNode, { key: 'Tab', keyCode: 9 })
    expect(onSelect).not.toHaveBeenCalled()
    expect(inputNode).toHaveAttribute('aria-expanded', 'false')
  })

  const stringOptions = ['Apple', 'Banana', 'Cherry', 'Date']

  it('should handle string array options in typeAhead', () => {
    const onFilter = jest.fn()
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="stringTypeAhead"
        textInputType="typeAhead"
        options={stringOptions}
        onFilter={onFilter}
        onSelect={onSelect}
      />
    )
    const inputNode = screen.getByLabelText('stringTypeAhead')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Ban' } })
    expect(onFilter).toHaveBeenCalled()
  })

  it('should select string option from typeAhead', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="stringTypeAhead"
        textInputType="typeAhead"
        options={stringOptions}
        onSelect={onSelect}
        allowNewEntry={true}
      />
    )
    const inputNode = screen.getByLabelText('stringTypeAhead')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Apple' } })
    const menuItem = screen.getByRole('option')
    fireEvent.click(menuItem)
    expect(inputNode.value).toBe('Apple')
  })

  it('should handle multiple selections with object options', () => {
    const onSelect = jest.fn()
    const onDelete = jest.fn()
    render(
      <TextInput
        ariaLabel="multiSelectInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
        onDelete={onDelete}
        multiple={true}
      />
    )
    const inputNode = screen.getByLabelText('multiSelectInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    const menuItems = screen.getAllByRole('option')
    fireEvent.click(menuItems[0])
    expect(onSelect).toHaveBeenCalled()
  })

  it('should clear the previous filter after selecting a multiple typeAhead option', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="multiSelectInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
        multiple={true}
      />
    )
    const inputNode = screen.getByLabelText('multiSelectInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Copy' } })
    expect(screen.getAllByRole('option')).toHaveLength(1)

    fireEvent.click(screen.getByRole('option', { name: 'Copy Paper' }))
    expect(inputNode.value).toBe('')

    fireEvent.focus(inputNode)
    expect(screen.getAllByRole('option')).toHaveLength(objResults.length)
  })

  it('should keep selected multiple typeAhead options marked when filtering again', () => {
    const penOptions = [
      {
        text: 'Pens',
        id: 'pens',
      },
      {
        text: 'Pencils',
        id: 'pencils',
      },
    ]
    render(
      <TextInput
        ariaLabel="multiSelectInput"
        textInputType="typeAhead"
        options={penOptions}
        multiple={true}
      />
    )
    const inputNode = screen.getByLabelText('multiSelectInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Pen' } })
    fireEvent.click(screen.getByRole('option', { name: 'Pens' }))

    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'pens' } })

    expect(screen.getByRole('option', { name: 'Pens' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
  })

  it('ada-functional: should label multiple selection buttons as removable', () => {
    const onDelete = jest.fn()
    render(
      <TextInput
        ariaLabel="multiSelectInput"
        textInputType="typeAhead"
        options={objResults}
        onDelete={onDelete}
        multiple={true}
      />
    )
    const inputNode = screen.getByLabelText('multiSelectInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireEvent.click(screen.getByRole('option', { name: 'Paper' }))

    const deleteButton = screen.getByRole('button', { name: 'Remove Paper' })
    expect(deleteButton).toHaveAttribute('title', 'Remove Paper')
    fireEvent.click(deleteButton)
    expect(onDelete).toHaveBeenCalled()
  })

  it('should not add duplicate items in multiple selection', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="multiSelectInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
        multiple={true}
      />
    )
    const inputNode = screen.getByLabelText('multiSelectInput')
    fireEvent.focus(inputNode)

    // Select first item
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    const dropdown = screen.getByLabelText('dropdown')
    fireEvent.click(dropdown.firstChild)

    // Try to select the same item again
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
  })

  it('should render with small size', () => {
    render(
      <TextInput
        ariaLabel="smallInput"
        size="sm"
        label="Small Input"
      />
    )
    const inputNode = screen.getByLabelText('smallInput')
    expect(inputNode).toBeInTheDocument()
  })

  it('should render with medium size (default)', () => {
    render(
      <TextInput
        ariaLabel="mediumInput"
        size="md"
        label="Medium Input"
      />
    )
    const inputNode = screen.getByLabelText('mediumInput')
    expect(inputNode).toBeInTheDocument()
  })

  it('should handle noSpaces prop on change', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="noSpacesInput"
        noSpaces={true}
        onChange={onChange}
      />
    )
    const inputNode = screen.getByLabelText('noSpacesInput')
    fireEvent.change(inputNode, { target: { value: '  test  ' } })
    expect(onChange).toHaveBeenCalled()
  })

  it('should handle noSpaces prop on blur', () => {
    const onBlur = jest.fn()
    render(
      <TextInput
        ariaLabel="noSpacesInput"
        noSpaces={true}
        onBlur={onBlur}
      />
    )
    const inputNode = screen.getByLabelText('noSpacesInput')
    fireEvent.change(inputNode, { target: { value: '  test  ' } })
    fireEvent.blur(inputNode)
    expect(onBlur).toHaveBeenCalled()
  })

  it('should convert to uppercase when convertToUppercase is true', () => {
    render(
      <TextInput
        ariaLabel="uppercaseInput"
        convertToUppercase={true}
      />
    )
    const inputNode = screen.getByLabelText('uppercaseInput')
    expect(inputNode).toBeInTheDocument()
  })

  it('should handle haveFSClass prop', () => {
    const { container } = render(
      <TextInput
        ariaLabel="fsClassInput"
        haveFSClass={true}
      />
    )
    const inputNode = container.querySelector('.fs-exclude')
    expect(inputNode).toBeInTheDocument()
  })

  it('should handle autoCompleteValue prop', () => {
    render(
      <TextInput
        ariaLabel="autoCompleteInput"
        autoCompleteValue="off"
      />
    )
    const inputNode = screen.getByLabelText('autoCompleteInput')
    expect(inputNode).toHaveAttribute('autocomplete', 'off')
  })

  it('should handle customCSS prop', () => {
    render(
      <TextInput
        ariaLabel="customCSSInput"
        customCSS="color: red;"
      />
    )
    const inputNode = screen.getByLabelText('customCSSInput')
    expect(inputNode).toBeInTheDocument()
  })

  it('should deactivate input when clicking outside', () => {
    render(
      <TextInput
        ariaLabel="clickOutsideInput"
        textInputType="typeAhead"
        options={objResults}
      />
    )
    const inputNode = screen.getByLabelText('clickOutsideInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })

    // Click outside
    fireEvent.click(document.body)
    const textbox = screen.getByLabelText('inputBoxWrapper')
    expect(textbox).toBeInTheDocument()
  })

  it('should respect maxLength prop', () => {
    render(
      <TextInput
        ariaLabel="maxLengthInput"
        maxLength={10}
      />
    )
    const inputNode = screen.getByLabelText('maxLengthInput')
    expect(inputNode).toHaveAttribute('maxlength', '10')
  })

  it('should handle maxLength with number type', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="maxLengthNumberInput"
        type="number"
        maxLength={5}
        onChange={onChange}
      />
    )
    const inputNode = screen.getByLabelText('maxLengthNumberInput')
    fireEvent.change(inputNode, { target: { value: '123456789' } })
    expect(onChange).toHaveBeenCalled()
  })

  it('should display error message when errorMsg prop is provided', () => {
    render(
      <TextInput
        ariaLabel="errorInput"
        errorMsg="This field is required"
      />
    )
    expect(screen.getByText('This field is required')).toBeInTheDocument()
  })

  it('should apply error styling when errorMsg is present', () => {
    render(
      <TextInput
        ariaLabel="errorInput"
        errorMsg="Error message"
      />
    )
    const inputNode = screen.getByLabelText('errorInput')
    expect(inputNode).toBeInTheDocument()
  })

  it('should call custom keyDownHandler when provided', () => {
    const customKeyDownHandler = jest.fn()
    render(
      <TextInput
        ariaLabel="customKeyDownInput"
        keyDownHandler={customKeyDownHandler}
      />
    )
    const inputNode = screen.getByLabelText('customKeyDownInput')
    fireKeyDown(inputNode, { key: 'a', keyCode: 65 })
    expect(customKeyDownHandler).toHaveBeenCalled()
  })

  it('should not show dropdown when showDropdown is false', () => {
    render(
      <TextInput
        ariaLabel="noDropdownInput"
        textInputType="typeAhead"
        options={objResults}
        showDropdown={false}
      />
    )
    const inputNode = screen.getByLabelText('noDropdownInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })

    const dropdown = screen.queryByLabelText('dropdown')
    expect(dropdown).not.toBeInTheDocument()
  })

  it('should update inputValue when value prop changes', () => {
    const { rerender } = render(
      <TextInput
        ariaLabel="dynamicValueInput"
        value="initial"
      />
    )
    let inputNode = screen.getByLabelText('dynamicValueInput')
    expect(inputNode.value).toBe('initial')

    rerender(
      <TextInput
        ariaLabel="dynamicValueInput"
        value="updated"
      />
    )
    inputNode = screen.getByLabelText('dynamicValueInput')
    expect(inputNode.value).toBe('updated')
  })

  it('should update showEdit state when showEdit prop changes', () => {
    const { rerender } = render(
      <TextInput
        ariaLabel="editableInput"
        value="test"
        showEdit={true}
        callbackFnOnEdit={jest.fn()}
      />
    )
    expect(screen.getByLabelText('Edit')).toBeInTheDocument()

    rerender(
      <TextInput
        ariaLabel="editableInput"
        value="test"
        showEdit={false}
        callbackFnOnEdit={jest.fn()}
      />
    )
    expect(screen.queryByLabelText('Edit')).not.toBeInTheDocument()
  })

  it('should handle empty options array', () => {
    render(
      <TextInput
        ariaLabel="emptyOptionsInput"
        textInputType="typeAhead"
        options={[]}
        onFilter={jest.fn()}
      />
    )
    const inputNode = screen.getByLabelText('emptyOptionsInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'test' } })
    expect(inputNode.value).toBe('test')
    expect(inputNode).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('should handle ArrowDown navigation cycling', () => {
    render(
      <TextInput
        ariaLabel="cycleInput"
        textInputType="typeAhead"
        options={objResults}
      />
    )
    const inputNode = screen.getByLabelText('cycleInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    // Navigate down to last item
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    // Should cycle back to first item
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    expect(inputNode).toBeInTheDocument()
  })

  it('ada-functional: should handle default case in keyDown switch', () => {
    render(
      <TextInput
        ariaLabel="defaultKeyInput"
        textInputType="typeAhead"
        options={objResults}
      />
    )
    const inputNode = screen.getByLabelText('defaultKeyInput')
    fireEvent.focus(inputNode)
    fireKeyDown(inputNode, { key: 'a', keyCode: 65 })
    expect(inputNode).toBeInTheDocument()
  })

  it('should have name attribute when provided', () => {
    render(
      <TextInput
        ariaLabel="namedInput"
        name="testField"
      />
    )
    const inputNode = screen.getByLabelText('namedInput')
    expect(inputNode).toHaveAttribute('name', 'testField')
  })

  it('should display placeholder text', () => {
    render(
      <TextInput
        ariaLabel="placeholderInput"
        placeholder="Enter text here"
      />
    )
    const inputNode = screen.getByLabelText('placeholderInput')
    expect(inputNode).toHaveAttribute('placeholder', 'Enter text here')
  })

  it('should have id attribute when provided', () => {
    render(
      <TextInput
        id="uniqueInputId"
        ariaLabel="idInput"
      />
    )
    const inputNode = screen.getByLabelText('idInput')
    expect(inputNode).toHaveAttribute('id', 'uniqueInputId')
  })

  it('should show "Add to" message when allowNewEntry and no results', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        id="textInput"
        ariaLabel="newEntryMessage"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
        allowNewEntry={true}
        label="Category"
      />
    )
    const inputNode = screen.getByLabelText('newEntryMessage')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'NonExistent' } })
  })

  it('should handle selecting new entry when allowNewEntry is true', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        id="addNewEntry"
        ariaLabel="addNewInput"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
        allowNewEntry={true}
      />
    )
    const inputNode = screen.getByLabelText('addNewInput')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'BrandNew' } })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })
    fireKeyDown(inputNode, { key: 'Enter', keyCode: 13 })
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), {
      id: 'BrandNew',
      text: 'BrandNew',
    })
  })

  it('ada-functional: should have aria-expanded attribute in typeAhead mode', () => {
    render(
      <TextInput
        id="ariaInput"
        ariaLabel="ariaInput"
        textInputType="typeAhead"
        options={objResults}
      />
    )
    const inputNode = screen.getByLabelText('ariaInput')
    expect(inputNode).toHaveAttribute('aria-autocomplete', 'list')
    expect(inputNode).toHaveAttribute('aria-expanded', 'false')
    expect(inputNode).toHaveAttribute('aria-controls', 'ariaInput-listbox')
    expect(screen.getByRole('listbox', { hidden: true })).toHaveAttribute(
      'id',
      'ariaInput-listbox'
    )

    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    expect(inputNode).toHaveAttribute('aria-expanded', 'true')
  })

  it('ada-functional: should have aria-activedescendant in typeAhead mode', () => {
    render(
      <TextInput
        id="typeAheadInput"
        ariaLabel="typeAheadInput"
        textInputType="typeAhead"
        options={objResults}
      />
    )

    const inputNode = screen.getByLabelText('typeAheadInput')

    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireKeyDown(inputNode, { key: 'ArrowDown', keyCode: 40 })

    expect(inputNode).toHaveAttribute(
      'aria-activedescendant',
      'itemQty_typeAheadInput_0'
    )
  })

  it('should not show password toggle button when isMask is true', () => {
    render(
      <TextInput
        ariaLabel="maskedPasswordInput"
        type="password"
        isMask={true}
        value="password123"
      />
    )
    expect(screen.queryByLabelText('Show password')).not.toBeInTheDocument()
  })

  it('ada-functional: should set activeState to false when clear button is focused', () => {
    const clearInput = jest.fn()
    render(
      <TextInput
        ariaLabel="clearFocusInput"
        value="test value"
        showCloseBtn={true}
        clearInput={clearInput}
      />
    )
    const clearBtn = screen.getByLabelText('Clear search text')
    fireEvent.focus(clearBtn)
    expect(clearBtn).toBeInTheDocument()
  })

  it('ada-functional: should set activeState to false when search button is focused', () => {
    const onSearch = jest.fn()
    render(
      <TextInput
        ariaLabel="searchFocusInput"
        value="search term"
        showSearchBtn={true}
        onSearch={onSearch}
      />
    )
    const searchBtn = screen.getByLabelText('Search now')
    fireEvent.focus(searchBtn)
    expect(searchBtn).toBeInTheDocument()
  })

  it('functional: clears local value without a clearInput callback', () => {
    render(
      <TextInput
        ariaLabel="clearWithoutCallback"
        value="local value"
        showCloseBtn
      />
    )

    fireEvent.click(screen.getByLabelText('Clear search text'))

    expect(screen.getByLabelText('clearWithoutCallback')).toHaveValue('')
  })

  it('functional: ignores custom regex string values that do not match', () => {
    const onChange = jest.fn()
    render(
      <TextInput
        ariaLabel="customRegexNoMatch"
        type="custom"
        typeRegex="^[A-Z]{3}$"
        onChange={onChange}
      />
    )

    const inputNode = screen.getByLabelText('customRegexNoMatch')
    fireEvent.change(inputNode, { target: { value: 'ABCD' } })

    expect(inputNode).toHaveValue('')
    expect(onChange).toHaveBeenCalledWith(expect.anything(), 'ABCD')
  })

  it('functional: floors empty decimal blur when no value was entered', () => {
    render(
      <TextInput
        ariaLabel="emptyRoundedInput"
        type="number"
        isDecimal
        roundedValue
      />
    )

    const inputNode = screen.getByLabelText('emptyRoundedInput')
    fireEvent.blur(inputNode)

    expect(inputNode).toHaveValue(0)
  })

  it('ada-functional: prevents unsupported number keys', () => {
    render(
      <TextInput
        ariaLabel="numberKeyPrevention"
        type="number"
      />
    )

    const inputNode = screen.getByLabelText('numberKeyPrevention')
    ;['+', '-', 'e', 'E'].forEach((key) => {
      const event = new KeyboardEvent('keydown', {
        bubbles: true,
        cancelable: true,
        key,
      })
      act(() => {
        inputNode.dispatchEvent(event)
      })
      expect(event.defaultPrevented).toBe(true)
    })
  })

  it('functional: keeps duplicate multiple selections from being added twice', () => {
    const onSelect = jest.fn()
    render(
      <TextInput
        ariaLabel="duplicateMultiSelect"
        textInputType="typeAhead"
        options={objResults}
        onSelect={onSelect}
        multiple
      />
    )

    const inputNode = screen.getByLabelText('duplicateMultiSelect')
    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireEvent.click(screen.getByRole('option', { name: 'Paper' }))

    fireEvent.focus(inputNode)
    fireEvent.change(inputNode, { target: { value: 'Paper' } })
    fireEvent.click(screen.getByRole('option', { name: 'Paper' }))

    expect(screen.getAllByRole('button', { name: 'Remove Paper' })).toHaveLength(1)
    expect(onSelect).toHaveBeenLastCalledWith(expect.anything(), objResults[0])
  })
})

// Constants
const defaultProps = {
  label: 'Label',
  showCloseBtn: true,
}
