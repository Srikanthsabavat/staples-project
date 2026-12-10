import { useSelector } from 'react-redux';

export const useDomain = () => {
    const tenantName = useSelector((state) => state.siteVariables?.tenant?.fullName);

    return {
        isDOTCOM: tenantName === 'StaplesDotCom',
        isSBA: tenantName === 'StaplesAdvantage'
    };
};