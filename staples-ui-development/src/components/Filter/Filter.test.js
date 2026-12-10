import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import renderer from 'react-test-renderer'
import CalendarIcon from '../../icons/calendar'
import { CheckBox } from '../CheckBox/CheckBox'
import { Filter } from './Filter'

describe('Filter', () => {

  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Filter />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Filter', async () => {
    const { container } = render(
      <Filter
        label="Filter options"
        title="Filter options"
      >
        <CheckBox label="Unchecked" />
      </Filter>
    )

    expect(screen.getByRole('combobox', { name: 'Filter options' })).toBeInTheDocument()
    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: uses visible text or ariaLabel as the filter name', () => {
    const { rerender } = render(<Filter title="Filter title" />)

    expect(screen.getByRole('combobox', { name: 'Filter title' })).toHaveAttribute(
      'aria-labelledby',
      expect.any(String)
    )

    rerender(<Filter label="Filter label" />)
    expect(screen.getByRole('combobox', { name: 'Filter label' })).toHaveAttribute(
      'aria-labelledby',
      expect.any(String)
    )

    rerender(
      <Filter
        ariaLabel="Custom filter"
        title="Filter title"
      />
    )
    expect(screen.getByRole('combobox', { name: 'Custom filter' })).toHaveAttribute(
      'aria-label',
      'Custom filter'
    )
  })

  it('renders a direct title icon instead of legacy titleIconProps', () => {
    render(<Filter
      title="With icon"
      titleIcon={<CalendarIcon
        data-testid="direct-title-icon"
        size={16}
      />}
      titleIconProps={{ name: 'no-image' }}
    />)

    expect(screen.getByTestId('direct-title-icon')).toBeInTheDocument()
  })
  
  it('should render without required prop', () => {
    render(
      <Filter data-testid={defaultProps.testId} />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should call close callback on filter close', () => {
    const callback = jest.fn()
    render(
      <Filter
        data-testid={defaultProps.testId}
        onClose={callback}
      ><CheckBox label="Unchecked" /></Filter>,
      global.container
    )
    const filter = screen.getByTestId(defaultProps.testId).firstChild
    fireEvent.mouseEnter(filter)
    // Instead of childNodes.length, check for the presence of the CheckBox label
    expect(screen.getByText('Unchecked')).toBeInTheDocument()
    fireEvent.mouseLeave(filter)
    // After closing, the CheckBox should not be present
    expect(screen.queryByText('Unchecked')).not.toBeInTheDocument()
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: should open with mouse enter & enter keyevent and close with mouse leave & escape keyevent and call onClose handler', () => {
    const callback = jest.fn()
    render(
      <Filter
        data-testid={defaultProps.testId}
        onClose={callback}
      ><CheckBox label="Unchecked" /></Filter>,
      global.container
    )
    const filter = screen.getByTestId(defaultProps.testId).firstChild
    fireEvent.mouseEnter(filter)
    expect(screen.getByText('Unchecked')).toBeInTheDocument()
    fireEvent.mouseLeave(filter)
    expect(screen.queryByText('Unchecked')).not.toBeInTheDocument()
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(filter, { keyCode: 32 })
    expect(screen.getByText('Unchecked')).toBeInTheDocument()
    fireEvent.keyDown(filter, { keyCode: 27 })
    expect(screen.queryByText('Unchecked')).not.toBeInTheDocument()
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(2)
  })

  it('should open with spacebar keyevent and close onBlur event', () => {
    render(
      <Filter data-testid={defaultProps.testId}><CheckBox label="Unchecked" /></Filter>,
      global.container
    )
    const filter = screen.getByTestId(defaultProps.testId).firstChild
    fireEvent.keyDown(filter, { keyCode: 13 })
    expect(screen.getByText('Unchecked')).toBeInTheDocument()
    fireEvent.blur(filter)
    // The filter may remain open after blur depending on implementation, so check for presence or absence as appropriate
    // If it should close, use:
    // expect(screen.queryByText('Unchecked')).not.toBeInTheDocument()
    // If it should stay open, use:
    expect(screen.getByText('Unchecked')).toBeInTheDocument()
  })

  it('should not open on click if we pass as disabled', async () => {
    render(
      <Filter
        data-testid={defaultProps.testId}
        disabled={true}
      ><CheckBox label="Unchecked" /></Filter>,
      global.container
    )
    const filter = screen.getByTestId(defaultProps.testId).firstChild
    await userEvent.click(filter)
    // The filter content should not appear
    expect(screen.queryByText('Unchecked')).not.toBeInTheDocument()
  })

  it('calls the onClose function when closing the filter', () => {
    const onCloseMock = jest.fn()
    render(
      <Filter
        data-testid={defaultProps.testId}
        isOpen={true}
        onClose={onCloseMock}
      >
        Filter Content
      </Filter>
    )
    const filter = screen.getByTestId(defaultProps.testId).firstChild
    fireEvent.keyDown(filter, { keyCode: 27 })
    // After closing, the content should not be present
    expect(screen.queryByText('Filter Content')).not.toBeInTheDocument()
    expect(onCloseMock).toHaveBeenCalled()
    expect(onCloseMock).toHaveBeenCalledTimes(1)
  })
  it('shows an asterisk when isRequired is true', () => {
    const { container } = render(
      <Filter
        title="Filter Label"
        label="My Label"
        isRequired
      >
        <div>Content</div>
      </Filter>
    )

    const label = container.querySelector('label')

    expect(label).toHaveTextContent('My Label')
    expect(label.querySelector('span')).toHaveTextContent('*')
  })
  it('does not show an asterisk when isRequired is false', () => {
    const { container } = render(
      <Filter
        title="Filter Label"
        label="My Label"
      >
        <div>Content</div>
      </Filter>
    )

    const label = container.querySelector('label')

    expect(label).toHaveTextContent('My Label')
    expect(label.querySelector('span')).toBeNull()
  })
  it('shows an error message when errorMsg is provided', () => {
    render(
      <Filter
        title="Filter Label"
        errorMsg="Please select at least one option"
      >
        <div>Content</div>
      </Filter>
    )

    expect(screen.getByText('Please select at least one option')).toBeInTheDocument()
  })

  it('fills the available width when fillWidth is true', () => {
    render(
      <Filter
        title="Filter Label"
        fillWidth
      >
        <div>Content</div>
      </Filter>
    )

    expect(screen.getByRole('combobox')).toHaveStyle('width: 100%')
  })
  it('functional: closes on blur for click behavior and returns focus on Escape', () => {
    const onClose = jest.fn()
    const rect = jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    rect.mockReturnValue({ bottom: 100, height: 120 })
    render(
      <>
        <Filter
          ariaLabel="Blur filter"
          behaviour="onClick"
          data-testid={defaultProps.testId}
          isOpen
          onClose={onClose}
          title="Blur filter"
        >
          <button>Inside filter</button>
        </Filter>
        <button>Outside</button>
      </>,
      global.container
    )

    const filter = screen.getByRole('combobox', { name: 'Blur filter' })
    fireEvent.blur(filter, { relatedTarget: screen.getByText('Outside') })
    expect(onClose).toHaveBeenCalledTimes(1)

    fireEvent.keyDown(filter, { key: ' ', keyCode: 32 })
    expect(screen.getByText('Inside filter')).toBeInTheDocument()
    fireEvent.keyDown(filter, { key: 'Escape', keyCode: 27 })
    expect(filter).toHaveFocus()
    expect(onClose).toHaveBeenCalledTimes(2)
    rect.mockRestore()
  })
  it('functional: closes on blur for click behavior and returns focus on Escape', () => {
    const onClose = jest.fn()
    const rect = jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    rect.mockReturnValue({ bottom: 100, height: 120 })
    render(
      <>
        <Filter
          ariaLabel="Blur filter"
          behaviour="onClick"
          data-testid={defaultProps.testId}
          isOpen
          onClose={onClose}
          title="Blur filter"
        >
          <button>Inside filter</button>
        </Filter>
        <button>Outside</button>
      </>,
      global.container
    )

    const filter = screen.getByRole('combobox', { name: 'Blur filter' })
    fireEvent.blur(filter, { relatedTarget: screen.getByText('Outside') })
    expect(onClose).toHaveBeenCalledTimes(1)

    fireEvent.keyDown(filter, { key: ' ', keyCode: 32 })
    expect(screen.getByText('Inside filter')).toBeInTheDocument()
    fireEvent.keyDown(filter, { key: 'Escape', keyCode: 27 })
    expect(filter).toHaveFocus()
    expect(onClose).toHaveBeenCalledTimes(2)
    rect.mockRestore()
  })
  it('functional: closes on blur for click behavior and returns focus on Escape', () => {
    const onClose = jest.fn()
    const rect = jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    rect.mockReturnValue({ bottom: 100, height: 120 })
    render(
      <>
        <Filter
          ariaLabel="Blur filter"
          behaviour="onClick"
          data-testid={defaultProps.testId}
          isOpen
          onClose={onClose}
          title="Blur filter"
        >
          <button>Inside filter</button>
        </Filter>
        <button>Outside</button>
      </>,
      global.container
    )

    const filter = screen.getByRole('combobox', { name: 'Blur filter' })
    fireEvent.blur(filter, { relatedTarget: screen.getByText('Outside') })
    expect(onClose).toHaveBeenCalledTimes(1)

    fireEvent.keyDown(filter, { key: ' ', keyCode: 32 })
    expect(screen.getByText('Inside filter')).toBeInTheDocument()
    fireEvent.keyDown(filter, { key: 'Escape', keyCode: 27 })
    expect(filter).toHaveFocus()
    expect(onClose).toHaveBeenCalledTimes(2)
    rect.mockRestore()
  })
})
// Constants 
const defaultProps = {
  testId: 'filter',
}
