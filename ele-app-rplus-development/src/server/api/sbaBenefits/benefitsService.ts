import { express, NephosService, AppConfig } from "iris-node-common"
import serviceTiers from '../serviceTiers';
import InternalService from "../internalService";
import MembershipService from "../gms/membershipService";
import { RequestPromiseOptions } from "request-promise-native";
import { Promise } from "es6-promise/auto";
import { IrisLog } from 'iris-node-common';
//import itemServiceIntegration from "../sparx/ItemService/Itemservice"
import isEmpty from "lodash/isEmpty";
import APIUtils from '../apiUtils';
import { dateDifference, getTermEndDate, changeDateToDMY } from '../../utils/dateFormat';
import { Util } from '@euf/cc-base';

export default class MembershipBenefitsService extends NephosService {
  constructor(_name: string, req: express.Request) {
    super('gp-api-tierc-paid-program-service', req);
  }

  public getSbaUsersInfo(masterAccNumber: string, tenant: any, req: any, res: any): Promise<any> {
    let service = new InternalService("gp-api-tierc-user", req).context(req);

    return this.getDivision(req, res).then(division => {
      let options: RequestPromiseOptions = {
        headers: {
          "X-DB": "MYSQL"
        }
      };
      let output = service.getService(req, res, "/v2/" + tenant + "/user?locale=en-US&accountNumber=" + masterAccNumber + "&division=" + division + "&size=20&page=0&userType=AMN,SUP,ASC&active=true", options);
      return output.then(result => {
        return result;
      }).catch(error => {
        IrisLog.error("error while getting User Information ", error, {
          headers: IrisLog.pickHeaders(req)
        })
        return error;
      });
    })
  }

  public getShipToInfo(masterAccNumber: string, tenant: any, req: any, res: any): Promise<any> {
    let service = new InternalService("gp-account-svc", req).context(req);
    return this.getDivision(req, res).then(division => {
      let output = service.getService(null, null, "/v1/" + tenant + "/search/" + "account?count=100" + "&account=" + masterAccNumber + "&division=" + division + "&accountStatus=ACT&billToStatus=ACT&shipToStatus=ACT&level=UNKNOWN", null);
      return output.then(result => {
        return result;
      }).catch(error => {
        IrisLog.error("error while getting Shipto Information ", error, {
          headers: IrisLog.pickHeaders(req)
        })
        return error;
      });
    })
  }

  public getDivision(req: any, response: any): Promise<any> {
    return this._getJWT().then(token => {
      const division = token.division ? token.division : '';
      IrisLog.info("getDivision", "division from jwt is " + JSON.stringify(division));
      return division;
    }).catch((error) => {
      IrisLog.error("Empty Response", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      })
      if (error.statusCode == 401) {
        response.status(error.statusCode || 401)
        return response.json(error.statusMessage || "UnAuthorised");
      }
      else {
        return response.status(error.statusCode || 404)
      }
    });
  }

  public padMasterId(masterId: any, div: any) {
    var masterIdLen = 15;
    if (div.toUpperCase() === "DC" || div.toUpperCase() === "LA") {
      masterIdLen = 14;
    }
    var derivedVal = masterId + AppConfig.get("sba").companyCode + div;
    var derivedLen = masterIdLen - derivedVal.length;
    var padding = "";
    for (var i = 0; i <= derivedLen; i++) {
      padding = "0" + padding;
    }
    padding = padding + derivedVal;
    return String(padding);
  }

  public invokeMembershipContent(req: any, res: any, idNumber: any, retryCount: number): Promise<any> {
    let service = new InternalService("gp-api-tierb-global-membership", req).context(req);
    let options;
    /* Forming the request body for getMembership content API for dotcom and SBA */
    let option: RequestPromiseOptions = {
      body: {
        "rewardsNumber": req.tenantId == 'StaplesDotCom' ? idNumber : "",
        "masterAccountNumber": req.tenantId == 'StaplesDotCom' ? '' : idNumber,
        "tenandId": req.tenantId,
        "grindType": "ALL",
        //  "membershipType": "PLUS",
        //  "orderSavingsValue": "1234",
        "startDate": req.body.fromDate,
        "endDate": req.body.toDate
      },
      headers: {}
    };

    options = option
    return service.postService(req, res, "/v3/" + req.tenantId + "/getMembershipContent", option)
      .then(data => {

        IrisLog.info("[invokeMembershipContent]-success getMembershipContent call ", "getGlobalMembershipData" + JSON.stringify(data))

        if (typeof (data) !== 'undefined' && data['statusCode'] == 504) {
          IrisLog.error("[invokeMembershipContent]-Timeout getMembershipContent call", null, {
            headers: IrisLog.pickHeaders(idNumber)
          })
          if (retryCount == 3) {
            res.status(504)
            res.json(data)
          }
          retryCount = retryCount + 1;
          return service.postService(req, res, "/v3/" + req.tenantId + "/getMembershipContent", options)

        }
        else if (data && data["error"] && data["error"].erroritems && data["error"].erroritems.length > 0) {
          IrisLog.error("[invokeMembershipContent]-Error while getMembershipContent call", null, {
            headers: IrisLog.pickHeaders(req)
          })
          res.status(500);
          res.json(data);
          return;
        }
        else {
          if (req && req.tenantId && req.tenantId == 'StaplesAdvantage') {
            let memberType = this.getMemberType(req);
            if (memberType) {
              data["consortiumType"] = memberType;
            }
            /* *******************************
             * IsRenewalDate Less Than TodayDate
             * Applicable only for HIDDEN USER
             * CSR PUNCHOUT
             * ******************************* */
            if (data && data['membership']) {
              const renewalDate = getTermEndDate(data['membership'].currentTermEndDate)[0];
              data['membership'].isRenewalDatePast = dateDifference(new Date(), renewalDate);
            }
          }
          res.status(200)
          res.json(data);
          return;
        }
      })
      .catch(error => {
        IrisLog.error("[invokeMembershipContent]-Error while calling getMembershipContent call ", error, {
          error: Util.clearError(error),
          headers: IrisLog.pickHeaders(idNumber)
        })
        return error;
      })
  }

  public getMembershipContentDetails(req: any, res: any, idNumber: any): Promise<any> {
    let mem = new MembershipService(serviceTiers.paidPgmService, req).context(req);
    if (req.tenantId == 'StaplesDotCom') {
      /* Get Rewards ID and call invokeMembershipContent to make TierB call */
      return mem.getRewardsId(req, res, idNumber).then(rewardsId => {
        return this.invokeMembershipContent(req, res, rewardsId, 1);
      })
        .catch(error => {
          IrisLog.error("[getMembershipContentDetails]- Error while calling getRewardsId", error, {
            error: Util.clearError(error),
            headers: IrisLog.pickHeaders(req)
          })
          return error;
        })
    }
    else {
      /* Invoking membership content method to fetch the response for SBA */
      return this.invokeMembershipContent(req, res, idNumber, 1);
    }
  }

  public getOwnerInfo(grindType: string, req: any, res: any): Promise<any> {

    let masterAccNumber = "";

    if (typeof (req) !== 'undefined' && req.sessionIPA) {
      IrisLog.info("getOwnerInfo", "Request object in Node req.sessionIPA =  " + JSON.stringify(req.sessionIPA));
    } else {
      IrisLog.info("getOwnerInfo", "Null Session IPA");
    }

    if (req && req.sessionIPA && req.sessionIPA.membershipDetail && req.sessionIPA.membershipDetail.masterAccountId) {
      let tenant = req["tenantId"];
      masterAccNumber = req.sessionIPA.membershipDetail.masterAccountId;
      IrisLog.info("ownerInfo", "Masteracct Id from SessionIPA = " + JSON.stringify(masterAccNumber));
      let options: RequestPromiseOptions = {
        headers: {
          "Content-Type": "application/json"
        }
      };
      let service = new InternalService("gp-api-tierb-global-membership", req).context(req);
      let output = service.getService(req, res, "/v1/" + tenant + "/ownerData" + "?masterAccountId=" + masterAccNumber + "&grindType=" + grindType, options);
      return output.then(result => {
        IrisLog.info("getOwnerInfo", "Owner info response => " + JSON.stringify(result));
        return result;
      }).catch(error => {
        IrisLog.error("error while getting Owner Information ", error, {
          headers: IrisLog.pickHeaders(req)
        })
        return error;
      });
    } else {
      IrisLog.info("getOwnerInfo", "Null masterAccountId from SessionIPA");
      return Promise.reject("Error in getOwnerInfo call");
    }
  }

  public getMembershipWorkwinsInfo(req: any, res: any): Promise<any> {
    let masterAccNumber
    if (req && typeof (req) !== 'undefined' && req.sessionIPA && req.sessionIPA.membershipDetail && req.sessionIPA.membershipDetail.masterAccountId) {
      masterAccNumber = req.sessionIPA.membershipDetail.masterAccountId;
      const toDate = changeDateToDMY(new Date()),
        fromDate = changeDateToDMY(new Date(new Date().setFullYear(new Date().getFullYear() - 1)));
      IrisLog.info("getMembershipWorkwinsInfo", "Masteracct Id from SessionIPA = " + masterAccNumber);
      const url = `/v3/StaplesAdvantage/workWins?masterAccountId=${masterAccNumber}&fromDate=${fromDate}&toDate=${toDate}`;
      let service = new InternalService("gp-api-tierb-global-membership", req).context(req);
      const options: RequestPromiseOptions = {
        headers: {
          'Content-Type': 'application/json'
        },
      };
      let output = service.getService(req, res, url, options);
      return output.then(result => {
        return result;
      }).catch(error => {
        IrisLog.error("getMembershipWorkwinsInfo- error while getting Workwin Information ", error, {
          headers: IrisLog.pickHeaders(req)
        })
        return error;
      });
    } else {
      return Promise.reject("Error in getMembershipWorkwinsInfo call");
    }
  }

  public getMemberType(req: any) {
    let memberType = "";
    if (req && req.sessionIPA && req.sessionIPA.membershipDetail && req.sessionIPA.membershipDetail.membershipProgram) {
      if (req.sessionIPA.membershipDetail.membershipProgram.toUpperCase() == "SELECT") {
        memberType = "SELECT";
      } else if (req.sessionIPA.membershipDetail.membershipProgram.toUpperCase() == "PREMIUM") {
        memberType = "PREMIUM";
        if (req.sessionIPA.membershipDetail.eligibility) {
          let benefits = req.sessionIPA.membershipDetail.eligibility;
          benefits.forEach(element => {
            if (element.title.toUpperCase() == "PRICEMATCH" && element.value.toUpperCase() == "TRUE") {
              memberType = "PREMIUM PPP";
            }
          });
        }
      }
    }
    return memberType;
  }

  public updateShipToId(membershipId: string, shipToId: string, req: any, res: any): Promise<any> {

    let svc = new InternalService("gp-api-tierc-paid-program-service", req).context(req);
    let options: RequestPromiseOptions = {
      headers: {
        "Content-Type": "application/json"
      }
    };
    let output = svc.putService(req, res, "/membership/" + membershipId + "/updateShiptoId?shipToId=" + shipToId, options);
    return output.then(result => {
      return result;
    }).catch(error => {
      IrisLog.error("error while updating shipTo Information ", error, {
        headers: IrisLog.pickHeaders(req)
      })
      return error;
    });
  }

  public updateAutoRenew(membershipId: string, autoRenew: boolean, req: any, res: any): Promise<any> {
    let svc = new InternalService("gp-api-tierc-paid-program-service", req).context(req);

    let options: RequestPromiseOptions = {
      headers: {
        "Content-Type": "application/json"
      }
    };
    let output = svc.putService(req, res, "/membership/" + membershipId + "/updateAutoRenew?autoRenewIndicator=" + autoRenew, options);
    return output.then(result => {
      return result;
    }).catch(error => {
      IrisLog.error("error while updating autoRenew Information ", error, {
        headers: IrisLog.pickHeaders(req)
      })
      return error;
    });
  }

  public updateUserId(membershipId: string, userId: string, req: any, res: any): Promise<any> {
    let svc = new InternalService("gp-api-tierc-paid-program-service", req).context(req);

    let options: RequestPromiseOptions = {
      headers: {
        "Content-Type": "application/json"
      }
    };
    let output = svc.putService(req, res, "/membership/" + membershipId + "/updateUserId?userId=" + userId, options);
    return output.then(result => {
      return result;
    }).catch(error => {
      IrisLog.error("error while updating userid Information ", error, {
        headers: IrisLog.pickHeaders(req)
      })
      return error;
    });
  }

  /* ********************************
   * UPDATE OWNER DETAILS
   * ******************************** */
  public updateOwnerDetails(membershipId: string, userId: string, shipToId: string, request: any, response: any): Promise<any> {

    let apiUtils = new APIUtils();
    const TIERC_PAID_PROGRAM = apiUtils.getServiceName().TIER_C_PAID_PROGRAM;
    const headerOptions = apiUtils.getHeaderOptions(request);
    const updateOwnerDetailsURL = `/membership/${membershipId}/owner?userId=${userId}&shipToId=${shipToId}`;
    let service = new InternalService(TIERC_PAID_PROGRAM, request).context(request);

    return service
      .putService(request,
        response,
        updateOwnerDetailsURL,
        headerOptions)

      .then(result => {
        if (!isEmpty(result) && isEmpty(result.statusCode)) {
          IrisLog.info('Update Owner Details', `Update Owner Details: ${JSON.stringify(result)}`);
          return result;
        } else {
          IrisLog.info('Custom Error - Update Owner Details. Result is empty or undefined', `Custom Error - Update Owner Details: ${JSON.stringify(result)}`);
          throw result;
        }
      }).catch((error) => {
        IrisLog.error('Error while updating owner details Information', error, {
          headers: IrisLog.pickHeaders(request)
        });
        IrisLog.info('Error while updating owner details Information', `Error - Update Owner Details: ${JSON.stringify(error)}`);
        return error;
      });
  }
}

