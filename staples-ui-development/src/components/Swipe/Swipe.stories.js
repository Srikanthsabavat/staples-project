import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Swipe } from './Swipe'
import { docPage, docs, codeExample } from './Swipe.docs'

export default {
  title: 'Utilities/Swipe',
  component: Swipe,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'canvas',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.swipe,
    },
    docs: {
      description: {
        component: docs, // docs is string in MD format
      },
      page: docPage,
      source: {
        code: codeExample,
      },
    },
  },
  args: {},
  argTypes: {
    onSwipeForward: {
      name: 'onSwipeForward',
      type: { name: 'Func', required: false },
      description: 'Function that would be called on Swipe Forward',
      table: {
        category: 'Callbacks',
        type: {
          summary: 'func',
        },
        defaultValue: { summary: () => {} },
      },
      control: {
        type: null,
      },
    },
    onSwipeBack: {
      name: 'onSwipeBack',
      type: { name: 'Func', required: false },
      description: 'Function that would be called on Swipe Back',
      table: {
        category: 'Callbacks',
        type: {
          summary: 'func',
        },
        defaultValue: { summary: () => {} },
      },
      control: {
        type: null,
      },
    },
    children: {
      name: 'children',
      type: { name: 'node', required: true },
      defaultValue: <div />,
      description: 'Children component',
      table: {
        type: {
          summary: 'node',
        },
        control: {
          type: 'function',
        },
      },
    },
  },
}

const SwipeContent = styled.div`
  font-size: 10em;
  color: rgba(0, 0, 0, 0.3);
  height: 500px;
  text-align: center;
  user-select: none;
  padding-top: 10%;
`

const SwipeTemplate = (args) => (
  <Swipe
    {...args}
  >
    <SwipeContent>
      Swipe it
    </SwipeContent>
  </Swipe>
)

export const Default = SwipeTemplate.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.swipe.id}
/>
