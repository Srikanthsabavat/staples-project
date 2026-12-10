import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { act } from 'react'
import renderer from 'react-test-renderer'
import { Thumbnails } from './Thumbnails'

describe('Thumbnails', () => {

  // snapshot test
  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Thumbnails>
        {defaultProps.children}
      </Thumbnails>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Thumbnails', async () => {
    const { container } = render(
      <Thumbnails
        thumbHeight={defaultProps.thumbSize}
        thumbWidth={defaultProps.thumbSize}
        orientation={defaultProps.orientation}
        layers={defaultProps.layers}
      >
        {accessibleChildren}
      </Thumbnails>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  // create a global variable to hold the rendered component
  let ele = null

  // create the rendered component with all testable props
  beforeAll(() => {
    render(<Thumbnails
      id={defaultProps.testId}
      data-testid={defaultProps.testId}
      thumbHeight={defaultProps.thumbSize}
      thumbWidth={defaultProps.thumbSize}
      orientation={defaultProps.orientation}
      layers={defaultProps.layers}
      customCSS={defaultProps.customCSS}
    >
          {defaultProps.children}
        </Thumbnails>)
    ele = screen.getByTestId(defaultProps.testId)
  })

  // make sure cleanup after tests
  afterAll(() => {
    cleanup()
  })

  /* PROP: children */
  it('renders the number of children given', () => {
    expect(ele.children).toHaveLength(defaultProps.children.length)
  })
  /* PROP: id */
  it('has id, if id prop extant', () => {
    expect(ele).toHaveAttribute('id')
  })
  /* PROP: customCSS */
  it('is styled by customCSS if prop extant', () => {
    expect(ele).toHaveStyle(defaultProps.customCSS)
  })
  /* PROP: orientation */
  it('orientation and layer props result in proper grid rule', () => {
    //in landscape with 2 layers and a size of 90 the rule should be repeat(3, 90px) where 3 is how many thumbs in each layer, for 6 thumbs in two layers
    const gridStyleRule = 'grid-template-columns: repeat(3,90px)'
    expect(ele).toHaveStyle(gridStyleRule)
  })
  /* PROP: thumbHeight/thumbWidth */
  it('thumb size changes with prop', () => {
    const thumbIndex = 2
    const thumbId = `thumb-${thumbIndex}`
    render(<Thumbnails
      thumbHeight={defaultProps.thumbSize}
      thumbWidth={defaultProps.thumbSize}
    >{defaultProps.children}</Thumbnails>)
    ele = screen.getByTestId(thumbId)
    expect(ele).toHaveStyle(`height: ${defaultProps.thumbSize}`)
  })
  /* FUNCTION: onSelect */
  // need to create a new render before using fireEvent
  it('onSelect returns clicked thumbnail', () => {
    const thumbIndex = 2
    const thumbId = `thumb-${thumbIndex}`
    let selectReturn = -1
    const select = (num) => { selectReturn = num }
    render(<Thumbnails
      customCSS={defaultProps.customCSS}
      onSelect={select}
    >{defaultProps.children}</Thumbnails>)
    ele = screen.getByTestId(thumbId)
    fireEvent.click(ele)
    expect(selectReturn).toBe(thumbIndex)
  })

  it('ada-functional: supports Tab, Enter, and Space selection without submitting a form', async () => {
    const user = userEvent.setup()
    const onSelect = jest.fn()
    const onSubmit = jest.fn((event) => event.preventDefault())
    render(<form onSubmit={onSubmit}><Thumbnails onSelect={onSelect}>{accessibleChildren.slice(0, 3)}</Thumbnails></form>)
    const buttons = screen.getAllByRole('button')
    expect(buttons[0].tagName).toBe('DIV')
    expect(buttons[0]).toHaveAccessibleName('Show Thumbnail 1, 1 of 3')
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'true')
    onSelect.mockClear()
    await act(async () => {
      await user.tab()
      await user.tab()
    })
    expect(buttons[1]).toHaveFocus()
    await act(async () => { await user.keyboard('{Enter}') })
    expect(onSelect).toHaveBeenLastCalledWith(1)
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'false')
    expect(buttons[1]).toHaveAttribute('aria-pressed', 'true')
    await act(async () => {
      await user.tab()
      await user.keyboard(' ')
    })
    expect(buttons[2]).toHaveFocus()
    expect(onSelect).toHaveBeenLastCalledWith(2)
    expect(onSelect).toHaveBeenCalledTimes(2)
    expect(onSubmit).not.toHaveBeenCalled()
    expect(buttons[2]).toHaveAttribute('aria-pressed', 'true')
  })

  it('ada-functional: provides fallback names and unique IDs across instances', () => {
    const { container } = render(<><Thumbnails><img alt="" /></Thumbnails><Thumbnails><img alt="" /></Thumbnails></>)
    const buttons = screen.getAllByRole('button', { name: 'Show image, 1 of 1' })
    expect(buttons).toHaveLength(2)
    expect(buttons[0].id).not.toBe(buttons[1].id)
    const ids = Array.from(container.querySelectorAll('[id]'), (element) => element.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

// Constants 
const defaultProps = {
  children: [
  <img
    key={0}
    alt=""
  />,
  <img
    key={1}
    alt=""
  />,
  <img
    key={2}
    alt=""
  />,
  <img
    key={3}
    alt=""
  />,
  <img
    key={4}
    alt=""
  />,
  <img
    key={5}
    alt=""
  />,
  ],
  orientation: 'landscape',
  thumbSize: 90,
  layers: 2,
  testId: 'Thumbnails-test-',
  customCSS: 'background: pink;',
}

const accessibleChildren = [
  <img
    key={0}
    alt="Thumbnail 1"
    src="thumbnail-1.jpg"
  />,
  <img
    key={1}
    alt="Thumbnail 2"
    src="thumbnail-2.jpg"
  />,
  <img
    key={2}
    alt="Thumbnail 3"
    src="thumbnail-3.jpg"
  />,
  <img
    key={3}
    alt="Thumbnail 4"
    src="thumbnail-4.jpg"
  />,
  <img
    key={4}
    alt="Thumbnail 5"
    src="thumbnail-5.jpg"
  />,
  <img
    key={5}
    alt="Thumbnail 6"
    src="thumbnail-6.jpg"
  />,
]
