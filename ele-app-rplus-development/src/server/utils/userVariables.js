// import ServiceContext from '@ecuf/common/lib/utils/ServiceContext'
// import { AppConfig } from 'iris-node-common'

// function getrewardsNumber(staplesRewardsInfo) {
//     // eslint-disable-next-line no-useless-escape
//     const regex = new RegExp('/([{,])(\s*)([A-Za-z0-9_\-]+?)\s*:/', 'g')
//     let newParamInstance = staplesRewardsInfo
//     if (newParamInstance) {
//         try {
//             newParamInstance = newParamInstance.replace(regex, '$1"$3":')
//             newParamInstance = JSON.parse(newParamInstance)
//             return newParamInstance.rewardsNumber
//         } catch (error) {
//             return ''
//         }
//     }
// }

// function getServiceContext(options) {
//     const siteVariables = options.siteVariables
//     const cookies = options && options.request && options.request.cookies
//     const tenant = siteVariables && siteVariables.tenant && siteVariables.tenant.fullName
//     const zipcode = cookies.zipcode || AppConfig.get('sba:defaultZipcode')
//     let user = {}

//     console.log('########### jwt', options.jwt);
//     if (tenant.toLowerCase() == 'staplesadvantage') {
//         user.userInfo = {}
//         if (options.jwt) {
//             user.userInfo = options.jwt
//         }
//         /* user.userInfo.deprecableRequestFields = { //commenting out for timeout issue
//                 "requestType": "I"
//             }*/
//         return new ServiceContext('StaplesAdvantage', '10101', 'en-US', 'WEB', 'US', zipcode, '', '', '', user)
//     }
//     else {
//         user = {
//             fingerprint: cookies['kyd-fp-v1'] || '',
//             emailHash: cookies.customerEmailAddress || '',
//             directCustomerNumber: cookies.DirectCustomerNumber || '',
//             customerNumber: getrewardsNumber(cookies.StaplesRewardsInfo),
//             requestId: cookies.s_vi || ''
//         }
//         return new ServiceContext(siteVariables.tenant.fullName, '', siteVariables.hyphenatedLocale, siteVariables.channelId, siteVariables.siteId, zipcode, '', '', '', user)
//     }
// }

export function fetchUserVariables(options) {
    return new Promise((resolve) => {
        const cookies = options.request.cookies
        const req = options.request

        const res = {
            cookies: { ...cookies
                // fingerPrintId: cookies['kyd-fp-v1'] || '',
                // dcn: cookies.DirectCustomerNumber || '',
                // email: cookies.customerEmailAddress || '',
                // eddieCustomerToken: cookies.EDDIE_CUSTOMER_TOKEN || '',
                // eddieCookieDetails: cookies.EDDIE_COOKIE_DETAILS || '',
                // jSessionID: cookies.JSESSIONID || '',
                // name: cookies.WelcomeMsg && cookies.WelcomeMsg != ' " " ' ? cookies.WelcomeMsg : null,
                // s_vi: cookies.s_vi || '',
                // rewardsNumber: getrewardsNumber(cookies.StaplesRewardsInfo),
                // serviceContext: getServiceContext(options),
                // zipcode: cookies.zipcode || '',
                // shipToName: cookies.shipToName || '',
                // companyIDuserID: cookies.companyIDuserID || ''
            },
            reqVals: {
                billToId: req && req.billToId ? req.billToId : '',
                hostname: req && req.hostname ? req.hostname : '',
                locale: req && req.locale ? req.locale : '',
                shipToId: req && req.shipToId ? req.shipToId : '',
                tenant: req && req.tenant ? req.tenant : '',
                tenantId: req && req.tenantId ? req.tenantId : ''
            }
        };

        resolve(res)
    })
}
