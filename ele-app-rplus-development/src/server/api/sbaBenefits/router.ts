import MembershipBenefitsService from "./benefitsService"
import CancelSBAMembershipService from "./cancelSBAMembershipService"
import MembershipService from "../gms/membershipService";
import serviceTiers from '../serviceTiers';
import isEmpty from "lodash/isEmpty";
import map from "lodash/map";
import { IrisLog } from 'iris-node-common';
import { Util } from '@euf/cc-base';
import Validators from "../validators";
import { IAPIResultsFailure, IAPIResultsSuccess } from '../interfaces/iAPIResults';
import APIUtils from '../apiUtils';
import { baseRouter } from "../baseApi/BaseRouter";
let router = baseRouter();

/** Look up Active users for Pre/Sel Account */
router.get('/premiumSelect/activeUsers', (req, res, next) => {
  let tenantId = req["tenantId"];
  let mem = new MembershipService(serviceTiers.paidPgmService, req).context(req);
  let benefits = new MembershipBenefitsService(serviceTiers.paidPgmService, req).context(req);

  mem.getMasterAccountId(req, res).then(masterAccountId => {

    return benefits.getSbaUsersInfo(masterAccountId, tenantId, req, res)
  }).then(data => {
    IrisLog.info("updateSbaUserInfo", "updateSbaUserInfo " + JSON.stringify(data));
    if (data && typeof (data["totalElements"]) !== 'undefined') {
      let activeUsers = {
        "userCount": ""
      };
      activeUsers["userCount"] = data["totalElements"];
      return res.json(activeUsers)
    }
    else {
      let message = { message: 'No available users to display' };
      res.json(message)
    }
  })
    .catch(error => {
      res.status(error.statusCode || 404);
      res.json(error.statusMessage || 'Not Found');
      IrisLog.error('Error in get multiFieldmutateContent', null, {
        headers: IrisLog.pickHeaders(req)
      })
    });
});

/** Look up Active ShipTos for Pre/Sel Account */
router.get('/premiumSelect/activeShipTos', (req, res, next) => {
  let tenantId = req["tenantId"];
  let mem = new MembershipService(serviceTiers.gpAccountsvc, req).context(req);
  let benefits = new MembershipBenefitsService(serviceTiers.gpAccountsvc, req).context(req);

  mem.getMasterAccountId(req, res).then(masterAccountId => {
    return benefits.getShipToInfo(masterAccountId, tenantId, req, res)
  }).then(data => {
    IrisLog.info("activeShipTos", "activeShipTosInfo " + JSON.stringify(data));
    IrisLog.info("/premiumSelect/activeShipTos", "activeShipTos Data results::::::::::::::::::" + JSON.stringify(data.results));
    if (data && typeof (data.results)) {

      let activeShipTos = map(data["results"], activeShipTos => {
        return {
          "billTo": activeShipTos.billTo,
          "shipTo": activeShipTos.shipTo,
          "shipToName": activeShipTos.shipToName,
        }
      });
      return res.json(activeShipTos)
    }
    else {

      let message = { message: 'No available ShipTos to display' };
      res.json(message)
    }
  })
    .catch(error => {
      res.status(error.statusCode || 404);
      res.json(error.statusMessage || 'Not Found');
      IrisLog.error('Error in Active ShipTo', null, {
        headers: IrisLog.pickHeaders(req)
      })
    })
});

/* Calling getOwnerData API   */
router.get('/getOwnerData', (req, res, next) => {
  let benefitService = new MembershipBenefitsService(serviceTiers.paidPgmService, req).context(req);
  let grindType = "ALL";
  benefitService.getOwnerInfo(grindType, req, res).then(data => {
    res.json(data);
    IrisLog.info("getOwnerInfoSuccess", "getOwnerData " + JSON.stringify(data));
  })
});

/* Calling SBA Workwins API   */
router.get('/getMembershipWorkwins', (req, res, next) => {

  let benefitService = new MembershipBenefitsService(serviceTiers.gmsTierBservice, req).context(req);

  benefitService.getMembershipWorkwinsInfo(req, res).then(data => {
    res.json(data);
    IrisLog.info("getMembershipWorkwinsSuccess", "getMembershipWorkwinsData " + JSON.stringify(data));
  })
});

router.post('/getMembershipContent', (req, res) => {
  let idNumber;
  let memBen = new MembershipBenefitsService(serviceTiers.gmsTierBservice, req).context(req);
  let mem = new MembershipService(serviceTiers.paidPgmService, req).context(req);

  /* Calling the methods for dotcom and SBA based on membershiId */
  if (req.body && req.body.membershiId && req.body.membershiId != '') {
    return memBen.getMembershipContentDetails(req, res, null).then(data => {
      IrisLog.info("[getMembershipContent -router]- success getMembershipContentDetails", JSON.stringify(data));
      return res.json(data)
    }).catch(error => {
      res.status(error.statusCode || 404);
      res.json(error.statusMessage || 'Not found');
      IrisLog.error("[getMembershipContent -router]- Error while calling getMembershipContentDetails ", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      })
    })
  } else if (req["tenantId"] == 'StaplesDotCom') {
    mem.getUserId(req, res).then(userId => {
      idNumber = userId;
      return memBen.getMembershipContentDetails(req, res, idNumber).then(data => {
        IrisLog.info("[getMembershipContent -router]- success while calling getMembershipContentDetails", JSON.stringify(data));
        return res.json(data)
      }).catch(error => {
        res.status(error.statusCode || 404);
        res.json(error.statusMessage || 'Not found');
        IrisLog.error("[getMembershipContent -router]- Error getMembershipContentDetails ", error, {
          error: Util.clearError(error),
          headers: IrisLog.pickHeaders(req)
        })
      })
    }).catch(error => {
      res.status(error.statusCode || 404);
      res.json(error.statusMessage || 'UserId Not found');
      IrisLog.error("[getMembershipContent -router]- Error calling getUserId ", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      })
    })
  }
  else {
    /* SBA getMembershipContentDetails call */
    /* Calling methods for forming 16 digit master Acc. Id */

    let masterAccId;
    mem.getMasterAccountId(req, res).then(masterAccIdRes => {
      masterAccId = masterAccIdRes;
      return masterAccId;
    }).then(() => {
      return memBen.getDivision(req, res);
    }).then(division => {
      return division;
    }).then((division) => {
      if (masterAccId && division) {
        return memBen.padMasterId(masterAccId, division);
      }
    }).then((idNumberRes) => {
      return memBen.getMembershipContentDetails(req, res, idNumberRes)
        .then(data => {
          IrisLog.info("[getMembershipContent -router]- etMembershipContentDetails success", JSON.stringify(data));
          return res.json(data)
        })
        .catch(err => {
          res.status(err.statusCode || 404);
          res.json(err.statusMessage || 'Not found');
          IrisLog.error("error in getMembershipContent when membership is for SBA", null, {
            headers: IrisLog.pickHeaders(req)
          })
        })
    })
      .catch(error => {
        res.status(error.statusCode || 404);
        res.json(error.statusMessage || 'Full Master account Id Not found');
        IrisLog.error("[getMembershipContent -router]- Error while getting full master Account ID", error, {
          error: Util.clearError(error),
          headers: IrisLog.pickHeaders(req)
        })
      })
  }
});

/* update Owner shipToId */
router.post('/updateOwnerShipToId', (req: any, response) => {

  let shipToId = req.query.shipToId;
  let membershipId = req.query.membershipId;
  if (typeof (membershipId) == 'undefined' || typeof (shipToId) == 'undefined' || membershipId == null || shipToId == null) {
    IrisLog.info("updateOwnerShipToId", "Bad request");
    let error = { message: "Bad request" };
    response.status(404);
    response.json(error);
  } else {
    let benefitService = new MembershipBenefitsService(serviceTiers.paidPgmService, req).context(req);
    benefitService.updateShipToId(membershipId, shipToId, req, response).then(data => {
      response.json(data);
      IrisLog.info("updateShipToIdSuccess", "updateShipToId " + JSON.stringify(data));
    }).catch(err => {
      response.status(err.statusCode || 404);
      response.json(err.statusMessage || 'Failed to update ShipToId');
      IrisLog.error("error in updating OwnerShipToId", err, {
        headers: IrisLog.pickHeaders(req)
      })
    })
  }
});

/* update Owner userId */
router.post('/updateOwnerUserId', (req: any, response) => {

  let userId = req.query.userId;
  let membershipId = req.query.membershipId;

  IrisLog.info("updateOwnerUserId", "UserId to be updated" + JSON.stringify(userId));
  IrisLog.info("updateOwnerUserId", "membershipId to be updated" + JSON.stringify(membershipId));

  if (typeof (membershipId) == 'undefined' || typeof (userId) == 'undefined' || membershipId == null || userId == null) {
    IrisLog.info("updateOwnerUserId => ", "Bad request");
    let error = { message: "Bad request" };
    response.status(404);
    response.json(error);
  } else {
    let benefitService = new MembershipBenefitsService(serviceTiers.paidPgmService, req).context(req);
    benefitService.updateUserId(membershipId, userId, req, response).then(data => {
      response.json(data);
      IrisLog.info("updateOwnerUserId Success", "updateOwnerUserId " + JSON.stringify(data));
    }).catch(err => {
      response.status(err.statusCode || 404);
      response.json(err.statusMessage || 'Failed to update userId');
      IrisLog.error("error in updating OwnerUserId", err, {
        headers: IrisLog.pickHeaders(req)
      })
    })
  }
});

// router.get('/benefits/sku', (req, response) => {
//   IrisLog.info("benefitsSku", "Fetching sba benefits sku details");

//   let benefits = new MembershipBenefitsService(serviceTiers.paidPgmService, req).context(req);
//   return benefits.getSbaBenefitsSkuInfo(req, response).then(data => {
//     IrisLog.info("getSbaBenefitsSkuInfoSuccess", "getSbaBenefitsSkuInfo " + JSON.stringify(data));
//     return response.json(data);
//   }).catch(err => {
//     response.status(err.statusCode || 404);
//     response.json(err.statusMessage || 'Failed to fetch sku details');
//     IrisLog.error("error in fetching sku details", err, {
//       headers: IrisLog.pickHeaders(req)
//     })
//   })
// });

router.post('/updateAutoRenew', (req: any, response) => {

  let autoRenewFlag = req.query.autoRenewFlag;
  let membershipId = req.query.membershipId;
  IrisLog.info("autoRenew Fileds", "autoRenewFlag =" + autoRenewFlag + "membershipId " + membershipId);
  if (typeof (membershipId) == 'undefined' || typeof (autoRenewFlag) == 'undefined' || membershipId == null || autoRenewFlag == null) {

    let error = { message: "Bad request" };
    response.status(400);
    response.json(error);
  } else {
    let benefitService = new MembershipBenefitsService(serviceTiers.paidPgmService, req).context(req);
    benefitService.updateAutoRenew(membershipId, autoRenewFlag, req, response).then(data => {
      response.json(data);
      IrisLog.info("updatedAutoRenewFlagSuccess", "updatedAutoRenewFlagSuccess " + JSON.stringify(data));
    }).catch(err => {
      response.status(err.statusCode || 404);
      response.json(err.statusMessage || 'Failed to update autoRenew');
      IrisLog.error("error in updating autoRenew", err, {
        headers: IrisLog.pickHeaders(req)
      })
    })
  }
});

/* ********************************
   * UPDATE OWNER DETAILS
   * ******************************** */
router.post('/updateOwnerDetails', (request: any, response: any) => {

  let apiUtils = new APIUtils();
  let validators = new Validators();
  const shipToId = request.query.shipToId;
  const membershipId = request.query.membershipId;
  const userId = request.query.userId;

  /* ----------------
   * VALIDATE
   *  - SESSION COOKIE
   *  - MEMBERSHIP ID
   *  - SHIPTO ID
   *  -user Id
   * --------------- */

  let isValidMembershipID: IAPIResultsFailure = validators.validateMembershipID(membershipId);
  if (isValidMembershipID.failure) {
    response.status(isValidMembershipID.errorCode);
    response.json(isValidMembershipID);
    return response;
  }

  let isValidShipToID: IAPIResultsFailure = validators.validateShipToID(shipToId);
  if (isValidShipToID.failure) {
    response.status(isValidShipToID.errorCode);
    response.json(isValidShipToID);
    return response;
  }

  let isValidUserID: IAPIResultsFailure = validators.validateUserID(userId);
  if (isValidUserID.failure) {
    response.status(isValidUserID.errorCode);
    response.json(isValidUserID);
    return response;
  }

  let benefitService = new MembershipBenefitsService(serviceTiers.paidPgmService, request).context(request);
  IrisLog.info('UPDATE OWNER INPUT', `UPDATE OWNER DETAILS INPUTS: userId = ${userId} shipToId = ${shipToId} membershipId = ${membershipId}`);

  benefitService
    .updateOwnerDetails(membershipId,
      userId,
      shipToId,
      request,
      response)

    .then(result => {
      IrisLog.info('Update Owner Details from Router', `Update Owner Details From Router: ${JSON.stringify(result)}`);

      if (!isEmpty(result) && isEmpty(result.statusCode)) {
        let iApiResultsSuccess: IAPIResultsSuccess = apiUtils.loadResultObjectSuccess(result);
        response.status(200);
        response.json(iApiResultsSuccess);
      } else {
        IrisLog.info('Custom Error: Update Owner Details From Router', `Custom Error: Update Owner Details From Router: ${JSON.stringify(result)}`);
        throw result;
      }
    })
    .catch(error => {
      let iApiResultsFailure: IAPIResultsFailure = apiUtils.loadResultObjectFailure(error);

      IrisLog.error('Error: Update Owner Details From Router', error, {
        headers: IrisLog.pickHeaders(request)
      });
      IrisLog.info('Error: Update Owner Details From Router', `Error: Update Owner Details From Router: ${error}`);
      response.status(iApiResultsFailure.errorCode);
      response.json(iApiResultsFailure);
    });
});

  /* ----------------
   * VALIDATE
   * CANCEL MEMBERSHIP REFUND API FOR STAPLESADVANTAGE
   * --------------- */
router.post('/cancelMembershipSBA', async(req, response, next) => {
  const cancelMembership = new CancelSBAMembershipService(serviceTiers.gmsTierBservice, req).context(req);
  const result = await cancelMembership.cancelSBAMembership(req, response)
  response.status(result.errorCode ? result.errorCode : 200);
  response.json(result);
});

module.exports = router;
