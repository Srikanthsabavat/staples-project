import PropTypes from 'prop-types'
import React from 'react'
import MiniCaretDownIcon from '../../../icons/mini-caret-down'
import MiniCaretUpIcon from '../../../icons/mini-caret-up'
import {
  useCustomContext,
  DropdownContext,
} from '../../../utility/useCustomContext'
import {
  StyledDropdownButton,
  Input,
  Required,
  TextWrapper,
} from '../Dropdown.styles'

export const DropdownButton = ({
  label = '',
  inLineLabel = false,
  withoutContainer = false,
  labelBGColor = 'color_white',
  ariaLabel = '',
  labelFontsize = '',
  labelFontfamily = '',
  wrapperRef,
  multilineLabel,
  isRequired,
  errorMsg,
  size,
  disabled,
  placeholder,
  ...rest
}) => {
  const {
    disabled: contextDisabled,
    openDropdown,
    handleKeyDown,
    currValue,
    open,
    placeholder: contextPlaceholder,
    isRequired: contextIsRequired,
    errorMsg: contextErrorMsg,
    size: contextSize,
    listboxId,
    dropdownIndex,
    setOpen,
  } = useCustomContext(DropdownContext)

  const [isKeyboardNavigation, setIsKeyboardNavigation] = React.useState(false)

  const effectiveDisabled = disabled !== undefined ? disabled : contextDisabled
  const effectivePlaceholder = placeholder !== undefined ? placeholder : contextPlaceholder
  const effectiveIsRequired = isRequired !== undefined ? isRequired : contextIsRequired
  const effectiveErrorMsg = errorMsg !== undefined ? errorMsg : contextErrorMsg
  const effectiveSize = size !== undefined ? size : contextSize
  const isTypeAhead = rest.dropDownType === 'typeAhead'

  return (
    <StyledDropdownButton
      data-sui
      disabled={effectiveDisabled}
      withoutContainer={withoutContainer}
      errorMsg={effectiveErrorMsg}
      labelBGColor={labelBGColor}
      labelFontsize={labelFontsize}
      labelFontfamily={labelFontfamily}
      size={effectiveSize}
      dropDownType={rest.dropDownType}
      height={rest.height}
      width={rest.width}
      ref={wrapperRef}
      multilineLabel={multilineLabel}
    >
      <div>
        {inLineLabel ? (
          <span>{label}</span>
        ) : (
          <label>
            {label}
            {effectiveIsRequired && <Required aria-hidden>*</Required>}
          </label>
        )}
        <div
          data-dropdown-control="true"
          role={isTypeAhead ? undefined : 'button'}
          tabIndex={isTypeAhead ? undefined : '0'}
          aria-label={
            isTypeAhead
              ? undefined
              : ariaLabel
                ? effectiveDisabled
                  ? `disabled ${ariaLabel}`
                  : ariaLabel
                : effectiveDisabled
                ? `disabled ${label}`
                : label
          }
          aria-haspopup={isTypeAhead ? undefined : 'listbox'}
          aria-expanded={isTypeAhead ? undefined : open}
          aria-controls={isTypeAhead ? undefined : listboxId}
          {...(effectiveDisabled && { 'aria-disabled': true })}
          onClick={() =>
            !effectiveDisabled && !isTypeAhead && openDropdown()
          }
          onKeyDown={isTypeAhead ? undefined : handleKeyDown}
          disabled={effectiveDisabled}
        >
          {isTypeAhead ? (
            <>
              <Input
                disabled={effectiveDisabled}
                role="combobox"
                value={
                  currValue && currValue.text
                    ? currValue.text
                    : currValue || rest.inputValue
                }
                onChange={(e) => {
                  setIsKeyboardNavigation(false)
                  rest.handleChange(e)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    setIsKeyboardNavigation(true)
                  }

                  handleKeyDown(e)
                }}
                onFocus={() => !effectiveDisabled && setOpen(true)}
                placeholder={effectivePlaceholder}
                ref={rest.inputRef}
                type="text"
                dropDownType={rest.dropDownType}
                aria-autocomplete="list"
                aria-controls={listboxId}
                aria-expanded={open}
                aria-haspopup="listbox"
                aria-label={
                  ariaLabel
                    ? `${ariaLabel}, type to filter options`
                    : `${label}, type to filter options`
                }
                aria-activedescendant={
                  isKeyboardNavigation && open && dropdownIndex >= 0
                    ? `itemQty_${listboxId}_${dropdownIndex}`
                    : undefined
                }
              />
            </>
          ) : (
            <>
              {currValue && currValue.text ? (
                <TextWrapper>{currValue.text}</TextWrapper>
              ) : !currValue ? (
                <TextWrapper
                  as="span"
                  data-dropdown-placeholder={effectivePlaceholder ? 'true' : undefined}
                  aria-hidden={effectivePlaceholder ? undefined : true}
                >
                  {effectivePlaceholder}
                </TextWrapper>
              ) : (
                <TextWrapper>{currValue}</TextWrapper>
              )}
            </>
          )}
          {open ? (
            <MiniCaretUpIcon
              size={32}
              color="color_gray_600"
            />
          ) : (
            <MiniCaretDownIcon
              size={32}
              color="color_gray_600"
            />
          )}
        </div>
      </div>
    </StyledDropdownButton>
  )
}

DropdownButton.propTypes = {
  label: PropTypes.string,
  inLineLabel: PropTypes.bool,
  withoutContainer: PropTypes.bool,
  labelBGColor: PropTypes.string,
  ariaLabel: PropTypes.string,
  labelFontsize: PropTypes.string,
  labelFontfamily: PropTypes.string,
}
