

export const sbaUtils = {
    homepageBreadcrumbUrl: '/sahome',
    homepageBreadcrumbUrl2: '/sahome',
    getCookieValue (a) {
        const b = typeof document !== 'undefined' && document.cookie && document.cookie.match(`(^|;)\\s*${a}\\s*=\\s*([^;]+)`);
        return b ? b.pop() : null;
    },
    roundValue (value) {
        if (typeof value =='undefined') {
            return null;
        } else if (parseFloat(value) <0) {
            return 0;
        }
        else if (parseFloat(value) >= 0) {
            let x;
            if (typeof value == 'string') {
                x= parseFloat(value.replace(/,/g, ''));
            } else {
                x= value;
            }

            const num = Math.round (x * 100) / 100 ;
            const round = num.toFixed();
            const y=	round.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            return y;
        } else {
            return null;
        }
    },

    getQSRSections (obj) {
        const result = {
            'membershipType': '',
            'currentQuarter': '',
            'companyName': '',
            'viewAllBenefitsLink': '',
            'viewAllPartPerks': '',
            'quarterlyEligibility': {},
            'savingsBreakdown': [],
            'accountInfo': {},
            'benefits': {},
            'totalSpend': {},
            'workwinsInfo': {},
            'showReports':false
        };
        if (obj && obj.membershipQuarterlyStatement) {
            if (obj.statementId) {
                const curQuarter = obj.statementId.substring(obj.statementId.length - 12);
                result.currentQuarter = curQuarter;
                result.nodataError = false;
            } else if (obj.statementId == undefined && obj.membershipQuarterlyStatement['accountInfo'] && obj['latestQuarter']) {
                result.currentQuarter=obj['latestQuarter'];
                result.nodataError = true;
            }

            for (const prop in obj.membershipQuarterlyStatement) {
                result[prop] = obj.membershipQuarterlyStatement[prop];
            }
        }
        return result;
    },
};

export default sbaUtils;