import AxiosInterceptor from './axiosInterceptors';

const SET_AUTO_RENEW_URL = '/rplus/session/api/sbaBenefits/updateAutoRenew';

const setAutoRenew = (reqParams) => AxiosInterceptor.axios({
    url: SET_AUTO_RENEW_URL,
    method: 'POST',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    params: reqParams,
    responseType: 'json'
});

const services = {
    setAutoRenew
}

export default services;