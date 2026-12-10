import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { LoremIpsum } from '../../doc-components/LoremIpsum'
import ArrowLeftIcon from '../../icons/arrow-left'
import EmailIcon from '../../icons/email'
import FacebookIcon from '../../icons/facebook'
import PinterestIcon from '../../icons/pinterest'
import PrintIcon from '../../icons/print'
import TwitterIcon from '../../icons/twitter'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { Button } from '../Button/Button'
import { Card } from '../Card/Card'
import { Drawer } from '../Drawer/Drawer'
import { Popover } from './Popover'
import { popupAccessibilityDescription } from './Popover.docs'

export default {
  title: 'Components/Overlays/Popover',
  component: Popover,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    globalEventOff: {
      table: { category: 'Popover Behavior' },
      description: 'Popover global event close',
    },
    ariaLabel: {
      table: { category: 'Popover ADA' },
      description: 'Fallback name for unnamed triggers or dialogs without a referenced trigger.',
    },
    ariaRole: {
      table: { category: 'Popover ADA' },
      description: 'Role for the trigger wrapper and non-native triggers without an explicit role. Does not set the popup role. Usually leave unset.',
    },
    maxWidth: {
      table: { category: 'Popover Appearance' },
      description: 'Sets max width of Popover',
    },
    openModal: {
      table: { category: 'Popover Behavior' },
      description: 'Opens the popup. Does not make it modal.',
    },
    hasCloseButton: {
      table: { category: 'Popover Behavior' },
      description: 'Adds a close button and selects the dialog role. Closing returns focus to the trigger.',
    },
    onClose: {
      action: 'Popover closed.',
      table: { category: 'Callbacks' },
      description: 'Callback for when Popover closes',
    },
    analyticsCallBack: {
      action: 'trigger on children.',
      table: { category: 'Callbacks' },
      description: 'Function, if you pass the prop, the call back will trigger on the children.',
    },
    children: {
      description: 'Popup content. Plain help uses tooltip; enabled links or controls use dialog.',
    },
    triggerElement: {
      control: false,
      description: 'Element that triggers popover',
    },
    showOnFocus: {
      table: { category: 'Popover ADA', defaultValue: { summary: 'false' } },
      description: 'Opens on keyboard focus. Does not change the popup role.',
    },
    backgroundColor: {
      table: { category: 'Popover Appearance' },
      description: 'background color of popover',
      options: [...colorNames],
      control: {
        type: 'select',
      },
    },
    position: {
      table: { category: 'Popover Behavior' },
      description: 'Popover placement around element',
      options: ['top', 'right', 'bottom', 'left'],
      control: { type: 'radio' },
    },
    showCaret: {
      table: { category: 'Popover Appearance' },
      description: 'Toggles visibility of Popover caret (arrow)',
    },
    scrollHide: {
      table: { category: 'Popover Appearance' },
      description: 'Hide Popover on Scroll',
    },
    onHoverPopover: {
      table: { category: 'Popover Appearance' },
      description: 'Popover will show on hover. onHoverPopover props pass as true',
    },
    shouldStopPropagation: {
      table: { category: 'Popover Behavior' },
      description: 'Popover event propagation handling',
    },
    isShallowRender: {
      table: { category: 'Popover Behavior' },
      description: 'Popover rendering handled in case of shallow render',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.popover,
    },
    controls: {
      exclude: ['arrowColor', 'textColor'],
    },
    docs: {
      description: {
        component: popupAccessibilityDescription,
      },
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    delayHide: {
      table: { category: 'Popover Behavior' },
      description: 'User can set delayHide in microseconds to delay in Hide of Popover',
    },
  },
}

const PopoverStory = (args) => {
  const { children } = args

  const StoryContainer = styled.div`
    margin: 5vh auto;
    min-width: 90px;
    width: 15vw;
  `
  return (
    <StoryContainer>
      <Popover
        {...args}
      >
        {children}
      </Popover>
    </StoryContainer>
  )
}

export const Base = PopoverStory.bind({})

Base.args = {
  backgroundColor: 'color_white',
  children: 'Popover text',
  id: 'cardPopover',
  position: 'top',
  openModal: false,
  showCaret: true,
  onHoverPopover: false,
  triggerElement: <Card
    isClickable
  >
    Card Example
  </Card>,
  showOnFocus: false,
  behavior: 'solid',
  scrollHide: true,
}

export const WithLinkContent = PopoverStory.bind({})

WithLinkContent.args = {
  ...Base.args,
  id: 'popoverWithLink',
  triggerElement: <Card
    isClickable
  >
    Popover with link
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

export const WithFormControls = PopoverStory.bind({})

WithFormControls.args = {
  ...Base.args,
  id: 'popoverWithFormControls',
  maxWidth: 240,
  triggerElement: <button
    type="button"
  >
    Example preferences
  </button>,
  children: (
    <>
      <label>
        Example note
        <textarea
          defaultValue="Edit this note"
        />
      </label>
      <label>
        <input
          type="checkbox"
        />
        Email updates
      </label>
    </>
  ),
}

const CloseButtonIconRow = styled.div`
  align-items: center;
  display: flex;
  gap: 28px;
  justify-content: center;
  padding: 20px 20px;
`

export const WithCloseButton = PopoverStory.bind({})

WithCloseButton.args = {
  ...Base.args,
  children: (
    <CloseButtonIconRow>
      <FacebookIcon
        size={20}
      />
      <TwitterIcon
        size={20}
      />
      <PinterestIcon
        size={20}
      />
      <EmailIcon
        size={20}
      />
      <PrintIcon
        size={20}
      />
    </CloseButtonIconRow>
  ),
  id: 'popoverWithCloseButton',
  hasCloseButton: true,
  maxWidth: 400,
  openModal: true,
}

const DrawerPopoverStory = () => {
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
              color="color_text_brand"
              id="drawer-title-icon1"
            />
          </span>
          <div
            id="drawer-title-div1"
          >
            Drawer with Popover
          </div>
          <Drawer.Close />
        </Drawer.Title>
        <Drawer.Body>
          <Popover
            behavior="float"
            triggerElement={<Button
              variant="primary"
            >
              Popover
            </Button>}
          >
            Popover Content
          </Popover>
          <LoremIpsum
            len={10000}
            id="drawer-context1"
          />
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  )
}

export const DrawerPopover = DrawerPopoverStory.bind({})

DrawerPopover.parameters = {
  docs: {
    story: {
      inline: false,
      height: '650px',
    },
  },
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.popover.id}
/>
