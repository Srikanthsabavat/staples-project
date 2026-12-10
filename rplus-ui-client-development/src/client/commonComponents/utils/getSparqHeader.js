//TO BE DELETED THIS FILE ONCE SPAR HEADER IS IMPLEMENTED

import root from 'window-or-global';
import isEmpty from 'lodash/isEmpty';

const getCookieValue = (cookieKey) => {
    let b = root && root.document && root.document.cookie.match('(^|;)\\s*' + cookieKey + '\\s*=\\s*([^;]+)');
    return b ? b.pop() : null;
}

const isSparqHeaderLoaded = () => {
    const sparqHeaderFlag = getCookieValue('SHDR');
    return (!isEmpty(sparqHeaderFlag) && sparqHeaderFlag === 'Y')
}

const isplusBenefitsPage = () => {
    return root && root.window && (root.window.location.href.indexOf('plusBenefits') > -1 || root.window.location.href.indexOf('plusbenefits') > -1);
}

export const SparqHeader = {
    isSparqHeaderLoaded,
    isplusBenefitsPage,
}
