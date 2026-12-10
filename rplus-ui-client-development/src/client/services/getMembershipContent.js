import AxiosInterceptor from './axiosInterceptors';

const getMembershipDetailsURL = '/rplus/session/api/sbaBenefits/getMembershipContent';

// GET MEMBERSHIP INFORMATION API
const getMembershipContent = (reqObj) => AxiosInterceptor.axios({
    url: getMembershipDetailsURL,
    method: 'POST',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});

const services = {
    getMembershipContent
}

export default services;