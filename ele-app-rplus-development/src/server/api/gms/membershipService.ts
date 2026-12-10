import { express, NephosService,AppConfig} from "iris-node-common"

import InternalService from "../internalService";
import { RequestPromiseOptions } from "request-promise-native";
import UserService from "../gus/gusService";
import { IrisLog } from 'iris-node-common';
import APIUtils from "../apiUtils";

import { Util } from '@euf/cc-base';
import { get, isEmpty, forEach } from "lodash";

import itemServiceIntegration from "../sparx/ItemService/Itemservice"
import ProductTileService from '@euf/client-service-product-tile/lib/service/product-tile/product-tile-service';
import ServiceContext from '@ecuf/common/lib/utils/ServiceContext';
import SiteVariableSupport from '@ecuf/common/lib/utils/SiteVariableSupport';

class MembershipError extends Error {
  public isMembershipError: boolean;
  constructor(message: string) {
    super(message);
    this.name = "MembershipError";
    this.isMembershipError = true;
  }
};

export default class MembershipService extends NephosService {
  constructor(_name: string, req: express.Request) {
    super( _name, req);
  }

  public getMember(req: any, response: any) {
    // @ts-ignore
    super._getJWT().then(token => {
      const userId = token.sub ? token.sub : '';
      this.getMembership(req, response, userId).then(data => {
        IrisLog.info("getMembershipSuccess", "getMembershipdata " + JSON.stringify(data));
        response.json(data);
      }).catch((error) => {
        if (error.statusCode == 401) {
          response.status(error.statusCode || 401);
          response.json(error.statusMessage || "UnAuthorised");
        }
        else {
          response.status(error.statusCode || 404)
        }
        IrisLog.error("Error in JWT - getMember", null, {
          headers: IrisLog.pickHeaders(req)
        })
      })
    }).catch(error => {

      IrisLog.error("Error while get user JWT", null, {
        headers: IrisLog.pickHeaders(req)
      });
      response.status(error.statusCode || 401);
      response.json(error.statusMessage || "Invalid SESSION");
    })
  }


  public geMemRecord(req: any, rewardsId: string, svc: any): {} {
    let queryUrl;
    let options: RequestPromiseOptions = {
      body: {
        "tenantId": "StaplesDotCom",
        "user": {
          "rewardsId": rewardsId

        }
      },
      qs: {
        "program": "PLUS"
      },
      headers: {}
    };

    if(AppConfig.get("getMembershipsAPISwitch").versionSwitchMode == true ){
      queryUrl = "/membership/StaplesDotCom/v2/getMemberships?grindType=CORE";

    }else{
      queryUrl = "/membership/getMemberships";
    }
    return svc.postService(null, null, queryUrl, options).then(data => {

      IrisLog.info("geMemRecordSuccess", "geMemRecorddata " + JSON.stringify(data));
      return this.processMembershipResponse(req, data);
    }).catch((error) => {
      IrisLog.error("Error in geMemRecord", null, {
        headers: IrisLog.pickHeaders(req)
      });
      return error;
    });
  }

  private getSbaMemRecord(req: any, masterAccountNumber: string, svc: any): {} {
    let queryUrl;
    let options: RequestPromiseOptions = {
      body: {
        "tenantId": "StaplesAdvantage",
        "user": {
          "masterAccountNumber": masterAccountNumber
        }
      },
      qs: {
        "program": "PLUS"
      },
      headers: {}
    };
    if(AppConfig.get("getMembershipsAPISwitch").versionSwitchMode == true ){
      queryUrl = "/membership/StaplesDotCom/v2/getMemberships?grindType=CORE";

    }else{
      queryUrl = "/membership/getMemberships";
    }
    return svc.postService(null, null, queryUrl, options).then(data => {
      IrisLog.info("geMemRecordSuccess", "geMemRecorddata " + JSON.stringify(data));
      return this.processMembershipResponse(req, data);
    }).catch((error) => {
      IrisLog.error("Error in getSbaMemRecord", null, {
        headers: IrisLog.pickHeaders(req)
      });
      return error;
    });
  }

  public getUserId(req: any, response: any): Promise<any> {
    return this._getJWT().then(token => {
      const userId = token.sub ? token.sub : '';
      IrisLog.info("getUserId", "getMembership = " + userId);
      return userId;
    }).catch((error) => {
      IrisLog.error("[getUserId]-Error while calling _getJWT", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      });
      if (error.statusCode == 401) {
        response.status(error.statusCode);
        return response.json(error.statusMessage || "UnAuthorised");
      }
      else {
         response.status(error.statusCode || 500);
         return response.json(error.statusMessage || "Error while calling _getJWT");

      }

    });
  }

  public getCSRId(req: any, response: any): Promise<any> {
    let csrUserId = '';
    return this._getJWT().then(token => {
      csrUserId = get(token, 'csrUserId', '');
        return csrUserId
    }).catch((error) => {
      IrisLog.error("[getCSRId]-Error while calling _getJWT", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      });
      return csrUserId;

    });
  }

  public getMasterAccountId(req: any, response: any): Promise<any> {
    return this._getJWT().then(token => {
      const masterAccountId = token.accountNumber ? token.accountNumber : '';
      IrisLog.error("masterAccountId from jwt is", null, {
        headers: IrisLog.pickHeaders(req)
      });
      return masterAccountId;
    }).catch((error) => {
      IrisLog.error("Empty Response from getMasterAccountId", null, {
        headers: IrisLog.pickHeaders(req)
      });
      if (error.statusCode == 401) {
        response.status(error.statusCode || 401);
        return response.json(error.statusMessage || "UnAuthorised");
      }
      else {
        return response.status(error.statusCode || 404);
      }
    });
  }


  public async getRewardsId(request: any, response: any, userId: string): Promise<any> {
    
    try {
      //GET REWARDS NUMBER FROM SESSIONIPA
      if (request.rewardsNumber) {
        const rewardsNo = Number(request.rewardsNumber);
        request.headers.rewardsNumber = rewardsNo;
        return rewardsNo;
      }

      //FALLBACK OPTION TO GET REWARDS NUMBER FROM GUS
      if (userId) {
        const rewardsNumber = await this.getRewardsIdFromGus(request, response, userId);
        return rewardsNumber;
      }

      return null;
    
    } catch (error) {
      IrisLog.error("REWARDS-NUMBER-NOTFOUND", error, {
        headers: IrisLog.pickHeaders(request),
      });
      return null;
    }
  }

  public getRewardsIdFromGus(req: any, response: any, userId: string): Promise<any> {


    if (userId != '') {
      let gusClient = new UserService();
      return gusClient.getUserInfo(userId, req.tenant, req).then(gusData => {
        IrisLog.info("gusSuccess", "gusdata " + JSON.stringify(gusData));
        if (gusData != null && typeof (gusData["customerNumber"]) != "undefined") {
          IrisLog.error("Rewrds no. getRewardsId is", null, {
            headers: IrisLog.pickHeaders(req)
          });
          return gusData["customerNumber"]
        } else {
          return null;
        }
      }).catch((error) => {

        IrisLog.error("Error in JWT - getRewardsId", error, {
          headers: IrisLog.pickHeaders(req)
        });
        return null;
      });
    }
  }


  public getMembership(req: any, response: any, userId: string): Promise<any> {
    let svc = new InternalService("gp-api-tierc-paid-program-service", req).context(req);

    if (userId != '') {
      let gusClient = new UserService();

      IrisLog.info("userIdInfo", "getMembership = " + userId);
      return gusClient.getUserInfo(userId, req.tenant, req).then(gusData => {

        IrisLog.info("customer number", "getMembership = " + gusData["customerNumber"]);
        if (gusData != null && typeof (gusData["customerNumber"]) != "undefined") {
          return this.geMemRecord(req, gusData["customerNumber"], svc);

        }
        else {
          return {};
        }

      }).catch((error) => {

        IrisLog.error("Error in JWT - getMembership", null, {
          headers: IrisLog.pickHeaders(req)
        });
        return null;
      });
    }
    else {
      if (req.headers.rnumber != undefined && req.header.rnumber != '') {
        return Promise.resolve(this.geMemRecord(req, req.headers.rnumber, svc));
      }
      else {
        return Promise.resolve(null);
      }
    }
  }


  public getSbaMembership(req: any, response: any, masterAccountId: string): Promise<any> {

    let svc = new InternalService("gp-api-tierc-paid-program-service", req).context(req);

    if (masterAccountId != '') {

      IrisLog.info("userIdInfo", "getSBAMembership = " + masterAccountId);
      this.getSbaMemRecord(req, masterAccountId, svc);
    } else {
      if (req.headers.rnumber != undefined && req.header.rnumber != '') {
        return Promise.resolve(this.getSbaMemRecord(req, req.headers.rnumber, svc));
      }
      else {
        return Promise.resolve(null);
      }
    }

  }


  private processMembershipResponse(req: any, membershipResponse: {}): any {
    let membershipObj = {};
    let customerTier: any;

    try {
      customerTier = decodeURIComponent(req.cookies.customerTier);
    } catch (error) {

      IrisLog.error("error while getting customer tier", null, {
        headers: IrisLog.pickHeaders(req)
      })
    }

    if (typeof (membershipResponse) == 'undefined' || membershipResponse == null || typeof (membershipResponse["memberships"]) == "undefined"
    || isEmpty(membershipResponse)) {
      if (typeof (customerTier) != 'undefined' && customerTier.indexOf("PR6") > -1) {
        membershipObj["activeIndicator"] = true;
        membershipObj["membershipSubscriptionType"] = "TRIAL";
      }
      else if (typeof (customerTier) != 'undefined' && customerTier.indexOf("PR7") > -1) {
        membershipObj["activeIndicator"] = true;
        membershipObj["membershipSubscriptionType"] = "PAID";
      }
    }
    else {
      if (typeof (membershipResponse["memberships"]) != 'undefined' && typeof (membershipResponse["memberships"][0]) != "undefined") {
        let tmmObj = membershipResponse["memberships"][0];
        membershipObj["status"] = tmmObj["status"];
        membershipObj["activeIndicator"] = tmmObj["activeIndicator"];
        membershipObj["membershipId"] = tmmObj["membershipId"];
        membershipObj["autoRenewIndicator"] = tmmObj["autoRenewIndicator"];
        membershipObj["createDate"] = tmmObj["createDate"];
        membershipObj["startDate"] = tmmObj["startDate"];
        membershipObj["memberSinceDate"] = tmmObj["memberSinceDate"];
        membershipObj["endDate"] = tmmObj["endDate"];
        membershipObj["membershipSubscriptionType"] = tmmObj["membershipSubscriptionType"];
      }
    }

    IrisLog.info("processMembershipResponseSuccess", "processMembershipResponsedata " + JSON.stringify(membershipObj));
    return membershipObj;
  }

  public updateSkuInfo(req: any, response: any, options: any): Promise<any> {
    let service = new InternalService("gp-api-tierb-global-membership", req).context(req);

    return service.postService(req, response, "/v1/membershipSkuInfo/updateMembershipSkuInfo", options).then(data => {
      IrisLog.info("updateSkuInfoSuccess", "updateSkuInfodata " + JSON.stringify(data));
      return data;
    }).catch((error) => {
      IrisLog.error("error while getting updateSkuInfo", null, {
        headers: IrisLog.pickHeaders(req)
      });
      return error;

    })
  }

  public getTermsConditions(req: any, response: any) {
    let memberType = "";
    if (req && req.sessionIPA && req.sessionIPA.membershipDetail && req.sessionIPA.membershipDetail.membershipProgram) {
      memberType = req.sessionIPA.membershipDetail.membershipProgram;
    }
    if (memberType) {
      if (memberType.toUpperCase() == "SELECT") {
        response.status(200);
        response.json({ "message": "SELECT" });
      } else if (memberType.toUpperCase() == "PREMIUM") {
        let message = "PREMIUM";
        if (req.sessionIPA.membershipDetail.eligibility) {
          let benefits = req.sessionIPA.membershipDetail.eligibility;
          benefits.forEach(element => {
            if (element.title.toUpperCase() == "PRICEMATCH" && element.value.toUpperCase() == "TRUE") {
              message = "PREMIUM PPP";
            }
          });
        }
        response.status(200);
        response.json({ "message": message });
      }
    } else {
      response.status(400);
      response.json({ "message": "Membership not found" });
    }
  }

  public getMemberShipContent(req: any, response: any, userId: string): Promise<any> {
    let service = new InternalService("gp-api-tierb-global-membership", req).context(req);
    let option;

    return this.getRewardsId(req, response, userId).then(rewardsNumber => {
      IrisLog.info("getMemberShipContent", 'rewrds Id is :->--->' + JSON.stringify(rewardsNumber));
      if (rewardsNumber) {
        let options: RequestPromiseOptions = {
          body: {
            "tenandId": "StaplesDotCom",
            "rewardsNumber": rewardsNumber,
            "grindType": req.query.grindType
          },
          headers: {}
        };
        option = options;
        IrisLog.info("getMemberShipContent", 'option from options is::-' + JSON.stringify(option));
        return service.postService(req, response, "/v2/StaplesDotCom/getMembershipContent", options)
      } else {
        throw new MembershipError('Rewards Id not found');
      }
    })
      .then(data => {
        IrisLog.info("getMemberShipContentSuccess", "getMemberShipContentdata " + JSON.stringify(data));
        // if (typeof (data) !== 'undefined' && data['statusCode'] == 504) {
        //   return service.postService(req, response, "/v2/StaplesDotCom/getMembershipContent", option)
        // }
        return data;
      }).catch((error) => {
        if (!error.isMembershipError) {
          IrisLog.error("error while getting getRewardsId", error, {
            headers: IrisLog.pickHeaders(req)
          });
        }
        return {
          error: error.message || error
        }
      })
  }

  public getCustomPickTileData(req: any, response: any, userId: string,retryCount:number): Promise<any> {
    const service = new InternalService("gp-api-tierc-paid-program-service", req).context(req);
    const fetchedData: { jwt?: any, options?: RequestPromiseOptions } = {};

    return this._getJWT().then(data => {
      const jwt:any = { ...data };
      fetchedData.jwt = jwt;
      if (jwt?.rwdId) {
        fetchedData.options = {
          qs: {
            rewardsId: jwt.rwdId,
            program: "PLUS"
          },
          headers: {}
        };
        return service.getService(req, response, "/memberships", fetchedData.options);
      } else {
        return Promise.reject('Rewards Id Unavailable');
      }
    }).then((data) => {
        if (data.errorResult) {
            return Promise.reject(data.errorResul);
        }

        IrisLog.info("getCustomPickSku List Data", "getCustomPickSku " + JSON.stringify(data));
        const skus = data.skus || [];
              let gusClient = new UserService();
      gusClient.getUserInfo(fetchedData.jwt.sub, fetchedData.jwt.tenant, req).then(gusData => console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$ userInfo", gusData));

        // if (skus.length > 0) {
        //     const inputs = { sparq: true };
        //     const user = {
        //         customerNumber: fetchedData.jwt.rwdId,
        //         fingerprint: req.cookies?.['kyd-fp-v1'] ?? '',
        //         emailHash: 
        //     }
        // }
          // Method to call otem service
          if(get(data, 'skus.length', 0) > 0){       
            const inputs = { sparq: true };
            const skus = data["skus"];
            const cookies = req.cookies;
            const user = {
              customerNumber: data["rewardsId"],
            //   fingerprint: cookies['kyd-fp-v1'] || '',
            //   emailHash: cookies["customerEmailAddress"] || '',
            //   directCustomerNumber: cookies.DirectCustomerNumber || '',
            //   requestId: cookies['s_vi'] || ''
            };
            const zipCode = cookies.zipcode || "01702";
            const suffixCodes = [ "RPLUS:PP" ];
            const cisResponse = { suffixCodes: "RPLUS:PP" };
            const siteVariables = SiteVariableSupport.buildSiteVariables(req, process.env.NODE_CONFIG_ENV);
            const serviceContext = new ServiceContext(siteVariables.tenant.fullName, '', siteVariables.hyphenatedLocale, siteVariables.channelId, siteVariables.siteId, zipCode, '', '', '', user, cisResponse);
           return ProductTileService.buildProductTileInput(serviceContext, skus, inputs, req).then((productTileResponse) => {
                IrisLog.info("custom pick skus- final item service response","ProductTileService.buildProductTileInput"+JSON.stringify(productTileResponse));
                return productTileResponse;
              }).catch(error => {
              // logging error
                IrisLog.error("[getCustomPickTileData] -Error fetching itemService for getcustom picskus ", error,{
                  headers: IrisLog.pickHeaders(req)
                });
                return error;
              })
          }else if(get(data, 'skus.length') == 0){     
        // return the empty list if the sku length is empty
            return [];
          } else{
            return data;
          }
        }).catch((error) => {
        IrisLog.error("error in getCustomPickTileData", error, {
          headers: IrisLog.pickHeaders(req)
        });
        return error;
    })
  }

  /* cancel membership API for Dotcom */
  public cancelMembershipAPI(req: any, response: any) {

    /*Get UserID from jwt*/
    /*Get Rewards Id and email from Gus services */
    /*call Membership tier B setvice*/
    return this.getUserId(req, response).then(userID => {
      return this.getUserInfo(req, response, userID).then(userInfo => {
        return this.cancelMembershipcall(req, response, userID, userInfo,1).then(data => {
          APIUtils.invalidateCIS(req);
          response.status(200);
          response.json(data)
        }).catch((error) => {
          IrisLog.error("[cancelMembershipAPI] Tier B call cancel membership -Staples Plus-error", error, {
            error: Util.clearError(error),
            headers: IrisLog.pickHeaders(req)
          });
          response.status(error.statusCode || 404);
          response.json(error.statusMessage || "Tier B call cancel membership -Staples Plus-error");
        });
      }).catch((error) => {
        IrisLog.error("[cancelMembershipAPI] RewardsID Not Found cancelMembership -Staples Plus-error", error, {
          error: Util.clearError(error),
          headers: IrisLog.pickHeaders(req)
        });
        response.status(error.statusCode || 404);
        response.json(error.statusMessage || "RewardsID Not Found");
      })
    }).catch((error) => {
      IrisLog.error("[cancelMembershipAPI] UserId Not Found cancelmembership -Staples Plus-error", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      });
      response.status(error.statusCode || 404);
      response.json(error.statusMessage || "UserId Not Found");
    })
  }

  public getUserInfo(req: any, response: any, userId: string): Promise<any> {

    IrisLog.info("getUserInfo", "User ID from getRewardNo func-----------------------" + JSON.stringify(userId));

      if(userId!=''){
          let gusClient = new UserService();
          return gusClient.getUserInfo(userId, req.tenant, req).then(gusData => {
            if(gusData != null && (typeof (gusData["customerNumber"]) != "undefined") &&
              (typeof (gusData["contact"]) != "undefined") && (typeof gusData["contact"].email != "undefined")){
                let userInfo;
                    userInfo={
                        "rewardsNumber":gusData["customerNumber"],
                        "email":gusData["contact"].email?gusData["contact"].email:""
                    };
              return userInfo;
            }else {
              return Promise.reject('[getUserInfo]UserInfo Id not found while calling cancel Membership')
            }
          }).catch((error) => {
            IrisLog.error("[cancelMembershipcall] cancelMembershipAPI -Staples Plus-error",error,{
              error: Util.clearError(error),
              headers: IrisLog.pickHeaders(req)
            });
            response.status(error.statusCode || 404);
            response.json(error.statusMessage || " [getUserInfo] Not Found");
          });
      } 
  }

  public cancelMembershipcall(req: any, response: any, userID: any, userInfo: any,retryCount:number): Promise<any> {
    let service = new InternalService("gp-api-tierb-global-membership", req).context(req);
    let options: RequestPromiseOptions = {
      body: {
        "tenandId": "StaplesDotCom",
        "userId": userID,
        "rewardsNumber": userInfo.rewardsNumber,
        "Email": userInfo.email,
        "processRefund": true,
        "fullRefund": true,
        "reasonCode": req.body.reason == 'Other' ? req.body.other : req.body.reason,
        "comments": req.body.addFeedback,
        "Channel": "ONLINE",
      },

      headers: {}
    };
    let uri = AppConfig.get("cancelMembershipStaplesPlus").version + AppConfig.get("cancelMembershipStaplesPlus").endpoint;
    return service.postService(req, response, uri, options).then(data => {
      if (typeof (data) !== 'undefined' && data['statusCode'] == 504) {
        IrisLog.error("[cancelMembershipcall]-Timeout cancelMembership call", null, {
          headers: IrisLog.pickHeaders(req)
      });
        if(retryCount ==3){
          response.status(504);
          response.json(data)
        }
       
        retryCount=retryCount+1;
        return service.postService(req, response, "/v1/csr/cancelMembership", options)
      }else if(data && data["error"] && data["error"].erroritems && data["error"].erroritems.length>0 ){
          IrisLog.error("[cancelMembershipcall]-Error while cancelMembership call",null,{
            headers: IrisLog.pickHeaders(req)
          });
          response.status(500);
          response.json(data);
          return;
        }else{
          response.status(200);
          response.json(data);
          return;
        }
    }).catch((error) => {
      IrisLog.error("[cancelMembershipcall] cancelMembershipAPI -Staples Plus-error", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      });

      return error;
    });
  }

  /* cancel membership API for Dotcom */


  /* multi field mutate API */

  public updateMultiFieldMutate(req: any, res: any, memInfo: any): Promise<any> {
    let service = new InternalService("gp-api-tierc-paid-program-service", req).context(req);
    let options: RequestPromiseOptions = {
      body: {
        "documentName": memInfo.membershipId,  //the value of this field is membership id of the membership record
        "nodePathValueMap": {
          "Membership.owner": {
            "masterAccountId": memInfo.owner.masterAccountId,
            "userId": req.query.userId,
            "shipToId": req.query.shipToId
          }
        }
      },
      headers: {}
    };
    if (typeof(memInfo) != 'undefined') {
      return Promise.resolve(service.postService(req, res, "/v1/multiFieldMutate", options)).then(data => {
        IrisLog.info("getRewardNoSuccess", "getRewardNodata " + JSON.stringify(data));
        if (typeof (data) !== 'undefined' && data['statusCode'] == 504) {
          return service.getService(req, res, "/memberships", { headers: options.headers })
        }
        return data;
      }).catch((error) => {
        IrisLog.error("error in updateMultiFieldMutate", null, {
          headers: IrisLog.pickHeaders(req)
        });
        return error;
      })
    }
    else {
      return Promise.reject("Error in updatemultifield mutate")
    }
  }

  public getEligibleCategories(req: any, res: any): Promise<any> {

    const apiEndpoint = "/membership/cashback/eligibleCategories";
    let svc = new InternalService("gp-api-tierc-paid-program-service", req).context(req);

    const options: RequestPromiseOptions = {
      headers: {
        "Content-Type": "application/json"
      }
    };
    let output = svc.getService(req, res, apiEndpoint, options);
    let categoryResp={};
    let error = {};
    return output.then(result => {       
      IrisLog.info("Cashback categories","Fetched categories"+result);  
      if (typeof (result) !== 'undefined'){
        categoryResp["success"]=true;
        categoryResp["data"]=result;
      }else{
        categoryResp["success"]=false;
        error["code"]="";
        error["description"]="No response from Tier C api";
        categoryResp["data"]=error;
      } 
      return res.json(categoryResp);
    }).catch(error => {
      IrisLog.error("error while fetching eleigible categories", error, {
        headers: IrisLog.pickHeaders(req)
      });
      categoryResp["success"]=false;
      error["code"]=error.statusCode;
      error["description"]=error.statusMessage ;
      categoryResp["data"]=error;
      return res.json(categoryResp);
    });
  }

}

