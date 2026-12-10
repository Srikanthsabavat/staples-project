import { logError } from '../common/logging';
import { IrisLog } from 'iris-node-common';
import LoyaltyService from '../../services/loyalty/loyaltyService';
import TierCService from '../../services/loyalty/tiercService';

const logTag = `SUBPROGRAM-PAGE-SLP`;

//GET AccountInfo
const getAccountInfo = async (tierCService, rewardsNumber, request) => {
  try {
    const accountInfo = await tierCService.getAccountInfo(rewardsNumber);
    if (accountInfo?.success
      && accountInfo?.code === 'GRS_SUCCESS_LOOKUP_REWARDS'
      && accountInfo?.accounts?.length > 0) {

      return {
        accountInfo: accountInfo?.accounts[0]
      }

    } else {
      return {
        accountInfo: {
          error: accountInfo.code
        }
      };
    }

  } catch (error) {
    logError(logTag, error, request);
    return {
      accountInfo: {
        error: error.message
      }
    }
  }
};

const getPageData = async (options) => {

  const loyaltyService = new LoyaltyService('', options).context(options);

  try {
    const rewardsNumber = await loyaltyService.getRewardsNumber(options);
    console.log("SUBPROGRAM REWARDS NUMBER:", rewardsNumber);
    if (rewardsNumber) {
      const tierCService = new TierCService(options);

      const pagePromises = [
        getAccountInfo(tierCService, rewardsNumber, options?.request)
      ];

      const response = await Promise.all(pagePromises);

      return {
        rewardsNumber,
        ...response.reduce((data, result) => ({
          ...data,
          ...result
        }), {})
      }
    } else {
        const userInfo = await loyaltyService.getUserInfo();
        return { unenrolled: true, contact: userInfo?.contact };
    }
  }

  catch (error) {

    IrisLog.error(logTag, error, {
      headers: IrisLog.pickHeaders( options?.request),
    });

    return {
      errorPage: {
        code: error.statusCode || 500,
        message: 'Unable to load subprogram page' || error
      }
    }
  }
}

export default {
  getPageData
}