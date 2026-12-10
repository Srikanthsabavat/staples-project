import { IrisLog, NephosService, SessionIpa, COMMON_KEYS } from 'iris-node-common';
import Utilities from '../common/utilities';
import CIS from '../common/CIS';
import UserService from '@euf/client-service-identity/lib/service/user-service';

const API_URL = '/v5/rewards/enroll';

export default class SLPEnrollService extends NephosService {
    #userService;

    constructor(routerRequest) {
        super('gp-api-tierb-rewards', routerRequest);
        this.Utilities = new Utilities();
        this.#userService = new UserService('gp-api-tierc-user', routerRequest);
        this.sessionIPAObj = new SessionIpa.Service(this._req);
    }

    #getUserId = () => this._getJWT().then((token) => token?.sub);

    async getUserInfo() {
        return await this.#getUserId()
            .then((userId) => this.#userService.getUserById(userId));
    }

    #getEnrollAPIOptions = () => {
        const body = {
            //lookupType :  Datatype: String Value: PHONE,EMAIL,NAME_AND_PHONE,NAME_AND_EMAIL, DEFAULT - EMAIL if lookupType  not provided
            channel: 'online',
            userName: this._req.user_name, // via middleware
            enrollOrigin: 'DOTCOM_REWARDS',
            ...this._req.body
        };

        return { body };
    };

    async enroll() {
        const accountType = this._req.query.accountType || 'consumer';

        try {
            const result = await super._post(`${API_URL}?accountType=${accountType}`, this.#getEnrollAPIOptions());

            IrisLog.info('ELE-LOYALTY-SLP-ENROLL', `while enrolling SLP rewards account:`, {
                response: result
            });

            if (result.success) {
                const filteredResult = {
                    rewardsNumber: result.rewardsNumber,
                };

                CIS.invalidate(this._req);
                return this.sessionIPAObj
                    .addDataForKey(this._req.contextDetail.session.sessionId, COMMON_KEYS.GUS.KEY_REWARDS_NUMBER, result.rewardsNumber)
                    .then(() => this.Utilities.generateAPIResponse(result, filteredResult))
                    .catch(() => this.Utilities.generateAPIResponse(result, filteredResult));

            } else {
                return result;
            }
        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-SLP-ENROLL`, err, {
                error: err,
            });
            return err.error || { success: false, code: 500, msg: 'Unable to create SLP rewards account' };
        }
    }
}
