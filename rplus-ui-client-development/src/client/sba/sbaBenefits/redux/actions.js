import {
    FETCH_GLOBALMEMBERSHIP_DETAILS_SUCCESS,
    FETCH_GLOBALMEMBERSHIP_DETAILS_ERROR,
    FETCH_ACTIVEUSER_DETAILS_SUCCESS,
    FETCH_ACTIVEUSER_DETAILS_ERROR,
    TOGGLE_ERRORSTATUS_NOTIFICATION_FOR_SBA,
    TOGGLE_DATERRORSTATUS_NOTIFICATION_FOR_SBA,
    // FETCH_WORKWINDATA_SUCCESS,
    // FETCH_WORKWINDATA_ERROR,
    FETCH_OWNERDATA_SUCCESS,
    FETCH_OWNERDATA_ERROR,
    FETCH_NEWMEMBERSHIP_USERS_SUCCESS,
    FETCH_NEWMEMBERSHIP_USERS_ERROR,
    FETCH_USER_SHIP_TO_INFO_SUCCESS,
    FETCH_SHIP_TO_ADDRESS,
    UPDATE_SHIP_TO_LOCATION_SUCCESS,
    FETCH_SBABENEFITS_SKU_SUCCESS,
    FETCH_SBABENEFITS_SKU_ERROR
    //   FETCH_SBABENEFITS_SKU_LIST_SUCCESS,
    //   FETCH_SBABENEFITS_SKU_LIST_ERROR
} from './action-types';
import ServiceAPI from './api/service-api';
import ProductTileServiceAPI from '../../common/api/service-api';
import benefitUtils from '../utils/benefitUtils';
import isEmpty from 'lodash/isEmpty';

export function fetchGlobalMembershipDetailsForSBA(dispatch, req) {
    let payload = null;

    return ServiceAPI.getGlobalMembershipDetails(req)
        .then((res) => {
            payload = benefitUtils.getBenefitDetails(res.data);
            dispatch({
                type: FETCH_GLOBALMEMBERSHIP_DETAILS_SUCCESS,
                payload
            });
            dispatch(toggleErrorStatusNotifyForSBA(false));
            dispatch(fetchGlobalMembershipDataError(false));
        })
        .catch((err) => {
            // eslint-disable-next-line no-console
            console.error('Error in Get Global Membership API call', err);
            dispatch(toggleErrorStatusNotifyForSBA(true));
            dispatch(fetchGlobalMembershipDataError(true));
        });
}

export function fetchGlobalMembershipDataError(data) {
    return {
        type: FETCH_GLOBALMEMBERSHIP_DETAILS_ERROR,
        payload: data
    };
}

export function fetchActiveUserDetails(dispatch, req) {
    let payload = null;

    return ServiceAPI.getActiveUsersDetails(req)
        .then((res) => {
            payload = res.data;
            dispatch({
                type: FETCH_ACTIVEUSER_DETAILS_SUCCESS,
                payload
            });
        }).catch((error) => {
            // eslint-disable-next-line no-console
            console.error('Error in fetchActiveUserDetails', error);
            dispatch({
                type: FETCH_ACTIVEUSER_DETAILS_ERROR,
                payload: error
            });

        });
}

export function toggleErrorStatusNotifyForSBA(data) {
    return {
        type: TOGGLE_ERRORSTATUS_NOTIFICATION_FOR_SBA,
        payload: data
    };
}

export function toggleDateErrorStatusNotifyForSBA(data) {
    return {
        type: TOGGLE_DATERRORSTATUS_NOTIFICATION_FOR_SBA,
        payload: data
    };
}

// export function fetchWorkwinDataDetails(dispatch, req) {
//     let payload = null;
//     return ServiceAPI.getMembershipWorkwinsDetails(req).then((response) => {
//         payload = response.data;

//         dispatch({
//             type: FETCH_WORKWINDATA_SUCCESS,
//             payload
//         });

//     }).catch((error) => {
//         console.error('Error in fetchWorkwinDataDetails', error);
//         dispatch({
//             type: FETCH_WORKWINDATA_ERROR,
//             payload: error
//         });

//     });
// }

export function fetchOwnerDataDetails(dispatch, req) {
    let payload = null;
    return ServiceAPI.getOwnerDataDetails(req).then((response) => {
        payload = response.data;

        dispatch({
            type: FETCH_OWNERDATA_SUCCESS,
            payload
        });

    }).catch((error) => {
        // eslint-disable-next-line no-console
        console.error('Error in fetchOwnerDataDetails', error);
        dispatch({
            type: FETCH_OWNERDATA_ERROR,
            payload: error
        });

    });
}

/* **************************************
 * FETCH ACTIVE USER LIST
 * REUSED GUS TEAM SERVICE CALL
 * ************************************** */
export function fetchNewMembershipUsers(dispatch, reqObj, reqParams) {
    let payload = null;

    return ServiceAPI.getNewMembershipUsers(reqObj, reqParams)
        .then((response) => {
            payload = response.data;

            dispatch({
                type: FETCH_NEWMEMBERSHIP_USERS_SUCCESS,
                payload
            });

            return payload;

        }).catch((error) => {
            // eslint-disable-next-line no-console
            console.error('Error in fetchNewMembershipUsers', error);
            dispatch({
                type: FETCH_NEWMEMBERSHIP_USERS_ERROR,
                payload
            });
        });
}

/* **************************************
 * FETCH SHIP TO SELECTED NEW ADDRESS
 * REUSED GUS TEAM SERVICE CALL
 * ************************************** */
export function fetchShipToAddress(dispatch, reqObj, reqParams) {
    let payload = null;

    return ServiceAPI.getUserShipToAddressInfo(reqObj, reqParams).then((response) => {
        payload = response.data;

        dispatch({
            type: FETCH_SHIP_TO_ADDRESS,
            payload
        });

    }).catch((error) => {
        // eslint-disable-next-line no-console
        console.error('Error in fetchNewMembershipUsers', error);
        dispatch({
            type: FETCH_SHIP_TO_ADDRESS,
            payload
        });
    });
}

/* **************************************
 * FETCH SHIPTO LIST PER USER
 * REUSED GUS TEAM SERVICE CALL
 * ************************************** */
export function fetchUserShipToInfo(dispatch, userID, reqParams) {
    let payload = null;

    return ServiceAPI.getUserShipToInfo(userID, reqParams).then((response) => {
        payload = response.data;

        dispatch({
            type: FETCH_USER_SHIP_TO_INFO_SUCCESS,
            payload
        });

        return payload;

    }).catch((error) => {
        // eslint-disable-next-line no-console
        console.error('Error in fetchUserShipToInfo', error);
        dispatch({
            type: FETCH_USER_SHIP_TO_INFO_SUCCESS,
            payload
        });
    });
}

/* **************************************
 * SET SHIP TO INFORMATION
 * POST USER ID AND SHIPT TO ID
 * ************************************** */
export function updateOwnerDetails(dispatch, reqObj, reqParams) {
    let payload = null;

    return ServiceAPI.updateOwnerDetails(reqObj, reqParams).then((response) => {
        payload = response;

        return payload;

        // dispatch({
        //     type: UPDATE_SHIP_TO_LOCATION_SUCCESS,
        //     payload
        // })

    }).catch((error) => {
        // eslint-disable-next-line no-console
        console.error('Error in fetchUserShipToInfo', error);
        dispatch({
            type: UPDATE_SHIP_TO_LOCATION_SUCCESS,
            payload
        });
    });
}


// export function fetchSbaBenefitsSkuInfo(dispatch) {
//     let payload = null;
//     return ServiceAPI.getSbaBenefitsSkuInfo()
//         .then((response) => {
//             payload = response.data;
//             dispatch({
//                 type: FETCH_SBABENEFITS_SKU_LIST_SUCCESS,
//                 payload
//             })
//             return response;

//         }).catch((error) => {
//             console.error('Error in fetchSbaBenefitsSkuInfo call', error);
//             dispatch({
//                 type: FETCH_SBABENEFITS_SKU_LIST_ERROR,
//                 payload: { fetchSbaBenefitsSkuListError: true }
//             })
//         })
// }

export function fetchProductTileInfo(dispatch, skus, serviceContext) {
    let payload = null;
    if (!isEmpty(serviceContext)) {
        return ProductTileServiceAPI.getSBAItemDetails({ serviceContext, 'query': { 'skus': skus, 'inputs': { 'skipInventory': true, 'sparq': true } } })
            .then((response) => {
                payload = response.data;
                dispatch({
                    type: FETCH_SBABENEFITS_SKU_SUCCESS,
                    payload
                });
            })
            .catch((err) => {
                // eslint-disable-next-line no-console
                console.error('Error fetching product tile for SBA Benefits page', err);
                dispatch({
                    type: FETCH_SBABENEFITS_SKU_ERROR,
                    payload: { fetchSbaBenefitsSkuInfoError: true }
                });
            });
    }

}