import { NephosService, IrisLog } from 'iris-node-common';
import { Util } from '@euf/cc-base/dist/api/util';
import Utilities from '../../../services/common/utilities';

export default class TierCService extends NephosService {
    constructor(req) {
        super('gp-api-tierc-rewards', req);
        this.Utilities = new Utilities();
    }

    getProfile = (rewardsNumber) => this._get(`/v1/profile/${rewardsNumber}`).then((data) => data.profileInfo || {});

    getAccountInfo = async(rewardsNumber) => {

        try {

            const request = {
                headers: {
                 ...IrisLog.pickHeaders(this._req), 
                },
                body: {
                    rewardsNumber: rewardsNumber,
                    fetchActiveAccounts: true,
                    fetchWallet: true,
                    type: 'REWARDS'
                }
            };
            const result = await super._post('/v4/rewards/accountinfo', request);

            IrisLog.info('ELE-LOYALTY-GET-ACCOUNT_INFO', `while fetching users account info:`, {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            if (result) {
                return result
            } else {
                throw result;
            }
        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-GET-ACCOUNT_INFO`, err, {
                error: Util.clearError(err),
                headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to fetch account information';
            return this.Utilities.generateAPIError(err, errorMessage);
        }       
    }
}