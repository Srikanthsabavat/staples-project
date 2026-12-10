import { NephosService } from 'iris-node-common';
import Utilities from '../common/utilities';

export default class SLPOffersService extends NephosService {
    constructor(_name, routerRequest) {
        super(_name, routerRequest);
        this.Utilities = new Utilities();
        this._req = routerRequest;
    }

    withRewardsNumber(requestCallback) {
        return super._getJWT().then((jwt) => {
            const rewardsNumber = jwt?.rwdId || this._req.rewardsNumber || this._req.headers.rewardsNumber;
            return requestCallback(rewardsNumber);
        });
    }
}
