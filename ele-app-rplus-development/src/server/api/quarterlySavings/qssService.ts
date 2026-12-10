import { express, NephosService, AppConfig } from "iris-node-common"
import InternalService from "../internalService";
import { RequestPromiseOptions } from "request-promise-native";

import isEmpty from "lodash/isEmpty";
import get from "lodash/get";
import includes from "lodash/includes";
import {IrisLog} from 'iris-node-common';
import {Util} from '@euf/cc-base';

export default class MembershipService extends NephosService {
  constructor(_name: string, req?: express.Request) {
    super(AppConfig.get("sba").qss.service, req );
  }

  private getPermissions(userData, permissionKey, permission) {
    if (userData) {
      let userPermissions = get(userData, "sessionIPA.permissionDetail", {});
      if (!isEmpty(userPermissions) && !isEmpty(userPermissions[permissionKey])) {
        return includes(userPermissions[permissionKey], permission)
      }
    }
    return false;
  }

  public getQSS(req: any, response: any) {
    var type =  "";
    var master="";
    let hasReportsPermission = this.getPermissions(req,"userPermission",AppConfig.get("sba").qss.showReportsCode);

    if(req && req.sessionIPA && req.sessionIPA.membershipDetail && req.sessionIPA.membershipDetail.membershipProgram){
      type = req.sessionIPA.membershipDetail.membershipProgram;
      IrisLog.info("qssInfo","Membership Type from SessionIPA = "+type);
    }

    if(type && ((type.toUpperCase() == "PREMIUM") || (type.toUpperCase() == "SELECT"))){

      if(req.accountNumber && req.division){
        master = this.padMasterId(req.accountNumber,req.division);
      }
      this.getQSSDocument(req, response, master, 1, type).then(data => {
        if(hasReportsPermission && (typeof(data)!=='undefined') && (typeof(data['membershipQuarterlyStatement'])!=='undefined')){
          data['membershipQuarterlyStatement']['showReports'] = hasReportsPermission;
        }
        IrisLog.info("qssSuccess","qssdata "+JSON.stringify(data));
        response.status(200);
        response.json(data);
      }).catch(error => {
        IrisLog.error("QSSError",error,{
          error: Util.clearError(error),
          headers: IrisLog.pickHeaders(req)
        });
        response.status(504);
        response.json(this.getErrorJson("error", type));
      });
    }else{
      IrisLog.error("QSSError",null,{
        error: "Not a valid Membertype"+ type,
        headers: IrisLog.pickHeaders(req)
      });
      response.status(400);
      response.json(this.getErrorJson("Not a valid Membertype", type));
    }
  }


  private padMasterId(masterId: any, div: any) {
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

  private getErrorJson(message, type) {
    var link = "";
    if (type && type.toUpperCase() == "PREMIUM") {
      link = AppConfig.get("sba").qss.premiumBenefitsLink;
    } else if (type && type.toUpperCase() == "SELECT") {
      link = AppConfig.get("sba").qss.selectBenefitsLink;
    }
    var response = {
      "message": message,
      "membershipType": type || "",
      "viewAllBenefitslink": link
    };
    return response;
  }

  private getQSSDocument(req: any, response: any, master: String, retryCount: any, type: String) {
    let service = new InternalService(AppConfig.get("sba").qss.service, req).context(req);
    let options: RequestPromiseOptions = {
      body: {
        "tenantId": "StaplesAdvantage",
        "masterAccountNumber": master,
        "membershipVariationContracts": []
      },
      headers: {}
    };

    var memberType = "";
    let hasReportsPermission = this.getPermissions(req,"userPermission",AppConfig.get("sba").qss.showReportsCode);

    if(type) {
      if(type.toUpperCase() == "PREMIUM") {
        memberType = "PREMIUM";
      } else if(type.toUpperCase() == "SELECT") {
        memberType = "SELECT";
      }
    }
    if(req.query.year && req.query.quarter) {
      options.body["statementId"] = master + "::" + memberType + "::" + req.query.year + "::QS::" + (req.query.quarter).toUpperCase();
    }

    let uri = AppConfig.get("sba").qss.version+AppConfig.get("sba").qss.endpoint;
    return service.postService(req, response, uri, options).then(data => {
      IrisLog.debug("Data from QSS",JSON.stringify(data),{
        headers:  IrisLog.pickHeaders(req)
      });
      if(typeof(data)!=='undefined' && data['statusCode'] == 504) {
        if(retryCount == 3) {
          response.status(504);
          response.json(this.getErrorJson("timeout", memberType));
        }
        return this.getQSSDocument(req, response, master, retryCount + 1, type);
      }else {
        if( typeof(data)=='undefined') {
          IrisLog.error("Tierb returned empty response",null,{

            headers: IrisLog.pickHeaders(req)
          });
          response.status(404);
          if(memberType == "") {
            response.json(this.getErrorJson("Empty Response from QSS", null));
          } else {
            response.json(this.getErrorJson("Empty Response from QSS", memberType));
          }
          return;
        }else if(data && data["error"] && data["error"].erroritems && data["error"].erroritems.length>0 ){
          IrisLog.error("membership record not found",null,{
            headers: IrisLog.pickHeaders(req)
          });
          response.status(404);
          response.json(data);
          return;
        }
        else if (data && !data['statementId']){
          IrisLog.error("No statement available",null,{
            headers: IrisLog.pickHeaders(req)
          });
          response.status(200);
          response.json(data);
          /* if(memberType == "") {
             response.json(this.getErrorJson("No statement available", null));
           } else {
             response.json(this.getErrorJson("No statement available", memberType));
           }*/
          return;
        }else{
          if(hasReportsPermission && (typeof(data)!=='undefined') && (typeof(data['membershipQuarterlyStatement'])!=='undefined')){
            data['membershipQuarterlyStatement']['showReports'] = hasReportsPermission;
          }
          response.status(200);
          response.json(data);
          return;
        }
      }
    }).catch((error) => {
      var memberType =  "";
      if(req && req.sessionIPA && req.sessionIPA.membershipDetail && req.sessionIPA.membershipDetail.membershipProgram){
        memberType = req.sessionIPA.membershipDetail.membershipProgram;
      }
      IrisLog.error("QSSError in QSSDocument",error,{
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      });
      response.status(500);
      response.json(this.getErrorJson("error", memberType));
    })
  }
}
