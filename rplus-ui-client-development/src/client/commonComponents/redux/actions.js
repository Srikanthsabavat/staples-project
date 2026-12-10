import {
    SHOW_TOAST_BAR,
    TOGGLE_DRAWER,
    TYPES,
} from './action-types';
import { dotcomAnalytics } from '../../common/analytics/dotcomAnalytics';
import CancelMembershipAPI from '../../services/cancelMembership';

/* **************************************
 * SHOW TOASTER BAR
 * PASS BELOW OBJECTS
 *          ShowToaster
 *          Message
 *          Type of notification
 * ************************************** */
export function showToastBar(data) {
    return {
        type: SHOW_TOAST_BAR,
        payload: data
    };
}

/* **************************************
 * IS DRAWER OPEN
 * RETURN OBJECT WITH BELOW BOOLEAN
 *          showSelectOwner
 *          showShipTo
 *          showConfirmPage
 *          Params
 * ************************************** */
export function toggleDrawer(objData) {
    return {
        type: TOGGLE_DRAWER,
        payload: objData
    }
}

/* **************************************
 * LOAD MODAL POP FOR MEMBERSHIP
 * ************************************** */
export function toggleCancelMembership(data) {
    return function (dispatch) {
        return Promise.resolve().then(() => {
            return dispatch({
                type: TYPES.TOGGLE_CANCEL_MEMBERSHIP_MODALPOPUP,
                payload: data
            });
        });
    }
}

export function toggleCancelMembershipSuccess(data) {
    return {
        type: TYPES.TOGGLE_CANCEL_MEMBERSHIP_SUCCESS,
        payload: data
    }
}

export function toggleCancelMembershipNotify(data) {
    return {
        type: TYPES.TOGGLE_CANCEL_MEMBERSHIP_NOTIFY,
        payload: data
    }
}

/* **************************************
 * UPDATE CANCEL MEMBERSHIP REASON
 * ************************************** */
export function cancelMembershipReason(data, dispatch) {
    let payload = null;

    return CancelMembershipAPI.updateCancelMembershipReason(data)
        .then((res) => {
            payload = res.data
            if (payload.status === "success") {
                dotcomAnalytics.handleCancelMembership("CancelMembership", "PAID");
            }
            return dispatch({
                type: TYPES.CANCEL_MEMBERSHIP_REASON,
                payload
            })
        })
        .catch(err => {
            console.error('Error in cancel Membership API call', err);
        })
}
