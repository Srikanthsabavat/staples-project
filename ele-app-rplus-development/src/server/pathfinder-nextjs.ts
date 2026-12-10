/**
 * This file was created so we would be able to use a TS router file for the top-level endpoints in the SPA.
 * The logic here should be kept in sync with pathfinder.js. 
 * 
 * All the Electrode specific properties i.e. "routes", "reducers", "bundeObj" have been removed from
 * the AppRoute objects.
 */

import { Request } from "express";

enum PageNames {
  Plus = 'plus',
  PlusBenefits = 'plusBenefits',
  CustomPick = 'customPick',
  Error = 'error',
  Qsr = 'qsr',
SbaBenefits = 'sbaBenefits'
};


export interface AppRoute {
  path: RegExp;
  associateState: boolean;
  pageName: PageNames;
  domain: 'COM' | 'SBA';
}

type AppRoutesType = {
    'DOTCOM': AppRoute[],
    'SBA': AppRoute[]
}


const APPROUTES: AppRoutesType = {
    'DOTCOM': [
        {
            path: /^\/gms\/plusBenefits$/g,
            associateState: false,
            pageName: PageNames.PlusBenefits,
            domain: 'COM'
        },
        {
            path: /^\/gms\/custompick$/g,
            associateState: false,
            pageName: PageNames.CustomPick,
            domain: 'COM'
        },
        {
            path: /^\/gms\/error$/g,
            associateState: false,
            pageName: PageNames.Error,
            domain: 'COM'
        }
    ],
    'SBA': [
        {
            path: /^\/gms\/sba\/qsr$/g,
            associateState: false,
            pageName: PageNames.Qsr,
            domain: 'SBA'
        },
        {
            path: /^\/gms\/sba\/sbaBenefits$/g,
            associateState: false,
            pageName: PageNames.SbaBenefits,
            domain: 'SBA'
        },
        {
            path: /^\/gms\/error$/g,
            associateState: false,
            pageName: PageNames.Error,
            domain: 'SBA'
        }
    ]
}


const getDomain = (req: Request): 'SBA'|'DOTCOM' => {
    try {
        let hostName = req.headers['x-original-host'] || req.headers['x-forwarded-host'] || req.headers.origin || req.headers.host
        if (hostName && hostName.indexOf('staplesadvantage.com') >= 0 || process.env.APP_DOMAIN === 'SBA') {
            return 'SBA'
        }
        return 'DOTCOM'
    } catch (e) {
        return 'DOTCOM'
    }
}

export const pathFinder = (req: Request) => {
    let domain = getDomain(req);
    let pageRoutes: AppRoute[] = APPROUTES[domain];
    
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

export const getRedirectPage = (dashboardPageName: PageNames, domain: 'SBA' | 'COM') => {
    let pageRoutes: AppRoute[] = APPROUTES[domain];
    let obj = pageRoutes.find((pageRoute) => {
        if (pageRoute.pageName === dashboardPageName) {
            return pageRoute;
        }
    })
    return obj;
}

export default pathFinder;
