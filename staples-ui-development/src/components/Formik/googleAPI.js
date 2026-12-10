import { logError } from '../../utility/helpers'

const addressFieldMap = {
  zipCode: 'postal_code',
  city: 'locality',
  state: 'administrative_area_level_1',
  zipCode1: 'postal_code',
  city1: 'locality',
  state1: 'administrative_area_level_1',
  addressLine2 : 'subpremise',
}

export const parseResponse = parts => {
  const map = {}
  if (parts) {
    parts.forEach((part) => part && part.types.forEach((type) => {
      map[type] = part.short_name
    }))
  }
  return map
}

const getZipcode = (map, props) => {
  const { isFullZipCode } = props
  if (isFullZipCode && map.postal_code_suffix) {
    return `${map.postal_code}-${map.postal_code_suffix}`
  }
  return map.postal_code

}

export const populateFields = (map, formik, props) => {
  if (map) {
    const { fieldsToPopulate } = props
    if (fieldsToPopulate) {
      fieldsToPopulate.forEach(field => {
        if (field === 'zipCode' || field === 'zipCode1') {
          const zipCode = getZipcode(map, props)
          if (zipCode) {
            formik.setFieldValue(field, zipCode, true)
          }
        } else if (field && map[addressFieldMap[field]]) {
          formik.setFieldValue(field, map[addressFieldMap[field]], true)
        }
      })
    }
  }
}

export const autopopulateCityStateFromZip = (zip, formik, props) => {
  try {
    if (window !== undefined && window.google !== undefined) {
      const geocoder = new window.google.maps.Geocoder()
      geocoder.geocode({ 'address': zip }, (results, status) => {
        if (status === window.google.maps.GeocoderStatus.OK) {
          geocoder.geocode({ 'latLng': results[0].geometry.location }, (response, statusCode) => {
            if (statusCode === window.google.maps.GeocoderStatus.OK) {
              if (response[0]) {
                const map = parseResponse(response[0].address_components)
                populateFields(map, formik, props)
              }
            }
          })
        }
      })
    }
  } catch (e) {
    logError('Error in geocoder call', e)
  }
}