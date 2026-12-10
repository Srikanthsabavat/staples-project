import PropTypes from 'prop-types'
import React, { useContext, useRef, useState } from 'react'
import { getVisualFilterIconBackgroundColor, getVisualFilterIconColor } from '../../styles/tokens'
import { CANON_TO_EVENT_KEY, getEventKey, getInitialBreakpoint } from '../../utility/helpers'
import { VisualFilterContext } from '../../utility/useCustomContext'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import { Icon } from '../Icon/Icon'
import { Link } from '../Link/Link'
import {
  Wrapper,
  MediaWrapper,
  Label,
  Content,
} from './VisualFilter.styles'

// minimal helper: take first candidate from a srcset string
function pickSrcFromSrcSet(srcSet) {
  if (!srcSet || typeof srcSet !== 'string') {
    return undefined
  }

  const firstCandidate = srcSet.split(',')[0].trim()
  const parts = firstCandidate.split(/\s+/)
  return parts[0] || undefined
}

export function Item({
  label,
  onClickHandler,
  id = 'visualFilter-0',
  customCSS = null,
  labelCSS = '',
  children = '',
  url = '',
  target = '_self',
  mediaType = 'image',
  maxLength = 30,
  ariaLabel = undefined,
  iconColor = 'red',
  icon: IconComponent = null,
  /**
   * @deprecated Use the `icon` prop with a direct icon component instead.
   */
  iconName = 'account',
  bleed: propsBleed,
  border: propsBorder,
  orientation: propsOrientation,
  background: propsBackground,
  retainAspectRatio: propsRetainAspectRatio,
  iconDualTone: propsIconDualTone,
}) {
  let {
    bleed,
    border,
    orientation,
    background,
    retainAspectRatio,
    iconDualTone,
  } = useContext(VisualFilterContext)
  
  bleed = propsBleed ?? bleed
  border = propsBorder ?? border
  orientation = propsOrientation ?? orientation
  background = propsBackground ?? background
  retainAspectRatio = propsRetainAspectRatio ?? retainAspectRatio
  iconDualTone = propsIconDualTone ?? iconDualTone

  const [currentBreakpoint, setCurrentBreakpoint] = useState(
    getInitialBreakpoint()
  )

  const linkRef = useRef(null)

  const breakpointCallback = (breakpoint) => {
    if (currentBreakpoint !== breakpoint) {
      setCurrentBreakpoint(breakpoint)
    }
  }

  const keyPressHandler = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      linkRef.current.click()
    }
  }

  const handleClick = (e) => {
    onClickHandler(true, id, e)
  }

  const childrenArray = React.Children.toArray(children)

  const imageElement = childrenArray.find(child =>
    React.isValidElement(child) && child.type === 'img'
  )

  let imageSrc = imageElement?.props?.src
  const imageAlt = imageElement?.props?.alt

  // NEW: fallback to srcset if src is missing
  if (!imageSrc && imageElement?.props) {
    const imageSrcSet =
      imageElement.props.srcSet ||
      imageElement.props.srcset ||
      imageElement.props['data-srcset']

    if (imageSrcSet) {
      imageSrc = pickSrcFromSrcSet(imageSrcSet)
    }
  }

  const convertImageToBackground = !!imageSrc && retainAspectRatio && mediaType === 'image' && background

  const iconColorMatch = getVisualFilterIconColor(iconColor)
  const iconBackground = getVisualFilterIconBackgroundColor(iconColor)
  const renderedIcon = IconComponent ? <IconComponent
    color={iconColorMatch}
    size={40}
  /> : <Icon
    name={iconName}
    color={iconColorMatch}
    size={40}
  />

  const generateItem = () => {
    return (
      <>
        <Content
          data-type="content"
          breakpoint={currentBreakpoint}
          bleed={bleed}
          border={border}
          orientation={orientation}
          background={background}
          mediaType={mediaType}
        >
          <MediaWrapper
            breakpoint={currentBreakpoint}
            iconBackground={iconBackground}
            iconDualTone={iconDualTone}
            orientation={orientation}
            background={background}
            bleed={bleed}
            mediaType={mediaType}
            src={convertImageToBackground ? imageSrc : null}
            role={convertImageToBackground ? 'img' : ''}
            ariaLabel={convertImageToBackground ? imageAlt : ''}
            retainAspectRatio={retainAspectRatio}
          >
            {mediaType === 'icon' && !children
              ? renderedIcon
              : !convertImageToBackground && children
            }
          </MediaWrapper>
          <Label
            ref={linkRef}
            labelCSS={labelCSS}
            orientation={orientation}
            background={background}
            bleed={bleed}
            mediaType={mediaType}
          >
            {label && label.length > maxLength ? label.slice(0, maxLength) + '...' : label}
          </Label>
        </Content>
        <Breakpoint onBreakpointChange={breakpointCallback} />
      </>
    )
  }

  return (
    !(onClickHandler == null && url == '') && (
      <Wrapper
        data-sui
        onClick={
          onClickHandler != null
            ? (e) => {
                handleClick(e)
              }
            : null
        }
        onKeyDown={(e) => {
          keyPressHandler(e)
        }}
        id={id}
        role={url ? 'link' : 'button'}
        customCSS={customCSS}
        aria-label={ariaLabel ?? label}
        tabIndex={0}
        breakpoint={currentBreakpoint}
      >
        {url != '' ? (
          <Link
            href={url}
            target={target}
            underline={false}
            color="color_black"
            focusable={false}
            customCSS={'height: 100%;margin: 0;'}
          >
            {generateItem()}
          </Link>
        ) : (
          generateItem()
        )}
      </Wrapper>
    )
  )
}

Item.propTypes = {
  url: PropTypes.string,
  id: PropTypes.string,
  customCSS: PropTypes.string,
  labelCSS: PropTypes.string,
  label: PropTypes.string.isRequired,
  children: PropTypes.node,
  target: PropTypes.string,
  mediaType: PropTypes.oneOf(['image', 'icon']),
  ariaLabel: PropTypes.string,
  iconColor: PropTypes.oneOf(['red', 'blue', 'green', 'orange', 'black', 'pink']),
  icon: PropTypes.elementType,
  /** @deprecated Use `icon` with a direct icon component instead. */
  iconName: PropTypes.string,
  iconDualTone: PropTypes.bool,
}
