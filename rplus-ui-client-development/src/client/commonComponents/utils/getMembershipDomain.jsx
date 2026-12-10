
const isDomainDOTCOM = (strDomainName) => { 
    const STAPLES_DOTCOM = 'StaplesDotCom';
    return (strDomainName === STAPLES_DOTCOM);
}

const isDomainSBA = (strDomainName) => {
    const STAPLES_SBA = 'staplesAdvantage';
    return (strDomainName === STAPLES_SBA || window.document.location.host.indexOf('staplesadvantage') > -1);
}

const isMembershipHubPage = () => {
    return (window.location.href.indexOf('membershipHub') > -1 || window.location.href.indexOf('membershiphub') > -1);
}

export const GetMembershipDomain = {
    isDomainDOTCOM,
    isDomainSBA,
    isMembershipHubPage
}