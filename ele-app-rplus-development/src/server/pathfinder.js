//DOTCOM Routes
import { plusBenefitsRoutes } from "../client/plusBenefits/routes"
import {ErrorPageRoutes} from "../client/errorPage/routes"

//SBA Routes
import { qsrRoutes } from "../client/sba/qsr/routes"
import { sbaBenefitsroutes } from "../client/sba/sbaBenefits/routes"
import {CustomPickRoutes} from "../client/customPick/customPickRoutes"

//DOTCOM Reducers
import plusBenefitsReducers from "../client/plusBenefits/redux/reducers"

//SBA Reducers
import qsrreducers from '../client/sba/qsr/redux/reducers'
import headerReducer from '@euf/ele-hf/lib/redux/reducers';
import sbaBenefitsReducers from "../client/sba/sbaBenefits/redux/reducers"
import CustomPickReducers from "../client/customPick/redux/reducers"


const APPROUTES = {
    "DOTCOM": [
    {
        path: /^\/gms\/plusBenefits$/g,
        routes: plusBenefitsRoutes,
        reducers: [plusBenefitsReducers],
        bundleObj: { css: "plusBenefits", js: "plusBenefits" },
        associateState: false,
        pageName: 'plusBenefits',
        domain:"COM"
    },
    {
        path: /^\/gms\/custompick$/g,
        routes: CustomPickRoutes,
        reducers: [CustomPickReducers],
        associateState: false,
        bundleObj: { css: "customPick", js: "customPick" },
        pageName: 'customPick',
        domain:"COM"
    },
    {
        path: /^\/gms\/error$/g,
        routes: ErrorPageRoutes,
        reducers: [headerReducer],
        associateState: false,
        bundleObj: { css: "error", js: "error" },
         pageName: 'error',
         domain:"COM"
    }
    
    ],
    "SBA": [
        {
            path: /^\/gms\/sba\/qsr$/g,
            routes: qsrRoutes,
            reducers: [qsrreducers, headerReducer],
            associateState: false,
            bundleObj: { css: "qsr", js: "qsr" },
            pageName: 'qsr',
            domain:"SBA"
        },
        {
            path: /^\/gms\/sba\/sbaBenefits$/g,
            routes: sbaBenefitsroutes,
            reducers: [sbaBenefitsReducers,headerReducer],
            associateState: false,
            bundleObj: { css: "sbaBenefits", js: "sbaBenefits" },
            pageName: 'sbaBenefits',
            domain:"SBA"
        },
        {
            path: /^\/gms\/error$/g,
            routes: ErrorPageRoutes,
            reducers: [headerReducer],
            associateState: false,
            bundleObj: { css: "error", js: "error" },
            pageName: 'error',
            domain:"SBA"
        }
    ]
}


const getDomain = (req) => {
    try {
        let hostName = req.headers['x-original-host'] || req.headers['x-forwarded-host'] || req.headers.origin || req.headers.host
        if (hostName && (hostName.indexOf('staplesadvantage.com') >= 0 || process.env.APP_DOMAIN === "SBA")) {
            return 'SBA'
        }
        return 'DOTCOM'
    } catch (e) {
        return 'DOTCOM'
    }
}

export const pathFinder = (req) => {
    let domain = getDomain(req);
    let pageRoutes = APPROUTES[domain];
    
    try {
        let obj = pageRoutes.find((item) => {
            let regex = new RegExp(item.path)
            return regex.test(req.path)
        })

        if (obj && Object.keys(obj).length > 0) {
            return obj
        }
    } catch (e) {
        return pageRoutes[0]

    }
}

export const getRedirectPage = (dashboardPageName, domain) => {
    let pageRoutes = APPROUTES[domain];
    let obj = pageRoutes.find((pageRoute) => {
        if (pageRoute.pageName === dashboardPageName) {
            return pageRoute;
        }
    })
    return obj;
}

export default pathFinder;
