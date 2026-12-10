import {
    FETCH_INITIAL_DATA_SUCCESS,
    FETCH_INITIAL_DATA_FAILURE,
    FETCH_INITIAL_DATA_SUCCESS_SBA
} from './action-types';

// initial data fetching result actions SPA
export const fetchInitialDataSuccess = () => ({
    type: FETCH_INITIAL_DATA_SUCCESS
});

export const fetchInitialDataFailure = () => ({
    type: FETCH_INITIAL_DATA_FAILURE
});

export const fetchInitialDataSuccessSBA = (data) => ({
    type: FETCH_INITIAL_DATA_SUCCESS_SBA,
    payload: data
});