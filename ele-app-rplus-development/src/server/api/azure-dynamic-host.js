import {CustomNodeCommonUtilities} from "iris-node-common";
// import logger from "./logger-helper";
const envRegionPatternToReplace = "%%ENV_REGION%%";

export const getServiceHostByEnvPolicyCheck = (url, nephos) => {
  try {
    if (!nephos) {
      const envRegion = process.env.ENV_REGION;
      url = url.replace(new RegExp(envRegionPatternToReplace), envRegion);
      return url;
    }

    const formattedHost = CustomNodeCommonUtilities.MiddlewareUtilities.getServiceHostByEnvPolicyCheck(
      url
    );
    return formattedHost;
  } catch (e) {
    // logger({
    //   type: "ERROR",
    //   code: "SEARCH_SER_HST_ERR_001",
    //   errorDetails: e,
    //   options: {
    //     service: "search-service",
    //     message: `Error parsing azure host: ${e}`
    //   }
    // });
    return url;
  }
};