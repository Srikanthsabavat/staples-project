/* eslint-disable react/destructuring-assignment */
import React from 'react'
import styled from 'styled-components'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { typography } from '../../styles/fonts'
import { Card } from '../Card/Card'
import { UtilityGrid } from './UtilityGrid'
// import { components } from '../../release-notes/versions'
// import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'

export default {
  title: 'Components/Layout/UtilityGrid',
  component: UtilityGrid,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties.',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'Should contain 5 Card elements with content.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.utilityGrid,
    },
    docs: {
      description: {
        component: 'A 5 card CSS Grid element that will configure itself based on the viewport and order and align the cards it&apos;s given',
      },
    },
  },
}

const Big = styled.div`
  font-family: ${typography.type.motiva_extra_bold};
  font-size: 2.5em;
  text-align: center;
  width: 100%;
`

const UtilityGridStory = (args) => (
  <UtilityGrid
    {...args}
  >
    <Card
      backgroundColor="color_green_200"
      margin={0}
    >
      <Big>
        1
      </Big>
    </Card>
    <Card
      backgroundColor="color_pink_200"
      margin={0}
    >
      <Big>
        2
      </Big>
    </Card>
    <Card
      backgroundColor="color_blue_100"
      margin={0}
    >
      <Big>
        3
      </Big>
    </Card>
    <Card
      backgroundColor="color_yellow_200"
      margin={0}
    >
      <Big>
        4
      </Big>
    </Card>
    <Card
      backgroundColor="color_navy_200"
      margin={0}
    >
      <Big>
        5
      </Big>
    </Card>
  </UtilityGrid>
)

export const Base = UtilityGridStory.bind({})

// export const ChangeNotes = () => (
//   <ComponentChangeNotes id={components.UtilityGrid.id} />
// )
