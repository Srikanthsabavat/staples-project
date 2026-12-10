import map from "lodash/map";
import root from 'window-or-global';

export const benefitUtils = {

    getBenefitDetails(obj) {
        let result = {
            "savings": [],
            "membership": {},
            "spent": []
        };
        if (obj && obj.membership) {
            for (let prop in obj) {
                result[prop] = obj[prop];
            }
            result["progDetails"] = obj;
        }
        if (obj && obj.savings) {
            // calculate total for savings
            let savinsTotal, percentageTotal;
            let amounts = [], percentages = [];

            map(obj.savings, index1 => {
                if (index1.type && index1.type === "CATEGORY") {
                    if (index1.savingsBreakdown) {
                        map(index1.savingsBreakdown, index2 => {
                            // push amounts to new array amounts
                            amounts.push(parseInt(index2.amount.replace(',', '')));

                            //push percentages to new array percentages
                            percentages.push(parseFloat(index2.percentage));
                        });

                        index1.savingsBreakdown.sort(function (a, b) {
                            return b.amount.replace(',', '') - a.amount.replace(',', '');
                        });
                    }
                }
            })

            // sum up total amounts to display in table component in the dash board
            // sum up total percentage values
            savinsTotal = amounts.length > 0 ? amounts.reduce((acc, val) => { return acc + val }, 0) : '';
            percentageTotal = percentages.length > 0 ? percentages.reduce((acc, val) => { return acc + val }, 0) : '';

            // create object to display in the dash board component table and push to categories array
            let totalObject = {
                "description": "Total saved",
                "title": "Saved",
                "amount": savinsTotal,
                "percentage": Math.round(percentageTotal)
            }

            map(obj.savings, index1 => {
                if (index1.type && index1.type === "CATEGORY") {
                    if (index1.savingsBreakdown) {
                        index1.totalSavings = totalObject;
                    }
                }
            });
        }
        if (obj.statusCode == 404 || obj.statusCode == 400) {
            result = {
                "statusCode": 404
            }
        }
        return result;
    },

    getCookieValue(a) {
        var b = root.document.cookie.match('(^|;)\\s*' + a + '\\s*=\\s*([^;]+)');
        return b ? b.pop() : null;
    },
};

export default benefitUtils;