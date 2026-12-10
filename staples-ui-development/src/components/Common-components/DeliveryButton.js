import PropTypes from 'prop-types'
import React from 'react'
import CaretDownIcon from '../../icons/caret-down'
import CaretUpIcon from '../../icons/caret-up'
import MiniCaretDownIcon from '../../icons/mini-caret-down'
import MiniCaretUpIcon from '../../icons/mini-caret-up'
import WarningTriangleIcon from '../../icons/warning-triangle'
import { getEventKey, CANON_TO_EVENT_KEY } from '../../utility/helpers'
import { Icon } from '../Icon/Icon'
import {
  DeliveryButtonWrapper,
  DeliveryButtonIcon,
  DeliveryButtonText,
  Content,
  CarretIcon,
} from './DeliveryButton.styles'

export const DeliveryButton = ({
  label = '',
  disabled = false,
  openDeliveryList = () => { },
  open = false,
  value = '',
  listboxId,
  icon: IconComponent = null,
  /**
   * @deprecated Use the `icon` prop with a direct icon component instead.
   */
  deliveryIcon = '',
  ...rest
}) => {
  const DeliveryCaretIcon = open
    ? rest.breakPoint === 'xs' || rest.breakPoint === 'xxs'
      ? MiniCaretUpIcon
      : CaretUpIcon
    : rest.breakPoint === 'xs' || rest.breakPoint === 'xxs'
      ? MiniCaretDownIcon
      : CaretDownIcon

  const valueLabel =
  value?.ariaLabelValue ??
  (typeof value?.text === 'object'
    ? value.text?.rest?.name ?? value.text?.rest?.children ?? value?.value ?? value
    : value?.text ?? value ?? '')

  const btnArialLabel = `${rest.ariaLabel} ${rest.nextDate ?? ''} ${value ? valueLabel : ''} collapsed, dropdown`
      
  const btnLabel = `${label} ${rest.nextDate ?? ''} ${value ? valueLabel : ''} collapsed, dropdown`
  
  const handleOnKeyDown = (e) => {
    rest.handleKeyDown?.(e)

    if (getEventKey(e) === CANON_TO_EVENT_KEY.space) {
      e.preventDefault()
      openDeliveryList?.(true)
    }

    if (getEventKey(e) === CANON_TO_EVENT_KEY.enter) {
      e.preventDefault()
      openDeliveryList?.(true)
    }

    if (getEventKey(e) === CANON_TO_EVENT_KEY.esc) {
      openDeliveryList?.(false)
    }
  }

  return (
    <DeliveryButtonWrapper
      role="button"
      tabIndex="0"
      aria-label={
        rest.ariaLabel
          ? disabled
            ? `disabled ${btnArialLabel}`
            : btnArialLabel
          : disabled
            ? `disabled ${btnLabel}`
            : btnLabel
      }
      {...(disabled && { 'aria-disabled': true })}
      data-sui
      aria-expanded={open}
      aria-haspopup="listbox"
      aria-controls={listboxId}
      onClick={() => !disabled && openDeliveryList()}
      onMouseEnter={rest.issortDropdown ? () => openDeliveryList(true) : null}
      onKeyDown={handleOnKeyDown}
      onBlur={rest.handleBlur}
      disabled={disabled}
      ref={rest.buttonRef}
      isWarning={rest.isWarning}
      breakPoint={rest.breakPoint}
    >
      <DeliveryButtonIcon breakPoint={rest.breakPoint}>
        {IconComponent ? (
          <IconComponent
            size={rest.breakPoint === 'xs' || rest.breakPoint === 'xxs' ? 32 : 44}
            color="color_gray_300"
          />
        ) : (
          <Icon
            name={deliveryIcon}
            size={rest.breakPoint === 'xs' || rest.breakPoint === 'xxs' ? 32 : 44}
            color="color_gray_300"
          />
        )}
      </DeliveryButtonIcon>
      <Content breakPoint={rest.breakPoint}>
        <DeliveryButtonText
          isDatePicker={rest.isDatePicker}
          textType="label"
          disabled={rest.disabledTitleText}
          breakPoint={rest.breakPoint}
          size={rest.size}
        >
          {label} {rest.nextDate && <span>{rest.nextDate}</span>}
        </DeliveryButtonText>
        <DeliveryButtonText
          isDatePicker={rest.isDatePicker}
          textType="text"
          disabled={disabled}
          breakPoint={rest.breakPoint}
          size={rest.size}
        >
          {rest.isWarning && (
            <span>
              <WarningTriangleIcon
                color="color_yellow_600"
                size={15}
              />
            </span>
          )}
          {value && value.text ? value.text : value}
        </DeliveryButtonText>
      </Content>
      <CarretIcon breakPoint={rest.breakPoint}>
        <DeliveryCaretIcon
          size={rest.breakPoint === 'xs' || rest.breakPoint === 'xxs' ? 32 : 18}
          color={disabled ? 'color_gray_300' : 'color_gray_600'}
        />
      </CarretIcon>
    </DeliveryButtonWrapper>
  )
}

DeliveryButton.propTypes = {
  label: PropTypes.string,
  disabled: PropTypes.bool,
  openDeliveryList: PropTypes.func,
  open: PropTypes.bool,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  listboxId: PropTypes.string,
  icon: PropTypes.elementType,
  /** @deprecated Use `icon` with a direct icon component instead. */
  deliveryIcon: PropTypes.string,
}
