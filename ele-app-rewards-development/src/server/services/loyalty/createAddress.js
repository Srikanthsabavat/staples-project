import { IrisLog, NephosService } from "iris-node-common";
import { Util } from '@euf/cc-base/dist/api/util';
import Utilities from '../../../services/common/utilities';

export default class CreateAddressService extends NephosService {

    constructor(_name, req) {
        super(_name, req);
        this._req = req;
        this.Utilities = new Utilities();
    }

    getAPIURL = () => {
        const { tenantId, sub, body, id } = this._req;

        const addressID = id || body.id;

        if (addressID){
            return `/v1/${tenantId}/user/${sub}/address/${addressID}?locale=en-US&type=default_shipping`;
        }
        return `/v1/${tenantId}/user/${sub}/address?locale=en-US&type=default_shipping`;
    }

    getAPIOptions = () => {
        const options = {
            body: {
                ...this._req.body
            },
            headers: {
                ...IrisLog.pickHeaders(this._req),
                'X-stpl-feature': 'SLP',
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        }
        return options;
    };


    async createAddress() {
        try {
            let result;
            if (this._req.id || this._req.body.id) {
                result = await super._put(this.getAPIURL(), this.getAPIOptions());
            } else {
                result = await super._post(this.getAPIURL(), this.getAPIOptions());
            }

            IrisLog.info('CREATE-ADDRESS-SERVICES-SUCCESS', `creating address for::`, {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            if (result.id) {
                return result;
            } else {
                throw result;
            }

        } catch (err) {

            IrisLog.error(`CREATE-ADDRESS-SERVICES-FAILURE`, err, {
                error: Util.clearError(err),
                headers: IrisLog.pickHeaders(this._req)
            });

            throw err;
        }
    }

}