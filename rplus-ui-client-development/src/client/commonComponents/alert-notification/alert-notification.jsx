/* eslint-disable arrow-body-style */
import React, { useState, useEffect } from 'react';
import loadable from '@ecuf/common/src/components/dynamic';
import ProfileAPI from '@euf/ele-loyalty/src/apis/slpProfile_API';
import { useSelector } from 'react-redux';
import { NotificationLayout, NotificationBubbleBody, NotificationTextFirstPart, NotificationTextSecondPart, NotificationTextLink, NotificationAcceptanceButton } from './alert-notification.styles';
import { getSessionStorage, setSessionStorage } from '../../common/browserStorage';

const TermsAndConditionsDrawer = loadable(() => import(/* webpackChunkName: "terms-condition-drawer" */'@euf/ele-loyalty/src/components/slp-terms-and-conditions/terms-conditions-drawer'));

const AlertNotification = () => {

    const [showTCDrawer, setShowTCDrawer] = useState(false);
    const TConClick = () => {
        setShowTCDrawer(true);
    };

    const isRPlus = useSelector((state) => state?.headerState?.CISData?.custAttrbs?.rewardsTierCd === 'PR7');

    const isTermsAndConditionAccepted = useSelector(
        (state) => {
            return ((state?.headerState?.CISData?.custAttrbs?.TERMSANDCONDITIONACCEPTED === 'Y' && isRPlus) || getSessionStorage('LOYALTY_IS_TC_ACCEPTED') === 'Y' );
        }
    );

    const [showTCAlert, setShowTCAlert] = useState(false);


    const onAcceptTC = async () => {
        setSessionStorage('LOYALTY_IS_TC_ACCEPTED', 'Y');
        try {
            await ProfileAPI.acceptTermsConditions('rewards');
            setShowTCAlert(false);
        } catch (err) {
            // eslint-disable-next-line no-console
            setShowTCAlert(false);
            console.error('Unable to accept terms and conditions', err);
        }
    };

    const LoadTCAlert = () => {
        return (<>
            <NotificationBubbleBody
                variant="warning">
                <NotificationTextFirstPart>
                    Don’t miss out!
                </NotificationTextFirstPart>
                &nbsp;
                <NotificationTextSecondPart>
                    To get the most out of Easy Rewards, accept our updated
                </NotificationTextSecondPart>
                <NotificationTextLink onClick={TConClick}>
                    Terms & Conditions.
                </NotificationTextLink>
                <NotificationAcceptanceButton size="xs" variant="primary" onClick={onAcceptTC}>
                    Accept
                </NotificationAcceptanceButton>
            </NotificationBubbleBody>
            {showTCDrawer && (
                <TermsAndConditionsDrawer
                    loyaltyOnly={true}
                    showDrawer={showTCDrawer}
                    acceptRequired
                    isRPlus={isRPlus}
                    onClose={() => setShowTCDrawer(false)}
                />
            )}
        </>);
    };

    useEffect(() => {
        setShowTCAlert(!isTermsAndConditionAccepted)
    }, [])


    return (
        <>
            {showTCAlert && <NotificationLayout>
                <LoadTCAlert />
            </NotificationLayout>}
        </>
    );
};

export default AlertNotification;