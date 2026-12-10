import { render } from '@testing-library/react'
import React from 'react'
import AccountIcon from '../../icons/account'
import BoxIcon from '../../icons/box'
import { DoubleIcon } from './DoubleIcon'
import { StackIcons } from './StackIcons'

describe('StackIcons', () => {
  const children = [
    <AccountIcon
      key="account"
      size={50}
      color="color_black"
    />,
    <BoxIcon
      key="box"
      size={42}
      color="color_red_600"
    />,
  ]

  it('matches legacy DoubleIcon custom-child layering', () => {
    const legacy = render(<DoubleIcon>{children}</DoubleIcon>)
    const direct = render(<StackIcons>{children}</StackIcons>)

    expect(direct.container.firstChild.innerHTML).toBe(legacy.container.firstChild.innerHTML)
  })

  it('supports an explicit stack size with different child sizes', () => {
    const { container } = render(<StackIcons size={60}>{children}</StackIcons>)

    expect(container.firstChild).toHaveAttribute('size', '60')
    expect(container.querySelectorAll('svg')).toHaveLength(2)
  })
})
