export const offerActivationUnexpectedError = (response) => {
    const data = response?.data || response;
    const activateOffersResult = data.activateOffersResult || [];

    return activateOffersResult.some((offer) => !offer.success);
};

export const offerActivationFailed = (response) => {
    const data = response?.data || response;
    return data.code === 'ACTIVATE_OFFERS_FAILED';
};

export const constructBadge = (day) => {
    if (day <= 3 && day > 1) {
        return `${day} DAYS LEFT`;
    }

    if (day <= 1 && day > 0) {
        return `${day} DAY LEFT`;
    }

    if (day === 0) {
        return `EXPIRES TODAY`;
    }
};

export const calculateDaysToExpire = (expirationDate) => {
    if (expirationDate) {
        const currentDate = new Date();
        const expirationDateParam = new Date(expirationDate);
        const currentTimestamp = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
        const expirationTimestamp = new Date(expirationDateParam.getFullYear(), expirationDateParam.getMonth(), expirationDateParam.getDate());
        const timeDifference = expirationTimestamp - currentTimestamp;
        return Math.ceil(timeDifference / (1000 * 60 * 60 * 24));
    }
    return null;
};
