import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import renderer from 'react-test-renderer'
import { Accordion } from './Accordion'

describe('Accordion', () => {
  beforeEach(() => {
    render(
      <Accordion variant={defaultProps.variant}>
        <Accordion.Item eventKey={defaultProps.itemEventKey[0]}>
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>{defaultProps.bodyChildren[0]}</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Accordion variant={defaultProps.variant}>
        <Accordion.Item eventKey={defaultProps.itemEventKey[0]}>
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>{defaultProps.bodyChildren[0]}</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
    expect(component.toJSON()).toMatchSnapshot()
  })

  it('axe-core: Accordion', async () => {
    const { container } = render(
      <Accordion {...defaultProps} />
    )

    const results = await axeCore(container)

    expect(results.violations).toHaveLength(0)
  })

  it('Render Accordion with sub components', () => {
    expect(screen.getByTestId('accordion-container')).toBeTruthy()
    expect(screen.getByTestId('accordion-item')).toBeTruthy()
    expect(screen.getByTestId('accordion-header')).toBeTruthy()
    expect(screen.getByTestId('accordion-body')).toBeTruthy()
    expect(screen.getByTestId('accordion-body-container')).toBeTruthy()
  })

  it('Should be render Accordion header Title', () => {
    expect(screen.getByText('Header Title #1')).toBeInTheDocument()
    expect(screen.getByTestId('accordion-header-trigger').tagName).toBe('BUTTON')
    expect(screen.getByTestId('accordion-header-trigger')).toHaveAttribute('type', 'button')
  })

  it('axe-core: nested interactive header content', async () => {
    const nestedView = render(
      <Accordion>
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <span>
              Accordion title
              <button type="button">Nested action</button>
            </span>
          </Accordion.Header>
          <Accordion.Body>Body</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )

    const trigger = nestedView.container.querySelector('[data-testid="accordion-header-trigger"]')
    const nestedAction = nestedView.container.querySelector('button:not([data-testid="accordion-header-trigger"])')
    expect(trigger).not.toContainElement(nestedAction)
    const results = await axeCore(nestedView.container)
    expect(results.violations).toHaveLength(0)
  })

  it('Should be render Accordion Body content: ', () => {
    expect(screen.getByText('Body string 1')).toBeInTheDocument()
  })

  it('Check Accordion open and close functionality with button click', () => {
    const HeaderTrigger = screen.getByTestId('accordion-header-trigger')
    expect(HeaderTrigger).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(HeaderTrigger)
    expect(HeaderTrigger).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(HeaderTrigger)
    expect(HeaderTrigger).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('Render Accordion with props', () => {
  it('Render Accordion with gray variant', () => {
    render(
      <Accordion variant="gray">
        <Accordion.Item eventKey={defaultProps.itemEventKey[0]}>
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>{defaultProps.bodyChildren[0]}</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
    expect(screen.getByTestId('accordion-item')).toHaveStyle(
      'background-color: #F3F3F3'
    )
  })
  it('Render Accordion with lock', () => {
    render(
      <Accordion lock>
        <Accordion.Item eventKey={defaultProps.itemEventKey[0]}>
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>{defaultProps.bodyChildren[0]}</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
    const HeaderTrigger = screen.getByTestId('accordion-header-trigger')
    expect(HeaderTrigger).toHaveAttribute('aria-disabled', 'true')
  })
  it('Render Accordion with activeKey', () => {
    render(
      <Accordion activeKey="0">
        <Accordion.Item eventKey={defaultProps.itemEventKey[0]}>
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>{defaultProps.bodyChildren[0]}</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
    const HeaderTrigger = screen.getByTestId('accordion-header-trigger')
    expect(HeaderTrigger).toHaveAttribute('aria-expanded', 'true')
  })
  it('Render Accordion with onOpen callback', () => {
    const onOpenCallBack = jest.fn()
    render(
      <Accordion onOpen={onOpenCallBack}>
        <Accordion.Item eventKey={defaultProps.itemEventKey[0]}>
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>{defaultProps.bodyChildren[0]}</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
    const HeaderTrigger = screen.getByTestId('accordion-header-trigger')
    fireEvent.click(HeaderTrigger)
    expect(onOpenCallBack).toHaveBeenCalled()
    expect(onOpenCallBack).toHaveBeenCalledTimes(1)
  })
  it('Render Accordion with onClose callback', () => {
    const onCloseCallBack = jest.fn()
    render(
      <Accordion
        onClose={onCloseCallBack}
        activeKey="0"
      >
        <Accordion.Item eventKey={defaultProps.itemEventKey[0]}>
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>{defaultProps.bodyChildren[0]}</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
    const HeaderTrigger = screen.getByTestId('accordion-header-trigger')
    fireEvent.click(HeaderTrigger)
    expect(onCloseCallBack).toHaveBeenCalled()
    expect(onCloseCallBack).toHaveBeenCalledTimes(1)
  })
  it('Render Accordion with onClickCallBack function', () => {
    const onClickCallBack = jest.fn()
    render(
      <Accordion onClickCallBack={onClickCallBack}>
        <Accordion.Item
          showNotificationError={true}
          eventKey={defaultProps.itemEventKey[0]}
        >
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>
            {defaultProps.bodyChildren[0]}
            <a href="www.google/com">google</a>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
    const HeaderTrigger = screen.getByTestId('accordion-header-trigger')
    fireEvent.keyDown(HeaderTrigger, { key: 'Enter', keyCode: 13 })
    expect(onClickCallBack).toHaveBeenCalled()
    expect(onClickCallBack).toHaveBeenCalledTimes(1)
  })

  it('Render Accordion with mode all', () => {
    render(
      <Accordion mode='all'>
        <Accordion.Item eventKey={defaultProps.itemEventKey[0]}>
          <Accordion.Header>{defaultProps.headerChildren[0]}</Accordion.Header>
          <Accordion.Body>{defaultProps.bodyChildren[0]}</Accordion.Body>
        </Accordion.Item>
      </Accordion>
    )
    const HeaderTrigger = screen.getByTestId('accordion-header-trigger')
    fireEvent.click(HeaderTrigger)
    expect(HeaderTrigger).toHaveAttribute('aria-expanded', 'true')
  })
})
const defaultProps = {
  variant: 'white',
  itemEventKey: ['0', '1'],
  headerChildren: ['Header Title #1', 'Header Title #2'],
  bodyChildren: ['Body string 1', 'Body string 2'],
}
