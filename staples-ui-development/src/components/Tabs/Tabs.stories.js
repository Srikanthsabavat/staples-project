import React, { useRef } from 'react'
import { ComponentChangeNotes } from '../../doc-components/ComponentChangeNotes'
import AccountIcon from '../../icons/account'
import { components } from '../../release-notes/versions'
import { adaComplianceAxeCoreStatus } from '../../stories/adaComplianceStatusConfig'
import { Button } from '../Button/Button'
import { Rating } from '../Rating/Rating'
import { Tabs } from './Tabs'
import { tabsDocs, tabsCode, changeTabsCode } from './Tabs.docs'

export default {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs', 'stable', 'needs-a11y'],
  argTypes: {
    children: {
      table: { disable: true },
    },
    defaultTab: {
      table: { category: 'Appearance' },
      description: 'The default tab that will appear active on load. The value is the index of the tab to appear on load.',
    },
    disabled: {
      table: { category: 'Appearance' },
      description: 'Determines whether a tab is disabled',
    },
    leftAlign: {
      table: { category: 'Appearance' },
      description: 'Determines whether tabs are left align, should be add in TabContainer',
    },
    tabHeight: {
      table: { category: 'Appearance' },
      description: 'The height (px) of each individual tab. The default is 48 for large variant and 32 for small variant.',
    },
    tabWidth: {
      table: { category: 'Appearance' },
      description: 'The width (px) of each individual tab. The default is 220 for large variant and width is 100% for small variant.',
    },
    id: {
      table: { category: 'Markup' },
      description: 'The unique id for the Tabs parent component.',
    },
    index: {
      table: { category: 'Markup' },
      description: 'Required prop for Tab and TabContent. This is what links Tab to TabContent. The value is a number.',
    },
    onClick: {
      action: 'Tab selected',
      table: { category: 'Callbacks' },
      description: 'Applies an onClick callback to the tabs and provides the current tab. Add to the Tabs parent component.',
    },
    customCSS: {
      table: { category: 'Markup' },
      description: 'To customize the css properties',
    },
    variant: {
      table: { category: 'Appearance' },
      description: 'This changes the orientation of the tabs component, be sure to check the code example and configure your code appropriately.',
    },
    tabsContainerHeight: {
      table: { category: 'Appearance' },
      description: 'This sets the height (px) of the vertical carousel for the Tabs component.',
    },
    size: {
      table: { category: 'Appearance' },
      description: 'Determines the size for the component.',
    },
    rendersAllTabsInfo: {
      table: { category: 'Appearance' },
      description: 'To render all the tabs content.',
    },
    forceTabCarousel: {
      table: { category: 'Appearance' },
      description: 'Forces use of just the tab carousel and not the offset carousel/tab carousel combination solution. This is a temporrary prop -- it will be removed once TabCarousel has been rewritten.',
    },
    isXSTabReset: {
      table: { category: 'Appearance' },
      description: 'To show the selected tab viewport for XS',
    },
  },
  parameters: {
    viewMode: 'docs',
    staplesCustom: {
      axeCore: adaComplianceAxeCoreStatus.tabs,
      usage: {
        sections: [
          {
            title: 'Use When',
            content: [
              'Users need to switch between related sections without leaving the current page.',
              'Each tab has enough content to justify a separate panel.',
            ],
          },
          {
            title: 'Avoid When',
            content: [
              'The choices are form inputs; use Radio or SegmentedControls instead.',
              'The tabs would hide information users need to compare side by side.',
            ],
          },
        ],
      },
      status: {
        uxReview: {
          status: 'needs-review',
          notes: 'Last UX review date has not been recorded yet.',
        },
        staplesUiReview: {
          status: 'needs-review',
          notes: 'Last Staples UI review date has not been recorded yet.',
        },
        manualAccessibilityReview: {
          status: 'needs-review',
          notes: 'Manual keyboard navigation and tab-panel announcement review should be refreshed after the docs shell changes.',
        },
        documentationReview: {
          status: 'in-progress',
          notes: 'Usage guidance was added during Storybook modernization and still needs UX lead review.',
        },
        styledComponentsMigration: {
          status: 'not-started',
        },
      },
    },
    docs: {
      description: {
        component: tabsDocs,
      },
      source: {
        code: [tabsCode, changeTabsCode],
      },
    },
  },
}

const tabsExamples = [
  {
    title: 'Your Saved Items',
    content: 'This is the content 1',
  },
  {
    title: 'My orders pending approval My orders pending approval  My orders pending approval',
    content: 'This is the content 2',
  },
  {
    title: 'Reviews',
    content: '',
  },
  {
    title: 'Tab 4',
    content: 'This is the content 4',
  },
  {
    title: 'Tab 5',
    content: 'This is the content 5',
  },
  {
    title: 'Tab 6',
    content: 'This is the content 6',
  },
  {
    title: 'Tab 7',
    content: 'This is the content 7',
  },
  {
    title: 'Tab 8',
    content: 'This is the content 8',
  },
  {
    title: 'Tab 9',
    content: 'This is the content 9',
  },
  {
    title: 'Tab 10',
    content: 'This is the content 10',
  },
  {
    title: 'Tab 11',
    content: 'This is the content 11',
  },
  {
    title: 'Tab 12',
    content: 'This is the content 12',
  },
]

const TabsStoryDemo = (args) => {
  const { disabled, leftAlign } = { ...args }
  const tabsRef = useRef()
  return (
    <React.Fragment>
      <Tabs
        ref={tabsRef}
        {...args}
      >
        <Tabs.TabContainer
          leftAlign={leftAlign}
        >
          {tabsExamples.map((item, index) => (
            <Tabs.Tab
              key={index}
              index={index}
              title={item.title}
              disabled={disabled ? !item.content : false}
            >
              {index === 2 && (
                <span
                  style={{ padding: '0 8px' }}
                >
                  <Rating
                    tabIndex={-1}
                    reviewsURL="https://www.staples.com"
                    rating={4.5}
                    showCaret={false}
                    ratingTooltipContent={
                      <>
                        <p>
                          4.5
                        </p>
                      </>
                    }
                  />
                </span>
              )}
              {index === 3 && (
                <span
                  style={{ padding: '0 4px' }}
                >
                  <AccountIcon
                    size={16}
                  />
                </span>
              )}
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
      </Tabs>
    </React.Fragment>
  )
}

const TabsStory = (args) => (
  <TabsStoryDemo
    {...args}
  />
)

const TabsChangeTabStoryDemo = (args) => {
  const tabsRef = useRef()
  const { disabled } = { ...args }
  return (
    <React.Fragment>
      <Tabs
        ref={tabsRef}
        {...args}
      >
        <Tabs.TabContainer>
          {tabsExamples.map((item, index) => (
            <Tabs.Tab
              key={index}
              index={index}
              title={item.title}
              disabled={disabled ? !item.content : false}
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
      </Tabs>
      <Button
        onClickHandler={() => tabsRef.current.changeTab(3)}
      >
        Change to Tab 4
      </Button>
      <Button
        onClickHandler={() => tabsRef.current.setActiveTab(3)}
      >
        setActiveTab to Tab 4
      </Button>
    </React.Fragment>
  )
}

const TabsChangeTabStory = (args) => (
  <TabsChangeTabStoryDemo
    {...args}
  />
)

const VerticalTabsStoryDemo = (args) => {
  const tabsRef = useRef()
  return (
    <Tabs
      ref={tabsRef}
      {...args}
    >
      <Tabs.TabContainer>
        {tabsExamples.map((item, index) => (
          <Tabs.Tab
            key={index}
            index={index}
            title={item.title}
          >
            {index === 3 && (
              <span
                style={{ padding: '0 4px' }}
              >
                <AccountIcon
                  size={16}
                />
              </span>
            )}
            {' '}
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
    </Tabs>
  )
}

const VerticalTabsStory = (args) => (
  <VerticalTabsStoryDemo
    {...args}
  />
)

export const Base = TabsStory.bind({})
export const ChangeTab = TabsChangeTabStory.bind({})
export const VerticalTabs = VerticalTabsStory.bind({})

Base.args = {
  defaultTab: 0,
  id: 'Tabs-1',
  onClick: () => {},
  variant: 'horizontal',
  disabled: true,
}

ChangeTab.args = {
  defaultTab: 0,
  id: 'Tabs-2',
  onClick: () => {},
  disabled: true,
}

VerticalTabs.args = {
  defaultTab: 0,
  id: 'Vertical-Tabs-1',
  onClick: () => {},
  variant: 'vertical',
  tabHeight: 47,
}

export const ChangeNotes = () => <ComponentChangeNotes
  id={components.tabs.id}
/>
