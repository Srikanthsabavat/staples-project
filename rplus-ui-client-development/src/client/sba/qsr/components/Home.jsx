import React, { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container } from 'staples-ui/dist/components/Grid/Grid';
import get from 'lodash/get';
import filter from 'lodash/filter';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { withRouter } from '@ecuf/common/src/router';
import CustomSpinner from '@euf/ele-loyalty/src/components/spinner/spinner';
import QsrTopSection from './qsrTopSection/qsrTopSection';
import MidPageContainer from './midPageContainer/mainPageContainer';
import QsrErrorSection from './qsrErrorSection/qsrErrorSection';
import { fetchQsrData, analyticsTriggered } from '../redux/actions';
import { callAnalytics, contentLoading } from '../../../common/analytics/redux/actions';
import { setPageAnalytics } from '../../../common/analytics/setPageAnalytics';
import Pdf from './pdf';
import ErrorBoundary from '../../../commonComponents/error-boundary/error-boundary';

const Home = () => {
    const dispatch = useDispatch();

    // Selectors to access Redux state
    const isLoading = useSelector((state) => get(state, 'qsr.isLoading'));
    const techError = useSelector((state) => get(state, 'qsr.techError'));
    const error = useSelector((state) => get(state, 'qsr.error'));
    const savingsBreakdown = useSelector((state) => get(state, 'qsr.savingsBreakdown'));
    const accountInfo = useSelector((state) => get(state, 'qsr.accountInfo'));
    const totalSpend = useSelector((state) => get(state, 'qsr.totalSpend'));
    const benefits = useSelector((state) => get(state, 'qsr.benefits'));
    const companyName = useSelector((state) => get(state, 'qsr.companyName'));
    const selectedQuartervalue = useSelector((state) => get(state, 'qsr.selectedQuartervalue'));
    const workwinsInfo = useSelector((state) => get(state, 'qsr.workwinsInfo'));
    const membershipType = useSelector((state) => get(state, 'qsr.membershipType'));
    const analyticsTriggeredFlag = useSelector((state) => get(state, 'qsr.analyticsTriggeredFlag'));
    const userVariables = useSelector((state) => get(state, 'qsr.userVariables'));
    const siteVariables = useSelector((state) => get(state, 'siteVariables'));
    const JWT = useSelector((state) => get(state, 'headerState.JWT'));
    const cartRes = useSelector((state) => get(state, 'cartState.res.cart'));

    // Fetch initial data on mount
    useEffect(() => {
        dispatch(contentLoading());
        fetchQsrData(dispatch, { year: '', quarter: '' });
    }, [dispatch]);

    // Analytics logic on component update
    useEffect(() => {
        if (typeof analyticsTriggeredFlag !== 'undefined' && !analyticsTriggeredFlag) {
            let pageName = '';
            let ltsVal = '';
            let qtrSavingsVal = '';

            if (membershipType) {
                pageName = membershipType === 'PREMIUM' ? 'premiumQsr' : 'selectQsr';
            }

            if (accountInfo && accountInfo.userInfo) {
                const ltsArr = filter(accountInfo.userInfo, (item) => item.type === 'LTS');
                ltsVal = ltsArr?.[0]?.value || '';
            }

            if (savingsBreakdown) {
                const qtrSavingsArr = filter(savingsBreakdown, (item) => item.type === 'quarterSavings');
                qtrSavingsVal = qtrSavingsArr?.[0]?.value?.value || '';
            }

            const analyticsModel = setPageAnalytics(userVariables, siteVariables, JWT, cartRes, pageName);
            analyticsModel.model.payload.analyticsVariables.lts = ltsVal;
            analyticsModel.model.payload.analyticsVariables.qtrSavings = qtrSavingsVal;

            dispatch(callAnalytics(analyticsModel));
            dispatch(analyticsTriggered(true));
        }
    }, [analyticsTriggeredFlag, membershipType, accountInfo, savingsBreakdown, userVariables, siteVariables, JWT, cartRes, dispatch]);

    // Print document function
    const printDocument = useCallback((membershipType, workwinsInfo) => {
        const input = document.getElementById('pdfWrapper');
        const memType = membershipType || '';
        const workwins = workwinsInfo?.workWinsBreakDown ? true : false;

        if (input) {
            html2canvas(input)
                .then((canvas) => {
                    const imgData = canvas.toDataURL('image/jpeg');
                    const pdf = new jsPDF('p', 'mm', 'a4');
                    const width = pdf.internal.pageSize.getWidth();
                    const height = pdf.internal.pageSize.getHeight();

                    if (memType === 'PREMIUM') {
                        workwins ? pdf.addImage(imgData, 'JPEG', 25, 5, width - 45, height - 15)
                            : pdf.addImage(imgData, 'JPEG', 25, 5, width - 45, height - 70);
                    } else if (memType === 'SELECT') {
                        pdf.addImage(imgData, 'JPEG', 25, 10, width - 45, height - 140);
                    }

                    setTimeout(() => {
                        pdf.save('Quarterly Savings Statement.pdf');
                    }, 1000);
                })
                .catch((e) => console.error('Error while html2canvas:', e));
        }
    }, []);

    // Render logic
    return (
        <ErrorBoundary>
            <CustomSpinner show={isLoading} overlay={true} />
            <Container>
                {!techError && !error ? (
                    <div id="qsrMid">
                        <QsrTopSection printDoc={printDocument} />
                        <MidPageContainer />
                        {savingsBreakdown && accountInfo && benefits && (
                            <Pdf
                                savingsBreakdown={savingsBreakdown}
                                workwinsInfo={workwinsInfo}
                                accountInfo={accountInfo}
                                totalSpend={totalSpend}
                                benefits={benefits}
                                companyName={companyName}
                                selectedQuartervalue={selectedQuartervalue}
                            />
                        )}
                    </div>
                ) : (
                    <QsrErrorSection />
                )}
            </Container>
        </ErrorBoundary>
    );
};

export default withRouter(Home);
