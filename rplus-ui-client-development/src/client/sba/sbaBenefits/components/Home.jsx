import React, { useEffect, useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import isEmpty from 'lodash/isEmpty';
import { Spinner } from 'staples-ui/dist/components/Animations/Spinner';
import { Column, Container, Row } from 'staples-ui/dist/components/Grid/Grid';
import { colors } from 'staples-ui/dist/styles/colors';
import { withRouter } from '@ecuf/common/src/router';
import get from 'lodash/get';
import BenefitsNavBar from '../../../commonComponents/benefitsNavbar/benefitsNavbar';
import TermsandConditions from '../../../commonComponents/termsandcons/termsandcons';
import ProgramDetails from '../../../commonComponents/programDetails/programDetails';
import Dashboard from '../../../commonComponents/dashboard/dashboard';
import FeaturedBenefits from '../../../commonComponents/featuredBenefits/featuredBenefits';
import ToastBarNotification from '../../../commonComponents/toastBarNotification/toastBarNotification';
import SbaCarousel from './sbacarousel';
import ObserverRenderer from '@ecuf/common/src/components/observer-renderer';
import {
    fetchGlobalMembershipDetailsForSBA,
    fetchActiveUserDetails,
    fetchOwnerDataDetails,
    fetchProductTileInfo
} from '../redux/actions';
import {
    getProgramInfo,
    getMembershipInfo,
    getSavingsInfo,
    getUserDetails,
    getOwnerDetails,
    getSbaBenefitsSkuInfo,
    getConstants
} from '../redux/selectors/site';
import { callAnalytics, contentLoading, linkTrack } from '../../../common/analytics/redux/actions';
import { linkTrackModel } from '../../../common/analytics/linkTrackModel';
import { setPageAnalytics } from '../../../common/analytics/setPageAnalytics';
import { useServiceContext } from '../../../common/helpers';

const Home = () => {
    const dispatch = useDispatch();

    // Access Redux state using useSelector
    const {
        programInfo,
        membershipInfo,
        savings,
        userInfo,
        ownerDetails,
        sbaBenefitsSkus,
        userTypeForAutoRenew,
        staticConstants,
        JWT,
        userVariables,
        siteVariables,
        userContact,
        clientSBAConfigs,
        globalMembershipErrors,
        ownerDetailsError
    } = useSelector((state) => ({
        programInfo: getProgramInfo(state.sbaBenefits),
        membershipInfo: getMembershipInfo(state.sbaBenefits),
        savings: getSavingsInfo(state.sbaBenefits),
        userInfo: getUserDetails(state.sbaBenefits),
        ownerDetails: getOwnerDetails(state.sbaBenefits),
        sbaBenefitsSkus: getSbaBenefitsSkuInfo(state.sbaBenefits),
        userTypeForAutoRenew: get(state, 'headerState.userInfo.userType'),
        staticConstants: getConstants(state.sbaBenefits),
        JWT: get(state, 'headerState.JWT'),
        userVariables: get(state, 'sbaBenefits.userVariables'),
        siteVariables: get(state, 'siteVariables'),
        userContact: get(state, 'headerState.userInfo.contact'),
        clientSBAConfigs: get(state, 'sbaBenefits.clientSBAConfigs'),
        globalMembershipErrors: get(state, 'sbaBenefits.errors'),
        ownerDetailsError: get(state, 'sbaBenefits.ownerDetailsError'),
    }));

    const skus = useMemo(() => clientSBAConfigs?.benefits?.sku || [], [clientSBAConfigs]);

    const serviceContext = useServiceContext();

    // Fetch data and dispatch analytics on mount
    useEffect(() => {
        const req = { fromDate: '', toDate: '' };

        fetchProductTileInfo(dispatch, skus, serviceContext);
        fetchGlobalMembershipDetailsForSBA(dispatch, req);
        fetchActiveUserDetails(dispatch, req);
        fetchOwnerDataDetails(dispatch, req);
        dispatch(contentLoading());
        dispatchAnalytics();
    }, [dispatch, skus, userVariables]);

    const dispatchAnalytics = useCallback(() => {
        const analyticsModel = setPageAnalytics(userVariables, siteVariables, JWT, null, 'sbaBenefits');
        dispatch(callAnalytics(analyticsModel));
    }, [dispatch, JWT, siteVariables, userVariables]);

    const handleScroll = useCallback((divId) => {
        const analyticsModel = linkTrackModel(`#${divId}`, divId);
        dispatch(linkTrack(analyticsModel));

        const targetLoc = document.getElementById(divId);
        const topPos = divId === 'sbacarousel' || divId === 'dashboard' || divId === 'benefits'
            ? targetLoc.offsetTop - 90
            : 0;
        setTimeout(() => {
            window.scrollTo(25, topPos);
        }, 1000);
    }, [dispatch]);


    const carouselTitle = useMemo(() => {
        if (!isEmpty(membershipInfo)) {
            const membershipType = membershipInfo?.membershipType;
            if (membershipType === 'PREMIUM') return 'Premium member favorites';
            if (membershipType === 'SELECT') return 'K-cup deals';
        }
        return '';
    }, [membershipInfo]);

    const carouselHoverArrowColor = useMemo(() => {
        if (!isEmpty(membershipInfo)) {
            const membershipType = membershipInfo?.membershipType;
            if (membershipType === 'PREMIUM') return 'premium';
            if (membershipType === 'SELECT') return 'select';
        }
        return '';
    }, [membershipInfo]);

    const isLoading = useMemo(() => (
        (isEmpty(programInfo) && isEmpty(globalMembershipErrors)) ||
            (isEmpty(ownerDetails) && isEmpty(ownerDetailsError))
    ), [programInfo, globalMembershipErrors, ownerDetails, ownerDetailsError]);

    const tabsData = useMemo(() => ({
        tabs: [
            { id: 1, name: 'Savings dashboard', href: 'dashboard' },
            { id: 3, name: 'Benefits', href: 'benefits' },
            { id: 4, name: 'Member-only savings', href: 'sbacarousel' }
        ]
    }), []);

    return (
        <Row customCSS={{ backgroundColor: `${colors.light_gray_2}` }}>
            <ToastBarNotification />
            <Container>
                <BenefitsNavBar userContact={userContact} tabsData={tabsData} onClick={handleScroll} />
                {isLoading ? (
                    <Spinner size={'lg'} />
                ) : (
                    <Row customCSS={{ marginTop: '20px' }}>
                        <Column spanXS={12} spanSM={3} spanMD={3} spanLG={3}>
                            <ProgramDetails
                                JWT={JWT}
                                programInfo={programInfo}
                                ownerDetails={ownerDetails}
                                userInfo={userInfo}
                                userTypeForAutoRenew={userTypeForAutoRenew}
                            />
                        </Column>
                        <Column spanXS={12} spanSM={9} spanMD={9} spanLG={9}>
                            <Dashboard
                                dashboardInfo={programInfo}
                                membershipDetails={membershipInfo}
                                savingsInfo={savings}
                            />
                        </Column>
                    </Row>
                )}


                <Column span={12}>
                    <ObserverRenderer>
                        <FeaturedBenefits
                            featureBenefits={staticConstants.featureBenefits}
                            membershipType={membershipInfo?.membershipType}
                        />
                    </ObserverRenderer>
                </Column>

                <Column span={12}>
                    {!isEmpty(sbaBenefitsSkus) && (
                        <SbaCarousel
                            itemInfo={sbaBenefitsSkus}
                            userVariables={userVariables}
                            siteVariables={siteVariables}
                            title={carouselTitle}
                            hoverArrowColor={carouselHoverArrowColor}
                            type="standard"
                        />
                    )}
                </Column>

                <Column span={12}>
                    {programInfo && (
                        <TermsandConditions
                            programInfo={programInfo}
                            staticConstants={staticConstants.termsandConditions}
                        />
                    )}
                </Column>
            </Container>
        </Row>
    );
};

export default withRouter(Home);
