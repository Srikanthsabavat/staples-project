import { NephosService, IrisLog } from 'iris-node-common';
import UserService from '@euf/client-service-identity/lib/service/user-service';

export default class LoyaltyService extends NephosService {

    constructor(_name, req) {
        super(_name, req);
        this._req = req;
    }

    #userService;

    getUserInfo = async () => {
        try {
            this.#userService = new UserService('gp-api-tierc-user', this._req);
            const userId = await this.#getUserId();
            if (userId) {
                return this.#userService.getUserById(userId);
            }
        } catch (error) {
            IrisLog.error('LOYALTY_SERVICE', error, {
                headers: IrisLog.pickHeaders(this._req),
            });
            return null
        }
    }

    #getRewardsNumberByUserId = async () => {
        try {
            const userInfo = await this.getUserInfo();
            if (userInfo) {
                IrisLog.info("LOYALTY_SERVICE", `getting rewards number by user - ${userInfo?.customerNumber}`);
                return userInfo?.customerNumber;
            } else {
                throw `Unable to get rewards number for user id:  ${userInfo}`;
            }
        } catch (error) {
            IrisLog.error('LOYALTY_SERVICE', error, {
                headers: IrisLog.pickHeaders(this._req),
            });
            return null;
        }
    }

    #getUserId = async () => {
        try {
            const jwtToken = await this._getJWT();
            if (jwtToken) {
                return jwtToken?.sub;
            } else {
                throw 'Unable to get userId from JWT token';
            }

        } catch (error) {
            IrisLog.error('LOYALTY_SERVICE', error, {
                headers: IrisLog.pickHeaders(this._req),
            });
            return null;
        }
    };

    getRewardsNumber = async () => {
        try {
            let rewardsNumber = this._req.rewardsNumber || null;

            if (!rewardsNumber) {
                rewardsNumber = await this.#getRewardsNumberByUserId();
            }

            if (rewardsNumber) {
                this._req.headers.rewardsNumber = Number(rewardsNumber);
            }

            return rewardsNumber;

        } catch (error) {
            IrisLog.error('LOYALTY_SERVICE: Error getting rewardsNumber', error, {
                headers: IrisLog.pickHeaders(this._req),
            });
            return null;
        }
    }
}
