import AxiosInterceptor from './axiosInterceptors';

const getSelectedCustomPicksURL = '/rplus/session/api/customPick/retrieveCustomPickSkus';
const getSubmittedCustomPicksURL = '/rplus/session/api/customPick/updateCustomPickSku';

const getSelectedCustomPicks = (reqObj) => AxiosInterceptor.axios({
    url: getSelectedCustomPicksURL,
    method: 'GET',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
})

const getSubmittedCustomPicks = reqObj => AxiosInterceptor.axios({
    url: getSubmittedCustomPicksURL,
    method: 'POST',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
})

const services = {
    getSelectedCustomPicks,
    getSubmittedCustomPicks
}

export default services;
