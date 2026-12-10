import PropTypes from 'prop-types'
import React, { useState, useRef } from 'react'
import { colors } from '../../styles/colors'
import { tokens } from '../../styles/tokens'
import {
  LinearThermometerContext,
  useCustomContext,
} from '../../utility/useCustomContext'
import { Breakpoint } from '../Breakpoint/Breakpoint'
import {
  Label,
  LinearWrapper,
  LinearText,
  LinearBar,
  LinearProgressBar,
  LinearContainer,
  LinearLine,
  LinearCenter,
  LinearCompleted,
  LinearCapText,
} from './LinearThermometer.styles'

const getColor = (colorName) => colorName === 'brand'
  ? tokens.brand_primary
  : tokens[colorName] || colors[colorName]

export function LinearThermometer({
  amount = 0,
  id = 'linear-0',
  customCSS = null,
  className = '',
  total = 100,
  color = 'brand_primary',
  ariaLabel = null,
  size = 'sm',
  children = null,
  backgroundColor = 'background_subtle',
  ...rest
}) {
  const thermometer = useRef()
  const [width, setWidth] = useState(100)
  const percent = amount / total
  const complete = percent > 0.99
  const completeWidth = complete ? 1 : 0 // need a buffer of 1px when the line is complete
  const centerWidth = Math.ceil(percent * width) + completeWidth
  const amtLength = `${centerWidth}px`

  const resize = () => {
    const currentThermometer = thermometer.current
    if (!currentThermometer) return

    const newWidth = currentThermometer.clientWidth
    if (newWidth !== width) {
      setWidth(newWidth)
    }
  }

  return (
    <LinearThermometerContext.Provider
      value={{
        size,
        complete,
        color,
        thermometer,
        amtLength,
        backgroundColor,
        percent,
      }}
    >
      <LinearWrapper
        id={id}
        customCSS={customCSS}
        className={className}
        {...(ariaLabel && { 'aria-label': ariaLabel })}
        {...rest}
        data-sui
        role="region"
        tabIndex={0}
      >
        {children}
        <Breakpoint onResize={resize} />
      </LinearWrapper>
    </LinearThermometerContext.Provider>
  )
}

/* Sub-components */

const StartLabel = ({ children = null }) => (
  <Label
    data-sui
    aria-label={children}
  >{children}</Label>
)

const MainLabel = ({ children = null, startLinearCapLabel = '' }) => {
  const { size, complete, color, thermometer, amtLength, backgroundColor } =
    useCustomContext(LinearThermometerContext)

  const heights = {
    lg: 16,
    sm: 8,
  }[size]

  return (
    <LinearContainer
      data-sui
      aria-hidden
      style={{ height: `${heights}px` }}
    >
      {startLinearCapLabel && (
        <LinearCapLabel startCapLabel={startLinearCapLabel}>
          {startLinearCapLabel}
        </LinearCapLabel>
      )}
      <LinearLine
        size={size}
        data-testid="linear-line"
      >
        <LinearCenter
          ref={thermometer}
          size={size}
        >
          <LinearBar
            size={size}
            backgroundColor={tokens[backgroundColor] || colors[backgroundColor]}
          />
          <LinearProgressBar
            size={size}
            complete={complete}
            color={getColor(color)}
            style={{ width: amtLength }}
            data-testid="linear-progress-bar"
          />
        </LinearCenter>
        {complete && <LinearCompleted color={getColor(color)} />}
      </LinearLine>
      {children}
    </LinearContainer>
  )
}

const LinearCapLabel = ({ children = null, startCapLabel = '' }) => {
  const { size } = useCustomContext(LinearThermometerContext)
  return (
    <LinearCapText
      data-sui
      size={size}
      startCapLabel={startCapLabel}
    >
      {children}
    </LinearCapText>
  )
}

const EndLabel = ({ children = null }) => (
  <LinearText
    data-sui
    aria-hidden
  >{children}</LinearText>
)

/* connect with sub-components */
LinearThermometer.StartLabel = StartLabel
LinearThermometer.MainLabel = MainLabel
LinearThermometer.EndLabel = EndLabel
LinearThermometer.LinearCapLabel = LinearCapLabel

LinearThermometer.propTypes = {
  size: PropTypes.oneOf(['sm', 'lg']),
  color: PropTypes.string,
  backgroundColor: PropTypes.string,
  amount: PropTypes.number,
  total: PropTypes.number,
  ariaLabel: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  id: PropTypes.string,
  customCSS: PropTypes.string,
  className: PropTypes.string,
}

StartLabel.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
}

MainLabel.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  startLinearCapLabel: PropTypes.string,
}

EndLabel.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
}

LinearCapLabel.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  startCapLabel: PropTypes.string,
}
