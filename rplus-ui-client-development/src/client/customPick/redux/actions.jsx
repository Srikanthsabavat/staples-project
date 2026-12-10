import customPickRecommendationAPI from '../../services/recommendCustomPick';
import {
    LOAD_SELECTED_CUSTOM_PICKS,
    SELECTION_COMPLETED,
    INITIAL_DATA_FAILED,
    INITIAL_DATA_LOADED
} from './actionTypes';

export function loadSelectedCustomPicks(dispatch, req) {
    return customPickRecommendationAPI.getSelectedCustomPicks(req)
        .then((res) => {
            dispatch({
                type: LOAD_SELECTED_CUSTOM_PICKS,
                payload: res['data']
            });
            return res.data;
        }).catch((err) => {
            // eslint-disable-next-line no-console
            console.log(err);
            return undefined;
        });
}

export const setCustomPicksAction = (data) => ({ type: LOAD_SELECTED_CUSTOM_PICKS, payload: data });

export function submitSelectedCustomPicks(dispatch, req) {
    return customPickRecommendationAPI.getSubmittedCustomPicks(req)
        .then((res) => {
            dispatch({
                type: LOAD_SELECTED_CUSTOM_PICKS,
                payload: res['data']
            });
            return res.data;
        })
        .catch((err) => {
            // eslint-disable-next-line no-console
            console.log(err);
            // Undefined return value denotes error to consumer:
            return undefined;
        });
}

export function changeSelectedCustomPicks(dispatch, req) {
    dispatch({
        type: LOAD_SELECTED_CUSTOM_PICKS,
        payload: req
    });
}

export function showSelectionCompleted(dispatch, successful, errorMesg) {
    dispatch({
        type: SELECTION_COMPLETED,
        payload: { show: true, successful:successful, errorMesg:errorMesg }
    });
}

export function hideSelectionCompleted(dispatch) {
    dispatch({
        type: SELECTION_COMPLETED,
        payload: { show: false }
    });
}

export const initialDataLoaded = (data) => ({
    type: INITIAL_DATA_LOADED,
    payload: data
});

export const initialDataFailed = () => ({
    type: INITIAL_DATA_FAILED,
});
