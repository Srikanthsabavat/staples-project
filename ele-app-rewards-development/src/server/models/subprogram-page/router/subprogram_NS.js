import { baseRouter } from "../../base-router/base-router";
import { IrisLog } from "iris-node-common";
import { Util } from '@euf/cc-base/dist/api/util';
import GetProfileInfoServicesByEmailID from "../../../../services/rewards/GetProfileInfoServicesByEmailID";
import TierBService from "../../../services/loyalty/tierbService";

const router = baseRouter();

router.post("/getProfileInfoByEmailID", (request, response) => {
  const ProfileInfoByEmailId = new GetProfileInfoServicesByEmailID(request).context(request);

  return ProfileInfoByEmailId
    .getProfileInfoByEmailId(request)
    .then((result) => {
      IrisLog.info('[Subprogram: GETPROFILEINFOBYEMAILID]-', `Success: GETPROFILEINFOBYEMAILID From Router: ${JSON.stringify(result)}`);
      response.status(result.code === 500 ? 500 : 200);
      response.json(result);
    })
    .catch((error) => {
      IrisLog.info('[Subprogram: GETPROFILEINFOBYEMAILID]-', `Failure: GETPROFILEINFOBYEMAILID From Router: ${error}`);
      return error;
    })
    .finally(() => {
      request = null;
      response = null;
    });
});

router.post("/enrollsubprogram", (request, response) => {
  const enrollPromise = new TierBService(request).context(request).groupDiscountEnroll();

  enrollPromise
    .then((result) => {
      IrisLog.info('[Subprogram: ENROLLSUBPROGRAM]-', `Success: ENROLLSUBPROGRAM From Router: ${JSON.stringify(result)}`);
      response.status(result.code === 500 ? 500 : 200);
      response.json(result);
    })
    .catch((error) => {
      IrisLog.info('[Subprogram: ENROLLSUBPROGRAM]-', `Failure: ENROLLSUBPROGRAM From Router: ${error}`);
      return error;
    })
    .finally(() => {
      request = null;
      response = null;
    });
});

router.post("/createAccountAndEnroll", (request, response) => {
  const createPromise =  new TierBService(request).context(request).groupDiscountEnroll()
    

  createPromise
    .then((result) => {
      IrisLog.info('[Subprogram: createAccountAndEnroll]-', `Success: createAccountAndEnroll From Router: traceID: ${request["headers"]["x-b3-traceid"]} ${JSON.stringify(result)}`);
      response.status(result.rewardsNumber !== null ? 200 : 500);
      response.json(result);
    })
    .catch((error) => {
      IrisLog.error('[Error: Subprogram: createAccountAndEnroll: ENROLLSUBPROGRAM-] while creating rewards account', error, {
        error: Util.clearError(error),
        headers: IrisLog.pickHeaders(request)
      });
      return error;
    });
});


module.exports = router;
