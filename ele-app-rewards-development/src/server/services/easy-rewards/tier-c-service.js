import BaseRewardsService from './base-rewards-service';
import RewardsNumberService from './rewards-number-service';

const ACCOUNT_INFO_CODE = 'REWARDS_GET_ACCOUNT_INFO';
const POINTS_HISTORY_CODE = 'REWARDS_GET_POINTS_HISTORY';

export default class TierCService extends BaseRewardsService {
    constructor(req) {
        super('gp-api-tierc-rewards', req);
    }

    // Private method to fetch account information using the rewards number
    _getAccountInfo = (rewardsNumber) => {
        if (!rewardsNumber) {
            return Promise.reject(new Error('Rewards number is required'));
        }

        const body = {
            rewardsNumber: rewardsNumber,
            fetchActiveAccounts: true,
            fetchWallet: true,
            type: 'REWARDS'
        };

        return super._post('/v4/rewards/accountinfo', { body })
            .then((result) => {
                this.logInfo(ACCOUNT_INFO_CODE, `Successfully fetched account information`, { response: result });
                return result;
            });
    }

    // Public method to fetch account information. If rewardsNumber is not provided, it will attempt to retrieve it from the request or JWT.
    getAccountInfo = (rewardsNumber) => {
        const onError = (error) => {
            this.logError(ACCOUNT_INFO_CODE, 'Error fetching account information', { error });
            throw error;
        };

        if (rewardsNumber) {
            return this._getAccountInfo(rewardsNumber).catch(onError);
        }

        return new RewardsNumberService(this._req)
            .getRewardsNumber()
            .then((retrievedRewardsNumber) => this._getAccountInfo(retrievedRewardsNumber))
            .catch(onError);
    }

    // Private method to fetch points history using the rewards number
    _getPointsHistory = (rewardsNumber, offset=0, limit=20) => {
        if (!rewardsNumber) {
            return Promise.reject(new Error('Rewards number is required'));
        }

        const path = `/v1/points/history?offset=${offset}&limit=${limit}`;

        this.logInfo(POINTS_HISTORY_CODE, `Fetching points history with rewards number: ${rewardsNumber}`);
        return super._get(path, {
            headers: { 'loyalty-Identifier': rewardsNumber },
        })
            .then((result) => {
                this.logInfo(POINTS_HISTORY_CODE, `Successfully fetched points history`, { response: result });
                const transactions = result.results || [];
                const atEnd = transactions.length === 0;
                return { transactions, offset, atEnd };
            });
    }

    // Public method to fetch points history. If rewardsNumber is not provided, it will attempt to retrieve it from the request or JWT.
    getPointsHistory = (offset=0, limit=20, rewardsNumber) => {
        const onError = (error) => {
            this.logError(POINTS_HISTORY_CODE, 'Error fetching points history', { error });
            throw error;
        };

        if (rewardsNumber) {
            return this._getPointsHistory(rewardsNumber, offset, limit).catch(onError);
        }

        return new RewardsNumberService(this._req)
            .getRewardsNumber()
            .then((retrievedRewardsNumber) => this._getPointsHistory(retrievedRewardsNumber, offset, limit))
            .catch(onError);
    }
}