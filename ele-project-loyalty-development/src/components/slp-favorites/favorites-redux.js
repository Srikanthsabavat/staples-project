import { useDispatch } from 'react-redux';
import slpFavorites_API from '../../apis/slpFavorites_API';
import { useCallback } from 'react';

const UPDATE_FAVORITES = 'UPDATE_FAVORITES';

const INITIAL_STATE = {};

export const favoritesSlice = (state = INITIAL_STATE, action) => {
    switch (action.type) {
        case UPDATE_FAVORITES:
            return {
                ...state,
                ...action.payload
            };

        default: return state;
    }
};

export const useUpdateFavorites = (apiProxy = 'rewards') => {
    const dispatch = useDispatch();

    const updateFavorites = useCallback(async () => {
        try {
            const results = await slpFavorites_API.getSelectedFavorites(apiProxy);
            const favorites = (results?.data?.results ?? []).filter(({ subscribed }) => subscribed);

            dispatch({
                type: UPDATE_FAVORITES,
                payload: { favorites }
            });

            return { favorites };
        } catch (error) {
            console.error('Failed to update favorites:', error);
            throw error; // Re-throw the error so that the caller can handle it if necessary
        }
    }, [apiProxy, dispatch]);

    return updateFavorites;
};
