import AutoRenew from '../setAutoRenew';
import isEmpty from 'lodash/isEmpty';

export function setAutoRenew(reqParams) {
    let payload = null
    return AutoRenew.setAutoRenew(reqParams)
        .then((response) => {
            if (!isEmpty(response)) {
                payload = response.data;
            }
            return payload;
        }).catch((error) => {
            console.error('Error in Add to cart call', error);
        })
}