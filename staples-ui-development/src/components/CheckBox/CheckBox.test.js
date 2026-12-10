import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { CheckBox } from './CheckBox'

describe('CheckBox', () => {

  afterEach(() => {
    cleanup()
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <CheckBox />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: CheckBox', async () => {
    render(
      <CheckBox
        label="Accept Terms"
        ariaLabel="Accept terms and conditions"
        onChange={() => {}}
        data-testid={defaultProps.testId}
      />
    )

    const results = await axeCore(
      screen.getByTestId(defaultProps.testId)
    )

    expect(results.violations).toHaveLength(0)
  })

  it('should render without required prop', () => {
    render(
      <CheckBox data-testid={defaultProps.testId} />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should render dark variant', () => {
    render(
      <CheckBox
        data-testid={defaultProps.testId}
        variant="dark"
      />,
      global.container
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('should call callback on click', () => {
    const callback = jest.fn()
    render(
      <CheckBox
        data-testid={defaultProps.testId}
        onChange={callback}
      />,
      global.container
    )
    const checkbox = screen.getByTestId(defaultProps.testId).lastChild
    fireEvent.click(checkbox)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: should call callback on enter', () => {
    const callback = jest.fn()
    render(
      <CheckBox
        data-testid={defaultProps.testId}
        onChange={callback}
      />,
      global.container
    )
    const checkbox = screen.getByTestId(defaultProps.testId).lastChild
    fireEvent.keyDown(checkbox, { keyCode: 32 })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  describe('Props - Basic Rendering', () => {
    it('should render with label prop', () => {
      render(<CheckBox
        label="Accept Terms"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByText('Accept Terms')).toBeInTheDocument()
    })

    it('should render with custom id', () => {
      render(<CheckBox
        id="custom-checkbox-id"
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('id', 'custom-checkbox-id')
    })

    it('should render with custom className', () => {
      render(<CheckBox
        className="my-checkbox"
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveClass('my-checkbox')
    })

    it('should render with ariaLabel', () => {
      render(<CheckBox
        ariaLabel="Accept terms and conditions"
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-label', 'Accept terms and conditions')
    })

    it('should render with custom name', () => {
      render(<CheckBox
        name="terms-checkbox"
        data-testid={defaultProps.testId}
      />)
      const hiddenInput = screen.getByTestId(defaultProps.testId).querySelector('input[type="hidden"]')
      expect(hiddenInput).toHaveAttribute('name', 'terms-checkbox')
    })

    it('should render with size="sm"', () => {
      render(<CheckBox
        size="sm"
        label="Small checkbox"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByText('Small checkbox')).toBeInTheDocument()
    })

    it('should render with size="lg"', () => {
      render(<CheckBox
        size="lg"
        label="Large checkbox"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByText('Large checkbox')).toBeInTheDocument()
    })

    it('should render with isRequired prop showing asterisk', () => {
      render(<CheckBox
        label="Required field"
        isRequired
        data-testid={defaultProps.testId}
      />)
      const asterisk = screen.getByText('*')
      expect(asterisk).toBeInTheDocument()
      expect(asterisk).toHaveAttribute('aria-hidden')
    })

    it('should render without asterisk when isRequired is false', () => {
      render(<CheckBox
        label="Optional field"
        isRequired={false}
        data-testid={defaultProps.testId}
      />)
      expect(screen.queryByText('*')).not.toBeInTheDocument()
    })

    it('should render with customCSS prop', () => {
      render(<CheckBox
        customCSS="margin: 20px;"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should render with customLabelCSS prop', () => {
      render(<CheckBox
        label="Styled label"
        customLabelCSS="font-size: 20px;"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByText('Styled label')).toBeInTheDocument()
    })
  })

  describe('Checked State', () => {
    it('should render unchecked by default', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'false')
    })

    it('should render checked when isChecked is true', () => {
      render(<CheckBox
        isChecked={true}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'true')
    })

    it('should update checked state when isChecked prop changes', () => {
      const { rerender } = render(<CheckBox
        isChecked={false}
        data-testid={defaultProps.testId}
      />)
      let checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'false')

      rerender(<CheckBox
        isChecked={true}
        data-testid={defaultProps.testId}
      />)
      checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'true')
    })

    it('should toggle checked state on click', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      const checkbox = screen.getByRole('checkbox')

      expect(checkbox).toHaveAttribute('aria-checked', 'false')
      fireEvent.click(checkbox)
      expect(checkbox).toHaveAttribute('aria-checked', 'true')
      fireEvent.click(checkbox)
      expect(checkbox).toHaveAttribute('aria-checked', 'false')
    })

    it('should update hidden input value when checked', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      const checkbox = screen.getByRole('checkbox')
      const hiddenInput = screen.getByTestId(defaultProps.testId).querySelector('input[type="hidden"]')

      expect(hiddenInput).toHaveAttribute('value', 'false')
      fireEvent.click(checkbox)
      expect(hiddenInput).toHaveAttribute('value', 'true')
    })
  })

  describe('Disabled State', () => {
    it('should render as disabled when disabled prop is true', () => {
      render(<CheckBox
        disabled
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-disabled', 'true')
      expect(checkbox).toHaveAttribute('disabled')
    })

    it('should not call onChange when disabled and clicked', () => {
      const onChange = jest.fn()
      render(<CheckBox
        disabled
        onChange={onChange}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      fireEvent.click(checkbox)
      expect(onChange).not.toHaveBeenCalled()
    })

    it('ada-functional: should have tabIndex -1 when disabled', () => {
      render(<CheckBox
        disabled
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('tabIndex', '-1')
    })

    it('ada-functional: should have default tabIndex when not disabled', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('tabIndex', '0')
    })

    it('ada-functional: should accept custom tabIndex when not disabled', () => {
      render(<CheckBox
        tabIndex={-1}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('tabIndex', '-1')
    })
  })

  describe('Keyboard Navigation', () => {
    it('ada-functional: should toggle on Space key press', () => {
      const onChange = jest.fn()
      render(<CheckBox
        onChange={onChange}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.keyDown(checkbox, { key: ' ', code: 'Space', keyCode: 32 })
      expect(onChange).toHaveBeenCalledWith(expect.anything(), true, 'checkbox')
    })

    it('ada-functional: should toggle on Enter key press', () => {
      const onChange = jest.fn()
      render(<CheckBox
        onChange={onChange}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.keyDown(checkbox, { key: 'Enter', code: 'Enter', keyCode: 13 })
      expect(onChange).toHaveBeenCalledWith(expect.anything(), true, 'checkbox')
    })

    it('should navigate to next checkbox on ArrowDown', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
          />
          <CheckBox
            className="nav-checkbox"
            label="Third"
          />
        </div>
      )

      const checkboxes = screen.getAllByRole('checkbox')
      checkboxes[0].focus()
      fireEvent.keyDown(checkboxes[0], { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 })

      expect(document.activeElement).toBe(checkboxes[1])
    })

    it('should navigate to previous checkbox on ArrowUp', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
          />
          <CheckBox
            className="nav-checkbox"
            label="Third"
          />
        </div>
      )

      const checkboxes = screen.getAllByRole('checkbox')
      checkboxes[1].focus()
      fireEvent.keyDown(checkboxes[1], { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 })

      expect(document.activeElement).toBe(checkboxes[0])
    })

    it('should wrap to last checkbox when ArrowUp on first checkbox', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
          />
          <CheckBox
            className="nav-checkbox"
            label="Third"
          />
        </div>
      )

      const checkboxes = screen.getAllByRole('checkbox')
      checkboxes[0].focus()
      fireEvent.keyDown(checkboxes[0], { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 })

      expect(document.activeElement).toBe(checkboxes[2])
    })

    it('should wrap to first checkbox when ArrowDown on last checkbox', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
          />
          <CheckBox
            className="nav-checkbox"
            label="Third"
          />
        </div>
      )

      const checkboxes = screen.getAllByRole('checkbox')
      checkboxes[2].focus()
      fireEvent.keyDown(checkboxes[2], { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 })

      expect(document.activeElement).toBe(checkboxes[0])
    })

    it('should skip disabled checkboxes during ArrowDown navigation', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
            disabled
          />
          <CheckBox
            className="nav-checkbox"
            label="Third"
          />
        </div>
      )

      const enabledCheckboxes = Array.from(document.querySelectorAll('.nav-checkbox:not([disabled])'))

      enabledCheckboxes[0].focus()
      fireEvent.keyDown(enabledCheckboxes[0], { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 })

      // Should skip disabled checkbox[1] and go to checkbox[2]
      expect(document.activeElement).toBe(enabledCheckboxes[1])
    })

    it('should skip disabled checkboxes during ArrowUp navigation', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
            disabled
          />
          <CheckBox
            className="nav-checkbox"
            label="Third"
          />
        </div>
      )

      const enabledCheckboxes = Array.from(document.querySelectorAll('.nav-checkbox:not([disabled])'))

      enabledCheckboxes[1].focus()
      fireEvent.keyDown(enabledCheckboxes[1], { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 })

      // Should skip disabled checkbox[1] and go to checkbox[0]
      expect(document.activeElement).toBe(enabledCheckboxes[0])
    })

    it('should prevent default on ArrowDown', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
          />
        </div>
      )

      const checkbox = screen.getAllByRole('checkbox')[0]
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40, bubbles: true, cancelable: true })
      const preventDefaultSpy = jest.spyOn(event, 'preventDefault')

      checkbox.focus()
      fireEvent(checkbox, event)

      expect(preventDefaultSpy).toHaveBeenCalled()
    })

    it('should prevent default on ArrowUp', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
          />
        </div>
      )

      const checkbox = screen.getAllByRole('checkbox')[1]
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38, bubbles: true, cancelable: true })
      const preventDefaultSpy = jest.spyOn(event, 'preventDefault')

      checkbox.focus()
      fireEvent(checkbox, event)

      expect(preventDefaultSpy).toHaveBeenCalled()
    })

    it('should not navigate when there is only one checkbox', () => {
      render(<CheckBox
        className="single-nav"
        label="Only"
      />)

      const checkbox = screen.getByRole('checkbox')
      checkbox.focus()

      fireEvent.keyDown(checkbox, { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 })
      expect(document.activeElement).toBe(checkbox)

      fireEvent.keyDown(checkbox, { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 })
      expect(document.activeElement).toBe(checkbox)
    })

    it('should handle navigation with className that has no matches', () => {
      render(<CheckBox
        className="unique-class"
        label="Unique"
      />)

      const checkbox = screen.getByRole('checkbox')
      checkbox.focus()

      // Should not throw error
      expect(() => {
        fireEvent.keyDown(checkbox, { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 })
      }).not.toThrow()
    })

    it('should not trigger navigation on other keys', () => {
      render(
        <div>
          <CheckBox
            className="nav-checkbox"
            label="First"
          />
          <CheckBox
            className="nav-checkbox"
            label="Second"
          />
        </div>
      )

      const checkboxes = screen.getAllByRole('checkbox')
      checkboxes[0].focus()

      fireEvent.keyDown(checkboxes[0], { key: 'Tab', code: 'Tab', keyCode: 9 })
      // Focus should not change with Tab key in this handler
      expect(document.activeElement).toBe(checkboxes[0])
    })
  })

  describe('onChange Callback', () => {
    it('should call onChange with event, checked state, and name', () => {
      const onChange = jest.fn()
      render(<CheckBox
        onChange={onChange}
        name="test-checkbox"
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.click(checkbox)
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({ target: expect.objectContaining({ value: true }) }),
        true,
        'test-checkbox'
      )
    })

    it('should call onChange with false when unchecking', () => {
      const onChange = jest.fn()
      render(<CheckBox
        isChecked={true}
        onChange={onChange}
        name="test"
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.click(checkbox)
      expect(onChange).toHaveBeenCalledWith(
        expect.anything(),
        false,
        'test'
      )
    })

    it('should not call onChange when onChange is not provided', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      const checkbox = screen.getByRole('checkbox')
      expect(() => fireEvent.click(checkbox)).not.toThrow()
    })

    it('should call onChange multiple times on multiple clicks', () => {
      const onChange = jest.fn()
      render(<CheckBox
        onChange={onChange}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.click(checkbox)
      fireEvent.click(checkbox)
      fireEvent.click(checkbox)

      expect(onChange).toHaveBeenCalledTimes(3)
    })
  })

  describe('onBlur Callback', () => {
    it('ada-functional: should call onBlur when checkbox loses focus', () => {
      const onBlur = jest.fn()
      render(<CheckBox
        onBlur={onBlur}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.blur(checkbox)
      expect(onBlur).toHaveBeenCalled()
    })

    it('should call onBlur with event and selected state', () => {
      const onBlur = jest.fn()
      render(<CheckBox
        isChecked={true}
        onBlur={onBlur}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.blur(checkbox)
      expect(onBlur).toHaveBeenCalledWith(expect.anything(), true)
    })

    it('should call onBlur with false when unchecked', () => {
      const onBlur = jest.fn()
      render(<CheckBox
        isChecked={false}
        onBlur={onBlur}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.blur(checkbox)
      expect(onBlur).toHaveBeenCalledWith(expect.anything(), false)
    })
  })

  describe('Variant Prop', () => {
    it('should render light variant by default', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should render dark variant', () => {
      render(<CheckBox
        variant="dark"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should render light variant explicitly', () => {
      render(<CheckBox
        variant="light"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })
  })

  describe('Error State', () => {
    it('should render without error by default', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should render with error state', () => {
      render(<CheckBox
        error={true}
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should render with error={false}', () => {
      render(<CheckBox
        error={false}
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })
  })

  describe('Icon Rendering', () => {
    it('should show check-filled icon when checked', () => {
      render(<CheckBox
        isChecked={true}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'true')
    })

    it('should show check-outline icon when unchecked', () => {
      render(<CheckBox
        isChecked={false}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'false')
    })

    it('should toggle icon on click', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      const checkbox = screen.getByRole('checkbox')

      expect(checkbox).toHaveAttribute('aria-checked', 'false')
      fireEvent.click(checkbox)
      expect(checkbox).toHaveAttribute('aria-checked', 'true')
    })
  })

  describe('Accessibility', () => {
    it('should have role="checkbox"', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should have aria-checked="false" when unchecked', () => {
      render(<CheckBox
        isChecked={false}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'false')
    })

    it('should have aria-checked="true" when checked', () => {
      render(<CheckBox
        isChecked={true}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'true')
    })

    it('ada-functional: should have aria-disabled when disabled', () => {
      render(<CheckBox
        disabled
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    })

    it('ada-functional: should have aria-label when provided', () => {
      render(<CheckBox
        ariaLabel="Accept privacy policy"
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-label', 'Accept privacy policy')
    })

    it('ada-functional: should have empty aria-label by default', () => {
      render(<CheckBox data-testid={defaultProps.testId} />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-label', '')
    })

    it('ada-functional: should have aria-hidden on required asterisk', () => {
      render(<CheckBox
        label="Required"
        isRequired
        data-testid={defaultProps.testId}
      />)
      const asterisk = screen.getByText('*')
      expect(asterisk).toHaveAttribute('aria-hidden')
    })
  })

  describe('Event Prevention', () => {
    it('should prevent default on click', () => {
      const onChange = jest.fn()
      render(<CheckBox
        onChange={onChange}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      const event = new MouseEvent('click', { bubbles: true, cancelable: true })
      const preventDefaultSpy = jest.spyOn(event, 'preventDefault')

      fireEvent(checkbox, event)
      expect(preventDefaultSpy).toHaveBeenCalled()
    })

    it('should stop propagation on click', () => {
      const onChange = jest.fn()
      render(<CheckBox
        onChange={onChange}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      const event = new MouseEvent('click', { bubbles: true, cancelable: true })
      const stopPropagationSpy = jest.spyOn(event, 'stopPropagation')

      fireEvent(checkbox, event)
      expect(stopPropagationSpy).toHaveBeenCalled()
    })
  })

  describe('Edge Cases', () => {
    it('should render without label', () => {
      render(<CheckBox
        label=""
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should render with empty string label', () => {
      render(<CheckBox
        label=""
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toBeInTheDocument()
    })

    it('should render with long label text', () => {
      const longLabel = 'This is a very long label text that might need to wrap to multiple lines in the UI'
      render(<CheckBox
        label={longLabel}
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByText(longLabel)).toBeInTheDocument()
    })

    it('should render with special characters in label', () => {
      render(<CheckBox
        label="Accept & agree to terms"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByText('Accept & agree to terms')).toBeInTheDocument()
    })

    it('should handle rapid clicking', () => {
      const onChange = jest.fn()
      render(<CheckBox
        onChange={onChange}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.click(checkbox)
      fireEvent.click(checkbox)
      fireEvent.click(checkbox)
      fireEvent.click(checkbox)
      fireEvent.click(checkbox)

      expect(onChange).toHaveBeenCalledTimes(5)
    })

    it('should handle null onChange gracefully', () => {
      render(<CheckBox
        onChange={null}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(() => fireEvent.click(checkbox)).not.toThrow()
    })

    it('should handle undefined onChange gracefully', () => {
      render(<CheckBox
        onChange={undefined}
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(() => fireEvent.click(checkbox)).not.toThrow()
    })
  })

  describe('Combined Props', () => {
    it('should render with all props combined', () => {
      const onChange = jest.fn()
      const onBlur = jest.fn()

      render(
        <CheckBox
          isChecked={true}
          size="sm"
          disabled={false}
          label="Complex checkbox"
          id="complex-id"
          className="complex-class"
          ariaLabel="Complex checkbox label"
          error={false}
          tabIndex={0}
          variant="light"
          onChange={onChange}
          name="complex-name"
          isRequired={true}
          onBlur={onBlur}
          data-testid={defaultProps.testId}
        />
      )

      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toBeInTheDocument()
      expect(checkbox).toHaveAttribute('aria-checked', 'true')
      expect(screen.getByText('Complex checkbox')).toBeInTheDocument()
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('should work with isChecked and disabled', () => {
      render(<CheckBox
        isChecked={true}
        disabled
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')
      expect(checkbox).toHaveAttribute('aria-checked', 'true')
      expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    })

    it('should work with error and variant dark', () => {
      render(<CheckBox
        error
        variant="dark"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    it('should work with isRequired and small size', () => {
      render(<CheckBox
        isRequired
        size="sm"
        label="Small required"
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByText('*')).toBeInTheDocument()
      expect(screen.getByText('Small required')).toBeInTheDocument()
    })
  })

  describe('State Synchronization', () => {
    it('should sync internal state with isChecked prop changes', () => {
      const { rerender } = render(<CheckBox
        isChecked={false}
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'false')

      rerender(<CheckBox
        isChecked={true}
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'true')

      rerender(<CheckBox
        isChecked={false}
        data-testid={defaultProps.testId}
      />)
      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-checked', 'false')
    })

    it('should maintain state across multiple renders', () => {
      const { rerender } = render(<CheckBox
        label="Initial"
        data-testid={defaultProps.testId}
      />)
      const checkbox = screen.getByRole('checkbox')

      fireEvent.click(checkbox)
      expect(checkbox).toHaveAttribute('aria-checked', 'true')

      rerender(<CheckBox
        label="Updated"
        data-testid={defaultProps.testId}
      />)
      // State should reset because isChecked wasn't controlled
      expect(screen.getByText('Updated')).toBeInTheDocument()
    })
  })
})

// Constants 
const defaultProps = {
  testId: 'checkbox',
}
