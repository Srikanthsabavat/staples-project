import InternalService from "../common/InternalService";
import { IrisLog } from "iris-node-common";

export default class UserService {
  getUserInfo(userId, tenant, req) {
    let service = new InternalService("gp-api-tierc-user", req).context(req);
    const USER_SERVICE_URL = `/v1/${tenant}/user/${userId}?locale=en-US`;

    return service
      .getService(null, USER_SERVICE_URL, null)
      .then((result) => {
        return result;
      })
      .catch((error) => {
        IrisLog.error(
          "getUserInfo: error while getting User Information ",
          error,
          {
            headers: IrisLog.pickHeaders(req),
          }
        );
        return error;
      });
  }

  getAddress(userId, tenant, req) {
    let service = new InternalService("gp-api-tierc-user", req).context(req);
    const USER_SERVICE_ADDRESS_URL = `/v1/${tenant}/user/${userId}/address?locale=en-US&type=default_shipping`;

    return service
      .getService(null, USER_SERVICE_ADDRESS_URL, null)
      .then((result) => {
        return result;
      })
      .catch((error) => {
        IrisLog.error(
          "getAddress: error while getting User address ",
          error,
          {
            headers: IrisLog.pickHeaders(req),
          }
        );
        return error;
      });
  }
}
