export const validateForRequired = (value) =>
  required(value && typeof value.trim === 'function' ? value.trim() : '')

export const required = (value) => (value ? undefined : 'Required')

const FIELD_TYPE = {
  email: 'EMAIL',
  phone: 'PHONE',
  password: 'PASSWORD',
  number: 'NUMBER',
}

const phoneRegex =
  /^\(?([2-9]{1}[0-9]{2})\)?[-. ]?([2-9]{1}[0-9]{2})[-. ]?([0-9]{4})$/

const numericRegex = /^\d+$/

export const isNumeric = (val) => numericRegex.test(val)

export const getValidation = (type, isRequired) => {
  const expression = FIELD_TYPE[type]
  switch (expression) {
    case FIELD_TYPE.phone:
      return phoneValidator
    case FIELD_TYPE.email:
      return emailValidator
    case FIELD_TYPE.password:
      return passwordValidator
    default:
      if (isRequired) {
        return validateForRequired
      }
      return null
  }
}

export const phoneValidator = (value, isRequired) => {
  const inValidPhoneformat = !phoneRegex.test(value)
  let error = isRequired ? validateForRequired(value) : undefined
  error = !error && inValidPhoneformat ? phoneNumber(value) : error
  return error
}

export const emailValidator = (value, isRequired) => {
  let error = isRequired ? validateForRequired(value) : undefined
  error = !error ? email(value) : error
  return error
}

export const passwordValidator = (value, isRequired, min, max) => {
  let error = isRequired ? validateForRequired(value) : undefined
  error = !error && min ? minLength(min)(value) : error
  error = !error && max ? maxLength(max)(value) : error
  return error
}

export const email = (value) => {
  const isEmailValid =
    value &&
    // eslint-disable-next-line no-useless-escape
    // !/^(?!.*\.\.)[A-Z0-9._+-]+@[A-Z0-9.-]+\.[A-Z]{2,61}$/i // also allow +, but unsure if BE can handle it.
    !/^(?!.*\.\.)[A-Z0-9_+%-]+(?:\.[A-Z0-9_+%-]+)*@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)*\.[A-Z]{2,61}$/i.test(value)
      ? 'Invalid email address'
      : undefined

  return isEmailValid
}

export const maxLength = (max) => (value) => {
  const validMaxLength =
    !value || value.length > max
      ? `Must be ${max} characters or less`
      : undefined

  return validMaxLength
}

export const minLength = (min) => (value) => {
  const validMinLength =
    !value || value.length < min
      ? `Must be ${min} characters or more`
      : undefined

  return validMinLength
}

export const phoneNumber = (value) => {
  const validPhoneNumber =
    value && !/^([2-9]{1}[0-9]{2}[2-9]{1}[0-9]{2}[0-9]{4})$/i.test(value)
      ? 'Please enter a valid phone number.'
      : undefined

  return validPhoneNumber
}

export const hasInvalidCharacters = (value) => {
  const invalidCharacters = value ? /[^0-9a-zA-Z ]/g.test(value) : false

  return invalidCharacters
}

export const formatInput = (value, type, maxLen, isDecimal) => {
  const expression = FIELD_TYPE[type]
  switch (expression) {
    case FIELD_TYPE.phone:
      return formatPhoneNumber(value)
    case FIELD_TYPE.number:
      return formatNumber(value, maxLen, isDecimal)
    default:
      return value
  }
}

export const formatNumber = (value, maxLen, isDecimal) => {
  let formatedValue

  if (isDecimal) {
    formatedValue = value.replace(/^(\d+\.\d{2})\d+$/gm, '$1')
  } else {
    formatedValue = !numericRegex.test(value)
      ? value.replace(/[^0-9]/gi, '')
      : value
  }

  if (formatedValue) {
    return maxLen && !isDecimal
      ? formatedValue.toString().substring(0, maxLen)
      : formatedValue
  }
  return ''
}

export const formatPhoneNumber = (value) => {
  if (value) {
    const onlyNums = value.replace(/[^\d]/g, '')
    if (onlyNums.length <= 3) {
      return onlyNums
    }
    if (onlyNums.length <= 7) {
      return `${onlyNums.slice(0, 3)}-${onlyNums.slice(3)}`
    }
    return `(${onlyNums.slice(0, 3)}) ${onlyNums.slice(3, 6)}-${onlyNums.slice(
      6,
      10
    )}`
  }
  return ''
}

export const setValueToFormik = (formik, value, props, touched) => {
  const val = props.convertToUpperCase && value ? value.toUpperCase() : value
  formik.setFieldValue(props.name, val, false)
  if (touched) {
    setTimeout(() => {
      formik.setFieldTouched(props.name, touched)
    }, 0)
  }
}
