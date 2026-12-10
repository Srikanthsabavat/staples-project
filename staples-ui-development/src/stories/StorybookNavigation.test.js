import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { StorybookNavigation } from './StorybookNavigation'

describe('StorybookNavigation', () => {
  it('routes internal Storybook links through manager history without reloading', () => {
    const onPopState = jest.fn()
    const pushStateSpy = jest.spyOn(window.history, 'pushState')

    window.history.pushState({}, '', '/iframe.html?id=overview--home')
    window.addEventListener('popstate', onPopState)

    render(
      <StorybookNavigation>
        <a href="?path=/story/overview--releases">
          Release Notes
        </a>
      </StorybookNavigation>
    )

    fireEvent.click(screen.getByRole('link', { name: 'Release Notes' }))

    expect(pushStateSpy).toHaveBeenLastCalledWith(
      window.history.state,
      '',
      'http://localhost/?path=/story/overview--releases'
    )
    expect(onPopState).toHaveBeenCalled()

    window.removeEventListener('popstate', onPopState)
    pushStateSpy.mockRestore()
  })
})
