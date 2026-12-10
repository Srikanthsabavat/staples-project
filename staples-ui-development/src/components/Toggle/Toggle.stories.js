import React, { useRef, useState } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Toggle } from './Toggle'
import { ToggleDocs, ToggleCode } from './Toggle.docs'

export default {
  title: 'Components/Forms/Toggle',
  component: Toggle,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  argTypes: {
    // describing of each control field
    size: {
      table: { category: 'Appearance' },
      description: ' Determines the size of the toggle to use. Currently, there are only two sizes: md and sm',
    },
    disabled: {
      table: { category: 'Appearance' },
      description: 'Determines whether a toggle is disabled',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'Toggle has two variants round and square, Default is round',
    },
    leftText: {
      table: { category: 'Appearance' },
      description: 'Toggle has two part, it represent the leftText prop of square variant',
    },
    rightText: {
      table: { category: 'Appearance' },
      description: 'Toggle has two part, it represent the righText prop of square variant',
    },
    withIcon: {
      table: { category: 'Appearance' },
      description: 'Toggle has icon in square variant, default value true',
    },
    onSelected: {
      action: 'toggle selected',
      table: { category: 'Callbacks' },
      description: 'Fires when Toggle is either checked or unchecked. Parameters sent with callback (isChecked) <br> When left toggle is selected, onSelected should provide "false" <br> When right toggle is selected, onSelected should provide "true"',
    },
    onChange: {
      action: 'toggle checked',
      table: { category: 'Callbacks' },
      description: 'Use this prop for formik. Fires when Toggle is either checked or unchecked. Parameters sent with callback (e, isChecked) <br> When left toggle is selected, onSelected should provide "false" <br> When right toggle is selected, onChange should provide "true"',
    },
    selected: {
      table: { category: 'Dynamic Options' },
      description: 'Determines whether a toggle defaults to on or off for initial state',
    },
    ariaLabel: {
      table: { category: 'ADA' },
      description: 'Label used for screen readers and accessibility',
    },
    children: {
      table: { disable: true },
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.toggle,
    },
    docs: {
      description: {
        component: ToggleDocs,
      },
      source: {
        code: ToggleCode,
      },
    },
  },
}

const ToggleStory = (args) => (
  <Toggle
    {...args}
    leftText="Personal"
    rightText="Shared"
    ariaLabel="toggle"
  >
    <Toggle.Button />
    <Toggle.Text>
      text
    </Toggle.Text>
  </Toggle>
)

export const Base = ToggleStory.bind({})

const ToggleWithTextStory = (args) => (
  <React.Fragment>
    {/* text on right */}
    <Toggle
      {...args}
    >
      <Toggle.Button />
      <Toggle.Text>
        text
      </Toggle.Text>
    </Toggle>
    {/* text on left */}
    <Toggle
      {...args}
    >
      <Toggle.Text>
        text
      </Toggle.Text>
      <Toggle.Button />
    </Toggle>
  </React.Fragment>
)

export const ToggleWithText = ToggleWithTextStory.bind({})

const ToggleWithSquareButtonStory = (args) => (
  <Toggle
    {...args}
    variant="square"
    leftText="Personal"
    rightText="Share with the world!"
  >
    <Toggle.Button />
  </Toggle>
)

export const ToggleWithSquareButton = ToggleWithSquareButtonStory.bind({})

/**
 * Imperative API test story
 */
const ImperativeTemplateDemo = (args) => {
  const ref = useRef(null)
  const [value, setValue] = useState(args.selected ?? false)

  const setOn = () => {
    ref.current?.setChecked(true)
    setValue(true)
  }
  const setOff = () => {
    ref.current?.setChecked(false)
    setValue(false)
  }
  const flip = () => {
    ref.current?.toggle()
    setValue(ref.current?.getChecked?.() ?? value)
  }
  const read = () => {
    const v = ref.current?.getChecked?.()
    // eslint-disable-next-line no-alert
    alert(`getChecked(): ${v}`)
  }

  return (
    <div
      style={{ display: 'grid', gap: '12px', maxWidth: 320 }}
    >
      <Toggle
        ref={ref}
        {...args}
        leftText="Personal"
        rightText="Shared"
        ariaLabel="toggle"
      >
        <Toggle.Button />
        <Toggle.Text>
          text
        </Toggle.Text>
      </Toggle>

      <div
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
      >
        <button
          type="button"
          onClick={setOn}
        >
          setChecked(true)
        </button>
        <button
          type="button"
          onClick={setOff}
        >
          setChecked(false)
        </button>
        <button
          type="button"
          onClick={flip}
        >
          toggle()
        </button>
        <button
          type="button"
          onClick={read}
        >
          getChecked()
        </button>
      </div>

      <div
        style={{ fontSize: 12 }}
      >
        Local mirror state:
        {String(value)}
      </div>
    </div>
  )
}

const ImperativeTemplate = (args) => (
  <ImperativeTemplateDemo
    {...args}
  />
)

export const ImperativeAPI = ImperativeTemplate.bind({})
ImperativeAPI.args = {
  selected: false,
  size: 'md',
  variant: 'round',
  disabled: false,
  withIcon: true,
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.toggle.id}
/>
