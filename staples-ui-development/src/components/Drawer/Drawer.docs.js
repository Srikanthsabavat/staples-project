export const drawerDocs = `
  The Drawer component is a compound component for showing the drawer modal. Use the Drawer as the parent component to all the drawer subcomponents.
  customCSS is prop to customize the css properties for subcomponents like Content, Body, Title, StickyHeader, Footer, Close etc.
 
  ## Required Subcomponents
   - Drawer.Trigger (wraps your button or other clickable element that should trigger the drawer opening)
   - Drawer.Content (wraps all the content subcomponents, including title, close, body, sticky header and footer)
   - Drawer.Title (heading title element inside the drawer)
   - Drawer.Body (main content area inside the drawer)


  ## Optional Subcomponents
   - Drawer.Close (used in Drawer.Title)
   - Drawer.StickyHeader (appears below title, before body content)
   - Drawer.Footer (appears below body content)


  ## Refs
  You may attach a ref to the Drawer and it will be forwarded. 
  There are 3 built-in functions to call with your custom ref:

  - focus: call with \`MyRef.current.focus()\`
  - open: call to dynamically open drawer with \`MyRef.current.open()\`
  - close: call to dynamically close drawer with \`MyRef.current.close()\`
  
`

export const drawerCode = `
  <Drawer ref={MyRef}>
    <Drawer.Trigger>
      // this should be the button or clickable component that triggers drawer
      <Button variant="primary">Trigger the Drawer</Button>
    </Drawer.Trigger>
    <Drawer.Content>
      // everything that appears in drawer goes here
      <Drawer.Title customCSS="div, span {padding: 0; } padding: 0;">
        // put title and optional icon here
        // drawer close provides close button, will only appear if included here
        <Drawer.Close />
      </Drawer.Title>
      <Drawer.StickyHeader>
        // optional sticky header content
      </Drawer.StickyHeader>
      <Drawer.Body>
        // All scrolling content
      </Drawer.Body>
      <Drawer.Footer>
        // optional footer content
      </Drawer.Footer>
    </Drawer.Content>
  </Drawer>
`

export const ErrorNotificationWindowAccordionAndDrawerStoryDocs = `import CogIcon from 'staples-ui/dist/icons/cog'

{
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
          <Button variant="primary">Drawer Trigger</Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>
            <span>
              <CogIcon size={20} color="color_text_brand" />
            </span>
            <div>Drawer title which may be long</div>
            <Drawer.Close />
          </Drawer.Title>
          <Drawer.StickyHeader>Sticky Header content</Drawer.StickyHeader>
          <Drawer.Body>
            <Accordion
              {...args}
              onClickCallBack={onClickCallBackFn}
              activeKey={activeKey}
            >
              <Accordion.Item
                eventKey="0"
                subTitle="input, Laptops etc."
                showNotificationError={isError}
              >
                <Accordion.Header>
                  <div>List Info</div>
                </Accordion.Header>
                <Accordion.Body>
                  {isErrorWindow && (
                    <NotificationBubble variant="warning" isAnimate={showAnimation}>
                      Show notification window on close button when you click on
                      accordion
                    </NotificationBubble>
                  )}
                  Show notification window on close button when you click on
                  accordion.
                  <div>
                    <Button onClickHandler={onClick}>Save</Button>
                    <Button onClickHandler={onCancel}>Cancel</Button
                  </div>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1" subTitle="Headphones, Laptops etc.">
                <Accordion.Header>
                  <div>Title</div>
                </Accordion.Header>
                <Accordion.Body>
                  {' '}
                  <LoremIpsum />
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="2" subTitle="form, Laptops etc.">
                <Accordion.Header>
                  <div>Form Info</div>
                </Accordion.Header>
                <Accordion.Body>
                  <NotificationBubble variant="warning">
                    <LoremIpsum />
                  </NotificationBubble>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Drawer.Body>
          <Drawer.Footer>
            <Button
              variant="primary"
              onClickHandler={() => storyRef.current.close()}
            >
              Call MyRef.current.close()
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </>
  )
}`
