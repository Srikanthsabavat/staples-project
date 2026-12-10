import { baseRouter } from './base-router';
import SLPFavoritesService from '../services/slp/favoritesService';

const router = baseRouter(true);

router.get('/selectedFavorites', (request, response, next) => {
    const slpFavoritesService = new SLPFavoritesService(request).context(request);

    slpFavoritesService.getSelectedFavorites()
        .then((result) => {
            response.status(result?.results ? 200 : result?.code );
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

router.post('/manageFavorites', (request, response, next) => {
    const slpFavoritesService = new SLPFavoritesService(request).context(request);

    slpFavoritesService.manageFavorites()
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