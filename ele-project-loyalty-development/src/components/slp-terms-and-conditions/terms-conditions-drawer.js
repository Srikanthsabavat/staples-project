import React, { useRef, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Drawer, Button, NotificationBubble, Spinner } from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import TermsAndConditionsPanel from './terms-conditions-panel';
import profile_API from '../../apis/slpProfile_API';
import styled from 'styled-components';
import { useCloseOnNav } from '../common/drawer-comps';

const NOP = () => {};

const TermsAndConditionsDrawer = ({ loyaltyOnly, acceptRequired, apiProxy='rewards', onOpen=NOP, onClose=NOP, onSuccess, showDrawer, isRPlus=false, isBPC=false, tabIndex }) => {
    const drawerRef = useRef();
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (showDrawer) {
            drawerRef.current.open();
        } else {
            drawerRef.current.close();
        }
    }, [showDrawer]);

    useCloseOnNav(drawerRef);

    const onAccept = () => {
        setError(false);
        setLoading(true);
        const data = { termsAndConditionAccepted: 'Y' };

        profile_API.updateProfile(apiProxy, 'termcondition', data)
            .then((results) => {
                if (results.data?.success) {
                    onSuccess?.();
                    drawerRef.current.close();
                } else {
                    setError(true);
                }
            })
            .catch(() => { setError(true); })
            .finally(() => setLoading(false));
    };

    const cta = () => {
        if (acceptRequired) {
            onAccept();
        } else {
            drawerRef.current.close();
        }
    };

    return (
        <Drawer ref={drawerRef} onClose={onClose} onOpen={onOpen} customCSS={'text-align: initial;'}>
            <Drawer.Trigger><React.Fragment /></Drawer.Trigger>
            <Drawer.Content>
                <Drawer.Title>
                    Terms and Conditions
                    <Drawer.Close />
                </Drawer.Title>
                <Drawer.Body customCSS={'padding: 12px 0;'}>
                    { error && (
                        <NotificationBubble variant={'failure'} maxWidth={true} customCSS={'margin: 0 24px 32px; width: calc(100% - 48px);'}>Whoops! Something went wrong. Please try again later.</NotificationBubble>
                    )}
                    <TermsAndConditionsPanel loyaltyOnly={loyaltyOnly} isRPlus={isRPlus} isBPC={isBPC} apiProxy={apiProxy} tabIndex={tabIndex} />
                    { loading && (
                        <Loading><Spinner size={'lg'} /></Loading>
                    )}
                </Drawer.Body>
                <Drawer.Footer>
                    <Button onClickHandler={cta} disabled={loading}>{acceptRequired ? 'Accept' : 'Close'}</Button>
                </Drawer.Footer>
            </Drawer.Content>
        </Drawer>
    );
};

export default TermsAndConditionsDrawer;

TermsAndConditionsDrawer.propTypes = {
    loyaltyOnly: PropTypes.bool,
    onOpen: PropTypes.func,
    onClose: PropTypes.func,
    showDrawer: PropTypes.bool,
    acceptRequired: PropTypes.bool,
    apiProxy: PropTypes.string,
    onSuccess: PropTypes.func,
    isRPlus: PropTypes.bool,
    tabIndex: PropTypes.number,
    isBPC: PropTypes.bool
};

const Loading = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    opacity: 60%;
    background-color: ${colors.dark_gray_1};
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
`;