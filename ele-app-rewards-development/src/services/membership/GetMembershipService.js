import { NephosService, IrisLog } from "iris-node-common";
import UserService from "../gus/UserServices";
import isEmpty from "lodash/isEmpty";
import { Util } from "@euf/cc-base/dist/api/util";

export default class MembershipService extends NephosService {
  constructor(_name, req) {
    super(_name, req);
    this.req = req;
  }

  /* *********************************************
   * FTECH REWARDS NUMBER FROM GUS SERVICES
   * ********************************************* */
  getRewardNumber = (req, response, userId) => {
    IrisLog.info(
      "getRewardNumber",
      "User ID from getRewardNumber func-----------------------" +
      JSON.stringify(userId)
    );

    if (!isEmpty(userId)) {
      let GUSUserService = new UserService();

      IrisLog.info("getRewardNumber", "userID = " + userId);

      return GUSUserService.getUserInfo(userId, req.tenant, req)
        .then((userData) => {
          IrisLog.info(
            "getRewardNumber",
            "rewardNumber = " + userData["customerNumber"]
          );

          if (userData && typeof userData["customerNumber"] !== "undefined") {
            if (req.headers && req.headers.rewardsNumber === undefined) {
              req.headers.rewardsNumber = Number(userData["customerNumber"]);
            }

            return userData["customerNumber"];
          }
          return null;
        })
        .catch((error) => {
          IrisLog.error("error in jwt - getRewardNo", error, {
            headers: IrisLog.pickHeaders(req),
          });
          return null;
        });
    }
  }

  getUserId = (req, response) => {
    return this._getJWT()
      .then((token) => {
        const userId = token.sub ? token.sub : "";
        IrisLog.info("getUserId", "getMembership = " + userId);
        return userId;
      })
      .catch((error) => {
        IrisLog.error("[getUserId]-Error while calling _getJWT", error, {
          error: Util.clearError(error),
          headers: IrisLog.pickHeaders(req),
        });
        if (error.statusCode == 401) {
          response.status(error.statusCode);
          return response.json(error.statusMessage || "UnAuthorised");
        } else {
          response.status(error.statusCode || 500);
          return response.json(
            error.statusMessage || "Error while calling _getJWT"
          );
        }
      });
  };

  getRewardsNumberFromSession = async (request, response) => {

    try {

      if (this.req.rewardsNumber && this.req.rewardsNumber !== undefined) {
        if (parseInt(this.req.rewardsNumber, 10)) {
          console.log(`=========================> traceId ${ this.req.headers['x-b3-traceid']} Rewardnumber FromReqOvj`, this.req.rewardsNumber);
          IrisLog.info(`ELE-PROJECT-LOYALTY-REWARDS-NUMBER`, 'SessionIPA contain rewardsnumber Req', {
            headers: IrisLog.pickHeaders(this.req)
          });

          this.req.headers['rewardsNumber'] = parseInt(this.req.rewardsNumber, 10);
          // request.headers['rewardsNumber'] = parseInt(request.rewardsNumber, 10);
 
          IrisLog.info(`ELE-PROJECT-LOYALTY-REWARDS-NUMBER`, 'After RewardsNumber set', {
            headers: IrisLog.pickHeaders(this.req)
          });
          return parseInt(this.req.rewardsNumber, 10);
        }
      }

      //FALLBACK OPTION TO GET REWARDS NUMBER FROM GUS
      let rewardsNumber = null;
      const userID = await this.getUserId(request, response);
      if (userID) {
        rewardsNumber = await this.getRewardNumber(request, response, userID);
        console.log(`=========================> traceId ${ this.req.headers['x-b3-traceid']} Rewardnumber from getUserId`, rewardsNumber);
        this.req.headers['rewardsNumber'] = parseInt(rewardsNumber, 10);
        this.req.rewardsNumber = rewardsNumber;
        // request.headers['rewardsNumber'] = parseInt(rewardsNumber, 10);
        return rewardsNumber;
      }

      return rewardsNumber;

    } catch (error) {
      IrisLog.error("REWARDS-NUMBER-NOTFOUND", error, {
        headers: IrisLog.pickHeaders(request),
      });
      return null;
    }
  }
}
