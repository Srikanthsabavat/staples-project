import React, { useState } from 'react'
import styled from 'styled-components'
import PrintIcon from '../../icons/print'
import RelaxIcon from '../../icons/relax'
import SaveIcon from '../../icons/save'
import SearchIcon from '../../icons/search'
import ShirtIcon from '../../icons/shirt'
import SnowflakeIcon from '../../icons/snowflake'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Selector } from './Selector'

export default {
  title: 'Components/Forms/Selector',
  component: Selector,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.selector,
    },
  },
  argTypes: {
    defaultIndex: {
      table: { category: 'Functionality' },
      description: 'The index selected by default. Default is 0',
    },
    options: {
      table: { category: 'Functionality' },
      description: 'The array of option objects. Color options require value and label, for example { value: \'#000\', label: \'Black\' }. Icon options require icon and label, for example { icon: ShirtIcon, label: \'Shirt\' }. The legacy icon-variant value string is deprecated. Labels provide visible and accessible names.',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'The custom ADA label for the selector as a whole.',
    },
    variant: {
      table: { category: 'Functionality' },
      description: 'The variant of the selector, either color or icon. Default is color',
    },
    onChange: {
      action: 'option clicked.',
      table: { category: 'Callbacks' },
      description: 'Returns index of option clicked',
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
  render: (args, { updateArgs }) => {
    const newOptions = getList(args.variant)
    updateArgs({ options: newOptions })
    return (
      <Selector
        options={newOptions}
        {...args}
      />
    )
  },
}

const Container = styled.div`
  width: 300px;
`

const colorsList = [
  { value: '#DE7BC2', label: 'red color' },
  { value: '#ff9450', label: 'orange color' },
  { value: '#f5be2f', label: 'yellow color' },
  { value: '#8cbf3c', label: 'green color' },
  { value: '#9ab2e1', label: 'blue color' },
  { value: '#757cd2', label: 'purple color' },
]
const iconsList = [
  { icon: ShirtIcon, label: 'Shirt' },
  { icon: SnowflakeIcon, label: 'Snowflake' },
  { icon: RelaxIcon, label: 'Relax' },
  { icon: SearchIcon, label: 'Search' },
  { icon: SaveIcon, label: 'Save' },
  { icon: PrintIcon, label: 'Print' },
]
const longList = [
  ...iconsList,
  ...iconsList,
  ...iconsList,
  ...iconsList,
  ...iconsList,
  ...iconsList,
]
const getList = (variant) => (variant === 'color' ? colorsList : iconsList)
const consoleChange = (index) => console.log('option clicked:', index) // eslint-disable-line no-console

// Base Story
export const Base = {
  args: {
    defaultIndex: 0,
    ariaLabel: 'color selector',
    variant: 'color',
    onChange: consoleChange,
    id: 'color-selector-example',
  }, // creating this explicit render function to update the options based on the variant
  render: (args) => {
    const options = getList(args.variant)
    return (
      <Selector
        options={options}
        {...args}
      />
    )
  },
}

// Color Variant
const ColorSelectorDemo = () => {
  const [curr, setCurr] = useState(0)
  return (
    <>
      <p>
        Current index:
        {curr}
      </p>
      <Selector
        variant="color"
        options={colorsList}
        onChange={(index) => setCurr(index)}
      />
    </>
  )
}

const ColorSelector = (args) => (
  <ColorSelectorDemo
    {...args}
  />
)
export const ColorSelectorStory = ColorSelector.bind({})

// Icon Variant
const IconSelectorDemo = () => {
  const [curr, setCurr] = useState(0)
  return (
    <>
      <p>
        Current index:
        {curr}
      </p>
      <Selector
        variant="icon"
        options={iconsList}
        onChange={(index) => setCurr(index)}
      />
    </>
  )
}

const IconSelector = (args) => (
  <IconSelectorDemo
    {...args}
  />
)
export const IconSelectorStory = IconSelector.bind({})

// In a container with overflow
const ContainerSelector = () => {
  const [, setCurr] = useState(0)
  return (
    <Container>
      <Selector
        variant="icon"
        options={longList}
        onChange={(index) => setCurr(index)}
      />
    </Container>
  )
}
export const ContainerSelectorStory = ContainerSelector.bind({})
