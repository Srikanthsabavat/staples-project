import LoyaltyPage from './loyalty-page/loyalty-page';
import PointPage from './point-history-page/point-history-page';
import SubprogramPage from './subprogram-page/subprogram-page';
import { AppConfig, IrisLog } from 'iris-node-common';
import { Util } from '@euf/cc-base/dist/api/util';
import MembershipService from '../../services/membership/GetMembershipService';
import easyRewardsPageLoader from './easy-rewards/page-loader';
const express = require('express');

// eslint-disable-next-line new-cap
const router = express.Router();

const getRewardsNumber = async (request) => {
    try {
        const membershipService = new MembershipService('', request).context(request);
        const rewardsNumber = await membershipService.getRewardsNumberFromSession(request);
        return rewardsNumber;
    } catch (error) {
        IrisLog.error(`LOYALTY-PAGE-ClIENT-ROUTER-REWARDSNUMBER-FAILURE: Unable to load pages`, error, {
            error: Util.clearError(error),
            headers: IrisLog.pickHeaders(request)
        });
        return null;
    }
};

const createHandler = (loader, requireRewardsNumber=true) => (async (req, res) => {
    const rewardsNumber = await getRewardsNumber(req);
    const easyrewardsoverviewUrl = AppConfig.get('applicationConfig:pageurl:easyRewardsProgramOverview');

    if (requireRewardsNumber && (!rewardsNumber || Object.keys(rewardsNumber).length === 0 && rewardsNumber.constructor === Object)) {
        const redirectStatus = 302;
        return res.status(redirectStatus).send({
            Name: 'RedirectHandler',
            status: redirectStatus,
            path: easyrewardsoverviewUrl
        });
    }

    const modelData = await loader(req);
    res.send(modelData);
});

const handlers = {
    LOYALTY_CENTER: createHandler(LoyaltyPage.getLoyaltyPageData),
    POINT_HISTORY: createHandler(PointPage.getPointHistoryData),
    SUBPROGRAM: createHandler(SubprogramPage.getPageData, false),
    ENROLL_TEST: createHandler(SubprogramPage.getPageData, false),
};

// Legacy routes for the loyalty client router
router.get('/grs/rewards/sr/loyaltycenter', handlers.LOYALTY_CENTER);
router.get('/grs/rewards/enrollTest', handlers.ENROLL_TEST);
router.get('/grs/rewards/sr/pointhistory', handlers.POINT_HISTORY);

// Current routes for the loyalty client router
router.get('/(loyaltycenter|pointhistory)', easyRewardsPageLoader);
router.get('/grs/rewards/subprogram/:companyName', handlers.SUBPROGRAM);

module.exports = router;
