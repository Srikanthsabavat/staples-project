import { IrisLog, NephosService } from "iris-node-common";
import Utilities from '../common/utilities';
import FilterPointHistoryResponse from '../../server/models/point-history-page/router/slp-point-history-extract';
import MembershipService from '../../services/membership/GetMembershipService';
import { Util } from '@euf/cc-base/dist/api/util';

export default class PointHistoryServices extends NephosService {
    constructor(_name, routerRequest) {
        super(_name, routerRequest);
        this._name = 'gp-api-tierc-rewards';
        this.Utilities = new Utilities();
        this._req = routerRequest;
    }

    getAPIURL = () => {
        const { offset, limit} = this._req.body;
        const queryOffset = offset ? offset : 0;
        const queryLimit = limit ? limit : 20;
        return `/v1/points/history?offset=${queryOffset}&limit=${queryLimit}`;
    };

    getRewardsNumber = async () => {
        try {
            const membershipService = new MembershipService('', this._req).context(this._req);
            const rewardsNumber = await membershipService.getRewardsNumberFromSession(this._req);
            return rewardsNumber.toString();
        } catch (error) {
            IrisLog.error(`ELE-POINT_HISTORY-REWARDSNUMBER-FAILURE: Unable to get rewards number`, error, {
                error: Util.clearError(error),
                headers: IrisLog.pickHeaders(this.req)
            });
            return null;
        }
    }

    async getPointHistory() {
        try {
            const rewardsNumber = await this.getRewardsNumber();
            const result = await super._get(this.getAPIURL(), {
                headers: {
                    'loyalty-Identifier': rewardsNumber
                },
            });

            IrisLog.info('ELE-POINT_HISTORY', {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            return {
                statuscode: 200,
                code: result.code,
                pointhistory: FilterPointHistoryResponse(result),
            };
            
        } catch (err) {
            IrisLog.error(`ELE-POINT_HISTORY`, err, {
                error: err,
                headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to load point history data';
            return this.Utilities.generateAPIError(err, errorMessage);
        }
    }
}