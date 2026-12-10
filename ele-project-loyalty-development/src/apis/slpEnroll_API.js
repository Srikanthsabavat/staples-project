import client from './axios-instance';
import { sessionPath } from './utils';

/***************************************
 * ENROLL REWARDS ACCOUNT API INFO
 ***************************************/
const enroll = (accountType, reqObj, apiProxy) => client({
    url: `${sessionPath(apiProxy)}/slpEnrollProxy/slpEnroll?accountType=${accountType}`,
    method: 'POST',
    data: reqObj
});

const getUserInfo = (apiProxy) => client({
    url: `${sessionPath(apiProxy)}/slpEnrollProxy/userInfo`,
    method: 'GET'
});

const services = {
    enroll,
    getUserInfo
};

export default services;
