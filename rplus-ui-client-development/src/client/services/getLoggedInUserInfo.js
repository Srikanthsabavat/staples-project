
const getCookieValue = (cookieKey) => {
    const b = typeof document !== 'undefined' && document.cookie && document.cookie.match(`(^|;)\\s*${cookieKey}\\s*=\\s*([^;]+)`);
    return b ? b.pop() : null;
};

// const getRewardsNumberFromCookie = () => {
//     const rewardsInfo = getCookieValue('StaplesRewardsInfo');
//     if (!isEmpty(rewardsInfo)) {
//         const strRewardNumber = unescape(rewardsInfo);
//         let rewardsIdArr = strRewardNumber.match(/\d/g)
//         if (rewardsIdArr) {
//             return rewardsIdArr.join('')
//         }
//     }
//     return null;
// }

export {
    // getRewardsNumberFromCookie,
    getCookieValue
};