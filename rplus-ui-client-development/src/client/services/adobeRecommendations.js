import AxiosInterceptor from './axiosInterceptors';

const getRecommendCustomPickURL = '/rplus/common/api/sparxProxy/atRecommendation';

const getAdobeRecommendations = (reqObj) => AxiosInterceptor.axios({
    url: getRecommendCustomPickURL,
    method: 'POST',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});

const services = { getAdobeRecommendations };

export default services;