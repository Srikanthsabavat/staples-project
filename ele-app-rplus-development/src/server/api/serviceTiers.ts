import { AppConfig } from "iris-node-common"
let contentSvcName = AppConfig.get("contentService").loadFromHippo ? AppConfig.get("contentService").hippoSvcName : AppConfig.get("contentService").conveyorSvcName;

export  const serviceTiers = {
    "paidPgmService": "gp-api-tierc-paid-program-service",
    "gmsTierBservice": "gp-api-tierb-global-membership",
    "contentService": contentSvcName,
    "gpAccountsvc":"gp-account-svc"
}

export default serviceTiers;