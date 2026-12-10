import GetMembershipContentAPI from '../getMembershipContent';
import isEmpty from 'lodash/isEmpty';
import { TYPES_MEMBERSHIP_CONTENT } from '../redux/apiTypes';

export function fetchMembershipContent(dispatch, req) {
    let payload = null;
    return GetMembershipContentAPI.getMembershipContent(req)
        .then((response) => {
            if (!isEmpty(response) && !isEmpty(response.data)) {
                payload = response.data;
                dispatch({
                    type: TYPES_MEMBERSHIP_CONTENT.FETCH_MEMBERSHIP_CONTENT,
                    payload
                });
                dispatch({
                    type: TYPES_MEMBERSHIP_CONTENT.FETCH_MEMBERSHIP_CONTENT_ERROR,
                    payload: {}
                });
                return payload;
            }

        }).catch((error) => {
            console.error('Error in Membershipcontent call', error);
            dispatch({
                type: TYPES_MEMBERSHIP_CONTENT.FETCH_MEMBERSHIP_CONTENT_ERROR,
                payload: { error: true }
            });
        })
}