import PropTypes from 'prop-types'
import React, {
  useState,
  useRef,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from 'react'
import CloseIcon from '../../icons/close'
import EditIcon from '../../icons/edit'
import SearchIcon from '../../icons/search'
import ViewOffIcon from '../../icons/view-off'
import ViewOnIcon from '../../icons/view-on'
import { stopProp, getEventKey, CANON_TO_EVENT_KEY } from '../../utility/helpers'
import { getTypeAhead } from '../../utility/TypeAhead'
import { DropdownContext } from '../../utility/useCustomContext'
import { formatInput } from '../../utility/validation'
import { DropdownMenu } from '../Common-components/DropdownMenu'
import { ErrorMessage } from '../ErrorMessage/ErrorMessage'
import {
  Input,
  Label,
  InputWrapper,
  ButtonWrapper,
  Button,
  HintText,
  MainWrapper,
  InputWrapperContainer,
  StyledButton,
  InputTagContainer,
  IconWrapper,
} from './TextInput.style'

const defaultTypeAheadOptions = []

/** Component **/
export const TextInput = forwardRef((
  {
    disabled = false,
    label = '',
    multilineLabel = false,
    placeholder = '',
    showCloseBtn = false,
    clearInput = null,
    onChange = null,
    onBlur = null,
    value = '',
    type = 'text',
    maxLength = null,
    id = '',
    errorMsg = '',
    isRequired = false,
    name = '',
    noSpaces = false,
    customCSS = null,
    onFocus = null,
    charLimit = null,
    hint = '',
    callbackFnOnEdit = null,
    convertToUppercase = false,
    size = 'md',
    showEdit = false,
    labelBGColor = 'background_primary',
    ariaLabel = '',
    textInputType = 'standard',
    options = defaultTypeAheadOptions,
    onSelect = () => { },
    resetInput = false,
    showDropdown = true,
    onSearch = () => { },
    onFilter = () => { },
    autoCompleteValue = 'on',
    allowNewEntry = false,
    multiple = false,
    onDelete = () => { },
    keyDownHandler = () => { },
    isDecimal = false,
    roundedValue = false,
    typeRegex = '',
    isMask = false,
    ...rest
  },
  ref
) => {
  const inputRef = useRef(null)
  const wrapperRef = useRef(null)
  const dropdownRef = useRef(null)

  const [activeState, setActiveState] = useState(false)
  const [focusState, setFocusState] = useState(false)
  const [isValue, setIsValue] = useState(false)
  const [inputValue, setInputValue] = useState(value || '')
  const [hintText, setHintText] = useState(
    charLimit ? `${charLimit.limit} ${charLimit.maxCharText}` : hint
  )
  const [showHintText, setShowHintText] = useState(!!hint)
  const [iconNamePwd, setIconNamePwd] = useState('view-on')
  const PasswordVisibilityIcon = iconNamePwd === 'view-on'
    ? ViewOnIcon
    : ViewOffIcon
  const [showType, setShowType] = useState(type)
  const [edit, setEdit] = useState(showEdit)
  const [error, setError] = useState('')

  // Filter result
  const [filteredResults, setFilteredResults] = useState(false)
  const [filteredObj, setFilteredObj] = useState(false)
  const [dropdownIndex, setDropdownIndex] = useState(-1)
  const [tempSearchVal, setTempSearchVal] = useState('')
  const [multipleSelection, setMultipleSelection] = useState([])
  const [inputFocus, setInputFocus] = useState(false)
  const typeAheadListboxId = id ? `${id}-listbox` : 'textInput-listbox'

  useEffect(() => {
    if (textInputType === 'typeAhead') {
      setFilteredResults(
        options.length > 0 && typeof options[0] === 'object'
          ? options.map((item) => item.text)
          : options
      )
      setFilteredObj(
        options.length > 0 && typeof options[0] === 'object' ? options : false
      )
    } else {
      setFilteredResults(false)
      setFilteredObj(false)
    }
  }, [options, textInputType])

  const focusHandler = () => {
    setActiveState(true)
    setInputFocus(true)
    addEventListener()
    if (onFocus) {
      onFocus()
    }
    if (!hint) {
      showHintTextHandler()
    }
    if (textInputType === 'typeAhead') {
      //setDropdownIndex(resetDropdownIndex)
      setError('')
    }
  }

  const showHintTextHandler = () => {
    setShowHintText(true)
  }

  const handleClickOutside = (e) => {
    if (
      wrapperRef &&
      wrapperRef.current &&
      !wrapperRef.current.contains(e.target)
    ) {
      setActiveState(false)
    }
  }

  const addEventListener = () => {
    document.addEventListener('click', handleClickOutside, false)
  }

  const onClearBtn = (e) => {
    setActiveState(false)
    if (clearInput) {
      clearInput(e, inputValue)
      inputRef.current.focus()
      setIsValue(false)
    }
    setInputValue('')
    setTempSearchVal('')
  }

  const handleChange = (e) => {
    stopProp(e)
    let returnVal = null
    const val = noSpaces
      ? e.currentTarget.value.trim()
      : formatInput(e.currentTarget.value, type, maxLength, isDecimal)
    // Check if the type is 'custom' and a custom regex pattern is provided
    if (type === 'custom' && typeRegex) {
      const val = e.currentTarget.value

      if (typeof typeRegex === 'string') {
        const regex = new RegExp(typeRegex)
        if (regex.test(val)) {
          setInputValue(val)
        }
      } else if (typeof typeRegex === 'function') {
        returnVal = typeRegex(val)
        setInputValue(returnVal)
      }
    }
    else if (type === 'zipcode') {
      // for zipcode
      // // Check if the numericValue is empty
      if (numericValue.length === 0) {
        setInputValue('')
      } else if (numericValue.length <= 5) {
        // If the input is 5 digits or fewer, simply set the input value
        setInputValue(numericValue)
      } else {
        // If the input is more than 5 digits, insert a hyphen after the 5th digit
        const firstPart = numericValue.slice(0, 5)
        const secondPart = numericValue.slice(5)

        // Only add the hyphen if there are digits in the second part
        if (secondPart.length > 0) {
          setInputValue(`${firstPart}-${secondPart}`)
        } else {
          setInputValue(firstPart)
        }
      }

      setIsValue(!!numericValue)
      setFocusState(false)

      if (onChange) {
        onChange.call(this, e, numericValue)
      }
      if (charLimit) {
        if (numericValue) {
          setHintText(
            `${charLimit.limit - numericValue.length} ${charLimit.remainingCharText
            }`
          )
        } else {
          setHintText(`${charLimit.limit} ${charLimit.maxCharText}`)
        }
      }
    } else if (type === 'custom' && typeRegex == undefined) {
      const val = e.currentTarget.value

      // Remove all characters from the input except numbers
      const numericValue = val.replace(/[^\d]+/g, '')
      setInputValue(numericValue)
    } else if (isMask) {
      const inputValue = val.replace(/[^0-9]/g, '')
      setInputValue(inputValue)
    } else {
      if (typeof typeRegex !== 'function') setInputValue(val)
    }
    setIsValue(!!val)
    setFocusState(false)
    if (onChange) {
      if (returnVal == null) onChange.call(this, e, val)
      else onChange.call(this, e, returnVal)
    }
    if (charLimit) {
      if (e.currentTarget.value) {
        setHintText(
          `${charLimit.limit - val.length} ${charLimit.remainingCharText}`
        )
      } else {
        setHintText(`${charLimit.limit} ${charLimit.maxCharText}`)
      }
    }

    if (textInputType === 'typeAhead') {
      setInputValue(val)
      setActiveState(true)
      getTypeaheadResults(e.target.value)
    }
  }

  const getTypeaheadResults = (searchValue) => {
    let typeaheadResults = []
    if (filteredResults) {
      if (filteredObj) {
        const textArray = options.map((item) => item.text)
        typeaheadResults = getTypeAhead(textArray, searchValue)
        const filtered = options.filter((item) =>
          typeaheadResults.includes(item.text)
        )
        setFilteredObj(filtered)
      } else {
        typeaheadResults = getTypeAhead(options, searchValue)
      }
      setFilteredResults(typeaheadResults)
      onFilter(typeaheadResults)
    }
  }

  const resetTypeaheadResults = () => {
    setFilteredResults(
      options.length > 0 && typeof options[0] === 'object'
        ? options.map((option) => option.text)
        : options
    )
    setFilteredObj(
      options.length > 0 && typeof options[0] === 'object' ? options : false
    )
    setDropdownIndex(-1)
  }

  const handleBlur = (e) => {
    stopProp(e)
    setFocusState(false)
    setInputFocus(false)
    const val = noSpaces ? e.currentTarget.value.trim() : e.currentTarget.value
    if (roundedValue && isDecimal && type === 'number') {
      const roundedValue = Math[isValue ? 'round' : 'floor'](val)
      setInputValue(roundedValue.toString())
    } else {
      setInputValue(val)
    }
    if (onBlur) {
      onBlur.call(this, e, val)
    }
    setShowHintText(!!hint)
  }

  useEffect(() => {
    const formatedValue = formatInput(value, type, maxLength, isDecimal)
    setInputValue(formatedValue)
    if (formatedValue) {
      setIsValue(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maxLength, type, value])

  useEffect(() => {
    setEdit(showEdit)
  }, [showEdit])

  const togglePasswordField = () => {
    if (type === 'password') {
      if (showType === 'password') {
        setShowType('text')
        setIconNamePwd('view-off')
      } else {
        setShowType('password')
        setIconNamePwd('view-on')
      }
    }
  }

  const editHandler = () => {
    if (callbackFnOnEdit) {
      callbackFnOnEdit(inputRef.current || inputRef)
    }
    setEdit(false)
  }
  const onkeyup = (e) => {
    if (getEventKey(e) === CANON_TO_EVENT_KEY.tab) {
      setFocusState(true)
    }

    if (type === 'number') {
      const valFormateInput = formatInput(
        e.currentTarget.value,
        type,
        maxLength,
        isDecimal
      )
      setInputValue(valFormateInput)
    }
  }

  const handleKeyDown = (e) => {
    if (keyDownHandler) {
      keyDownHandler(e)
    }
    if (type === 'number') {
      if (
        // e.key === '.' ||
        e.key === '+' ||
        e.key === '-' ||
        e.key === 'e' ||
        e.key === 'E'
      ) {
        e.preventDefault()
      }
    }
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        if (!activeState) {
          setActiveState(true)
        }
        keyPressHandler(e)
        break
      case 'Escape':
        setActiveState(false)
        setTempSearchVal('')
        break
      case 'Shift':
        setActiveState(false)
        break
      case 'Enter':
        if (isTypeAheadDropdownOpen && dropdownIndex >= 0) {
          const selectedOption = getHighlightedOption()
          if (selectedOption) {
            selectOption(e, selectedOption)
            break
          }
        }

        if (onSearch) {
          onSearch(e, inputValue)
          setActiveState(false)
        }
        break
      case 'Tab':
        setActiveState(false)
        setTempSearchVal('')
        setDropdownIndex(-1)
        break
      default:
        setInputValue(e.target.value)
        setDropdownIndex(-1)
        setActiveState(true)
        setTempSearchVal('')
        break
    }
  }

  const focusItem = (optionIndexValue) => {
    if (filteredResults.length && activeState && showDropdown) {
      const item = document.getElementById(`itemQty_${id}_${optionIndexValue}`)

      if (item && typeof item.scrollIntoView === 'function') {
        item.scrollIntoView({
          block: 'nearest',
        })
      }
    }

    return false
  }

  const keyPressHandler = (event) => {
    if (!dropdownOptions.length) {
      setDropdownIndex(-1)
      setTempSearchVal('')
      return false
    }

    let currValue

    switch (event.key) {
      case 'ArrowDown':
        if (dropdownIndex === dropdownOptions.length - 1) {
          setDropdownIndex(0)
          setTempSearchVal(getOptionText(dropdownOptions[0]))
          if (activeState) {
            event.preventDefault()
            focusItem(0)
          }
        } else {
          currValue = dropdownIndex === undefined ? 0 : dropdownIndex + 1
          setDropdownIndex(currValue)
          setTempSearchVal(getOptionText(dropdownOptions[currValue]))
          if (activeState) {
            event.preventDefault()
            focusItem(currValue)
          }
        }
        break
      case 'ArrowUp':
        currValue =
          dropdownIndex === 0 ? dropdownOptions.length - 1 : dropdownIndex - 1
        setDropdownIndex(currValue)
        setTempSearchVal(getOptionText(dropdownOptions[currValue]))
        if (activeState) {
          event.preventDefault()
          focusItem(currValue)
        }
        break
      default:
        break
    }
  }

  const getOptionText = (item) => {
    if (item && typeof item === 'object' && item.text) return item.text
    return item
  }

  const getHighlightedOption = () => {
    if (
      !dropdownOptions.length ||
      dropdownIndex < 0 ||
      dropdownIndex >= dropdownOptions.length
    ) {
      return null
    }

    return dropdownOptions[dropdownIndex]
  }

  const selectOption = (e, item) => {
    const multipleItems = handleMultipleOptions(e, item)
    e.preventDefault()
    // checks if no entry matching condition is met and if so, the value should not be selected and the dropdown should close
    if (textInputType === 'typeAhead' && !allowNewEntry) {
      setInputValue(item.text ? item.text : item)
      setActiveState(false)
      setIsValue(true)
      onSelect(e, item)
      setTempSearchVal('')
      if (multiple) {
        setInputValue('')
        resetTypeaheadResults()
      }
    } else {
      const currentItem =
        allowNewEntry && filteredResults.length === 0
          ? inputValue
          : item.text
            ? item.text
            : item
      setInputValue(currentItem)
      setActiveState(false)
      setIsValue(true)
      setTempSearchVal('')
      if (multiple) {
        setInputValue('')
        resetTypeaheadResults()
      }
      if (filteredObj) {
        // checks whether filteredObj has any length (it won't for new entries) and then set either the find result or current item
        const selectedItem =
          filteredObj.length > 0
            ? filteredObj.find((result) => result.text === item.text)
            : { id: currentItem, text: currentItem }
        onSelect(e, multiple ? multipleItems : selectedItem)
      } else {
        onSelect(e, multiple ? multipleItems : currentItem)
      }
    }
  }

  const searchClickHandler = (e) => {
    if (onSearch) {
      onSearch(e, inputValue)
    }
  }

  const getOptions = () => {
    if (filteredResults.length === 0) {
      if (allowNewEntry) {
        return [`Add ${inputValue} ${label !== '' ? `to ${label}` : ''}`]
      }
      return []
    }

    if (!filteredObj) return filteredResults
    return filteredObj
  }

  const dropdownOptions =
    textInputType === 'typeAhead' && filteredResults ? getOptions() : []
  const isTypeAheadDropdownOpen =
    textInputType === 'typeAhead' &&
    showDropdown &&
    activeState &&
    dropdownOptions.length > 0

  useEffect(() => {
    if (resetInput) {
      setInputValue('')
    }
  }, [resetInput])

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus()
    },
  }))

  const handleDeleteItemsmultipleItems = (e, itemId) => {
    const newData = multipleSelection.filter(
      (filterItem) => getMultiSelectItemId(filterItem) !== itemId
    )
    setMultipleSelection(newData)
    if (onDelete) {
      onDelete(
        e,
        multipleSelection.filter(
          (filterItem) => getMultiSelectItemId(filterItem) === itemId
        )
      )
    }
  }

  const getMultiSelectItemId = (item) => {
    if (item && typeof item === 'object') {
      return item.id || item.value || item.text
    }

    return item
  }

  const handleMultipleOptions = (e, item) => {
    if (item) {
      const itemId = getMultiSelectItemId(item)
      const fintIndexItem = multipleSelection.findIndex(
        (multiItem) => getMultiSelectItemId(multiItem) === itemId
      )

      if (fintIndexItem === -1) {
        const multipleItems = [...multipleSelection, item]
        setMultipleSelection(multipleItems)
        return multipleItems
      }
    }
    return multipleSelection
  }

  return (
    <DropdownContext.Provider
      value={{
        currValue: inputValue,
        inputValue,
        dropdownIndex,
        activeState,
        filteredResults,
        selectOption,
        dropdownRef,
        handleKeyDown,
        listboxId: id,
        dropdownListboxId: typeAheadListboxId,
        selectedOptions: multiple ? multipleSelection : null,
      }}
    >
      <MainWrapper
        data-sui
        ref={wrapperRef}
      >
        <InputWrapper>
          {label && (
            <Label
              labelBGColor={labelBGColor}
              disabled={disabled || edit}
              htmlFor={id}
              type={type}
              multilineLabel={multilineLabel}
            >
              {label}
              {isRequired && <span aria-hidden>*</span>}
            </Label>
          )}
          <InputWrapperContainer
            inputFocus={inputFocus}
            focusState={focusState}
            size={size}
            multiple={multiple}
            disabled={disabled || edit}
            error={error !== '' ? error : errorMsg}
            customCSS={customCSS}
            aria-label="inputBoxWrapper"
          >
            {multiple && (
              <>
                {multipleSelection &&
                  multipleSelection.map((multi, index) => (
                    <StyledButton
                      role="button"
                      aria-label={`Remove ${multi.text}`}
                      title={`Remove ${multi.text}`}
                      key={getMultiSelectItemId(multi) || index}
                      onClick={(e) =>
                        handleDeleteItemsmultipleItems(
                          e,
                          getMultiSelectItemId(multi)
                        )
                      }
                    >
                      {multi.text}
                      <IconWrapper>
                        <CloseIcon
                          size={8}
                          color="color_icon_subtle"
                        />
                      </IconWrapper>
                    </StyledButton>
                  ))}
              </>
            )}
            <InputTagContainer>
              <Input
                onFocus={focusHandler}
                onBlur={handleBlur}
                name={name}
                disabled={disabled || edit}
                placeholder={placeholder}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onKeyUp={onkeyup}
                error={errorMsg}
                value={tempSearchVal !== '' ? tempSearchVal : inputValue}
                ref={inputRef}
                type={showType}
                maxLength={maxLength}
                convertToUppercase={convertToUppercase}
                id={id}
                showSearchBtn={rest.showSearchBtn}
                autoComplete={autoCompleteValue}
                step="any"
                {...(ariaLabel && {
                  'aria-label': ariaLabel,
                })}
                {...(isRequired && {
                  required: true,
                  'aria-required': true,
                })}
                {...(charLimit && { maxLength: charLimit.limit })}
                {...rest}
                {...(textInputType === 'typeAhead' && {
                  role: 'combobox',
                  'aria-autocomplete': 'list',
                  'aria-controls': typeAheadListboxId,
                  'aria-expanded': isTypeAheadDropdownOpen,
                  'aria-haspopup': 'listbox',
                  'aria-owns': undefined,
                  'aria-activedescendant':
                    isTypeAheadDropdownOpen && dropdownIndex >= 0
                      ? `itemQty_${id}_${dropdownIndex}`
                      : undefined,
                })}
                className={rest.haveFSClass ? 'fs-exclude' : ''}
              />
            </InputTagContainer>
            <ButtonWrapper size={size}>
              {showCloseBtn && isValue && (
                <Button
                  onFocus={() => setActiveState(false)}
                  onClick={onClearBtn}
                  aria-label="Clear search text"
                  tabIndex={0}
                >
                  <CloseIcon
                    size={16}
                    color="color_icon_subtle"
                  />
                </Button>
              )}

              {rest.showSearchBtn && !edit && (
                <Button
                  aria-label="Search now"
                  onClick={searchClickHandler}
                  onFocus={() => setActiveState(false)}
                  tabIndex={0}
                >
                  <SearchIcon
                    size={16}
                    color="color_icon_subtle"
                  />
                </Button>
              )}

              {type === 'password' && !edit && !isMask && (
                <Button
                  aria-label={
                    iconNamePwd === 'view-on'
                      ? 'Show password'
                      : 'Hide password'
                  }
                  onClick={togglePasswordField}
                  type="button"
                  tabIndex={0}
                >
                  <PasswordVisibilityIcon
                    size={16}
                    color="color_icon_subtle"
                  />
                </Button>
              )}

              {edit && (
                <Button
                  aria-label="Edit"
                  onClick={editHandler}
                  type="button"
                  tabIndex={0}
                >
                  <EditIcon
                    size={16}
                    color="color_icon_subtle"
                  />
                </Button>
              )}
            </ButtonWrapper>
          </InputWrapperContainer>
        </InputWrapper>
        {errorMsg && <ErrorMessage>{errorMsg}</ErrorMessage>}
        {error !== '' && <ErrorMessage>{error}</ErrorMessage>}
        {showHintText && <HintText>{hintText}</HintText>}
        {textInputType === 'typeAhead' &&
          filteredResults &&
          showDropdown && (
            <DropdownMenu
              options={dropdownOptions}
              withoutIcons
              dropdownHeight="25vh"
              size={size}
              allowNewEntry={allowNewEntry}
            />
          )}
      </MainWrapper>
    </DropdownContext.Provider>
  )
})

/** Props **/
TextInput.propTypes = {
  disabled: PropTypes.bool,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  showCloseBtn: PropTypes.bool,
  clearInput: PropTypes.func,
  searchClickHandler: PropTypes.func,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  value: PropTypes.string,
  type: PropTypes.oneOf([
    'text',
    'number',
    'password',
    'email',
    'phone',
    'custom',
  ]),
  maxLength: PropTypes.number,
  minLength: PropTypes.number,
  id: PropTypes.string,
  errorMsg: PropTypes.string,
  isRequired: PropTypes.bool,
  name: PropTypes.string,
  noSpaces: PropTypes.bool,
  customCSS: PropTypes.string,
  onFocus: PropTypes.func,
  charLimit: PropTypes.shape({
    maxCharText: PropTypes.string,
    remainingCharText: PropTypes.string,
    limit: PropTypes.number,
  }),
  hint: PropTypes.string,
  callbackFnOnEdit: PropTypes.func,
  convertToUppercase: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'md']),
  showEdit: PropTypes.bool,
  labelBGColor: PropTypes.string,
  ariaLabel: PropTypes.string,
  textInputType: PropTypes.oneOf(['standard', 'typeAhead']),
  options: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
    PropTypes.arrayOf(
      PropTypes.shape({
        value: PropTypes.string,
        text: PropTypes.any,
        optionHTML: PropTypes.any,
      })
    ),
  ]),
  onSelect: PropTypes.func,
  resetInput: PropTypes.bool,
  haveFSClass: PropTypes.bool,
  showDropdown: PropTypes.bool,
  onSearch: PropTypes.func,
  onFilter: PropTypes.func,
  autoCompleteValue: PropTypes.oneOf(['on', 'off']),
  allowNewEntry: PropTypes.bool,
  multiple: PropTypes.bool,
  onDelete: PropTypes.func,
  keyDownHandler: PropTypes.func,
  isDecimal: PropTypes.bool,
  roundedValue: PropTypes.bool,
  typeRegex: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
  isMask: PropTypes.bool,
}
