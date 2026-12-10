import axios from 'axios';

const defaultTimeout = 20000
const getDefaultTimeout = () => defaultTimeout
const globalMembershipDetailsUrl = "/rplus/session/api/sbaBenefits/getMembershipContent";
const cancelMembershipReasonUrl = "/rplus/session/api/gms/cancelMembership";
// const customPickUrl = "/rplus/api/gms/getCustomPickSku";
const customPickUrl = "/rplus/session/api/gms/getCustomPickTileData";



/* Manoj: interceptor inspired from CC domain.
    Fix for IE9, which doesnt support response.data. 
    More details  here: https://github.com/axios/axios/issues/265#issuecomment-333014355 */
axios.interceptors.response.use(
    (response) => {
      try {
        if (response && (response.data == null) && (response.config.responseType === 'json')
        && (response.request.responseText != null)) {
          console.debug('response updated, should only happen in ie')
          response.data = JSON.parse(response.request.responseText)
        }
      } catch (e) {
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



/* Pricing call for enroll page */
const getGlobalMembershipDetails = (reqObj) => axios({
  url: globalMembershipDetailsUrl,
  method: 'POST',
  timeout: getDefaultTimeout(),
  data: reqObj,
  responseType: 'json'
});
/* cancel Membership for enroll page */
const sendCancelMembershipReason = (reqObj) => axios({
  url: cancelMembershipReasonUrl,
  method: 'POST',
  timeout: getDefaultTimeout(),
  data: reqObj,
  responseType: 'json'
})

/* Recommendations call for enroll page skus */
const getCustomPickSkus = () =>   axios({
  url: customPickUrl,
  method: 'GET',
  timeout: getDefaultTimeout(),
  responseType: 'json'
});

const api = {
  getGlobalMembershipDetails,
  sendCancelMembershipReason,
  getCustomPickSkus
}

export default api;
