import AxiosInterceptor from './axiosInterceptors';

const cancelSBAMembershipURL = '/rplus/session/api/sbaBenefits/cancelMembershipSBA';

//CANCEL MEMBERSHIP REASON
const cancelSBAMembership = async(reqObj) => AxiosInterceptor.axios({
    url: cancelSBAMembershipURL,
    method: 'POST',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});

const services = {
    cancelSBAMembership
}

export default services;