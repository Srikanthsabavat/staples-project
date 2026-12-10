const os = require('os');
const defaultListenPort = 3000;


const portFromEnv = () => {
	const nodeEnv = process.env.NODE_CONFIG_ENV;
	const defaultPort = parseInt(process.env.PORT, 10) || defaultListenPort;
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
				'@euf/client-service-analytics/lib/router/analytics-router': '/analyticsProxy',
				'@euf/client-service-lpd/lib/router/lpd-router': '/sparxProxy',
				"@euf/ele-loyalty/lib/router/slp-enroll-router": "/slpEnrollProxy",
				'./models/subprogram-page/router/subprogram_NS': '/subprogram',
				'./models/loyalty-client-router': '/loyaltyClient',
				// For LPD requests [P2DTEAM-49924]:
				'@euf/client-service-approvals/dist/api/gcc/router': '/approvalsProxy'
			},
			'session-modules': {
				'@euf/client-service-lpd/lib/router/lpd-router': '/sparxProxy',
				"@euf/ele-loyalty/lib/router/slp-enroll-router": "/slpEnrollProxy",
				"@euf/ele-loyalty/lib/router/slp-offers-router": "/slpOffersProxy",
				"@euf/ele-loyalty/lib/router/slp-favorites-router": "/slpFavoritesProxy",
				"@euf/ele-loyalty/lib/router/slp-profile-router": "/slpProfileProxy",
				"@euf/ele-loyalty/lib/router/slp-missing-points-router": "/slpMissingPointsProxy",
				"@euf/ele-loyalty/lib/router/cms-router": "/slpCMSProxy",
				'./models/point-history-page/router/point-history_NS': '/pointHistory',
				'./models/loyalty-page/router/loyalty_NS': '/loyaltycenter',
				'./models/subprogram-page/router/subprogram_NS': '/subprogram',
				'./models/easy-rewards/session-router': '/easyRewards',
				'./models/loyalty-client-router': '/loyaltyClient',
			},
			'common-modules': {
				'@euf/client-service-analytics/lib/router/analytics-router': '/analyticsProxy',
				"@euf/ele-loyalty/lib/router/cms-router": "/slpCMSProxy",
				'./models/subprogram-page/router/subprogram_NS': '/subprogram',
				// For LPD requests [P2DTEAM-49924]:
				'@euf/client-service-lpd/lib/router/lpd-router': '/sparxProxy',
				'@euf/client-service-approvals/dist/api/gcc/router': '/approvalsProxy',
				"@euf/ele-loyalty/lib/router/slp-offers-common-router": "/slpOffersProxy",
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
	"appName": "ele-app-rewards",
	"CIS": { "timeout": 300 }
};
