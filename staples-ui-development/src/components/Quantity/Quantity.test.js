import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { createRef, useState } from 'react'
import renderer from 'react-test-renderer'
import { Quantity } from './Quantity'

const { getByText, getByTitle, getByDisplayValue, getByRole } = screen

beforeAll(() => {
  window.HTMLElement.prototype.scrollIntoView = jest.fn()
})

describe('Quantity', () => {
  let user
  let userClick
  let userKeyboard
  let userType

  beforeEach(() => {
    user = userEvent.setup()
    userClick = async target => act(async () => {
      await user.click(target)
    })
    userKeyboard = async text => act(async () => {
      await user.keyboard(text)
    })
    userType = async (target, text) => act(async () => {
      await user.type(target, text)
    })
  })

  it('Quantity, matching snapshot', () => {
    const component = renderer.create(<Quantity id="quantity-snapshot"></Quantity>)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('functional: pricing icons accept direct elements and retain legacy string sizing', () => {
    const { container, rerender } = render(
      <Quantity
        showPricing
        maxValue={1}
        pricingGroup={[{ from: 1, icon: <svg
          width="22px"
          data-testid="pricing-icon"
        />, iconSize: 10 }]}
      />
    )
    expect(screen.getAllByTestId('pricing-icon')[0]).toHaveAttribute('width', '22px')
    rerender(
      <Quantity
        showPricing
        maxValue={1}
        pricingGroup={[{ from: 1, icon: 'account', iconSize: 10 }]}
      />
    )
    expect(screen.queryByTestId('pricing-icon')).not.toBeInTheDocument()
    expect(container.querySelector('svg[width="10px"]')).toBeInTheDocument()
  })

  it('axe-core: Quantity', async () => {
    const { container } = render(
      <Quantity
        id="quantity-axe-core"
        dropdownDirection={defaultProps.dropdownDirection}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('should render with required prop', () => {
    render(
      <Quantity
        id="quantity-required-prop"
        dropdownDirection={defaultProps.dropdownDirection}
      />
    )
  })

  it('has id and customCSS, if id prop extant', () => {
    const { container } = render(
      <Quantity
        id={defaultProps.testId}
        customCSS={defaultProps.customCSS}
      />
    )
    const ele = container.querySelector(`#${defaultProps.testId}`)
    expect(ele.getAttribute('id')).toBeTruthy()
    expect(ele).toHaveStyle(defaultProps.customCSS)
  })

  it('style: explicit dropdown direction updates override an auto-resolved position', async () => {
    const getBoundingClientRectMock = jest
      .spyOn(window.HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({
        bottom: 90,
        height: 30,
        left: 0,
        right: 100,
        top: 60,
        width: 100,
        x: 0,
        y: 60,
        toJSON: () => {},
      })

    const { rerender } = render(
      <Quantity
        id="quantity-direction-sync"
        dropdownDirection="auto"
      />
    )

    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 100,
    })

    try {
      await userClick(getByTitle('qty-dropdown-arrow'))
      expect(getByRole('listbox')).toHaveStyle('bottom: calc(100% + 15px)')

      rerender(
        <Quantity
          id="quantity-direction-sync"
          dropdownDirection="down"
        />
      )

      expect(getByRole('listbox')).toHaveStyle('bottom: initial')
    } finally {
      getBoundingClientRectMock.mockRestore()
    }
  })

  it('checks use of imperative handler updateValue', () => {
    const qtyRef = createRef()

    render(
      <Quantity
        id="quantity-update-value"
        ref={qtyRef}
        defaultValue={1}
      />
    )

    act(() => {
      qtyRef.current.updateValue(5)
    })

    expect(screen.getByRole('button')).toHaveTextContent('5')
  })

  it('ada-functional: dropdown menu opens on enter', async () => {
    const newId = `${defaultProps.testId}-1`
    const callback = jest.fn()
    render(
      <Quantity
        id={newId}
        onQuantitySelect={callback}
      />
    )

    const trigger = getByRole('button')
    act(() => {
      trigger.focus()
    })

    await userKeyboard('{enter}')

    expect(trigger.getAttribute('aria-label')).toContain('Expanded')
  })

  it('dropdown menu opens on arrowup', async () => {
    const newId = `${defaultProps.testId}-1`
    const callback = jest.fn()
    render(
      <Quantity
        id={newId}
        onQuantitySelect={callback}
      />
    )

    const trigger = getByRole('button')
    act(() => {
      trigger.focus()
    })

    await userKeyboard('{arrowup}')

    expect(trigger.getAttribute('aria-label')).toContain('Expanded')
  })

  it('ada-functional: callback triggers on Enter of dropdown item under 30', async () => {
    const newId = `${defaultProps.testId}-2`
    const callback = jest.fn()
    render(
      <Quantity
        id={newId}
        onQuantitySelect={callback}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    expect(getByRole('button').getAttribute('aria-label')).toContain('Expanded')
    act(() => {
      getByRole('option', { name: '8' }).focus()
    })
    await userKeyboard('{enter}')
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('shows correct value, if item less than 30 clicked in dropdown', async () => {
    const newId = `${defaultProps.testId}-4`
    render(
      <Quantity
        id={newId}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    await userClick(getByRole('option', { name: '6' }))
    expect(getByRole('button').getAttribute('aria-label')).toContain('6')
  })

  it('callback triggers on click of dropdown item under 30', async () => {
    const newId = `${defaultProps.testId}-5`
    const callback = jest.fn()
    render(
      <Quantity
        id={newId}
        onQuantitySelect={callback}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    await userClick(getByRole('option', { name: '7' }))
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('shows input box if click over30 button', async () => {
    const newId = `${defaultProps.testId}-7`
    render(
      <Quantity
        id={newId}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    await userClick(getByRole('option', { name: /select quantity over 30/i }))
    expect(await screen.findByDisplayValue(''))
  })

  it('error message appears when over max value', async () => {
    const newId = `${defaultProps.testId}-8`
    render(
      <Quantity
        id={newId}
        maxValue={40}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    await userClick(getByRole('option', { name: /select quantity over 30/i }))
    const input = await screen.findByDisplayValue('')
    await userType(input, '45')
    expect(input.value).toBe('40')
    expect(getByText(/max/i)).toBeInTheDocument()
  })

  it('error message appears when under min value', async () => {
    const newId = `${defaultProps.testId}-9`
    render(
      <Quantity
        id={newId}
        minValue={3}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    await userClick(getByRole('option', { name: /select quantity over 30/i }))
    const input = await screen.findByDisplayValue('')
    await userType(input, '2')
    await userClick(document.body)
    expect(getByText(/min/i)).toBeInTheDocument()
  })

  it('increment gets corrected when incorrect input is added', async () => {
    const newId = `${defaultProps.testId}-10`
    const callback = jest.fn()
    render(
      <Quantity
        id={newId}
        onQuantitySelect={callback}
        increment={2}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    await userClick(getByRole('option', { name: /select quantity over 30/i }))
    const input = await screen.findByDisplayValue('')
    await userType(input, '32')
    await userClick(document.body)
    expect(input.value).toBe('31')
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('callback triggers when clicking outside of input box', async () => {
    const newId = `${defaultProps.testId}-11`
    const callback = jest.fn()
    render(
      <Quantity
        id={newId}
        onQuantitySelect={callback}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    await userClick(getByRole('option', { name: /select quantity over 30/i }))
    const input = await screen.findByDisplayValue('')
    await userType(input, '51')
    await userClick(document.body)
    expect(input.value).toBe('51')
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('ada-functional: callback triggers on enter when item typed into input', async () => {
    const newId = `${defaultProps.testId}-12`
    const callback = jest.fn()
    render(
      <Quantity
        id={newId}
        onQuantitySelect={callback}
      />
    )
    await userClick(getByTitle('qty-dropdown-arrow'))
    await userClick(getByRole('option', { name: /select quantity over 30/i }))
    const input = await screen.findByDisplayValue('')
    await userType(input, '51')
    expect(input.value).toBe('51')
    await userType(getByDisplayValue('51'), '{enter}')
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('functional: renders pricing rows, remove option, and bounded dropdown values', async () => {
    render(
      <Quantity
        id="quantity-pricing"
        minValue={0}
        maxValue={4}
        showPricing
        pricingGroup={[
          {
            from: 0,
            price: 9.99,
            priceLabel: 'each',
            icon: 'check',
            message: 'Best value',
          },
          {
            from: 3,
            price: 7.99,
            priceLabel: 'each',
            icon: <span data-testid="pricing-icon">icon</span>,
            message: 'Bulk',
          },
        ]}
      />
    )

    await userClick(getByTitle('qty-dropdown-arrow'))

    expect(getByRole('option', { name: '0' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: /select quantity over 30/i })).not.toBeInTheDocument()
    expect(screen.getAllByText('each')).toHaveLength(4)
    expect(screen.getAllByTestId('pricing-icon')).toHaveLength(2)
  })

  it('ada-functional: navigates quantity options with home, end, escape, and tab', async () => {
    render(
      <Quantity
        id="quantity-keyboard-options"
        maxValue={35}
      />
    )

    await userClick(getByTitle('qty-dropdown-arrow'))
    const listbox = getByRole('listbox')

    await userKeyboard('{End}')
    expect(listbox).toHaveAttribute('aria-activedescendant', 'quantity-itemQty-30')

    await userKeyboard('{Home}')
    expect(listbox).toHaveAttribute('aria-activedescendant', 'quantity-itemQty-0')

    await userKeyboard('{Escape}')
    expect(getByRole('button')).toHaveAttribute('aria-expanded', 'false')

    await userClick(getByTitle('qty-dropdown-arrow'))
    await userKeyboard('{Tab}')
    expect(getByRole('button')).toHaveAttribute('aria-expanded', 'false')
  })

  it('functional: showQtyButton applies and cancels custom input updates', async () => {
    const onQuantityUpdater = jest.fn(() => Promise.resolve())
    render(
      <Quantity
        id="quantity-button-mode"
        defaultValue={31}
        showQtyButton
        width="140px"
        onQuantityUpdater={onQuantityUpdater}
      />
    )

    await userClick(getByRole('button', { name: /31, in cart/i }))
    const input = screen.getByLabelText('Enter new quantity')
    await userType(input, '2')
    await userClick(screen.getByRole('button', { name: 'Apply Update quantity' }))

    expect(onQuantityUpdater).toHaveBeenCalled()

    await userClick(getByRole('button', { name: /in cart/i }))
    await userClick(screen.getByRole('button', { name: 'Cancel Update quantity' }))

    expect(getByRole('button', { name: /in cart/i })).toBeInTheDocument()
  })

  it('style: minicart item promoted to first row opens dropdown down after previously resolving up', async () => {
    const getBoundingClientRectMock = jest
      .spyOn(window.HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({
        bottom: 90,
        height: 30,
        left: 0,
        right: 100,
        top: 60,
        width: 100,
        x: 0,
        y: 60,
        toJSON: () => {},
      })

    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 100,
    })

    render(<MinicartReorderFixture />)

    try {
      const secondItem = screen.getByTestId('minicart-item-second')
      const secondTrigger = within(secondItem).getByRole('button', {
        name: /2, collapsed dropdown menu button/i,
      })

      await userClick(secondTrigger)
      expect(within(secondItem).getByRole('listbox')).toHaveStyle('bottom: calc(100% + 15px)')

      await userClick(screen.getByRole('button', { name: 'Delete first item' }))
      await userClick(secondTrigger)

      expect(within(secondItem).getByRole('listbox')).toHaveStyle('bottom: initial')
    } finally {
      getBoundingClientRectMock.mockRestore()
    }
  })
})

function MinicartReorderFixture() {
  const [items, setItems] = useState([
    { id: 'first', qty: 1 },
    { id: 'second', qty: 2 },
  ])
  const firstItemId = items[0]?.id

  return (
    <div id="cartMenuHolder">
      <button
        type="button"
        onClick={() => setItems(currentItems => currentItems.slice(1))}
      >
        Delete first item
      </button>
      <div
        className="perfect-scrollbar"
        id="minicartMiddleContent"
        style={{ maxHeight: 360, overflow: 'auto' }}
      >
        {items.map(item => (
          <div
            className="productTile"
            data-testid={`minicart-item-${item.id}`}
            key={item.id}
          >
            <div className="productDetails">
              <div className="product_qty_price_container">
                <div className="product_qty_container">
                  <div className="productQuantity">
                    <Quantity
                      id={`minicart_qty@${item.id}`}
                      label="Qty"
                      defaultValue={item.qty}
                      minValue={1}
                      maxValue={999}
                      size="xs"
                      dropdownHeight="24vh"
                      dropdownAlignment="left"
                      dropdownDirection={firstItemId === item.id ? 'down' : 'auto'}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Constants
const defaultProps = {
  dropdownDirection: 'down',
  testId: 'Quantity-test',
  customCSS: 'width: 20px;',
}
