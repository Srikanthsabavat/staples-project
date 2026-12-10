
import PropTypes from 'prop-types'
import React from 'react'
import {
  useCustomContext,
  AccordionContext,
  AccordionItemContext,
} from '../../../utility/useCustomContext'
import { Spinner } from '../../Animations/Spinner'
import {
  AccordionBody,
  TrimmedBorder,
  AccordionContainer,
  LoadingWrapper,
  LoadingContainer,
} from '../Accordion.styles'

export const Body = ({ children = null, customCSS = null }) => {
  const {
    ariaIdPrefix,
    currentBreakpoint,
    openAccordions,
    contentRef,
    variant,
    maxHeight,
    maxWidth,
    loadingText,
    renderWhenClosed,
  } = useCustomContext(AccordionContext)
  const { eventKey } = useCustomContext(AccordionItemContext)
  const isOpen = openAccordions.includes(eventKey)
  const childProp = !!(children !== null && children !== undefined)
  const loadingContent = (
    <LoadingWrapper>
      <Spinner />
      {loadingText && (
        <LoadingContainer
          breakpoint={currentBreakpoint}
          aria-live="polite"
        >
          {loadingText}
        </LoadingContainer>
      )}
    </LoadingWrapper>
  )
  if (!isOpen && !renderWhenClosed) {
    return null
  }
  return (
    <>
      <AccordionBody
        data-sui
        data-testid="accordion-body"
        aria-hidden={!isOpen}
        hidden={!isOpen}
        role="region"
        id={`${ariaIdPrefix}-accordion-content-${eventKey}`}
        open={isOpen}
        childProp={childProp}
        maxHeight={maxHeight}
        maxWidth={maxWidth}
        variant={variant}
        aria-labelledby={`${ariaIdPrefix}-accordion-button-${eventKey}`}
      >
        <AccordionContainer
          data-testid="accordion-body-container"
          customCSS={customCSS}
          open={isOpen}
          maxWidth={maxWidth}
          childProp={childProp}
          breakpoint={currentBreakpoint}
          ref={contentRef}
        >
          {childProp ? children : loadingContent}
        </AccordionContainer>
      </AccordionBody>
      <TrimmedBorder data-sui />
    </>
  )
}

Body.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  customCSS: PropTypes.string,
}
