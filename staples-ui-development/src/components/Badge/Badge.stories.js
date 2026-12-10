/* eslint-disable react/destructuring-assignment */
import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Badge, badgeTypes } from './Badge'

export default {
  title: 'Components/Display/Badge',
  component: Badge,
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
      description: 'The text that appears in the component.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Determines the size for the component.',
    },
    type: {
      table: { category: 'Appearance' },
      description: 'Determined the Badge type.',
    },
    title: {
      table: { category: 'ADA' },
      description: 'Sets the title and aria-label.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.badge,
    },
    docs: {
      description: {
        component: 'Also see Label component',
      },
    },
  },
}

const BadgeStory = (args) => <Badge
  {...args}
>
  {args.children}
</Badge>

export const Base = BadgeStory.bind({})

Base.args = {
  type: 'product',
  size: 'lg',
  children: 'Badge Example',
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
`

const AllBadgeTypesStory = () => (
  <>
    <Container>
      <h3>
        size sm
      </h3>
      {badgeTypes.map((variant, index) => (
        <Badge
          key={index}
          size="sm"
          type={variant}
        >
          {variant}
        </Badge>
      ))}
    </Container>
    <Container>
      <h3>
        size lg
      </h3>
      {badgeTypes.map((variant, index) => (
        <Badge
          key={index}
          size="lg"
          type={variant}
        >
          {variant}
        </Badge>
      ))}
    </Container>
  </>
)

export const AllBadgeTypes = AllBadgeTypesStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.badge.id}
/>
