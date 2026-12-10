import { IrisLog, NephosService, AppConfig } from "iris-node-common";
import { Util } from '@euf/cc-base/dist/api/util';
import Utilities from '../common/utilities';
import get from 'lodash/get';
import isEmpty from 'lodash/isEmpty';
import cloneDeep from "lodash/cloneDeep";

export default class StoreLocatorServices extends NephosService {
  constructor(options) {
    super(options);
    this.req = cloneDeep(options.request || options);
    this._name = AppConfig.get("applicationConfig:api:store-locator-api:serviceName")
    this.Utilities = new Utilities();
  }

  getAPIURL = (storeNumber) => {
    const API_URL = AppConfig.get("applicationConfig:api:store-locator-api:path"),
    locale = AppConfig.get("applicationConfig:api:store-locator-api:locale");
    return `${API_URL}?storeNumber=${storeNumber}&locale=${locale}`
  };

  async getStoreAddress() {
    let isError = false;
    
    try {

      /* ******************************************
       * Get STORE NUMBER FROM BODY
       * ****************************************** */
      const storeNumber = this.req.body.storeNumber;

      /* ******************************************
       * Fetch Store Location info
       * ****************************************** */
      const result = await super._get(this.getAPIURL(storeNumber));

      IrisLog.info('STORE-LOCATOR-SERVICES', `Get Store Locatore based on Store number::`, {
        headers: IrisLog.pickHeaders(this.req),
        response: result
      });

      let storeLocation = {};
      if (result.status === 'SUCCESS') {
        storeLocation = {
          'city': get(result, 'results.stores[0].address.city', ''),
          'state': get(result, 'results.stores[0].address.state', '')
        }
      }

      if(isEmpty(storeLocation.city) && isEmpty(storeLocation.state)){
        isError = true;
      }

      return {
        ...storeLocation,
        isError
      };

    } catch (err) {

      IrisLog.error(`STORE-LOCATOR-SERVICES-FAILURE`, err, {
        error: Util.clearError(err),
        headers: IrisLog.pickHeaders(this.req)
      });

      const errorMessage = err.message || 'Unable to get store location for given store number',
        getErrorData = this.Utilities.generateAPIError(err, errorMessage);
      isError = true;

      return {
        ...getErrorData,
        isError
      }
    }
  }
}
