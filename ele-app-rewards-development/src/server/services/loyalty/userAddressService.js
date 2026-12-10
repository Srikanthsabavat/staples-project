import { NephosService, IrisLog } from 'iris-node-common';
import UserService from '../../../services/gus/UserServices';

export default class AddressService extends NephosService {

    constructor(_name, req) {
        super(_name, req);
        this._req = req;
    }

    getAddress = async () => {
        try {
            const userService = new UserService('gp-api-tierc-user', this._req);
            const address = await userService.getAddress(this._req.sub, this._req.tenantId, this._req);

            if (address) {
                IrisLog.info("LOYALTY_GET_ADDRESS", `fetching address`, address);
                return address;
            } else {
                throw 'Unable to fetch address';
            }

        } catch (error) {
            IrisLog.error('LOYALTY_GET_ADDRESS', error, {
                headers: IrisLog.pickHeaders(this._req),
            });
            return null;
        }
    }

}
