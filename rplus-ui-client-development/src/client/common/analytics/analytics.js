import isEmpty from 'lodash/isEmpty';
import isNull from 'lodash/isNull';
import root from 'window-or-global';
import {
	defaultOverrideOfficeHero,
	trackingBrowsePdtHiera,
	additionalLocators
} from './constants'


// const _isAnalyticsAvailable = () => {
// 	let available = false;
// 	try {
// 		available = !!root.ae
// 			&& !!root.ae.adapter
// 			&& !!root.ae.adapter.linkTrack
// 			&& !!root.ae.adapter.ctaInit
// 			&& !!root.ae.adapter.ctaResponse
// 			&& !!root.ae.adapter.pfmTrack
// 			&& !!root.ae.adapter.contentloaded
// 			&& !!root.ae.adapter.contentloading;
// 	}
// 	catch (err) {
// 		console.error('Failed to return analytics object', err);
// 		throw (err);
// 	}
// 	return available;
// }

const signalContentLoading = () => {
	try {
		root.ae = root.ae ? root.ae : {};
		if (root.ae.adapter
			&& root.ae.adapter.contentloading) {
			root.ae.adapter.contentloading();
		}
	} catch (err) {
		console.error('content loading err ', err);
	}
}

const setTraffic = (pgName) => {
	try {
		root.Analytics.traffic = typeof (root.Analytics.traffic) !== 'undefined' ? root.Analytics.traffic : {};
		root.Analytics.traffic.pagename = pgName;
		root.Analytics.traffic.interface = 'desktop';
		root.Analytics.traffic.site = 'order';
	} catch (err) {
		console.error('[analytics.js] error in analytics traffic stats for ' + pgName, err);
	}
}

const setGlobalVersion = () => {
	try {
		root.Analytics.global.version = {}
		root.Analytics.global.version.spec = '1.0.5'
		root.Analytics.global.version.dlospec = '1.0.5'
	} catch (err) {
		console.error('[SBA analytics.js] error in analytics version stats ', err);
	}
}

const setGlobalTesting = () => {
	try {
		root.Analytics.global.testing = {};
		root.Analytics.global.testing.experiences = "Electrode";
	} catch (e) {
		console.error('[SBA analytics.js] error in analytics testing stats ', err);
	}
}

const setGlobalVisit = (cookies) => {
	try {
		if ((typeof (root.Analytics.global.visit) === 'undefined') || !Object.keys(root.Analytics.global.visit).length) {
			root.Analytics.global['visit'] = {};
			root.Analytics.global['visit']['domain'] = root.location && root.location.host ? root.location.host : 'www.staplesadvantage.com';
			root.Analytics.global['visit']['zipcode'] = cookies.zipcode || "";
			root.Analytics.global['visit']['jsessionid'] = cookies.jSessionID || "";
			root.Analytics.global['visit']['server'] = "sba";
		}
	} catch (err) {
		console.error('[SBA analytics.js] error in analytics visit stats ', err);
	}
}

const setGlobalVisitor = (cookies, siteVars) => {
	try {
		if ((typeof (root.Analytics.global.visitor) === 'undefined') || !Object.keys(root.Analytics.global.visitor).length) {
			root.Analytics.global.visitor = root.Analytics.global.visitor || {}
			root.Analytics.global.visitor.expType = 'Electrode';
			root.Analytics.global['visitor']['vis_status'] = (cookies.dcn !== "") ? 'registered' : 'guest';
			root.Analytics.global['visitor']['dcn'] = cookies.dcn;
			root.Analytics.global['visitor']['email'] = cookies.email;
			root.Analytics.global['visitor']['language'] = siteVars.hyphenatedLocale || "";
			root.Analytics.global['visitor']['currency'] = siteVars.currency || "";
		}
	} catch (err) {
		console.error('[SBA analytics.js] error in analytics visitor stats ', err);
	}
}

const setGlobal = (customVariables) => {
	root.Analytics.global = typeof root.Analytics.global !== 'undefined' ? root.Analytics.global : {};

	setGlobalVersion();
	setGlobalTesting();
	setGlobalVisit(customVariables.userVariables.cookies);
	setGlobalVisitor(customVariables.userVariables.cookies, customVariables.siteVariables);
}

const setOverride = (pgName) => {
	try {
		root.Analytics.override = typeof root.Analytics.override !== 'undefined' ? root.Analytics.override : {};
		let overrideTemp = {};
		overrideTemp.linkmap = {};
		overrideTemp.locators = {};
		overrideTemp.locators.officeHero = defaultOverrideOfficeHero;
		if (additionalLocators.indexOf(pgName) !== -1) {
			overrideTemp.locators[""] = {
				"location": "brand_bottom_rail_1",
				"primary": "Custom",
				"recType": "Sparx",
				"secondary": ""
			}
		}
		root.Analytics.override = overrideTemp;
	} catch (e) {
		console.error('[SBA analytics.js] error in analytics setOverride stats ', e);
	}
}

const setTracking = (pgName, customVariables) => {
	try {
		root.Analytics.tracking = root.Analytics.tracking || {};
		let tracking = {};
		tracking['ar'] = false;
		tracking['premiumHeader'] = false;
		tracking['premiumMembershipBanner'] = false;
		tracking['selectHeader'] = false;

		tracking['browse'] = {};
		tracking['browse']["producthierarchy"] = trackingBrowsePdtHiera[pgName];
		tracking['items'] = {};
		tracking['modifycart'] = false;
		tracking['productsubtitution'] = false;

		tracking['banners'] = {};
		tracking['banners']['ar'] = false;
		tracking['banners']['premiumHeader'] = false;
		tracking['banners']['premiumMembershipBanner'] = false;
		tracking['banners']['selectHeader'] = false;

		if ((pgName = "premiumQsr") || (pgName = "selectQsr")) {
			if ((customVariables.lts
				&& customVariables.lts >= 0)
				|| (customVariables.qtrSavings
					&& customVariables.qtrSavings >= 0)) {
				tracking["statementsavings"] = {}
				tracking["statementsavings"]["lifetime"] = customVariables.lts;
				tracking["statementsavings"]["quarter"] = customVariables.qtrSavings;
			}
		}

		root.Analytics.tracking = tracking;
	} catch (err) {
		console.error('[SBA analytics.js] error in setTracking', err);
	}
}

const _setSBAnalytics = (pageName, analyticsVariables) => {
	root.STAPLES = root.STAPLES || {};
	root.Analytics = root.Analytics || {};

	// setTracking and setTraffic
	setTraffic(pageName);
	setGlobal(analyticsVariables);
	setOverride(pageName);          // No need to send as part of analytics object- check woth manoj
	setTracking(pageName, analyticsVariables);
}

const linkTrack = (obj) => {
	try {
		if (root.ae && root.ae.adapter) {
			root.ae.adapter.linkTrack({
				type: 'GENERIC_LINK',
				payload: {
					linkTo: obj.linkTo,
					text: obj.text
				}
			});
		}
	} catch (err) {
		console.error('link track error ', err);
	}
}

const _invokeAdapter = (obj) => {
	if (isEmpty(obj) || isNull(obj)) {
		throw 'analytics object is not available';
	}
	switch (obj.methodType) {
		case 'setSBAAnalytics':
			_setSBAnalytics(obj.model.payload.pageName, obj.model.payload.analyticsVariables);
			break;

		case 'linkTrack':
			linkTrack(obj.model.payload);
			break;
	}
}

const signalContentLoaded = () => {
	try {
		root.ae = root.ae ? root.ae : {};
		let anTimer = setInterval(() => {
			if (root.ae.adapter
				&& root.ae.adapter.contentloaded) {
				clearInterval(anTimer);
				root.ae.adapter.contentloaded();
			}
		}, 3000);

		setTimeout(() => {
			if (anTimer) {
				clearInterval(anTimer);
			}
		}, 10000);
	} catch (err) {
		console.error('content loaded error ', err);
	}
}

const setGlobalCart = (obj) => {
	const cartRes = obj.model.payload.cartRes;
	try {
		if (typeof (root.Analytics.global.cart) === 'undefined') {
			root.Analytics.global.cart = root.Analytics.global.cart || {};
			if (cartRes && cartRes.length) {
				root.Analytics.global.cart['cartId'] = cartRes[0].cartId || "";
				//root.Analytics.global.cart['cartValue'] = cartRes[0].cartId || "";

				let zipCode = cartRes[0].addresses
					&& cartRes[0].addresses.length ? cartRes[0].addresses[0].zipCode : "";
				root.Analytics.global.cart['lines'] = _.map(cartRes[0].items, (item) => {
					return {
						"alternative": "",
						"qty": item.qty,
						"shippingMethod": item.selectedDeliveryOption
							&& item.selectedDeliveryOption.deliveryType ? item.selectedDeliveryOption.deliveryType : "",
						"sku": item.itemDetails
							&& item.itemDetails.partNum ? item.itemDetails.partNum : "",
						"addressId": item.selectedDeliveryOption
							&& item.selectedDeliveryOption.addressId ? item.selectedDeliveryOption.addressId : "",
						"total": item.itemDetails
							&& item.itemDetails.priceInfo
							&& item.itemDetails.priceInfo.finalPrice ? item.itemDetails.priceInfo.finalPrice : "",
						"zipCode": zipCode
					}
				})
			}
		}
	} catch (e) {
		console.error('[SBA analytics.js] error in analytics setGlobalCart stats ', e);
	}
	signalContentLoaded();
}

const getCtaInitId = (ATCObject) => {
	try {
		let uuid = null;
		if (root.ae
			&& root.ae.adapter
			&& root.ae.adapter.ctaInit) {
			uuid = root.ae.adapter.ctaInit({
				type: 'ADD_TO_CART',
				payload: {
					items: [{ sku: ATCObject.skuNumber, qty: ATCObject.qty, revenue: ATCObject.membershipPrice }],
					linkType: 'ADDTOCART',
					// locator in payload is extra for plusBenefits page analytics
					locator: {
						primary: "Rewards Plus SKU",  //eVar3 value from SD
						secondary: ATCObject.carouselTitle, //carousel title
					}
				}
			})
		}
		return uuid;
	} catch (err) {
		console.error('ctaInit error  ', err);
	}
}

const setCtaSuccessResponse = (initId, ATCObject) => {
	try {
		const ATCResponseTiming = setInterval(() => {
			if (root.ae
				&& root.ae.adapter
				&& root.ae.adapter.ctaResponse
				&& root.Analytics.global.cart
				&& root.Analytics.global.cart.response != undefined
				&& root.Analytics.global.cart.response != '') {
				root.ae.adapter.ctaResponse({
					ctaId: initId,
					message: 'SUCCESS',
					type: 'ADD_TO_CART',
					payload: {
						items: [{ sku: ATCObject.skuNumber, qty: ATCObject.qty, revenue: ATCObject.membershipPrice }],
						linkType: 'ADDTOCART',
						// locator in payload is extra for plusBenefits page analytics
						locator: {
							primary: "Rewards Plus SKU",  //eVar3 value from SD
							secondary: ATCObject.carouselTitle, //carousel title
						}
					}
				});
				clearInterval(ATCResponseTiming);
			}
		}, 100);
	} catch (err) {
		console.error('Add to cart cta error', err)
	}
}

const productImageLinkPMF = (sku, carouselTitle) => {
	try {
		if (root.ae && root.ae.adapter) {
			root.ae.adapter.pfmTrack({
				type: 'PFM',
				sku: sku,
				locator: {
					primary: "Rewards Plus SKU", //eVar3 value from SD
					secondary: carouselTitle, //carousel title
				}
			});
		}
	}
	catch (err) {
		console.error('productImageLinkPMF error  ', err);
	}
}

const analyticsModule = {
	_invokeAdapter,
	productImageLinkPMF,
	setCtaSuccessResponse,
	getCtaInitId,
	setGlobalCart,
	signalContentLoading,
	setTraffic,
	signalContentLoaded
};

export default analyticsModule;