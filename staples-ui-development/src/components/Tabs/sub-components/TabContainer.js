import PropTypes from 'prop-types'
import React from 'react'
import {
  useCustomContext,
  TabsContext,
} from '../../../utility/useCustomContext'
import { OffsetCarousel } from '../../OffsetCarousel/OffsetCarousel'
import { StyledTabContainer } from '../Tabs.styles'
import { TabCarousel } from './TabCarousel/TabCarousel'

export const TabContainer = ({
  children = '',
  leftAlign = false,
}) => {
  const {
    tabHeight,
    tabWidth,
    tabsContainerHeight,
    currentBreakpoint,
    variant,
    isCarousel,
    forceTabCarousel,
    activeTab,
    isXSTabReset,
  } = useCustomContext(TabsContext)
  return (
    <StyledTabContainer
      data-sui
      variant={variant}
    >
      {variant === 'horizontal' && isCarousel && !forceTabCarousel ?
        (
          <OffsetCarousel
            pageWidth={220}
            isTabContent={true}
          >
            {children}
          </OffsetCarousel>
        )
        :
        (<TabCarousel
          thumbnails={children}
          cardBreadth={
            currentBreakpoint === 'sm' || currentBreakpoint === 'xs'
              ? tabWidth * TABWIDTH_OFFSET
              : tabWidth
          }
          cardHeight={tabHeight}
          size="sm"
          variant={variant}
          carouselHeight={tabsContainerHeight}
          leftAlign={leftAlign}
          tabIndex={activeTab}
          isXSTabReset={isXSTabReset}
        >
          {children}
        </TabCarousel>)
      }

    </StyledTabContainer>
  )
}

const TABWIDTH_OFFSET = 0.75


TabContainer.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  leftAlign: PropTypes.bool,
}
