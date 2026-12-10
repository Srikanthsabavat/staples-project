import PropTypes from 'prop-types'
import React, { useState } from 'react'
import { useCustomKeypress } from '../../utility/CustomHooks'
import { Icon } from '../Icon/Icon'
import { IconSelector, ColorSelector, Container } from './Selector.styles'

export function Selector({
  options = [],
  variant = 'color',
  defaultIndex = 0,
  ariaLabel = '',
  onChange = null,
  customCSS = null,
  id = '',
  ...rest
}) {
  const [selected, setSelected] = useState(defaultIndex)
  const optRef = []

  const handleChange = (_, index) => {
    setSelected(index)
    if (onChange) {
      onChange(index)
    }
  }

  const setRef = (ref) => {
    optRef.push(ref)
  }

  const { handleKeypressEvent } = useCustomKeypress({
    itemList: options,
    clickHandler: handleChange,
    optRef,
  })

  const getOptions = () => {
    return options.map((option, index) => {
      const isSelected = index === selected
      const IconComponent = option.icon
      return variant === 'color' ? (
        <ColorSelector
          onClick={(e) => handleChange(e, index)}
          isSelected={isSelected}
          color={option.value}
          aria-label={option.label}
          title={option.label}
          key={index}
          tabIndex={selected === index ? 0 : -1}
          onKeyDown={(e) =>
            handleKeypressEvent({
              e,
              index,
              isDisabled: true,
            })
          }
          ref={setRef}
          role="radio"
          aria-checked={isSelected}
        />
      ) : (
        <IconSelector
          onClick={(e) => handleChange(e, index)}
          isSelected={isSelected}
          aria-label={option.label}
          title={option.label}
          key={index}
          tabIndex={selected === index ? 0 : -1}
          onKeyDown={(e) =>
            handleKeypressEvent({
              e,
              index,
              isDisabled: true,
            })
          }
          ref={setRef}
          role="radio"
          aria-checked={isSelected}
        >
          {IconComponent ? (
            <IconComponent
              color="color_black"
              size={20}
            />
          ) : (
            <Icon
              name={option.value}
              color="color_black"
              size={20}
            />
          )}
        </IconSelector>
      )
    })
  }

  return (
    <Container
      aria-label={ariaLabel}
      id={id}
      customCSS={customCSS}
      {...rest}
      data-sui
      role="radiogroup"
    >
      {getOptions()}
    </Container>
  )
}

Selector.propTypes = {
  defaultIndex: PropTypes.number,
  ariaLabel: PropTypes.string,
  variant: PropTypes.oneOf(['color', 'icon']),
  options: PropTypes.arrayOf(PropTypes.shape({
    /** Use this direct icon component for an icon selector option. */
    icon: PropTypes.elementType,
    label: PropTypes.string.isRequired,
    /** @deprecated For icon selectors, use `icon` with a direct icon component instead. */
    value: PropTypes.string,
  })).isRequired,
  onChange: PropTypes.func,
  customCSS: PropTypes.string,
  id: PropTypes.string,
}
