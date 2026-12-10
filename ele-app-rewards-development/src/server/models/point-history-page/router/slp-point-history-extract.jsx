

const SPEND_DESCRIPTION = 'EASY_REWARDS_POINT_REDEMPTION';
// const TYPE_EARN = 'EARN';
// const TYPE_SPEND = 'SPEND';
// const TYPE_GOOD_WILL = 'GOODWILL';
// const TYPE_ADJUSTMENT_1 = 'RETURN_CREDIT';
// const TYPE_ADJUSTMENT_2 = 'CANCEL_CREDIT';
// const TYPE_ADJUSTMENT_3 = 'INSTACART';
// const TYPE_ADJUSTMENT_4 = 'DOORDASH';
// const TYPE_ADJUSTMENT_5 = 'MISSING_POINTS_ADJUSTMENT';
// const TYPE_ADJUSTMENT_6 = 'BUSINESS_CREDIT';

const getTransactionDate = (transactionDate) => {
    if (transactionDate) {
        const date = new Date(transactionDate);
        const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
        return date.toLocaleDateString('en-US', options);
    }
    return;
};

const PointHistoryDataExtract = (resultData) => {
    const transactionDate = getTransactionDate(resultData?.transactionDateTime);
    const orderNumber = (resultData?.orderNumber && resultData?.orderNumber.includes('ONLINE')) ? undefined : resultData?.orderNumber;
    const offerArray = [];
    const pointsArray = [];

    const summary = resultData?.basket?.summary ?? {};
    const adjudicationResults = summary.adjudicationResults ?? [];
    const spend = summary.results?.points?.spend;

    if (summary.pointsCredited) {
        offerArray.push(resultData?.description ?? '');
        pointsArray.push(`+${summary.pointsCredited}`);
    }

    if (summary.pointsRedeemed) {
        offerArray.push(resultData?.description ?? '');
        pointsArray.push(`-${summary.pointsRedeemed}`);
    }

    if (summary.pointsRefunded) {
        offerArray.push(resultData?.description ?? '');
        pointsArray.push(`+${summary.pointsRefunded}`);
    }

    if (spend > 0) {
        offerArray.push(SPEND_DESCRIPTION);
        pointsArray.push(`-${spend}`);
    }

    adjudicationResults.forEach((adjudication) => {
        offerArray.push(adjudication.resourceName ?? '')
        pointsArray.push(`+${adjudication.balances?.current ?? 0}`);
    });

  return { transactionDate, orderNumber, offerArray, pointsArray };
};

const FilterPointHistoryResponse = (arrPointHistoryResponse) => (
    arrPointHistoryResponse?.results?.filter((result) => result.type).map((result) => PointHistoryDataExtract(result))
);

export default FilterPointHistoryResponse;
