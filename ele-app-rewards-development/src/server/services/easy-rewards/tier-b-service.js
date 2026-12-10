import BaseRewardsService from './base-rewards-service';

export default class TierBService extends BaseRewardsService {
    constructor(req) {
        super('gp-api-tierb-rewards', req);
    }

    cancelSBO = () => this.withRewardsNumber((loyaltyIdentifier) => {
        const code = 'REWARDS-CANCEL-SBO';
        const body = { ...(this._req.body || {}), loyaltyIdentifier, source: 'ONLINE' };
        return super._post('/v1/SBO/cancel', { body })
            .then((result) => {
                this.logInfo(code, `Successfully cancelled SBO`, { response: result });
                return result;
            })
            .catch((error) => {
                this.logError(code, 'Error cancelling SBO', { error });
                throw error;
            });
    });

    uncancelSBO = () => this.withRewardsNumber((loyaltyIdentifier) => {
        const code = 'REWARDS-UNCANCEL-SBO';
        const body = {
            eventType: 'MembershipUncancellation',
            loyaltyIdentifier,
            source: 'ONLINE'
        };
        return super._post('/v1/SBO/update/status', { body })
            .then((result) => {
                this.logInfo(code, `Successfully uncancelled SBO`, { response: result });
                return result;
            })
            .catch((error) => {
                this.logError(code, 'Error uncancelling SBO', { error });
                throw error;
            });
    });

    managePayment = (paymentId, programType='SBO') => this.withRewardsNumber((rewardsNumber) => {
        const code = 'REWARDS-MANAGE-PAYMENT';
        const path = `/v1/${programType}/managePayment`;
        const body = {
            loyaltyIdentifier: rewardsNumber,
            paymentId
        };

        return this._getJWT()
            .then((jwt) => {
                const userId = jwt.sub;
                return super._post(path, {
                    headers: { 'loyalty-Identifier': rewardsNumber },
                    body: { ...body, userId }
                });
            })
            .then((result) => {
                this.logInfo(code, `Successfully managed payment`, { response: result });
                return result;
            })
            .catch((error) => {
                this.logError(code, 'Error managing payment', { error });
                throw error;
            });
    });
}