import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { SubSearch } from './SubSearch'

describe('SubSearch', () => {
  beforeEach(() => {})

  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<SubSearch {...defaultProps} />)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: SubSearch', async () => {
    const { container } = render(
      <SubSearch
        {...defaultProps}
        ariaLabel="Search products"
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: subsearch input focus styling', () => {
    render(<SubSearch data-testid={defaultProps.testId} />)
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    const textbox = screen.getByLabelText('inputBoxWrapper')
    expect(textbox).toHaveStyle('border: 2px solid #086DD2')
  })

  it('if we pass resetInput as true, it should reset input value', () => {
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        resetInput={defaultProps.resetInput}
      />,
      global.container
    )
    expect(screen.getByRole('combobox').value).toEqual('')
  })

  it('if inputType number for subsearch it will accept only number', () => {
    render(<SubSearch
      data-testid={defaultProps.testId}
      inputType="number"
    />)
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 20 } })
    expect(input.value).toBe('20')
    fireEvent.change(input, { target: { value: 'abc' } })
    expect(input.value).toBe('')
    fireEvent.keyDown(input, { key: '+' })
    expect(input.value).toBe('')
  })

  it('if we send autoResult it should trigger dropdown list', () => {
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={defaultProps.autoResults}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.keyDown(input, { key: '+' })
    fireEvent.change(input, { target: { value: 'a' } })
    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(screen.getByRole('listbox').childElementCount).toBe(8)
  })

  it('when we click on dropdown list element it should set value to input', () => {
    const onSelect = jest.fn()
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={defaultProps.autoResults}
        onSelect={onSelect}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Pap' } })
    const firstEle = screen.getByRole('option', { name: 'Paper' })
    fireEvent.click(firstEle)
    expect(input.value).toBe('Paper')
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), 'Paper')
  })

  it('functional: selecting an object result by click calls onSelect with that object', () => {
    const onSelect = jest.fn()
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={objectResultsJson}
        onSelect={onSelect}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Pap' } })
    fireEvent.click(screen.getByRole('option', { name: 'Paper' }))
    expect(input.value).toBe('Paper')
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), objectResultsJson[0])
  })

  it('ada-functional: pressing Enter on a highlighted dropdown result selects it', () => {
    const onSearch = jest.fn()
    const onSelect = jest.fn()
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={defaultProps.autoResults}
        onSearch={onSearch}
        onSelect={onSelect}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Pap' } })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(input.value).toBe('Paper')
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), 'Paper')
    expect(onSearch).not.toHaveBeenCalled()
  })

  it('ada-functional: pressing Enter on a highlighted object result selects it', () => {
    const onSearch = jest.fn()
    const onSelect = jest.fn()
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={objectResultsJson}
        onSearch={onSearch}
        onSelect={onSelect}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Pap' } })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(input.value).toBe('Paper')
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), objectResultsJson[0])
    expect(onSearch).not.toHaveBeenCalled()
  })

  it('ada-functional: pressing Enter without a highlighted dropdown result searches typed text', () => {
    const onSearch = jest.fn()
    const onSelect = jest.fn()
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={defaultProps.autoResults}
        onSearch={onSearch}
        onSelect={onSelect}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Pap' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onSearch).toHaveBeenCalledWith(expect.anything(), 'Pap')
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('ada-functional: pressing Tab from a highlighted dropdown result does not select it', () => {
    const onSelect = jest.fn()
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={defaultProps.autoResults}
        onSelect={onSelect}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Pap' } })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'Tab' })
    expect(input).toHaveAttribute('aria-expanded', 'false')
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('ada-functional: pressing Escape closes the dropdown without clearing typed text', () => {
    const onSelect = jest.fn()
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={defaultProps.autoResults}
        onSelect={onSelect}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Pap' } })
    expect(input).toHaveAttribute('aria-expanded', 'true')
    fireEvent.keyDown(input, { key: 'Escape' })
    expect(input).toHaveAttribute('aria-expanded', 'false')
    expect(input.value).toBe('Pap')
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('ada-functional: does not expand an empty dropdown result list', () => {
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={[]}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'Paper' } })
    expect(input).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it("when we click on clear button it will set as '' value to input input", () => {
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        inputType={defaultProps.inputType}
        autoResults={defaultProps.autoResults}
      />
    )
    const input = screen.getByRole('combobox')
    fireEvent.change(input, { target: { value: 'a' } })
    const clearBtn = screen.getByLabelText('Clear search text')
    fireEvent.blur(input)
    expect(input.value).toBe('a')
    fireEvent.click(clearBtn)
    expect(input.value).toBe('')
  })

  it('search button on click callback method should call', () => {
    const callback = jest.fn()
    render(
      <SubSearch
        data-testid={defaultProps.testId}
        searchVal="Test"
        inputType={defaultProps.inputType}
        autoResults={defaultProps.autoResults}
        onSearch={callback}
      />
    )
    const searchBtn = screen.getByLabelText('Search now')
    fireEvent.click(searchBtn)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })
})

// Constants
const resultsJson = [
  'Paper',
  'Paper & Stationery',
  'Copy paper',
  'Hamermill Bundle',
  'Filler Paper',
  'Copy paper',
  'Hamermill Bundle',
  'Filler Paper',
]

const objectResultsJson = [
  {
    text: 'Paper',
    id: '1098278',
  },
  {
    text: 'Paper & Stationery',
    id: '9382092',
  },
  {
    text: 'Copy paper',
    id: '839202',
  },
]

const defaultProps = {
  maxLength: 20,
  resetInput: true,
  id: 'subSearchInput',
  searchValOnload: '',
  inputType: 'text',
  autoResults: resultsJson,
  testId: 'subSearchInput',
}
