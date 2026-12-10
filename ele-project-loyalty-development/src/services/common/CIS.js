import { CustomerIdentification } from 'iris-node-common';

export default class CIS {

    constructor() { }

    static async invalidate(req) {
        const CISServiceInstance = new CustomerIdentification.Service(req, false);
        await CISServiceInstance.findCustomerAttributes({ readCache: false });
    }
}