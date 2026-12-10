import { express, IrisStoreId, NephosService, AppConfig } from "iris-node-common"


import * as request from "request";
import InternalService from "../internalService";
import { IrisLog } from 'iris-node-common';
export default class gusService {

  getUserInfo(userId: string, tenant: any, req: any): Promise<request.RequestResponse> {
    let service = new InternalService("gp-api-tierc-user", req).context(req);
    let output = service.getService(null, null, "/v1/" + tenant + "/user/" + userId + "?locale=en-US", null);
    return output.then(result => {
      return result;
    }).catch(error => {

      IrisLog.error("error while getting User Information ", error, {
        headers: IrisLog.pickHeaders(req)
      })
      return error;
    });
  }


}
