import React, { useState } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { colorNames } from '../../styles/tokens'
import { Button } from '../Button/Button'
import { Modal } from '../Modal/Modal'
import { Spinner } from './Spinner'

export default {
  title: 'Components/Feedback/Spinner',
  component: Spinner,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    altText: {
      table: { category: 'ADA' },
      description: 'aria-label for the component.',
    },
    color: {
      control: {
        type: 'select',
        options: [...colorNames],
      },
      table: { category: 'Appearance' },
      description: 'Determines the color of the non-Staples themed spinner. The themed spinner uses the theme brand color by default. Use brand for theme-aware brand coloring.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Determines the size for the component.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties.',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.spinner,
    },
    docs: {
      description: {
        component: 'The Spinner component is themed so will show a Staples branded spinner or a generic one. The __color__ prop can override the generic themed spinner color.',
      },
    },
  },
  args: {
    size: 'lg',
  },
}

const SpinnerExample = (args) => <Spinner
  {...args}
/>

export const Base = SpinnerExample.bind({})

const SpinnerModalExampleDemo = () => {
  const [showModal, setShowModal] = useState(false)
  const onClickHandler = () => {
    setShowModal(!showModal)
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
        showModal={showModal}
        hasCloseButton={true}
      >
        <Modal.Header>
          Example with Spinner
        </Modal.Header>
        <Modal.Body>
          <Spinner
            size="lg"
          />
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

const SpinnerModalExample = (args) => (
  <SpinnerModalExampleDemo
    {...args}
  />
)

export const SpinnerInModal = SpinnerModalExample.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.spinner.id}
/>
