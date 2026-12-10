import { baseRouter } from './base-router';
import ProfileService from '../services/slp/profileService';
import AccountInfoService from '../services/slp/accountInfoService';
import AcceptTermsConditionsService from '../services/slp/acceptTermsConditions';
import GenerateBarcodeServices from '../services/slp/generateBarcodeServices';

const router = baseRouter(true);

router.post('/update', (request, response, next) => {
    const service = new ProfileService(request).context(request);

    service.updateProfile()
        .then((result) => {
            response.status(result?.code === 'ACTIVATE_OFFERS_FAILED' ? 500 : 200 );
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

router.get('/accountInfo', (request, response, next) => {
    const accountService = new AccountInfoService(request).context(request);

    accountService.getAccountInfo()
        .then((result) => {
            response.status(result?.success ? 200 : 500 );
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

router.post('/accepttermsconditions', (request, response, next) => {
    const acceptTermsConditionsService = new AcceptTermsConditionsService(request).context(request);

    acceptTermsConditionsService.acceptTermsConditions()
        .then((result) => {
            response.status(result?.success ? 200 : 404 );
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


router.get('/generatebarcode', (request, response, next) => {

    const GenerateBarcode = new GenerateBarcodeServices(request);

    GenerateBarcode
        .generateBarcode()
        .then((result) => {
            response.json(result);
        })
        .catch((error) => {
            next(error);
        });
});

module.exports = router.expressRouter;