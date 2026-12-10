import { IrisLog, NephosService } from 'iris-node-common';
import { Util } from '@euf/cc-base';
import Utilities from '../common/utilities';

// API Documentation: https://confluence-ent.staples.com/display/REW/Loyalty+Profile+Update+for+SLP+API

const LOG_TAG = 'ELE-LOYALTY-SLP-PROFILE';

export default class SLPProfileService extends NephosService {
    constructor(routerRequest) {
        super('gp-api-tierc-rewards', routerRequest);
        this.Utilities = new Utilities();
        this._req = routerRequest;
    }

    #getAPIURL = () => `/v1/loyaltyprofile/update?grindType=${this._req.query?.grindType ?? 'all'}`;

    #getRewardsNumberFromHeader = () => (this._req.rewardsNumber ? this._req.rewardsNumber : this._req.headers.rewardsNumber);

    #getAPIOptions = () => (
        {
            headers: {
                ...IrisLog.pickHeaders(this._req),
                'loyalty-Identifier': this.#getRewardsNumberFromHeader()
            },
            body: {
                rewardsNumber: Number(this.#getRewardsNumberFromHeader()),
                ...this._req.body
            }
        }
    );

    async updateProfile() {
        try {
            const result = await super._post(this.#getAPIURL(), this.#getAPIOptions());

            IrisLog.info(LOG_TAG, 'Successfully updated profile:', {
                headers: this._req.headers,
                // headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            return result;
        } catch (err) {
            IrisLog.error(LOG_TAG, err, {
                error: Util.clearError(err),
                headers: this._req.headers,
                reqbody: this.#getAPIOptions().body
                // headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to update SLP profile';
            return this.Utilities.generateAPIError(err, errorMessage);
        }
    }

}
