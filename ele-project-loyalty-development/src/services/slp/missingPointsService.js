import { IrisLog, NephosService } from 'iris-node-common';
import Utilities from '../common/utilities';

export default class MissingPointsService extends NephosService {
    constructor(routerRequest) {
        // Tier A/GNP logic moved to Tier B (P2DTEAM-61201). Wrap the Tier B rewards service.
        super('gp-api-tierb-rewards', routerRequest);
        this.Utilities = new Utilities();
        this._req = routerRequest;
    }

    #APIURL = '/v1/loyalty/missing/points';

    // Tier B types contactInfo.phoneNumber as a Number; the profile stores it as a formatted string.
    #getContactInfo = () => {
        const { firstName, lastName, phoneNumber, emailId } = this._req.body.contactInfo ?? {};
        return {
            firstName,
            lastName,
            phoneNumber: Number.parseInt(String(phoneNumber ?? '').replace(/\D/g, ''), 10),
            emailId
        };
    };

    #getAPIOptions = () => ({
        headers: {
            ...IrisLog.pickHeaders(this._req),
        },
        body: {
            // Form field values (transactionId, remarks) pass through.
            // Tier B owns endpoint selection, the >1000 threshold and the GNP payload shaping.
            ...this._req.body,
            loyaltyIdentifier: this._req.rewardsNumber,
            reason: 'MISSING_POINTS_ADJUSTMENT',
            tierId: 'SLP',
            // Tier B types requestedPoints as an Integer; the drawer submits it as a string.
            requestedPoints: Number.parseInt(this._req.body.requestedPoints, 10),
            // Tier B expects transactionDate as RFC 1123 (e.g. "Wed, 29 Jul 2026 18:30:00 GMT");
            // the drawer sends a Date serialized to ISO 8601, so normalise it here.
            transactionDate: new Date(this._req.body.transactionDate).toUTCString(),
            contactInfo: this.#getContactInfo()
        }
    });

    async requestMissingPoints() {
        try {
            const points = Number.parseInt(this._req.body.requestedPoints);
            if (Number.isNaN(points)) {
                throw new Error(`The missing points value ${this._req.body.requestedPoints} is not a number.`);
            }

            const result = await super._post(this.#APIURL, this.#getAPIOptions());

            IrisLog.info('ELE-LOYALTY-SLP-MISSING-POINTS', 'Requested missing points:', {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            return result;
        } catch (err) {
            IrisLog.error(`ELE-LOYALTY-SLP-MISSING-POINTS`, err, {
                error: err,
                headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to make request';
            return this.Utilities.generateAPIError(err, errorMessage);
        }
    }
}
