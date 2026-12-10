/* BottomSheet.stories.jsx */
/* eslint-disable no-console */
import React, { useRef } from 'react'
import styled from 'styled-components'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import BottomSheet from './BottomSheet'
import Body from './sub-components/Body'
import Footer from './sub-components/Footer'
import Header from './sub-components/Header'

export default {
  title: 'Components/Overlays/BottomSheet',
  component: BottomSheet,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  argTypes: {
    peekHeight: {
      control: { type: 'number' },
      table: { category: 'Appearance' },
      description: 'Initial height (in px) of the bottom sheet when first opened ("peek").',
    },
    ariaLabel: {
      control: { type: 'text' },
      table: { category: 'Accessibility' },
      description: 'ARIA label for the dialog (announced to screen readers).',
    },
    headerCustomCSS: {
      control: { type: 'text' },
      table: { category: 'Appearance' },
      description: 'Custom CSS injected into the Header section.',
    },
    bodyCustomCSS: {
      control: { type: 'text' },
      table: { category: 'Appearance' },
      description: 'Custom CSS injected into the Body section.',
    },
    footerCustomCSS: {
      control: { type: 'text' },
      table: { category: 'Appearance' },
      description: 'Custom CSS injected into the Footer section.',
    },
    onOpen: {
      action: 'opened',
      table: { category: 'Events' },
      description: 'Fired when the sheet reaches peek height.',
    },
    onClose: {
      action: 'closed',
      table: { category: 'Events' },
      description: 'Fired when the sheet fully closes (off screen).',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.bottomSheet,
    },
    docs: {
      description: {
        component: `
A BottomSheet that opens to a specified **peekHeight**, can expand to full height, and supports drag/swipe gestures to collapse or close.
- **ARIA**: role="dialog", aria-modal="true", and focus trap.
- **Gestures**: drag up to expand, drag down ≥½ peekHeight to close.
- **Imperative API**: \`ref.current.open()\` / \`ref.current.close()\`.
See Material M3 guidelines for Bottom Sheets.`,
      },
    },
  },
}

const DemoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const TemplateDemo = ({
  peekHeight,
  ariaLabel,
  headerCustomCSS,
  bodyCustomCSS,
  footerCustomCSS,
  onOpen,
  onClose,
}) => {
  const sheetRef = useRef(null)

  return (
    <>
      <Button
        onClickHandler={() => sheetRef.current.open()}
      >
        Open Bottom Sheet
      </Button>

      <BottomSheet
        ref={sheetRef}
        peekHeight={peekHeight}
        ariaLabel={ariaLabel}
        onOpen={onOpen}
        onClose={onClose}
      >
        <Header
          customCSS={headerCustomCSS}
        >
          <h2>
            Bottom sheet title and drag handler
          </h2>
        </Header>

        <Body
          customCSS={bodyCustomCSS}
          scrollEndCallback={(e) => {
            console.log('scroll  end', e)
          }}
        >
          <DemoContent>
            <p>
              Drag/swipe the header upward to expand full-screen; drag downward below half of peek height to close.
            </p>
            <p>
              Additional content so you can scroll inside the sheet when expanded.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent convallis metus nec nulla interdum, non tempus nisl aliquet.
            </p>
            <p>
              More content so it becomes scrollable in expanded view.
            </p>
          </DemoContent>
        </Body>

        <Footer
          customCSS={footerCustomCSS}
        >
          <Button
            onClickHandler={() => alert('Save clicked')}
          >
            Save
          </Button>
          <Button
            onClickHandler={() => sheetRef.current.close()}
          >
            Cancel
          </Button>
        </Footer>
      </BottomSheet>
    </>
  )
}

const Template = (args) => (
  <TemplateDemo
    {...args}
  />
)

export const PeekExpandGestures = Template.bind({})
PeekExpandGestures.args = {
  peekHeight: 240,
  ariaLabel: 'Demo Bottom Sheet',
  headerCustomCSS: '',
  bodyCustomCSS: '',
  footerCustomCSS: 'padding: 8px 16px;',
  // onClose: () => console.log('onClose'),
  // onOpen: () => console.log('onOpen')
}
