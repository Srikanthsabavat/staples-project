import React from 'react'
import styled from 'styled-components'
import AddedPrinterIcon from '../../icons/added-printer'
import AddedPrinterWhiteIcon from '../../icons/added-printer-white'
import AddedToListColorIcon from '../../icons/added-to-list-color'
import ArsIcon from '../../icons/ars'
import ArsGrayIcon from '../../icons/ars-gray'
import AutorestockLogoBottomIcon from '../../icons/autorestock-logo-bottom'
import AutorestockLogoTopIcon from '../../icons/autorestock-logo-top'
import DeliveryTruckIcon from '../../icons/delivery-truck'
import PositiveCheckIcon from '../../icons/positive-check'
import SavedPrinterIcon from '../../icons/saved-printer'
import SavedPrinterWhiteIcon from '../../icons/saved-printer-white'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { tokens } from '../../styles/tokens'
import { DoubleIcon } from './DoubleIcon'
import { StackIcons } from './StackIcons'

export default {
  title: 'Components/Icons/DoubleIcon',
  component: DoubleIcon,
  tags: ['autodocs', 'deprecated', 'a11y-reviewed'],
  argTypes: {
    children: {
      table: { category: 'Functionality' },
      description: 'Legacy layered children. Use StackIcons for direct icon elements; later children appear above earlier ones and may have different sizes.',
    },
    size: {
      table: { category: 'Named Double' },
      description: 'Use with named doubles only. The size in pixels (do not include units).',
    },
    name: {
      table: { category: 'Named Double' },
      description: 'Deprecated. Import the corresponding direct icon module instead.',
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
      axeCore: adaComplianceAxeCoreStatus.doubleIcon,
    },
    docs: {
      description: {
        component: '> **Deprecated:** Import the individual direct module for a named double icon. For a custom layered icon, use `StackIcons` with direct icon modules.\n\nLegacy named icons and custom children remain supported. StackIcons examples below show the migration path; configure each child directly and preserve its order.',
      },
    },
  },
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  flex-flow: wrap;
`

const DoubleExample = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0 12px;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: ${(props) => tokens[props.background] || 'white'};
`

const Label = styled.div`
  text-align: center;
  color: ${(props) => tokens[props.color] || 'black'};
`

const DoubleIconStory = (args) => <StackIcons
  {...args}
>
  <AutorestockLogoTopIcon
    color="brand_staples_blue"
    size={50}
  />
  <AutorestockLogoBottomIcon
    color="color_red_600"
    size={42}
  />
</StackIcons>

export const Base = DoubleIconStory.bind({})

Base.args = {
  id: 'DoubleIconStory',
}

const NamedDoubleIconsStory = () => (
  <Container>
    <DoubleExample>
      <AddedPrinterIcon
        size={50}
      />
      <Label>
        added-printer
      </Label>
    </DoubleExample>
    <DoubleExample>
      <DeliveryTruckIcon
        size={50}
      />
      <Label>
        delivery-truck
      </Label>
    </DoubleExample>
    <DoubleExample
      background="color_black"
    >
      <AddedPrinterWhiteIcon
        size={50}
      />
      <Label
        color="color_white"
      >
        added-printer-white
      </Label>
    </DoubleExample>
    <DoubleExample>
      <SavedPrinterIcon
        size={50}
      />
      <Label>
        saved-printer
      </Label>
    </DoubleExample>
    <DoubleExample
      background="color_green_600"
    >
      <SavedPrinterWhiteIcon
        size={50}
      />
      <Label
        color="color_white"
      >
        saved-printer-white
      </Label>
    </DoubleExample>
    <DoubleExample>
      <ArsIcon
        size={50}
      />
      <Label>
        ars
      </Label>
    </DoubleExample>
    <DoubleExample>
      <ArsGrayIcon
        size={50}
      />
      <Label>
        ars-gray
      </Label>
    </DoubleExample>
    <DoubleExample>
      <AddedToListColorIcon
        size={50}
      />
      <Label>
        added-to-list-color
      </Label>
    </DoubleExample>
    <DoubleExample>
      <PositiveCheckIcon
        size={50}
      />
      <Label>
        positive-check
      </Label>
    </DoubleExample>
  </Container>
)
export const NamedDoubleIcons = NamedDoubleIconsStory.bind({})
