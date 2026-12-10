import { express, IrisStoreId, NephosService, AppConfig } from "iris-node-common"

import * as request from "request";

export default class ExternalService extends NephosService{




  getService(req: express.Request,res: express.Response, uri: string, opts: request.CoreOptions):Promise<request.RequestResponse> {

    let output = super._get(uri,opts)
    return output.then(result => {
      return result;
    })
  }

  postService(req: express.Request,res: express.Response, uri: string, opts: request.CoreOptions):Promise<request.RequestResponse> {

    let output = super._post(uri,opts)
    return output.then(result => {
      return result;
    })
  }

  putService(req: express.Request,res: express.Response, uri: string, opts: request.CoreOptions):Promise<request.RequestResponse> {

    let output = super._put(uri,opts)
    return output.then(result => {
      return result;
    })
  }

  deleteService(req: express.Request,res: express.Response, uri: string, opts: request.CoreOptions):Promise<request.RequestResponse> {

    let output = super._delete(uri,opts)
    return output.then(result => {
      return result;
    })
  }

}
