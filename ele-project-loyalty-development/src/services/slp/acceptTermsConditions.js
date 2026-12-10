import { NephosService, IrisLog } from 'iris-node-common';
import { Util } from '@euf/cc-base';
import CIS from '../common/CIS';
import Utilities from '../common/utilities';

export default class AcceptTermsConditionsService extends NephosService {
    constructor(req) {
        super('gp-api-tierc-rewards', req);
        this._req = req;
        this.Utilities = new Utilities();
    }

    #getRewardsNumberFromHeader = () => (this._req.rewardsNumber
        ? this._req.rewardsNumber
        : this._req.headers.rewardsNumber);

    acceptTermsConditions = async () => {
        try {

            const request = {
                headers: {
                    ...IrisLog.pickHeaders(this._req),
                    'loyalty-Identifier': this.#getRewardsNumberFromHeader()
                },
                body: {
                    'rewardsNumber': this.#getRewardsNumberFromHeader(),
                    'termsAndConditionAccepted': 'Y'
                }
            };
            const result = await super._post('/v1/loyaltyprofile/update?grindType=termcondition', request);

            IrisLog.info('ELE-LOYALTY-ACCEPT-TERMS-CONDITIONS', `while accepting terms and conditions:`, {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            if (result?.success) {
                CIS.invalidate(this._req);
                return result;
            } else {
                throw result;
            }
        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-ACCEPT-TERMS-CONDITIONS-ERROR`, err, {
                error: Util.clearError(err),
                headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to set terms and conditions flag';
            return this.Utilities.generateAPIError(err, errorMessage);
        }
    };
}