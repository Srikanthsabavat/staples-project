import { createSelector } from 'reselect';
import Constants from '../../constants/static';

export const getLocale = () => 'en_US';

export const getConstants = createSelector(
    getLocale, (locale = 'en_US') => {
        return Constants.sbaBenefits[locale]
    }
)

export const getProgramInfo = (state) => state && state.progDetails;
export const getSavingsInfo = (state) => state && state.savings;
export const getSpentInfo = (state) => state && state.spent;
export const getMembershipInfo = (state) => state && state.membership;
export const getErrorStatusNotifyForSBA = (state) => state && state.errorStatusNotifyForSBA;
export const getDateErrorStatusNotifyForSBA = (state) => state && state.errorDateStatusNotifyForSBA;
export const getNodataErrorStatusNotifyForSBA = (state) => state && state.errorNoDataStatusNotifyForSBA
export const getSiteVariables = (state) => state && state.siteVariables;
export const getUserDetails = (state) => state && state.userDetails;
export const getWorkwinDetails = (state) => state && state.workwinDetails;
export const getOwnerDetails = (state) => state && state.ownerDetails;
//New MemebershipOwnerList
export const getNewMembershipUsersList = (state) => state && state.newMembershipUsersList;
//Shipto
export const getShipToInfoPerUser = (state) => state && state.shipToList;
export const shipToAddress = (state) => state && state.shipToNewAddress;
//ShipTo confirm
export const updateShipToLocation = (state) => state && state.updateShipToLocation;

export const getSbaBenefitsSkuInfo = (state) => state && state.sbaBenefitsSkus;
export const getSbaBenefitsSkuInfoError = (state) => state && state.fetchSbaBenefitsSkuInfoError;

// export const getSbaBenefitsSkuListInfo = (state) => state && state.fetchSbaBenefitsSkuListSuccess;
// export const getSbaBenefitsSkuInfoListError = (state) => state && state.fetchSbaBenefitsSkuListError;


const getSiteVariable = (prop) => createSelector(
    getSiteVariables,
    (obj) => obj[prop]
);

export const isProd = getSiteVariable("isProd");
export const isDev = createSelector([isProd], (env) => !env);
export const getHyphenatedLocale = getSiteVariable('hyphenatedLocale')
export const getEnvironment = getSiteVariable('env')
