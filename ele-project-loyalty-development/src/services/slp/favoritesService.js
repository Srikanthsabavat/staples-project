import { IrisLog, NephosService } from 'iris-node-common';
import Utilities from '../common/utilities';

export default class SLPFavoritesService extends NephosService {
    constructor(routerRequest) {
        super('gp-api-tierc-rewards', routerRequest);
        this.Utilities = new Utilities();
        this._req = routerRequest;
    }

    #selectedAPIURL = '/v1/offers/selected/favorites';

    #manageAPIURL = '/v1/offers/favorite/manage';

    #getRewardsNumberFromHeader = () => (this._req.rewardsNumber ? this._req.rewardsNumber : this._req.headers.rewardsNumber);

    #getSelectedAPIOptions = () => {
        const rewardsIdentifierNumber = this.#getRewardsNumberFromHeader();
        return {
            headers: {
                ...IrisLog.pickHeaders(this._req),
                rewardsNumber: Number(rewardsIdentifierNumber),
                'loyalty-Identifier': rewardsIdentifierNumber
            }
        };
    };

    #getManageAPIOptions = () => {
        const rewardsIdentifierNumber = this.#getRewardsNumberFromHeader();
        return ({
            headers: {
                ...IrisLog.pickHeaders(this._req),
                rewardsNumber: Number(rewardsIdentifierNumber),
                'loyalty-Identifier': rewardsIdentifierNumber
            },
            body: {
                ...this._req.body
            }
        });
    };

    async getSelectedFavorites() {
        IrisLog.info('ELE-LOYALTY-SLP-FAVORITES-CATEGORIES', 'Requesting favorite categories:', {
            headers: this._req.headers,
        });

        try {
            const result = await super._get(this.#selectedAPIURL, this.#getSelectedAPIOptions());

            IrisLog.info('ELE-LOYALTY-SLP-FAVORITES-CATEGORIES', 'Received favorite categories:', {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            if (result?.total) {
                return result;
            } else {
                throw result;
            }

        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-SLP-FAVORITES-CATEGORIES`, err, {
                error: err,
                headers: this._req.headers
            });
            const errorMessage = err.custommessage || 'Unable to get SLP favorite categories';
            return this.Utilities.generateAPIError(err, errorMessage);
        }
    }

    async manageFavorites() {
        try {
            const result = await super._post(this.#manageAPIURL, this.#getManageAPIOptions());

            IrisLog.info('ELE-LOYALTY-SLP-FAVORITES-CATEGORIES', 'Managing favorite categories:', {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            return result;
        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-SLP-FAVORITES-CATEGORIES`, err, {
                error: err,
                headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to change subscribed SLP favorite categories';
            return this.Utilities.generateAPIError(err, errorMessage);
        }
    }
}
