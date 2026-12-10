/* eslint-disable react/destructuring-assignment */
import React from 'react'
import { LoremIpsum } from '../../doc-components/LoremIpsum'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { StickyContainer } from './StickyContainer'
import { stickyDocs, stickyCode } from './StickyContainer.docs'

export default {
  title: 'Components/Layout/StickyContainer',
  component: StickyContainer,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  decorators: [
    (Story) => (
      <>
        <LoremIpsum
          len={8000}
        />
        <Story />
        <LoremIpsum
          len={20000}
        />
      </>
    ),
  ],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.stickyContainer,
    },
    docs: {
      description: {
        component: stickyDocs,
      },
      source: {
        code: stickyCode,
      },
    },
  },
  args: {
    backgroundColor: 'color_gray_200',
    children: {},
    stickToAbove: true,
    stickToBelow: false,
    topMargin: 0,
    bottomMargin: 0,
  },
  argTypes: {
    stickToAbove: {
      table: { category: 'Behavoir' },
      description: 'The Sticky Container should stick to the top when scrolled past, scrolling down.',
    },
    stickToBelow: {
      table: { category: 'Behavoir' },
      description: 'The Sticky Container should stick to the bottom when scrolled past, scrolling back up the page.',
    },
    topMargin: {
      table: { category: 'Appearance' },
      description: 'The margin between the top edge of the page and the Sticky Container, when fixed to top.',
    },
    spacer: {
      table: { category: 'Appearance' },
      description: 'The spacer should maintain a space in the page flow which is the height of the Sticky Container when it is fixed to the top or bottom of the page.',
    },
    boxShadow: {
      table: { category: 'Appearance' },
      description: 'Show box-shadow when header is sticky. default value is false.',
    },
    bottomMargin: {
      table: { category: 'Appearance' },
      description: 'The margin between the bottom edge of the page and the , when fixed to bottom.',
    },
    backgroundColor: {
      table: { category: 'Appearance' },
      description: 'Background color of the container.',
    },
    children: {
      table: { category: 'Markup' },
      description: 'The content of the sticky container.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    height: {
      table: { category: 'Functionality' },
      description: 'Send height to prevent the layout shifting. Height prop pass as a number',
    },
  },
}

const StickyContainerStory = (args) => (
  <StickyContainer
    {...args}
  >
    <p>
      Add your content to the Sticky Container's children prop.
    </p>
    <p>
      In order to have the content match page content spacing, and have a 1440px max width, put your sticky content inside a Container component.
    </p>
    <p>
      The topMargin prop will also trigger when the top position of the content less the topMargin amount. This is done to avoid colliding with other top aligned sticky content.
    </p>
  </StickyContainer>
)

export const Base = StickyContainerStory.bind({})
