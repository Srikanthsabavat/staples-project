/* eslint-disable no-console */
import React, { useRef } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import CogIcon from '../../icons/cog'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import { Drawer } from '../Drawer/Drawer'
import { RangeDatePicker } from './RangeDatePicker'
import { rangeDatePickerDocs } from './RangeDatePicker.docs'

export default {
  title: 'Components/Forms/RangeDatePicker',
  component: RangeDatePicker,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.rangeDatePicker,
    },
    docs: {
      description: {
        component: rangeDatePickerDocs,
      },
    },
  },
  argTypes: {
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    dateFrom: {
      control: false,
      table: { category: 'Bahavior' },
      description: 'Sets the from date in the component.',
    },
    dateTo: {
      control: false,
      table: { category: 'Bahavior' },
      description: 'Sets the to date in the component.',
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
    size: {
      table: { category: 'Appearance' },
      description: 'Sets the size of the component. See additional stories for examples.',
    },
    showPresets: {
      table: { category: 'Appearance' },
      description: 'Hide presets on date range picker. Set as false to hide',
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
    disable: {
      table: { category: 'Appearance' },
      description: 'Disables the to and from input fields using an object with boolean values. Default is {from: false, to: false}.',
    },
  },
}

const Container = styled.div`
  background: #ffffff;
  height: 600px;
  margin: 0 auto;
  width: fit-content;
`

const RangeDatePickerStory = (args) => (
  <Container>
    <RangeDatePicker
      {...args}
    />
  </Container>
)

export const RangeDatePickerLarge = RangeDatePickerStory.bind({})

RangeDatePickerLarge.args = {
  dateFrom: new Date('March 17, 2025'),
  dateTo: new Date(),
  errorMessage: '',
  id: 'RangeDatePicker_Story',
  locale: 'en_US',
  onSelect: (from, to) => {
    console.log(from, to)
  },
  size: 'lg',
  minDate: new Date(2019, 5, 29),
  maxDate: new Date(2024, 9, 29),
}

export const RangeDatePickerSmall = RangeDatePickerStory.bind({})

RangeDatePickerSmall.args = {
  dateFrom: new Date(),
  dateTo: new Date(),
  errorMessage: '',
  id: 'SmallRangeDatePicker_Story',
  locale: 'en_US',
  onSelect: () => {},
  size: 'sm',
  minDate: new Date(2022, 5, 29),
  maxDate: new Date(2022, 9, 29),
}

export const RangeDatePickerXtraSmall = RangeDatePickerStory.bind({})

RangeDatePickerXtraSmall.args = {
  dateFrom: new Date(),
  dateTo: new Date(),
  errorMessage: '',
  id: 'XtraSmallRangeDatePicker_Story',
  locale: 'en_US',
  onSelect: () => {},
  size: 'xs',
}

const DatePickerInsideDrawerDemo = () => {
  const storyRef = useRef()

  const args = {
    dateFrom: new Date('March 17, 2024'),
    dateTo: new Date(),
    errorMessage: '',
    id: 'RangeDatePicker_Story',
    locale: 'en_US',
    onSelect: (from, to) => {
      console.log(from, to)
    },
    size: 'sm',
    minDate: new Date(2019, 5, 29),
    maxDate: new Date(2024, 9, 29),
  }

  return (
    <Drawer
      ref={storyRef}
      size="md"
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
          <RangeDatePicker
            {...args}
          />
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

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.datepicker.id}
/>
