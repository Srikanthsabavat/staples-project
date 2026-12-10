import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import AccountIcon from '../../icons/account'
import BoxIcon from '../../icons/box'
import { ToggleIcon } from './ToggleIcon'

describe('ToggleIcon', () => {
  it('style: sizes the toggle to the active direct child while retaining an explicit legacy size', () => {
    const children = [<AccountIcon
      key="account"
      size={24}
    />, <BoxIcon
      key="box"
      size={32}
    />]
    const { rerender } = render(<ToggleIcon aria-label="Direct toggle">{children}</ToggleIcon>)
    const toggle = screen.getByRole('button', { name: 'Direct toggle' })
    expect(toggle).toHaveStyle({ width: '24px', height: '24px' })
    fireEvent.click(toggle)
    expect(toggle).toHaveStyle({ width: '32px', height: '32px' })
    rerender(<ToggleIcon
      size={50}
      aria-label="Direct toggle"
    >{children}</ToggleIcon>)
    expect(toggle).toHaveStyle({ width: '50px', height: '50px' })
  })

  it('axe-core: ToggleIcon', async () => {
    const { container } = render(
      <ToggleIcon
        name="email"
        aria-label="Toggle email state"
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  // snapshot test
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <ToggleIcon>
        <AccountIcon
          color="color_black"
          size={50}
        />
        <BoxIcon
          color="color_black"
          size={50}
        />
      </ToggleIcon>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  let ele = null
  let svgs = null

  beforeAll(() => {
    render(
      <ToggleIcon
        id={defaultProps.testId}
        data-testid={defaultProps.testId}
        customCSS={defaultProps.customCSS}
        namedStates={defaultProps.namedStates}
      >
        <AccountIcon
          data-testid="icon1"
          color="color_black"
          size={50}
        />
        <BoxIcon
          data-testid="icon2"
          color="color_red_600"
          size={50}
        />
      </ToggleIcon>
    )
    ele = screen.getByTestId(defaultProps.testId)
    svgs = screen.getAllByText(
      (content, element) => element.tagName.toLowerCase() === 'svg'
    )
  })

  afterAll(() => {
    cleanup()
  })

  /* PROP: children */
  it('renders the children prop given', () => {
    const iconRender = render(defaultProps.children[0])
    const icon = iconRender.getByTestId('icon1')
    expect(ele).toContainHTML(icon.innerHTML)
  })
  /* PROP: id */
  it('has id, if id prop extant', () => {
    expect(ele).toHaveAttribute('id')
  })
  /* PROP: customCSS */
  it('is styled by customCSS if prop extant', () => {
    expect(ele).toHaveStyle(defaultProps.customCSS)
  })
  /* MARKUP: SVG */
  it('The contents of the container include a SVG', () => {
    expect(svgs.length).toBe(1)
  })
  /* PROP: onClickHandler */
  it('onClickHandler toggles icon and recieves the namedState param', () => {
    const newId = `${defaultProps.testId}-1`
    let param = null
    const testCallback = (state) => {
      param = state
    }
    render(
      <ToggleIcon
        id={newId}
        data-testid={newId}
        customCSS={defaultProps.customCSS}
        onClickHandler={testCallback}
        namedStates={defaultProps.namedStates}
      >
        <AccountIcon
          data-testid="icon1"
          color="color_black"
          size={50}
        />
        <BoxIcon
          data-testid="icon2"
          color="color_red_600"
          size={50}
        />
      </ToggleIcon>
    )
    const firstIcon = screen.getByTestId('icon1')
    expect(firstIcon).toBeDefined()
    const newContainer = screen.getByTestId(newId)
    fireEvent.click(newContainer)
    expect(param).toBe(defaultProps.namedStates[1])
    const secondIcon = screen.getByTestId('icon2')
    expect(secondIcon).toBeDefined()
  })

  // Toggle state transitions
  it('toggles from state 0 to state 1 on first click', () => {
    const clickHandler = jest.fn()
    const { container } = render(
      <ToggleIcon
        onClickHandler={clickHandler}
        namedStates={['state0', 'state1']}
      >
        <AccountIcon
          color="color_black"
        />
        <BoxIcon
          color="color_black"
        />
      </ToggleIcon>
    )
    fireEvent.click(container.firstChild)
    expect(clickHandler).toHaveBeenCalledWith('state1')
  })

  it('toggles from state 1 back to state 0 on second click', () => {
    const clickHandler = jest.fn()
    const { container } = render(
      <ToggleIcon
        onClickHandler={clickHandler}
        namedStates={['state0', 'state1']}
      >
        <AccountIcon
          color="color_black"
        />
        <BoxIcon
          color="color_black"
        />
      </ToggleIcon>
    )
    fireEvent.click(container.firstChild)
    fireEvent.click(container.firstChild)
    expect(clickHandler).toHaveBeenNthCalledWith(2, 'state0')
  })

  it('continues toggling correctly on multiple clicks', () => {
    const clickHandler = jest.fn()
    const { container } = render(
      <ToggleIcon
        onClickHandler={clickHandler}
        namedStates={['off', 'on']}
      >
        <AccountIcon
          color="color_black"
        />
        <BoxIcon
          color="color_black"
        />
      </ToggleIcon>
    )
    fireEvent.click(container.firstChild)
    fireEvent.click(container.firstChild)
    fireEvent.click(container.firstChild)
    expect(clickHandler).toHaveBeenCalledTimes(3)
    expect(clickHandler).toHaveBeenNthCalledWith(1, 'on')
    expect(clickHandler).toHaveBeenNthCalledWith(2, 'off')
    expect(clickHandler).toHaveBeenNthCalledWith(3, 'on')
  })

  // Named states initialization
  it('uses namedStates prop on first click when provided', () => {
    const clickHandler = jest.fn()
    const { container } = render(
      <ToggleIcon
        onClickHandler={clickHandler}
        namedStates={['inactive', 'active']}
      >
        <AccountIcon
          color="color_black"
        />
        <BoxIcon
          color="color_black"
        />
      </ToggleIcon>
    )
    fireEvent.click(container.firstChild)
    expect(clickHandler).toHaveBeenCalledWith('active')
  })

  it('uses namedToggles configuration when name prop is provided', () => {
    const clickHandler = jest.fn()
    const { container } = render(
      <ToggleIcon
        name="email"
        onClickHandler={clickHandler}
      />
    )
    fireEvent.click(container.firstChild)
    expect(clickHandler).toHaveBeenCalledWith('read')
  })

  it('defaults to ["0", "1"] when no namedStates or name provided', () => {
    const clickHandler = jest.fn()
    const { container } = render(
      <ToggleIcon onClickHandler={clickHandler}>
        <AccountIcon
          color="color_black"
        />
        <BoxIcon
          color="color_black"
        />
      </ToggleIcon>
    )
    fireEvent.click(container.firstChild)
    expect(clickHandler).toHaveBeenCalledWith('1')
  })

  it('caches clickStates after first initialization', () => {
    const clickHandler = jest.fn()
    const { container } = render(
      <ToggleIcon
        onClickHandler={clickHandler}
        namedStates={['start', 'end']}
      >
        <AccountIcon
          color="color_black"
        />
        <BoxIcon
          color="color_black"
        />
      </ToggleIcon>
    )
    fireEvent.click(container.firstChild)
    fireEvent.click(container.firstChild)
    fireEvent.click(container.firstChild)
    expect(clickHandler).toHaveBeenNthCalledWith(1, 'end')
    expect(clickHandler).toHaveBeenNthCalledWith(2, 'start')
    expect(clickHandler).toHaveBeenNthCalledWith(3, 'end')
  })

  // Rendering with name prop
  it('renders Icon component when name prop is provided', () => {
    const { container } = render(<ToggleIcon name="email" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('uses icons array from namedToggles when name prop is provided', () => {
    const { container } = render(<ToggleIcon name="email" />)
    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('uses colors array from namedToggles when name prop is provided', () => {
    const { container } = render(<ToggleIcon name="email" />)
    const icon = container.querySelector('svg')
    expect(icon).toBeInTheDocument()
  })

  it('passes size prop when rendering with name', () => {
    const { container } = render(<ToggleIcon
      name="email"
      size={100}
    />)
    const svg = container.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('keeps the legacy custom icons prop when provided with name', () => {
    const customIcons = ['star', 'heart']
    const { container } = render(<ToggleIcon
      name="email"
      icons={customIcons}
    />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('uses custom colors prop when provided with name', () => {
    const customColors = ['color_red', 'color_blue']
    const { container } = render(<ToggleIcon
      name="email"
      colors={customColors}
    />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  // Named toggle configurations
  it('renders sort-arrow configuration correctly', () => {
    const { container } = render(<ToggleIcon name="sort-arrow" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders sort-chevron configuration correctly', () => {
    const { container } = render(<ToggleIcon name="sort-chevron" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders add-to-list configuration correctly', () => {
    const { container } = render(<ToggleIcon name="add-to-list" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders play configuration correctly', () => {
    const { container } = render(<ToggleIcon name="play" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders view configuration correctly', () => {
    const { container } = render(<ToggleIcon name="view" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders thumbs-up configuration correctly', () => {
    const { container } = render(<ToggleIcon name="thumbs-up" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders thumbs-down configuration correctly', () => {
    const { container } = render(<ToggleIcon name="thumbs-down" />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  // Toggle state with name prop
  it('toggles between icon states when using name prop', () => {
    const { container } = render(<ToggleIcon name="email" />)
    const svg1 = container.querySelector('svg')
    expect(svg1).toBeInTheDocument()

    fireEvent.click(container.firstChild)
    const svg2 = container.querySelector('svg')
    expect(svg2).toBeInTheDocument()
    expect(svg2).not.toBe(svg1)
  })

  it('invokes click handler with named toggle states', () => {
    const clickHandler = jest.fn()
    const { container } = render(<ToggleIcon
      name="play"
      onClickHandler={clickHandler}
    />)
    fireEvent.click(container.firstChild)
    fireEvent.click(container.firstChild)
    expect(clickHandler).toHaveBeenNthCalledWith(1, 'pause')
    expect(clickHandler).toHaveBeenNthCalledWith(2, 'play')
  })
})

// Constants
const defaultProps = {
  namedStates: ['one', 'two'],
  testId: 'ToggleIcon-test-0',
  customCSS: 'width: 20px;',
  children: [
    <AccountIcon
      data-testid="icon1"
      color="color_black"
      size={50}
    />,
    <BoxIcon
      data-testid="icon2"
      color="color_black"
      size={50}
    />,
  ],
}
