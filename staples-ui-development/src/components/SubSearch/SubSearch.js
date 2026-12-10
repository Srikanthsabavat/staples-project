import PropTypes from 'prop-types'
import React from 'react'
import { TextInput } from '../TextInput/TextInput'
import { StyledWrapper } from './SubSearch.styles'

/** Component **/
export function SubSearch({
  onSearch = () => {},
  onSelect = () => {},
  onClearInput = () => {},
  autoResults = [],
  inputType = 'text',
  resetInput = false,
  maxLength = 20,
  id = null,
  customCSS = null,
  placeHolder = null,
  onFilter = () => {},
  handleChange = () => {},
  showDropdown = true,
  size = 'md',
  textValue = '',
  ariaLabel = '',
  errorMsg = '',
}) {

  return (
    <StyledWrapper data-sui>
      <TextInput
        textInputType="typeAhead"
        options={autoResults}
        showCloseBtn
        showSearchBtn
        placeholder={placeHolder}
        id={`subSearchInput${id || ''}`}
        maxLength={maxLength}
        onSearch={onSearch}
        onSelect={onSelect}
        clearInput={onClearInput}
        type={inputType}
        onFilter={onFilter}
        onChange={handleChange}
        resetInput={resetInput}
        customCSS={customCSS}
        ariaLabel={ariaLabel}
        autoComplete="off"
        size={size}
        showDropdown={showDropdown}
        value={textValue}
        errorMsg={errorMsg}
      />
    </StyledWrapper>
  )
}

SubSearch.propTypes = {
  maxLength: PropTypes.number,
  resetInput: PropTypes.bool,
  id: PropTypes.string,
  inputType: PropTypes.oneOf(['text', 'number']),
  autoResults: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.object),
    PropTypes.arrayOf(PropTypes.string),
  ]),
  onSelect: PropTypes.func,
  onSearch: PropTypes.func,
  onClearInput: PropTypes.func,
  customCSS: PropTypes.string,
  placeHolder: PropTypes.string,
  onFilter: PropTypes.func,
  handleChange: PropTypes.func,
  showDropdown: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'md']),
  textValue: PropTypes.string,
  ariaLabel: PropTypes.string,
  errorMsg: PropTypes.string,
}
