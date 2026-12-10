import { NephosService, IrisLog } from 'iris-node-common';
import { Util } from '@euf/cc-base';
import Utilities from '../common/utilities';

export default class AccountInfoService extends NephosService {
    constructor(req) {
        super('gp-api-tierc-rewards', req);
        this._req = req;
        this.Utilities = new Utilities();
    }

    #getRewardsNumberFromHeader = () => (this._req.rewardsNumber ? this._req.rewardsNumber : this._req.headers.rewardsNumber);

    getAccountInfo = async() => {
        try {

            const request = {
                headers: {
                    ...IrisLog.pickHeaders(this._req),
                },
                body: {
                    rewardsNumber: this.#getRewardsNumberFromHeader(),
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
                return result;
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
    };
}