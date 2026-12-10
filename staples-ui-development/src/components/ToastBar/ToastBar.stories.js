import React, { useState, useRef } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { LoremIpsum } from '../../doc-components/LoremIpsum'
import CogIcon from '../../icons/cog'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import { Drawer } from '../Drawer/Drawer'
import { ToastBar } from './ToastBar'

export default {
  title: 'Components/Feedback/ToastBar',
  component: ToastBar,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    children: {
      table: { category: 'Appearance' },
      description: 'Sets the text of the component.',
    },
    secondLineMsg: {
      table: { category: 'Appearance' },
      description: 'Second roll of copy for messages as variant.',
    },
    delay: {
      table: { category: 'Behavior' },
      description: 'Sets the delay that the component remains visible, in milliseconds.',
    },
    showAnimation: {
      table: { category: 'Behavior' },
      description: 'Sets the animation duration that the component remains visible, in milliseconds.',
    },
    hideAnimation: {
      table: { category: 'Behavior' },
      description: 'Sets the animation duration that the component hide, in milliseconds.',
    },
    onClose: {
      action: 'onClose callback',
      table: { category: 'Callbacks' },
      description: 'Fires on Toastbar close.',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'Sets the style of the component.',
    },

    marginTop: {
      table: { category: 'Appearance' },
      description: 'we need margin from top. we can use the props',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    ariaLabel: {
      table: { category: 'Attributes' },
      description: 'It represent ariaLabel of toastbar',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.toastBar,
    },
  },
}

const ToastBarStorySuccessDemo = (args) => {
  const [isSuccess, setSuccess] = useState(false)

  const onClose = () => {
    setSuccess(false)
  }

  return (
    <>
      <button
        onClick={() => setSuccess(true)}
        type="button"
      >
        Open Toastbar Success
      </button>
      {isSuccess && (
        <ToastBar
          {...args}
          onClose={() => onClose()}
          isSuccess
        >
          Success ToastBar Example
        </ToastBar>
      )}
    </>
  )
}

const ToastBarStorySuccess = (args) => (
  <ToastBarStorySuccessDemo
    {...args}
  />
)

export const Base = ToastBarStorySuccess.bind({})

const ToastBarInsideDrawerDemo = () => {
  const storyRef = useRef()
  const [isSuccess, setSuccess] = useState(false)

  const onClose = () => {
    setSuccess(false)
  }
  return (
    <Drawer
      ref={storyRef}
    >
      <Drawer.Trigger>
        <Button
          variant="primary"
        >
          Drawer Trigger
        </Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>
          <span>
            <CogIcon
              size={20}
              color="color_text_brand"
            />
          </span>
          <div>
            Drawer title which may be long
          </div>
          <Drawer.Close />
        </Drawer.Title>
        <Drawer.StickyHeader>
          Sticky Header content
        </Drawer.StickyHeader>
        <Drawer.Body>
          <div
            style={{ marginTop: '50px' }}
          >
            DEVELOPERS: Use the marginTop prop for ToastBar in the drawer. The title element has a 64px height, so marginTop 64 will show the Toastbar directly underneath the title. When using a sticky header, include its height as well, minimum height of 45px, so the marginTop would be 109.
          </div>
          <Button
            variant="primary"
            onClickHandler={() => setSuccess(!isSuccess)}
          >
            Open Toastbar Success
          </Button>
          {isSuccess && (
            <ToastBar
              ariaLabel="aria-label of toastbar inside drawer"
              marginTop={109}
              onClose={() => onClose()}
            >
              Success ToastBar Example
            </ToastBar>
          )}
          <LoremIpsum
            len={1000}
          />
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  )
}

export const ToastBarInsideDrawer = (args) => (
  <ToastBarInsideDrawerDemo
    {...args}
  />
)

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.toastbar.id}
/>
