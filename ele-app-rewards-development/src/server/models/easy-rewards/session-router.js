import { express, IrisLog } from 'iris-node-common';
import TierCService from '../../services/easy-rewards/tier-c-service';
import PaymentService from '../../services/easy-rewards/payment-service';
import TierBService from '../../services/easy-rewards/tier-b-service';
// import { baseRouter } from "../base-router/base-router";

const router = express.Router({ mergeParams: true });
// const router = baseRouter(true);

const handleError = (error, res, next) => {
    IrisLog.error('EASY_REWARDS_ROUTER_ERROR', error);
    const statusCode = error.statusCode || 500;
    const errorResponse = error.response || { error: 'Failed to fetch points history' };
    res.status(statusCode).json(errorResponse);
    return next(error);
};

router.get('/pointshistory', (req, res, next) => {
    const { offset, limit } = req.query;
    const tierCService = new TierCService(req);
    return tierCService.getPointsHistory(offset, limit)
        .then((result) => res.json(result))
        .catch((error) => handleError(error, res, next));
});

router.get('/paymentInfo/:paymentId', (req, res, next) => {
    const { paymentId } = req.params;
    const paymentService = new PaymentService(req);
    return paymentService.getPaymentInfo(paymentId)
        .then((result) => res.json(result))
        .catch((error) => handleError(error, res, next));
});

router.post('/updatePaymentInfo', (req, res, next) => {
    const { paymentId } = req.body;
    const tierBService = new TierBService(req);
    return tierBService.managePayment(paymentId)
        .then((result) => res.json(result))
        .catch((error) => handleError(error, res, next));
});

router.post('/cancelSBO', (req, res, next) => {
    const tierBService = new TierBService(req);
    return tierBService.cancelSBO()
        .then((result) => res.json(result))
        .catch((error) => handleError(error, res, next));
});

router.post('/uncancelSBO', (req, res, next) => {
    const tierBService = new TierBService(req);
    return tierBService.uncancelSBO()
        .then((result) => res.json(result))
        .catch((error) => handleError(error, res, next));
});

export default router;