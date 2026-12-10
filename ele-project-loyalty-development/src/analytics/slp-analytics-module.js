import isFunction from 'lodash/isFunction';
import get from 'lodash/get';
import isEmpty from 'lodash/isEmpty';
import isNull from 'lodash/isNull';
import root from 'window-or-global';

const SLP_PAGE_NAME = 'freeloyaltyrewardscenter-new';

const isAnalyticsAvailable = () => {
    try {
        return !!root.ae
        && !!root.ae.adapter
        && !!root.ae.adapter.contentloaded;
    } catch (error) {
        console.error('FAILED to call content loaded!', error);
        return false;
    }
};

const rewardsTracking = (model) => {
    if (isFunction(get(root, 'ae.adapter.rewardTracking'))) {
        try {
            root.ae.adapter.rewardTracking(model);
        } catch (error) {
            console.error('FAILED to call rewardsTracking!', error);
        }
    }
};

const rewardsSignUp = (model) => {
    if (isFunction(get(root, 'ae.adapter.rewardSignup'))) {
        try {
            root.ae.adapter.rewardSignup(model ?? {});
        } catch (error) {
            console.error('FAILED to call rewardsSignUp!', error);
        }
    }
};

const linkTrack = (payload) => {
    if (isFunction(get(root, 'ae.adapter.linkTrack'))) {
        try {
            root.ae.adapter.linkTrack({
                type: 'GENERIC_LINK',
                payload: payload ?? {}
            });
        } catch (error) {
            console.error('FAILED to call linkTrack!', error);
        }
    }
};

const handleSuccess = (model) => {
    if (isFunction(get(root, 'ae.adapter.handleSuccess'))) {
        try {
            root.ae.adapter.handleSuccess(model);
        } catch (error) {
            console.error('FAILED to call handleSuccess!', error);
        }
    }
};

const getPageName = () => get(root, 'Analytics.traffic.pagename') ?? SLP_PAGE_NAME;

const invokeAdapter = (obj) => {
    if (!analyticsModule) {
        throw new Error('Analytics instance is not available');
    }

    if (isEmpty(obj) || isNull(obj)) {
        throw new Error('Analytics model is not available');
    }

    switch (obj.type) {
        case 'LINK_TRACK':
            linkTrack(obj.payload);
            break;

        case 'REWARDS_SIGNUP_SUCCESS':
            rewardsSignUp({
                type: 'REWARD_JOIN',
                message: 'SUCCESS',
                payload: obj?.payload
            });
            break;

        case 'REWARDS_SIGNUP_ERROR':
            rewardsSignUp({
                type: 'REWARD_JOIN',
                message: 'ERROR',
                errors: {
                    code: 500,
                    descriptions: 'Unable to signup for easy rewards'
                }
            });
            break;

        case 'REWARDS_TRACKING_SUCCESS':
            rewardsTracking({
                type: obj?.offerActionType,
                message: 'SUCCESS',
                payload: obj?.payload ?? []
            });
            break;

        case 'REWARDS_TRACKING_ERROR':
            rewardsTracking({
                type: obj?.offerActionType,
                message: 'ERROR',
                payload: {
                    errors: [{
                        code: 500,
                        desc: `${obj?.payload} Unable to activate offers`
                    }]
                }
            });
            break;

        case 'BONUS_CATEGORIES_SUCCESS':
            handleSuccess({
                type: 'BONUS-CATEGORIES',
                message: 'SUCCESS',
                payload: {
                    pageName: getPageName(),
                    ...obj?.payload
                }
            });
            break;

        case 'BONUS_CATEGORIES_ERROR':
            handleSuccess({
                type: 'BONUS-CATEGORIES',
                message: 'ERROR',
                payload: {
                    pageName: getPageName(),
                    ...obj?.payload
                }
            });
            break;

        default:
            console.warn('Unknown analytics type');
            break;
    }
};

const analyticsModule = {
    invokeAdapter,
    isAnalyticsAvailable
};

export default analyticsModule;
