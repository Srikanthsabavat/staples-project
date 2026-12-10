import { RequestPromiseOptions } from "request-promise-native";
import { IAPIResults, IAPIResultsFailure, IAPIResultsSuccess } from './interfaces/iAPIResults';
import * as express from "express";
import { AppConfig, IrisLog, CustomerIdentification } from "iris-node-common";
import itemServiceIntegration from "./sparx/ItemService/Itemservice";


export default class APIUtils {

  /* *****************************
   * CHECK API REQUEST FROM DOMAIN SBA OR DOTCOM
   * PASS TENENATID FROM REQUEST
   * RETURN BOOLEAN
   * ***************************** */
  public isDotCom(tenantId: string): boolean {
    const STAPLES_DOTCOM = 'staplesdotcom';
    return (tenantId.toLocaleLowerCase() === STAPLES_DOTCOM);
  }

  public isSBA(tenantId: string): boolean {
    const STAPLES_SBA = 'staplesadvantage';
    return (tenantId.toLocaleLowerCase() === STAPLES_SBA);
  }

  public static traceID(req) {
    return req["headers"]["x-b3-traceid"];
  }

  public static getPageNumber(req) {


    if (req != null && req.body != null && req.body != 'undefined' && req.body.pageCount != undefined) {
      return req.body.pageCount;
    }
    else {
      return 0;
    }
  }


  public getServiceName(): any {
    const TIERS = {
      TIER_A: '',
      TIER_B_ITEM: 'gp-api-tierb-item',
      TIER_C_PAID_PROGRAM: 'gp-api-tierc-paid-program-service'
    }
    return TIERS;
  }

  public getHeaderOptions(request: any) {
    const options: RequestPromiseOptions = {
      body: request.body,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    return options;
  }

  /* *****************************
   * VALIDATE API RESULTS
   * SUCCESS OR ERROR
   * RETURN MAP
   * ***************************** */
  public validateResults(response: any): IAPIResults {
    let objApiResults: IAPIResults;

    if (response !== undefined) {
      objApiResults.valid = this.loadResultObjectSuccess(response);
    } else {
      objApiResults.failure = this.loadResultObjectFailure(response);
    }
    return objApiResults;
  }

  public loadResultObjectSuccess(response: any): IAPIResultsSuccess {
    let objApiResultSuccess: IAPIResultsSuccess = {};
    if (response !== undefined) {
      objApiResultSuccess.data = response;
      objApiResultSuccess.success = true;
      return objApiResultSuccess;
    }
  }

  public loadResultObjectFailure(errResponse: any): IAPIResultsFailure {
    let objApiResultFailure: IAPIResultsFailure = {};
    objApiResultFailure.errorCode = errResponse.statusCode || 500;
    objApiResultFailure.errorMessage = errResponse.message || 'Unable to get response from TIERS';
    objApiResultFailure.failure = false;
    return objApiResultFailure;
  }

  public static getItemInfoForSkus(skus: String[], req: express.Request) {
    let itemInfo = new itemServiceIntegration("Itemservice", req);

    let itemResponse = itemInfo.fetchProductTileInformation(skus, req);

    return itemResponse;
  }

  public static getPaginatedSkus(itemInfo: {}[], skuLimit: number, index: number) {

    if (itemInfo != undefined && itemInfo.length < index)
      return [];
    else {
      IrisLog.info("[getPaginatedSkus]-", "Skus that has to be paginated");
      return itemInfo.slice(index, index + skuLimit);
    }
  }

  public static filterSkus(iteminfo: {}[], skuLimit: number, index: number): {}[] {
    if (iteminfo != undefined && iteminfo.length > 0) {
      IrisLog.info("[filterSkus]-", "Skus that has to be filtered");
      let memPriceDifference = AppConfig.get("enroll").memPriceDifference;
      iteminfo = iteminfo.filter(item => {
        const originalPriceStr = item["originalPrice"];
        if (originalPriceStr) {
          const originalPrice = Number.parseFloat(originalPriceStr.slice(1));
          const memberPrice = item["priceValue"];
          let diff = originalPrice - memberPrice;
          let avg = (originalPrice + memberPrice) / 2;
          let percDiff = (diff / avg) * 100;
          if (percDiff >= memPriceDifference) {
            return item;
          }
        }
      });

      IrisLog.info("[filterSkus]-", "Skus having less price than original price " + JSON.stringify(iteminfo));
      return this.getPaginatedSkus(iteminfo, skuLimit, index);
    }
  }

  public static async invalidateCIS(req: any) {
    const CISServiceInstance = new CustomerIdentification.Service(req, true);
    await CISServiceInstance.deleteCustAttributes({});
  }
}
