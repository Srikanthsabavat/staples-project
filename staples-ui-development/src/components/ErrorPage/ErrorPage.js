import PropTypes from 'prop-types'
import React, { useState } from 'react'
import { getInitialBreakpoint, checkWindow } from '../../utility/helpers'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { ErrorPageContainer, ErrorContent } from './ErrorPage.styles'
import { OldErrorImage } from './images/OldErrorImage'

export function ErrorPage({
  statusCode = 404,
  children = null,
  redirectionUrl = '',
  exploringUrl = '/',
  refreshingPage = false,
  id = '',
  errorPageMessages = {
    mainText: '',
    subMainText: '',
    errorMessage: '',
    buttonAndLinkText: '',
    exploringText: '',
    continueText: '',
  },
}) {
  const {
    mainText,
    subMainText,
    errorMessage,
    buttonAndLinkText,
    continueText,
    exploringText,
  } = errorPageMessages

  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  const reloadPage = () => {
    if (checkWindow()) {
      window.location.reload()
    }
  }

  const handleReloadKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      reloadPage()
    }
  }

  return (
    <ErrorPageContainer
      data-sui
      breakpoint={currentBreakpoint}
      id={id}
    >
      {OldErrorImage()}
      <ErrorContent breakpoint={currentBreakpoint}>
        {statusCode != 'none' && <h4>{statusCode}</h4>}
        {children ? (
          <React.Fragment>{children}</React.Fragment>
        ) : (
          <React.Fragment>
            {mainText ? <h3>{mainText}</h3> : ''}
            {subMainText ? <h3>{subMainText}</h3> : ''}
            <p>
              {errorMessage}
              {refreshingPage && buttonAndLinkText ? (
                <span
                  role='button'
                  tabIndex={0}
                  onClick={reloadPage}
                  onKeyDown={handleReloadKeyDown}
                  data-testid="button-id"
                  aria-label={buttonAndLinkText}
                >
                  {buttonAndLinkText}
                </span>
              ) : (
                ''
              )}
              {redirectionUrl && buttonAndLinkText ? (
                <a
                  href={redirectionUrl}
                  data-testid="link-id"
                >
                  {buttonAndLinkText}
                </a>
              ) : (
                ''
              )}
              {continueText}
              {exploringUrl && exploringText ? (
                <a href={exploringUrl}> {exploringText}</a>
              ) : (
                ''
              )}
            </p>
          </React.Fragment>
        )}
      </ErrorContent>
      <Breakpoint onBreakpointChange={breakpointCallback} />
    </ErrorPageContainer>
  )
}

ErrorPage.propTypes = {
  statusCode: PropTypes.oneOf([404, 500, 'none']),
  children: PropTypes.oneOfType([
    PropTypes.node,
    PropTypes.arrayOf(PropTypes.node),
  ]),
  redirectionUrl: PropTypes.string,
  exploringUrl: PropTypes.string,
  refreshingPage: PropTypes.bool,
  id: PropTypes.string,
  errorPageMessages: PropTypes.object,
}