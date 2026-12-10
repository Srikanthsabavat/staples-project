/* eslint-disable no-console */
import React, { useState } from 'react'
import { fn } from 'storybook/test'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { Button } from '../Button/Button'
import { Accordion } from './Accordion'
import { AccordionDocs, WithHTMLCode } from './Accordion.docs'

export default {
  title: 'Components/Layout/Accordion',
  component: Accordion,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  args: {
    onOpen: fn(), // explicit spy instead of implicit action
    onClose: fn(), // explicit spy instead of implicit action
  },
  argTypes: {
    // describing of each control field
    lock: {
      table: { category: 'State Control' },
      description: 'Lock the accordion in either the open or closed state',
    },
    activeKey: {
      table: { category: 'Appearance' },
      description: 'The activeKey depends on eventKey. If you want to open any accordion Item (As a default) then pass the eventKey id into activeKey.',
    },
    loadingText: {
      table: { category: 'Appearance' },
      description: 'Optional message for the loading content that appears beneath loading spinner. Only available when children is blank; can come in as either a string or HTML.',
    },
    maxHeight: {
      table: { category: 'Appearance' },
      description: 'Pixel amount of the maximum height the container should have and will allow scrolling on overflow. Uses custom scrollbar. If none is given it will default to the height of the given content.',
    },
    maxWidth: {
      table: { category: 'Appearance' },
      description: 'set maxwidth prop if needed',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'Variant will change the background. Default variant is white.',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'Accordion sub-components: Item, Header and Body.',
    },
    renderWhenClosed: {
      table: { category: 'Appearance' },
      description: 'For SSR / SEO. Smaller dom content or render content for SEO.',
    },
    mode: {
      table: { category: 'Appearance' },
      description: 'Allow group to Expand/Open All and Collapse/Close All one at a time , or multiple.',
      options: ['single', 'multiple', 'all'],
      control: {
        type: 'radio',
        labels: {
          single: 'One panel at a time',
          multiple: 'Multiple panels independently',
          all: 'Toggle all panels together',
        },
      },
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    onOpen: {
      table: { category: 'Callbacks' },
      description: 'Callback for when an accordion is opened. Parameter is the index of the accordion item.',
    },
    onClose: {
      table: { category: 'Callbacks' },
      action: 'Accordion closed',
      description: 'Callback for when an accordion is closed.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties. You can pass this prop for sub component (Item, Body and Header) as well',
    },
    dataTimeout: {
      table: { category: 'DEPRECATED' },
      description: 'Removed dataTimeout prop accordion to QA. Confirmed with domain teams, They have not used this prop in development.',
    },
    errorCallback: {
      table: { category: 'DEPRECATED' },
      description: 'It depends on dataTimeout, We removed dataTimeout prop',
    },

    errorText: {
      table: { category: 'DEPRECATED' },
      description: 'It depends on dataTimeout, We removed dataTimeout prop',
    },
    className: {
      table: { category: 'DEPRECATED' },
      description: 'Please use customCSS.',
    },
    showNotificationError: {
      table: { category: 'State Control' },
      description: 'It is Item sub-component prop. It is used to show notification window on close button for accordion and drawer combination.',
    },
    onClickCallBack: {
      table: { category: 'Callbacks' },
      description: 'It is used to show notification window on close button for accordion and drawer combination. Parameters sent with callback (accordionToggle, itemNumber)',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.accordion,
    },
    docs: {
      description: {
        component: AccordionDocs,
      },
    },
  },
}
const textString = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecatest laborum.`

const Counter = styled.span`
  color: ${tokens.dark_gray};
  font-size: ${typography.size.default};
  font-family: ${typography.type.motiva};
  padding-left: 10px;
`

const AccordionTitle = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`
const TitleWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
`

const AccordionNode = () => (
  <TitleWrapper>
    <AccordionTitle>
      <span>
        Accordion Title
      </span>
      <Counter>
        (counter 1 to 5)
      </Counter>
      <span
        style={{ padding: '0 15px' }}
      >
        <Button
          size="sm"
        >
          Here is a button
        </Button>
      </span>
    </AccordionTitle>
  </TitleWrapper>
)

const AccordionStory = (args) => (
  <Accordion
    {...args}
    onOpen={(key) => console.log('Opened:', key)}
    onClose={(key) => console.log('Closed:', key)}
  >
    <Accordion.Item
      eventKey="0"
      subTitle="Headphones, Laptops etc."
    >
      <Accordion.Header>
        <div>
          Title
        </div>
      </Accordion.Header>
      <Accordion.Body>
        {textString}
      </Accordion.Body>
    </Accordion.Item>
  </Accordion>
)

export const Base = AccordionStory.bind({})

const AccordionNodeHTML = (args) => (
  <Accordion
    {...args}
  >
    <Accordion.Item
      eventKey="0"
    >
      <Accordion.Header>
        <AccordionNode />
      </Accordion.Header>
      <Accordion.Body>
        {textString}
      </Accordion.Body>
    </Accordion.Item>
  </Accordion>
)

export const AccordionWithHtmlNode = AccordionNodeHTML.bind({})

AccordionWithHtmlNode.parameters = {
  docs: {
    source: {
      code: WithHTMLCode,
    },
  },
}

const LazyLoadAccordionDemo = (args) => {
  const [lazyLoadText, setLazyLoadText] = useState(null)
  setTimeout(() => {
    const lazyLoadString = textString
    setLazyLoadText(lazyLoadString)
  }, 5000)
  return (
    <Accordion
      {...args}
    >
      <Accordion.Item
        eventKey="0"
      >
        <Accordion.Header>
          Accordion Title (gray variant)
        </Accordion.Header>
        <Accordion.Body>
          {lazyLoadText}
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  )
}

const LazyLoadAccordion = (args) => (
  <LazyLoadAccordionDemo
    {...args}
  />
)

export const AccordionWithLazyLoad = LazyLoadAccordion.bind({})
AccordionWithLazyLoad.args = {
  variant: 'gray',
}

const GroupAccordionExamples = [
  {
    id: '1',
    title: 'Accordion Title #1',
    subTitle: 'Accordion Sub title #1, But what if the sub title was actually really long, like really really long, like really reallllly reallllllllyyyyy!!!!! long.  I mean even longer than that.  way way way way way way way way way way way way way way way way way way way way way way way way bigger',
    content: 'e industrys standard su',
  },
  {
    id: '2',
    title: 'Accordion Title #2',
    subTitle: 'Accordion Sub title #2',
    content: 'e industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap i',
  },
  {
    id: '3',
    title: 'Accordion Title #3',
    subTitle: 'Accordion Sub title #3',
    content: 'e industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap ie industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap i',
  },
  {
    id: '4',
    title: 'Accordion Title #4',
    subTitle: 'Accordion Sub title #4',
    content: 'e industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsu ',
  },
]

const GroupAccordion = (args) => (
  <Accordion
    {...args}
  >
    {GroupAccordionExamples.map((item, index) => (
      <Accordion.Item
        eventKey={item.id}
        key={index}
        subTitle={item.subTitle}
      >
        <Accordion.Header>
          {item.title}
        </Accordion.Header>
        <Accordion.Body>
          {item.content}
        </Accordion.Body>
      </Accordion.Item>
    ))}
  </Accordion>
)

export const AccordionGroup = GroupAccordion.bind({})
AccordionGroup.args = {
  activeKey: '1',
  ariaLabelGroup: 'Accordion group',
}

export const ModeAllAccordionGroup = GroupAccordion.bind({})
ModeAllAccordionGroup.args = {
  mode: 'all',
  ariaLabelGroup: 'Accordion group',
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.accordion.id}
/>
