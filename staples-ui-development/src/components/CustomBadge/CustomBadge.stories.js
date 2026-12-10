/* eslint-disable react/destructuring-assignment */
import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { CustomBadge } from './CustomBadge'
import { CustomBadgeDocs } from './CustomBadge.docs'
import { badgeColorNames } from './CustomBadgeColors'

export default {
  title: 'Components/Display/CustomBadge',
  component: CustomBadge,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    color: {
      control: {
        type: 'select',
        options: [...badgeColorNames],
      },
      table: { category: 'Appearance' },
      description: 'Determines the border , background and text - color combination for the component.',
    },
    badgeStyle: {
      table: { category: 'Appearance' },
      description: 'Determines the background fill style for the component.',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'The text that appears in the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Determines the size for the component.',
    },
    title: {
      table: { category: 'ADA' },
      description: 'Sets the title and aria-label.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.customBadge,
    },
    docs: {
      description: {
        component: CustomBadgeDocs,
      },
    },
  },
}

const BadgeStory = (args) => <CustomBadge
  {...args}
>
  {args.children}
</CustomBadge>

export const Base = BadgeStory.bind({})

Base.args = {
  color: 'red',
  size: 'lg',
  children: 'Badges',
  badgeStyle: 'outline',
}

const Container = styled.div`
  display: flex;
`
const ContainerItem = styled.div`
  margin: 8px;
`

const AllBadgeTypesStory = () => (
  <>
    <div>
      <h3>
        Large Solid
      </h3>
      <hr />
      <Container>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="solid"
            color="red"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="solid"
            color="green"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="solid"
            color="yellow"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="solid"
            color="blue"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="solid"
            color="orange"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="solid"
            color="magenta"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="solid"
            color="gray"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
      </Container>
    </div>
    <div>
      <h3>
        Large Outline
      </h3>
      <hr />
      <Container>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="outline"
            color="red"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="outline"
            color="green"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="outline"
            color="yellow"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="outline"
            color="blue"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="outline"
            color="orange"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="outline"
            color="magenta"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="lg"
            badgeStyle="outline"
            color="gray"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
      </Container>
    </div>
    <div>
      <h3>
        Small Solid
      </h3>
      <hr />
      <Container>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="solid"
            color="red"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="solid"
            color="green"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="solid"
            color="yellow"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="solid"
            color="blue"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="solid"
            color="orange"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="solid"
            color="magenta"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="solid"
            color="gray"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
      </Container>
    </div>
    <div>
      <h3>
        Small Outline
      </h3>
      <hr />
      <Container>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="outline"
            color="red"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="outline"
            color="green"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="outline"
            color="yellow"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="outline"
            color="blue"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="outline"
            color="orange"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="outline"
            color="magenta"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
        <ContainerItem>
          <CustomBadge
            size="sm"
            badgeStyle="outline"
            color="gray"
          >
            Badges
          </CustomBadge>
        </ContainerItem>
      </Container>
    </div>
  </>
)

export const AllBadgeTypes = AllBadgeTypesStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.badge.id}
/>
