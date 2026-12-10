import React from 'react'
import { useCustomContext, QuantityContext } from '../../../utility/useCustomContext'
import { InputContainer, Label, DropDownBtnWrapper } from '../Quantity.styles'
import { DropDown } from './DropDown'
import { DropDownOptions } from './DropDownOptions'
import { Input } from './Input'

export const QtyInput = () => {
  const { label, width, showQtyButton, ...rest } = useCustomContext(QuantityContext)
  return (
    <InputContainer
      data-sui
      showQtyButton={showQtyButton}
      width={width}
      ref={rest.wrapperRef}
      size={rest.size}
      hasError={rest.errorMessage}
    >
      <DropDownBtnWrapper
        showQtyButton={showQtyButton}
        width={width}
      >
        {!showQtyButton && <Label
          disabled={rest.disabled}
          size={rest.size}
        >
          {label}
        </Label>}
        {rest.isInput ? <Input /> : <DropDown />}
        <DropDownOptions />
      </DropDownBtnWrapper>
    </InputContainer>
  )
}