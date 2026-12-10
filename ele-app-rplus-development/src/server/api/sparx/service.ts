import { AppConfig, express, IrisLog, NephosService } from "iris-node-common";
import size from "lodash/size";
import split from "lodash/split";
import forEach from "lodash/forEach";
import * as request from "request";
import APIUtils from "../apiUtils";
const REWARDS_PLUS_1_SCHEME = "rewards-plus-carousel-1";
const REWARDS_PLUS_SUPERCATEGORY_SCHEME = "rewards-plus-supercategory-carousel"
const ENROLLMENT_SUPERCATEGORY_SCHEME = "enrollment-member-favorites-tab";
const ENROLL_CATEGORY = "ENROLL";
const CUSTOMPICk_CATEGORY = "PLUS";
const MORE_CATEGORY = '32';

const SPARX = "sparx";

export default class SparxService extends NephosService {

  constructor(req: express.Request) {
    super('', req);
  }

  protected _buildRequestUrl(endpoint: string): string {

    return AppConfig.get(SPARX).url + endpoint;
  }

  private getPageNumber(req) {
    let dummyReq = {}
    dummyReq = {
      body: {
        pageCount: 1
      }
    }

    if (req != null && req.body != null && req.body != 'undefined' && req.body.pageCount != undefined) {
      return dummyReq["body"].pageCount;
    }
    else {
      return 0;
    }
  }

  private constructReqObjectForEddideToken(req) {

    const body = {
      "merchant-id": AppConfig.get(SPARX).merchant_id,
      "device": this.getDeviceTracker(req)
    };
    return this.getSparxOptions(body);

  }

  getEddieTokenFromSparx(req) {

    let opts = this.constructReqObjectForEddideToken(req);
    return super._post(AppConfig.get(SPARX).tokenMethod, opts).then(result => {
      return this.processSparxResponseForEddieToken(result);
    }).catch(error => {
      IrisLog.error("SPARX", error, {
        headers: IrisLog.pickHeaders(req)
      });
      return '';
    });
  }

  async sparxGetRecommendations(req: express.Request, res: express.Response, uri: string, opts: request.CoreOptions): Promise<request.RequestResponse> {

    IrisLog.info("SPARX", "sparxGetRecommendations " + JSON.stringify(req.body));
    return this.getEddieTokenFromSparx(req).then(eddieToken => {

      if (eddieToken == undefined || eddieToken == '') {
        eddieToken = this.getSessionToken(req.cookies);
      }
      let options = this.createSparxOptions(req, eddieToken);
      opts = options;
      let output = super._post(uri, opts);
      return output.then(result => {

        return this.processSparxResponse(result, req, res, this.getScheme(this.getCategory(req), this.getSuperCategory(req))).then((resp) => {
          IrisLog.info("Final response", "sparxGetRecommendations " + JSON.stringify(resp), {
            headers: IrisLog.pickHeaders(req)
          });
          return resp;
        }).catch(error => {

          IrisLog.error("Error fetching sparxGetRecommendations ", error, {
            headers: IrisLog.pickHeaders(req)
          });
          return null;
        })
      }).catch(error => {
        IrisLog.error("Error fetching sparxGetRecommendations ", error.toLocaleString(), {
          headers: IrisLog.pickHeaders(req)
        })
        if (error.statusCode == 400) {
          res.status(400);
          res.json(error.error);
        }
        else {
          res.status(500);
          res.json("Internal error");
        }
      });
    }).catch(error => {
      IrisLog.error("Error fetching sparxGetRecommendations ", error.toLocaleString(), {
        headers: IrisLog.pickHeaders(req)
      });

      if (error.statusCode == 400) {
        res.status(400);
        res.json(error.error);
      }
      else {
        res.status(500);

        res.json("Internal error");
      }
    });
  }

  getSessionId(cookies) {
    return (cookies || [])['JSESSIONID'] || ""
  }

  getSessionToken(cookies) {

    if (cookies && cookies.EDDIE_CUSTOMER_TOKEN) {

      return cookies.EDDIE_CUSTOMER_TOKEN;
    }
    else
      return '<<NONE>>';
  }

  getDeviceId(cookies) {
    let deviceToken = '<<NONE>>'
    if (cookies && cookies.EDDIE_COOKIE_DETAILS) {
      try {
        let eddieDetailsCookie = JSON.parse(cookies['EDDIE_COOKIE_DETAILS'])
        if (eddieDetailsCookie.EDDIE_DEVICE_TOKEN) {
          deviceToken = eddieDetailsCookie.EDDIE_DEVICE_TOKEN
        }
      } catch (e) {
        IrisLog.info("error caught while parsing EDDIE_COOKIE_DETAILS cookie", "getDeviceId = " + e);
      }
    }
    return deviceToken
  }

  getDeviceTrackerId(cookies) {
    return this.getDeviceId(cookies);
  }





  private getScheme(category: string, superCategory: string) {
    if (category != null && category != undefined) {
      if (category == CUSTOMPICk_CATEGORY && superCategory != null && superCategory != undefined) {
        return REWARDS_PLUS_SUPERCATEGORY_SCHEME;
      }
      else if (category == ENROLL_CATEGORY) {
        return ENROLLMENT_SUPERCATEGORY_SCHEME;
      }
      else if (category == CUSTOMPICk_CATEGORY) {
        return REWARDS_PLUS_1_SCHEME;
      }
    }
    else
      return ENROLLMENT_SUPERCATEGORY_SCHEME;
  }

  private getCategory(req) {
    if (req != null && req.body != null) {
      return req.body.category;
    }
  }

  private getSuperCategoryforSparx(req) {
    if (req != null && req.body != null && req.body.superCategory != null && req.body.superCategory != MORE_CATEGORY) {
      return req.body.superCategory;
    }
  }

  private getSuperCategory(req) {
    if (req != null && req.body != null) {
      return req.body.superCategory;
    }
  }

  private getCategoryForSparx(req) {
    if (req != null && req.body != null && req.body.superCategory != null && req.body.superCategory == MORE_CATEGORY) {
      return req.body.superCategory;
    }
    else
      return null;
  }



  createSparxOptions(req, eddieToken) {
    const cookies = req.cookies || {} // pass parsed cookies
    const epoch = "" + Date.now()
    const scheme = this.getScheme(this.getCategory(req), this.getSuperCategory(req));
    const customer = {
      "email": cookies && cookies.customerEmailAddress || ''
    };

    let spinoffSchemes = [];
    spinoffSchemes.push({
      scheme: scheme,
      count: AppConfig.get(SPARX).count,
      width: 0,
      height: 0
    });

    const page = {
      "page-type": "other-page",
      "category": this.getCategoryForSparx(req),
      "super-category": this.getSuperCategoryforSparx(req),
      "url": "https://www.staples.com/grs/rewards/programoverview"
    };

    const body = {
      "hog-session-token": eddieToken,
      "hog-device-tracker-id": this.getDeviceTrackerId(cookies),
      "api-version": 5,
      "client-request-id": epoch,
      "client-version": "1.0",
      "merchant-id": AppConfig.get("sparx").merchant_id,
      "utc-epoch-time-ms": epoch,
      "client-app": "Browser",
      "page": page,
      "page-items": null,
      "requested-spinoff-schemes": spinoffSchemes,
      "channel": "banner",
      "device": this.getDeviceTracker(req),
      "customer": customer,
      "client-session-id": this.getSessionId(cookies)
    };
    return this.getSparxOptions(body);
  };


  private getSparxOptions(body) {

    return {
      body: body,
      headers: {
        "content-type": "application/json"
      }
    }
  };



  getDeviceTracker(req) {
    const cookies = req.cookies || {}
    return {
      "hog-device-tracker-id": this.getDeviceTrackerId(cookies),
      "ip-address": req.headers && req.headers['X-Real-Ip'] || "",
      "browser-user-agent": req.headers && req.headers['user-agent'] || ""
    };
  }


  processSparxResponseForEnrollPage(skus: String[], req: express.Request) {

    if (size(skus) == 0) {
      skus = split(AppConfig.get("enroll").memberFavourates, ",");
      IrisLog.info("Default membersku list - No sparx response", "processSparxResponse" + skus);
    }
    let itemResponse = APIUtils.getItemInfoForSkus(skus, req);
    return itemResponse.then(response => {
      IrisLog.info("Item service response - ", "itemServiceResponse " + JSON.stringify(response));
      return APIUtils.filterSkus(response, AppConfig.get("enroll").skuLimit, 0);
    })
  }

  processSparxResponseForCustomPickPage(skus: String[], req: express.Request) {
    let pageLimit = AppConfig.get("sparx").pageLimit;
    let pageCount = APIUtils.getPageNumber(req);
    let start = (pageLimit * pageCount) - pageLimit;
    let itemResponse = APIUtils.getItemInfoForSkus(skus, req);
    return itemResponse.then(response => {
      return APIUtils.filterSkus(response, pageLimit, start);
    })
  }

  processSparxResponseForEddieToken(sparxResponse: any) {
    let eddieToken = '';
    if (sparxResponse != undefined && sparxResponse.status == 'success') {
      IrisLog.info("sparx response for eddie token ", JSON.stringify(sparxResponse))
      eddieToken = sparxResponse.reply['hog-session-token'];
    }
    return eddieToken;
  }


  processSparxResponse(sparxResponse: any, req: express.Request, res: express.Response, scheme: string): Promise<express.Response> {
    let skus: any = [];
    if (sparxResponse != undefined && sparxResponse.status == 'success') {
      IrisLog.info("Sparx response", "processSparxResponse " + JSON.stringify(sparxResponse));

      var schemes = sparxResponse.reply['spinoffs-by-scheme'];
      forEach(schemes[scheme].spinoffs, function (spinOffs) {
        if (spinOffs != undefined) {
          forEach(spinOffs.skus, function (sku) {
            skus.push(sku);
          });
        }
      });
      if (scheme != undefined && scheme == ENROLLMENT_SUPERCATEGORY_SCHEME) {
        return this.processSparxResponseForEnrollPage(skus, req);
      }

      else {
        return this.processSparxResponseForCustomPickPage(skus, req);
      }

    }
    else if (sparxResponse != null && sparxResponse.status != 'success') {
      IrisLog.info("Sparx error response ", "error message", sparxResponse.error);
      res.status(400);
      res.json(sparxResponse.error);

    }
  }
}
