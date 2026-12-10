import { express, NephosService, IrisLog, AppConfig } from "iris-node-common"
// import { Promise } from "es6-promise";
import APIUtils from "../apiUtils";
import InternalService from "../internalService";
import MembershipService from "../gms/membershipService";
import itemServiceIntegration from "../sparx/ItemService/Itemservice"
import serviceTiers from '../serviceTiers';
const CircularJSON = require('circular-json');
const axios = require('axios');
let pageLimit = AppConfig.get("sparx").pageLimit;
import isNull from "lodash/isNull";
import isEmpty from "lodash/isEmpty";
import isBoolean from "lodash/isBoolean";
import find from "lodash/find";
import { constants } from "../../Constants/ErrorConstants";
const SKU_DISCONTINUED = "SKU_DISCONTINUED";
const NO_BRP_SKU = "NO_BRP_SKU";
const CUSTOMPICK_URL = AppConfig.get("custompick").url;
const CUSTOMPICK_SEARCH_URL = AppConfig.get("custompick").search;
import { getServiceHostByEnvPolicyCheck } from "../azure-dynamic-host";
import TierBService from "../gms/tierBService";

class MembershipError extends Error {
  public isMembershipError: boolean;
  constructor(message: string) {
    super(message);
    this.name = "MembershipError";
    this.isMembershipError = true;
  }
};

export default class CustomPickService extends NephosService {
  constructor(req: express.Request) {
    super('', req);
  }

  protected _buildRequestUrl(endpoint: string): string {
    return endpoint;
  }

  public searchSkus(req: any, res: any): Promise<any> {

    return this.searchCustomPick(req, res, 1).then(resp => {
      return res.json(resp);
    }).catch(error => {
      res.status(error.statusCode || 404);
      res.json(error.statusMessage || 'Not found');
      IrisLog.error("[searchSkus -router]- Error searchSkus ", error, {
        error: error,
        headers: IrisLog.pickHeaders(req)
      });
    });
  }

  private fetchSkusInfo(req, productTileInfo) {
    let pageCount = APIUtils.getPageNumber(req);
    let start = (pageLimit * pageCount) - pageLimit;
    return APIUtils.filterSkus(productTileInfo, pageLimit, start)
  }

  private createRequestBodyForSearch(req) {
    const extnFacets = [{ "name": "Rewards Plus", "prefix": "REWARDS_PLUS_FLAG" }];
    return {
      "commonQueryParameters": {
        "searchTerm": req.body.searchTerm,
        "rows": 60,
        "page": req.body.pageCount,
        "fl": null,
        "fq": [

        ],
        "defType": null,
        "sort": req.body.sortType,
        "debug": [

        ],
        "categoryId": null,
        "brand": null,
        "series": null
      },
      "spellcorrect": true,
      "facet": true,
      "simpleFacets": req.body.facetList,
      "dateFacets": null,
      "rangeFacets": null,
      "extendedFacets": extnFacets,
      "devicefmt_id": -1,
      "masterAccount": null,
      "billTo": null,
      "shipTo": null,
      "extendedData": {
        "channelId": null,
        "sessionId": null,
        "zipCode": null,
        "staplesVisitor": null,
        "additionalAttributes": {
          "additionalAttributes": {
            "requestUrl": CUSTOMPICK_URL,
            "_br_uid_2": null
          }
        }
      },
      "url": null,
      "engine": "B",
      "monitoring": null,
      "forceEngine": null,
      "preview": null,
      "properties": [

      ],
      "environment": "PROD"
    }
  }

  private axiosParameters(reqBodyData) {
    return {
      url: getServiceHostByEnvPolicyCheck(CUSTOMPICK_SEARCH_URL, false),
      method: "POST",
      headers: {
        "content-type": "application/json",
        "Access-Control-Allow-Origin": true
      },
      mode: "cors",
      data: reqBodyData
    }
  }

  public searchCustomPick(req: any, res: any, retryCount: number): Promise<any> {
    let options;
    /* Forming the request body data for fetching searched skus info */
    options = JSON.stringify(this.createRequestBodyForSearch(req));
    IrisLog.info("request to search ", `req for searchCustomPick: ${options}`);

    return axios(this.axiosParameters(options))
      .then((result) => {

        let searchRes = CircularJSON.stringify(result);
        searchRes = JSON.parse(searchRes);
        IrisLog.info("[searchCustomPick]-success searchSkus call", 'search Response from search endpoint');

        if (typeof (searchRes) !== 'undefined' && searchRes['statusCode'] == 504) {
          IrisLog.error("[searchCustomPick]-Timeout searchSkus call", null, {
            statusCode: 504,
            headers: IrisLog.pickHeaders(req)
          })
          if (retryCount == 3) {
            res.status(504)
            res.json(searchRes)
          }
          retryCount = retryCount + 1;
          return axios(this.axiosParameters(options))
        }
        else if (searchRes && searchRes["error"] && searchRes["error"].erroritems && searchRes["error"].erroritems.length > 0) {
          IrisLog.error("[searchCustomPick]-Error while searchSkus call", null, {
            headers: IrisLog.pickHeaders(req),
            statusCode: 500
          })
          res.status(500);
          res.json(searchRes);
          return;
        }
        else
          if (searchRes && typeof (searchRes["data"])) {
            let skuData = searchRes["data"];
            let metaData = skuData['meta'];
            let filteredSkusList = []
            let searchSkusInfo = {}
            IrisLog.info("[searchCustomPick]-success searchSkus call", "get all itemIds from searchSkusData");

            skuData["documents"].forEach((document) => {
              filteredSkusList.push(document.documentID)
            });

            let itemResponse = APIUtils.getItemInfoForSkus(filteredSkusList, req);
            return itemResponse
              .then((productTileInfo) => {
                productTileInfo = this.fetchSkusInfo(req, productTileInfo)

                IrisLog.info("[searchCustomPick]- fetchSkusInfo", 'productTileInfo from calling itemService');
                if (!isNull(metaData)) {
                  searchSkusInfo['totalCount'] = metaData.documentCount;
                }
                searchSkusInfo["sortFields"] = skuData["sortFields"]
                searchSkusInfo["facetFields"] = skuData["facetFields"]
                searchSkusInfo["skuInfo"] = productTileInfo

                IrisLog.info("[searchSkus -router]- searchSkusInfo final response", 'searchSkusInfo on searching custom pick product');

                return searchSkusInfo;
              })
              .catch(error => {
                IrisLog.error("[searchCustomPick]-Error while calling searchSkus call ", error, {
                  statusCode: error.statusCode || 500,
                  error: error,
                })
                return error;
              })
          }
      })
      .catch(error => {
        IrisLog.error("[searchCustomPick]-Error while calling searchSkus call ", error, {
          statusCode: error.statusCode || 404,
          error: error,
        })
        return error;
      })
  }


  private getRewardsFromuserService(req: any, response: any, userId: any) {
    let membershipService = new MembershipService(serviceTiers.paidPgmService, req).context(req);
    return membershipService.getRewardsId(req, response, userId).then(rewardsNumber => {
      IrisLog.info("getRewardsId", 'rewrds Id is :->--->' + JSON.stringify(rewardsNumber));
      return rewardsNumber;
    });
  }


  public getSkuInfo(userId: string, csrUserId: string, req: any, response: any, options: any): Promise<any> {
    let tiercService = new InternalService("gp-api-tierc-paid-program-service", req).context(req);
    let membershipService = new MembershipService(serviceTiers.paidPgmService, req).context(req);
    let itemService = new itemServiceIntegration("Itemservice", req);
    let tenantId: string = req["tenantId"];
    let savedSkus = [];

    let subscriptionType: any;
    return this.getRewardsFromuserService(req, response, userId).then(rewardsId => {
      if (isNull(rewardsId)) {
        return Promise.reject(constants.NO_MEMBERSHIP_ERROR);
      }
      return Promise.resolve(membershipService.geMemRecord(req, rewardsId, tiercService));
    }).then(membershipResp => {
      return this.processMembershipResponse(membershipResp, req, response, options, tenantId);
    }).then(customPickSkus => {
      var customPickSkusJson = JSON.stringify(customPickSkus);
      IrisLog.info("retrieveMembershipSkuInfoSuccess", "retrieveMembershipSkuInfoData ==>> " + customPickSkusJson);
      savedSkus = JSON.parse(customPickSkusJson);
      return this.getItemDetails(itemService, req, customPickSkus, savedSkus);
    }).then(itemServiceResponse => {
      return this.processSkuInfo(itemServiceResponse, itemService, response, savedSkus, subscriptionType, csrUserId);
    }).catch((error) => {
      IrisLog.error("error while getting getSkuInfo", error, {
        headers: IrisLog.pickHeaders(req)
      });
      throw error;
    });
  }

  public getInitData(req: any, response: any): Promise<any> {
    const membershipService = new MembershipService(serviceTiers.paidPgmService, req).context(req);
    const tiercService = new InternalService("gp-api-tierc-paid-program-service", req).context(req);
    const tierbService = new TierBService(req).context(req);
    const itemService = new itemServiceIntegration("Itemservice", req);
    let userId, csrUserId;

    return this._getJWT()
      .then((jwtToken) => {
        const token: any = jwtToken;
        userId = token.sub ?? '';
        csrUserId = token.csrUserId ?? '';
        const rewardsId = token.rwdId;
        if (!rewardsId) {
          throw new MembershipError(constants.NO_MEMBERSHIP_ERROR);
        }
        return membershipService.geMemRecord(req, rewardsId, tiercService);
      })
      .then((memRecordResp) => {
        const memRecord: any = memRecordResp;
        if (!memRecord?.membershipId) {
          throw new MembershipError(memRecord?.membershipSubscriptionType === 'TRIAL' ? constants.SUB_PR6_MEMBERSHIP : constants.SUB_PR7_MEMBERSHIP);
        }
        if (!memRecord?.activeIndicator) {
          throw new MembershipError(constants.NO_ACTIVE_MEMBERSHIP_ERROR);
        }
        return tierbService.retrieveMembershipSkus(memRecord.membershipId);
      })
      .then((savedSkus) => {
        if (savedSkus?.isEmpty) {
          IrisLog.info("getInitData", "No saved skus found, returning empty object");
          return this.buildSkuInformation({}, null, null, null);
        }
        if (savedSkus?.skuModificationBaseDate) {
          return Promise.all([Promise.resolve(savedSkus), itemService.fetchItemDetails(this.extractSkuNumbers(savedSkus), req, null)])
          .then(([savedSkus, skuPartitions]) => {
            // skuPartions can be an empty array, but if not empty, the first partition is the only one we need, and should have a non-empty items field:
            const itemResponseIsValid = skuPartitions?.length === 0 || skuPartitions?.[0]?.items?.length > 0;
            if (!itemResponseIsValid) {
              throw new Error('Error in retrieving Items informationfrom item service');
            }
            // multiple partitions only for every 25 sku's --> only need first in array:
            const itemsResponse = skuPartitions?.[0];
            const itemInfo = itemService.populateProductDetails(itemsResponse);
            return this.buildSkuInformation(savedSkus, itemInfo, null, csrUserId);
          });
        }
        throw new Error("Error in retrieving MembershipSkus information");
      })
      .catch((error) => {
        if (error.isMembershipError) {
          console.log('Membership error:', error.message);
          return error.message;
        }
        IrisLog.error("error while getting initial custom pick sku info", error, {
          headers: IrisLog.pickHeaders(req)
        });
        throw error;
      });
  }


  private processMembershipResponse(membershipResp: any, req: any, response: any, options: any, tenantId: any) {
    if (isEmpty(membershipResp)) {
      return Promise.reject(constants.NO_MEMBERSHIP_ERROR);
    }
    else if (!isEmpty(membershipResp) &&
      (typeof (membershipResp['membershipId']) == "undefined" || isNull(membershipResp['membershipId']))) {
      if (!isEmpty(membershipResp['membershipSubscriptionType'])) {
        if (membershipResp['membershipSubscriptionType'] == "PAID") {
          return Promise.reject(constants.SUB_PR7_MEMBERSHIP);
        }
        else if (membershipResp['membershipSubscriptionType'] == "TRIAL") {
          return Promise.reject(constants.SUB_PR6_MEMBERSHIP);
        }
      }
    }
    else if (!isEmpty(membershipResp) && !isNull(membershipResp['membershipId']) && membershipResp['activeIndicator'] == false) {
      return Promise.reject(constants.NO_ACTIVE_MEMBERSHIP_ERROR);
    }
    return this.getSavedSkus(req, response, options, membershipResp, tenantId);
  }


  private processSkuInfo(itemServiceResponse: any, itemService: any, response: any, savedSkus: any, subscriptionType: string, csrUserId: string) {

    let itemInfo = [];
    if (typeof (itemServiceResponse) != 'undefined') {
      IrisLog.info("fetchItemsInformationSuccess", "fetchItemsInformation ");
      itemServiceResponse.forEach(item => {

        itemInfo = itemService.populateProductDetails(item);
      });
      if (!isEmpty(itemInfo) || !isEmpty(savedSkus)) {
        let resp = this.buildSkuInformation(savedSkus, itemInfo, subscriptionType, csrUserId);

        return Promise.resolve(resp);
      }
    } else {
      return Promise.reject("Error in retrieving Items informationfrom item service")
    }


  }

  private getSavedSkus(req: any, response: any, options: any, membershipResp: any, tenantId: string) {
    let tierbService = new TierBService(req).context(req);
    IrisLog.info("getMembershipRecordSuccess", "geMemRecorddata " + JSON.stringify(membershipResp));
    if (typeof (membershipResp) != 'undefined') {
      let membershipId = membershipResp["membershipId"];
      IrisLog.info("membershipId", "membershipId is:::-->--->-->--> " + JSON.stringify(membershipId));
      return tierbService.retrieveMembershipSkus(membershipId);
    } else {
      return Promise.reject(constants.NO_MEMBERSHIP_ERROR);
    }
  }

  private getItemDetails(itemService: any, req: any, customPickSkus: any, savedSkus: any[]) {
    if (!isEmpty(savedSkus)) {
      let filteredSkusList = this.extractSkuNumbers(savedSkus);
      return itemService.fetchItemDetails(filteredSkusList, req, null);
    } else {
      return Promise.reject("Error in retrieving MembershipSkus information")
    }
  }

  private buildSkuInformation(savedSkus: any, itemInfo: any[], subscriptionType: any, csrUserId: string) {
    IrisLog.info("inside buildSkuInformation ", "buildSkuInformation");
    const slot1 = this.populateSlotInfo(savedSkus['slot1'], itemInfo, csrUserId);
    const slot2 = this.populateSlotInfo(savedSkus['slot2'], itemInfo, csrUserId);
    const slot3 = this.populateSlotInfo(savedSkus['slot3'], itemInfo, csrUserId);
    const slot4 = this.populateSlotInfo(savedSkus['slot4'], itemInfo, csrUserId);
    const slot5 = this.populateSlotInfo(savedSkus['slot5'], itemInfo, csrUserId);

    const resp = {
      "slot1": slot1,
      "slot2": slot2,
      "slot3": slot3,
      "slot4": slot4,
      "slot5": slot5,
      "suffixCode": savedSkus["suffixCode"],
      "skuModificationBaseDate": savedSkus["skuModificationBaseDate"] !== null ? savedSkus["skuModificationBaseDate"] : null,
      "lastUpdatedOn": savedSkus["lastUpdatedOn"] !== null ? savedSkus["lastUpdatedOn"] : null,
      "subscriptionType": subscriptionType,
      "operationSuccess": isBoolean(savedSkus["operationSuccess"]) ? savedSkus["operationSuccess"] : false,
      "reasonForFailure": !isEmpty(savedSkus["reasonForFailure"]) ? savedSkus["reasonForFailure"] : null

    };

    IrisLog.info("SlotInformation", "SlotInformation" + JSON.stringify(resp));
    return resp;
  }

  private extractSkuNumbers(savedSkus: any[]) {
    let keys = ["slot1", "slot2", "slot3", "slot4", "slot5",]
    let filteredSkusList = [];
    for (var i in keys) {
      if (!isEmpty(savedSkus[keys[i]]) && !isEmpty(savedSkus[keys[i]].skuNo)) {
        filteredSkusList.push(savedSkus[keys[i]].skuNo);
      }
    }
    return filteredSkusList;
  }

  private populateSlotInfo(savedslot: any, itemInfos: any, csrUserId: any) {

    let slot = {};
    if (!isEmpty(savedslot)) {

      if (!isEmpty(savedslot.skuNo)) {
        let itemInfo = find(itemInfos, (item) => {

          return item.partNumber === savedslot.skuNo;
        })
        slot['productDetails'] = itemInfo;
        slot['skuNo'] = savedslot.skuNo;
        slot['type'] = 'CUSTOM_PICK';
      }
      IrisLog.info("item", "item" + JSON.stringify(slot['productDetails']));
      if (!isEmpty(slot['productDetails']) && slot['productDetails'].isDiscontinuedSku == true) {
        slot['editReason'] = SKU_DISCONTINUED;
        slot['isEditable'] = true;
      }
      else if (!isEmpty(slot['productDetails']) && slot['productDetails'].isBRPSku == false) {
        slot['editReason'] = NO_BRP_SKU;
        slot['isEditable'] = true;
      }
      else if (!isEmpty(csrUserId)) {
        slot['isEditable'] = true;
      }
      else {
        slot['editReason'] = savedslot.editReason;
      }

      slot['lastModifiedOn'] = savedslot.lastModifiedOn !== null ? savedslot.lastModifiedOn : null;
      slot['isEditable'] = !isEmpty(csrUserId) ? true : this.isSkuEditable(savedslot, slot);
      slot['daysToSwap'] = savedslot.daysToSwap;
    }
    return slot;
  }


  private isSkuEditable(savedslot: any, slot: any) {

    if (!isEmpty(slot) && !isEmpty(slot['productDetails']) && !isNull(slot['productDetails'].basePrice) && !isNull(slot['productDetails'].rMemberPrice)) {
      if (slot['productDetails'].basePrice === slot['productDetails'].rMemberPrice) {
        return true;
      }
    }
    return savedslot.isEditable;
  }

  public updateSkuInfo(req: any, response: any, options: any, membershipResp: any, csrUserId: string): Promise<any> {
    let service = new InternalService("gp-api-tierb-global-membership", req).context(req);
    let itemService = new itemServiceIntegration("Itemservice", req);
    const APIParams = !isEmpty(csrUserId) ?
      {
        body: {
          ...options.body,
          'impersonatorId': csrUserId
        },
        headers: {
          ...options.headers
        }
      }
      : options
    const url = `/v1/membershipSkuInfo/updateMembershipSkuInfo`;
    let savedSkus = [];
    let itemInfo = [];
    let subscriptionType = membershipResp["membershipSubscriptionType"];
    return service.postService(req, response, url, APIParams).then(data => {
      IrisLog.info("updateSkuInfoSuccess", "updateSkuInfodata " + JSON.stringify(data));

      return data;
    }).then(updatedSkus => {
      var customPickSkusJson = JSON.stringify(updatedSkus);
      IrisLog.info("updateSkuInfoSuccess", "updatedSkuInfoData ==>> " + customPickSkusJson);
      savedSkus = JSON.parse(customPickSkusJson);
      APIUtils.invalidateCIS(req);
      return this.getItemDetails(itemService, req, updatedSkus, savedSkus).catch(objError => {
        IrisLog.error("updateSkuInfo - error while getting Item details", objError, {
          headers: IrisLog.pickHeaders(req)
        });
      });
    }).then(itemServiceResponse => {
      return this.processSkuInfo(itemServiceResponse, itemService, response, savedSkus, subscriptionType, csrUserId)
        .then(obj => {
          return obj;
        })
        .catch((error) => {
          IrisLog.error("error while processSkuInfo", null, {
            headers: IrisLog.pickHeaders(req)
          });
          response.status(500);
          response.json(error);;
        });
    }).catch((error) => {
      IrisLog.error("error while getting updateSkuInfo", null, {
        headers: IrisLog.pickHeaders(req)
      });
      return error;
    })
  }

}
