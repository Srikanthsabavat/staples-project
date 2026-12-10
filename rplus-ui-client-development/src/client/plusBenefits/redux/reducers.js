import {
    FETCH_GLOBALMEMBERSHIP_DETAILS_SUCCESS,
    FETCH_GLOBALMEMBERSHIP_DETAILS_ERROR,
    CANCEL_MEMBERSHIP_REASON,
    TOGGLE_CANCELMEMBERSHIP_OVERLAY,
    FETCH_CUSTOMPICKSKUS_SUCCESS,
    TOGGLE_CANCELMEMBERSHIP_SUCCESS,
    TOGGLE_CANCELMEMBERSHIP_NOTIFICATION,
    FETCH_CUSTOMPICKSKUS_ERROR,
    TOGGLE_ERRORSTATUS_NOTIFICATION,
    TOGGLE_DATERRORSTATUS_NOTIFICATION,
    // TOGGLE_CANCELMEMBERSHIP_CONFIRMATION,
    HOVER_PIECHART_COLOR
} from './action-types';

const INITIALSTATE = {
    isLoading: true,
    progDetails: {},
    savings: [],
    membership: {},
    spent: [],
    cancelMemSuccess: {},
    isCnclMshpVisible: '',
    // cnclMbrshpCnfrmtn: false,
    customPickSkus: [],
    cnclMbrshpScssModal: false,
    cnclMbrshpNotify: false,
    errorStatusNotify: false,
    errorDateStatusNotify: false,
    errors: {},
    fetchcustomPickSKusError: false,
    hoverPieChartColorValue: false
};

const plusBenefitsState = (state = INITIALSTATE, action) => {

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

        case CANCEL_MEMBERSHIP_REASON:
            return {
                ...state,
                isLoading: false,
                cancelMemSuccess: action.payload
            }

        case TOGGLE_CANCELMEMBERSHIP_OVERLAY:
            return {
                ...state,
                //isLoading: false,
                isCnclMshpVisible: action.payload
            }
        case FETCH_CUSTOMPICKSKUS_SUCCESS:
            return Object.assign({}, state, { customPickSkus: action.payload });

        case TOGGLE_CANCELMEMBERSHIP_SUCCESS:
            return {
                ...state,
                cnclMbrshpScssModal: action.payload
            }

        case TOGGLE_CANCELMEMBERSHIP_NOTIFICATION:
            return {
                ...state,
                cnclMbrshpNotify: action.payload
            }
        case TOGGLE_ERRORSTATUS_NOTIFICATION:
            return {
                ...state,
                errorStatusNotify: action.payload
            }
        case TOGGLE_DATERRORSTATUS_NOTIFICATION:
            return {
                ...state,
                errorDateStatusNotify: action.payload
            }

        case FETCH_GLOBALMEMBERSHIP_DETAILS_ERROR:
            return {
                ...state,
                errors: action.payload
            }
        case FETCH_CUSTOMPICKSKUS_ERROR:
            return {
                ...state,
                fetchCustomPickSkusError: action.payload
            }
        case HOVER_PIECHART_COLOR:
            return {
                ...state,
                hoverPieChartColorValue: action.payload
            }
        default:
            return state
    }
}

export default {
    plusBenefitsState
}