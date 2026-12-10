import { TYPES_MEMBERSHIP_CONTENT } from './apiTypes';

const INTIAL_API_STATE = {
    membershipContent: {},
    membershipContentError: {}
};

const apiState = (state = INTIAL_API_STATE, action) => {

    switch (action.type) {

        case TYPES_MEMBERSHIP_CONTENT.FETCH_MEMBERSHIP_CONTENT:
            return {
                ...state,
                membershipContent: action.payload
            }

        case TYPES_MEMBERSHIP_CONTENT.FETCH_MEMBERSHIP_CONTENT_ERROR:
            return {
                ...state,
                membershipContentError: action.payload
            }

        default:
            return state;
    }
};

export default {
    apiState
}; 