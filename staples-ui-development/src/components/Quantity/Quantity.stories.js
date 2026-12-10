/* eslint-disable no-console */
import random from 'lodash/random'
import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import DeliveryTruckIcon from '../../icons/delivery-truck'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Quantity } from './Quantity'
import { quantityDocs, ariaLabels, errorMessages, pricingGroupInfo } from './Quantity.docs'

export default {
  title: 'Components/Forms/Quantity',
  component: Quantity,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    label: {
      table: { category: 'Appearance' },
      description: 'Text that will appear above the quantity button',
    },
    inputOnly: {
      table: { category: 'Appearance' },
      description: 'If true component renders as input. ',
    },
    dropdownDirection: {
      table: { category: 'Appearance' },
      description: 'Determines the direction the dropdown menu will appear when opened, either "up" or "down" or the default ("auto"). If "auto", the dropdown will calculate whether to go up or down based on the page height.',
    },
    dropdownAlignment: {
      table: { category: 'Appearance' },
      description: 'Determines the alignment of the dropdown menu, either aligning the edge to the left of the of the button or the right. The default is left.',
    },
    dropdownHeight: {
      table: { category: 'Appearance' },
      description: 'CSS value that will determine the height of the dropdown menu.',
    },
    disabled: {
      table: { category: 'Appearance' },
      description: 'Sets the quantity input/dropdown to disabled.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Determines size of quantity input/dropdown, either "xs", "sm" or "md".',
    },
    errorPosition: {
      table: { category: 'Appearance' },
      description: 'Determines the position of the error message around the input/dropdown button. One of "top", "bottom", "left", or "right"',
    },
    errorMessages: {
      table: { category: 'Appearance' },
      description: errorMessages,
    },
    defaultValue: {
      table: { category: 'Input Values' },
      description: 'The value the Quantity will display when loaded.',
    },
    minValue: {
      table: { category: 'Input Values' },
      description: 'The smallest possible quantity.',
    },
    maxValue: {
      table: { category: 'Input Values' },
      description: 'The largest possible quantity',
    },
    increment: {
      table: { category: 'Input Values' },
      description: 'Quantities will be restricted to an increment, starting with minValue. For example, increment = 3 and minValue = 3. Then the quantity amounts will be: 3, 6, 9... NOTE: if you do not set a min value, the count will start at 1 (i.e., defulat min value, increment = 3: amounts will be: 1, 4, 7...)',
    },
    onQuantitySelect: {
      table: { category: 'Callbacks' },
      description: 'Callback when user selects a quantity. Parameters sent with callback (quantity).',
    },
    ariaLabels: {
      table: { category: 'ADA' },
      description: ariaLabels,
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    showPricing: {
      table: { category: 'Markup' },
      description: 'To show pricing and a label (per unit qty).',
    },
    pricingGroup: {
      table: { category: 'Data' },
      description: pricingGroupInfo,
      control: 'object',
    },
    name: {
      table: { category: 'Markup' },
      description: 'If more than one quantity component is on the page, this name will be used to differentiate them in the form data.',
    },
    onQuantityUpdater: {
      table: { category: 'Callbacks' },
      description: 'Callback when user updates the quantity using the check icon from button. Parameters sent with callback (quantity).',
    },
    width: {
      table: { category: 'Markup' },
      description: 'Default width of button is 129px. If set to "100%", the button will take the full width of its parent container.',
    },
    showQtyButton: {
      table: { category: 'Markup' },
      description: 'If true, a button will be shown to allow users to update the quantity.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.quantity,
    },
    docs: {
      description: {
        component: quantityDocs,
      },
    },
  },
}

const Container = styled.div`
  background: #ffffff;
  height: 800px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
`

const FullWidthContainer = styled.div`
  background: #ffffff;
  height: 800px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  width: 600px;
`

/* ---------- BASE ---------- */

const QuantityStory = (args) => (
  <Container>
    <Quantity
      {...args}
    />
  </Container>
)

export const Base = QuantityStory.bind({})
Base.args = {
  id: 'quantity-base',
}

const QuantityMinIncrementStory = (args) => (
  <Container>
    <Quantity
      {...args}
    />
  </Container>
)

export const QuantityMinIncrementEdge = QuantityMinIncrementStory.bind({})

QuantityMinIncrementEdge.args = {
  id: 'quantity-min-increment-edge',
  label: 'Edge Case',
  minValue: 5,
  increment: 4,
  defaultValue: 5,
  maxValue: 35,
}

/* ---------- INPUT ONLY ---------- */

const QuantityDelayedValueStoryDemo = (args) => {
  const [value, setValue] = useState(1)
  setTimeout(() => setValue(40), 2000)

  return (
    <Container>
      <Quantity
        defaultValue={value}
        {...args}
        inputOnly
      />
    </Container>
  )
}

const QuantityDelayedValueStory = (args) => (
  <QuantityDelayedValueStoryDemo
    {...args}
  />
)

export const InputOnly = QuantityDelayedValueStory.bind({})
InputOnly.args = {
  id: 'quantity-input-only',
}

/* ---------- DEFAULT VALUE ---------- */

const QuantityWithDefaultValueDemo = () => {
  const [defaultValue, setDefaultValue] = useState(3)

  return (
    <Container>
      <Quantity
        id="quantity-default"
        defaultValue={defaultValue}
        onQuantitySelect={() => setDefaultValue(random(1, 30))}
      />
    </Container>
  )
}

export const QuantityWithDefaultValue = (args) => (
  <QuantityWithDefaultValueDemo
    {...args}
  />
)

/* ---------- UPDATE VALUE ---------- */

const QuantityWithUpdateValueDemo = () => {
  const qtyRef = useRef()

  return (
    <Container>
      <Quantity
        id="quantity-update"
        defaultValue={3}
        ref={qtyRef}
        onQuantitySelect={() => qtyRef.current.updateValue(2)}
      />
    </Container>
  )
}

export const QuantityWithUpdateValue = (args) => (
  <QuantityWithUpdateValueDemo
    {...args}
  />
)

/* ---------- REMOVE ---------- */

const QuantityRemove = (args) => (
  <Container>
    <Quantity
      {...args}
    />
  </Container>
)

export const QuantityWithRemove = QuantityRemove.bind({})
QuantityWithRemove.args = {
  id: 'quantity-remove',
  minValue: 0,
  defaultValue: 0,
}

/* ---------- PRICING ---------- */

const QuantityWithPricingStory = (args) => (
  <Container>
    <Quantity
      {...args}
    />
  </Container>
)

export const QuantityWithPricing = QuantityWithPricingStory.bind({})
QuantityWithPricing.args = {
  id: 'quantity-pricing',
  showPricing: true,
  pricingGroup: [
    {
      from: 1,
      price: 23.99,
      icon: <DeliveryTruckIcon
        color="brand"
        size={14}
      />,
      message: 'Delivery only',
    },
    { from: 5, price: 22.55 },
  ],
}

/* ---------- BUTTON ---------- */

const QuantityButtonStory = (args) => (
  <Container>
    <Quantity
      {...args}
    />
    <Quantity
      {...args}
      size="sm"
    />
  </Container>
)

export const QuantityButton = QuantityButtonStory.bind({})
QuantityButton.args = {
  id: 'quantity-button',
  defaultValue: 55,
  showQtyButton: true,
  minValue: 0,
}

/* ---------- BUTTON + PRICING ---------- */

export const QuantitButtonWithPricing = QuantityButtonStory.bind({})
QuantitButtonWithPricing.args = {
  id: 'quantity-button-pricing',
  showPricing: true,
  pricingGroup: [
    { from: 1, price: 23.99 },
    { from: 5, price: 22.55 },
  ],
  showQtyButton: true,
}

/* ---------- FULL WIDTH ---------- */

const QuantityButtonWithFullWidthStory = (args) => (
  <FullWidthContainer>
    <Quantity
      {...args}
    />
  </FullWidthContainer>
)

export const QuantityButtonWithFullWidth = QuantityButtonWithFullWidthStory.bind({})

QuantityButtonWithFullWidth.args = {
  id: 'quantity-full-width',
  showQtyButton: true,
  width: '100%',
}

/* ---------- PRICING FULL WIDTH ---------- */

export const QuantityButtonWithPricingFullWidth = QuantityButtonWithFullWidthStory.bind({})

QuantityButtonWithPricingFullWidth.args = {
  id: 'quantity-pricing-full-width',
  showPricing: true,
  pricingGroup: [
    { from: 1, price: 23.99 },
    { from: 5, price: 22.55 },
  ],
  showQtyButton: true,
  width: '100%',
}

/* ---------- IMPERATIVE ---------- */

const QuantityImperativeHandleDemo = () => {
  const qtyRef = useRef()

  return (
    <Container>
      <div>
        <Quantity
          id="quantity-imperative"
          defaultValue={3}
          ref={qtyRef}
        />
        <div
          style={{ marginTop: '16px', display: 'flex', gap: '8px' }}
        >
          <button
            onClick={() => qtyRef.current.updateValue(2)}
          >
            updateValue(2)
          </button>
          <button
            onClick={() => qtyRef.current.updateValue(40)}
          >
            updateValue(40)
          </button>
          <button
            onClick={() => qtyRef.current.focus()}
          >
            focus()
          </button>
        </div>
      </div>
    </Container>
  )
}

export const QuantityImperativeHandle = (args) => (
  <QuantityImperativeHandleDemo
    {...args}
  />
)

/* ---------- BUTTON CALLBACK TEST ---------- */

const QuantityButtonCallbackTestDemo = () => {
  const [callbackLog, setCallbackLog] = useState([])

  const addCallbackLog = (callbackName, quantity) => {
    setCallbackLog((currentLog) => [
      {
        callbackName,
        quantity,
        time: new Date().toLocaleTimeString(),
      },
      ...currentLog,
    ])
  }

  return (
    <Container>
      <div>
        <Quantity
          id="quantity-button-callback-test"
          defaultValue={55}
          showQtyButton
          minValue={0}
          onQuantitySelect={(quantity) => addCallbackLog('onQuantitySelect', quantity)}
          onQuantityUpdater={(quantity) => addCallbackLog('onQuantityUpdater', quantity)}
        />

        <div
          style={{ marginTop: '24px', minWidth: '320px' }}
        >
          <strong>
            Callback log
          </strong>
          <button
            type="button"
            style={{ marginLeft: '12px' }}
            onClick={() => setCallbackLog([])}
          >
            Clear
          </button>

          <ul>
            {callbackLog.map((log, index) => (
              <li
                key={`${log.callbackName}-${log.time}-${index}`}
              >
                {log.time}
                :
                {log.callbackName}
                {' '}
                called with
                {log.quantity}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  )
}

export const QuantityButtonCallbackTest = (args) => (
  <QuantityButtonCallbackTestDemo
    {...args}
  />
)

/* ---------- CHANGE NOTES ---------- */

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.quantity.id}
/>
