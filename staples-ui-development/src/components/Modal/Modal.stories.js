
/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/prop-types */
import React, { useState } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import { Modal } from './Modal'
import { ModalDocs, WithHTMLCode } from './Modal.docs'

export default {
  title: 'Components/Overlays/Modal',
  component: Modal,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  argTypes: {
    onClose: {
      action: 'close event called',
      table: { category: 'Callbacks' },
      description: 'Callback function when Modal closes',
    },
    showModal: {
      table: { category: 'Appearance' },
      description: 'Boolean that controls modal open state eg. true. Default is false',
    },
    closeOnBackdropClick: {
      action: 'outside event called',
      table: { category: 'Callbacks' },
      description: 'Boolean that controls whether a click outside closes the modal. Default is true.',
    },
    focusOnModalClosed: {
      table: { category: 'Appearance' },
      description: 'Is a HTMLElement, return focus to the passed in HTMLElement.',
    },
    fullscreen: {
      table: { category: 'Appearance' },
      description: 'Boolean, which when true will make the modal take up entire viewport. Default is false.',
    },
    children: {
      table: { category: 'Markup' },
    },
    hasCloseButton: {
      table: { category: 'Appearance' },
      description: 'Is a Boolean, which makes close button on modal to be hidden/visible.',
    },
    showBackBtn: {
      table: { category: 'Appearance' },
      description: 'Is a Boolean, it removes the back button when set as false. Default is true.',
    },
    ariaLabels: {
      table: { category: 'ADA' },
      description: 'Aria label for the Modal. key/values: btnAriaLabel: "Modal, Back".',
    },
    placement: {
      table: { category: 'Appearance' },
      description: 'set position of modal either center or bottom. Default is center',
    },
    isOverlay: {
      table: { category: 'Appearance' },
      description: 'set ovelay of modal either true or false. Default is true',
    },
    height: {
      table: { category: 'Appearance' },
      description: 'set height of modal body. This prop will be applicable only for bottom modal',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'Unique id for modal.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.modal,
    },
    docs: {
      description: {
        component: ModalDocs,
      },
    },
  },
}

const StyledH2 = styled.h2`
  font-size: 18px;
  line-height: 24px;
  font-weight: 700;
`
const StyledText = styled.p`
  margin-top: 16px;
  font-size: 16px;
  line-height: 24px;
  font-weight: 300;
`
const StyledButtonWrapper = styled.div`
  margin-top: 14px;
  display: flex;
  justify-content: flex-end;
  button {
    margin-bottom: 0;
  }
`

const ModalContent = () => (
  <React.Fragment>
    <StyledText>
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type.
    </StyledText>
  </React.Fragment>
)

const ModalStory = (args) => (
  <Modal
    {...args}
  >
    <Modal.Header>
      <StyledH2>
        Heading
      </StyledH2>
    </Modal.Header>
    <Modal.Body>
      <ModalContent />
      <StyledButtonWrapper>
        <Button
          variant="text"
        >
          Cancel
        </Button>
        <Button
          variant="primary"
        >
          Button
        </Button>
      </StyledButtonWrapper>
    </Modal.Body>
    <Modal.Footer>
      <div>
        Footer
      </div>
    </Modal.Footer>
  </Modal>
)

export const Base = {
  render: (args) => <ModalStory
    {...args}
  />,
  args: {
    showModal: false,
    hasCloseButton: true,
  },
  parameters: {
    docs: {
      source: {
        code: WithHTMLCode,
      },
    },
  },
}

const ModalWithCenterPlacementDemo = (args) => {
  const [showModal, setShowModal] = useState(false)

  const onClickHandler = () => {
    setShowModal((isOpen) => !isOpen)
  }

  return (
    <>
      <Button
        variant="primary"
        size="sm"
        onClickHandler={onClickHandler}
      >
        Open Modal
      </Button>
      <Modal
        {...args}
        showModal={showModal}
        hasCloseButton={true}
      >
        <Modal.Header>
          <StyledH2>
            Heading
          </StyledH2>
        </Modal.Header>
        <Modal.Body>
          <ModalContent />
          <StyledButtonWrapper>
            <Button
              variant="text"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
            >
              Button
            </Button>
          </StyledButtonWrapper>
        </Modal.Body>
        <Modal.Footer>
          <div>
            Footer
          </div>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export const ModalWithCenterPlacement = {
  render: (args) => <ModalWithCenterPlacementDemo
    {...args}
  />,
}

const ModalWithBottomPlacementDemo = (args) => {
  const [showModal, setShowModal] = useState(false)

  const onClickHandler = () => {
    setShowModal((isOpen) => !isOpen)
  }

  return (
    <>
      <Button
        variant="primary"
        size="sm"
        onClickHandler={onClickHandler}
      >
        Open Modal
      </Button>
      <Modal
        {...args}
        showModal={showModal}
        placement="bottom"
        hasCloseButton={true}
      >
        <Modal.Header>
          <StyledH2>
            Heading
          </StyledH2>
        </Modal.Header>
        <Modal.Body>
          <ModalContent />
        </Modal.Body>
        <Modal.Footer>
          <StyledButtonWrapper>
            <Button
              variant="text"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
            >
              Button
            </Button>
          </StyledButtonWrapper>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export const ModalWithBottomPlacement = {
  render: (args) => <ModalWithBottomPlacementDemo
    {...args}
  />,
}

const ChangeNotesDemo = () => (
  <ComponentChangeNotes
    id={components.modal.id}
  />
)

export const ChangeNotes = {
  render: () => <ChangeNotesDemo />,
}
