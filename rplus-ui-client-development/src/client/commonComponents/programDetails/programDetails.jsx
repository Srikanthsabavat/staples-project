import React, { useEffect, useCallback, useRef, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import { Tooltip } from 'staples-ui/dist/components/Tooltip/Tooltip';
import { toggleDrawer } from '../redux/actions';
import { getConstants } from '../../plusBenefits/redux/selectors/site';
import { changeDateToMDY, getTermEndDate } from '../utils/dateFormat';
// import CancelMembership from './cancelMembership';
import isEmpty from 'lodash/isEmpty';
import { linkTrack } from '../../common/analytics/redux/actions';
import { linkTrackModel } from '../../common/analytics/linkTrackModel';
import { GetPlatform } from '../utils/getPlatform';
import { Link as SUILink } from 'staples-ui/dist/components/Link/Link';
import { withRouter } from '@ecuf/common/src/router';
import loadable from '@ecuf/common/src/components/dynamic';
import NewMembershipOwnerDrawer from '../../commonComponents/newMembershipOwnerDrawer/newMembershipOwnerDrawer';
import styled from 'styled-components';
import { typography } from 'staples-ui/dist/styles/fonts';
import { colors } from 'staples-ui/dist/styles/colors';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

const CancelMembershipPopup = loadable(() => import('../cancel-membership/cancel-membership'));
const AutoRenewMembership = loadable(() => import('../autoRenewMembership/autoRenewMembership'));

const Link = ({ ...props }) => <SUILink {...props} color={'black'} underline customCSS={'margin: 0; font-size: 15px;'} />;

const ProgramDetails = ({ router, programInfo, userInfo, ownerDetails }) => {
    const dispatch = useDispatch();
    const ownerDrawerRef = useRef(null);
    const shipToDrawerRef = useRef(null);
    const [isSessionCancelAccess, setSessionCancelAccess] = useState(false);

    // Selectors to access Redux state
    const staticConstants = useSelector((state) => getConstants(state.plusBenefitsState));
    const userType = useSelector((state) => state.headerState?.JWT?.userType);

    const isSuperUser = true;//useMemo(() => ['SYS', 'CSR'].includes(userType), [userType]);
    const isAdmin = useMemo(() => userType === 'AMN' || isSuperUser, [userType, isSuperUser]);
    // const isCancelVisible = () => {
    //     const hiddenUserTypeArray = ['SYS', 'CSR', 'GPO', 'GST', 'PTL'];
    //     const membershipStatus = programInfo?.membership?.status;
    //     return membershipStatus && membershipStatus !== 'NOT_A_MEMBER' && !isEmpty(userTypeForAutoRenew) && hiddenUserTypeArray.includes(userTypeForAutoRenew);
    // };

    // Effect to handle router queries on component mount
    useEffect(() => {
        if (router?.query?.showOwner === 'true') {
            openSelectOwnerDrawer();
            ownerDrawerRef?.current?.open?.();
        }

        if (router?.query?.showShipTo === 'true') {
            openSelectShipToDrawer();
            shipToDrawerRef?.current?.open?.();
        }
    }, [router]);

    useEffect(() => {
        if (typeof sessionStorage !== 'undefined') {
            setSessionCancelAccess(sessionStorage.getItem('CANCEL_MEMBERSHIP_POPUP') === 'yes');
        }
    }, []);


    // Handles link tracking
    const analyticsLinkTrack = useCallback((href, analyticsLinkName) => {
        try {
            const analyticsModel = linkTrackModel(href, analyticsLinkName);
            dispatch(linkTrack(analyticsModel));
        } catch (error) {
            // eslint-disable-next-line no-console
            console.error('Analytics link tracking error:', error);
        }
    }, [dispatch]);

    // Opens membership owner drawer
    const openSelectOwnerDrawer = useCallback((triggerFlag = false) => {
        analyticsLinkTrack(staticConstants.programDetails.membershipOwnerLink, 'membershipOwner');
        dispatch(toggleDrawer({
            showSelectOwner: true,
            showShipTo: false,
            showConfirm: false,
            isTriggerFromShipToLink: triggerFlag,
        }));
    }, [dispatch, analyticsLinkTrack, staticConstants]);

    // Opens ship-to drawer
    const openSelectShipToDrawer = useCallback(() => {
        analyticsLinkTrack(staticConstants.programDetails.shipToLink, 'membershipShipToDrawer');
        if (!isEmpty(ownerDetails) && ownerDetails.isOwnerActive && (ownerDetails.shipToId || ownerDetails.firstName && ownerDetails.lastName)) {
            dispatch(toggleDrawer({
                hideBackButton: true,
                showSelectOwner: false,
                showShipTo: true,
                showConfirm: false,
            }));
        } else {
            openSelectOwnerDrawer(true);
        }
    }, [ownerDetails, analyticsLinkTrack, staticConstants, dispatch, openSelectOwnerDrawer]);

    // Check if user is a supervisor or associate
    const isRoleSupervisorOrAssociate = ['ASC', 'SUP'].includes(userType);

    // Generate tooltip text
    // const tooltipText = (text) => text;

    const loadMembershipOwnerDrawerLink = () => (
        <LinkLayout>
            <Link
                id="membershipOwner"
                tabIndex="0"
                role="presentation"
                aria-label={
                    ownerDetails?.firstName && ownerDetails?.lastName
                        ? `${staticConstants.programDetails.userName} ${ownerDetails.firstName} ${ownerDetails.lastName} selected`
                        : `${staticConstants.programDetails.pleaseSelect} ${staticConstants.programDetails.userName}`
                }
                href={staticConstants.programDetails.membershipOwnerLink}
                onClick={() => openSelectOwnerDrawer()}
            >
                {ownerDetails?.firstName && ownerDetails?.lastName
                    ? `${ownerDetails.firstName} ${ownerDetails.lastName}`
                    : staticConstants.programDetails.pleaseSelect}
            </Link>
        </LinkLayout>
    );

    const loadMembershipShipToDrawerLink = () => (
        <LinkLayout>
            <Link
                tabIndex="0"
                role="presentation"
                aria-label={
                    ownerDetails?.shipToId
                        ? `${staticConstants.programDetails.shipTo} ${ownerDetails.shipToId} selected`
                        : `${staticConstants.programDetails.pleaseSelect} ${staticConstants.programDetails.shipTo}`
                }
                href={staticConstants.programDetails.shipToLink}
                onClick={() => openSelectShipToDrawer()}
            >
                {ownerDetails?.shipToId
                    ? ownerDetails.shipToId
                    : staticConstants.programDetails.pleaseSelect}
            </Link>
        </LinkLayout>
    );

    const membership = programInfo?.membership;
    const totalLifetimeSavings = programInfo?.savings;
    const stringLink = GetPlatform.appendStringInAriaLabel();

    return (
        <ProgDetails>
            <PrdMainHeading>{staticConstants.programDetails.heading}</PrdMainHeading>

            {/* Membership Type */}
            <MemContainer>
                <PrdHeaders>{staticConstants.programDetails.membershipType}</PrdHeaders>
                <PrdDetails>
                    {membership?.membershipType === 'PREMIUM'
                        ? 'Staples Premium'
                        : membership?.membershipType === 'SELECT'
                            ? 'Staples Select'
                            : 'Staples Plus'}
                </PrdDetails>
            </MemContainer>
            <Border />

            {/* Member Since */}
            <MemContainer>
                <PrdHeaders>{staticConstants.programDetails.memberSince}</PrdHeaders>
                <Padbtm36>
                    {membership && changeDateToMDY(membership.joinDate)}
                </Padbtm36>

                {/* Lifetime Savings */}
                {totalLifetimeSavings &&
                    totalLifetimeSavings.map((item) => (item.type === 'LTS' ? (
                        <React.Fragment key={item.amount}>
                            <LifetimeSavings>{staticConstants.programDetails.lifetimeSavings}</LifetimeSavings>
                            <Padbtm36>
                                ${Math.round(item.amount).toLocaleString('en')}
                            </Padbtm36>
                        </React.Fragment>
                    ) : null)
                    )}

                {/* Membership Renewal and Expiration Date */}
                {membership?.currentTermEndDate && (
                    <React.Fragment>
                        <PrdHeaders>{staticConstants.programDetails.renewDate}</PrdHeaders>
                        <Padbtm36>
                            {getTermEndDate(membership.currentTermEndDate)}
                        </Padbtm36>

                        <PrdHeaders>{staticConstants.programDetails.expirationDate}</PrdHeaders>
                        <PrdDetails>{changeDateToMDY(membership.currentTermEndDate)}</PrdDetails>
                    </React.Fragment>
                )}
            </MemContainer>

            <Border />
            <MemContainer>
                {userInfo && userInfo.userCount != undefined && <>
                    <PrdHeaders>{staticConstants.programDetails.numberOfUsers}</PrdHeaders>
                    <Padbtm36>{userInfo.userCount}</Padbtm36>
                </>}

                {
                    !isRoleSupervisorOrAssociate ? (
                        <React.Fragment>
                            <PrdHeaders>{staticConstants.programDetails.userName}</PrdHeaders>
                            <NewMembershipOwnerDrawer
                                ownerDetails={ownerDetails}
                                membershipInfo={membership}
                                loadCustomDrawerTriggerFunction={loadMembershipOwnerDrawerLink}
                                drawerRef={ownerDrawerRef} />
                        </React.Fragment>
                    ) : (
                        <Tooltip
                            minWidth={200}
                            position="right"
                            haveTabIndex="false"
                            triggerElement={(
                                <>
                                    <PrdHeaders>{staticConstants.programDetails.userName}</PrdHeaders>
                                    <PrdDetails>
                                        <PrdLinksDisableBold>
                                            {ownerDetails
                                                && ownerDetails.firstName
                                                && ownerDetails.lastName ? `${ownerDetails.firstName} ${ownerDetails.lastName}`
                                                : staticConstants.programDetails.pleaseSelect}
                                        </PrdLinksDisableBold>
                                    </PrdDetails>
                                </>
                            )}
                        >
                            {staticConstants.programDetails.userNameTooltip}
                        </Tooltip>
                    )
                }
            </MemContainer>
            <Border />
            <MemContainer>

                {
                    !isRoleSupervisorOrAssociate ? (
                        <>
                            <PrdHeaders>
                                {staticConstants.programDetails.shipTo}</PrdHeaders>
                            <PrdDetails>
                                <NewMembershipOwnerDrawer
                                    ownerDetails={ownerDetails}
                                    membershipInfo={membership}
                                    loadCustomDrawerTriggerFunction={loadMembershipShipToDrawerLink}
                                    drawerRef={shipToDrawerRef} />
                            </PrdDetails>
                        </>
                    ) : (
                        <Tooltip
                            minWidth={200}
                            position="right"
                            haveTabIndex="false"
                            triggerElement={(
                                <>
                                    <PrdHeaders>{staticConstants.programDetails.shipTo}</PrdHeaders>
                                    <PrdDetails>
                                        <PrdLinksDisableBold>
                                            {ownerDetails && ownerDetails.shipToId ? ownerDetails.shipToId
                                                : staticConstants.programDetails.pleaseSelect}
                                        </PrdLinksDisableBold>
                                    </PrdDetails>
                                </>
                            )}
                        >
                            {staticConstants.programDetails.shipToTooltip}
                        </Tooltip>
                    )
                }
            </MemContainer>
            <Border />
            <Padtop36>
                <Link
                    aria-label={`${stringLink} ${staticConstants.programDetails.managePayment}`}
                    href={staticConstants.programDetails.managePaymentLink}
                    onClick={() => analyticsLinkTrack(staticConstants.programDetails.managePaymentLink, 'manageSavedCards')}>
                    {staticConstants.programDetails.managePayment}
                </Link>
            </Padtop36>
            {(isAdmin || isSessionCancelAccess) && (
                <Padtop36>
                    <CancelMembershipPopup Link={Link} />
                </Padtop36>
            )}
            {isSuperUser && (
                <Padtop36>
                    <AutoRenewMembership membership={membership} Link={Link} />
                </Padtop36>
            )}
        </ProgDetails>
    );
};

ProgramDetails.defaultProps = {
    programInfo: {},
    userInfo: {},
    ownerDetails: {},
    userTypeForAutoRenew: '',
};

ProgramDetails.propTypes = {
    programInfo: PropTypes.object,
    userInfo: PropTypes.object,
    ownerDetails: PropTypes.object,
    userTypeForAutoRenew: PropTypes.string,
    router: PropTypes.object.isRequired,
};

export default withRouter(ProgramDetails);

const ProgDetails = styled.div`
  padding-left: 12px;
`;

const MemContainer = styled.div`
  padding-top: 36px;
  padding-bottom: 36px;

  &.postionCenter {
    text-align: center;
  }

  &.borderRight {
    border-right: 3px solid #9b9b9b;

    ${mixinBreakpoint('md', `
      border-right: unset;
    `)}

    ${mixinBreakpoint('sm', `
      border-right: unset;
    `)}
  }

  &.borderLeft {
    border-left: 3px solid #9b9b9b;

    ${mixinBreakpoint('md', `
      border-left: unset;
    `)}

    ${mixinBreakpoint('sm', `
      border-left: unset;
    `)}
  }
`;

const Border = styled.div`
  border-bottom: 1px solid ${colors.neutral_gray};
`;

const Padtop36 = styled.div`
  padding-top: 36px;
  min-height: 31px;
  box-sizing: content-box;
  display: flex;
  align-items: center;
`;

const PrdDetails = styled.div`
  font-family: ${typography.type.motiva_bold};
  line-height: 24px;
  font-size: 15px;
  padding-top: 6px;
`;

const LinkLayout = styled(PrdDetails)`
  padding-left: 4px;
`;

const PrdMainHeading = styled.h3`
  font-family: ${typography.type.motiva_bold};
  line-height: 24px;
  font-size: 14px;
  margin: 0;
`;

const Padbtm36 = styled(PrdDetails)`
  padding-bottom: 36px;
`;

const PrdHeaders = styled.div`
  font-family: ${typography.type.motiva_regular};
  line-height: 18px;
  font-size: 13px;
`;

const LifetimeSavings = styled(PrdHeaders)`
  font-weight: normal;
  margin: auto;
`;

const PrdLinks = styled.div`
  font-family: ${typography.type.motiva_regular};
  line-height: 18px;
  font-size: 13px;
  text-decoration: underline;
  cursor: pointer;
`;

const PrdLinksDisableBold = styled(PrdLinks)`
  font-family: ${typography.type.motiva_bold};
  cursor: default;
  text-decoration: none !important;
`;

