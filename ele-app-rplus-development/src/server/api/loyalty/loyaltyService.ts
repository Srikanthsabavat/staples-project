import { Promise } from "es6-promise";
import { express, IrisLog, NephosService } from "iris-node-common";
import { RequestPromiseOptions } from "request-promise-native";
import InternalService from "../internalService";
import isEmpty from "lodash/isEmpty";
import APIUtils from '../apiUtils';

export default class MembershipLoyaltyService extends NephosService {
  apiUtils = new APIUtils();

  constructor(_name: string, req: express.Request) {
    super(_name, req);
  }

  public createOrUpdateCategoryPreferences(membershipId: string, tenant: string, req: any, response: any): Promise<any> {
    let service = new InternalService(this._name, req).context(req);

    const url = `/membership/cashback/v1/${tenant}/categoryPreference/${membershipId}`;
    return service
      .postService(req, response, url, this.getHeaderOptions(req))
      .then(data => {
        IrisLog.info("Category Prefernece selection success", "categoryPreferneceData" + JSON.stringify(data));
        return data;
      })
      .catch((error) => {
        return this.handleError(req, error, 'error while creating/updating Category Preference');
      })
  }

  /* **********************************
   * GET SELECTED CATEGORY PREFERENCE
   * ********************************** */

  public getSelectedCategoryPreference(membershipId: string, request: any, response: any): Promise<any> {

    const headerOptions: RequestPromiseOptions = {
      headers: {
        'Content-Type': 'application/json'
      }
    };
    const url = `/membership/cashback/categorypreference/${membershipId}`;
    let service = new InternalService(this._name, request).context(request);

    return service
      .getService(request,
        response,
        url,
        headerOptions)
      .then(result => {
        if (!isEmpty(result) && isEmpty(result.statusCode)) {
          IrisLog.info('GetSelectedCategoryPreference', `GetSelectedCategoryPreference: ${JSON.stringify(result)}`);
          return result;
        } else {
          IrisLog.info('Custom Error - GetSelectedCategoryPreference', `Custom Error - GetSelectedCategoryPreference: ${JSON.stringify(result)}`);
          throw result;
        }
      })
      .catch((error) => {
        IrisLog.error('Error - GetSelectedCategoryPreference', error, {
          headers: IrisLog.pickHeaders(request)
        });
        IrisLog.info('Error - GetSelectedCategoryPreference', `Error - GetSelectedCategoryPreference: ${JSON.stringify(error)}`);
        return error;
      });
  }

  /* **********************************
   * SET HEADER OPTIONS
   * ********************************** */
  private getHeaderOptions(request: any) {
    const options: RequestPromiseOptions = {
      body: request.body,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    return options;
  }

  /* **********************************
   * HANDLE EXCEPTIONS
   * ********************************** */
  private handleError(request: any, error: any, errorMessage: any) {
    IrisLog.error(errorMessage, null, {
      headers: IrisLog.pickHeaders(request)
    })
    return error;
  }

}


