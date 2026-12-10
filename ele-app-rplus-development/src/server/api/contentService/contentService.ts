import { express, IrisStoreId, NephosService, AppConfig, jwt, IrisContextToken, NephosJWTPayload } from "iris-node-common"
import InternalService from "../internalService";
import { RequestPromiseOptions } from "request-promise-native";
import { Promise } from "es6-promise";

import {IrisLog} from 'iris-node-common';
import serviceTiers from '../serviceTiers';


export default class ContentService extends NephosService{

    _serviceName = serviceTiers.contentService;

    constructor(_name: string, req?: express.Request, _session?: string){
        super(_name, req, _session );
    }

    private _getContentDocument(req: any, res: any, master: String, retryCount: any, userSessionCookie: any){
        let queryUrl = null;
        if(AppConfig.get("contentService").loadFromHippo) {
            queryUrl = `/v1/ecommcontent/${req.body.storeId}/${req.body.locale}/${req.body.contentId}`;
        } else {
            queryUrl = "/v1/"+req.body.storeId+"/"+req.body.locale+"/content/"+req.body.contentId+"?preview="+AppConfig.get("sba").previewMode;
        }
        
        IrisLog.info("queryUrl for content service call","getContentDocument = "+queryUrl);
        IrisLog.info("serviceName for content service call","getContentDocument serviceName = "+this._serviceName);
        let service = new InternalService(this._serviceName, req).context(req);
        let output=service.getService(null,null,queryUrl,null);
        return output.then(result => {
           
           IrisLog.info("qConveyor fetch successful for:","getContentDocument = "+queryUrl);
           IrisLog.info("template fetch successful for:","getContentDocument Response : "+ JSON.stringify(result));
           return result;
        }).catch(error =>{
           
            IrisLog.error("Error fetching conveyor info. queryUrl: "+queryUrl, error,{
                headers: IrisLog.pickHeaders(req)
              })
            return error;
        });
    }
    private _getMemberType(req){
         let memberType ="";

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
       
        IrisLog.info("[ContentService] Content memberType","_getMemberType = "+memberType);
        

         return memberType;
    }

    public getContent(req: any, res: any, userSessionCookie: any){
          this._getContentDocument(req, res, null, 1, userSessionCookie).then(data => {
              let memberType = this._getMemberType(req);
               if(memberType && data){
                   data.consortiumType = memberType
                }
                res.status(200);
                res.json(data);
            }).catch((error) => {
                
                IrisLog.error("getContent error in Conveyor service ", error,{
                    headers: IrisLog.pickHeaders(req)
                  })
                res.status(error.statusCode || 500)
                res.json(error.statusMessage || "Content Service Error");
            })

    }
}
