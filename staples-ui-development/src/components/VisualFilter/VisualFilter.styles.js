import styled from 'styled-components'
import { typography } from '../../styles/fonts'
import { tokens } from '../../styles/tokens'
import { BREAKPOINTS } from '../../utility/helpers'

const breakpointConditions = ({ bp, xl, lg, md, sm, xs, xxs, rest }) => {
  if (bp === 'xl') {
    return xl ?? rest
  } else if (bp === 'lg') {
    return lg ?? rest
  } else if (bp === 'md') {
    return md ?? rest
  } else if (bp === 'sm') {
    return sm ?? rest
  } else if (bp === 'xs') {
    return xs ?? rest
  } else if (bp === 'xxs') {
    return xxs ?? rest
  } else {
    return rest
  }
}
const getImageWidth = (props) => {
  if (props.mediaType === 'icon') {
    return breakpointConditions({
      bp: props.breakpoint,
      xxs: isVertical(props) ? '48px' : '52px',
      xs: isVertical(props) ? '48px' : '52px',
      sm: isVertical(props) ? '64px' : '64px ',
      md: isVertical(props) ? '72px' : '72px ',
      rest: isVertical(props) ? '80px' : '80px ',
    })
  }
  if (hasBleed(props)) {
    if (isBackgroundMedia(props)) {
      if (!isVertical(props)) {
        return '100%'
      }
    }
    if (isVertical(props)) {
      return '100%'
    } else {
      return breakpointConditions({
        bp: props.breakpoint,
        xxs: '50px',
        xs: '50px',
        sm: '72px',
        md: '80px',
        rest: '92px',
      })
    }
  } else {
    return breakpointConditions({
      bp: props.breakpoint,
      xxs: hasBleed(props) ? '50px' : '48px',
      xs: hasBleed(props) ? '50px' : '48px',
      sm: hasBleed(props) ? '72px' : '64px',
      md: hasBleed(props) ? '80px' : '72px',
      rest: hasBleed(props) ? '92px' : '80px',
    })
  }
}
  
const getImageHeight = (props) => {
  if (props.mediaType === 'icon') {
    return breakpointConditions({
      bp: props.breakpoint,
      xxs: isVertical(props) ? '48px' : '52px',
      xs: isVertical(props) ? '48px' : '52px',
      sm: isVertical(props) ? '64px' : '64px ',
      md: isVertical(props) ? '72px' : '72px ',
      rest: isVertical(props) ? '80px' : '80px ',
    })
  }
  if (isBackgroundMedia(props) && isVertical(props)) {
    return breakpointConditions({
      bp: props.breakpoint,
      xxs: '128px',
      xs: '128px',
      sm: '150px',
      md: '158px',
      rest: '148px',
    })
  } else {
    return breakpointConditions({
      bp: props.breakpoint,
      xxs: hasBleed(props) ? '60px' : '48px',
      xs: hasBleed(props) ? '60px' : '48px',
      sm: hasBleed(props) ? '94px' : '64px',
      md: hasBleed(props) ? '102px' : '72px',
      rest: hasBleed(props) ? '92px' : '80px',
    })
  }
}

const isVertical = ({ orientation }) => {
  return orientation === 'vertical'
}
const deriveContentFlexDirection = (props) => {
  return isVertical(props)
    ? 'column'
    : 'row'
}

const isImage = ({ mediaType }) => mediaType === 'image'

const isBackgroundMedia = ({ background }) => {
  return background
}
const hasBorder = ({ border }) => {
  return border
}
const hasBleed = ({ bleed, mediaType, background }) => {
  return isImage({ mediaType }) && (bleed || background)
}

export const MediaWrapper = styled.div`
  position: relative;
  min-width: ${(props) => getImageWidth(props)};
  min-height: ${(props) => getImageHeight(props)};
  max-width: ${(props) => getImageWidth(props)};
  max-height: ${(props) => getImageHeight(props)};
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${tokens.color_white};

  ${(props) => props.mediaType === 'icon' && props.iconDualTone && {
    borderRadius: '99px',
    background: props.iconBackground,
  }}

  overflow: hidden;
  ${(props) => props.src && props.retainAspectRatio && props.mediaType === 'image' && {
    minHeight: getImageHeight(props),
    maxWidth: getImageWidth(props),
    width: '100%',
    height: '100%',
    backgroundImage: `url(${props.src})`,
    backgroundSize: 'cover', // Maintain aspect ratio
    backgroundPosition: 'center', // Center the image
    backgroundRepeat: 'no-repeat', // No tiling
  }};
  & img {
    width: ${(props) => getImageWidth(props)};
    height: ${(props) => getImageHeight(props)};
  }
  & svg {
    height: ${(props) =>
      props.breakpoint === 'xs'
        ? '28px'
        : props.breakpoint === 'sm'
        ? '32px'
        : props.breakpoint === 'md'
        ? '40px'
        : '48px'};
    width: ${(props) =>
      props.breakpoint === 'xs'
        ? '28px'
        : props.breakpoint === 'sm'
        ? '32px'
        : props.breakpoint === 'md'
        ? '40px'
        : '48px'};
  }
  > div {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  cursor: pointer;
  align-items: center;
  position: relative;
  padding: 0px;
  margin: 2px 0;
  &:hover {
      border: thin block solid;
  }
  height: 100%;
  border-radius: 16px;
  /* Target the <a> inside the StyledLink wrapper */
  & a, & a:link, & a:visited, & a:active, & a:hover {
    text-decoration: none !important;
    color: inherit !important; /* Ensures it doesn't change color on hover */
  }

  ${(props) => (props.customCSS ? props.customCSS : '')};
`

export const Label = styled.div`
  color: ${tokens.color_black};
  font-size: 14px;
  padding: ${(props) => isBackgroundMedia(props)
    ? '8px'
    : hasBleed(props)
      ? isVertical(props)
        ? '0 8px 12px 8px'
        : '8px 12px 8px 0'
      : '0 0 0 0'
  };
  font-family: ${typography.type.motiva};
  text-align: center;
  line-height: 18px;
  @media all and (max-width: ${BREAKPOINTS.xs}px) {
    font-size: 12px;
    line-height: 16px;
  }
  position: ${(props) => isBackgroundMedia(props) ? 'absolute' : 'initial'};
  ${(props) => (props.labelCSS ? props.labelCSS : '')};
`

export const Container = styled.div`
  [role='list'] {
    margin: 0.2rem auto;
    margin-left: ${(props) => breakpointConditions({
      bp: props.breakpoint,
      xxs: '12px',
      xs: '12px',
      sm: '12px',
    })};
    padding-right: ${(props) => breakpointConditions({
      bp: props.breakpoint,
      xs: '16px',
    })};
  }
`
export const Content = styled.div`
  ${(props) => hasBorder(props)
    ? {
      border: `thin solid ${tokens.color_gray_200}`,
    }
    : {}
  }
  ${(props) => isVertical(props)
    ? {
      gap: '8px',
    }
    : {
      gap: '16px',
    }
  }
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  ${(props) => isBackgroundMedia(props)
    ? 'justify-content: center;'
    : ''
  }
  flex-direction: ${(props) => deriveContentFlexDirection(props)};
  background-color: ${tokens.color_white};
  border-radius: 16px;
  &:hover {
    box-shadow: 0px 2px 12px 0px rgba(0, 0, 0, 0.30);
  }
  ${(props) =>
    ({
      padding: hasBleed(props)
        ? 0
        : isBackgroundMedia(props) && !isImage(props)
          ? isVertical(props) ? '0 ipx' : '8px 0'
          : breakpointConditions({
          bp: props.breakpoint,
          xxs: isVertical(props) ? '12px 8px' : '8px 8px 8px 2px',
          xs: isVertical(props) ? '12px 8px' : '8px 8px 8px 2px',
          sm: isVertical(props) ? '12px 8px' : '8px',
          md: isVertical(props) ? '12px 8px' : '8px',
          rest: isVertical(props) ? '12px 8px' : '8px 12px',
        }),
      width: breakpointConditions({
        bp: props.breakpoint,
        xxs: isVertical(props) ? '78px' : '170px',
        xs: isVertical(props) ? '78px' : '170px',
        sm: isVertical(props) ? '112px' : '200px',
        md: isVertical(props) ? '120px' : '220px',
        rest: isVertical(props) ? '138px' : '250px',
      }),
    })
  }
`
