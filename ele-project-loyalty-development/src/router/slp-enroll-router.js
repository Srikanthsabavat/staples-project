import { baseRouter } from './base-router';
import SLPEnrollService from '../services/slp/enrollService';

const router = baseRouter(false);

router.post('/slpEnroll', (request, response, next) => {
    const slpEnrollService = new SLPEnrollService(request).context(request);

    slpEnrollService
        .enroll(request)
        .then((result) => {
            response.status(200);
            response.json(result);
        })
        .catch((error) => {
            next(error);
        })
        .finally(() => {
            request = null;
            response = null;
            next = null;
        });
});

router.get('/userInfo', (request, response, next) => {
    const slpEnrollService = new SLPEnrollService(request).context(request);

    slpEnrollService
        .getUserInfo()
        .then((result) => {
            response.status(200);
            response.json(result);
        })
        .catch((error) => {
            next(error);
        })
        .finally(() => {
            request = null;
            response = null;
            next = null;
        });
});

module.exports = router.expressRouter;