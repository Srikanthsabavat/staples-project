import { express, IrisStoreId, NephosService, AppConfig, IrisLog } from "iris-node-common"
import * as request from "request";
import { Util } from '@euf/cc-base';

export default class InternalService extends NephosService {
  constructor(_name: string, req: express.Request) {
    super(_name, req);
    super.context(req);
  }

  public getService(req: any, res: any, uri: string, opts: request.CoreOptions): Promise<request.RequestResponse> {

    let output = super._get(uri, opts)
    return output.then(result => {
      return result;

    }).catch(error => {
      IrisLog.error("getServiceError message in Internal Service", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      })
      return error;
    })
  }

  public postService(req: express.Request, res: express.Response, uri: string, opts: request.CoreOptions): Promise<request.RequestResponse> {

    let output = super._post(uri, opts)
    return output.then(result => {
      return result;
    }).catch(error => {
      IrisLog.error("postServiceError message in Internal Service ", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      })
      return error;
    })
  }

  putService(req: express.Request, res: express.Response, uri: string, opts: request.CoreOptions): Promise<request.RequestResponse> {

    let output = super._put(uri, opts)
    return output.then(result => {
      return result;
    }).catch(error => {
      IrisLog.error("putServiceError message in Internal Service ", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      })
      return error;
    })
  }

  deleteService(req: express.Request, res: express.Response, uri: string, opts: request.CoreOptions): Promise<request.RequestResponse> {

    let output = super._delete(uri, opts)
    return output.then(result => {
      return result;
    }).catch(error => {
      IrisLog.error("deleteServiceError message in Internal Service ", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      })
      return error;
    })
  }
}
