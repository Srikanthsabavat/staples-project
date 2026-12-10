/* eslint-disable no-console */
import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import CogIcon from '../../icons/cog'
import DeliveryVehicleIcon from '../../icons/delivery-vehicle'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import { Drawer } from '../Drawer/Drawer'
import { Link } from '../Link/Link'
import { Calendar } from './Calendar'
import { SingleDatePicker } from './SingleDatePicker'
import { singleDatePickerDocs } from './SingleDatePicker.docs'
import { SingleCalendarContainer } from './SingleDatePicker.styles'

export default {
  title: 'Components/Forms/SingleDatePicker',
  component: SingleDatePicker,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.singleDatePicker,
    },
    docs: {
      description: {
        component: singleDatePickerDocs,
      },
    },
  },
  argTypes: {
    blackoutDates: {
      table: { category: 'Behavior' },
      description: 'Disables dates in the component. Consumes an array of date objects.',
    },
    defaultDate: {
      control: false,
      table: { category: 'Behavior' },
      description: 'Sets the date in the component.',
    },
    dropdownDirection: {
      table: { category: 'Behavior' },
      description: 'Sets the calendar dropdown direction for the component. Default is auto.',
    },
    title: {
      table: { category: 'Appearance' },
      description: 'Sets the title for the component. For the Delivery component, this is the first line of the primary text in the button.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    errorMessage: {
      table: { category: 'Appearance' },
      description: 'This is the error message that is displayed.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    locale: {
      table: { category: 'Appearance' },
      description: 'Sets the language of the component.',
    },
    onSelect: {
      action: 'onSelect triggered',
      table: { category: 'Callbacks' },
      description: 'Returns the selected dates',
    },
    selectOnBlur: {
      table: { category: 'Callbacks' },
      description: 'Calendar',
    },
    minDate: {
      control: false,
      table: { category: 'Behavior' },
      description: 'Date object that specifies the minimum viewable date. Default is two years prior to todays date.',
    },
    maxDate: {
      control: false,
      table: { category: 'Behavior' },
      description: 'Date object that specifies the maximum viewable date. Default is two years in the future starting from todays date.',
    },
    singleDatePickerType: {
      table: { category: 'Markup' },
      description: 'DatePicker types like standard, and delivery (ARS)',
    },
    icon: {
      table: { category: 'Appearance' },
      description: 'Direct icon component for a delivery date picker. The component controls its size and color.',
    },
    deliveryIcon: {
      table: { category: 'Deprecated' },
      description: 'Deprecated. Use icon with a direct icon component instead.',
    },
    warningMessage: {
      table: { category: 'Appearance' },
      description: 'This is the warning message that is displayed. When singleDatePickerType is delivery.',
    },
    lastDeliveryDate: {
      control: false,
      table: { category: 'Behavior' },
      description: 'Sets the last date in the component. When singleDatePickerType is delivery.',
    },
    primaryText: {
      table: { category: 'Appearance' },
      description: 'Sets the second part of the first line of text in the Delivery button. Title should be used for first half of text. Leave this as empty string if a date is desired for this section.',
    },
    secondaryText: {
      table: { category: 'Appearance' },
      description: 'Sets the second line of text in the Delivery button. For just text, lastDeliveryDate should be null.',
    },
    textDisplay: {
      table: { category: 'Appearance' },
      description: 'Determines whether the Delivery button is fully disabled, disabled but with some of the text enabled, or fully enabled. Options are enabled, disabled, or partial',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Sets the width of the calendar.',
    },
    align: {
      table: { category: 'Appearance' },
      description: 'Aligns the calendar dropdown either from the left or the right of the single date picker button. Default is left.',
    },
    renderTrigger: {
      table: { category: 'Appearance' },
      description: `
        Custom element call back function, the call back will contain an object with internal functions you can use to create your own trigger element:
        renderTrigger({
          onClick: () => handleOpen(true),
          onFocus: () => handleOpen(true),
          onChange: (e) => handleChange(e),
          onBlur: (e) => handleOnBlurChange(e),
          onKeyDown: (e) => handleKeyPress(e)
        })
      `,
    },
  },
}

const Container = styled.div`
  background: #ffffff;
  height: 500px;
  margin: o auto;
`

const SingleDatePickerStory = (args) => (
  <Container>
    <SingleDatePicker
      {...args}
      customCSS="z-index: 1"
    />
  </Container>
)

const getDateRangeInDays = (days) => {
  let date = new Date()
  date.setDate(date.getDate() + days)
  return date
}

export const BaseSingleDatePicker = SingleDatePickerStory.bind({})

BaseSingleDatePicker.args = {
  blackoutDates: [],
  defaultDate: new Date(),
  dropdownDirection: 'down',
  errorMessage: '',
  id: 'SingleDatePicker_Story',
  locale: 'en_US',
  onSelect: (newdate) => {
    console.log('[onSelect called] selected', newdate)
  },
  title: '',
  minDate: new Date(getDateRangeInDays(0)),
  maxDate: new Date(getDateRangeInDays(90)),
}

const DeliveryDatePickerStoryDemo = (args) => {
  const [updateDate, setUpdateDate] = useState(args.defaultDate)
  return (
    <Container>
      <SingleDatePicker
        {...args}
        defaultDate={updateDate}
        customCSS="z-index: 1"
      />
      <Button
        onClick={() => setUpdateDate(new Date(2025, 2, 5))}
      >
        Skip Delivery Example
      </Button>
    </Container>
  )
}

const DeliveryDatePickerStory = (args) => (
  <DeliveryDatePickerStoryDemo
    {...args}
  />
)

export const DeliveryDatePicker = DeliveryDatePickerStory.bind({})

DeliveryDatePicker.args = {
  blackoutDates: [new Date()],
  defaultDate: new Date(),
  lastDeliveryDate: new Date(),
  dropdownDirection: 'down',
  errorMessage: '',
  id: 'DeliveryDatePicker_Story',
  locale: 'en_US',
  onSelect: () => {},
  title: 'Next delivery by',
  minDate: new Date(getDateRangeInDays(0)),
  maxDate: new Date(getDateRangeInDays(90)),
  singleDatePickerType: 'delivery',
  icon: DeliveryVehicleIcon,
}

export const WarningDeliveryDatePicker = DeliveryDatePickerStory.bind({})

WarningDeliveryDatePicker.args = {
  blackoutDates: [new Date()],
  defaultDate: new Date(),
  lastDeliveryDate: new Date(),
  dropdownDirection: 'down',
  errorMessage: '',
  id: 'DeliveryDatePicker_Story',
  locale: 'en_US',
  onSelect: () => {},
  title: 'Next delivery by',
  minDate: new Date(getDateRangeInDays(0)),
  maxDate: new Date(getDateRangeInDays(90)),
  singleDatePickerType: 'delivery',
  icon: DeliveryVehicleIcon,
  warningMessage: 'Select a delivery date',
}

export const DisabledDeliveryDatePicker = DeliveryDatePickerStory.bind({})

DisabledDeliveryDatePicker.args = {
  blackoutDates: [new Date()],
  defaultDate: new Date(),
  lastDeliveryDate: new Date(),
  dropdownDirection: 'down',
  errorMessage: '',
  id: 'DeliveryDatePicker_Story',
  locale: 'en_US',
  onSelect: () => {},
  title: 'Next delivery by',
  minDate: new Date(getDateRangeInDays(0)),
  maxDate: new Date(getDateRangeInDays(90)),
  singleDatePickerType: 'delivery',
  icon: DeliveryVehicleIcon,
  textDisplay: 'partial',
  primaryText: '',
  secondaryText: 'Last date to edit delivery',
}

export const DisabledDeliveryDatePicker2 = DeliveryDatePickerStory.bind({})

DisabledDeliveryDatePicker2.args = {
  blackoutDates: [new Date()],
  defaultDate: new Date(),
  lastDeliveryDate: null,
  dropdownDirection: 'down',
  errorMessage: '',
  title: 'Next Delivery By',
  id: 'DeliveryDatePicker_Story',
  locale: 'en_US',
  onSelect: () => {},
  minDate: new Date(getDateRangeInDays(0)),
  maxDate: new Date(getDateRangeInDays(90)),
  singleDatePickerType: 'delivery',
  icon: DeliveryVehicleIcon,
  textDisplay: 'disabled',
  primaryText: 'Delivery not scheduled',
  secondaryText: 'Delivery upon item activation',
}

const DatePickerInsideDrawerDemo = () => {
  const storyRef = useRef()

  const args = {
    blackoutDates: [new Date()],
    defaultDate: new Date(),
    dropdownDirection: 'down',
    errorMessage: '',
    id: 'SingleDatePicker_Story',
    locale: 'en_US',
    onSelect: () => {},
    title: '',
  }

  const deliveryDatePicker_args = {
    blackoutDates: [new Date()],
    defaultDate: new Date(),
    lastDeliveryDate: new Date(),
    dropdownDirection: 'down',
    errorMessage: '',
    id: 'DeliveryDatePicker_Story',
    locale: 'en_US',
    onSelect: () => {},
    title: 'Next delivery by',
    minDate: new Date(getDateRangeInDays(0)),
    maxDate: new Date(getDateRangeInDays(90)),
    singleDatePickerType: 'delivery',
    icon: DeliveryVehicleIcon,
    size: 'sm',
  }
  const [updateDate, setUpdateDate] = useState(deliveryDatePicker_args.defaultDate)

  return (
    <Drawer
      ref={storyRef}
      size="xl"
    >
      <Drawer.Trigger>
        <Button
          variant="primary"
        >
          Drawer Trigger
        </Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>
          <span>
            <CogIcon
              size={20}
              color="color_text_brand"
            />
          </span>
          <div>
            Drawer title which may be long
          </div>
          <Drawer.Close />
        </Drawer.Title>
        <Drawer.StickyHeader>
          Sticky Header content
        </Drawer.StickyHeader>
        <Drawer.Body>
          <h3>
            {' '}
            Date Picker
          </h3>
          <SingleDatePicker
            {...args}
            customCSS="z-index: 1"
          />
          <hr />
          <h3>
            Delivery Date Picker
          </h3>
          <SingleDatePicker
            {...deliveryDatePicker_args}
            defaultDate={updateDate}
            customCSS="z-index: 1"
          />
          <Button
            onClick={() => setUpdateDate(new Date(2025, 2, 5))}
          >
            Skip Delivery Example
          </Button>
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  )
}

export const DatePickerInsideDrawer = (args) => (
  <DatePickerInsideDrawerDemo
    {...args}
  />
)

const TriggerElementDemo = (args) => {
  const [
    updateDate,
    // setUpdateDate
  ] = useState(args.defaultDate)
  return (
    <Container>
      <p>
        This custom trigger is a link, but it could be something else too, like a: button or icon or something unique.
      </p>
      <SingleDatePicker
        {...args}
        renderTrigger={(api) => {
          return (
            <Link
              color={'color_black'}
              onClick={api.onClick}
            >
              Custom trigger
            </Link>
          )
        }}
        defaultDate={updateDate}
        customCSS="z-index: 1"
      />
    </Container>
  )
}

const TriggerElement = (args) => (
  <TriggerElementDemo
    {...args}
  />
)

export const CustomTriggerRenderer = TriggerElement.bind({})

CustomTriggerRenderer.args = {
  blackoutDates: [new Date()],
  defaultDate: new Date(),
  lastDeliveryDate: new Date(),
  dropdownDirection: 'down',
  errorMessage: '',
  id: 'trigger',
  locale: 'en_US',
  onSelect: () => {},
  minDate: new Date(getDateRangeInDays(0)),
  maxDate: new Date(getDateRangeInDays(90)),
  size: 'xs',
}

export const CalendarOnly = (args) => (
  <Container>
    <SingleCalendarContainer
      open={true}
      singleDatePickerType="standard"
      dropdownPosition={false}
      align="left"
      isCenter={false}
    >
      <Calendar
        blackoutDates={args.blackoutDates || []}
        dateSelected={args.dateSelected || new Date()}
        onSelect={args.onSelect || (() => {})}
        datePickerType="standard"
        minDate={new Date(getDateRangeInDays(0))}
        maxDate={new Date(getDateRangeInDays(90))}
        size={args.size || 'lg'}
        keyDown={args.keyDown || (() => {})}
      />
    </SingleCalendarContainer>
  </Container>
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.datepicker.id}
/>
