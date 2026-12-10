
export const BPC_TERMS = { experience: 'BpcTermsDrawer', index: 'bpc-terms', customFormat: true };
export const BPC_TERMS_V2 = { experience: 'BpcTermsDrawerV2', index: 'bpc-terms-index' };
export const PLUS_TERMS = { experience: 'PlusTermsDrawer', index: 'plus-terms-index' };
export const DOTCOM_TERMS = { experience: 'DotcomTermsDrawer', index: 'dotcom-terms-index' };
export const SLP_TERMS = { experience: 'EasyRewardsTermsDrawer', index: 'easy-rewards-terms-index' };
export const SBO_TERMS = { experience: 'EasyRewardsPlusTermsDrawer', index: 'easy-rewards-plus-terms-index' };

const VALID_TERMS = [SLP_TERMS, DOTCOM_TERMS, PLUS_TERMS, BPC_TERMS_V2, BPC_TERMS, SBO_TERMS];
export const TERMS_INDECES = VALID_TERMS.reduce((indeces, terms) => (indeces[terms.experience] = terms.index, indeces), {});
export const getTermsInfo = (experience) => VALID_TERMS.find((terms) => terms.experience === experience) ?? {};

