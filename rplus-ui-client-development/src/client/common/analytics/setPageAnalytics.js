export const setPageAnalytics = (userVariables, siteVariables, JWT, cartRes, pageName) => {
    const analyticsModel = {};
    let analyticsVariables = {
        "userVariables": userVariables,
        "siteVariables": siteVariables,
        "JWT": JWT
    };
    analyticsModel.methodType = 'setSBAAnalytics'
    analyticsModel.model = {
        type: 'SET_SBA_ANALYTICS',
        payload: {
            pageName,
            analyticsVariables,
            cartRes
        }
    }
    return analyticsModel
}