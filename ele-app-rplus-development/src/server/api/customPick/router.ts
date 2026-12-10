import { RequestPromiseOptions } from "request-promise-native";
import CustomPickService from "./customPickService"
import MembershipService from "../gms/membershipService";
import InternalService from "../internalService";
import serviceTiers from '../serviceTiers';
import { IrisLog, LogLevel } from 'iris-node-common';
import { Util } from '@euf/cc-base';
import APIUtils from "../apiUtils";
import {baseRouter} from "../baseApi/BaseRouter";
let router = baseRouter();

router.post('/searchSkus', (req, res) => {

    let customPickService = new CustomPickService(req).context(req);

    /* Calling the method searchSkus to get filtered skus Information */

    return customPickService.searchSkus(req, res).then(searchRes => {
        IrisLog.info("[searchSkus -router]-", `success while calling searchSkus and its response: ${JSON.stringify(searchRes)}`);
        IrisLog.log(LogLevel.INFO, "[searchSkus -router]-", `DOTCOM CUSTOMPICK API SUCCESS - x-b3-traceid: ${APIUtils.traceID(req)}`, {});

        return res.json(searchRes)
    }).catch(error => {
        res.status(error.statusCode || 404);
        res.json(error.statusMessage || 'Not found');
        IrisLog.error("[searchSkus -router]- Error while calling searchSkus ", error, {
            error: Util.clearError(error),
            'x-b3-traceid': APIUtils.traceID(req),
            headers: IrisLog.pickHeaders(req)
        })
    })
});


router.get('/retrieveCustomPickSkus', (req, response) => {
    let customPickService = new CustomPickService(req).context(req);
    let mem = new MembershipService(serviceTiers.paidPgmService, req).context(req);
    let apiUtils = new APIUtils();
    mem.getUserId(req, response).then(userId => {
      IrisLog.info("getUserId", "userId is:::-->--->-->--> " + JSON.stringify(userId));
      return userId;
    }).then(userId => {
      mem.getCSRId(req, response).then(csrUserId => {
        return customPickService.getSkuInfo(userId, csrUserId, req, response, apiUtils.getHeaderOptions(req))
        .then(data => {
          return response.json(data);
      })
    })
    }).catch(error => {
      IrisLog.error("[retrieveCustomPickSkus]-Error in retrieveCustomPickSkus", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      });
      response.status(error.statusCode || 500);
      response.json(error.statusMessage || "Issue with while retriving Custom picks")
    })
});
  


/* create or update CustomPicks */
router.post('/updateCustomPickSku', (request: any, response: any) => {
  let mem = new MembershipService(serviceTiers.gmsTierBservice, request).context(request);
  let tiercService = new InternalService("gp-api-tierc-paid-program-service", request).context(request);
  let customPickService = new CustomPickService(request).context(request);
  let membershipRespObj: any;
  let rewardsId: string;
  let membershipId: string;

  const convertToSkuInfo = (slot) => {
    const { skuNo, editReason, isSuggestedSku, editedDate, lastModifiedOn = null } = slot;
    const productDetails = slot.productDetails || {};
    const { rMemberPrice, basePrice } = productDetails;
    const memberPrice = typeof rMemberPrice === 'string' ? Number(rMemberPrice.replace('$', '')) : rMemberPrice;
    const regularPrice = typeof basePrice === 'string' ? Number(basePrice.replace('$', '')) : basePrice;
    const skuDesc = productDetails.productTitle;
    const skuImage = productDetails.productImage;
    const skuLink = productDetails.productLink;

    return { editReason, isSuggestedSku, memberPrice, regularPrice, skuDesc, skuImage, skuLink, skuNo, editedDate, lastModifiedOn };
  };

  mem.getUserId(request, response).then(userId => {
    IrisLog.info("getUserId", "userId is:::-->--->-->--> " + JSON.stringify(userId));
    return userId;
  }).then(userId => {
    return mem.getRewardsId(request, response, userId);
  }).then(_rewardsId => {
    rewardsId = _rewardsId;
    IrisLog.info("getRewardsId", 'rewards Id is :->--->' + JSON.stringify(rewardsId));
    return mem.geMemRecord(request, rewardsId, tiercService);
  }).then(membershipResp => {
    membershipRespObj = membershipResp;
    membershipId = membershipResp["membershipId"]
    const { tenantId } = request;
    const { suffixCode, memberEmailAddress, memberZipcode, lastUpdatedOn, skuModificationBaseDate, slot1, slot2, slot3, slot4, slot5 } = request.body;
    const options: RequestPromiseOptions = {
      body: {
        tenantId,
        rewardsId,
        membershipId,
        suffixCode,
        memberEmailAddress,
        memberZipcode,
        lastUpdatedOn,
        skuModificationBaseDate,
        slot1: convertToSkuInfo(slot1),
        slot2: convertToSkuInfo(slot2),
        slot3: convertToSkuInfo(slot3),
        slot4: convertToSkuInfo(slot4),
        slot5: convertToSkuInfo(slot5)
      },

      headers: {
        'Content-Type': 'application/json'
      }
    };
    IrisLog.info("updateCustomPickSku", "updateCustomPickSku Request body =====> " + JSON.stringify(options));

    mem.getCSRId(request, response).then(csrUserId => {
      return Promise.resolve(customPickService.updateSkuInfo(request, response, options, membershipRespObj, csrUserId))
      .then(data => {
        return response.json(data);
    })
    
  })
  }).catch((error) => {
    response.status(error.statusCode || 404);
    response.json(error.statusMessage || "Not Found");
    IrisLog.error("Error in updateCustomPickSku", error, {
      headers: IrisLog.pickHeaders(request)
    })
  })
});

module.exports = router;
