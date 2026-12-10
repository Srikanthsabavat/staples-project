import { render, screen, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import EasyRewardsLogo from '../../icons/logos/easy-rewards'
import { oversizeIcons } from '../../styles/logoRegistry'
import { Logo } from './Logo'

describe('Logo', () => {
  let ele = null
  beforeAll(() => {
    render(<Logo
      data-testid={defaultProps.testId}
      {...defaultProps}
    />, global.container)
    ele = screen.getByTestId(defaultProps.testId)
  })
  afterEach(() => {
    cleanup()
  })
  it('axe-core: Logo', async () => {
    const { container } = render(
      <Logo
        data-testid={defaultProps.testId}
        name={defaultProps.name}
        color={defaultProps.color}
        height={defaultProps.height}
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Logo
        data-testid={defaultProps.testId}
        name={defaultProps.name}
        color={defaultProps.color}
        height={defaultProps.height}
      />
    )
    expect(component.toJSON()).toMatchSnapshot()
  })
  it('renders an svg', () => {
    expect(ele.nodeName).toBe('svg')
  })
  it('renders the matching direct logo module', () => {
    render(<EasyRewardsLogo
      data-testid="direct-test-logo"
      height={defaultProps.height}
      color={defaultProps.color}
    />)
    expect(screen.getByTestId('direct-test-logo').nodeName).toBe('svg')
  })
  it('has the correct first path', () => {
    expect(ele.children[0].children[0]).toHaveAttribute('d',oversizeIcons[defaultProps.name].paths[0])
  })
  it('renders the correct size based on the viewBox', () => {
    const aspect = oversizeIcons[defaultProps.name].viewWidth / oversizeIcons[defaultProps.name].viewHeight
    const estWidth = defaultProps.height * aspect
    expect(ele).toHaveAttribute('width', `${estWidth}`)
  })
  /*
  it('renders the Easy Rewards v2 logos', () => {
    render(
      <>
        <Logo
          data-testid="easy-rewards-v2"
          name="easy-rewards-v2"
        />
        <Logo
          data-testid="easy-rewards-v2-stacked"
          name="easy-rewards-v2-stacked"
        />
      </>
    )

    expect(screen.getByTestId('easy-rewards-v2').nodeName).toBe('svg')
    expect(screen.getByTestId('easy-rewards-v2-stacked').nodeName).toBe('svg')
    expect(oversizeIcons['easy-rewards-v2-stacked']).toEqual(oversizeIcons['easy-rewards-logo'])
  })
  */
})

// Constants 
const defaultProps = {
  name: 'easy-rewards',
  height: 50,
  color: 'color_black',
  testId: 'test-logo',
}
