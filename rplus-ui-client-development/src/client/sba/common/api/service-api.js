import axios from 'axios';

const defaultTimeout = 20000
const getDefaultTimeout = () => defaultTimeout
const conveyorUrl = "/rplus/session/api/client/findContent";
const qsrUrl = "/rplus/session/api/quarterlySavings/getQSS";
const sbaItemServiceUrl = "/rplus/session/api/productTileProxy/getProductTileData";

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

const fetchContent = (reqObj) => axios({
  url: conveyorUrl,
  method: 'POST',
  timeout: getDefaultTimeout(),
  data: reqObj,
  responseType: 'json'
})

const fetchQsrContent = (reqObj) => axios({
  url: qsrUrl + "?year=" + reqObj.year + "&quarter=" + reqObj.quarter,
  method: 'GET',
  timeout: getDefaultTimeout()
})

const getSBAItemDetails = (reqObj) => axios({
  url: sbaItemServiceUrl,
  method: 'POST',
  data: reqObj,
  timeout: getDefaultTimeout(),
  responseType: 'json'
})
const api = {
  fetchContent,
  fetchQsrContent,
  getSBAItemDetails
}

export default api;
