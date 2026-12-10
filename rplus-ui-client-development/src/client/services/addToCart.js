import AxiosInterceptor from './axiosInterceptors';

const COUPONS_ADD_TO_CART_URL = '/office/supplies/StaplesAddToCart?storeId=10001&ocf=Y&URL=/gms/membershipHub';

const addToCart = (reqObj) => AxiosInterceptor.axios({
    url: COUPONS_ADD_TO_CART_URL,
    method: 'POST',
    timeout: AxiosInterceptor.getDefaultTimeout(),
    params: reqObj,
    responseType: 'json'
});

const services = {
    addToCart
}

export default services;