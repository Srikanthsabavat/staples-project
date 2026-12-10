import client from './axios-instance';
import { sessionPath } from './utils';

const updateProfile = (apiProxy, grindType, data) => client({
    url: `${sessionPath(apiProxy)}/slpProfileProxy/update?grindType=${grindType}`,
    method: 'POST',
    data
});

const getAccountInfo = (apiProxy) => client({
    url: `${sessionPath(apiProxy)}/slpProfileProxy/accountInfo`,
    method: 'GET'
});

const acceptTermsConditions = (apiProxy) => client({
    url: `${sessionPath(apiProxy)}/slpProfileProxy/accepttermsconditions`,
    method: 'POST'
});

const generateBarcode = (apiProxy) => client({
    url: `${sessionPath(apiProxy)}/slpProfileProxy/generatebarcode`,
    method: 'GET'
});

const services = {
    updateProfile,
    getAccountInfo,
    acceptTermsConditions,
    generateBarcode
};

export default services;
