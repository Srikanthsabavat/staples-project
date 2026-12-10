import React from 'react'
import { action } from 'storybook/actions'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { LocationSearchInput } from './LocationSearchInput'
import { LocationSearchInputCode, LocationSearchInputDocs } from './LocationSearchInput.docs'

export default {
  title: 'Components/Forms/LocationSearchInput',
  component: LocationSearchInput,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.locationSearchInput,
    },
    docs: {
      description: {
        component: LocationSearchInputDocs,
      },
      source: {
        code: LocationSearchInputCode,
      },
    },
  },
  args: {
    id: '',
    name: 'locationSearch',
    label: 'Location Search Input',
    placeholder: 'Search Places ...',
    maxLength: 5,
  },
  argTypes: {
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties.',
    },
    label: {
      table: { category: 'Appearance' },
      description: 'The label that appears in the component.',
    },
    value: {
      table: { category: 'Appearance' },
      description: 'Its show the value of text input',
    },
    name: {
      table: { category: 'Appearance' },
      description: 'Its name of text input',
    },
    placeholder: {
      table: { category: 'Appearance' },
      description: 'The placeholder that appears in the component.',
    },
    onChange: {
      table: { category: 'Callbacks' },
      description: 'Callback function on change of TextInput. Parameters sent with callback (null, item).',
    },
    onBlur: {
      action: 'location input blurred',
      table: { category: 'Callbacks' },
      description: 'Callback function on blur of TextInput. Parameters sent with callback (event, value).',
    },
    onSelect: {
      action: 'suggested addresses has been clicked',
      table: { category: 'Callbacks' },
      description: 'Callback function on select of the suggested addresses',
    },
    isRequired: {
      table: { category: 'Appearance' },
      description: 'Field is marked as required and it gets validated when integrated with formik.',
    },
    isFullZipCode: {
      table: { category: 'Behavior' },
      description: "To set fully formatted zip code send as true. If postal suffix present it formats the zipcoce as '01702-4478' otherwise as '01702'.",
    },
    maxLength: {
      table: { category: 'State Control' },
      description: 'maxLength for TextInput',
    },
    errorMsg: {
      table: { category: 'Appearance' },
      description: 'errorMsg for TextInput',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Aria label for field. Default is empty string.',
    },
  },
}

const LocationSearchInputStory = (args) => <LocationSearchInput
  {...args}
/>

export const Base = LocationSearchInputStory.bind({})

Base.args = {}

export const BlurCallback = LocationSearchInputStory.bind({})

BlurCallback.args = {
  onBlur: action('location input blurred'),
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.locationsearch.id}
/>
