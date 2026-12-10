import { express, IrisLog, AppConfig } from "iris-node-common";
import MembershipService from '../../../services/membership/GetMembershipService';
import AESCryptoEncryption from '../../../services/common/AESCryptoEncryption';
import get from 'lodash/get';
import { isLoggedInRequest } from "iris-node-common/build/app/common/utilities/identity";

/* ******************************************
 * SET CANARY HEADER
 * ****************************************** */
const setCanaryHeader = (request) => {
  request.headers["x-stpl-canary"] = get(request.headers, "x-stpl-canary", false);
}

/* *******************************************
 * VALIDATE USER AUTHORISATION
 * ******************************************* */
const validateUserAuthorisation = (request, response) => {
  if (!isLoggedInRequest(request) || typeof request.sub === "undefined" || request.sub === "") {
    const error = {
      message: "User is not authorised to access",
      code: 401,
      refreshPage401: true
    };
    response.status(error.code);
    response.json(error);

    IrisLog.info(
      "UnAuthorized",
      "ELE-APP-REWARDS: baseRouter:validateUserAuthorisation() - User is not authorised to access"
    );
  }
};

/* *******************************************
 * VALIDATE AUTHENTICATION TOKEN
 * ******************************************* */
const validateAuthToken = (request, response) => {
  if (typeof request.authToken === "undefined" || request.authToken === "") {
    const error = {
      message: "Auth Token is invalid",
      code: 401,
    };
    response.status(error.code);
    response.json(error);
    IrisLog.info(
      "UnAuthorized",
      "ELE-APP-REWARDS: baseRouter:validateAuthToken() - Auth Token is invalid"
    );
  }
};

/* *******************************************
 * VALIDATE USER HAS REWARDS NUMBER
 * ******************************************* */
const validateRewardsNumber = (request, response, next) => {

  const membershipService = new MembershipService('', request).context(request);
  membershipService
    .getRewardsNumberFromSession(request, response)
    .then((rewardsNumber) => {
      if (rewardsNumber === null || rewardsNumber === undefined) {
        const error = {
          message: "Reward Number not found",
          code: 500,
        };
        IrisLog.info(
          "Reward Number not found",
          "ELE-APP-REWARDS: baseRouter:validateRewardsNumber() - Reward Number not found"
        );
        response.status(error.code);
        response.json(error);
     
      } else {
        next();
      }
    });
}

const isDecryptSuccess = (res, rewardsNumber) => {
  try {
    if(rewardsNumber !== '' && rewardsNumber !== null && rewardsNumber !== undefined) {
      return AESCryptoEncryption.decrypt(rewardsNumber);
    }
    return undefined;
  } catch (err) {
    const error = {
      message: "Reward Number is not valid",
      code: 500,
    };
    res.status(error.code);
    res.json(error);
  }
  
}

const baseRouter = () => {
  const router = express.Router({ mergeParams: true });

  router.all("/*", (req, res, next) => {
    //NO ENCRYPTION/DECRYPTION OF REWARDS NUMBERS FOR SUBPROGRA/ENROLL
    if (req.originalUrl !== '/rewards/common/api/subprogram/createAccountAndEnroll' && req.originalUrl !== '/rewards/common/api/subprogram/enrollsubprogram') {
      //Decrypt Rewards Number
      if (req.body.rewardsNumber !== undefined) {
        req.body.rewardsNumber = isDecryptSuccess(res, req.body.rewardsNumber);
      }

      if (req.body.masterRewardsNumber !== undefined) {
        req.body.masterRewardsNumber = isDecryptSuccess(res, req.body.masterRewardsNumber);
      }

      if (req.body.masterAccountNumber !== undefined) {
        req.body.masterAccountNumber = isDecryptSuccess(res, req.body.masterAccountNumber);
        req.body.subAccountNumber = isDecryptSuccess(res, req.body.subAccountNumber);
      }
    }

    const arrPublicAPIList = AppConfig.get("applicationConfig:api:publicAPIList"); 
    if (arrPublicAPIList.indexOf(req.originalUrl) === -1) {
      setCanaryHeader(req);
      validateUserAuthorisation(req, res);
      validateAuthToken(req, res);
      validateRewardsNumber(req, res, next);
    } else {
      next();
    }
  });

  return router;
};

export { baseRouter };