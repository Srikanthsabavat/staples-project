import BaseRewardsService from './base-rewards-service';

export default class PaymentService extends BaseRewardsService {
    constructor(req) {
        super('gp-api-tierb-payment', req);
    }

    getPaymentInfo = (paymentId) => {
        const code = 'PAYMENT-GET-PAYMENT_INFO';
        this.logInfo(code, `Fetching payment information for paymentId: ${paymentId}`);
        return this._getJWT()
            .then((jwt) => {
                const userId = jwt.sub;
                return this._get(`/v1/StaplesDotCom/user/payment?userId=${userId}`);
            })
            .then((result) => {
                const userPayments = result.userPayments || [];
                const paymentInfo = userPayments.find((payment) => payment.id === paymentId);
                if (!paymentInfo) {
                    throw new Error(`Payment information not found for paymentId: ${paymentId}`);
                }
                this.logInfo(code, `Successfully fetched payment information for paymentId: ${paymentId}`, { ...paymentInfo });
                return paymentInfo;
            })
            .catch((error) => {
                this.logError(code, `Error fetching payment information for paymentId: ${paymentId}`, error);
                throw error;
            });
    }
}