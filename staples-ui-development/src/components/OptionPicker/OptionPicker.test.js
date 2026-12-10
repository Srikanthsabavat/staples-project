/* eslint-disable no-unused-vars */
import { act, render, screen, fireEvent, waitFor } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { tokens } from '../../styles/tokens'
import { OptionPicker, OptionsListLabel } from './OptionPicker'

const OptionsList = [
  {
    optionsLabel: 'Option Select',
    type: 'deselected',
    toolTipText: 'Option select',
  },
  {
    optionsLabel: 'Option unavailable',
    type: 'selected',
    toolTipText: 'Option unavailable',
  },
  {
    optionsLabel: 'Option Error',
    type: 'error',
    toolTipText: 'Option error',
  },
  {
    optionsLabel: 'Option unavailable Strike',
    type: 'unavailable-strike',
    toolTipText: 'Option unavailable strike',
  },
  {
    optionsLabel: 'Option unavailable Strike Selected',
    type: 'unavailable-strike-selected',
    toolTipText: 'Option unavailable strike selected',
  },
  {
    optionsLabel: 'Option disabled',
    type: 'disabled',
    toolTipText: 'Option disabled',
  },
  {
    optionsLabel: 'Option Deselected',
    type: 'deselected',
    toolTipText: 'Option deselected',
  },
]

describe('OptionPicker', () => {
  const { getByText, getByRole } = screen
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(<OptionPicker {...defaultProps} />)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: OptionPicker', async () => {
    const { container } = render(<OptionPicker {...defaultProps} />)

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('style: retains customCSS padding overrides after the list reset', () => {
    render(<OptionPicker
      {...defaultProps}
      customCSS="padding: 12px;"
    />)
    expect(screen.getByRole('radiogroup')).toHaveStyle('padding: 12px')
  })

  it('ada-functional: uses existing titles without requiring new props', () => {
    const { rerender } = render(
      <>
        <OptionPicker.OptionPickerTitle>Size</OptionPicker.OptionPickerTitle>
        <OptionPicker>
          <OptionPicker.OptionsListItem><OptionsListLabel label="Small" /></OptionPicker.OptionsListItem>
        </OptionPicker>
        <OptionPicker.OptionPickerTitle>Color</OptionPicker.OptionPickerTitle>
        <OptionPicker>
          <OptionPicker.OptionsListItem><OptionsListLabel label="Blue" /></OptionPicker.OptionsListItem>
        </OptionPicker>
      </>
    )
    const size = screen.getByRole('radiogroup', { name: 'Size' })
    const color = screen.getByRole('radiogroup', { name: 'Color' })
    expect(size.tagName).toBe('UL')
    expect(screen.getByRole('radio', { name: 'Small' }).tagName).toBe('LI')
    expect(size.getAttribute('aria-labelledby')).not.toBe(color.getAttribute('aria-labelledby'))
    rerender(
      <OptionPicker>
        <OptionPicker.OptionPickerTitle>Protection plan</OptionPicker.OptionPickerTitle>
        <OptionPicker.OptionsListItem><OptionsListLabel label="Two years" /></OptionPicker.OptionsListItem>
      </OptionPicker>
    )
    const group = screen.getByRole('radiogroup', { name: 'Protection plan' })
    expect(document.getElementById(group.getAttribute('aria-labelledby')).tagName).toBe('LI')
  })

  it('ada-functional: explicit names override automatic titles without naming unrelated groups', () => {
    const { rerender } = render(
      <>
        <OptionPicker.OptionPickerTitle>Size</OptionPicker.OptionPickerTitle>
        <OptionPicker ariaLabel="Choose a size">
          <OptionPicker.OptionsListItem><OptionsListLabel label="Small" /></OptionPicker.OptionsListItem>
        </OptionPicker>
        <div>Other content</div>
        <OptionPicker><OptionPicker.OptionsListItem><OptionsListLabel label="Blue" /></OptionPicker.OptionsListItem></OptionPicker>
      </>
    )
    expect(screen.getByRole('radiogroup', { name: 'Choose a size' })).not.toHaveAttribute('aria-labelledby')
    expect(screen.getByRole('radiogroup', { name: 'Options' })).toBeInTheDocument()
    rerender(<OptionPicker><OptionPicker.OptionsListItem><OptionsListLabel label="Small" /></OptionPicker.OptionsListItem></OptionPicker>)
    expect(screen.getByRole('radiogroup', { name: 'Options' })).not.toHaveAttribute('aria-labelledby')
  })

  it('axe-core: OptionPicker with multiple error selections and a group error', async () => {
    const { container } = render(
      <>
        <OptionPicker
          ariaLabel="Size"
          defaultActiveOption={0}
        >
          <OptionPicker.OptionsListItem errorMsg="This size is unavailable. Choose a different size.">
            <OptionsListLabel
              type="error"
              label="Large"
            />
          </OptionPicker.OptionsListItem>
        </OptionPicker>
        <OptionPicker
          ariaLabel="Color"
          errorMsg="Choose a color before continuing."
        >
          <OptionPicker.OptionsListItem>
            <OptionsListLabel label="Blue" />
          </OptionPicker.OptionsListItem>
        </OptionPicker>
      </>
    )
    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('ada-functional: keeps option and error IDs unique across picker instances', () => {
    const { container, rerender } = render(<ErrorPickers />)
    const radios = screen.getAllByRole('radio')
    const descriptionIds = radios.map((radio) => radio.getAttribute('aria-describedby'))
    const ids = Array.from(container.querySelectorAll('[id]'), (element) => element.id)
    expect(new Set(ids).size).toBe(ids.length)
    radios.forEach((radio, index) => {
      expect(radio.closest('[role="radiogroup"]')).toContainElement(document.getElementById(descriptionIds[index]))
    })
    expect(radios[0]).toHaveAccessibleDescription('Choose a smaller size.')
    expect(radios[1]).toHaveAccessibleDescription('Choose a different color.')
    rerender(<ErrorPickers />)
    expect(screen.getAllByRole('radio').map((radio) => radio.getAttribute('aria-describedby'))).toEqual(descriptionIds)
  })

  it('ada-functional: marks only an invalid selection as invalid and clears error descriptions', () => {
    const renderPicker = (type) => (
      <>
        <span id="size-title">Size</span>
        <span id="size-help">Choose your size.</span>
        <OptionPicker
          ariaLabelledBy="size-title"
          ariaDescribedBy="size-help"
        >
          <OptionPicker.OptionsListItem
            ariaDescribedBy="size-help"
            errorMsg="Large is unavailable."
          >
            <OptionsListLabel
              type={type}
              label="Large"
            />
          </OptionPicker.OptionsListItem>
          <OptionPicker.OptionsListItem index={1}>
            <OptionsListLabel label="Small" />
          </OptionPicker.OptionsListItem>
        </OptionPicker>
      </>
    )
    const { rerender } = render(renderPicker('error'))
    const group = screen.getByRole('radiogroup', { name: 'Size' })
    const large = screen.getByRole('radio', { name: 'Large' })
    expect(group).not.toHaveAttribute('aria-invalid')
    expect(group).toHaveAccessibleDescription('Choose your size.')
    expect(large).toHaveAccessibleDescription('Choose your size. Large is unavailable.')
    expect(large).not.toHaveAttribute('aria-invalid')
    fireEvent.click(large)
    expect(group).toHaveAttribute('aria-invalid', 'true')
    expect(group).toHaveAccessibleDescription('Choose your size. Large is unavailable.')
    fireEvent.click(screen.getByRole('radio', { name: 'Small' }))
    expect(group).not.toHaveAttribute('aria-invalid')
    fireEvent.click(large)
    rerender(renderPicker('deselected'))
    expect(group).not.toHaveAttribute('aria-invalid')
    expect(large).toHaveAccessibleDescription('Choose your size.')
    expect(screen.queryByText('Large is unavailable.')).not.toBeInTheDocument()
  })

  it('ada-functional: exposes and clears explicit group validation errors', () => {
    const { rerender } = render(<OptionPicker
      ariaLabel="Size"
      errorMsg="Choose a size."
    ><OptionPicker.OptionsListItem><OptionsListLabel label="Small" /></OptionPicker.OptionsListItem></OptionPicker>)
    const group = screen.getByRole('radiogroup', { name: 'Size' })
    expect(group).toHaveAttribute('aria-invalid', 'true')
    expect(group).toHaveAccessibleDescription('Choose a size.')
    expect(screen.getByRole('alert')).toHaveTextContent('Choose a size.')
    rerender(<OptionPicker ariaLabel="Size"><OptionPicker.OptionsListItem><OptionsListLabel label="Small" /></OptionPicker.OptionsListItem></OptionPicker>)
    expect(group).not.toHaveAttribute('aria-invalid')
    expect(group).not.toHaveAttribute('aria-describedby')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it.each([{ key: ' ' }, { key: 'Spacebar' }, { key: 'Unidentified', keyCode: 32, which: 32 }])('ada-functional: activates with Space events without scrolling the page (%j)', (event) => {
    const callback = jest.fn()
    render(<OptionPicker
      {...defaultProps}
      onClickHandler={callback}
    />)
    const radio = screen.getByRole('radio')
    expect(fireEvent.keyDown(radio, { ...event, cancelable: true })).toBe(false)
    expect(callback).toHaveBeenCalledTimes(1)
    expect(radio).toHaveAttribute('aria-checked', 'true')
  })

  it('accepts and triggers onClickHandler', () => {
    const callback = jest.fn()
    render(
      <OptionPicker
        {...defaultProps}
        onClickHandler={callback}
        data-testid={defaultProps.testId}
      />
    )
    const button = getByRole('radio')
    fireEvent.click(button)
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it.each([
    undefined,
    'selected',
    'deselected',
    'error',
    'unavailable',
    'unavailable-strike',
    'unavailable-strike-selected',
  ])('ada-functional: keeps visual selection and checked state in sync for type %s', (type) => {
    const ref = React.createRef()
    const callback = jest.fn()
    render(
      <OptionPicker
        ref={ref}
        defaultActiveOption={0}
        onClickHandler={callback}
      >
        <OptionPicker.OptionsListItem index={0}>
          <OptionsListLabel
            type={type}
            label="First"
          />
        </OptionPicker.OptionsListItem>
        <OptionPicker.OptionsListItem index={1}>
          <OptionsListLabel
            type="deselected"
            label="Second"
          />
        </OptionPicker.OptionsListItem>
      </OptionPicker>
    )
    const first = screen.getByRole('radio', { name: 'First' })
    const second = screen.getByRole('radio', { name: 'Second' })
    const firstLabel = screen.getByText('First')
    const secondLabel = screen.getByText('Second')
    const isStrike = type?.startsWith('unavailable-strike')
    const selectedColor = type === 'error' || isStrike ? tokens.color_red_600 : tokens.color_blue_500

    expect(first).toHaveAttribute('aria-checked', 'true')
    expect(firstLabel).toHaveStyle(`border: 2px solid ${selectedColor}`)
    expect(secondLabel).toHaveStyle('border-width: 1px')

    fireEvent.click(second)
    expect(callback).toHaveBeenLastCalledWith(1)
    expect(first).toHaveAttribute('aria-checked', 'false')
    expect(firstLabel).not.toHaveClass(isStrike ? 'unavailable-strike-selected' : 'selected')
    if (!isStrike) expect(firstLabel).toHaveStyle('border-width: 1px')
    expect(second).toHaveAttribute('aria-checked', 'true')
    expect(secondLabel).toHaveStyle(`border: 2px solid ${tokens.color_blue_500}`)

    fireEvent.keyDown(second, { key: 'ArrowLeft' })
    expect(callback).toHaveBeenLastCalledWith(0)
    expect(first).toHaveAttribute('aria-checked', 'true')
    expect(firstLabel).toHaveStyle(`border: 2px solid ${selectedColor}`)
    expect(secondLabel).toHaveStyle('border-width: 1px')

    act(() => ref.current.setActiveOption(1))
    expect(callback).toHaveBeenCalledTimes(2)
    expect(first).toHaveAttribute('aria-checked', 'false')
    expect(firstLabel).not.toHaveClass(isStrike ? 'unavailable-strike-selected' : 'selected')
    if (!isStrike) expect(firstLabel).toHaveStyle('border-width: 1px')
    expect(second).toHaveAttribute('aria-checked', 'true')

    if (isStrike) {
      expect(firstLabel.firstElementChild).toBeInTheDocument()
    } else if (type === 'unavailable') {
      expect(firstLabel).toHaveStyle(`background: ${tokens.color_gray_200}`)
    }
  })

  it('ada-functional: triggers onClickHandler on enter key press', () => {
    const callback = jest.fn()
    render(
      <OptionPicker
        {...defaultProps}
        onClickHandler={callback}
        data-testid={defaultProps.testId}
      />
    )
    const button = getByRole('radio')
    fireEvent.keyDown(button, { key: 'Enter', keyCode: 13 })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('Render option picker title', () => {
    render(<OptionPicker {...defaultProps} />)
    expect(getByText('OptionPicker without Tooltips')).toBeInTheDocument()
  })

  // it('setActiveOption passed from ref change the option position without calling the onClick.', () => {
  //   const ref = React.createRef()
  //   render(<OptionPicker ref={ref} {...optionPickerProps} />)

  //   const element = screen.getByText('Option Deselected');

  //   fireEvent.mouseOver(element);
  //   expect(element).toHaveStyle(`border: 1px solid #086dd2`);
  //   fireEvent.mouseOut(element);
  //   /*
  //   expect(getByText('Option Deselected')).toHaveStyle(
  //     'border: 1px solid #969696'
  //   )
  //     */
  //   act(() => ref.current.setActiveOption(6))
  //   expect(getByText('Option Deselected')).toHaveStyle(
  //     'border: 2px solid #086dd2'
  //   )
  // })
  it('Render option picker with variant prop', () => {
    render(<OptionPicker
      {...defaultProps}
      variant="vertical"
    />)
    expect(getByRole('radiogroup')).toHaveStyle('flex-direction: column')
  })
  it('Render option picker with size', () => {
    render(<OptionPicker
      {...defaultProps}
      size="lg"
    />)
    expect(getByText('Option label')).toHaveStyle('padding: 16px')
  })

  it('ada-functional: moves focus across enabled items and skips disabled options', async () => {
    const callback = jest.fn()
    render(
      <OptionPicker
        {...optionPickerProps}
        onClickHandler={callback}
        defaultActiveOption={-1}
      />
    )

    await waitFor(() => expect(screen.getByText('Option Select').closest('[role="radio"]')).toHaveAttribute('tabindex', '0'))

    const options = screen.getAllByRole('radio')
    const firstOption = options[0]
    const disabledOption = options[5]

    fireEvent.keyDown(firstOption, { key: 'ArrowLeft', keyCode: 37 })
    expect(callback).toHaveBeenCalledWith(6)
    expect(options[6]).toHaveFocus()

    fireEvent.keyDown(options[6], { key: 'ArrowDown', keyCode: 40 })
    expect(callback).toHaveBeenCalledWith(0)
    expect(firstOption).toHaveFocus()

    fireEvent.keyDown(disabledOption, { key: 'Enter', keyCode: 13 })
    fireEvent.click(disabledOption)
    expect(callback).not.toHaveBeenCalledWith(5)
  })

  it('functional: supports imperative active option updates and described-by metadata', async () => {
    const ref = React.createRef()
    const { rerender } = render(
      <OptionPicker
        ref={ref}
        onClickHandler={jest.fn()}
      >
        <OptionPicker.OptionsListItem
          ariaDescribedBy="option-help"
          index={2}
        >
          <OptionPicker.OptionsListLabel
            alignItem="end"
            label="Fallback label"
            type="deselected"
          />
        </OptionPicker.OptionsListItem>
      </OptionPicker>
    )

    expect(screen.getByText('Fallback label')).toBeInTheDocument()
    expect(screen.getByRole('radio')).toHaveAttribute('aria-describedby', 'option-help')

    act(() => {
      ref.current.setActiveOption(2)
    })
    await waitFor(() => expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'true'))

    rerender(
      <OptionPicker
        ref={ref}
        onClickHandler={jest.fn()}
      >
        <OptionPicker.OptionsListItem
          ariaDescribedBy="option-help"
          index={2}
        >
          <OptionPicker.OptionsListLabel
            alignItem="end"
            label="Fallback label"
            type="disabled"
          />
        </OptionPicker.OptionsListItem>
      </OptionPicker>
    )

    await waitFor(() => expect(screen.getByRole('radio')).toHaveAttribute('aria-disabled', 'true'))
    expect(screen.getByRole('radio')).toHaveAttribute('aria-checked', 'false')
    expect(screen.getByText('Fallback label')).not.toHaveClass('selected')
  })
})

const ErrorPickers = () => (
  <>
    <OptionPicker ariaLabel="Size">
      <OptionPicker.OptionsListItem errorMsg="Choose a smaller size.">
        <OptionsListLabel
          type="error"
          label="Large"
        />
      </OptionPicker.OptionsListItem>
    </OptionPicker>
    <OptionPicker ariaLabel="Color">
      <OptionPicker.OptionsListItem errorMsg="Choose a different color.">
        <OptionsListLabel
          type="error"
          label="Blue"
        />
      </OptionPicker.OptionsListItem>
    </OptionPicker>
  </>
)

// Constants
const defaultProps = {
  testId: 'testOption',
  children: (
    <>
      <OptionPicker.OptionPickerTitle ariaLabel="OptionPicker without Tooltips">
        OptionPicker without Tooltips
      </OptionPicker.OptionPickerTitle>
      <OptionPicker.OptionsListItem index={1}>
        <OptionsListLabel type={'selected'}>Option label</OptionsListLabel>
      </OptionPicker.OptionsListItem>
    </>
  ),
}

const optionPickerProps = {
  testId: 'testOptionId',
  children: (
    <>
      <OptionPicker.OptionPickerTitle ariaLabel="OptionPicker without Tooltips">
        OptionPicker without Tooltips
      </OptionPicker.OptionPickerTitle>
      {OptionsList.map((el, index) => (
        <OptionPicker.OptionsListItem
          index={index}
          key={index}
        >
          <OptionPicker.OptionsListLabel
            type={el.type}
            label={el.optionsLabel}
          >
            {el.optionsLabel}
          </OptionPicker.OptionsListLabel>
        </OptionPicker.OptionsListItem>
      ))}
    </>
  ),
}
