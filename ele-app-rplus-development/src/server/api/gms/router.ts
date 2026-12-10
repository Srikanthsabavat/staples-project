import MembershipService from "./membershipService"
import { RequestPromiseOptions } from "request-promise-native";
import { IrisLog } from 'iris-node-common';
import { Util } from '@euf/cc-base';
import serviceTiers from '../serviceTiers';
import { baseRouter } from "../baseApi/BaseRouter";

const express = require('express');


let router = baseRouter();

/* Calling Multimutate API   */
router.post('/updateSbaUserInfo/multiMutate', (req, res, next) => {
  let mem = new MembershipService(serviceTiers.paidPgmService, req).context(req);
  mem.getMasterAccountId(req, res).then(masterAccountId => {
    return masterAccountId
  }).then(masterAccountId => {
    return mem.getSbaMembership(req, res, masterAccountId)
  }).then(memRes => {
    return mem.updateMultiFieldMutate(req, res, memRes)
  }).then(data => {
    IrisLog.info("updateSbaUserInfo", "updateSbaUserInfo " + JSON.stringify(data));
    return res.json(data);
  })
    .catch(error => {
      res.status(error.statusCode || 404);
      res.json(error.statusMessage || 'Not Found in multimutate********');
      IrisLog.error('Error in get multiFieldmutateContent', null, {
        headers: IrisLog.pickHeaders(req)
      })
    })
});

router.get('/membership', (req, response) => {
  // @ts-ignore
  let mem = new MembershipService(serviceTiers.paidPgmService, req).context(req);
  mem.getMember(req, response);
});

router.get('/membershipTerms', (req, response, next) => {
  let mem = new MembershipService(serviceTiers.paidPgmService, req).context(req);
  mem.getTermsConditions(req, response);

});

router.post('/updateCustomPicks', (req, response, next) => {
  let mem = new MembershipService(serviceTiers.gmsTierBservice, req).context(req);
  let options: RequestPromiseOptions = {
    body: req.body,
    headers: req.headers
  };
  mem.updateSkuInfo(req, response, options).then(data => {
    response.json(data);
    IrisLog.info("updateSkuInfoSuccess", "updateSkuInfodata " + JSON.stringify(data));
  }).catch((error) => {
    response.status(error.statusCode || 404);
    response.json(error.statusMessage || "Not Found");
    IrisLog.error("Error in updateCustomPicks", null, {
      headers: IrisLog.pickHeaders(req)
    })
  })
});

router.get('/getMembershipContent', (req, response) => {
  let paidMem = new MembershipService(serviceTiers.paidPgmService, req).context(req);
  let mem = new MembershipService(serviceTiers.gmsTierBservice, req).context(req);
  paidMem.getUserId(req, response).then(userId => {
    return mem.getMemberShipContent(req, response, userId)
  }).then(data => {
    response.json(data);
  })
    .catch(error => {
      IrisLog.error("Error in getMembershipContent", error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(req)
      })
      response.status(500);
      response.json(error.message);
    })
});

router.get('/getCustomPickTileData', (req, response) => {
  let mem = new MembershipService(serviceTiers.paidPgmService, req).context(req);
  mem.getUserId(req, response).then(userId => {
    return userId;
  }).then(userId => {
    return mem.getCustomPickTileData(req, response, userId, 1)
  }).then(data => {
    IrisLog.info("getCustomPickSkuSuccess", "getCustomPickSkudata " + JSON.stringify(data));
    return response.json(data);
  }).catch(error => {
    IrisLog.error("[getCustomPickTileData]-Error in getCustomPickSku", error, {
      error: Util.clearError(error),
      headers: IrisLog.pickHeaders(req)
    });
    response.status(error.statusCode || 404);
    response.json(error.statusMessage || "Not Found")
  })
});

/* cancel membership API for Dotcom */
router.post('/cancelMembership', (req, response, next) => {
  let memberService = new MembershipService(serviceTiers.paidPgmService, req).context(req);
  memberService.cancelMembershipAPI(req, response);
});

router.get('/cashback/categories', (req, response) => {
  IrisLog.info("cashBackCategories", "Fetching all cashback categories");
  let memSvc = new MembershipService(serviceTiers.paidPgmService, req).context(req);
  return memSvc.getEligibleCategories(req, response).then(data => {
    IrisLog.info("getEligibleCategoriesSuccess", "getEligibleCategories " + JSON.stringify(data));
    return response.json(data);
  }).catch(err => {
    response.status(err.statusCode || 404);
    response.json(err.statusMessage || 'Failed to fetch cashback category details');
    IrisLog.error("error in fetching cashback category details", err, {
      headers: IrisLog.pickHeaders(req)
    })
  })
});
/* cancel membership API for Dotcom */

module.exports = router;
