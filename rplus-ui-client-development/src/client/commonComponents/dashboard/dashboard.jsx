import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble';
import { Column, Row, Container } from 'staples-ui/dist/components/Grid/Grid';
import styled from 'styled-components';
import DatePickerBenefits from '../datePicker/datePicker';
import MemoizedPieChart from '../pieChart/pieChartHub';
import { typography } from 'staples-ui/dist/styles/fonts';
import MemoizedBenefitsTable from '../benefitsTable/benefitsTable';
import {
    getConstants
} from '../../plusBenefits/redux/selectors/site';
import {
    getErrorStatusNotifyForSBA,
    getDateErrorStatusNotifyForSBA,
    getNodataErrorStatusNotifyForSBA
} from '../../sba/sbaBenefits/redux/selectors/site';
import isEmpty from 'lodash/isEmpty';
import isEqual from 'lodash/isEqual';

const Dashboard = React.memo(({ savingsInfo, membershipDetails, dashboardInfo }) => {
    const staticConstants = useSelector((state) => getConstants(state.plusBenefitsState));
    const errorStatusNotify = useSelector((state) => getErrorStatusNotifyForSBA(state.sbaBenefits));
    const errorDateStatusNotify = useSelector((state) => getDateErrorStatusNotifyForSBA(state.sbaBenefits));
    const errorNoDataStatusNotify = useSelector((state) => getNodataErrorStatusNotifyForSBA(state.sbaBenefits));

    const isSavingsEmpty = useMemo(() => {
        if (isEmpty(savingsInfo)) return true;
        return savingsInfo.every((item) => item.type !== 'CATEGORY' || isEmpty(item.savingsBreakdown));
    }, [savingsInfo]);

    const isError = useMemo(() => {

        if (errorStatusNotify) {
            return staticConstants.errorStatusNotification.message;
        }

        if (errorDateStatusNotify || isSavingsEmpty) {
            return staticConstants.errorDateStatusNotification.message;
        }

        if (errorNoDataStatusNotify) {
            return staticConstants.errorNoDataStatusNotification.message;
        }

        return '';
    }, [errorStatusNotify, errorDateStatusNotify, isSavingsEmpty, staticConstants, errorNoDataStatusNotify]);

    return (
        <Row span={12} noMargin>
            <Container customCSS={'backgroundColor: white, minHeight: 800px;'} id="dashboard">
                <Column span={12}>
                    <DashboardTitle>Savings dashboard</DashboardTitle>
                </Column>

                {membershipDetails && membershipDetails.currentTermStartDate && (
                    <Column span={12}>
                        <DatePickerBenefits membershipDetails={membershipDetails} />
                    </Column>
                )}

                {!isEmpty(isError) ? (
                    <Column span={12}>
                        <NotificationBubble variant="warning">{isError}</NotificationBubble>
                    </Column>
                ) : (
                    <>
                        <Column span={12}>
                            <MemoizedPieChart dashboardInfo={dashboardInfo} />
                        </Column>
                        <Column span={12}>
                            <MemoizedBenefitsTable savingsInfo={savingsInfo} />
                            <Disclaimer>{staticConstants?.dashboard?.disclaimer}</Disclaimer>
                        </Column>
                    </>
                )}
            </Container>
        </Row>
    );
}, (prevProps, nextProps) =>
    isEqual(prevProps.savingsInfo, nextProps.savingsInfo) &&
	isEqual(prevProps.membershipDetails, nextProps.membershipDetails) &&
	isEqual(prevProps.dashboardInfo, nextProps.dashboardInfo)
);

Dashboard.propTypes = {
    savingsInfo: PropTypes.array,
    membershipDetails: PropTypes.object,
    dashboardInfo: PropTypes.object
};

export default Dashboard;

const Disclaimer = styled.div`
  font-family: ${typography.type.motiva_regular};
  font-size: 11px;
  margin: 5px 0 0 0;
  padding: 5px 0;
`;

const DashboardTitle=styled.div`
	font-size: 22px;
`;