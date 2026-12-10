import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { LoremIpsum } from '../../doc-components/LoremIpsum'
import ArrowLeftIcon from '../../icons/arrow-left'
import InformationCircleIcon from '../../icons/information-circle'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { Button } from '../Button/Button'
import { Card } from '../Card/Card'
import { Drawer } from '../Drawer/Drawer'
import { popupAccessibilityDescription } from '../Popover/Popover.docs'
import { Tooltip } from './Tooltip'
import { TooltipAccessibility } from './Tooltip.docs'

export default {
  title: 'Components/Overlays/Tooltip',
  component: Tooltip,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  args: {
    onHoverPopover: true,
  },
  argTypes: {
    ariaLabel: {
      table: { category: 'Tooltip ADA' },
      description: 'Fallback name for unnamed triggers or dialogs without a referenced trigger.',
    },
    ariaRole: {
      table: { category: 'Tooltip ADA' },
      description: 'Role for the trigger wrapper and non-native triggers without an explicit role. Does not set the popup role. Usually leave unset.',
    },
    showOnFocus: {
      table: { category: 'Tooltip ADA', defaultValue: { summary: 'true' } },
      description: 'Opens on keyboard focus. Does not change the popup role.',
    },
    onHoverPopover: {
      table: { category: 'Tooltip Behavior' },
      control: 'boolean',
      description: 'Opens on hover. This is a boolean setting, not an event callback.',
    },
    maxWidth: {
      table: { category: 'Tooltip Appearance' },
      description: 'Sets max width of Tooltip',
    },
    openModal: {
      table: { category: 'Tooltip Behavior' },
      description: 'Opens the popup. Does not make it modal.',
    },
    backgroundColor: {
      table: { category: 'Tooltip Appearance' },
      description: 'background color of tooltip',
      control: {
        type: 'select',
        options: [...colorNames],
      },
    },
    behavior: {
      table: { category: 'Tooltip Behavior' },
      description: `float: simple tooltip follows mouse<br/>
      solid: sets tooltip according to position prop`,
      options: ['float', 'solid'],
      control: { type: 'radio' },
    },
    position: {
      table: { category: 'Tooltip Behavior' },
      description: 'Tooltip placement around element',
      options: ['top', 'right', 'bottom', 'left'],
      control: { type: 'radio' },
    },
    id: {
      table: { category: 'Required' },
      description: 'Unique id that binds trigger element to Tooltip component.',
    },
    children: {
      table: { category: 'Required' },
      description: 'Popup content. Plain help uses tooltip; enabled links or controls use dialog.',
    },
    triggerElement: {
      table: { category: 'Required' },
      control: false,
      description: 'Element that triggers tooltip',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    delayHide: {
      table: { category: 'Tooltip Behavior' },
      description: 'User can set delayHide in microseconds to delay in Hide of Tooltip',
    },
    isDisabledTriggerElement: {
      table: { category: 'Tooltip ADA' },
      description: 'To support disabled trigger element for ADA',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.tooltip,
      accessibility: {
        content: <TooltipAccessibility />,
      },
    },
    controls: {
      exclude: ['arrowColor', 'textColor'],
    },
    docs: {
      description: {
        component: popupAccessibilityDescription,
      },
    },
  },
}

const StoryContainer = styled.div`
  margin: 5vh auto;
  min-width: 90px;
  width: 15vw;
`

const TooltipDemo = (args) => {
  const { children } = args

  return (
    <StoryContainer>
      <Tooltip
        {...args}
      >
        {children}
      </Tooltip>
    </StoryContainer>
  )
}

export const Base = (args) => <TooltipDemo
  {...args}
/>

Base.args = {
  backgroundColor: 'color_white',
  behavior: 'solid',
  children: 'Here is the tooltip text contents.',
  id: 'cardTooltip',
  position: 'top',
  openModal: false,
  onHoverPopover: true,
  ariaLabel: 'Card tooltip details',
  triggerElement: <Card>
    Card Example for tooltip
  </Card>,
}

export const Input = (args) => <TooltipDemo
  {...args}
/>

Input.args = {
  ...Base.args,
  id: 'inputTooltip',
  ariaLabel: 'Sample input',
  triggerElement: <input
    defaultValue="Sample Input"
  />,
}

export const WithLinkContent = (args) => <TooltipDemo
  {...args}
/>

WithLinkContent.args = {
  ...Base.args,
  id: 'tooltipWithLink',
  triggerElement: <Card>
    Tooltip with link
  </Card>,
  children: (
    <>
      Learn more in
      {' '}
      <a
        href="https://www.staples.com"
        target="_blank"
        rel="noreferrer"
      >
        Staples Help Center
      </a>
      .
    </>
  ),
}

export const IconOnlyTrigger = (args) => <TooltipDemo
  {...args}
/>

IconOnlyTrigger.args = {
  ...Base.args,
  id: 'iconOnlyTooltip',
  ariaLabel: 'More information',
  triggerElement: (
    <span>
      <InformationCircleIcon
        size={20}
        color="color_gray_400"
      />
    </span>
  ),
  children: 'Additional information about this field.',
}

const DrawerTooltipDemo = () => {
  return (
    <Drawer
      arialabel="Drawer title which may be long"
      centerTitle
    >
      <Drawer.Trigger>
        <Button
          variant="primary"
          id="drawer-trigger-button1"
        >
          Open Drawer
        </Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>
          <span
            id="drawer-title-span1"
          >
            <ArrowLeftIcon
              size={20}
              color="brand_text"
              id="drawer-title-icon1"
            />
          </span>
          <div
            id="drawer-title-div1"
          >
            Drawer with Tooltip
          </div>
          <Drawer.Close />
        </Drawer.Title>
        <Drawer.Body>
          <Tooltip
            id="drawerTooltip"
            behavior="float"
            triggerElement={<Button
              variant="primary"
            >
              Tooltip
            </Button>}
          >
            Tooltip Content
          </Tooltip>
          <LoremIpsum
            len={10000}
            id="drawer-context1"
          />
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  )
}

export const DrawerTooltip = () => <DrawerTooltipDemo />

DrawerTooltip.parameters = {
  docs: {
    story: {
      inline: false,
      height: '650px',
    },
  },
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.tooltip.id}
/>
