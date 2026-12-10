import {
    SHOW_TOAST_BAR,
    TOGGLE_DRAWER,
    TYPES,
} from './action-types';

const INITIALSTATE = {
    toastBar: {},
    toggleMembershipDrawer: {},
    isCancelMembershipModalOpen: false
};

const sharedState = (state = INITIALSTATE, action) => {
    switch (action.type) {
        case SHOW_TOAST_BAR:
            return {
                ...state,
                toastBar: action.payload
            }
        case TOGGLE_DRAWER:
            return {
                ...state,
                toggleMembershipDrawer: action.payload
            }
        case TYPES.TOGGLE_CANCEL_MEMBERSHIP_MODALPOPUP:
            return {
                ...state,
                isCancelMembershipModalOpen: action.payload
            }
        case TYPES.CANCEL_MEMBERSHIP_REASON:
            return {
                ...state,
                isLoading: false,
                cancelMembershipSuccess: action.payload
            }
        default:
            return state;
    }
}

export default {
    sharedState
}