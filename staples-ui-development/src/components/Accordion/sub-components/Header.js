
import PropTypes from 'prop-types'
import React from 'react'
import CaretDownIcon from '../../../icons/caret-down'
import CaretUpIcon from '../../../icons/caret-up'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../../utility/helpers'
import {
  useCustomContext,
  AccordionContext,
  AccordionItemContext,
} from '../../../utility/useCustomContext'
import {
  AccordionHeader,
  Arrow,
  TitleWrapper,
  SubTitleWrapper,
  AccordionHeading,
} from '../Accordion.styles'

export const Header = ({ children = null, customCSS = null }) => {
  const {
    ariaIdPrefix,
    currentBreakpoint,
    onClick,
    openAccordions,
    handleKeyDown,
    lock,
    variant,
    renderWhenClosed,
  } = useCustomContext(AccordionContext)
  const { eventKey, subTitle, showNotificationError } =
    useCustomContext(AccordionItemContext)
  const isOpen = openAccordions.includes(eventKey)
  const buttonId = `${ariaIdPrefix}-accordion-button-${eventKey}`
  const contentId = `${ariaIdPrefix}-accordion-content-${eventKey}`

  return (
    <AccordionHeading
      data-sui
      role="heading"
      aria-level={3}
    >
      <AccordionHeader
        data-testid="accordion-header"
        customCSS={customCSS}
        variant={variant}
        breakpoint={currentBreakpoint}
        id={buttonId}
        onClick={(event) => {
          if (event.target.closest('a,button,input,select,textarea,[role="button"]')) return
          onClick(event, eventKey, showNotificationError)
        }}
      >
        <TitleWrapper>
          <span>{children}</span>
          <button
            type="button"
            data-testid="accordion-header-trigger"
            aria-label={isOpen ? 'Collapse accordion section' : 'Expand accordion section'}
            aria-expanded={isOpen}
            aria-controls={isOpen || renderWhenClosed ? contentId : undefined}
            aria-disabled={lock}
            onClick={(event) => onClick(event, eventKey, showNotificationError)}
            onKeyDown={(event) => handleKeyDown(event, eventKey, showNotificationError)}
            style={{ border: 0, background: 'transparent', cursor: 'pointer', padding: 0 }}
          >
            <Arrow breakpoint={currentBreakpoint}>
              {isOpen ? <CaretUpIcon size={14} /> : <CaretDownIcon size={14} />}
            </Arrow>
          </button>
        </TitleWrapper>
        {subTitle && <SubTitleWrapper>{subTitle}</SubTitleWrapper>}
      </AccordionHeader>
    </AccordionHeading>
  )
}

Header.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  customCSS: PropTypes.string,
}
