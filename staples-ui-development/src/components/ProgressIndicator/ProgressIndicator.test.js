import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { ProgressIndicator } from './ProgressIndicator'

describe('Progress Indicator', () => {
  afterEach(() => {
    cleanup()
  })

  it('axe-core: ProgressIndicator', async () => {
    const { container } = render(
      <ProgressIndicator
        data-testid={defaultProps.testId}
        selectedStep={defaultProps.selectedStep}
        progressSteps={defaultProps.progressSteps}
      >
        ProgressIndicator Example
      </ProgressIndicator>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <ProgressIndicator {...defaultProps}>
        ProgressIndicator Example
      </ProgressIndicator>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('should render without any error', () => {
    render(
      <ProgressIndicator
        data-testid={defaultProps.testId}
        selectedStep={defaultProps.selectedStep}
        progressSteps={defaultProps.progressSteps}
      >
        ProgressIndicator Example
      </ProgressIndicator>
    )
    expect(screen.getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it('ada-functional: all step should have relevant aria-label', () => {
    render(
      <ProgressIndicator
        data-testid={defaultProps.testId}
        selectedStep={defaultProps.selectedStep}
        progressSteps={defaultProps.progressSteps}
      >
        ProgressIndicator Example
      </ProgressIndicator>,
      global.container
    )
    let ele = screen.getAllByRole('progressbar')
    expect(ele[0].getAttribute('aria-label')).toEqual(`${defaultProps.progressSteps[0]}, step 1 of 5`)
  })

  it('labels type check', () => {
    render(
      <ProgressIndicator
        data-testid={defaultProps.testId}
        selectedStep={2}
        progressSteps={defaultProps.progressSteps}
      >
        ProgressIndicator Example
      </ProgressIndicator>,
      global.container
    )

    expect(screen.getByText('Step 1').getAttribute('type')).toEqual('completedLabel')
    expect(screen.getByText('Step 2').getAttribute('type')).toEqual('selectedLabel')
    expect(screen.getByText('Step 3').getAttribute('type')).toEqual('label')
    expect(screen.getByText('Step 3')).toHaveStyle(`color: ${'#4D4D4F'}`)
  })

  it('should update selected step on updating prop', () => {
    const { rerender } = render(
      <ProgressIndicator
        data-testid={defaultProps.testId}
        selectedStep={defaultProps.selectedStep}
        progressSteps={defaultProps.progressSteps}
      >
        ProgressIndicator Example
      </ProgressIndicator>
    )
    expect(screen.getByText('Step 2').getAttribute('type')).toEqual('label')

    rerender(<ProgressIndicator
      selectedStep={2}
      progressSteps={defaultProps.progressSteps}
    />)
    expect(screen.getByText('Step 2').getAttribute('type')).toEqual('selectedLabel')
  })

  it('shows all steps as completed when selectedStep is past the last step', () => {
    render(
      <ProgressIndicator
        progressSteps={defaultProps.progressSteps}
        selectedStep={defaultProps.progressSteps.length + 1}
        version={2}
      />
    )

    const lastStep = screen.getByText('Step 5').parentElement

    expect(lastStep.querySelector('[type="checkIcon"]')).toBeTruthy()
    expect(lastStep.querySelector('svg')).toBeTruthy()
    expect(lastStep.querySelector('[type="complete"].segment')).toBeTruthy()
    expect(screen.queryByRole('progressbar', { current: 'step' })).toBeFalsy()
  })

  it('keeps the last step active until progress moves past it', () => {
    render(
      <ProgressIndicator
        progressSteps={defaultProps.progressSteps}
        selectedStep={defaultProps.progressSteps.length}
        version={2}
      />
    )

    const lastStep = screen.getByText('Step 5').parentElement

    expect(lastStep.querySelector('[type="targetIcon"]')).toBeTruthy()
    expect(lastStep.querySelector('svg')).toBeFalsy()
  })
})

// Constants
const defaultProps = {
  progressSteps: ['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5'],
  selectedStep: 1,
  testId: 'progressIndicator',
}
