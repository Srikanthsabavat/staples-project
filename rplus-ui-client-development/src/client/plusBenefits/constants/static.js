import { getPaperPrice } from '../../common/paperPrice';

export default {
    'plusBenefits': {
        'en_US': {
            'featureBenefits': {
                'heading': 'Featured membership benefits',
                'benefits': [
                    {
                        'title': 'Free, fast delivery, no minimum',
                        'content': 'For orders purchased on Staples.com or by phone at 1\u2011800\u2011333\u20113330',
                        'link': '/?icid=SP:BENEFITSPAGE:20180724',
                        'icon': 'delivery-truck',
                        'addInfoLink': 'Shop now',
                        'analyticsLinkName': 'freeNextDay',
                        'adaLabel': 'Shop now on Staples home page'
                    },
                    {
                        'title': `${getPaperPrice()} paper every day`,
                        'content': `Members receive Staples® multiuse paper, 8 ½” x 11”, 8-ream case for only ${getPaperPrice()} every day. Online only. Valid on item #1149611. Limit 3 per month.`,
                        'link': '/Staples-Multiuse-Copy-Paper-8-1-2-x-11-8-Ream-Case/product_1149611?icid=SP:BENEFITSPAGE:20180724',
                        'icon': 'paper-alt',
                        'addInfoLink': 'Shop now',
                        'analyticsLinkName': 'paperDeal',
                        'adaLabel': 'Shop case paper now'
                    },
                    {
                        'title': '20 points per $1',
                        'content': 'on all ink & toner purchases. Every day. No limits.',
                        'link': '/Ink-Toner-Finder/cat_SC43?icid=SP:BENEFITSPAGE:20180724',
                        'icon': 'mkt-cash-back-rewards',
                        'addInfoLink': 'Shop now',
                        'analyticsLinkName': '20Pointsper$1',
                        'adaLabel': 'Shop ink & toner now'
                    },
                    {
                        'title': 'Guaranteed lowest prices on your 5 favorites',
                        'content': 'Choose 5 custom picks and we’ll beat any competitor price, guaranteed. How? We price check daily. So you don’t have to.',
                        'link': '/gms/custompick',
                        'icon': 'gift',
                        'addInfoLink': 'Select now',
                        'analyticsLinkName': 'lowestPriceon5Favorites',
                        'adaLabel': 'Select your custom picks now'
                    },
                    {
                        'title': 'Business Exclusive Pricing',
                        'content': 'Save on 45,000 essentials in store and online every time you shop.',
                        'link': '/deals/Exclusive-Business-Savings/BI1435577?icid=BEP:SKUBADGE:20170523',
                        'icon': 'tag',
                        'addInfoLink': 'Shop now',
                        'analyticsLinkName': 'businessExclusivePricing',
                        'adaLabel': 'Shop Business Exclusive Priced items now'
                    },
                    {
                        'title': '400 points',
                        'content': 'for recycled ink cartridge. Limit 20 per month, no minimum purchase required.',
                        'link': '/grs/rewards/sr/loyaltycenter',
                        'icon': 'recycle',
                        'addInfoLink': 'Learn more',
                        'analyticsLinkName': '400Points',
                        'adaLabel': 'Learn more about getting 400 points for each recycled ink cartridge'
                    }
                ]
            },
            'dashboard': {
                'disclaimer': '* Your membership savings in the timeframe selected.',
                'disclaimer1': '† Your total membership savings since first enrollment.',
                'heading': 'Savings dashboard',
                'dashboardEmpty': 'Oh no! It looks like this dashboard is empty.',
                'buildDashboard': 'Learn how you can build this dashboard with a Staples membership.',
                'learnMore': 'Learn more'
            },
            'programDetails': {
                'heading': 'PROGRAM DETAILS',
                'membershipType': 'Membership type',
                'memberSince': 'Member since',
                'lifetimeSavings': 'Lifetime savings †',
                'renewDate': 'Renew date',
                'expirationDate': 'Expiration date',
                'manageCards': 'Manage saved cards',
                'manageCardsLink': '/gus/sdc/profileinfo/card',
                'managePicks': 'Manage Custom Picks',
                'managePicksLink': '/gms/custompick',
                'cancelMemButton': 'Cancel membership',
                'cancelMemLink': 'javascript:void(0);',
                'numberOfUsers': 'Number of users',
                'userName': 'Membership Owner',
                'userNameTooltip': 'Please contact your account administrator to update the Membership owner.',
                'shipTo': 'Membership Ship-To',
                'shipToTooltip': 'Please contact your account administrator to update the Membership Ship-To.',
                'pleaseSelect': 'Please select',
                'managePayment': 'Manage saved cards',
                'managePaymentLink': '/gus/sba/profileinfo/user/manage',
                'shipToLink': 'javascript:void(0);',
                'membershipOwnerLink': 'javascript:void(0);',
                'autoRenew': 'Auto-Renew:',
                'autoRenewEnabled': 'Enabled',
                'autoRenewDisabled': 'Disabled',
                'autoRenewUnknown': 'Unknown',
            },
            'cancelMembership': {
                'sorryNote': 'We are sorry to see you go.',
                'helpCallNote': 'Before you leave, we might be able to help! Feel free to call us at ',
                'helpNumber': '1-855-815-5390.',
                'cancelBenefitsWarning': 'If you cancel your membership today, you will no longer receive these exclusive benefits:',
                'freeDelivery': ' Benefit 1:Free Next-Day Delivery with no minimum. (non-members have a $35 minimum)',
                'backRewards': ' Benefit 2:10% back in rewards on all ink & toner purchases in store & online',
                'lowerPrices': ' Benefit 3:Guaranteed lowest prices on your 5 favorites',
                'tellWhy': 'Tell us why: *',
                'learningExperience': 'Learning from your experience will help us improve the program for our customers.',
                'additionalFeedback': 'Additional feedback',
                'keepBenefitsButton': 'Keep my benefits',
                'endBenefitsButton': 'End my benefits',
                'changeMind': 'I changed my mind',
                'betterPricing': 'Expected better pricing',
                'dissatisfiedProduct': 'Dissatisfied with product selection',
                'unjustifyFee': 'Benefits don\'t justify the membership fee',
                'unjustifyPurchase': 'Don\'t purchase enough to justify the fee',
                'otherReason': 'Other',
                'noSelectError': '* Please select your reason for cancelling'
            },
            'cancelMembershipSuccess': {
                //   "title": "Your Staples&reg; Plus membership has been cancelled.",
                'confirmationMes': 'You will receive an email confirming your cancellation and any associated refund if applicable.',
                'reactivationMes': 'If you would like to reactivate your Staples&reg; Plus membership, please call ',
                'reactivationMesNo': '1-855-815-5390',
                'fullStop': '.',
                'close': 'Close'
            },
            'cancelMembershipNotification': {
                'message': 'You currently do not have a Staples Plus membership.'
            },
            'errorStatusNotification': {
                'message': 'Oops! We\'re having trouble retrieving your savings data. Please try again later.'
            },
            'errorDateStatusNotification': {
                'message': 'Sorry! We weren’t able to find any savings data for this time period. Please select a different date range above.'
            },
            'errorNoDataStatusNotification': {
                'message': 'No Savings Data'
            },
            'workwins': {
                'heading': 'WorkWins™',
                'registeredusers': 'Registered users',
                'employeespurchasing': 'Employees purchasing',
                'numberoforders': 'Number of orders',
                'totalspend': 'Total spend',
                'totalsavings': 'Total savings',
                'addmoreusersLink': 'https://www.workwins.com/',
                'addmoreusers': ' Add more users'
            },
            'termsandConditions': {
                'tandCLink': 'https://www.staples.com/hc',
                'allTandClink': 'https://www.staples.com/hc?id=38ccfecb-062d-4a47-b68c-b5e8605797a6'
            }
        }
    }
};
