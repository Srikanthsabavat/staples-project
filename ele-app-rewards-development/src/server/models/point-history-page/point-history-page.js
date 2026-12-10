import LoyaltyService from '../../services/loyalty/loyaltyService';
import PointHistoryServices from "../../../services/rewards/PointHistoryServices";
import AESCryptoEncryption from '../../../services/common/AESCryptoEncryption';
import TierCService from '../../services/loyalty/tiercService';
import { IrisLog } from 'iris-node-common';

const getPointHistoryData = async (options) => {

  try {
    const loyaltyService = new LoyaltyService('', options).context(options);
    const pointHistoryService = new PointHistoryServices('', options).context(options);
    const rewardsNumber = await loyaltyService.getRewardsNumber(options);
    const rewardsNumberEncrypted = AESCryptoEncryption.encrypt(rewardsNumber.toString());
    const tierCService = new TierCService(options);

    if (rewardsNumber) {
      const [pointHistoryResponse, accountInfoData] = await Promise.all([pointHistoryService.getPointHistory(), tierCService.getAccountInfo(rewardsNumber)]) ;
      return {
        rewardsNumber,
        rewardsNumberEncrypted,
        results: {
          ...pointHistoryResponse
        },
        accountInfo: accountInfoData.success ? accountInfoData.accounts[0] : { error: accountInfoData.code }
      }
    } else {
      throw 'Rewards number not found'
    }
  }

  catch (error) {

    IrisLog.error('POINT-HISTORY-PAGE-DATA-FETCH_FAILURE', error, {
      headers: IrisLog.pickHeaders(options?.request),
    });

    return {
      errorPage: {
        code: error.statusCode || 500,
        message: 'Unable to load point history page' || error
      }
    }
  }

}

export default {
  getPointHistoryData
}