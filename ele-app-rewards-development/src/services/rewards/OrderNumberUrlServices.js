import { IrisLog, NephosService } from "iris-node-common";
import Utilities from '../common/utilities';

export default class OrderNumberUrlServices extends NephosService {
    constructor(_name, routerRequest) {
        super(_name, routerRequest);
        this._name = 'ptd-api-tierb-order';
        this.Utilities = new Utilities();
        this._req = routerRequest;
    }

    async getOrderNumberUrl() {
        try {
            const isPOS = this._req.body?.orderNumber.includes('POS');
            const tenantType = isPOS ? 'RetailUS' : 'StaplesDotCom';
            const customerNumber = isPOS ? this._req.rewardsNumber : this.req.cdi?.directCustomerNumber;
            const apiUrl = `/v1/${tenantType}/order/${this._req.body.orderNumber}?customerNumber=${customerNumber}`;
                
            const result = await super._get(apiUrl);

            IrisLog.info('ELE-POINT_HISTORY_ORDER_NUMBER_URL', {
                headers: IrisLog.pickHeaders(this._req),
                response: result
            });

            return {
                statuscode: 200,
                tp_sid: result?.keyForOrderDetails
            };
            
        } catch (err) {
            IrisLog.error(`ELE-POINT_HISTORY_ORDER_NUMBER_URL`, err, {
                error: err,
                headers: IrisLog.pickHeaders(this._req)
            });
            const errorMessage = err.custommessage || 'Unable to load order number url services';
            return this.Utilities.generateAPIError(err, errorMessage);
        }
    }
}