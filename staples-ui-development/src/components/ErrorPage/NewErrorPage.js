import PropTypes from 'prop-types'
import React, { Suspense, lazy, useMemo, useState } from 'react'
import { getInitialBreakpoint, checkWindow } from '../../utility/helpers'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { Button } from '../Button/Button'
import {
  Actions,
  Container,
  Content,
  ImageFallback,
  ImageWrapper,
  LegacyStatusCode,
  MainText,
  SubText,
} from './NewErrorPage.styles'

const NoneImage = lazy(() =>
  import('./images/NoneImage').then((module) => ({
    default: module.NoneImage,
  }))
)

const ServerErrorImage = lazy(() =>
  import('./images/ServerErrorImage').then((module) => ({
    default: module.ServerErrorImage,
  }))
)

const NotFoundImage = lazy(() =>
  import('./images/NotFoundImage').then((module) => ({
    default: module.NotFoundImage,
  }))
)

const defaultLegacyMessages = {
  mainText: '',
  subMainText: '',
  errorMessage: '',
  buttonAndLinkText: '',
  exploringText: '',
  continueText: '',
}

const imageSizes = {
  none: {
    width: 100,
    height: 100,
  },
  404: {
    width: 100,
    height: 100,
  },
  500: {
    width: 200,
    height: 200,
  },
}

const getImageSize = (statusCode) => imageSizes[statusCode] || imageSizes[404]

const getDefaultMessage = (statusCode, textType) => {
  if (textType === 'mainText') {
    return statusCode === 500
      ? 'Oops, that’s our bad'
      : 'Oops, something slipped'
  }

  return statusCode === 500
    ? 'Everything on our end just took an unscheduled coffee break. We’ve alerted the team to come help. In the meantime here are some helpful links.'
    : "We can't show you this page right now, but the rest of the site is fine."
}

const getDefaultLinks = (statusCode) => [
  ...(statusCode !== 404
    ? [{ text: 'Reload Page', action: 'reload' }]
    : []),
  { text: 'Return to Home page', action: 'navigate', href: '/' },
  { text: 'Help center', action: 'navigate', href: '/hc' },
]

const getImageComponent = (statusCode) => {
  if (statusCode === 'none') return NoneImage
  if (statusCode === 500) return ServerErrorImage

  return NotFoundImage
}

const ErrorPageImage = ({
  statusCode,
  breakpoint,
  imageWidth,
  imageHeight,
}) => {
  const Image = useMemo(() => getImageComponent(statusCode), [statusCode])

  return (
    <Suspense
      fallback={
        <ImageFallback
          breakpoint={breakpoint}
          imageWidth={imageWidth}
          imageHeight={imageHeight}
          aria-hidden='true'
        />
      }
    >
      <Image />
    </Suspense>
  )
}

ErrorPageImage.propTypes = {
  statusCode: PropTypes.oneOf([404, 500, 'none']),
  breakpoint: PropTypes.string,
  imageWidth: PropTypes.number,
  imageHeight: PropTypes.number,
}

export function ErrorPage({
  statusCode = 404,
  children = null,
  redirectionUrl = '',
  exploringUrl = '/',
  refreshingPage = false,
  id,
  errorPageMessages = defaultLegacyMessages,
  errorMessages = null,
  links = null,
}) {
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

  const handleLegacyRefreshKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      reloadPage()
    }
  }

  const isLegacyFlow =
    errorPageMessages && Object.values(errorPageMessages).some(Boolean)

  const getErrorMessages = () => ({
    mainText:
      errorMessages?.mainText ?? getDefaultMessage(statusCode, 'mainText'),
    subMainText:
      errorMessages?.subMainText ?? getDefaultMessage(statusCode, 'subMainText'),
  })

  const getLinks = () => {
    if (Array.isArray(links) && links.length > 0) {
      return links
    }

    return getDefaultLinks(statusCode)
  }

  const renderChildren = () => (
    <Content>
      {statusCode != 'none' && (
        <LegacyStatusCode aria-label={`Error ${statusCode}`}>
          {statusCode}
        </LegacyStatusCode>
      )}
      {children}
    </Content>
  )

  const renderLegacyErrorPage = () => (
    <Content>
      {statusCode != 'none' && (
        <LegacyStatusCode aria-label={`Error ${statusCode}`}>
          {statusCode}
        </LegacyStatusCode>
      )}
      <MainText as='h1'>
        {errorPageMessages.mainText}
        {errorPageMessages.subMainText && ` ${errorPageMessages.subMainText}`}
      </MainText>
      <SubText>
        {errorPageMessages.errorMessage}

        {refreshingPage && (
          <>
            {' '}
            <span
              role='button'
              tabIndex={0}
              onClick={reloadPage}
              onKeyDown={handleLegacyRefreshKeyDown}
              data-testid='error-page-refresh-action'
            >
              {errorPageMessages.buttonAndLinkText}
            </span>
          </>
        )}

        {redirectionUrl && (
          <>
            {' '}
            <a
              href={redirectionUrl}
              data-testid='error-page-redirect-link'
            >
              {errorPageMessages.buttonAndLinkText}
            </a>
          </>
        )}

        {errorPageMessages.continueText && (
          <> {errorPageMessages.continueText}</>
        )}

        {errorPageMessages.exploringText && (
          <>
            {' '}
            <a href={exploringUrl}>{errorPageMessages.exploringText}</a>
          </>
        )}
      </SubText>
    </Content>
  )

  const renderUpdatedErrorPage = () => {
    const { mainText, subMainText } = getErrorMessages()

    return (
      <Content>
        <MainText as='h1'>{mainText}</MainText>
        <SubText>{subMainText}</SubText>
        <Actions aria-label='Error page actions'>
          {getLinks().map((link) => (
            <Button
              key={`${link.text}-${link.href || link.action}`}
              id={link.id}
              variant='secondary'
              asLink={link.action === 'navigate' ? link : undefined}
              onClickHandler={
                link.action === 'reload' ? reloadPage : undefined
              }
              size='md'
            >
              {link.text}
            </Button>
          ))}
        </Actions>
      </Content>
    )
  }

  const { width, height } = getImageSize(statusCode)

  return (
    <Container
      data-sui
      id={id}
      statusCode={statusCode}
      breakpoint={currentBreakpoint}
      role='region'
      aria-label='Error page'
    >
      <ImageWrapper
        breakpoint={currentBreakpoint}
        imageWidth={width}
        imageHeight={height}
        aria-hidden='true'
      >
        <ErrorPageImage
          statusCode={statusCode}
          breakpoint={currentBreakpoint}
          imageWidth={width}
          imageHeight={height}
        />
      </ImageWrapper>
      {children
        ? renderChildren()
        : isLegacyFlow
          ? renderLegacyErrorPage()
          : renderUpdatedErrorPage()}
      <Breakpoint onBreakpointChange={breakpointCallback} />
    </Container>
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
  errorMessages: PropTypes.shape({
    mainText: PropTypes.string,
    subMainText: PropTypes.string,
  }),
  links: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      text: PropTypes.string,
      action: PropTypes.oneOf(['navigate', 'reload']),
      href: PropTypes.string,
      target: PropTypes.string,
    })
  ),
}
