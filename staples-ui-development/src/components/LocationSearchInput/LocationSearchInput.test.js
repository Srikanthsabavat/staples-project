// Mock addressDetails returned from placesService.getDetails callback
const mockAddressDetails = {
  route: 'North Point Dr',
  neighborhood: 'Hunter Mill District',
  political: 'US',
  locality: 'Reston',
  administrative_area_level_2: 'Fairfax County',
  administrative_area_level_1: 'VA',
  country: 'US',
  postal_code: '20194',
}

jest.mock('react-google-autocomplete/lib/usePlacesAutocompleteService')

import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { act } from 'react'
import usePlacesService from 'react-google-autocomplete/lib/usePlacesAutocompleteService'
import { FormikElement } from '../Formik/FormikElement'
import { FormikWrapper } from '../Formik/FormikWrapper'
import * as googleAPI from '../Formik/googleAPI'
import { LocationSearchInput } from './LocationSearchInput'

// Mock data for placePredictions
const mockPlacePredictions = [
  {
    description: 'North Point Drive',
    place_id: 'abc123',
    structured_formatting: {
      main_text: 'North Point Drive',
      secondary_text: 'Reston, VA, USA',
    },
    types: ['geocode', 'route'],
  },
]

const mockMap = {
  address_components: [
    [
      {
        long_name: 'North Point Drive',
        short_name: 'North Point Dr',
        types: ['route'],
      },
      {
        long_name: 'Hunter Mill District',
        short_name: 'Hunter Mill District',
        types: ['neighborhood', 'political'],
      },
      {
        long_name: 'Reston',
        short_name: 'Reston',
        types: ['locality', 'political'],
      },
      {
        long_name: 'Fairfax County',
        short_name: 'Fairfax County',
        types: ['administrative_area_level_2', 'political'],
      },
      {
        long_name: 'Virginia',
        short_name: 'VA',
        types: ['administrative_area_level_1', 'political'],
      },
      {
        long_name: 'United States',
        short_name: 'US',
        types: ['country', 'political'],
      },
      {
        long_name: '20194',
        short_name: '20194',
        types: ['postal_code'],
      },
    ],
  ],
}

const mockGetPlacePrediction = jest.fn()

describe('LocationSearchInput', () => {
  let getDetailsMock
  let user
  beforeEach(() => {
    user = userEvent.setup()
    jest.spyOn(googleAPI, 'parseResponse').mockImplementation(() => mockAddressDetails)
    getDetailsMock = jest.fn((options, callback) => {
      callback(mockMap.address_components)
    })
    usePlacesService.mockReturnValue({
      placesService: {
        getDetails: getDetailsMock,
      },
      placePredictions: [],
      getPlacePredictions: jest.fn(),
      isPlacePredictionsLoading: false,
    })
  })

  test('axe-core: LocationSearchInput', async () => {
    const { container } = render(
      <LocationSearchInput
        {...defaultProps}
        ariaLabel="Location search"
      />
    )

    const results = await axeCore(container)
    expect(results.violations).toHaveLength(0)
  })

  test('input field renders empty and no suggestions appear', () => {
    // Setup hook mock to return empty predictions
    usePlacesService.mockReturnValue({
      placesService: {
        getDetails: jest.fn(),
      },
      placePredictions: [],
      getPlacePredictions: jest.fn(),
      isPlacePredictionsLoading: false,
    })
    render(<LocationSearchInput {...defaultProps} />)
    const input = screen.getByTestId('location-search-input')
    expect(input).toBeInTheDocument()
    expect(input).toHaveValue('')
    expect(screen.queryByTestId('suggestions-wrapper')).not.toBeInTheDocument()
  })

  test('typing "Nort" shows suggestion with "North Point Drive"', async () => {
    // Setup hook mock to return predictions when input is typed
    usePlacesService.mockReturnValue({
      placesService: {
        getDetails: jest.fn(),
      },
      placePredictions: mockPlacePredictions,
      getPlacePredictions: mockGetPlacePrediction,
      isPlacePredictionsLoading: false,
    })
    render(<LocationSearchInput {...defaultProps} />)
    const input = screen.getByTestId('location-search-input')
    await act(async () => {
      await user.type(input, 'Nort')
    })
    expect(mockGetPlacePrediction).toHaveBeenCalledWith({
      input: 'Nort',
      types: ['address'],
      componentRestrictions: { country: 'US' },
    })
    const suggestionsWrapper = await screen.findByTestId('suggestions-wrapper')
    expect(suggestionsWrapper).toBeInTheDocument()
    expect(screen.getByText('North Point Drive')).toBeInTheDocument()
  })

  test('pressing ESC closes suggestions', async () => {
    usePlacesService.mockReturnValue({
      placesService: { getDetails: jest.fn() },
      placePredictions: mockPlacePredictions,
      getPlacePredictions: jest.fn(),
      isPlacePredictionsLoading: false,
    })
    render(<LocationSearchInput {...defaultProps} />)
    const input = screen.getByTestId('location-search-input')
    await act(async () => {
      await user.type(input, 'Nort')
    })
    expect(await screen.findByTestId('suggestions-wrapper')).toBeInTheDocument()
    act(() => {
      fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' })
    })
    await waitFor(() => {
      expect(
        screen.queryByTestId('suggestions-wrapper')
      ).not.toBeInTheDocument()
    })
  })

  test('selecting suggestion sets input value with addressDetails.route trimmed by maxLength', async () => {
    usePlacesService.mockReturnValue({
      placesService: { getDetails: getDetailsMock },
      placePredictions: mockPlacePredictions,
      getPlacePredictions: mockGetPlacePrediction,
      isPlacePredictionsLoading: false,
    })
    const onChangeMock = jest.fn()
    const onSelectMock = jest.fn()
    render(
      <LocationSearchInput
        maxLength={4}
        onChange={onChangeMock}
        onSelect={onSelectMock}
      />
    )
    const input = screen.getByTestId('location-search-input')
    await act(async () => {
      await user.type(input, 'Nort')
    })
    const suggestionItem = await screen.findByText('North Point Drive')
    await act(async () => {
      await user.click(suggestionItem)
    })
    await waitFor(() => {
      expect(onChangeMock).toHaveBeenCalledWith(null, 'Nort')
      expect(onSelectMock).toHaveBeenCalledWith(mockAddressDetails)
    })
  })

  test('ada-functional: calls onBlur with the typed value when input loses focus', async () => {
    const onBlurMock = jest.fn()
    render(<LocationSearchInput
      {...defaultProps}
      onBlur={onBlurMock}
    />)
    const input = screen.getByTestId('location-search-input')

    await act(async () => {
      await user.type(input, 'Nort')
    })
    act(() => {
      fireEvent.blur(input)
    })

    expect(onBlurMock).toHaveBeenCalledWith(expect.anything(), 'Nort')
  })

  test('forwards onBlur through FormikElement with the typed value', async () => {
    const onBlurMock = jest.fn()
    const onSelectMock = jest.fn()
    render(
      <FormikWrapper
        initialValues={{ address1: '', zipCode: '', city: '', state: '' }}
        onSubmit={jest.fn()}
      >
        <FormikElement
          name="address1"
          component={LocationSearchInput}
          label="Location Search Input"
          isRequired={true}
          maxLength={55}
          fieldsToPopulate={['zipCode', 'city', 'state']}
          validateOnChange={false}
          validateOnBlur={false}
          validate={() => false}
          onSelect={onSelectMock}
          onBlur={onBlurMock}
          data-testid="location-search-input"
        />
      </FormikWrapper>
    )
    const input = screen.getByTestId('location-search-input')

    await act(async () => {
      await user.type(input, 'Nort')
    })
    act(() => {
      fireEvent.blur(input)
    })

    expect(onBlurMock).toHaveBeenCalledWith(expect.anything(), 'Nort')
  })
})

const defaultProps = {
  name: 'locationSearch',
  label: 'Location Search Input',
  placeholder: 'Search Places ...',
  maxLength: 25,
}
