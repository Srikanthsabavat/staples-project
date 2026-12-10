const mockAddressComponents = [
  {
    short_name: 'Framingham',
    types: ['locality'],
  },
  {
    short_name: 'MA',
    types: ['administrative_area_level_1'],
  },
]

const setupGoogleMaps = () => {
  const geocode = jest.fn((request, callback) => {
    if (request.address) {
      callback([
        {
          geometry: {
            location: 'mock-location',
          },
        },
      ], window.google.maps.GeocoderStatus.OK)
    } else {
      callback([
        {
          address_components: mockAddressComponents,
        },
      ], window.google.maps.GeocoderStatus.OK)
    }
  })
  const Geocoder = jest.fn(() => ({ geocode }))

  window.google = {
    maps: {
      Geocoder,
      GeocoderStatus: {
        OK: 'OK',
      },
    },
  }

  return { Geocoder, geocode }
}

const loadGoogleAPI = () => {
  jest.resetModules()
  jest.doMock('../../utility/helpers', () => ({
    logError: jest.fn(),
  }))

  const googleAPI = require('./googleAPI')
  const helpers = require('../../utility/helpers')

  return { googleAPI, helpers }
}

describe('googleAPI', () => {
  let formik
  let props

  beforeEach(() => {
    document.head.innerHTML = ''
    delete window.google
    formik = {
      setFieldValue: jest.fn(),
    }
    props = {
      fieldsToPopulate: ['city', 'state'],
    }
  })

  afterEach(() => {
    jest.dontMock('../../utility/helpers')
  })

  test('geocode runs immediately when window.google.maps.Geocoder already exists', () => {
    const { googleAPI } = loadGoogleAPI()
    const { Geocoder, geocode } = setupGoogleMaps()

    googleAPI.autopopulateCityStateFromZip('01702', formik, props)

    expect(Geocoder).toHaveBeenCalledTimes(1)
    expect(geocode).toHaveBeenCalledTimes(2)
    expect(formik.setFieldValue).toHaveBeenCalledWith('city', 'Framingham', true)
    expect(formik.setFieldValue).toHaveBeenCalledWith('state', 'MA', true)
    expect(document.querySelectorAll('script[src*="maps.googleapis.com/maps/api/js"]')).toHaveLength(0)
  })

  test('does not throw or populate when window.google is missing', () => {
    const { googleAPI } = loadGoogleAPI()

    expect(() => {
      googleAPI.autopopulateCityStateFromZip('01702', formik, props)
    }).not.toThrow()

    expect(document.querySelectorAll('script[src*="maps.googleapis.com/maps/api/js"]')).toHaveLength(0)
    expect(formik.setFieldValue).not.toHaveBeenCalled()
  })

  test('missing Maps Geocoder logs an error and does not throw', () => {
    const { googleAPI, helpers } = loadGoogleAPI()
    window.google = {}

    expect(() => {
      googleAPI.autopopulateCityStateFromZip('01702', formik, props)
    }).not.toThrow()

    expect(helpers.logError).toHaveBeenCalledWith('Error in geocoder call', expect.any(Error))
    expect(formik.setFieldValue).not.toHaveBeenCalled()
  })

  test('parseResponse maps address component types to short names', () => {
    const { googleAPI } = loadGoogleAPI()

    expect(googleAPI.parseResponse(mockAddressComponents)).toEqual({
      locality: 'Framingham',
      administrative_area_level_1: 'MA',
    })
  })

  test('populateFields supports full zip code and mapped city/state fields', () => {
    const { googleAPI } = loadGoogleAPI()

    googleAPI.populateFields({
      postal_code: '01702',
      postal_code_suffix: '9000',
      locality: 'Framingham',
      administrative_area_level_1: 'MA',
    }, formik, {
      isFullZipCode: true,
      fieldsToPopulate: ['zipCode', 'city', 'state'],
    })

    expect(formik.setFieldValue).toHaveBeenCalledWith('zipCode', '01702-9000', true)
    expect(formik.setFieldValue).toHaveBeenCalledWith('city', 'Framingham', true)
    expect(formik.setFieldValue).toHaveBeenCalledWith('state', 'MA', true)
  })
})
