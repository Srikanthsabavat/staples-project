import AxiosInterceptor from './axiosInterceptors';

const cancelMembershipReasonURL = '/rplus/session/api/gms/cancelMembership';

// UPDATE CANCEL MEMBERSHIP REASON
const updateCancelMembershipReason = (reqObj) => AxiosInterceptor.axios({
    url: cancelMembershipReasonURL,
    method: 'POST',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});

const services = {
    updateCancelMembershipReason
}

export default services;