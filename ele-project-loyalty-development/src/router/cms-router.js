import CMSService from '../services/slp/cmsService';
import { baseRouter } from './base-router';

const router = baseRouter(false, false);

router.get('/terms', (request, response, next) => {
    const cmsService = new CMSService(request).context(request);
    const { experience } = request.query;

    cmsService.getTerms(experience)
        .then((result) => {
            response.json(result);
        })
        .catch(next);
});

router.get('/faqs', (request, response, next) => {
    const cmsService = new CMSService(request).context(request);

    cmsService.getFaqs()
        .then((result) => {
            response.json(result);
        })
        .catch(next);
});

module.exports = router.expressRouter;
