import { IrisLog } from 'iris-node-common';
import serviceTiers from '../serviceTiers';
import MembershipLoyaltyService from "./loyaltyService";
import express = require('express');
import Validators from "../validators";
import { IAPIResultsFailure, IAPIResultsSuccess } from '../interfaces/iAPIResults';
import APIUtils from '../apiUtils';
import isEmpty from "lodash/isEmpty";
const channelType="ONLINE";
let validators = new Validators();

import {baseRouter} from "../baseApi/BaseRouter";
let router = baseRouter();
/* createOrUpdate CategoryPreference document */
router.post('/createOrUpdateCategoryPref', (req, response) => {

  if (req.body && typeof (req.body.membershipId) === 'undefined' || req.body.membershipId == null) {
    IrisLog.info("createOrUpdateCategoryPref => ", "Bad request");
    let error = { message: "Bad request" };
    response.status(404)
    response.json(error);
  } else {
    const tenant = req["tenantId"];
    if(validators.validateEmailAddress(req.cookies.customerEmailAddress)){
      req.body.customerEmailAddress=req.cookies.customerEmailAddress;
    }
    req.body.editedChannel=channelType;
    let loyaltyService = new MembershipLoyaltyService(serviceTiers.gmsTierBservice, req).context(req)
    loyaltyService.createOrUpdateCategoryPreferences(req.body.membershipId, tenant, req, response).then(data => {
      response.json(data);
      IrisLog.info("createOrUpdateCategoryPref Success", "createOrUpdateCategoryPref Success" + JSON.stringify(data));
    }).catch(err => {
      response.status(err.statusCode || 404)
      response.json(err.statusMessage || 'Failed to update Category Preference document')
      IrisLog.error("error in creating/updating Category Preference", err, {
        headers: IrisLog.pickHeaders(req)
      })
    })
  }

});

/* *******************************
 * GET USER SELECTED CATEGORY
 * *******************************/

router.get('/getUserSelectedCategory', (request: any, response: any) => {

  let apiUtils = new APIUtils();

  const membershipId = request.query.membershipId;
  /* ----------------
   * VALIDATE
   *  - SESSION COOKIE
   *  - MEMBERSHIP ID
   * --------------- */
  let isValidMembershipID: IAPIResultsFailure = validators.validateMembershipID(membershipId);
  if (isValidMembershipID.failure) {
    response.status(isValidMembershipID.errorCode);
    response.json(isValidMembershipID);
    return response;
  }

  let loyaltyService = new MembershipLoyaltyService(serviceTiers.paidPgmService, request).context(request);
  IrisLog.info('GET USER SELECTED CATEGORY', `GET USER SELECTED CATEGORY INPUTS: membershipId = ${membershipId}`);

  loyaltyService
    .getSelectedCategoryPreference(membershipId,
      request,
      response)
    .then(result => {
      IrisLog.info('Router: GET USER SELECTED CATEGORY', `GET USER SELECTED CATEGORY From Router: ${JSON.stringify(result)}`);
      if (!isEmpty(result) && isEmpty(result.statusCode)) {
        let iApiResultsSuccess: IAPIResultsSuccess = apiUtils.loadResultObjectSuccess(result);
        response.status(200);
        response.json(iApiResultsSuccess);
      } else {
        IrisLog.info('Custom Error: GET USER SELECTED CATEGORY', `Custom Error: GET USER SELECTED CATEGORY From Router: ${JSON.stringify(result)}`);
        throw result;
      }
    })
    .catch((error: any) => {
      let iApiResultsFailure: IAPIResultsFailure = apiUtils.loadResultObjectFailure(error);
      IrisLog.error('Error: GET USER SELECTED CATEGORY From Router', error, {
        headers: IrisLog.pickHeaders(request)
      });
      IrisLog.info('Error: GET USER SELECTED CATEGORY From Router', `Error: GET USER SELECTED CATEGORY From Router: ${error}`);
      response.status(iApiResultsFailure.errorCode);
      response.json(iApiResultsFailure);
    });
});

module.exports = router;
