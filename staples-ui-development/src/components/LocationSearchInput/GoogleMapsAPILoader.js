import usePlacesService from 'react-google-autocomplete/lib/usePlacesAutocompleteService'
import { MAPAPIKEY } from '../../utility/helpers'

export const useGooglePlacesService = (options = {}) => usePlacesService({
  apiKey: MAPAPIKEY,
  ...options,
})

export const GoogleMapsAPILoader = () => {
  useGooglePlacesService()

  return null
}
