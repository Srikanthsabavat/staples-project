import PropTypes from 'prop-types'
import React, { useState, useRef, useEffect, useId } from 'react'
import CaretDownIcon from '../../icons/caret_down'
import CaretUpIcon from '../../icons/caret_up'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { ErrorMessage } from '../ErrorMessage/ErrorMessage'
import { Icon } from '../Icon/Icon'
import {
  TitleWrapper,
  FilterWrapper,
  FilterContainer,
  Label,
  Required,
  IconWrapper,
  IconWrapper2,
  FilterToggle,
  FilterContent,
  FilterSpace,
} from './Filter.styles'

const FOCUSABLE_SELECTORS = [
  'button:not([disabled]):not([hidden])',
  'input:not([disabled]):not([type="hidden"]):not([hidden])',
  'select:not([disabled]):not([hidden])',
  'textarea:not([disabled]):not([hidden])',
  '[tabindex]:not([tabindex="-1"]):not([hidden])',
  '[role="checkbox"]:not([aria-disabled="true"]):not([hidden])',
  '[role="radio"]:not([aria-disabled="true"]):not([hidden])',
].join(',')

export function Filter({
  titleIcon = null,
  /**
   * @deprecated Use the rendered `titleIcon` prop instead.
   */
  titleIconProps = null,
  title = '',
  disabled = false,
  label = '',
  isRequired = false,
  errorMsg = null,
  filterPosition = null,
  filterAlign = 'left',
  isOpen = false,
  children = '',
  ariaLabel = '',
  labelColor = 'black',
  id = null,
  onClose = null,
  customCSS = null,
  behaviour = 'hover',
  size = 'md',
  dropdownId,
  dropdownWidth = 'content',
  fillWidth = false,
  ...rest
}) {

  const filterId = useId()
  const titleId = `${filterId}-title`
  const labelId = `${filterId}-label`
  const accessibleNameProps = ariaLabel
    ? { 'aria-label': ariaLabel }
    : title
    ? { 'aria-labelledby': titleId }
    : label
    ? { 'aria-labelledby': labelId }
    : {}
  const [open, setOpen] = useState(isOpen)
  const [position, setPosition] = useState()
  const horizontalFilterRef = useRef(null)
  const dropdownMenu = useRef(null)
  const [menuWidth, setMenuWidth] = useState(140)

  const transformMenu = () => {
    if (window !== undefined) {
      //page height
      const clientHeight = window.innerHeight

      //height of the page from top to the bottom of the dropdown menu
      const dropdownMenuRects =
        dropdownMenu && dropdownMenu.current
          ? dropdownMenu.current.getBoundingClientRect()
          : ''
      const dropdownMenuTriggerRects =
        horizontalFilterRef && horizontalFilterRef.current
          ? horizontalFilterRef.current.getBoundingClientRect()
          : ''
      // if calc is positive, then menu goes off the bottom and should go up
      if (
        clientHeight - dropdownMenuTriggerRects.bottom <
        dropdownMenuRects.height
      ) {
        setPosition('top')
      } else {
        setPosition('bottom')
      }
      if (horizontalFilterRef && horizontalFilterRef.current)
        setMenuWidth(horizontalFilterRef.current.offsetWidth)
    }
  }

  useEffect(() => {
    setOpen(isOpen)
    transformMenu()
  }, [isOpen])

  useEffect(() => {
    if (open) {
      if (dropdownMenu && dropdownMenu.current) {
        requestAnimationFrame(() => {
          const focusables = dropdownMenu.current?.querySelectorAll(FOCUSABLE_SELECTORS)
          focusables?.[0]?.focus()
        })
      }
    }
  }, [open])

  const onClick = (e) => {
    if (!disabled) {
      e.preventDefault()
      if (open && onClose) {
        onClose()
      }
      setOpen(!open)
      transformMenu()
    }
  }

  const handleBlur = (event) => {
    const relatedTarget = event.relatedTarget
      ? event.relatedTarget
      : document.activeElement
    if (!event.currentTarget.contains(relatedTarget) && (event.relatedTarget !== null || behaviour === 'onClick')) {
      if (onClose) {
        onClose()
      }
      setOpen(false)
    }
  }

  const onKeyUp = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.esc) {
      onEscapeKey()
    } else if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
      e.preventDefault()
      if (open && onClose) {
        onClose()
      }
      setOpen(!open)
      transformMenu()
    }
  }

  const onEscapeKey = () => {
    if (onClose) {
      onClose()
    }
    setOpen(false)
    horizontalFilterRef.current.focus()
  }

  const handleOnMouseOver = () => {
    setOpen(true)
  }

  const handleOnMouseLeave = () => {
    if (onClose) {
      onClose()
    }
    setOpen(false)
  }

  const handleKeyDown = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter || getEventKey(e) === CANON_TO_EVENT_KEY.space) {
      if (!disabled) {
        if (open) {
          if( onClose ) {
            onClose()
          }
        } else {
          setOpen(true)
          transformMenu()
        }
      }
    } else if (getEventKey(e) === CANON_TO_EVENT_KEY.esc) {
      onEscapeKey()
    }
  }

  return (
    <FilterWrapper
      id={id}
      customCSS={customCSS}
      fillWidth={fillWidth}
      {...rest}
      data-sui
      onMouseOver={!disabled && open === false && behaviour !== 'onClick' ? handleOnMouseOver : null}
      onMouseLeave={!disabled && open && behaviour !== 'onClick' ? handleOnMouseLeave : null}
      tabIndex={-1}
    >
      <FilterContainer
        ref={horizontalFilterRef}
        disabled={disabled}
        size={size}
        isOpen={open}
        errorMsg={errorMsg}
        fillWidth={fillWidth}
        role="combobox"
        aria-expanded={open}
        aria-controls={dropdownId}
        {...(!disabled && {
          ...(behaviour === 'onClick'
            ? {
              onClick,
            }
            : null),
        })}
        {...(!disabled && {
          onKeyDown: onKeyUp,
        })}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        tabIndex={disabled ? -1 : 0}
        {...accessibleNameProps}
      >
        {label && <Label
          id={labelId}
          labelColor={labelColor}
        >
          {label}
          {isRequired && <Required aria-hidden>*</Required>}
        </Label>}
        <TitleWrapper>
          {(titleIcon || titleIconProps?.name) &&
            <IconWrapper2>
              {titleIcon || <Icon
                {...titleIconProps}
              />}
            </IconWrapper2>
          }
          <span id={title ? titleId : undefined}>{title}</span>
          <IconWrapper>
            {open ? (
              <CaretUpIcon
                size={12}
                color="color_blue_500"
              />
            ) : (
              <CaretDownIcon
                size={12}
                color="dark_gray"
              />
            )}
          </IconWrapper>
        </TitleWrapper>
        {open && (
          <FilterToggle
            filterPosition={filterPosition || position}
            filterAlign={filterAlign}
            onKeyDown={handleKeyDown}
            size={size}
          >
            <FilterSpace />
            <FilterContent
              role="option"
              id={dropdownId}
              ref={dropdownMenu}
              menuWidth={menuWidth}
              dropdownWidth={dropdownWidth}
            >
              {children}
            </FilterContent>
          </FilterToggle>
        )}
      </FilterContainer>
      {errorMsg && <ErrorMessage>{errorMsg}</ErrorMessage>}
    </FilterWrapper>
  )
}

/** Constants **/

export const filterSize = ['sm', 'md']

Filter.propTypes = {
  titleIcon: PropTypes.element,
  /** @deprecated Use the rendered `titleIcon` prop instead. */
  titleIconProps: PropTypes.object,
  title: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.string,
  ]),
  children: PropTypes.node,
  disabled: PropTypes.bool,
  ariaLabel: PropTypes.string,
  label: PropTypes.string,
  isRequired: PropTypes.bool,
  errorMsg: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'md']),
  filterPosition: PropTypes.oneOf(['bottom', 'top']),
  filterAlign: PropTypes.oneOf(['left', 'right']),
  labelColor: PropTypes.string,
  isOpen: PropTypes.bool,
  id: PropTypes.string,
  onClose: PropTypes.func,
  customCSS: PropTypes.string,
  behaviour: PropTypes.oneOf(['hover', 'onClick']),
  dropdownId: PropTypes.string,
  dropdownWidth: PropTypes.oneOf(['content', 'trigger']),
  fillWidth: PropTypes.bool,
}
