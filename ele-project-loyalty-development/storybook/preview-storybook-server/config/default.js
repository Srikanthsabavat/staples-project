const os = require('os');
const defaultListenPort = 3000;


var portFromEnv = function portFromEnv() {
	var nodeEnv = process.env.NODE_ENV;
	var defaultPort = parseInt(process.env.PORT, 10) || defaultListenPort;
	/* istanbul ignore next */
	return !nodeEnv.includes('azure') && os.hostname().includes('wbv') ? 8801 : defaultPort;
};

module.exports = {
	'plugins': {
		'inert': {
			'enable': true
		},
		'nephosRouting': {
			'enable': true,
			'prefix': '/rewards',
			'modules': {

			},
			'session-modules': {
				"@euf/ele-loyalty/lib/router/slp-offers-router": "/slpOffersProxy",
				"@euf/ele-loyalty/lib/router/slp-enroll-router": "/slpEnrollProxy",
				"@euf/ele-loyalty/lib/router/slp-favorites-router": "/slpFavoritesProxy",
				"@euf/ele-loyalty/lib/router/slp-profile-router": "/slpProfileProxy",
			},
			'common-modules': {
			}
		}
	},
	'connections': {
		'default': {
			'host': process.env.HOST,
			'address': process.env.HOST_IP || '0.0.0.0',
			'port': portFromEnv(),
			'routes': {
				'cors': false
			},
			'state': {
				'ignoreErrors': true
			}
		}
	},
	"appName": "ele-app-demo-loyalty",
	"security": {
		"cors": {
			"origin": "*",
			"methods": [
				"GET",
				"HEAD",
				"POST",
				"PUT",
				"DELETE",
				"PATCH"
			],
			"allowedHeaders": [
				"Content-Type",
				"X-XSRF-Token",
				"X-CSRF-Token",
				"Cookie",
				"tenant",
				"language"
			],

			"optionsSuccessStatus": 200

		}
	},
	"allowHeaders": {
		"incoming": [
			"pragma",
			"x-b3-traceid",
			"x-user-agent",
			"user-agent",
			"x-device-id",
			"x_forgerock_transactionid",
			"x-payment-auth-token",
			"ownerprofileid",
			"X-HTTP-Method-Override",
			"x-userupdate",
			"x-ipaddress",
			"x-forwarded-for",
			"x-stpl-canary",
			"X-Azure-Client-Id",
			"Ocp-Apim-Subscription-Key",
			"Authorization"
		],
		"outgoing": [
			"x-b3-traceid",
			"x-ctx-token",
			"x_forgerock_transactionid"
		]

	},
	"CIS": { "timeout": 300 }
};
