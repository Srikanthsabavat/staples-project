import {
    FETCH_INITIAL_DATA_SUCCESS,
    FETCH_INITIAL_DATA_FAILURE,
} from './action-types';

export const fetchInitialDataState = (state = false, action) => {
    switch(action.type){
        case FETCH_INITIAL_DATA_SUCCESS:
            return true;
        case FETCH_INITIAL_DATA_FAILURE:
            return false;
        default:
            return state;
    }
}

export default {
    fetchInitialDataState
}