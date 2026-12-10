import { baseRouter } from './base-router';
import SLPOffersService from '../services/slp/offersService';

const router = baseRouter(false, false);

router.get('/offers', (request, response, next) => {
    const slpOffersService = new SLPOffersService(request).context(request);

    slpOffersService.getGuestOffers()
        .then((result) => {
            if (result?.code === 'OFFERS_NOT_AVAILABLE') {
                result.results = [];
            }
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