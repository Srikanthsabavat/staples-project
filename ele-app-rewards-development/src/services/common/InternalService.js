import {
  NephosService,
} from "iris-node-common";

import { IrisLog } from "iris-node-common";
import { Util } from '@euf/cc-base/dist/api/util';

export default class InternalService extends NephosService {
  constructor(_name, req) {
    super(_name, req);
  }

  getService = (req, uri, opts) => {
    let output = super._get(uri, opts);
    return output
      .then((result) => {
        return result;
      })
      .catch((error) => {
        IrisLog.error("getServiceError message in Internal Service", error, {
          error: Util.clearError(error),
          headers: IrisLog.pickHeaders(req),
        });
        return error;
      });
  };

  postService = (req, uri, opts) => {
    let output = super._post(uri, opts);
    return output
      .then((result) => {
        return result;
      })
      .catch((error) => {
        IrisLog.error("postServiceError message in Internal Service ", error, {
          error: Util.clearError(error),
          headers: IrisLog.pickHeaders(req),
        });
        return error;
      });
  };
}
