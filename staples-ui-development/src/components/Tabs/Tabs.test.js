import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import { act } from 'react'
import renderer from 'react-test-renderer'
import { Tabs } from './Tabs'

const tabsExamples = [
  {
    title: 'Tab 1',
    content: 'This is the content 1',
  },
  {
    title: 'Tab 2',
    content: 'This is the content 2',
  },
  {
    title: 'Tab 3',
    content: 'This is the content 3',
  },
  {
    title: 'Tab 4',
    content: 'This is the content 4',
  },
  {
    title: 'Tab 5',
    content: '',
  },
]

describe('Tabs', () => {
  const tabsRef = React.createRef()
  const onClickCallBack = jest.fn()
  const { getByTestId } = screen

  it('axe-core: Tabs', async () => {
    const { container } = render(
      <Tabs
        defaultTab={0}
        id={defaultProps.testId}
      >
        {defaultProps.children}
      </Tabs>
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  it('renders as expected, matching snapshot', () => {
    const component = renderer.create(
      <Tabs
        ref={tabsRef}
        defaultTab={0}
        id={defaultProps.testId}
      >
        {defaultProps.children}
      </Tabs>
    )

    expect(component.toJSON()).toMatchSnapshot()
  })

  it('accepts and triggers onClickHandler', () => {
    render(
      <Tabs
        ref={tabsRef}
        defaultTab={0}
        id={defaultProps.testId}
        onClick={onClickCallBack}
      >
        {defaultProps.children}
      </Tabs>
    )

    const button = getByTestId('tab-2')
    fireEvent.click(button)
    expect(onClickCallBack).toHaveBeenCalled()
    expect(onClickCallBack).toHaveBeenCalledTimes(1)
  })
  it('ada-functional: tab switches on onKeyhandler', () => {
    render(
      <Tabs
        ref={tabsRef}
        defaultTab={0}
        id={defaultProps.testId}
        onClick={onClickCallBack}
      >
        {defaultProps.children}
      </Tabs>
    )

    const tabOne = getByTestId('tab-1')
    const tabTwo = getByTestId('tab-2')
    const tabThree = getByTestId('tab-3')
    const tabFour = getByTestId('tab-4')
    tabOne.focus()
    expect(tabOne).toHaveFocus()
    // tab key then check  focus on the tab
    fireEvent.keyDown(tabTwo, { key: 'Tab', keyCode: 9 })
    tabTwo.focus()
    expect(tabTwo).toHaveFocus()
    // enter key then click on the tab
    fireEvent.keyDown(tabThree, { key: 'Enter', keyCode: 13 })
    expect(onClickCallBack).toHaveBeenCalled()
    expect(onClickCallBack).toHaveBeenCalledTimes(1)
    // Arrow left then tab move prev
    fireEvent.keyDown(tabThree, { key: 'ArrowLeft' })
    expect(tabThree).toHaveAttribute('aria-selected', 'false')
    expect(tabTwo).toHaveAttribute('aria-selected', 'true')
    // Arrow right then tab move prev
    fireEvent.keyDown(tabThree, { key: 'ArrowRight' })
    expect(tabThree).toHaveAttribute('aria-selected', 'true')
    expect(tabFour).toHaveAttribute('aria-selected', 'false')
  })

  it('ada-functional: setActiveTab passed from ref only wanted to change the active tab position without calling the onClick', () => {
    render(
      <Tabs
        ref={tabsRef}
        defaultTab={0}
        id={defaultProps.testId}
      >
        {defaultProps.children}
      </Tabs>
    )

    expect(getByTestId('tab-1')).toHaveAttribute('aria-selected', 'true')
    act(() => tabsRef.current.setActiveTab(3))
    expect(getByTestId('tab-4')).toHaveAttribute('aria-selected', 'true')
  })

  it('ada-functional: changeTab passed from ref change the active tab position with calling the onClick.', () => {
    render(
      <Tabs
        ref={tabsRef}
        defaultTab={0}
        id={defaultProps.testId}
      >
        {defaultProps.children}
      </Tabs>
    )

    expect(getByTestId('tab-1')).toHaveAttribute('aria-selected', 'true')
    act(() => tabsRef.current.changeTab(3))
    expect(getByTestId('tab-4')).toHaveAttribute('aria-selected', 'true')
  })

  it('Render tabs with disabled prop', () => {
    render(
      <Tabs
        ref={tabsRef}
        defaultTab={0}
        id={defaultProps.testId}
        onClick={onClickCallBack}
      >
        {defaultProps.children}
      </Tabs>
    )

    fireEvent.click(getByTestId('tab-5'))
    expect(onClickCallBack).toHaveBeenCalledTimes(0) //disble tab not called
  })

  it('Render tabs with variant prop', () => {
    render(
      <Tabs
        ref={tabsRef}
        defaultTab={0}
        id={defaultProps.testId}
        variant="vertical"
      >
        {defaultProps.children}
      </Tabs>
    )
    const tabOne = getByTestId('tab-1')
    const tabTwo = getByTestId('tab-2')

    expect(tabOne).toHaveAttribute('aria-selected', 'true')
    fireEvent.keyDown(tabOne, { key: 'ArrowDown' })
    expect(tabTwo).toHaveAttribute('aria-selected', 'true')
  })
})

const defaultProps = {
  testId: 'Tabs-1',
  children: (
    <>
      <Tabs.TabContainer>
        {tabsExamples.map((item, index) => (
          <Tabs.Tab
            key={index}
            index={index}
            name={item.title}
            data-testid={`tab-${index + 1}`}
            disabled={item.content ? false : true}
            tabsData={tabsExamples}
          >
            {item.title}
          </Tabs.Tab>
        ))}
      </Tabs.TabContainer>
      <Tabs.TabContentContainer>
        {tabsExamples.map((item, index) => (
          <Tabs.TabContent
            key={index}
            index={index}
          >
            {item.content}
          </Tabs.TabContent>
        ))}
      </Tabs.TabContentContainer>
    </>
  ),
}
