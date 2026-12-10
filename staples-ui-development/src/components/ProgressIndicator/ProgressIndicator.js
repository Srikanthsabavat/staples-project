import PropTypes from 'prop-types'
import React, { useState, useLayoutEffect, useRef } from 'react'
import CheckIcon from '../../icons/check'
import {
  StyledProgress,
  StyledStep,
  StyledLine,
  StyledSegment,
  StyledDot,
  StyledText,
} from './ProgressIndicator.styles'

const versionMap = {
  1: {
    completedIcon: 'completedIcon',
    selectedIcon: 'selectedIcon',
    baseIcon: 'baseIcon',
  },
  2: {
    completedIcon: 'checkIcon',
    selectedIcon: 'targetIcon',
    baseIcon: 'baseIcon',
  },
}
export function ProgressIndicator({
  progressSteps = [],
  selectedStep = 1,
  id = '',
  fontSize = '12px',
  customCSS = null,
  height = 37,
  version = 1,
  currentStatusColor,
  ...rest
}) {
  const iconVersions = versionMap[version] || versionMap[1]
  const {
    selectedIcon,
    completedIcon,
    baseIcon,
  } = iconVersions

  const resolvedCurrentStatusColor =
    currentStatusColor || (version === 2 ? 'orange' : 'pink')

  const [textMaxWidth, setTextMaxWidth] = useState('200px')
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    if (containerRef.current && progressSteps.length > 0) {
      const containerWidth = containerRef.current.clientWidth
      // Subtract 20 px to account for padding/margins (adjust as needed)
      const computedMaxWidth = containerWidth / progressSteps.length - 20
      setTextMaxWidth(`${computedMaxWidth}px`)
    }
  }, [progressSteps])

  return (
    <div
      ref={containerRef}
      {...rest}
      data-sui
    >
      <StyledProgress
        id={id}
        customCSS={customCSS}
        style={height ? { height: `${height}px` } : {}}
      >
        {progressSteps.map((step, index) => {
          const isSelected = (index + 1) === selectedStep
          const isCompleted = (index + 1) < selectedStep

          return (
            <StyledStep
              key={index}
              fontSize={fontSize}
              role="progressbar"
              aria-current={isSelected ? 'step' : undefined}
              aria-valuenow={index + 1}
              aria-valuemin={1}
              aria-valuemax={progressSteps.length}
              aria-label={`${step}, step ${index + 1} of ${progressSteps.length}`}
            >
              <StyledLine>
                <StyledSegment
                  className="segment"
                  version={version}
                  {...(index !== 0 && (isCompleted || isSelected) ? { type: 'complete' } : {})}
                />
                <StyledSegment
                  className="segment"
                  version={version}
                  {...(isCompleted ? { type: 'complete' } : {})}
                />
              </StyledLine>
              <StyledDot
                currentStatusColor={resolvedCurrentStatusColor}
                type={
                  isSelected
                    ? selectedIcon
                    : isCompleted
                      ? completedIcon
                      : baseIcon
                }
              >
                <div>{isSelected
                  ? <span />
                  : isCompleted && completedIcon === 'checkIcon'
                    ? <CheckIcon
                        color={'white'}
                        size={32}
                    />
                    : null
                }</div>
              </StyledDot>

              <StyledText
                type={
                  isSelected
                    ? 'selectedLabel'
                    : isCompleted
                      ? 'completedLabel'
                      : 'label'
                }
                maxWidth={textMaxWidth}
              >
                {step}
              </StyledText>
            </StyledStep>
          )
        })}
      </StyledProgress>
    </div>
  )
}

ProgressIndicator.propTypes = {
  progressSteps: PropTypes.arrayOf(PropTypes.string),
  selectedStep: function (props, propName, componentName) {
    const value = props[propName]
    if (!props.progressSteps || props.progressSteps.length === 0) return
    if (!Number.isInteger(value) || value < 1 || value > props.progressSteps.length + 1) {
      return new Error(
        `Invalid prop '${propName}' supplied to '${componentName}'. It must be an integer between 1 and ${props.progressSteps.length + 1}.`
      )
    }
  },
  customCSS: PropTypes.string,
  id: PropTypes.string,
  fontSize: PropTypes.string,
  height: PropTypes.number,
  version: PropTypes.oneOf([1, 2]),
  currentStatusColor: PropTypes.oneOf([undefined, 'pink', 'orange', 'blue']),
}

export default ProgressIndicator
