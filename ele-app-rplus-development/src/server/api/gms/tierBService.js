import { NephosService } from "iris-node-common"

import { IrisLog } from 'iris-node-common';

const LOG_CODE = 'RPLUS_MEMBERSHIP';

export default class TierBService extends NephosService {
    constructor(req) {
        super('gp-api-tierb-global-membership', req);
    }

    getMembershipContent() {
        return this._getJWT()
            .then((jwt) => {
                IrisLog.info(LOG_CODE, `Successfully fetched JWT: ${JSON.stringify(jwt)}`);
                const rewardsNumber = jwt.rwdId;
                const body = {
                    rewardsNumber,
                    tenandId: 'StaplesDotCom',
                    grindType: 'ALL',
                    startDate: this._req.body.fromDate,
                    endDate: this._req.body.toDate
                };
                return this._post('/v3/StaplesDotCom/getMembershipContent', { body });
            }).then((data) => {
                IrisLog.info(LOG_CODE, 'Successfully fetched membership content');
                return Promise.resolve(data);
            }).catch((error) => {
                IrisLog.error(LOG_CODE, error);
                throw error;
            })
    }

    retrieveMembershipSkus(membershipId) {
        const url = `/v1/membershipSkuInfo/retrieveMembershipSkus/${this._req.tenantId}/${membershipId}`;
        return this._get(url)
            .then((data) => {
                IrisLog.info(LOG_CODE, 'Successfully fetched membership SKUs');
                return data;
            }).catch((error) => {
                if (error.statusCode === 404) {
                    IrisLog.warn(LOG_CODE, 'Membership SKUs not found');
                    return { isEmpty: true };
                }
                IrisLog.error(LOG_CODE, error);
                throw error;
            });
    }
}
