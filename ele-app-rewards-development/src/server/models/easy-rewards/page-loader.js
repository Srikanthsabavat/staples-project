import { AppConfig, IrisLog } from 'iris-node-common';
import TierCService from '../../services/easy-rewards/tier-c-service';
import RewardsNumberService from '../../services/easy-rewards/rewards-number-service';

const loadPageData = (req, res) => {
    const tierCService = new TierCService(req).context(req);
    const loadCommon = req.query.loadCommon === 'true';
    const loadHistory = req.query.loadHistory === 'true';
    const pageName = req.path?.replace?.('/', '') || 'loyaltycenter';
    const easyrewardsoverviewUrl = AppConfig.get('applicationConfig:pageurl:easyRewardsProgramOverview');

    return new RewardsNumberService(req)
        .getRewardsNumber()
        .then((rewardsNumber) => {
            if (!rewardsNumber) {
                IrisLog.error('EASY_REWARDS_PAGE_LOADER', new Error(`No rewards number found, redirecting to easy rewards overview page (${easyrewardsoverviewUrl}).`));
                return res.status(302).send({
                    Name: 'RedirectHandler',
                    status: 302,
                    path: easyrewardsoverviewUrl
                });
            }
            const loaders = [];
            if (loadCommon) {
                loaders.push(
                    tierCService.getAccountInfo(rewardsNumber)
                        .then((accountInfoData) => {
                            if (accountInfoData.success) {
                                return { accountInfo: accountInfoData.accounts[0] };
                            } else {
                                throw new Error(accountInfoData.code || 'Unknown error fetching account information');
                            }
                        })
                );
            }

            if (pageName === 'pointhistory' && loadHistory) {
                loaders.push(
                    tierCService.getPointsHistory(0, 20, rewardsNumber)
                        .then((pointHistoryData) => ({ pointsHistory: pointHistoryData }))
                );
            }

            return Promise.all(loaders)
                .then((loadedData) => loadedData.reduce((data, result) => ({ ...data, ...result }), {}))
                .then((response) => res.json(response));
        })
        .catch((error) => {
            IrisLog.error(`Error loading data for ${pageName} with loadCommon=${loadCommon}:`, error);
            return res.status(500).json({ error: 'Failed to load page data' });
        });
};

export default loadPageData;