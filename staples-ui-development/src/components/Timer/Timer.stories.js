import React, { useState } from 'react'
import styled from 'styled-components'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { Timer } from './Timer'

const TimerDemo = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 140px;
  justify-content: center;

  > [role='img'] {
    align-items: center;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`

const TimerStatus = styled.p`
  margin: 0;
`

export default {
  title: 'Components/Feedback/Timer',
  component: Timer,
  tags: ['autodocs', 'stable', 'a11y-reviewed'],
  decorators: [
    (Story) => <TimerDemo>
      <Story />
    </TimerDemo>,
  ],
  argTypes: {
    size: {
      table: { category: 'Appearance' },
      description: 'Diameter of the timer in pixels.',
    },
    stroke: {
      table: { category: 'Appearance' },
      description: 'Width of the progress ring in pixels.',
    },
    start: {
      table: { category: 'Behavior' },
      description: 'Starts the countdown when true. The timer is paused when false.',
    },
    duration: {
      table: { category: 'Behavior' },
      description: 'Countdown duration in milliseconds.',
    },
    endCallback: {
      table: { category: 'Behavior' },
      description: 'Callback invoked when the elapsed time reaches duration.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'Additional CSS applied to the SVG timer.',
    },
  },
  parameters: {
    viewMode: 'docs',
    docs: {
      description: {
        component: 'Timer renders an animated circular countdown. Set start to true to begin the animation, and use duration to control how long it runs. Timer does not render a text label, so place it in an accessible wrapper when the progress meaning needs to be announced.',
      },
    },
  },
  args: {
    customCSS: '',
    duration: 5000,
    id: '',
    size: 100,
    start: false,
    stroke: 5,
  },
}

const TimerStory = (args) => (
  <div
    aria-label="Countdown timer"
    role="img"
  >
    <Timer
      {...args}
    />
  </div>
)

export const Base = TimerStory.bind({})

Base.args = {
  start: true,
}

export const Running = TimerStory.bind({})

Running.args = {
  duration: 5000,
  size: 120,
  start: true,
}

export const Small = TimerStory.bind({})

Small.args = {
  duration: 3000,
  size: 48,
  start: true,
  stroke: 4,
}

const TimerCompletionStory = (args) => {
  const [completed, setCompleted] = useState(false)

  return (
    <div
      aria-label="Countdown timer with completion status"
      role="img"
    >
      <Timer
        {...args}
        endCallback={() => setCompleted(true)}
      />
      <TimerStatus
        role="status"
      >
        {completed ? 'Complete' : 'Counting down'}
      </TimerStatus>
    </div>
  )
}

export const WithCompletionCallback = TimerCompletionStory.bind({})

WithCompletionCallback.args = {
  duration: 3000,
  size: 100,
  start: true,
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.timer.id}
/>
