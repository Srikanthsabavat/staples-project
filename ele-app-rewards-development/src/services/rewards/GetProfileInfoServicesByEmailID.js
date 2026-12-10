import { IrisLog, NephosService, AppConfig } from "iris-node-common";
import { Util } from '@euf/cc-base/dist/api/util';
import Utilities from '../common/utilities';

export default class GetProfileInfoServicesByEmailID extends NephosService {
  constructor(routerRequest) {
    super(routerRequest);
    this.req = routerRequest;
    this._name = AppConfig.get("applicationConfig:api:get-profile-information-by-emailid:serviceName");
    this.Utilities = new Utilities();
  }

  getAPIURL = () => {
    const API_URL = AppConfig.get("applicationConfig:api:get-profile-information-by-emailid:path");
    return API_URL;
  };

  getAPIOptions = () => {
    const grindType = {
      "type": AppConfig.get("applicationConfig:api:get-profile-information-by-emailid:grindType"),
      "sendEmail": AppConfig.get("applicationConfig:api:get-profile-information-by-emailid:sendEmail")
    };
    const options = {
      body: {
        ...this.req.body,
        ...grindType
      }
    }
    return options;
  };

  getAccountType = (isValidAccount, noOfAccounts) => {
    return isValidAccount ? ((noOfAccounts.length === 1) ? "singleAccount" : "multipleAccount") : 'invalidAccount';
  }

  async getProfileInfoByEmailId() {
    try {
      const result = await super._post(this.getAPIURL(), this.getAPIOptions());

      IrisLog.info('GETPROFILEINFO-BY-EMAILID-SERVICES-SUCCESS', `while Fetching profile infromation by emailID::`, {
        headers: IrisLog.pickHeaders(this.req),
        response: result
      });

      if (result.success) {
        const filteredResult = {
          endResult: result && result.accounts && result.accounts[0].rewardsNumber > 0,
          rewardAccount: this.getAccountType(result.success, result.accounts)
        }

        return this.Utilities.generateAPIResponse(result, filteredResult);
      } else {
        throw result;
      }

    } catch (err) {
      IrisLog.error(`GETPROFILEINFO-BY-EMAILID-SERVICES-FAILURE`, err, {
        error: Util.clearError(err),
        headers: IrisLog.pickHeaders(this.req),
      });
      
      const errorMessage = err.message || 'Unable to fetch rewards number by given email id. Hence loading default enroll form';
      return this.Utilities.generateAPIError(err, errorMessage);
    }
  }
}
