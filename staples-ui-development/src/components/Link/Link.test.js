import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Button } from '../Button/Button'
import { Link } from './Link'

describe('Link', () => {
  it('regression test matches snapshot', () => {
    const component = renderer.create(<Link>{defaultProps.children}</Link>)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Link', async () => {
    const { container } = render(
      <Link href={defaultProps.href}>{defaultProps.children}</Link>
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })
})

it('ada-functional: Link focus from reference', async () => {
  const ref = React.createRef()

  render(
    <div data-testid={defaultProps.testId}>
      <Link
        ref={ref}
        href={defaultProps.href}
      >{defaultProps.children}</Link>
      <Button onClickHandler={() => ref.current.focus()}>focusHandler</Button>
    </div>,
    global.container
  )

  const buttonFocus = screen.getByText('focusHandler')
  fireEvent.click(buttonFocus)
  expect(ref.current).toHaveFocus()
})

// Constants
const defaultProps = {
  children: 'This is a link',
  href: 'https://www.staples.com/',
}
