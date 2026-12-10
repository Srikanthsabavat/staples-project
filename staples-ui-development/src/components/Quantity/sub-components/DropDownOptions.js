import React, { useState, useEffect, useRef } from 'react'
import CheckIcon from '../../../icons/check'
import {
  useCustomContext,
  QuantityContext,
} from '../../../utility/useCustomContext'
import { Icon } from '../../Icon/Icon'
import {
  OptionsContainer,
  DropDownOption,
  SelectedOption,
  OptionBox,
  PricingDropDownOption,
  PriceLabel,
  PriceRow,
  MessageRow,
  Quantity,
} from '../Quantity.styles'

export const DropDownOptions = () => {
  const optionRefs = useRef([])
  const { value, showPricing, pricingGroup, name, ...rest } = useCustomContext(QuantityContext)

  const idPrefix = rest.id || name || 'quantity'
  const listboxId = `${idPrefix}-listbox`

  const qtyArrMax =
    rest.maxValue < rest.DROPDOWN_MAX ? rest.maxValue : rest.DROPDOWN_MAX

  const increment = rest.increment || 1

  const qtyArr = Array.from(
    { length: (qtyArrMax - rest.minValue) / increment + 1 },
    (x, i) => rest.minValue + i * increment
  )

  const hasMoreOption = rest.maxValue > rest.DROPDOWN_MAX
  const moreOptionIndex = qtyArr.length
  const maxOptionIndex = hasMoreOption ? moreOptionIndex : qtyArr.length - 1

  const getSelectedIndex = () => {
    const selectedIndex = qtyArr.indexOf(value)
    return selectedIndex >= 0 ? selectedIndex : 0
  }

  const [optionIndex, setOptionIndex] = useState(getSelectedIndex())

  useEffect(() => {
    optionRefs.current = optionRefs.current.slice(0, maxOptionIndex + 1)
  }, [maxOptionIndex])

  const focusItem = (optionIndexValue) => {
    const currentElement = optionRefs.current[optionIndexValue]

    if (currentElement) {
      currentElement.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
      })
      currentElement.focus()
    }
  }

  useEffect(() => {
    if (rest.open) {
      const selectedIndex = getSelectedIndex()
      setOptionIndex(selectedIndex)

      setTimeout(() => {
        focusItem(selectedIndex)
      }, 0)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rest.open, value])

  useEffect(() => {
    setOptionIndex(getSelectedIndex())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const selectDropdown = (num) => {
    rest.setErrorMessage('')
    rest.setIsInput(false)
    rest.setOpen(false)
    rest.changeValue(num)
  }

  const selectMoreBtn = () => {
    rest.setValue('')
    rest.setIsInput(true)
    rest.setIsUserInput(true)
    rest.setOpen(false)
  }

  const getPriceFormQuantity = (quantity) => {
    const sortedGroup = pricingGroup.sort((a, b) => b.from - a.from)
    const matchedGroup = sortedGroup.find(group => quantity >= group.from)
    return matchedGroup ? matchedGroup : null
  }

  const renderPriceContent = (priceData) => {
    if (!priceData) return null

    const { price, priceLabel = 'per unit', icon, message, iconSize = 14, iconColor } = priceData
    const legacyIconName = typeof icon === 'string' ? icon : null

    return (
      <PriceLabel>
        {price !== undefined && (
          <PriceRow>
            <span className="price">${price}</span>
            <span className="price-label">{priceLabel}</span>
          </PriceRow>
        )}
        {(icon || message) && (
          <MessageRow>
            {(icon || legacyIconName) && (
              legacyIconName
                ? <Icon
                    name={legacyIconName}
                    size={iconSize}
                    color={iconColor}
                />
                : icon
            )}
            {message && <span>{message}</span>}
          </MessageRow>
        )}
      </PriceLabel>
    )
  }

  const selectCurrentOption = () => {
    if (hasMoreOption && optionIndex === moreOptionIndex) {
      selectMoreBtn()
    } else {
      selectDropdown(qtyArr[optionIndex])
    }
  }

  const handleKeyDown = (e) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
      case 'Spacebar':
      case 'Space':
        if (rest.open) {
          e.preventDefault()
          selectCurrentOption()
        }
        break
      case 'ArrowUp': {
        if (rest.open) {
          e.preventDefault()
          const optionIndexValue = optionIndex > 0 ? optionIndex - 1 : 0
          setOptionIndex(optionIndexValue)
          focusItem(optionIndexValue)
        }
        break
      }
      case 'ArrowDown': {
        if (rest.open) {
          e.preventDefault()
          const optionIndexValue =
            optionIndex < maxOptionIndex ? optionIndex + 1 : maxOptionIndex
          setOptionIndex(optionIndexValue)
          focusItem(optionIndexValue)
        }
        break
      }
      case 'Home':
        if (rest.open) {
          e.preventDefault()
          setOptionIndex(0)
          focusItem(0)
        }
        break
      case 'End':
        if (rest.open) {
          e.preventDefault()
          setOptionIndex(maxOptionIndex)
          focusItem(maxOptionIndex)
        }
        break
      case 'Escape':
        if (rest.open) {
          e.preventDefault()
          rest.setOpen(false)
          if (rest.dropDownRef.current) {
            rest.dropDownRef.current.focus()
          }
        }
        break
      case 'Tab':
        rest.setOpen(false)
        break
      default:
        break
    }
  }

  return (
    <OptionsContainer
      data-sui
      id={listboxId}
      open={rest.open}
      ref={rest.optionRef}
      role="listbox"
      tabIndex={rest.open ? '0' : '-1'}
      aria-activedescendant={rest.open ? `${idPrefix}-itemQty-${optionIndex}` : undefined}
      alignment={rest.dropdownAlignment}
      onKeyDown={handleKeyDown}
      size={rest.size}
      maxHeight={rest.dropdownHeight}
      position={rest.dropdownPosition}
      showQtyButton={rest.showQtyButton}
      width={rest.width}
    >
      {qtyArr.map((num, index) => {
        const selected = num === value
        const priceData = getPriceFormQuantity(num)

        const ariaLabel = showPricing && num !== 0
          ? `Quantity ${num}, $ ${priceData?.price} per unit`
          : `${num}`

        const optionText = num === 0 ? `${num} (Remove)` : num

        const commonProps = {
          role: 'option',
          id: `${idPrefix}-itemQty-${index}`,
          'aria-label': ariaLabel,
          'aria-selected': selected,
          tabIndex: rest.open ? '0' : '-1',
          onClick: () => selectDropdown(num),
          ref: (el) => {
            optionRefs.current[index] = el
          },
          'data-selected': selected ? 'selected' : undefined,
          'data-highlighted': index === optionIndex ? 'highlighted' : undefined,
        }

        if (showPricing) {
          return (
            <PricingDropDownOption
              key={num}
              {...commonProps}
            >
              <OptionBox>
                {selected && (
                  <SelectedOption>
                    <CheckIcon
                      size={16}
                    />
                  </SelectedOption>
                )}
                <Quantity selected={selected}>{optionText}</Quantity>
              </OptionBox>
              {num !== 0 && renderPriceContent(priceData)}
            </PricingDropDownOption>
          )
        }

        return (
          <DropDownOption
            key={num}
            {...commonProps}
          >
            {selected && (
              <SelectedOption>
                <CheckIcon
                  size={16}
                />
              </SelectedOption>
            )}
            {optionText}
          </DropDownOption>
        )
      })}

      {hasMoreOption && (
        <DropDownOption
          role="option"
          tabIndex={rest.open ? '0' : '-1'}
          id={`${idPrefix}-itemQty-${moreOptionIndex}`}
          aria-selected={false}
          ref={(el) => {
            optionRefs.current[moreOptionIndex] = el
          }}
          data-highlighted={moreOptionIndex === optionIndex ? 'highlighted' : undefined}
          onClick={selectMoreBtn}
          aria-label={`${rest.ariaLabels.moreBtn || 'Select quantity over '}${rest.DROPDOWN_MAX}`}
        >
          Over&nbsp;{rest.DROPDOWN_MAX}
        </DropDownOption>
      )}
    </OptionsContainer>
  )
}
