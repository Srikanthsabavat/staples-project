export const sessionPath = (apiProxy) => {
    if (apiProxy === 'ele-lpd') {
        return `/${apiProxy}/api/session`;
    }
    return `/${apiProxy}/session/api`;
};

export const commonPath = (apiProxy) => {
    if (apiProxy === 'ele-lpd') {
        return `/${apiProxy}/api/common`;
    }
    return `/${apiProxy}/common/api`;
};
