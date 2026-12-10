/* eslint-disable no-console */
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import CalendarIcon from '../../icons/calendar'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import { CheckBox } from '../CheckBox/CheckBox'
import { RangeDatePicker } from '../DatePicker/RangeDatePicker'
import { Row } from '../Grid/Grid'
import { Radio } from '../Radio/Radio'
import { SubSearch } from '../SubSearch/SubSearch'
import { Filter, filterSize } from './Filter'
import { filterDocs } from './Filter.docs'

export default {
  title: 'Components/Forms/Filter',
  component: Filter,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.filter,
    },
    docs: {
      description: {
        component: filterDocs,
      },
    },
  },
  argTypes: {
    isOpen: {
      table: { category: 'State Control' },
      description: 'Boolean to force the open state',
    },
    children: {
      table: { category: 'Markup' },
      description: 'Pass any node or component when needed',
    },
    label: {
      table: { category: 'Props' },
      description: 'Pass string for filter label',
    },
    isRequired: {
      table: { category: 'Props' },
      description: 'Displays an asterisk next to the label',
    },
    errorMsg: {
      table: { category: 'Props' },
      description: 'Displays an error message below the filter',
    },
    title: {
      table: { category: 'Props' },
      description: 'Pass text for showing filter title',
    },
    titleIconProps: {
      table: { category: 'Props' },
      description: 'Deprecated legacy icon props. Use titleIcon instead.',
    },
    titleIcon: {
      control: false,
      table: { category: 'Props' },
      description: 'Rendered direct icon element on the left of the title. Takes precedence over titleIconProps.',
    },
    disabled: {
      table: { category: 'Props' },
      description: 'Pass disabled for disabled the filter',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Accessible name for the filter, overriding its visible title or label.',
    },
    labelColor: {
      table: { category: 'Appearance' },
      description: 'set color for label. Default color is black',
    },
    filterAlign: {
      table: { category: 'Appearance' },
      description: 'allows dropdown content to be aligned to the right or left.',
    },
    filterPosition: {
      table: { category: 'Appearance' },
      description: 'Optional string to manually position the filter dropdown menu. It takes two 2 possible values: bottom, top. Default is empty string (the dropdown menu will automatically adjust on its own based on viewport)',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Possible values are sm and md. Default value is md, it change the size of filter.',
    },
    dropdownId: {
      table: { category: 'ADA' },
      description: 'For adding custom aria controls.',
    },
    dropdownWidth: {
      control: {
        type: 'select',
        options: ['content', 'trigger'],
      },
      table: { category: 'Appearance' },
      description: 'Controls the dropdown width. content sizes to the dropdown content, while trigger makes the dropdown at least as wide as the trigger.',
    },
    fillWidth: {
      table: { category: 'Appearance' },
      description: 'Makes the filter fill the available width of its container',
    },
    behaviour: {
      control: {
        type: 'select',
        options: ['hover', 'onClick'],
      },
      table: { category: 'Appearance' },
      description: 'Sets the behaviour for Filter component',
    },
    onClose: {
      action: 'close event called ',
      table: { category: 'Callbacks' },
      description: 'Call back function when filter closes',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
  },
}
const SmallContainer = styled.div`
  background: #ffffff;
  height: 250px;
  margin-right: 100px;
`
const FilterStory = (args) => (
  <Row>
    <SmallContainer>
      <Filter
        {...args}
        title={<div
          style={args.dropdownWidth ? { width: '900px' } : {}}
        >
          Filter Label
        </div>}
      >
        <CheckBox
          label="Unchecked"
        />
        <CheckBox
          label="Disabled"
          disabled
        />
        <CheckBox
          label="Checked"
          checked
        />
      </Filter>
    </SmallContainer>
    <Filter
      {...args}
      filterAlign="right"
      title="Right Aligned"
    >
      <CheckBox
        label="Unchecked"
      />
      <CheckBox
        label="Disabled"
        disabled
      />
      <CheckBox
        label="Checked"
        checked
      />
    </Filter>
  </Row>
)

export const Base = FilterStory.bind({})

Base.args = {}

export const FilterWithTriggerWidth = FilterStory.bind({})

FilterWithTriggerWidth.args = {
  dropdownWidth: 'trigger',
}

export const FilterWithRadioButton = () => (
  <SmallContainer>
    {filterSize.map((size) => (
      <Filter
        title="Filter Radio Button"
        key={size}
        size={size}
      >
        <Radio
          id="sparqId"
          selectedValue="Checked"
          options={[
            {
              value: 'Checked',
              text: 'Checked',
              id: 'checked',
            },
            {
              value: 'Disabled',
              text: 'Disabled',
              id: 'disabled',
              disabled: true,
            },
            {
              value: 'UnChecked',
              text: 'UnChecked',
              id: 'unchecked',
            },
            {
              value: 'Error',
              text: 'Error',
              id: 'error',
              error: true,
            },
          ]}
        />
      </Filter>
    ))}
  </SmallContainer>
)

export const FilterWithCheckBox = () => (
  <SmallContainer>
    {filterSize.map((size) => (
      <Filter
        title="Filter CheckBox"
        key={size}
        size={size}
      >
        <CheckBox
          label="Unchecked"
        />
      </Filter>
    ))}
  </SmallContainer>
)

const Container = styled.div`
  background: #ffffff;
  height: 600px;
`

const FilterWithDatePicker = (args) => (
  <Container>
    {filterSize.map((size) => (
      <Filter
        title="Filter RangeDatePicker"
        key={size}
        size={size}
      >
        <RangeDatePicker
          {...args}
        />
      </Filter>
    ))}
  </Container>
)

const checkBoxOptions = ['Copy &amp; Printer Paper (1780)', 'Art Paper &amp; Rolls (749)', 'Card Stock (746)', 'Wide Format Paper (500)', 'Note Cards &amp; Postcards (312)', 'Construction Paper (265)', 'Photo Paper &amp; Supplies (228)', 'Gift Wrap &amp; Wrapping Paper (181)']

const FilterContainer = styled.div`
  background: #ffffff;
  height: 400px;
`

export const FilterWithSubSearch = () => (
  <FilterContainer>
    {filterSize.map((size) => (
      <Filter
        title="Filter Search"
        key={size}
        size={size}
      >
        <SubSearch
          onSearch={() => {}}
          placeHolder="Placeholder text"
        />
        {checkBoxOptions.map((checkbox) => (
          // eslint-disable-next-line react/jsx-key
          <CheckBox
            label={checkbox}
            key={checkbox}
          />
        ))}
      </Filter>
    ))}
  </FilterContainer>
)

export const FilterWithRangeDatePicker = FilterWithDatePicker.bind({})

FilterWithRangeDatePicker.args = {
  dateFrom: new Date(),
  dateTo: new Date(),
  errorMessage: '',
  id: 'FilterwithRangeDatePicker_Story',
  locale: 'en_US',
  onSelect: (from, to) => {
    console.log(from, to)
  },
  size: 'lg',
  minDate: new Date(2024, 4, 29),
  maxDate: new Date(2024, 9, 29),
}

const FilterStoryWithCloseHandlerDemo = ({ isOpen, disabled, ...args }) => {
  const [open, setOpen] = useState(isOpen)

  useEffect(() => {
    setOpen(isOpen)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const closeHandler = (e) => {
    if (!disabled) {
      e.preventDefault()
      setOpen(!open)
    }
  }

  return (
    <Row>
      <SmallContainer>
        <Filter
          {...args}
          isOpen={open}
          title="Filter Label"
        >
          <CheckBox
            label="Unchecked"
          />
          <CheckBox
            label="Disabled"
            disabled
          />
          <CheckBox
            label="Checked"
            checked
          />
          <Button
            onClick={closeHandler}
          >
            View Results
          </Button>
        </Filter>
      </SmallContainer>
    </Row>
  )
}

const FilterStoryWithCloseHandler = (args) => (
  <FilterStoryWithCloseHandlerDemo
    {...args}
  />
)

export const FilterWithCloseHandler = FilterStoryWithCloseHandler.bind({})

FilterWithCloseHandler.args = {
  isOpen: false,
}

const HalfWidthContainer = styled.div`
  background: #ffffff;
  min-height: 400px;
  display: flex;
  gap: 16px;
  width: 100%;
`

const HalfWidthItem = styled.div`
  flex: 1;
`

const FilterStoryIcon = (args) => (
  <HalfWidthContainer>
    <HalfWidthItem>
      <Filter
        {...args}
        fillWidth
        titleIconProps={null}
        filterAlign="left"
        label={'solution 1: DIY'}
        title={
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              name: 'calendar',
              gap: '10px',
            }}
          >
            <CalendarIcon
              color="blue"
              size="16"
            />
            <span>
              Title text
            </span>
          </div>
        }
      >
        <CheckBox
          label="Unchecked"
        />
        <CheckBox
          label="Disabled"
          disabled
        />
        <CheckBox
          label="Checked"
          checked
        />
      </Filter>
    </HalfWidthItem>
    <HalfWidthItem>
      <Filter
        {...args}
        fillWidth
        filterAlign="right"
        title="Right Aligned"
        label="Grade"
        isRequired
        errorMsg="Please select at least one option"
      >
        <CheckBox
          label="Unchecked"
        />
        <CheckBox
          label="Disabled"
          disabled
        />
        <CheckBox
          label="Checked"
          checked
        />
      </Filter>
    </HalfWidthItem>
  </HalfWidthContainer>
)

export const FilterWithTitleIcon = FilterStoryIcon.bind({})

FilterWithTitleIcon.args = {
  titleIcon: <CalendarIcon
    color="blue"
    size="16"
  />,
  fillWidth: true,
  dropdownWidth: 'trigger',
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.filter.id}
/>
