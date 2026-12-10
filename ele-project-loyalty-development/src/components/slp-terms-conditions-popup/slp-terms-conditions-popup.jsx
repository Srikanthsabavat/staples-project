import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Modal, Button, Link, Icon, Spinner, NotificationBubble } from 'staples-ui';
import TermsAndConditionsPanel from '../slp-terms-and-conditions/terms-conditions-panel';
import { ContentLayout, BtnLayout, TCProfileLayout, TCHeader, Greetings, SmallText, TCConfirmationText, TCConfirmLayout, ConfirmationMessage, LoadingPane, Footer } from './slp-terms-conditions-popup.styles';
import profile_API from '../../apis/slpProfile_API';
import { SLPInvokeAnalytics } from '../../redux/actions';
import { useRouter } from '@ecuf/common/src/router';


const TermsConditionsPopup = ({ showModal, apiProxy, firstName, valueSegment='', rewardsTierCode, onCloseSuccess, isReloadRouter, tabIndex, onSuccess, onFailure }) => {
    const [showTermsConditions, setShowTermsConditions] = useState(false);
    const [submitSuccessful, setSubmitSuccessful] = useState(false);
    const [isSubmitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const [isClosed, setIsClosed] = useState(true);
    const router = useRouter();

    useEffect(() => {
        setIsClosed(!showModal);
    }, [showModal]);

    const onClose = () => {
        setIsClosed(true);
        setShowTermsConditions(false);
        SLPInvokeAnalytics({
            type: 'LINK_TRACK',
            payload: {
                linkTo: '#',
                text: 'popup::Close Terms and conditions'
            }
        });
        onCloseSuccess?.(submitSuccessful);
    };

    const acceptTC = async () => {
        setSubmitError(false);
        setSubmitting(true);
        try {
            const updateTC = await profile_API.acceptTermsConditions(apiProxy);
            if (updateTC?.data?.success) {
                setSubmitSuccessful(true);
                onSuccess?.(true);
                if (isReloadRouter) {
                    router?.reload();
                }
            } else {
                throw 'Unable to accept terms and conditions';
            }

        } catch (err) {

            console.error('Unable to accept terms and conditions', err);
            setSubmitError(true);
            onFailure?.(true);
        } finally {
            setSubmitting(false);
            SLPInvokeAnalytics({
                type: 'LINK_TRACK',
                payload: {
                    linkTo: '#',
                    text: 'popup::Accept Terms and conditions'
                }
            });
        }
    };

    const gotoLoyaltyCenter = () => {
        router.pushRoute('/grs/rewards/sr/loyaltycenter');
        setIsClosed(true);
    };

    const isRPlus = () => (rewardsTierCode ? rewardsTierCode === 'PR7' : new RegExp('^PLUS').test(valueSegment));

    const AcceptButton = () => (
        <Button size="md" variant={'primary'} customCSS={'margin-top: 32px;'} onClickHandler={acceptTC}>
            Accept
        </Button>
    );

    const TCProfileSection = () => (
        <TCProfileLayout>
            <Greetings>{firstName && <span>Hi {firstName},</span>}</Greetings>
            <SmallText>{ isRPlus() ? 'Your Staples® Plus benefits have changed.' : 'We’ve converted your Staples Rewards® account.'}</SmallText>
            <TCHeader>Welcome to Easy Rewards</TCHeader>
            <SmallText>
                { isRPlus() ? 'To continue to use your Plus membership and get the most out of Easy Rewards, accept our updated ' : 'To get the most out of Easy Rewards, accept our updated ' }
                <Link customCSS={'margin: 0;'} onClick={() => {
                    setShowTermsConditions(true);
                    SLPInvokeAnalytics({
                        type: 'LINK_TRACK',
                        payload: {
                            linkTo: '#',
                            text: 'popup::Terms & Conditions'
                        }
                    });
                }}>Terms & Conditions</Link>.
            </SmallText>

            <AcceptButton />
        </TCProfileLayout>
    );

    const ConfirmTCSection = () => (
        <TCConfirmLayout>
            <Icon
                size={56}
                color="brand"
                name="check-circle"
            />

            <ConfirmationMessage>
                Thanks for accepting the Easy Rewards terms and conditions
            </ConfirmationMessage>

            <TCConfirmationText>
                You&apos;re officially an Easy Rewards member! For more details on how to earn and redeem points and to start choosing your categories to earn even more, check out your<Link size={'lg'} onClick={() => gotoLoyaltyCenter()}>Easy Rewards dashboard.</Link>
            </TCConfirmationText>

            <BtnLayout>
                <Button size="md" variant={'primary'} onClickHandler={() => onClose()}>
                    Close
                </Button>
            </BtnLayout>
        </TCConfirmLayout>
    );

    return (
        <Modal showModal={!isClosed}

            closeOnBackdropClick={false}
            hasCloseButton={true}
            onClose={onClose}
            customCSS={'> div:last-child { padding: 0; }'}
            id="tcmodalpopup">

            {submitError && <NotificationBubble variant={'failure'} maxWidth={true}>Whoops! Something went wrong. Please try again later.</NotificationBubble>}

            {submitSuccessful ? (
                <ConfirmTCSection />
            ) : showTermsConditions ? (<>
                <ContentLayout>
                    <TermsAndConditionsPanel loyaltyOnly={true} isRPlus={isRPlus()} tabIndex={tabIndex} />
                </ContentLayout>
                <Footer><AcceptButton /></Footer>
            </>) : (
                <TCProfileSection />
            )}

            {isSubmitting && <LoadingPane><Spinner size={'lg'} /></LoadingPane>}
        </Modal>
    );
};

TermsConditionsPopup.defaultProps = {
    apiProxy: 'rewards',
    onSuccess: () => { },
    onFailure: () => { },
    showModal: false,
    firstName: '',
    lastName: '',
    onCloseSuccess: () => { },
    isReloadRouter: false,
    tabIndex: 0
};

TermsConditionsPopup.propTypes = {
    apiProxy: PropTypes.string,
    onSuccess: PropTypes.func,
    onFailure: PropTypes.func,
    showModal: PropTypes.bool,
    firstName: PropTypes.string,
    valueSegment: PropTypes.string,
    rewardsTierCode: PropTypes.string,
    onCloseSuccess: PropTypes.func,
    isReloadRouter: PropTypes.bool,
    tabIndex: PropTypes.number,
};

export default TermsConditionsPopup;
