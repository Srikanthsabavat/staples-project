/* eslint-disable react/prop-types */
/* eslint-disable no-console */
import React, { useState } from 'react'
import styled from 'styled-components'
import CheckCircleIcon from '../../icons/check-circle'
import DeclineIcon from '../../icons/decline'
import ShipmentBoxIcon from '../../icons/shipment-box'
import ShipmentDisabledIcon from '../../icons/shipment-disabled'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { ToggleIcon, namedToggles } from './ToggleIcon'

export default {
  title: 'Components/Icons/ToggleIcon',
  component: ToggleIcon,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  argTypes: {
    children: {
      table: { category: 'Functionality' },
      description: 'The two icons the Toggle Icon will switch between. The default icon should come first.',
    },
    name: {
      table: { category: 'Deprecated' },
      description: 'Deprecated. Pass two direct icon elements as children instead.',
    },
    icons: {
      table: { category: 'Deprecated' },
      description: 'Deprecated. Pass two direct icon elements as children instead.',
    },
    namedStates: {
      table: { category: 'Functionality' },
      description: 'Array of two states, where the first string will be the default state, and the second the toggled state. Optional prop for the callback, that will provide the state of the ToggleIcon on click. For example, sending [open,close] will provide the open or close paramter to the callback.',
    },
    size: {
      table: { category: 'Deprecated' },
      description: 'Deprecated. Set size on each direct child icon instead. When omitted, the container follows the active child size (default 40). An explicit legacy size still controls the container.',
    },
    colors: {
      table: { category: 'Deprecated' },
      description: 'Deprecated. Set color on each direct child icon instead.',
    },
    onClickHandler: {
      table: { category: 'Functionality' },
      action: 'Icon toggled, clicked.',
      description: 'The callback will fire on each click by the user and pass the current state of the icon (open/closed) as an index or a named state. Use namedStates prop to define custom states.',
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
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.toggleIcon,
    },
    docs: {
      description: {
        component: 'ToggleIcon displays one of two direct child icons and switches to the other when activated. Put the default icon first, and configure each icon’s color and size directly. The name, icons, colors, and size props are deprecated compatibility paths.',
      },
    },
  },
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  flex-flow: wrap;
`

const ToggleExample = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0 12px;
  justify-content: center;
  align-items: center;
  min-width: 170px;
`

const Label = styled.div`
  text-align: center;
`

const ToggleIconStory = (args) => (
  <ToggleIcon
    {...args}
  >
    <ShipmentBoxIcon
      color="color_red_600"
      size={50}
    />
    <ShipmentDisabledIcon
      color="color_black"
      size={50}
    />
  </ToggleIcon>
)

export const Base = ToggleIconStory.bind({})

Base.args = {
  onClickHandler: (param) => {
    console.log(`received: ${param}`)
  },
  namedStates: ['ship', 'do not ship'],
}

const CustomIconStory = (args) => <ToggleIcon
  {...args}
>
  <CheckCircleIcon
    color="color_green_600"
    size={50}
  />
  <DeclineIcon
    color="color_red_600"
    size={50}
  />
</ToggleIcon>

export const CustomIcon = CustomIconStory.bind({})
CustomIcon.args = {
  namedStates: ['accept', 'decline'],
}

const allNamedToggles = Object.keys(namedToggles)

function ToggleExampleWithState(props) {
  const { name } = props
  const namedToggle = namedToggles[name]
  const [FirstIcon, SecondIcon] = namedToggle.components
  const [currentState, setCurrentState] = useState(namedToggle.namedStates[0])

  const toggleCallback = (newState) => {
    setCurrentState(newState)
  }

  return (
    <ToggleExample>
      <ToggleIcon
        namedStates={namedToggle.namedStates}
        onClickHandler={toggleCallback}
      >
        <FirstIcon
          color={namedToggle.colors[0]}
          size={50}
        />
        <SecondIcon
          color={namedToggle.colors[1]}
          size={50}
        />
      </ToggleIcon>
      <Label>
        name:
        {name}
      </Label>
      <Label>
        namedState:
        {currentState}
      </Label>
    </ToggleExample>
  )
}

const NamedToggleIconsStory = () => (
  <Container>
    {allNamedToggles.map((name, index) => (
      <ToggleExampleWithState
        key={index}
        name={name}
      />
    ))}
  </Container>
)

export const NamedToggleIcons = NamedToggleIconsStory.bind({})
