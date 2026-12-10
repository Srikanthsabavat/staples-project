import { baseRouter } from './base-router';
import MissingPointsService from '../services/slp/missingPointsService';

const router = baseRouter(true);

router.post('/requestMissingPoints', (request, response, next) => {
    const service = new MissingPointsService(request).context(request);

    service.requestMissingPoints()
        .then((result) => {
            response.status(result.code === 500 ? 500 : 200);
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