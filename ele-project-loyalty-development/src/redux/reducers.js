import {
    RETAIN_ENROLL_FORM_FIELDS
} from './action-types';

const INITIALSTATE = {
    retainEnrollFormFields: {}
};

const loyaltyState = (state = INITIALSTATE, action) => {
    switch (action.type) {
        case RETAIN_ENROLL_FORM_FIELDS:
            return {
                ...state,
                retainEnrollFormFields: action.payload
            };

        default:
            return state;
    }
};

export default {
    loyaltyState
};