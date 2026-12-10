import { NephosService, IrisLog } from 'iris-node-common';
import { Util } from '@euf/cc-base/dist/api/util';
import Utilities from '../../../services/common/utilities';
import CIS from '@euf/ele-loyalty/lib/services/common/CIS'

const GD_ENROLL_ORIGINS = {
    '1': 'DOTCOM_GD_TOAST',
    '2': 'DOTCOM_GD_COC',
    '3': 'DOTCOM_GD_IPOSTAL',
    '4': 'DOTCOM_GD_WISEHER',
    '5': 'DOTCOM_GD_WISEHER_EXPERTS'
};

export default class TierBService extends NephosService {
    constructor(req) {
        super('gp-api-tierb-rewards', req) 
        this._req = req;
        this.Utilities = new Utilities();
    }

    groupDiscountEnroll = async () => {
        const rewardsNumber = this._req.rewardsNumber || this._req.headers.rewardsNumber
        const netNew = !rewardsNumber;
        const accountType = this._req.query.accountType || 'consumer';

        try {
            const request = {
                headers: {
                 ...IrisLog.pickHeaders(this._req), 
                },
                body: {
                    ...this._req.body,
                    userName: this._req.user_name,
                    rewardsNumber,
                    channel: 'ONLINE',
                    enrollOrigin: GD_ENROLL_ORIGINS[this._req.body.partnerCode],
                    fetchWallet: false,
                }
            };
            const result = await super._post(`/v1/rewards/subProgram?accountType=${accountType}`, request);

            IrisLog.info('ELE-LOYALTY-GD-ENROLL', `Enrolled ${netNew ? 'new user' : 'existing member'} in GD rewards:`, {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            if (result.success) {
                CIS.invalidate(this._req);
                return result
            } else {
                throw result;
            }
        } catch (err) {
            IrisLog.error('ELE-LOYALTY-GD-ENROLL', err, {
                error: Util.clearError(err),
                headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to enroll new user in GD rewards';
            return this.Utilities.generateAPIError(err, errorMessage);
        }       
    }
}