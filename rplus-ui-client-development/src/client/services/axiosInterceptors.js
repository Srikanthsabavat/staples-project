import axios from 'axios';

const defaultTimeout = 20000;
const getDefaultTimeout = () => defaultTimeout;

//INRERCEPTORS
axios.interceptors.response.use(
    (response) => {
        try {
            if (response && (response.data == null) && (response.config.responseType === 'json')
                && (response.request.responseText != null)) {
                // console.debug('response updated, should only happen in ie')
                response.data = JSON.parse(response.request.responseText)
            }
        }
        catch (e) {
            // console.debug('Axios Interceptor Error', e)
        }
        return response
    },
    (error) => {
        try {
            // console.debug('intercepted eror', error, error.request, error.response)
            if (error && error.response && (error.response.data == null) && (error.config.responseType === 'json')
                && (error.request.responseText != null)) {
                // console.debug('error updated, should only happen in ie')
                error.response.data = JSON.parse(error.request.responseText)
            }
        } catch (e) {
            // console.debug('Axios Interceptor Error', e)
        }
        return Promise.reject(error)
    }
);

const axiosThemes = {
    axios,
    getDefaultTimeout
}

export default axiosThemes;