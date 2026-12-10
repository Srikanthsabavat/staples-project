import client from './axios-instance';
import { sessionPath } from './utils';

const OfferParams = (isFeaturedOffers, offerType, offerId, offsetLimit) => ({
    'offerType': offerType,
    'offerId': offerId,
    'featured': isFeaturedOffers,
    'offsetLimit': offsetLimit
});

const getOffers = (apiProxy, offerType, isFeaturedOffers, offerId, offsetLimit) => client({
    url: `${sessionPath(apiProxy)}/slpOffersProxy/offers`,
    method: 'GET',
    params: OfferParams(isFeaturedOffers, offerType, offerId, offsetLimit )
});

const getOffersById = (apiProxy, offerId) => client({
    url: `${sessionPath(apiProxy)}/slpOffersProxy/offers`,
    method: 'GET',
    params: { offerId }
});

const manageOffers = (apiProxy, offerIds) => client({
    url: `${sessionPath(apiProxy)}/slpOffersProxy/manageOffers`,
    method: 'POST',
    data: {
        'campaignIds': offerIds
    }
});

const services = {
    getOffers,
    manageOffers,
    getOffersById
};

export default services;
