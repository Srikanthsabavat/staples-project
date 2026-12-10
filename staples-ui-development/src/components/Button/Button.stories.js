import React from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import AddedToListColorIcon from '../../icons/added-to-list-color'
import ThumbsUpIcon from '../../icons/thumbs-up'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Popover } from '../Popover/Popover'
import { Tooltip } from '../Tooltip/Tooltip'
import { buttonVariants, Button } from './Button'
import { buttonDocs } from './Button.docs'

export default {
  title: 'Components/Forms/Button',
  component: Button,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.button,
      usage: {
        sections: [
          {
            title: 'Use When',
            content: [
              'The action submits, saves, confirms, opens, or changes page state.',
              'The user needs a clear primary or secondary action target.',
              'Icon-only buttons have a short accessible label.',
            ],
          },
          {
            title: 'Avoid When',
            content: [
              'The action is navigation to another page; use Link unless the UI pattern requires a button.',
              'The label would only repeat nearby static text without adding a real action.',
            ],
          },
        ],
      },
      status: {
        uxReview: {
          status: 'needs-review',
          notes: 'Last UX review date has not been recorded yet.',
        },
        staplesUiReview: {
          status: 'needs-review',
          notes: 'Last Staples UI review date has not been recorded yet.',
        },
        manualAccessibilityReview: {
          status: 'needs-review',
          notes: 'Manual keyboard, screen reader, and visible-focus review should be refreshed after the Storybook upgrade lands.',
        },
        documentationReview: {
          status: 'in-progress',
          notes: 'Usage guidance is being reviewed as part of the Storybook modernization work.',
        },
        styledComponentsMigration: {
          status: 'not-started',
        },
      },
    },
    docs: {
      description: {
        component: buttonDocs,
      },
    },
  },
  args: {
    disabled: false,
    size: 'md',
    variant: 'primary',
    label: 'This button has a custom aria label',
    id: 'CustomID',
    className: 'CustomClass',
    selected: false,
  },
  argTypes: {
    disabled: {
      table: { category: 'Appearance' },
      description: 'disabled state of the button',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'there are three possible sizes for the Button',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'styles of the button',
    },
    onClickHandler: {
      table: { category: 'Callback' },
      description: 'callback function on click of button or keydown space or enter',
      action: 'button clicked',
    },
    type: {
      table: { category: 'Markup' },
      description: 'used when button should submit form',
    },
    children: {
      table: { category: 'Appearance' },
      description: 'text and/or icon content of button',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    width: {
      table: { category: 'Appearance' },
      description: 'width defaults to auto, or specify 100%',
    },
    label: {
      table: { category: 'Markup' },
      description: 'aria-label of button',
    },
    preventDefault: {
      table: { category: 'Event' },
      description: 'To stop propagating the event, pass false not handled by component',
    },
    className: {
      table: { category: 'DEPRECATED' },
      description: 'Please use customCSS.',
    },
    iconOnly: {
      table: { category: 'Appearance' },
      description: 'when we use icon only. we need to pass iconOnly props pass as true, it decreases padding and margin',
    },
    qtyBtn: {
      table: { category: 'Appearance' },
      description: 'when we use quantity button only. we need to pass qtyBtn props pass as true, it decreases padding and margin',
    },
    selected: {
      table: { category: 'Appearance' },
      description: 'selected state of the button. its appears in light green color',
      action: 'button selected',
    },
    onKeyDown: {
      table: { category: 'Event' },
      description: 'To trigger the key down event',
    },
    asLink: {
      table: { category: 'Behavior' },
      description: 'To change button as anchor tag',
    },
  },
}

const ButtonStory = (args) => <Button
  {...args}
>
  Button Example
</Button>

export const Base = ButtonStory.bind({})

const ButtonDisabledStory = (args) => (
  <div>
    <Button
      {...args}
      disabled
    >
      Disabled Button Example
    </Button>
  </div>
)

export const DisabledButton = ButtonDisabledStory.bind({})

DisabledButton.args = {
  label: 'disable button Example',
}

const StyledContainer = styled.div`
  padding: 10px;
`

export const AllButtonVariants = () => (
  <>
    <StyledContainer>
      {buttonVariants.map((variant, index) => (
        <Button
          key={index}
          variant={variant}
          size="md"
        >
          <ThumbsUpIcon />
          {variant}
        </Button>
      ))}
      <Button
        variant="primary"
        size="sm"
        iconPosition="right"
      >
        <ThumbsUpIcon />
        Icon on right
      </Button>
      <Button
        variant="text"
        size="md"
        iconOnly
        label="Thumbs up"
      >
        <ThumbsUpIcon />
      </Button>
      <Button
        variant="text"
        size="md"
        iconOnly
        selected
        label="Selected thumbs up"
      >
        <ThumbsUpIcon />
      </Button>
      <Button
        variant="text"
        size="md"
        disabled
      >
        <ThumbsUpIcon />
        Disabled
      </Button>
    </StyledContainer>
    <StyledContainer>
      {buttonVariants.map((variant, index) => (
        <Button
          key={index}
          variant={variant}
          size="sm"
        >
          <ThumbsUpIcon />
          {variant}
        </Button>
      ))}
      <Button
        variant="text"
        size="sm"
        iconOnly
        label="Small thumbs up"
      >
        <ThumbsUpIcon />
      </Button>
      <Button
        variant="text"
        size="sm"
        iconOnly
        selected
        label="Selected small thumbs up"
      >
        <ThumbsUpIcon />
      </Button>
      <Button
        variant="text"
        size="sm"
        disabled
      >
        <ThumbsUpIcon />
        Disabled
      </Button>
    </StyledContainer>
    <StyledContainer>
      {buttonVariants.map((variant, index) => (
        <Button
          key={index}
          variant={variant}
          size="xs"
        >
          <ThumbsUpIcon />
          {variant}
        </Button>
      ))}
      <Button
        variant="text"
        size="xs"
        iconOnly
        label="Extra small thumbs up"
      >
        <ThumbsUpIcon />
      </Button>
      <Button
        variant="text"
        size="xs"
        iconOnly
        selected
        label="Selected extra small thumbs up"
      >
        <ThumbsUpIcon />
      </Button>
      <Button
        variant="text"
        size="xs"
        disabled
      >
        <ThumbsUpIcon />
        Disabled
      </Button>
    </StyledContainer>
  </>
)

export const AllQuantityButtonVariants = () => (
  <StyledContainer>
    <Button
      variant="secondary"
      size="md"
      textColor="color_blue_500"
      qtyBtn
    >
      +2
    </Button>
    <Button
      variant="secondary"
      size="sm"
      textColor="color_blue_500"
      qtyBtn
    >
      +2
    </Button>
    <Button
      variant="secondary"
      size="xs"
      textColor="color_blue_500"
      qtyBtn
    >
      +2
    </Button>
  </StyledContainer>
)

export const DisabledQuantityButtonVariant = () => (
  <StyledContainer>
    <Button
      variant="secondary"
      size="xs"
      textcolor="color_black"
      qtyBtn
      disabled
    >
      +2
    </Button>
  </StyledContainer>
)

export const ButtonVariantWithTooltip = (args) => {
  const { children } = args
  return (
    <StyledContainer>
      <Tooltip
        {...args}
      >
        {children}
      </Tooltip>
    </StyledContainer>
  )
}

ButtonVariantWithTooltip.args = {
  backgroundColor: 'color_white',
  behavior: 'solid',
  children: 'Button with Tooltip',
  id: 'ButtonTooltip',
  position: 'top',
  openModal: false,
  triggerElement: <Button>
    Button Example
  </Button>,
}

export const ButtonVariantWithPopover = (args) => {
  const { children } = args
  return (
    <StyledContainer>
      <Popover
        {...args}
      >
        {children}
      </Popover>
    </StyledContainer>
  )
}

ButtonVariantWithPopover.args = {
  backgroundColor: 'color_white',
  id: 'ButtonPopover',
  children: 'Button with Popover',
  position: 'top',
  openModal: false,
  showCaret: true,
  onHoverPopover: false,
  triggerElement: <Button>
    Button Example
  </Button>,
}

export const ButtonWithDoubleIcon = () => (
  <StyledContainer>
    <Button
      variant="text"
      size="xs"
      iconOnly
      label="Added to list"
    >
      <AddedToListColorIcon />
    </Button>
    <Button
      variant="text"
      size="sm"
      iconOnly
      label="Added to list"
    >
      <AddedToListColorIcon />
    </Button>
    <Button
      variant="text"
      size="md"
      iconOnly
      label="Added to list"
    >
      <AddedToListColorIcon />
    </Button>
    <Button
      variant="text"
      size="xs"
      iconOnly
      selected
      label="Added to list selected"
    >
      <AddedToListColorIcon />
    </Button>
    <Button
      variant="text"
      size="sm"
      iconOnly
      selected
      label="Added to list selected"
    >
      <AddedToListColorIcon />
    </Button>
    <Button
      variant="text"
      size="md"
      iconOnly
      selected
      label="Added to list selected"
    >
      <AddedToListColorIcon />
    </Button>
  </StyledContainer>
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.button.id}
/>
