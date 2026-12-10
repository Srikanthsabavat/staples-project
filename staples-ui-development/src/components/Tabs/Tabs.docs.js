export const tabsDocs = `
Tabs is a compound component that is composed of a title and associated content. The content changes based on which title button is clicked. Use Tabs as the parent container to all of the Tabs subcomponents.

  ## Required Subcomponents
   - Tabs.TabContainer (wrapper that contains all of the indivial tab title elements)
   - Tabs.Tab (tab title element)
   - Tabs.TabContentContainer (wrapper that creates the body for the tab content)
   - Tabs.TabContent (main content area for the tab content that changes based on which tab is currently active)
  
  ## Ref 
   - Method changeTab  passed from ref (change the active tab position with calling the onClick.)
   - Method setActiveTab  passed from ref (only wanted to change the active tab position without calling the onClick.)
   `

export const tabsCode = `
// Tabs Code Example
import AccountIcon from 'staples-ui/dist/icons/account'

const tabsRef = useRef()
return (
  <React.Fragment>
    <Tabs ref={tabsRef} {...args}>
      <Tabs.TabContainer>
        {tabsExamples.map((item, index) => (
          <Tabs.Tab key={index} index={index} name={item.title} tabsData={tabsExamples}>
            // if desire optional icon, please also pass in an icon component before or after the title
            // <AccountIcon />
            {item.title}
          </Tabs.Tab>
        ))}
      </Tabs.TabContainer>
      <Tabs.TabContentContainer>
        {tabsExamples.map((item, index) => (
          <Tabs.TabContent key={index} index={index}>{item.content}</Tabs.TabContent>
        ))}
      </Tabs.TabContentContainer>
    </Tabs>
  </React.Fragment>
)
`

export const changeTabsCode = `
// Change Tabs Programmatically Code Example
const tabsRef = useRef()
return (
  <React.Fragment>
    <Tabs ref={tabsRef} {...args}>
      <Tabs.TabContainer>
        {tabsExamples.map((item, index) => (
          <Tabs.Tab key={index} index={index} name={item.title} tabsData={tabsExamples}>{item.title}</Tabs.Tab>
        ))}
      </Tabs.TabContainer>
      <Tabs.TabContentContainer>
        {tabsExamples.map((item, index) => (
          <Tabs.TabContent key={index} index={index}>{item.content}</Tabs.TabContent>
        ))}
      </Tabs.TabContentContainer>
    </Tabs>
    <Button onClick={() => tabsRef.current.changeTab(3)}>Change to Tab 4</Button>
    <Button onClickHandler={() => tabsRef.current.setActiveTab(3)}>
    Change to Tab 4 ()
      </Button>
  </React.Fragment>
)
`

export const verticalTabsCode = `
// Vertical Tabs Code Example
import AccountIcon from 'staples-ui/dist/icons/account'

const tabsRef = useRef()
return (
  <Tabs ref={tabsRef} {...args}>
    <ul style={{ borderRight: '1px solid #bcbcbc' }}>
      {tabsExamples.map((item, index) => (
        <Tabs.Tab key={index} index={index} name={item.title}>
          {index === 3 && (
            <span style={{ padding: '0 4px' }}>
              <AccountIcon size={16} />
            </span>
          )}{' '}
          {item.title}
        </Tabs.Tab>
      ))}
    </ul>
    <Tabs.TabContentContainer>
      {tabsExamples.map((item, index) => (
        <Tabs.TabContent key={index} index={index}>
          {item.content}
        </Tabs.TabContent>
      ))}
    </Tabs.TabContentContainer>
  </Tabs>
)
`
