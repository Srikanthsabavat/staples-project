import AxiosInterceptor from './axiosInterceptors';

const getSearchCustomPickURL = '/rplus/session/api/customPick/searchSkus';

const getSearchCustomPick = (reqObj) => AxiosInterceptor.axios({
    url: getSearchCustomPickURL,
    method: 'POST',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});

const services = {
    getSearchCustomPick
}

export default services;