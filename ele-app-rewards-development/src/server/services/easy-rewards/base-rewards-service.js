import { NephosService, IrisLog } from 'iris-node-common';
import UserService from '@euf/client-service-identity/lib/service/user-service';

const BASE_REWARDS_CODE = 'BASE_REWARDS_SERVICE';

export default class BaseRewardsService extends NephosService {
    constructor(_name, routerRequest) {
        super(_name, routerRequest);
        this.logHeaders = IrisLog.pickHeaders(routerRequest);
    }

    withRewardsNumber(requestCallback) {
        return super._getJWT()
            .then((jwt) => {
                const rewardsNumber = jwt?.rwdId || this._req.rewardsNumber || this._req.headers.rewardsNumber;

                if (!rewardsNumber) {
                    this.logWarn(BASE_REWARDS_CODE, 'No rewards number found in request or JWT. Retrieving from user service', { jwt });
                    return this._getRewardsNumberFromUserService(jwt?.sub, requestCallback);
                }
                return requestCallback(rewardsNumber);
            })
            .catch((error) => {
                const rewardsNumber = this._req.rewardsNumber || this._req.rewardsnumber || this._req.headers.rewardsNumber || this._req.headers.rewardsnumber;

                if (rewardsNumber) {
                    this.logError(BASE_REWARDS_CODE, 'Failed to fetch JWT for rewards service; using rewards number from request', { rewardsNumber, error });
                    return requestCallback(rewardsNumber);
                }
                this.logError(BASE_REWARDS_CODE, 'Failed to fetch JWT for rewards service', error);
                throw error;
            });
    }

    _getRewardsNumberFromUserService = (userId, requestCallback) => (
        new UserService('gp-api-tierc-user', this._req)
            .getUserById(userId)
            .then((user) => {
                const rewardsNumber = user?.customerNumber;
                if (!rewardsNumber) {
                    this.logWarn(BASE_REWARDS_CODE, 'No rewards number found for user', { userId });
                } else {
                    this.logInfo(BASE_REWARDS_CODE, 'Retrieved rewards number from user service', { userId, rewardsNumber });
                }
                return requestCallback(rewardsNumber);
            })
            .catch((error) => {
                this.logError(BASE_REWARDS_CODE, 'Failed to fetch rewards number from user service', error, { userId });
                throw error;
            })
    );

    _log(logFunction, code, message, additionalData = {}) {
        logFunction(code, message, { headers: { ...this.logHeaders }, ...additionalData });
    }

    logInfo(code, message, additionalData = {},) {
        this._log(IrisLog.info, code, message, additionalData);
    }

    logWarn(code, message, additionalData = {},) {
        this._log(IrisLog.warn, code, message, additionalData);
    }

    logError(code, message, error, additionalData = {}) {
        this._log(IrisLog.error, code, message, { error: error, ...additionalData });
    }
}
