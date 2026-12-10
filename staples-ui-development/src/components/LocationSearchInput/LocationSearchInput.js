/* eslint-disable no-unused-vars */
import PropTypes from 'prop-types'
import React, { useEffect, useState, useRef } from 'react'
import LocationIcon from '../../icons/location'
import { CANON_TO_EVENT_KEY, getEventKey } from '../../utility/helpers'
import { parseResponse } from '../Formik/googleAPI'
import { TextInput } from '../TextInput/TextInput'
import { useGooglePlacesService } from './GoogleMapsAPILoader'
import {
  SuggestionItemsWrapper,
  SuggestionItems,
  SuggestionTextCont,
  SuggestionMainText,
  SuggestionSubText,
  SuggestionWrapper,
} from './LocationSearchInput.styles'

/** Component **/
export function LocationSearchInput({
  id = '',
  label = '',
  placeholder = 'Search Places ...',
  value = '',
  onChange = null,
  onBlur = null,
  name = '',
  onSelect = () => { },
  isRequired = false,
  maxLength = null,
  errorMsg = '',
  ariaLabel = '',
}) {

  const [searchValue, setSearchValue] = useState(value)
  const [showPredictions, setShowPredictions] = useState(false)
  const inputRef = useRef()

  const {
    placesService,
    placePredictions,
    getPlacePredictions,
    isPlacePredictionsLoading,
  } = useGooglePlacesService()

  useEffect(() => {
    setSearchValue(value)
  }, [value])

  const handleClickOutside = (event) => {
    if (inputRef.current && !inputRef.current.contains(event.target)) {
      setShowPredictions(false)
    }
  }

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (placePredictions.length > 0) {
      setShowPredictions(true)
    }
  }, [placePredictions])

  const handleSelect = (suggestion) => {
    setShowPredictions(false)
    const placeId = suggestion?.place_id
    placesService.getDetails({ placeId }, (map) => {
      if (map) {
        const addressDetails = parseResponse(map.address_components)
        const address = `${addressDetails.street_number || ''} ${addressDetails.route || ''}`
        const selectedAddress = maxLength
          ? address.substring(
            0,
            maxLength
          )
          : address
        onChange(null, selectedAddress)
        setSearchValue(selectedAddress)
        onSelect(addressDetails)
      }
    })
  }

  const handleOnChange = (evt) => {
    const value = evt.target.value || ''
    getPlacePredictions({
      input: value, types: ['address'], componentRestrictions: { country: 'US' },
    })
    setSearchValue(value)
    if (onChange) {
      onChange(null, value)
    }
  }

  const handleOnBlur = (e, value) => {
    if (onBlur) {
      onBlur(e, value ?? e?.currentTarget?.value ?? searchValue)
    }
  }

  const keyDownHandler = (event) => {
    if (getEventKey(event) === CANON_TO_EVENT_KEY.esc) {
      setShowPredictions(false)
    }
  }

  return <div
    data-sui
    id={id}
    ref={inputRef}
  >
    <TextInput
      label={label}
      maxLength={maxLength}
      isRequired={isRequired}
      errorMsg={errorMsg}
      {...(ariaLabel && {
        'aria-label': ariaLabel,
      })}
      value={searchValue}
      name={name}
      placeholder={placeholder}
      onChange={handleOnChange}
      onBlur={handleOnBlur}
      autoCompleteValue='off'
      keyDownHandler={keyDownHandler}
      data-testid="location-search-input"
    />
    {showPredictions ? (
      <SuggestionWrapper data-testid="suggestions-wrapper">
        {isPlacePredictionsLoading && <div>Loading...</div>}
        {placePredictions.map((suggestion, index) => (
          <SuggestionItemsWrapper
            key={index}
            tabIndex={0}
            role="alert"
          >
            <SuggestionItems
              bgColor={suggestion.active}
              onClick={() => handleSelect(suggestion)}
            >
              <LocationIcon
                size={13}
                color="color_gray_400"
              />
              {suggestion.formattedSuggestion ? (
                <SuggestionTextCont>
                  <SuggestionMainText>
                    {suggestion.formattedSuggestion.mainText}
                  </SuggestionMainText>
                  <SuggestionSubText>
                    {suggestion.formattedSuggestion.secondaryText}
                  </SuggestionSubText>
                </SuggestionTextCont>
              ) : (
                <span>{suggestion.description}</span>
              )}
            </SuggestionItems>
          </SuggestionItemsWrapper>
        ))}
      </SuggestionWrapper>
    ) : null}
  </div>
}

/** Props **/
LocationSearchInput.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  customCSS: PropTypes.string,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  value: PropTypes.string,
  name: PropTypes.string,
  onSelect: PropTypes.func,
  isRequired: PropTypes.bool,
  isFullZipCode: PropTypes.bool,
  maxLength: PropTypes.number,
  errorMsg: PropTypes.string,
  ariaLabel: PropTypes.string,
}

/** Constant **/
const searchOptions = {
  types: ['address'],
  componentRestrictions: {
    country: 'us',
  },
}
