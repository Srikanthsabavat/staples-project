import React, { useEffect, useRef, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import slpOffers_API from '../../apis/slpOffers_API';
import OfferDetailsDrawer from './slp-offer-details-drawer';
import EnrollmentDrawer from '../slp-enrollment-drawer/slp-enrollment-drawer';
import { useRouter } from '@ecuf/common/lib/router';
import { offerActivationFailed } from '../../helpers/slp-helpers';
import { analyticsActivated, analyticsActivateError } from './analytics-helpers';
import { useSelector } from 'react-redux';
import { Drawer } from 'staples-ui/dist/components/Drawer/Drawer';
import styled from 'styled-components';
import { Button } from 'staples-ui/dist/components/Button/Button';


const SkuOfferDetailsDrawer = ({
    title,
    onOpen,
    onClose,
    showDrawer,
    offerId,
    apiProxy,
    activateOfferDrawerCallback,
    enrollSuccessCallback,
    isEnrolled,
    destinationUrl
}) => {
    const [offer, setOffer] = useState();
    const [opened, setOpened] = useState(false);
    const detailDrawerRef = useRef();
    const [reloadOnClose, setReloadOnClose] = useState(false);
    const [enrolledState, setEnrolledState] = useState(isEnrolled);
    const isLoggedIn = useSelector((state) => state.headerState?.JWT?.isLoggedIn);
    // const [showLoggedOutDrawer, setShowLoggedOutDrawer] = useState(false);
    const router = useRouter();
    const loggedOutDrawerRef = useRef();

    useEffect(() => {
        if (enrolledState) {
            slpOffers_API.getOffersById(apiProxy, offerId)
                .then((results) => {
                    setOffer(results?.data?.results[0]);
                    detailDrawerRef.current?.open?.();
                })
                .catch((error) => {
                    console.error(`Failed to retreive offerId by ${offerId} `, error);
                    // open drawer without offer to indicate problem:
                    detailDrawerRef.current?.open?.();
                });
        }
    }, [enrolledState]);

    useEffect(() => {
        if (!isLoggedIn) {
            loggedOutDrawerRef.current?.open?.();
        }
    }, [isLoggedIn]);

    const onEnrollment = (rewardsNumber) => {
        setReloadOnClose(true);
        setEnrolledState(true);
        enrollSuccessCallback?.(rewardsNumber);
    };

    const _onOpen = useCallback(() => {
        if (!opened) {
            setOpened(true);
            onOpen?.();
        }
    }, [opened]);

    const _onEnrollClose = () => {
        enrolledState || onClose?.();
    };

    const _onDetailsClose = useCallback(() => {
        if (reloadOnClose) {
            router.reload();
        }
        else {
            onClose?.();
        }
    }, [reloadOnClose, onClose]);

    const onActivate = async () => {
        try {
            const activateOffers = await slpOffers_API.manageOffers(apiProxy, [offer.id]);
            if (offerActivationFailed(activateOffers)) {
                throw activateOffers?.msg;
            }
            else {
                setOffer({ ...offer, activated: true });
                activateOfferDrawerCallback?.();
                analyticsActivated({ ...offer, activationId: activateOffers?.data?.activateOffersResult[0]?.activationId });
                return { success: true };
            }
        } catch (err) {
            console.error('Unable to activate offers', err);

            analyticsActivateError('500');

            return { success: false };
        }
    };

    const gotoLogin = () => {
        loggedOutDrawerRef.current?.close?.();
        const loginUrl = '/idm/com/login';
        const targetUrl = encodeURIComponent(router.asPath ?? '/');
        router.pushRoute(`${loginUrl}?TARGET=-SM-${targetUrl}`);
    };

    const showLoggedOutDrawer = () => (
        <Drawer
            onClose={() => onClose?.()}
            onOpen={() => onOpen?.()}
            ref={loggedOutDrawerRef}
            centerTitle={true}
        >
            <Drawer.Content>
                <Drawer.Title>
                    Sign in for savings
                    <Drawer.Close />
                </Drawer.Title>
                <Drawer.Body>
                    <LoggedOutLayout>
                        <h2>Sign in or create an account to activate rewards.</h2>
                        <Button onClickHandler={gotoLogin}>Sign in or create account</Button>
                    </LoggedOutLayout>
                </Drawer.Body>
            </Drawer.Content>
        </Drawer>
    );

    return showDrawer && (
        !isLoggedIn ? (
            showLoggedOutDrawer()
        ) :
            enrolledState ? (
                <OfferDetailsDrawer title={title} detailDrawerRef={detailDrawerRef} onActivate={onActivate} apiProxy={apiProxy} offerDetails={offer} onOpen={_onOpen} onClose={_onDetailsClose} destinationUrl={destinationUrl} />
            ) : (
                <EnrollmentDrawer apiProxy={apiProxy} showDrawer onSuccess={onEnrollment} onOpen={_onOpen} onClose={_onEnrollClose} />
            )
    );
};

SkuOfferDetailsDrawer.propTypes = {
    title: PropTypes.string,
    onOpen: PropTypes.func,
    onClose: PropTypes.func,
    showDrawer: PropTypes.bool,
    offerId: PropTypes.string,
    apiProxy: PropTypes.string,
    activateOfferDrawerCallback: PropTypes.func,
    enrollSuccessCallback: PropTypes.func,
    isEnrolled: PropTypes.bool,
    destinationUrl: PropTypes.string
};

export default SkuOfferDetailsDrawer;

const LoggedOutLayout = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
`;