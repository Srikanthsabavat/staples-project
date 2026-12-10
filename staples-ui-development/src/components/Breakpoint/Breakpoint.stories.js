
import React, { useState } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { tokens } from '../../styles/tokens'
import { useWindowDimensions, useBreakpoint } from '../../utility/CustomHooks'
import { getBreakpoint } from '../../utility/helpers'
import { Breakpoint } from './Breakpoint'

const BREAKPOINT_VIEWPORTS = {
  xs: {
    name: 'Breakpoints: extra extra small (xxs)',
    styles: {
      width: '360px',
      height: '500px',
    },
  },
  sm: {
    name: 'Breakpoints: extra small (xs)',
    styles: {
      width: '600px',
      height: '500px',
    },
  },
  md: {
    name: 'Breakpoints: small (sm)',
    styles: {
      width: '820px',
      height: '500px',
    },
  },
  lg: {
    name: 'Breakpoints: medium (md)',
    styles: {
      width: '1024px',
      height: '500px',
    },
  },
  xl: {
    name: 'Breakpoints: large (lg)',
    styles: {
      width: '1440px',
      height: '500px',
    },
  },
}

export default {
  title: 'Components/Layout/Breakpoint',
  component: Breakpoint,
  tags: ['autodocs', 'stable'],
  argTypes: {
    onBreakpointChange: {
      description: 'expects callback function returns breakpoint',
    },
    onResize: {
      description: 'expects callback function returns window inner width',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.breakpoint,
    },
    viewport: {
      viewports: BREAKPOINT_VIEWPORTS,
      defaultViewport: 'xl',
    },
    docs: {
      description: {
        component: 'Change viewport in canvas mode to see different Breakpoints',
      },
    },
    controls: { hideNoControlsWarning: true },
  },
}

const BreakpointStoryDemo = () => {
  // initialize values
  const [currSize, setCurrSize] = useState(window.innerWidth)
  const [currBreakpoint, setCurrBreakpoint] = useState(getBreakpoint())

  // callbacks for display purposes
  const breakpointCallback = (breakpoint) => {
    setCurrBreakpoint(breakpoint)
  }

  const resizeCallback = (size) => {
    setCurrSize(size)
  }

  return (
    <>
      {/** actual component */}
      <Breakpoint
        onResize={resizeCallback}
        onBreakpointChange={breakpointCallback}
      />
      {/** display callback values */}
      <div>
        <p>
          The current window size is:
          {currSize}
        </p>
      </div>

      <div>
        <p>
          The current breakpoint is:
          {currBreakpoint}
        </p>
      </div>
    </>
  )
}

const BreakpointStory = (args) => (
  <BreakpointStoryDemo
    {...args}
  />
)

export const Component = BreakpointStory.bind({})

const BreakpointHookStory = () => {
  // initialize values
  const { width, height } = useWindowDimensions()
  const breakpoint = useBreakpoint()

  return (
    <>
      {/** display hook values */}
      <div>
        <p>
          The current window size is:
          {' '}
          {width}
          {' '}
          X
          {' '}
          {height}
        </p>
      </div>

      <div>
        <p>
          The current breakpoint is:
          {breakpoint}
        </p>
      </div>
    </>
  )
}

export const Hook = BreakpointHookStory.bind({})

const BreakpointExampleStory = () => {
  const BREAKPOINT_COLORS = {
    lg: tokens.color_red_200,
    md: tokens.color_teal_200,
    sm: tokens.color_navy_200,
    xs: tokens.color_green_200,
  }

  const BREAKPOINT_BORDER_COLORS = {
    lg: tokens.color_red_600,
    md: tokens.color_teal_600,
    sm: tokens.color_navy_600,
    xs: tokens.color_green_600,
  }

  const BREAKPOINT_SIZES = {
    lg: '1440px',
    md: '1024px',
    sm: '820px',
    xs: '600px',
  }

  const BREAKPOINT_NUM = {
    lg: 1440,
    md: 1024,
    sm: 820,
    xs: 600,
  }

  const SectionStyles = (size) => ({
    border: `2px solid ${BREAKPOINT_BORDER_COLORS[size]}`,
    backgroundColor: BREAKPOINT_COLORS[size],
    margin: '0 0 20px',
    width: BREAKPOINT_SIZES[size],
    height: '50px',
  })

  const CombinedStyles = (size, prev) => ({
    border: `2px solid ${BREAKPOINT_BORDER_COLORS[size]}`,
    backgroundColor: BREAKPOINT_COLORS[size],
    margin: '0 0 20px',
    width: String(BREAKPOINT_NUM[size] - (BREAKPOINT_NUM[prev] === undefined ? 0 : BREAKPOINT_NUM[prev])).concat('px'),
    height: '50px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  })

  return (
    <>
      <h2>
        <u>
          Breakpoint Breakdowns
        </u>
      </h2>
      <section
        style={SectionStyles('xs')}
      >
        <h3>
          XS Breakpoint
        </h3>
        <div
          style={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <b>
            360px
          </b>
          <b>
            600px
          </b>
        </div>
      </section>
      <section
        style={SectionStyles('sm')}
      >
        <h3>
          SM Breakpoint
        </h3>
        <div
          style={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <b>
            601px
          </b>
          <b>
            820px
          </b>
        </div>
      </section>
      <section
        style={SectionStyles('md')}
      >
        <h3>
          MD Breakpoint
        </h3>
        <div
          style={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <b>
            821px
          </b>
          <b>
            1024px
          </b>
        </div>
      </section>
      <section
        style={SectionStyles('lg')}
      >
        <h3>
          LG Breakpoint
        </h3>
        <div
          style={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <b>
            1025px
          </b>
          <b>
            1440px
          </b>
        </div>
      </section>
      <h2>
        <u>
          Breakpoints Combined
        </u>
      </h2>
      <div
        style={{ width: '1440px' }}
      >
        <span
          style={CombinedStyles('xs')}
        >
          <b>
            XS - (360px - 600px)
          </b>
        </span>
        <span
          style={CombinedStyles('sm', 'xs')}
        >
          <b>
            SM - (601px - 820px)
          </b>
        </span>
        <span
          style={CombinedStyles('md', 'sm')}
        >
          <b>
            MD - (821px - 1024px)
          </b>
        </span>
        <span
          style={CombinedStyles('lg', 'md')}
        >
          <b>
            LG - (1025px - 1440px)
          </b>
        </span>
      </div>
    </>
  )
}

export const Examples = BreakpointExampleStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.breakpoint.id}
/>
