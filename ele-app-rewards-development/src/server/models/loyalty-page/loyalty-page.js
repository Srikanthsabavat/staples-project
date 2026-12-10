import { logError } from '../common/logging';
import { IrisLog } from 'iris-node-common';
import LoyaltyService from '../../services/loyalty/loyaltyService';
import TierCService from '../../services/loyalty/tiercService';
import FavoritesService from '@euf/ele-loyalty/lib/services/slp/favoritesService.js';
import AESCryptoEncryption from '../../../services/common/AESCryptoEncryption';
import OffersService from '@euf/ele-loyalty/lib/services/slp/offersService';

//GET AccountInfo
const getAccountInfo = async (tierCService, rewardsNumber, request) => {
  try {
    const accountInfo = await tierCService.getAccountInfo(rewardsNumber);
    const rewardsNumberEncrypted = AESCryptoEncryption.encrypt(rewardsNumber.toString());
    if (accountInfo?.success
      && accountInfo?.code === 'GRS_SUCCESS_LOOKUP_REWARDS'
      && accountInfo?.accounts?.length > 0) {

      return {
        rewardsNumberEncrypted,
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
    logError(`LOYALTY-PAGE-DATA-FETCH_FAILURE`, error, request);
    return {
      accountInfo: {
        error: error.message
      }
    }
  }
};

const getLoyaltyPageData = async (options) => {

  const loyaltyService = new LoyaltyService('', options).context(options);
  const offersReq = { ...options, query: { isGuest: 'true' } };
  const tempOffersService = new OffersService(offersReq);

  try {
    const rewardsNumber = await loyaltyService.getRewardsNumber(options);
    if (rewardsNumber) {
      const tierCService = new TierCService(options);
      const favoritesPromise = new FavoritesService(options).getSelectedFavorites().then((results) => ({ favorites: (results?.results ?? []).filter(({ subscribed }) => subscribed) } ));
      const offersPromise = tempOffersService.getOffers().then((results) => ({ offers: results } ));

      const loyaltyPagePromises = [
        getAccountInfo(tierCService, rewardsNumber, options?.request),
        favoritesPromise,
        offersPromise
      ];

      const loyaltyPageResponse = await Promise.all(loyaltyPagePromises);

      return {
        rewardsNumber,
        ...loyaltyPageResponse.reduce((data, result) => ({
          ...data,
          ...result
        }), {})
      }
    } else {
      throw 'Rewards number not found'
    }
  }

  catch (error) {

    IrisLog.error('LOYALTY-PAGE-DATA-FETCH_FAILURE', error, {
      headers: IrisLog.pickHeaders( options?.request),
    });

    return {
      errorPage: {
        code: error.statusCode || 500,
        message: 'Unable to load loyalty center page' || error
      }
    }
  }
}

export default {
  getLoyaltyPageData
}