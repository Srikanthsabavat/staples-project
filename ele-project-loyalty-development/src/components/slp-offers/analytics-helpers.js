import { SLPInvokeAnalytics } from '../../redux/actions';

const toAnalyticsOffer = (offer = {}, fromTab = false) => (
    {
        offerId: offer.id,
        activationId: offer.activationId,
        offerType: offer.details?.offerType,
        offerPoints: offer.details?.name,
        tabValue: !fromTab ? null : offer.isFeaturedOffers ? 'Featured' : offer.details?.offerType === 'TARGETED' ? 'For You' : 'More Offers'
    }
);

export const analyticsActivated = (offer, fromTab = false) => {
    SLPInvokeAnalytics({
        type: 'REWARDS_TRACKING_SUCCESS',
        offerActionType: 'ACTIVATE',
        payload: [toAnalyticsOffer(offer, fromTab)]
    });
};

export const analyticsActivateError = (code) => {
    SLPInvokeAnalytics({
        type: 'REWARDS_TRACKING_ERROR',
        offerActionType: `ACTIVATE`,
        payload: code
    });
};

export const analyticsActivatedAll = (offers = []) => {
    SLPInvokeAnalytics({
        type: 'REWARDS_TRACKING_SUCCESS',
        offerActionType: 'ACTIVATE-ALL',
        payload: offers.map((offer) => toAnalyticsOffer(offer, true))
    });
};

export const analyticsActivateAllError = (code) => {
    SLPInvokeAnalytics({
        type: 'REWARDS_TRACKING_ERROR',
        offerActionType: `ACTIVATE-ALL`,
        payload: code
    });
};
