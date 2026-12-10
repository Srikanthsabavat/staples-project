import React, { useRef, useState } from 'react'
import styled from 'styled-components'
import { Square, squares } from '../../doc-components/CarouselStoryComponents'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import { LoremIpsum } from '../../doc-components/LoremIpsum'
import ArrowLeftIcon from '../../icons/arrow-left'
import CaretLeftIcon from '../../icons/caret_left'
import CogIcon from '../../icons/cog'
import EditIcon from '../../icons/edit'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { disableEnableScroll, getEventKey, CANON_TO_EVENT_KEY } from '../../utility/helpers'
import { Accordion } from '../Accordion/Accordion'
import { Button } from '../Button/Button'
import { NotificationBubble } from '../NotificationBubble/NotificationBubble'
import { OffsetCarousel } from '../OffsetCarousel/OffsetCarousel'
import { Drawer } from './Drawer'
import { drawerDocs, drawerCode, ErrorNotificationWindowAccordionAndDrawerStoryDocs } from './Drawer.docs'

export default {
  title: 'Components/Overlays/Drawer',
  component: Drawer,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.drawer,
    },
    docs: {
      description: {
        component: drawerDocs,
      },
      source: {
        code: drawerCode,
      },
    },
  },
  args: {
    backText: 'Previous',
  },
  argTypes: {
    size: {
      table: { category: 'Appearance' },
      description: 'The width of the drawer. There are four possible sizes for the drawer.',
    },
    side: {
      table: { category: 'Appearance' },
      description: 'The side of the page the drawer should appear',
    },
    scrollBackToTop: {
      table: { category: 'Appearance' },
      description: 'Set the body scroll to Top position, please pass value true. Default value is false.',
    },
    onClose: {
      action: 'drawer closed',
      table: { category: 'Callbacks' },
      description: 'Fires on drawer when closed. Parameters sent with callback (event)',
    },
    onOpen: {
      action: 'drawer opened',
      table: { category: 'Callbacks' },
      description: 'Fires on drawer when opened',
    },
    scrollEndCallback: {
      action: 'scroll of content reached end',
      table: { category: 'Callbacks' },
      description: 'Fires when drawer content is scrolled to the end',
    },
    backCallback: {
      action: 'backCallback fired',
      table: { category: 'Callbacks' },
      description: 'Fires when the back button is used. Parameters sent with callback (event)',
    },
    showError: {
      table: { category: 'State Control' },
      description: 'It is used to show notification window on close button for accordion and drawer combination.',
    },
    errorOnClose: {
      table: { category: 'Callbacks' },
      description: 'It is used to show notification window on close button for accordion and drawer combination.',
    },
    preventCloseCallback: {
      action: 'preventCloseCallback fired',
      table: { category: 'Callbacks' },
      description: 'Fires on Drawer close when preventClose prop is true',
    },
    backText: {
      table: { category: 'Appearance' },
      description: 'Text shown for the back link',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the component.',
    },
    children: {
      table: { category: 'Markup' },
    },
    preventClose: {
      table: { category: 'Dynamic Options' },
      description: 'A boolean that will not allow the drawer to close',
    },
    focusOnClose: {
      table: { category: 'Dynamic Options' },
      description: 'send the node that should be focused on after the drawer closes',
    },
    centerTitle: {
      table: { category: 'Dynamic Options' },
      description: 'For center align title.',
    },

    className: {
      table: { category: 'DEPRECATED' },
      description: 'Please use customCSS.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    arialabel: {
      table: { category: 'Appearance' },
      description: 'set arialabel for close button icon',
    },
  },
}

const DrawerStoryDemo = (args) => {
  const storyRef = useRef()
  const focusRef = useRef()
  return (
    <>
      <Drawer
        {...args}
        ref={storyRef}
        focusOnClose={focusRef}
        arialabel="Drawer title which may be long"
        centerTitle
      >
        <Drawer.Trigger>
          <Button
            variant="primary"
            id="drawer-trigger-button1"
          >
            Drawer Trigger
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>
            <span
              id="drawer-title-span1"
            >
              <CogIcon
                id="drawer-title-icon1"
                size={20}
                color="color_black"
              />
            </span>
            <div
              id="drawer-title-div1"
            >
              {' '}
              Drawer title which may be long
            </div>
            <Drawer.Close />
          </Drawer.Title>
          <Drawer.StickyHeader>
            Sticky Header content
          </Drawer.StickyHeader>
          <Drawer.Body>
            <LoremIpsum
              len={20000}
              id="drawer-context1"
            />
          </Drawer.Body>
          <Drawer.Footer>
            <Button
              variant="primary"
              id="drawer-footer-button1"
              onClickHandler={() => storyRef.current.close()}
            >
              Call MyRef.current.close()
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
      <Button
        variant="secondary"
        id="drawer-button2"
        onClickHandler={() => storyRef.current.open()}
      >
        Call MyRef.current.open()
      </Button>
      <Button
        ref={focusRef}
        variant="primary"
        id="drawer-button3"
      >
        Focus button
      </Button>
    </>
  )
}

const DrawerStory = (args) => (
  <DrawerStoryDemo
    {...args}
  />
)

export const Base = DrawerStory.bind({})

const DrawerCenterTitleStoryDemo = (args) => {
  const storyRef = useRef()
  const focusRef = useRef()
  return (
    <>
      <Drawer
        {...args}
        ref={storyRef}
        focusOnClose={focusRef}
        arialabel="Drawer title which may be long"
        centerTitle
      >
        <Drawer.Trigger>
          <Button
            variant="primary"
            id="drawer-trigger-button1"
          >
            Drawer center Title Trigger
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>
            <span
              id="drawer-title-span1"
            >
              <ArrowLeftIcon
                size={20}
                color="color_black"
                id="drawer-title-icon1"
              />
            </span>
            <div
              id="drawer-title-div1"
            >
              Drawer center title
            </div>
            <Drawer.Close />
          </Drawer.Title>
          <Drawer.StickyHeader>
            Sticky Header content
          </Drawer.StickyHeader>
          <Drawer.Body>
            <OffsetCarousel>
              {squares.map((width, index) => (
                <Square
                  key={index}
                  width={width}
                  color={'color_pink_300'}
                />
              ))}
            </OffsetCarousel>
            <LoremIpsum
              len={20000}
              id="drawer-context1"
            />
          </Drawer.Body>
          <Drawer.Footer>
            <Button
              variant="primary"
              onClickHandler={() => storyRef.current.close()}
              id="drawer-footer-button1"
            >
              Call MyRef.current.close()
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </>
  )
}

const DrawerCenterTitleStory = (args) => (
  <DrawerCenterTitleStoryDemo
    {...args}
  />
)

export const CenterTitleDrawer = DrawerCenterTitleStory.bind({})

const DrawerInsideDrawerStoryDemo = (args) => {
  const storyRef = useRef()
  const storyRef1 = useRef()
  const onCloseKeydown = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
      storyRef1.current.close()
    }
  }

  const enableScroll = () => {
    disableEnableScroll(false)
  }

  return (
    <>
      <Drawer
        {...args}
        ref={storyRef}
        arialabel="Drawer title which may be long"
      >
        <Drawer.Trigger>
          <Button
            variant="primary"
            id="drawer-trigger-button1"
          >
            Drawer Trigger
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>
            <span
              id="drawer-title-span1"
            >
              <CogIcon
                size={20}
                color="color_black"
                id="drawer-title-icon1"
              />
            </span>
            <div
              id="drawer-title-div1"
            >
              Drawer title which may be long
            </div>
            <Drawer.Close />
          </Drawer.Title>
          <Drawer.StickyHeader>
            Sticky Header content
          </Drawer.StickyHeader>
          <Drawer.Body>
            <Button
              variant="secondary"
              onClickHandler={() => storyRef1.current.open({ isSecondary: true })}
              id="drawer-body-button1"
            >
              <EditIcon
                size={20}
                color="color_black"
                id="drawer-body-icon1"
              />
              Open New Drawer
            </Button>
            <Button
              onClickHandler={enableScroll}
              variant="secondary"
              id="drawer-trigger-button2"
            >
              Pretend to close 3rd party Modal
            </Button>
            <LoremIpsum
              len={20000}
              id="drawer-context1"
            />
          </Drawer.Body>
          <Drawer.Footer>
            <Button
              variant="primary"
              onClickHandler={() => storyRef.current.close()}
              id="drawer-footer-button1"
            >
              Call MyRef.current.close()
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
      <Drawer
        ref={storyRef1}
      >
        <Drawer.Content>
          <Drawer.Title>
            <div
              role="button"
              tabIndex="0"
              onClick={() => storyRef1.current.close()}
              onKeyDown={(e) => onCloseKeydown(e)}
              id="drawerInsideDrawer-title-div1"
            >
              <CaretLeftIcon
                size={16}
                color="color_black"
                id="drawerInsideDrawer-title-icon1"
              />
            </div>
            <div
              id="drawerInsideDrawer-title-div2"
            >
              New Drawer Title
            </div>
            <Drawer.Close />
          </Drawer.Title>
          <Drawer.Body>
            New Drawer Content
            <LoremIpsum
              len={20000}
              id="drawerInsideDrawer-context1"
            />
          </Drawer.Body>
        </Drawer.Content>
      </Drawer>
    </>
  )
}

const DrawerInsideDrawerStory = (args) => (
  <DrawerInsideDrawerStoryDemo
    {...args}
  />
)

export const DrawerInsideDrawer = DrawerInsideDrawerStory.bind({})

const ErrorNotificationWindowAccordionAndDrawerStoryDemo = (args) => {
  const storyRef = useRef()
  const focusRef = useRef()
  const [accordionOpen, setAccordionOpen] = useState('')
  const [activeKey, setActiveKey] = useState('')
  const [showErrorWindow, setShowErrorWindow] = useState('')
  const [isError, setIsError] = useState(true)
  const [isErrorWindow, setIsErrorWindow] = useState('')
  const [showAnimation, setShowAnimation] = useState('')

  const onClick = () => {
    setIsError(false)
    setActiveKey('')
    setIsErrorWindow(false)
  }

  const onCancel = () => {
    setIsError(false)
    setActiveKey('')
    setIsErrorWindow('')
    storyRef.current.close('close') // Please pass close as parameter
  }

  const errorOnCloseFn = () => {
    if (isError) {
      setActiveKey(accordionOpen)
      setIsErrorWindow(true)
      setShowErrorWindow('')
      if (!isErrorWindow) {
        setShowAnimation(true)
      }
    }
  }

  const onClickCallBackFn = (toggle, isAccordionItem) => {
    setShowErrorWindow(toggle)
    setAccordionOpen(isAccordionItem)
    setActiveKey('')
    setShowAnimation(false)
  }

  return (
    <>
      <Drawer
        {...args}
        ref={storyRef}
        focusOnClose={focusRef}
        errorOnClose={isError && errorOnCloseFn}
        showError={showErrorWindow}
        arialabel="Drawer title which may be long"
      >
        <Drawer.Trigger>
          <Button
            variant="primary"
            id="drawer-trigger-button1"
          >
            Drawer Trigger
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>
            <span
              id="drawer-title-span1"
            >
              <CogIcon
                size={20}
                color="color_black"
                id="drawer-title-icon1"
              />
            </span>
            <div
              id="drawer-title-div1"
            >
              Drawer title which may be long
            </div>
            <Drawer.Close />
          </Drawer.Title>
          <Drawer.StickyHeader>
            Sticky Header content
          </Drawer.StickyHeader>
          <Drawer.Body>
            <Accordion
              {...args}
              onClickCallBack={onClickCallBackFn}
              activeKey={activeKey}
              id="drawer-body-accordion1"
            >
              <Accordion.Item
                eventKey="0"
                subTitle="input, Laptops etc."
                showNotificationError={isError}
                id="drawer-body-accordion1-item1"
              >
                <Accordion.Header
                  id="drawer-body-accordion1-header1"
                >
                  <div
                    id="drawer-body-accordion1-header1-div1"
                  >
                    List Info
                  </div>
                </Accordion.Header>
                <Accordion.Body
                  id="drawer-body-accordion1-body"
                >
                  {isErrorWindow && (
                    <NotificationBubble
                      variant="warning"
                      isAnimate={showAnimation}
                      id="drawer-body-notificationBubble1"
                    >
                      Show notification window on close button when you click on accordion
                    </NotificationBubble>
                  )}
                  Show notification window on close button when you click on accordion.
                  <div
                    id="drawer-body-div1"
                  >
                    <Button
                      onClickHandler={onClick}
                      id="drawer-body-button1"
                    >
                      Save
                    </Button>
                    <Button
                      onClickHandler={onCancel}
                      id="drawer-body-button2"
                    >
                      Cancel
                    </Button>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item
                eventKey="1"
                id="drawer-body-accordion2-item1"
                subTitle="Headphones, Laptops etc."
              >
                <Accordion.Header
                  id="drawer-body-accordion2-header1"
                >
                  <div
                    id="drawer-body-accordion2-header1-div1"
                  >
                    Title
                  </div>
                </Accordion.Header>
                <Accordion.Body
                  id="drawer-body-accordion2-body"
                >
                  {' '}
                  <LoremIpsum
                    id="drawer-body-accordion2-body-context"
                  />
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item
                eventKey="2"
                subTitle="form, Laptops etc."
                id="drawer-body-accordion3-item1"
              >
                <Accordion.Header
                  id="drawer-body-accordion3-header1"
                >
                  <div
                    id="drawer-body-accordion3-header1-div1"
                  >
                    Form Info
                  </div>
                </Accordion.Header>
                <Accordion.Body
                  id="drawer-body-accordion3-body"
                >
                  <NotificationBubble
                    variant="warning"
                    id="drawer-body-accordion3-notificationBubble1"
                  >
                    <LoremIpsum
                      id="drawer-body-accordion3-notificationBubble1-context"
                    />
                  </NotificationBubble>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Drawer.Body>
          <Drawer.Footer>
            <Button
              variant="primary"
              onClickHandler={() => storyRef.current.close()}
              id="drawer-footer-button1"
            >
              Call MyRef.current.close()
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </>
  )
}

export const ErrorNotificationWindowAccordionAndDrawerStory = (args) => (
  <ErrorNotificationWindowAccordionAndDrawerStoryDemo
    {...args}
  />
)

ErrorNotificationWindowAccordionAndDrawerStory.parameters = {
  docs: {
    source: {
      code: ErrorNotificationWindowAccordionAndDrawerStoryDocs,
    },
  },
}
const Content = styled.div`
  background: lightgray;
  height: 200px;
  padding: 12px;
  transition: width 0.2s;
`

const DrawerSizesStoryDemo = (args) => {
  const contentSizes = ['150px', '500px', '750px', '944px']
  const drawerSizes = ['sm', 'md', 'lg', 'xl']
  const storyRef = useRef()
  const [contentInd, setContentInd] = useState(0)
  const [drawerInd, setDrawerInd] = useState(0)
  return (
    <>
      <Drawer
        {...args}
        size={drawerSizes[drawerInd]}
        ref={storyRef}
        arialabel="Drawer should resize in too small viewport"
      >
        <Drawer.Trigger>
          <Button
            variant="primary"
            id="drawer-trigger-button1"
          >
            Open content size drawer
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>
            Drawer should resize in too small viewport
            <Drawer.Close />
          </Drawer.Title>
          <Drawer.Body>
            <Button
              size="sm"
              id="drawer-body-button1"
              onClickHandler={() => setDrawerInd(0)}
            >
              small drawer
            </Button>
            <br />
            <Button
              size="sm"
              id="drawer-body-button2"
              onClickHandler={() => setDrawerInd(1)}
            >
              med drawer
            </Button>
            <br />
            <Button
              size="sm"
              onClickHandler={() => setDrawerInd(2)}
            >
              large drawer
            </Button>
            <br />
            <Button
              size="sm"
              id="drawer-body-button3"
              onClickHandler={() => setDrawerInd(3)}
            >
              x-large drawer
            </Button>
            <br />
            <Button
              variant="secondary"
              size="sm"
              id="drawer-body-button4"
              onClickHandler={() => setContentInd(0)}
            >
              small content
            </Button>
            <br />
            <Button
              variant="secondary"
              size="sm"
              id="drawer-body-button5"
              onClickHandler={() => setContentInd(1)}
            >
              med content
            </Button>
            <br />
            <Button
              variant="secondary"
              size="sm"
              id="drawer-body-button6"
              onClickHandler={() => setContentInd(2)}
            >
              large content
            </Button>
            <br />
            <Button
              variant="secondary"
              size="sm"
              id="drawer-body-button7"
              onClickHandler={() => setContentInd(3)}
            >
              x-large content
            </Button>
            <br />
            <Content
              style={{ width: `${contentSizes[contentInd]}` }}
              id="drawer-body-content"
            >
              content
            </Content>
          </Drawer.Body>
        </Drawer.Content>
      </Drawer>
    </>
  )
}

const DrawerSizesStory = (args) => (
  <DrawerSizesStoryDemo
    {...args}
  />
)

export const DrawerSizes = DrawerSizesStory.bind({})

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.drawer.id}
/>
