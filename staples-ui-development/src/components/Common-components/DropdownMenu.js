import DOMPurify from 'dompurify'
import PropTypes from 'prop-types'
import React from 'react'
import CancelIcon from '../../icons/cancel'
import CheckIcon from '../../icons/check'
import EditIcon from '../../icons/edit'
import {
  useCustomContext,
  DropdownContext,
} from '../../utility/useCustomContext'
import {
  StyledDropdownMenu,
  StyledDropdownItem,
  WithoutIconStyleWrap,
  BoldSpan,
  AddEntryIcon,
  SubText,
  StyledFlex,
  StyledDropdownItemWrapper,
  WithoutIconStyleWrapedit,
} from './DropdownMenu.styles'

export const DropdownMenu = ({
  options = [],
  dropdownHeight = '40vh',
  withoutIcons = false,
  withEditIcon = false,
  align = 'left',
  size = 'md',
  allowNewEntry = false,
  onHoverDropdown = () => { },
  onEditIconClick = () => { },
  multilineLabel = false,
}) => {
  const sanitizeHTML = (html) => DOMPurify.sanitize(html)

  const getBoldedSuggestion = (suggestion, query) => {
    return sanitizeHTML(
      suggestion.replace(query, (matchCase) => `<span>${matchCase}</span>`)
    )
  }

  const {
    currValue,
    dropdownIndex,
    open,
    selectOption,
    handleKeyDown,
    dropdownPosition,
    dropdownRef,
    filteredResults,
    activeState,
    inputValue,
    listboxId,
    dropdownListboxId,
    selectedOptions,
    dropDownType,
  } = useCustomContext(DropdownContext)

  const isFilteringCombobox = Boolean(filteredResults || dropDownType === 'typeAhead')
  const isOpen = Boolean(
    (open && !isFilteringCombobox) ||
    (options.length > 0 && (open || (filteredResults && activeState)))
  )

  const getDisplayValue = (item) => {
    if (item && item.optionHTML) {
      return item.optionHTML
    }
    if (item && item.text) {
      return item.text
    }
    return item
  }

  const getOptionAriaLabel = (item) => {
    if (item && typeof item === 'object') {
      if (typeof item.ariaLabel === 'string') return item.ariaLabel
      if (typeof item.text === 'string') return item.text
      return ''
    }

    if (typeof item === 'string' || typeof item === 'number') {
      return String(item)
    }

    return ''
  }

  const handleSelection = (e, item, index) => {
    if (item && typeof item === 'object' && item.disabled) {
      if (e && typeof e.preventDefault === 'function') {
        e.preventDefault()
      }
      return
    }
    selectOption(e, item, index)
  }

  const getComparableValue = (item) => {
    if (item && typeof item === 'object') {
      return item.id || item.value || item.text
    }

    return item
  }

  const ddOptions = options.map((item, index) => {
    const itemSelect = item && item.text ? item.text : item
    const currValueSelect =
      currValue && currValue.text ? currValue.text : currValue
    const selected = selectedOptions
      ? selectedOptions.some(
        (selectedOption) =>
          getComparableValue(selectedOption) === getComparableValue(item)
      )
      : itemSelect === currValueSelect
    const isDisabled =
      item && typeof item === 'object' && item.disabled === true

    return (
      <StyledDropdownItemWrapper
        key={index}
        aria-selected={selected}
      >
        <StyledDropdownItem
          value={currValue || inputValue}
          item={item}
          index={index}
          dropdownIndex={dropdownIndex}
          role="option"
          id={`itemQty_${listboxId}_${index}`}
          onClick={isDisabled ? undefined : (e) => handleSelection(e, item, index)}
          onMouseDown={isDisabled ? undefined : (e) => handleSelection(e, item, index)}
          onMouseEnter={isDisabled ? undefined : (e) => onHoverDropdown?.(e, item)}
          size={size}
          aria-label={getOptionAriaLabel(item)}
          aria-selected={selected}
          aria-disabled={isDisabled}
          disabled={isDisabled}
        >
          {!withoutIcons && !withEditIcon && (
            <WithoutIconStyleWrap>
              {selected && (
                <span>
                  <CheckIcon
                    size={16}
                  />
                </span>
              )}
            </WithoutIconStyleWrap>
          )}
          {allowNewEntry && filteredResults.length === 0 && (
            <AddEntryIcon>
              <CancelIcon
                size={22}
              />
            </AddEntryIcon>
          )}
          {filteredResults ? (
            <StyledFlex>
              {item.iconLeft}
              <BoldSpan>
                <div
                  // eslint-disable-next-line react/no-danger
                  dangerouslySetInnerHTML={{
                    __html: `${getBoldedSuggestion(
                      getDisplayValue(item),
                      inputValue
                    )}`,
                  }}
                />
              </BoldSpan>
              {item.subText && <SubText>{item.subText}</SubText>}
              {item.iconRight}
            </StyledFlex>
          ) : (
            getDisplayValue(item)
          )}
        </StyledDropdownItem>

        {withEditIcon && (
          <WithoutIconStyleWrapedit
            role="button"
            index={index}
            dropdownIndex={dropdownIndex}
            onClick={() => onEditIconClick(getDisplayValue(item).props)}
          >
            <span>
              <EditIcon
                size={12}
              />
            </span>
          </WithoutIconStyleWrapedit>
        )}
      </StyledDropdownItemWrapper>
    )
  })

  return (
    <StyledDropdownMenu
      data-sui
      id={dropdownListboxId || listboxId}
      role="listbox"
      tabIndex="-1"
      aria-live="assertive"
      aria-atomic="true"
      aria-label="dropdown"
      aria-activedescendant={
        dropdownIndex >= 0 && isOpen ? `itemQty_${listboxId}_${dropdownIndex}` : undefined
      }
      style={{
        maxHeight: dropdownHeight,
        bottom: `${
          dropdownPosition === 'up' && !multilineLabel
            ? 'calc(100% + 8px)'
            : 'initial'
        }`,
      }}
      isOpen={isOpen}
      ref={dropdownRef}
      align={align}
      onKeyDown={(e) => handleKeyDown(e)}
    >
      {isOpen ? ddOptions : null}
    </StyledDropdownMenu>
  )
}

DropdownMenu.propTypes = {
  options: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.arrayOf(
      PropTypes.shape({
        value: PropTypes.string,
        text: PropTypes.any,
        optionHTML: PropTypes.any,
        disabled: PropTypes.bool,
      })
    ),
  ]),
  dropdownHeight: PropTypes.string,
  withoutIcons: PropTypes.bool,
  withEditIcon: PropTypes.bool,
  align: PropTypes.oneOf(['left', 'right']),
  size: PropTypes.oneOf(['md', 'sm']),
  allowNewEntry: PropTypes.bool,
}
