import { baseRouter } from './base-router';
import SLPOffersService from '../services/slp/offersService';
import { offerActivationUnexpectedError } from '../helpers/slp-helpers';

const router = baseRouter(true);

router.get('/offers', (request, response, next) => {
    const slpOffersService = new SLPOffersService(request).context(request);

    slpOffersService.getOffers()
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

router.post('/manageOffers', (request, response, next) => {
    const slpOffersService = new SLPOffersService(request).context(request);

    slpOffersService.manageOffers()
        .then((result) => {
            response.status(offerActivationUnexpectedError(result) ? 500 : 200 );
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

router.post('/activateOffers', (request, response, next) => {
    const slpOffersService = new SLPOffersService(request).context(request);

    slpOffersService.activateOffers()
        .then((result) => {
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

router.post('/activateOffer', (request, response, next) => {
    const slpOffersService = new SLPOffersService(request).context(request);

    slpOffersService.activateOffer()
        .then((result) => {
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