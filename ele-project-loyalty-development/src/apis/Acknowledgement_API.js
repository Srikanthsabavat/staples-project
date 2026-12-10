import client from './axios-instance';

/***************************************
 * REWARDS ACKNOWLEDGEMENT API INFO
 ***************************************/
const acknowledgement_API = (reqObj, apiProxy) => client({
    url: `/${apiProxy}/session/api/acknowledgementProxy/acknowledgement`,
    method: 'POST',
    data: reqObj
});

const services = {
    acknowledgement_API
};

export default services;
