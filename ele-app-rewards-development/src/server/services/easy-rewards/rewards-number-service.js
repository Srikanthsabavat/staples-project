import { IrisLog } from 'iris-node-common';
import UserService from '@euf/client-service-identity/lib/service/user-service';

const LOG_CODE = 'REWARDS_NUMBER_SERVICE';

export default class RewardsNumberService extends UserService {
    constructor(routerRequest) {
        super('gp-api-tierc-user', routerRequest);
    }

    getRewardsNumber = () => {
        const rewardsNumber = this._req.rewardsNumber || this._req.headers.rewardsNumber;

        if (rewardsNumber) {
            IrisLog.info(LOG_CODE, 'Retrieved rewards number from request', { rewardsNumber });
            return Promise.resolve(rewardsNumber);
        }

        return super._getJWT()
            .then((jwt) => {
                const rewardsNumber = jwt?.rwdId ;

                if (rewardsNumber) {
                    IrisLog.info(LOG_CODE, 'Retrieved rewards number from JWT', { rewardsNumber });
                    return rewardsNumber;
                }

                IrisLog.warn(LOG_CODE, 'No rewards number found in JWT. Retrieving from user service');
                const userId = jwt?.sub;

                if (!userId) {
                    IrisLog.warn(LOG_CODE, 'No user ID found in JWT. Cannot retrieve rewards number from user service');
                    return Promise.resolve(null);
                }

                return this.getUserById(userId)
                    .then((user) => user?.customerNumber);
            })
            .catch((error) => {
                IrisLog.error(LOG_CODE, 'Failed to fetch rewards number', error);
                throw error;
            });
    }
}