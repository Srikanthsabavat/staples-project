import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { VisualFilterContext } from '../../utility/useCustomContext'
import { Item } from './VisualItem'

const DirectIcon = () => <svg data-testid="direct-icon" />

const renderItem = (props = {}, context = {}) =>
  render(
    <VisualFilterContext.Provider
      value={{
        bleed: false,
        border: true,
        orientation: 'vertical',
        background: true,
        retainAspectRatio: true,
        iconDualTone: false,
        ...context,
      }}
    >
      <Item
        label="Very long visual filter label"
        onClickHandler={jest.fn()}
        {...props}
      />
    </VisualFilterContext.Provider>
  )

describe('VisualItem', () => {
  it('style: omits the background image when no image source is provided', () => {
    renderItem()

    expect(document.head).not.toHaveTextContent('url(null)')
  })

  it('functional: renders background image from srcSet and activates click/keyboard handlers', () => {
    const onClickHandler = jest.fn()
    renderItem({
      ariaLabel: 'Visual item',
      id: 'visual-item',
      maxLength: 10,
      onClickHandler,
      children: (
        <img
          alt="Visual alt"
          srcSet="/first.jpg 1x, /second.jpg 2x"
        />
      ),
    })

    const item = screen.getByRole('button', { name: 'Visual item' })
    expect(screen.getByText('Very long ...')).toBeInTheDocument()
    expect(screen.getAllByRole('img')[0]).toHaveAttribute('src', '/first.jpg')

    fireEvent.click(item)
    fireEvent.keyDown(item, { key: 'Enter', keyCode: 13 })

    expect(onClickHandler).toHaveBeenCalledWith(true, 'visual-item', expect.anything())
  })

  it('functional: renders link and icon media with prop overrides', () => {
    renderItem({
      background: false,
      bleed: true,
      border: false,
      iconColor: 'blue',
      iconDualTone: true,
      mediaType: 'icon',
      onClickHandler: null,
      orientation: 'horizontal',
      retainAspectRatio: false,
      target: '_blank',
      url: '/visual-link',
    })

    const linkWrapper = screen.getAllByRole('link', { name: /Very long visual filter label/ })[0]
    expect(linkWrapper).toBeInTheDocument()
    expect(linkWrapper.querySelector('a')).toHaveAttribute('href', '/visual-link')
  })

  it('renders a direct icon component instead of the legacy iconName', () => {
    renderItem({
      icon: DirectIcon,
      iconName: 'no-image',
      mediaType: 'icon',
    })

    expect(screen.getByTestId('direct-icon')).toBeInTheDocument()
  })

  it('functional: renders nothing when no action target is provided', () => {
    const { container } = renderItem({
      onClickHandler: null,
      url: '',
    })

    expect(container).toBeEmptyDOMElement()
  })
})
