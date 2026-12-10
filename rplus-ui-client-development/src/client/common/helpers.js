import { useSelector } from 'react-redux';

export const useServiceContext = () => {
    const siteVariables = useSelector((state) => state.siteVariables);
    const tenant = siteVariables?.tenant?.fullName ?? 'StaplesDotCom';
    const legacyTenant = siteVariables?.tenant?.legacy ?? '';
    const locale = useSelector((state) => state.intl?.locale ?? 'en-US');
    const channelId = siteVariables?.channelId ?? 'WEB';
    const siteId = siteVariables?.siteId ?? 'US';
    const storeId = siteVariables?.storeId ?? '';
    const langId = siteVariables?.langId ?? '';
    const langCd = siteVariables?.langCd ?? '';
    const user = useSelector((state) => (state.user || {}));
    const zipCode = user?.zipCode ?? '01702';

    return {
        tenant,
        legacyTenant,
        locale,
        channelId,
        siteId,
        storeId,
        langId,
        langCd,
        zipCode,
        user
    };
};

