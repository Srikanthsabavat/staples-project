import { connect } from 'formik'
import PropTypes from 'prop-types'
import React, { useEffect } from 'react'
import { getValidation, setValueToFormik } from '../../utility/validation'
import { Dropdown } from '../Dropdown/Dropdown'
import { GoogleMapsAPILoader } from '../LocationSearchInput/GoogleMapsAPILoader'
import { populateFields, autopopulateCityStateFromZip } from './googleAPI'

// Function to remove hidden Unicode characters
// Zero Width Non-Joiner (U+200C)
// Zero Width Joiner (U+200D)
// Word Joiner (U+2060)
// No-Break Space (U+00A0)
// Left-To-Right Mark (U+200E)
// Right-To-Left Mark (U+200F)
const cleanInputValue = (value) => {
  if (typeof value === 'string') {
    return value
      .trim()
      .replace(/[\u200C\u200D\u2060\u00A0\u200E\u200F]/g, '') // Remove hidden spaces
  }
  return value
}

export const FormikElement = connect(({
  component: Component,
  formik,
  children,
  isZipCode = false,
  name = '',
  onChange = null,
  onBlur: onBlurProp = null,
  validate = null,
  disabled = false,
  isRequired = false,
  validateOnChange = false,
  fieldsToPopulate = null,
  ariaLabel = '',
  ...rest
}) => {
  const field = formik.getFieldProps(name)
  const errorMsg =
    formik.errors[field.name] && formik.touched[field.name]
      ? formik.errors[field.name]
      : null
  const { registerField, unregisterField } = formik

  const isDropDown = () => Component === Dropdown

  const onValueChange = (e, selectedValue) => {
    let value = selectedValue
    if (isDropDown() && selectedValue instanceof Object) {
      value = selectedValue.value
    }

    // Clean the input value
    value = cleanInputValue(value)

    setValueToFormik(formik, value, { name, ...rest }, validateOnChange)

    if (onChange) {
      onChange.call(this, e, value)
    }
    if (isZipCode) {
      handleZipCode(value)
    }
  }

  const handleZipCode = (value) => {
    if (fieldsToPopulate) {
      if (value && value.length === ZIPCODE_LENGTH) {
        autopopulateCityStateFromZip(value, formik, { name, fieldsToPopulate, ...rest })
      }
    }
  }

  const onBlur = (e, selectedValue) => {
    let cleanedValue = cleanInputValue(selectedValue)
    setValueToFormik(formik, cleanedValue, { name, ...rest }, true)
    if (onBlurProp) {
      onBlurProp.call(this, e, cleanedValue)
    }
  }

  const onSelectPopulate = (map, item) => {
    if (fieldsToPopulate) {
      populateFields(map, formik, { name, fieldsToPopulate, ...rest })
    }

    if (rest.onSelect) {
      rest.onSelect(item?.text ?? item ?? map)
    }
  }

  const getValue = () => {
    if (isDropDown()) {
      return {
        defaultValue:
          formik.getFieldProps(name).value || rest.defaultValue,
      }
    }
    return { value: formik.getFieldProps(name).value }
  }

  useEffect(() => {
    let defaultValidation = () => { }
    if (getValidation(rest.type, isRequired)) {
      defaultValidation = (value) =>
        getValidation(rest.type, isRequired)(
          value,
          isRequired,
          rest.minLength,
          rest.maxLength
        )
    }

    const getValidationMethod = () => {
      if (!disabled) {
        return validate || defaultValidation
      }
      return undefined
    }

    registerField(name, {
      validate: validate || getValidationMethod(),
    })

    return function cleanup() {
      unregisterField(name)
    }
  }, [
    disabled,
    isRequired,
    name,
    registerField,
    unregisterField,
    validate,
    rest.type,
    rest.minLength,
    rest.maxLength,
  ])

  useEffect(() => {
    if (rest.value) {
      setValueToFormik(formik, cleanInputValue(rest.value), { name, ...rest }, validateOnChange)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <React.Fragment>
      {isZipCode && fieldsToPopulate ? (
        <GoogleMapsAPILoader />
      ) : null}
      <Component
        {...rest}
        name={name}
        disabled={disabled}
        isRequired={isRequired}
        ariaLabel={ariaLabel}
        onChange={onValueChange}
        onBlur={onBlur}
        {...getValue()}
        onSelect={onSelectPopulate}
        errorMsg={errorMsg}
        data-sui
      >
        {children}
      </Component>
    </React.Fragment>
  )
})

export const ZIPCODE_LENGTH = 5

FormikElement.propTypes = {
  name: PropTypes.string,
  formik: PropTypes.object,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  component: PropTypes.elementType, // Updated prop type to expect a React component function
  validate: PropTypes.func,
  disabled: PropTypes.bool,
  isRequired: PropTypes.bool,
  validateOnChange: PropTypes.bool,
  fieldsToPopulate: PropTypes.arrayOf(PropTypes.string),
  ariaLabel: PropTypes.string,
  isZipCode: PropTypes.bool,
}
