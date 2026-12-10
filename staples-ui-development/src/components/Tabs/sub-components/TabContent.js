
import PropTypes from 'prop-types'
import React from 'react'
import { useCustomContext, TabsContext } from '../../../utility/useCustomContext'
import { StyledTabContent } from '../Tabs.styles'


export const TabContent = ({
  children = '',
  index,
  ...props
}) => {
  const { activeTab, rendersAllTabsInfo } = useCustomContext(TabsContext)
  const isActive = activeTab === index
  if (rendersAllTabsInfo) {
    return (
      <StyledTabContent
        role="tabpanel"
        isActive={isActive}
        {...props}
        data-sui
      >
        {children}
      </StyledTabContent>
    )
  }
  return (
    <div
      role="tabpanel"
      {...props}
      data-sui
    >
      {activeTab === index && children}
    </div>
  )
}

TabContent.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  index: PropTypes.number.isRequired,
}