import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { act } from 'react'
import renderer from 'react-test-renderer'
import { Card } from './Card'
const { getByTestId } = screen

describe('Card', () => {
  it('axe-core: Card', async () => {
    const { container } = render(
      <Card
        isClickable={false}
        data-testid={defaultProps.testId}
      >
        {defaultProps.text}
      </Card>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('Renders as expected, matching snapshot', () => {
    const component = renderer.create(<Card {...defaultProps} />)
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('Should render without any prop', () => {
    render(<Card data-testid={defaultProps.testId} />)
    expect(getByTestId(defaultProps.testId)).toBeTruthy()
  })

  it("Border radius padding is 8px for 'sm' padding", () => {
    render(
      <Card
        data-testid={defaultProps.testId}
        borderRadius={defaultProps.borderRadius}
      >
        {defaultProps.children}
      </Card>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle('border-radius: 8px')
  })

  it("For 'md' padding should be '16px'", () => {
    render(
      <Card
        data-testid={defaultProps.testId}
        padding="md"
      >
        {defaultProps.children}
      </Card>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle('padding: 16px')
  })

  it("For 'sm' padding should be '8px'", () => {
    render(
      <Card
        data-testid={defaultProps.testId}
        padding="sm"
      >
        {defaultProps.children}
      </Card>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle('padding: 8px')
  })

  it('If we pass border as true then it should have specific styling', () => {
    render(
      <Card
        data-testid={defaultProps.testId}
        isBorder={defaultProps.isBorder}
      >
        {defaultProps.children}
      </Card>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle(
      'border: 1px solid #DDDDDD'
    )
  })

  it('Accepts and triggers onClick and have border with premium blue color', async () => {
    const callback = jest.fn()
    const user = userEvent.setup()
    render(
      <Card
        onClick={callback}
        isClickable={defaultProps.isClickable}
        isBorder={!defaultProps.isBorder}
        data-testid={defaultProps.testId}
      >
        {defaultProps.text}
      </Card>
    )
    const card = getByTestId(defaultProps.testId)
    await act(async () => {
      await user.click(card)
    })
    expect(callback).toHaveBeenCalled()
    expect(callback).toHaveBeenCalledTimes(1)
    expect(card).toHaveStyle('border: 1px solid #2A78C6')
  })

  it('ada-functional: clickable Card exposes button semantics and supports keyboard activation', async () => {
    const callback = jest.fn()
    const user = userEvent.setup()
    render(<Card onClick={callback}>Clickable card</Card>)

    const card = screen.getByRole('button', { name: 'Clickable card' })
    await user.tab()
    expect(card).toHaveFocus()

    await act(async () => {
      await user.keyboard('{Enter}')
      await user.keyboard(' ')
    })

    expect(callback).toHaveBeenCalledTimes(2)
  })

  it("For margin should be '16px'", () => {
    render(
      <Card
        data-testid={defaultProps.testId}
        margin={16}
      >
        {defaultProps.children}
      </Card>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle('margin: 16px')
  })
  it('Render card with background prop ', () => {
    render(
      <Card
        data-testid={defaultProps.testId}
        backgroundColor="background_brand"
      >
        {defaultProps.children}
      </Card>
    )
    expect(getByTestId(defaultProps.testId)).toHaveStyle(
      'backgroundColor: #E42A11'
    )
  })
  it('Render card with isHover prop ', async () => {
    const user = userEvent.setup()
    render(
      <Card
        data-testid={defaultProps.testId}
        isHover={defaultProps.isHover}
      >
        {defaultProps.children}
      </Card>
    )
    await user.hover(getByTestId(defaultProps.testId))
    expect(getByTestId(defaultProps.testId)).toBeInTheDocument()
  })
})

// Constants
const defaultProps = {
  testId: 'card',
  padding: 'lg',
  borderRadius: 'sm',
  isHover: true,
  isClickable: true,
  isBorder: true,
  children: '',
  text: 'Card Example',
}
