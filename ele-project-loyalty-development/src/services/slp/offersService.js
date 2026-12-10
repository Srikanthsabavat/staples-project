import { IrisLog, NephosService } from 'iris-node-common';
import Utilities from '../common/utilities';

const ACTIVATE_CHUNK_SIZE = 4;

export default class SLPOffersService extends NephosService {
    constructor(routerRequest) {
        super('gp-api-tierc-rewards', routerRequest);
        this.Utilities = new Utilities();
        this._req = routerRequest;
    }

    getAPIURL() {
        const { offerType, offerId, featured, offsetLimit, isGuest } = this._req.query;
        const queryParams = [];

        // Add offerType if provided
        if (offerType) {
            queryParams.push(`offerType=${offerType}`);
        }

        // Add offerId if provided
        if (offerId) {
            queryParams.push(`offerId=${offerId}`);
        }

        if (offsetLimit) {
            queryParams.push(`offset=${offsetLimit}`);
        }

        if (isGuest === 'true') {
            queryParams.push('isGuest=true');
        }

        if (featured) {
            queryParams.push(`featured=${featured}`);
        }

        // Construct the URL by joining the query parameters
        const queryString = queryParams.join('&');
        return `/v1/offers?${queryString}`;
    }

    async getOffers() {
        try {
            const url = this.getAPIURL();
            IrisLog.info('ELE-LOYALTY-SLP-GET-OFFERS', `Fetching offers from gp-api-tierc-rewards: ${url}`, {
                headers: IrisLog.pickHeaders(this._req)
            });
            const result = await super._get(url, {
                headers: {
                    ...IrisLog.pickHeaders(this._req),
                    rewardsNumber: Number(this._req.rewardsNumber),
                    'loyalty-Identifier': this._req.rewardsNumber
                }
            });

            IrisLog.info('ELE-LOYALTY-SLP-GET-OFFERS', `Received offers of type ${this._req.query.offerType}:`, {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            return result;
        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-SLP-GET-OFFERS`, err, {
                error: err,
                headers: IrisLog.pickHeaders(this._req)
            });
            throw err;
        }
    }

    async getGuestOffers() {
        try {
            const result = await super._get('/v1/offers?isGuest=true', {
                headers: {
                    ...IrisLog.pickHeaders(this._req)
                }
            });

            IrisLog.info('ELE-LOYALTY-SLP-GET-GUEST-OFFERS', 'Received guest offers', {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            return result;
        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-SLP-GET-GUEST-OFFERS`, err, {
                error: err,
                headers: IrisLog.pickHeaders(this._req)
            });
            throw err;
        }
    }

    async manageOffers() {
        try {
            const result = await super._post('/v1/offers/activate', {
                headers: {
                    ...IrisLog.pickHeaders(this._req),
                    rewardsNumber: Number(this._req.rewardsNumber),
                    'loyalty-Identifier': this._req.rewardsNumber
                },
                body: {
                    ...this._req.body
                }
            });

            IrisLog.info('ELE-LOYALTY-SLP-MANAGE-OFFERS', `Activate/Deactivate offers of type:`, {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            return result;

        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-SLP-MANAGE-OFFERS`, err, {
                error: err,
                headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to activate/deactivate offers';
            return this.Utilities.generateAPIError(err, errorMessage);
        }
    }

    async activateOffers() {
        const campaignIds = [...(this._req.body.campaignIds ?? [])];
        const chunks = [];
        while (campaignIds.length > 0) {
            chunks.push(campaignIds.splice(0, ACTIVATE_CHUNK_SIZE));
        }
        const errorInfo = { noSuccesses: true, lastError: null, code: null, msg: null };
        const activateOffersResult = [];

        for await (const [index, offerIds] of chunks.entries()) {
            try {
                const result = await super._post('/v1/offers/activate', {
                    headers: {
                        'loyalty-Identifier': this._req.rewardsNumber
                    },
                    body: {
                        campaignIds: offerIds
                    }
                });

                errorInfo.noSuccesses = false;
                errorInfo.code = result.code || errorInfo.code;
                errorInfo.msg = result.msg || errorInfo.msg;

                if (result.code) {
                    IrisLog.info('ELE-LOYALTY-SLP-MANAGE-OFFERS', `${offerIds.length} offers activated with error code; Chunk ${index+1} of ${chunks.length}.`, {
                        headers: IrisLog.pickHeaders(this._req),
                        campaignIds: offerIds,
                        code: result.code,
                        msg: result.msg
                    });
                } else {
                    IrisLog.info('ELE-LOYALTY-SLP-MANAGE-OFFERS', `${offerIds.length} offers activated successfully; Chunk ${index+1} of ${chunks.length}.`, {
                        headers: IrisLog.pickHeaders(this._req),
                        campaignIds: offerIds
                    });
                }

                activateOffersResult.push(...(result.activateOffersResult || []));
            } catch (err) {
                IrisLog.error(`ELE-LOYALTY-SLP-MANAGE-OFFERS`, err, {
                    headers: IrisLog.pickHeaders(this._req)
                });
                errorInfo.lastError = err;
            }
        }

        // Throw error if all chunks threw error:
        if (errorInfo.lastError && errorInfo.noSuccesses) {
            throw errorInfo.lastError;
        }

        // Return a custom failure code if some chunks threw errors, others did not:
        if (errorInfo.lastError) {
            return { code: 'TIER_A_PARTIAL_BACKEND_ERRORS', msg: errorInfo.lastError.message, activateOffersResult };
        }

        // If no errors thrown, repackage chunk results as one; the last code/msg encountered are used
        return { code: errorInfo.code, msg: errorInfo.msg, activateOffersResult };
    }

    async activateOffer() {
        const campaignIds = [...(this._req.body.campaignIds ?? [])];
        try {
            const result = await super._post('/v1/offers/activate', {
                headers: {
                    'loyalty-Identifier': this._req.rewardsNumber
                },
                body: {
                    campaignIds
                }
            });

            if (result.code) {
                IrisLog.info('ELE-LOYALTY-SLP-MANAGE-OFFERS', `Offer ${campaignIds[0]} activated with error code.`, {
                    headers: IrisLog.pickHeaders(this._req),
                    campaignIds,
                    code: result.code,
                    msg: result.msg
                });
            } else {
                IrisLog.info('ELE-LOYALTY-SLP-MANAGE-OFFERS', `Offer ${campaignIds[0]} activated successfully.`, {
                    headers: IrisLog.pickHeaders(this._req)
                });
            }

            return result;
        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-SLP-MANAGE-OFFERS`, err, {
                headers: IrisLog.pickHeaders(this._req)
            });

            throw err;
        }
    }
}