import { createSelector } from 'reselect';
import Constants from '../../constants/static';

export const getLocale = () => 'en_US';

export const getConstants = createSelector(
    getLocale, (locale = 'en_US') => Constants.plusBenefits[locale]
);

export const getProgramInfo = (state) => state && state.progDetails;
export const getSavingsInfo = (state) => state && state.savings;
export const getSpentInfo = (state) => state && state.spent;
export const getMembershipInfo = (state) => state && state.membership;
export const getCnclMshipVisibility = (state) => state && state.isCnclMshpVisible;
export const getCancelMembershipSuccess = (state) => state && state.cancelMemSuccess;
export const getCustomPickskus = (state) => state && state.customPickSkus;
export const getSiteVariables = (state) => state && state.siteVariables;
export const getCnclMshipSuccessModal = (state) => state && state.cnclMbrshpScssModal;
export const getCnclMbrshpNotify = (state) => state && state.cnclMbrshpNotify;
export const getfetchcustomPickSKusError= (state) => state && state.fetchcustomPickSKusError;
export const getErrorStatusNotify = (state) => state && state.errorStatusNotify;
export const getDateErrorStatusNotify = (state) => state && state.errorDateStatusNotify;
export const getHoverPieChartColor = (state) => state && state.hoverPieChartColorValue;

const getSiteVariable = (prop) => createSelector(
    getSiteVariables,
    (obj) => obj[prop]
);

export const isProd = getSiteVariable('isProd');
export const isDev = createSelector([isProd], (env) => !env);
export const getHyphenatedLocale = getSiteVariable('hyphenatedLocale');
export const getEnvironment = getSiteVariable('env');

