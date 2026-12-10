import root from 'window-or-global';
import benefitUtils from '../../plusBenefits/utils/benefitUtils';
import analytics from './analytics';


const setGlobalVersion = () => {
    try {
        root.Analytics.global.version = {};
        root.Analytics.global.version.spec = '1.0.5';
        root.Analytics.global.version.dlospec = '1.0.5';
    } catch (err) {
        console.error('analytics version stats ', err);
    }
};

const setGlobalVisit = () => {
    try {
        root.Analytics.global['visit'] = {};
        root.Analytics.global['visit']['domain'] = root.location && root.location.host ? root.location.host : 'www.staples.com';
        root.Analytics.global['visit']['zipcode'] = benefitUtils.getCookieValue('zipcode'); //zipcode of where user is accessing web site from
        root.Analytics.global['visit']['jsessionid'] = benefitUtils.getCookieValue('JSESSIONID'); //The Session id
        root.Analytics.global['visit']['server'] = 'dotcom';

        const geocode = benefitUtils.getCookieValue('geocode');
        if (geocode) {
            if (geocode.indexOf('%2C') !== -1) {
                const getGeo = geocode.split('%2C');
                root.Analytics.global['visit']['lat'] = getGeo[0];
                root.Analytics.global['visit']['lng'] = getGeo[1];
            } else if (geocode.indexOf(',') !== -1) {
                const getGeo = geocode.split(',');
                root.Analytics.global['visit']['lat'] = getGeo[0];
                root.Analytics.global['visit']['lng'] = getGeo[1];
            }
        }
    } catch (err) {
        console.error('analytics visit stats ', err);
    }
};

const setGlobalVisitor = () => {
    try {
        root.Analytics.global.visitor = root.Analytics.global.visitor || {};
        root.Analytics.global.visitor.expType = 'Electrode';

        const dcn = benefitUtils.getCookieValue('DirectCustomerNumber');
        // let rewardsInfo = null;
        // let rewardsTierInfo = null;

        // if (benefitUtils.getCookieValue('StaplesRewardsInfo')) {
        //     const temp = unescape(benefitUtils.getCookieValue('StaplesRewardsInfo'));
        //     rewardsInfo = temp.match(/\d/g).join('');
        // }

        // if (benefitUtils.getCookieValue('customerTier')) {
        //     const temp = unescape(benefitUtils.getCookieValue('customerTier'));
        //     rewardsTierInfo = JSON.parse(temp.replace(/(['"])?([a-zA-Z0-9_]+)(['"])?:/g, '"$2":'));
        // }

        root.Analytics.global['visitor']['vis_status'] = dcn ? 'registered' : 'guest';
        root.Analytics.global['visitor']['dcn'] = dcn;
        // root.Analytics.global['visitor']['rewards'] = rewardsInfo;
        // root.Analytics.global['visitor']['rewardstier'] = rewardsTierInfo ? rewardsTierInfo.tier : null;
        // root.Analytics.global['visitor']['email'] = benefitUtils.getCookieValue('customerEmailAddress');
        root.Analytics.global['visitor']['language'] = 'en-us';
        root.Analytics.global['visitor']['currency'] = 'USD';
    } catch (err) {
        console.error('analytics visitor stats ', err);
    }
};

const setGlobalTracking = () => {
    try {
        root.Analytics.tracking = root.Analytics.tracking || {};
        root.Analytics.tracking['sku'] = '2400385';
        root.Analytics.tracking['version'] = '1.0';
    } catch (err) {
        console.error('analytics tracking stats ', err);
    }
};

const setGlobal = () => {
    root.Analytics.global = typeof root.Analytics.global !== 'undefined' ? root.Analytics.global : {};

    setGlobalVersion();
    setGlobalTracking();
    setGlobalVisit();
    setGlobalVisitor();
};

const setPageAnalytics = (pageName) => {
    root.STAPLES = root.STAPLES || {};
    root.Analytics = root.Analytics || {};

    analytics.setTraffic(pageName);
    setGlobal();
    analytics.signalContentLoaded();
};

const handleCancelMembership = (pagename, type) => {
    try {
        if (root.ae && root.ae.adapter) {
            root.ae.adapter.handleSuccess({
                message: 'success',
                payload: {
                    pagename: pagename,
                    usertype: type
                }
            });
        }
    } catch (err) {
        console.error('ctaInit error  ', err);
    }
};

const getCtaInitId = (ATCObject) => {
    try {
        let uuid = null;
        if (root.ae && root.ae.adapter && root.ae.adapter.ctaInit) {
            uuid = root.ae.adapter.ctaInit({
                type: 'ADD_TO_CART',
                payload: {
                    items: [{ sku: ATCObject.skuNumber, qty: ATCObject.qty, revenue: ATCObject.membershipPrice }],
                    linkType: 'ADDTOCART',
                    locator: {
                        primary: 'Rewards Plus SKU',
                        secondary: 'Custom Picks',
                        location: 'membershipbenefit', //empty
                        recType: ''//empty
                    }
                }
            });
        }
        return uuid;
    } catch (err) {
        console.error('ctaInit error  ', err);
    }
};

const setCtaSuccessResponse = (initId, ATCObject) => {
    if (root.ae && root.ae.adapter && root.ae.adapter.ctaResponse) {
        root.ae.adapter.ctaResponse({
            ctaId: initId,
            message: 'SUCCESS',
            type: 'ADD_TO_CART',
            payload: {
                items: [{ sku: ATCObject.skuNumber, qty: ATCObject.qty, revenue: ATCObject.membershipPrice }],
                linkType: 'ADDTOCART',
                locator: {
                    primary: 'Rewards Plus SKU',
                    secondary: 'Custom Picks',
                    location: 'membershipbenefit',
                    recType: ''
                }
            }
        });
    }
};

const productImageLinkPMF = (sku) => {
    try {
        if (root.ae && root.ae.adapter) {
            root.ae.adapter.pfmTrack({
                type: 'PFM',
                sku: sku,
                locator: {
                    primary: 'Rewards Plus SKU', //eVar3 value from SD
                    secondary: 'Custom Picks', //carousel title
                }
            });
        }
    }
    catch (err) {
        console.error('productImageLinkPMF error  ', err);
    }
};

const customPickProductImageLinkPMF = (sku) => {
    try {
        if (root.ae && root.ae.adapter) {
            root.ae.adapter.pfmTrack({
                type: 'PFM',
                sku: sku,
                custompick: true,
                locator: {
                    primary: 'Rewards Plus SKU', //eVar3 value from SD
                    secondary: 'Custom Picks', //carousel title
                    location: 'rewardsplusskupage'
                }
            });
        }
    }
    catch (err) {
        console.error('customPickProductImageLinkPMF error  ', err);
    }
};

const rewardsPlusCustomPickSKUTrackSuccess = (type, payload) => {
    try {
        if (root.ae && root.ae.adapter) {
            root.ae.adapter.rewardSKUTrack({
                message: 'success',
                type: type,
                payload: payload
            });
        }
    }
    catch (err) {
        console.error('rewardsPlusCustomPickSKUTrack error  ', err);
    }
};

const rewardsPlusCustomPickSKUTrackFailure = (error) => {
    try {
        if (root.ae && root.ae.adapter) {
            root.ae.adapter.rewardSKUTrack({
                message: 'error',
                errors: error
            });
        }
    }
    catch (err) {
        console.error('rewardsPlusCustomPickSKUTrack error  ', err);
    }
};

export const dotcomAnalytics = {
    setGlobalVersion,
    setGlobalVisit,
    setGlobalVisitor,
    setGlobalTracking,
    setGlobal,
    setPageAnalytics,
    handleCancelMembership,
    getCtaInitId,
    setCtaSuccessResponse,
    productImageLinkPMF,
    customPickProductImageLinkPMF,
    rewardsPlusCustomPickSKUTrackSuccess,
    rewardsPlusCustomPickSKUTrackFailure
};