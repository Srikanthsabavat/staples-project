import axios from 'axios';

const defaultTimeout = 20000;
const getDefaultTimeout = () => defaultTimeout;
const globalMembershipDetailsUrl = '/rplus/session/api/sbaBenefits/getMembershipContent';
const activeUsersUrl = '/rplus/session/api/sbaBenefits/premiumSelect/activeUsers';
// const membershipWorkwinsInfoUrl = '/rplus/session/api/sbaBenefits/getMembershipWorkwins';
const ownerDataUrl = '/rplus/session/api/sbaBenefits/getOwnerData';
const userSearchURL = '/gus/api/usr/c/v2/userSearch';
const userShipToAllAddressURL = '/gus/api/usr/b/user';
const userShipToNewAddressURL = '/gus/api/acct/c/search/account';
const updateOwnerUserIdURL = '/rplus/session/api/sbaBenefits/updateOwnerUserId';
const updateOwnerShiPToIdURL = '/rplus/session/api/sbaBenefits/updateOwnerShipToId';
//const sbaBenefitsSkuUrl = "/rplus/api/sbaBenefits/benefits/sku";
const updateOwnerDetailsURL = '/rplus/session/api/sbaBenefits/updateOwnerDetails';

axios.interceptors.response.use(
    (response) => {
        try {
            if (response && (response.data == null) && (response.config.responseType === 'json')
                && (response.request.responseText != null)) {
                console.debug('response updated, should only happen in ie')
                response.data = JSON.parse(response.request.responseText)
            }
        }
        catch (e) {
            console.debug('Axios Interceptor Error', e)
        }
        return response
    },
    (error) => {
        try {
            console.debug('intercepted eror', error, error.request, error.response)
            if (error && error.response && (error.response.data == null) && (error.config.responseType === 'json')
                && (error.request.responseText != null)) {
                console.debug('error updated, should only happen in ie')
                error.response.data = JSON.parse(error.request.responseText)
            }
        } catch (e) {
            console.debug('Axios Interceptor Error', e)
        }
        return Promise.reject(error)
    }
);

/* Benefits for SBA Benefits page */
const getGlobalMembershipDetails = (reqObj) => axios({
    url: globalMembershipDetailsUrl,
    method: 'POST',
    timeout: getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});


/* Benefits for SBA Benefits page */
const getActiveUsersDetails = (reqObj) => axios({
    url: activeUsersUrl,
    method: 'GET',
    timeout: getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});
const getMembershipWorkwinsDetails = (reqObj) => axios({
    url: membershipWorkwinsInfoUrl,
    method: 'GET',
    timeout: getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});
const getOwnerDataDetails = (reqObj) => axios({
    url: ownerDataUrl,
    method: 'GET',
    timeout: getDefaultTimeout(),
    data: reqObj,
    responseType: 'json'
});

/* *********************************
 * GET ACTIVE OWNERS LIST
 * ********************************* */
const getNewMembershipUsers = (reqObj, reqParams) => axios({
    url: userSearchURL,
    method: 'POST',
    timeout: getDefaultTimeout(),
    data: reqObj,
    params: reqParams,
    responseType: 'json'
});

/* *********************************
 * GET ALL SHIPTO ADDRESS & USER INFO
 * ********************************* */
const getUserShipToInfo = (userId, reqParams) => axios({
    url: `${userShipToAllAddressURL}/auth_ship_to`,
    method: 'POST',
    timeout: getDefaultTimeout(),
    data: { userId },
    params: reqParams,
    responseType: 'json'
});

/* *********************************
 * GET SHIPTO SELECTED NEW ADDRESS
 * ********************************* */
const getUserShipToAddressInfo = (reqObj, reqParams) => axios({
    url: userShipToNewAddressURL,
    method: 'POST',
    timeout: getDefaultTimeout(),
    data: reqObj,
    params: reqParams,
    responseType: 'json'
});

/* *********************************
 * UPDATE OWNER USER ID
 * ********************************* */
const updateOwnerUserId = (reqParams) => axios({
    url: updateOwnerUserIdURL,
    method: 'POST',
    timeout: getDefaultTimeout(),
    params: reqParams,
    responseType: 'json'
});

/* *********************************
 * UPDATE OWNER SHIP TO ID
 * ********************************* */
const updateOwnerShipToId = (reqParams) => axios({
    url: updateOwnerShiPToIdURL,
    method: 'POST',
    timeout: getDefaultTimeout(),
    params: reqParams,
    responseType: 'json'
});

/* *********************************
 * UPDATE OWNER USERID AND SHIPTO
 * ********************************* */
const updateOwnerDetails = (reqParams) => axios({
    url: updateOwnerDetailsURL,
    method: 'POST',
    params: reqParams,
    timeout: getDefaultTimeout(),
    responseType: 'json'
});

// const getSbaBenefitsSkuInfo = () => axios({
//     url: sbaBenefitsSkuUrl,
//     method: 'GET',
//     timeout: getDefaultTimeout(),
//     responseType: 'json'
// });

const api = {
    getGlobalMembershipDetails,
    getActiveUsersDetails,
    getMembershipWorkwinsDetails,
    getOwnerDataDetails,
    getNewMembershipUsers,
    getUserShipToInfo,
    getUserShipToAddressInfo,
    // getSbaBenefitsSkuInfo,
    updateOwnerDetails
}

export default api;
