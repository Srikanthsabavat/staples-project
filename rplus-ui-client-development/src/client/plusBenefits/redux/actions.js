import {
    FETCH_GLOBALMEMBERSHIP_DETAILS_SUCCESS,
    FETCH_GLOBALMEMBERSHIP_DETAILS_ERROR,
    CANCEL_MEMBERSHIP_REASON,
    TOGGLE_CANCELMEMBERSHIP_OVERLAY,
    //  TOGGLE_CANCELMEMBERSHIP_CONFIRMATION,
    FETCH_CUSTOMPICKSKUS_SUCCESS,
    TOGGLE_CANCELMEMBERSHIP_SUCCESS,
    TOGGLE_CANCELMEMBERSHIP_NOTIFICATION,
    FETCH_CUSTOMPICKSKUS_ERROR,
    TOGGLE_ERRORSTATUS_NOTIFICATION,
    TOGGLE_DATERRORSTATUS_NOTIFICATION,
    HOVER_PIECHART_COLOR
} from './action-types';
import ServiceAPI from './api/service-api';
import benefitUtils from '../utils/benefitUtils';
import { dotcomAnalytics } from '../../common/analytics/dotcomAnalytics';

export function fetchGlobalMembershipDetails(dispatch, req) {
    let payload = null;

    return ServiceAPI.getGlobalMembershipDetails(req)
        .then((res) => {
            payload = benefitUtils.getBenefitDetails(res.data);
            dispatch({
                type: FETCH_GLOBALMEMBERSHIP_DETAILS_SUCCESS,
                payload
            });
            dispatch(toggleErrorStatusNotify(false));
            dispatch(fetchGlobalMembershipDataError(false));
            return payload;
        })
        .catch((err) => {
            console.error('Error in Get Global Membership API call', err);
            dispatch(toggleErrorStatusNotify(true));
            dispatch(fetchGlobalMembershipDataError(true));
        });
}

export function fetchGlobalMembershipDataError(data) {
    return {
        type: FETCH_GLOBALMEMBERSHIP_DETAILS_ERROR,
        payload: data
    };
}

export function toggleCancelOverlay(data) {
    return function (dispatch) {
        return Promise.resolve().then(() => dispatch({
            type: TOGGLE_CANCELMEMBERSHIP_OVERLAY,
            payload: data
        }));
    };
}

export function toggleCnclMbrshpscss(data) {
    return {
        type: TOGGLE_CANCELMEMBERSHIP_SUCCESS,
        payload: data
    };
}

export function toggleCnclMbrshpNotify(data) {
    return {
        type: TOGGLE_CANCELMEMBERSHIP_NOTIFICATION,
        payload: data
    };
}

export function cancelMemReason(data, dispatch) {
    let payload = null;

    return ServiceAPI.sendCancelMembershipReason(data).then((res) => {
        payload = res.data;
        if (payload.status === 'success') {
            dotcomAnalytics.handleCancelMembership('plusBenefits', 'PAID');
        }
        return dispatch({
            type: CANCEL_MEMBERSHIP_REASON,
            payload
        });
    })
        .catch((err) => {
            console.error('Error in cancel Membership API call', err);
        });
}

export function fetchCustompickSkus(dispatch) {
    let payload = null;
    return ServiceAPI.getCustomPickSkus().then((response) => {
        payload = response.data;
        dispatch({
            type: FETCH_CUSTOMPICKSKUS_SUCCESS,
            payload
        });

    }).catch((error) => {
        console.error('Error in fetchCustompickSkuscall', error);
        dispatch({
            type: FETCH_CUSTOMPICKSKUS_ERROR,
            payload: true
        });
    });
}

export function toggleErrorStatusNotify(data) {
    return {
        type: TOGGLE_ERRORSTATUS_NOTIFICATION,
        payload: data
    };
}

export function toggleDateErrorStatusNotify(data) {
    return {
        type: TOGGLE_DATERRORSTATUS_NOTIFICATION,
        payload: data
    };
}

export function hoverPieChartColor(data) {
    return {
        type: HOVER_PIECHART_COLOR,
        payload: data
    };
}
