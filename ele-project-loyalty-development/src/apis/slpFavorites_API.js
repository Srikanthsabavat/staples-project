import client from './axios-instance';
import { sessionPath } from './utils';

const getSelectedFavorites = (apiProxy) => client({
    url: `${sessionPath(apiProxy)}/slpFavoritesProxy/selectedFavorites`,
    method: 'GET'
});

const manageFavorites = (apiProxy, data) => client({
    url: `${sessionPath(apiProxy)}/slpFavoritesProxy/manageFavorites`,
    method: 'POST',
    data
});

const services = {
    getSelectedFavorites,
    manageFavorites
};

export default services;
