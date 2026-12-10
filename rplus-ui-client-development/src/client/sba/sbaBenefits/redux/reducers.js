import {
    FETCH_GLOBALMEMBERSHIP_DETAILS_SUCCESS,
    FETCH_GLOBALMEMBERSHIP_DETAILS_ERROR,
    TOGGLE_ERRORSTATUS_NOTIFICATION_FOR_SBA,
    TOGGLE_DATERRORSTATUS_NOTIFICATION_FOR_SBA,
    FETCH_ACTIVEUSER_DETAILS_SUCCESS,
    FETCH_ACTIVEUSER_DETAILS_ERROR,
    FETCH_WORKWINDATA_SUCCESS,
    FETCH_WORKWINDATA_ERROR,
    FETCH_OWNERDATA_SUCCESS,
    FETCH_OWNERDATA_ERROR,
    FETCH_NEWMEMBERSHIP_USERS_SUCCESS,
    FETCH_NEWMEMBERSHIP_USERS_ERROR,
    FETCH_USER_SHIP_TO_INFO_SUCCESS,
    FETCH_SHIP_TO_ADDRESS,
    UPDATE_SHIP_TO_LOCATION_SUCCESS,
    FETCH_SBABENEFITS_SKU_SUCCESS,
    FETCH_SBABENEFITS_SKU_ERROR
    // FETCH_SBABENEFITS_SKU_LIST_SUCCESS,
    // FETCH_SBABENEFITS_SKU_LIST_ERROR
} from './action-types';

import {
    FETCH_INITIAL_DATA_SUCCESS_SBA
} from '../../../common/redux/action-types';

const INITIALSTATE = {
    isLoading: true,
    progDetails: {},
    savings: [],
    membership: {},
    userDetails: {},
    spent: [],
    errors: {},
    errorUserDetails: {},
    errorStatusNotifyForSBA: false,
    errorDateStatusNotifyForSBA: false,
    workwinDetails: {},
    workwinError: {},
    ownerDetails: {},
    ownerDetailsError: {},
    newMembershipUsersList: {},
    newMembershipUsersListError: {},
    shipToList: {},
    shipToNewAddress: {},
    shipToListError: {},
    sbaBenefitsSkus: [],
    fetchSbaBenefitsSkuInfoError: false,
    userVariables: {},
    // fetchSbaBenefitsSkuListSuccess: {},
    //fetchSbaBenefitsSkuListError: {}
};

const sbaBenefits = (state = INITIALSTATE, action) => {
    switch (action.type) {
        case FETCH_GLOBALMEMBERSHIP_DETAILS_SUCCESS:
            return {
                ...state,
                isLoading: false,
                savings: action.payload.savings,
                spent: action.payload.spent,
                membership: action.payload.membership,
                progDetails: action.payload.progDetails ? action.payload.progDetails : action.payload
            }
        case FETCH_GLOBALMEMBERSHIP_DETAILS_ERROR:
            return {
                ...state,
                errors: action.payload
            }
        case FETCH_ACTIVEUSER_DETAILS_SUCCESS:
            return {
                ...state,
                userDetails: action.payload
            }
        case FETCH_ACTIVEUSER_DETAILS_ERROR:
            return {
                ...state,
                errorUserDetails: action.payload
            }
        case TOGGLE_ERRORSTATUS_NOTIFICATION_FOR_SBA:
            return {
                ...state,
                errorStatusNotifyForSBA: action.payload
            }
        case TOGGLE_DATERRORSTATUS_NOTIFICATION_FOR_SBA:
            return {
                ...state,
                errorDateStatusNotifyForSBA: action.payload
            }
        case FETCH_WORKWINDATA_SUCCESS:
            return {
                ...state,
                workwinDetails: action.payload
            }
        case FETCH_WORKWINDATA_ERROR:
            return {
                ...state,
                workwinError: action.payload
            }
        case FETCH_OWNERDATA_SUCCESS:
            return {
                ...state,
                ownerDetails: action.payload
            }
        case FETCH_OWNERDATA_ERROR:
            return {
                ...state,
                ownerDetailsError: action.payload
            }
        case FETCH_NEWMEMBERSHIP_USERS_SUCCESS:
            return {
                ...state,
                newMembershipUsersList: action.payload
            }
        case FETCH_NEWMEMBERSHIP_USERS_ERROR:
            return {
                ...state,
                newMembershipUsersListError: action.payload
            }
        case FETCH_USER_SHIP_TO_INFO_SUCCESS:
            return {
                ...state,
                shipToList: action.payload
            }
        case FETCH_SHIP_TO_ADDRESS:
            return {
                ...state,
                shipToNewAddress: action.payload
            }
        case UPDATE_SHIP_TO_LOCATION_SUCCESS:
            return {
                ...state,
                updateShipToLocation: action.payload
            }
        case FETCH_SBABENEFITS_SKU_SUCCESS:

            return Object.assign({}, state, { sbaBenefitsSkus: action.payload });
        case FETCH_SBABENEFITS_SKU_ERROR:
            return {
                ...state,
                fetchSbaBenefitsSkuInfoError: action.payload.fetchSbaBenefitsSkuInfoError
            }
        case FETCH_INITIAL_DATA_SUCCESS_SBA:
            return {
                ...state,
                ...action.payload.sbaBenefits
            }
        // case FETCH_SBABENEFITS_SKU_LIST_SUCCESS:
        //     return {
        //         ...state,
        //         fetchSbaBenefitsSkuListSuccess: action.payload.fetchSbaBenefitsSkuListSuccess
        // } 
        // case FETCH_SBABENEFITS_SKU_LIST_ERROR:
        //         return {
        //         ...state,
        //         fetchSbaBenefitsSkuListError: action.payload.fetchSbaBenefitsSkuListError
        // } 
        default:
            return state
    }
};

export default {
    sbaBenefits
}
