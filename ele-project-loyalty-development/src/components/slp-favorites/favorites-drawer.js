import React, { useRef, useEffect, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import FavoritesPanel, { FavoritesContext } from './favorites-panel';
import { Drawer, Button, Link, NotificationBubble, Icon, useBreakpoint } from 'staples-ui';
import { SLPInvokeAnalytics } from '../../redux/actions';
import { SubmittableDrawerBody, useCloseOnNav } from '../common/drawer-comps';
import styled from 'styled-components';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';

const CloseWarningPanel = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    font-family: ${typography.type.motiva_medium};
    font-size: 16px;
    line-height: 24px;

    ${mixinBreakpoint('xs', `
        font-size: 14px;
        line-height: 20px;
    `)}
`;

const CloseWarningContent = styled.div`
    display: flex;
    gap: 12px;
`;

const CloseWarningButtons = styled.div`
    display: flex;
    gap: 12px;

    button {
        margin: 0;

        // Overriding staples-ui override which prevents focus outline unless nav via keyboard
        &:focus:not(:focus-visible) {
            outline: 1px dashed ${colors.black};
        } 
    }
`;

const FavoritesDrawer = ({ showDrawer, onClose, onSuccess, apiProxy='rewards' }) => {
    const drawerRef = useRef();
    const favoritesRef = useRef();
    const [scrollToTop, setScrollToTop] = useState(false);
    const [isSubmitting, setSubmitting] = useState(false);
    const [selectionChanged, setSelectionChanged] = useState(false);
    const [initialLoaded, setInitialLoaded] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [okayToClose, setOkToClose] = useState(true);
    const [requestClose, setRequestClose] = useState(false);
    const [showCloseWarning, setShowCloseWarning] = useState(false);
    const breakpoint = useBreakpoint();
    const [notificationIconSize, setNotificationIconSize] = useState('24');
    const [notificationButtonSize, setNotificationButtonSize] = useState('sm');
    const closeWarningRef = useRef();
    const closeWarningButtonRef = useRef();

    useEffect(() => {
        showDrawer ? drawerRef.current?.open?.() : drawerRef.current?.close?.();
    }, [showDrawer]);

    const onSubmit = async () => {
        setSubmitting(true);

        try {
            const response = await favoritesRef.current.submit();
            if (response.success) {
                closeDrawer();
                onSuccess?.();
            } else {
                throw new Error('Unable to select categories');
            }
        } catch (error) {
            console.error('Error changing favorites:', error);
        } finally {
            setSubmitting(false);
        }

    };

    const onDrawerClose = () => {
        setShowDetails(false);
        onClose?.();
    };

    useCloseOnNav(drawerRef);

    useEffect(() => {
        setScrollToTop(!!showDetails);
    }, [showDetails]);

    const warnOnClose = useCallback(() => {
        setShowCloseWarning(true);
    }, []);

    useEffect(() => {
        setOkToClose(!selectionChanged);
        setShowCloseWarning(false);
    }, [selectionChanged]);

    useEffect(() => {
        if (okayToClose && requestClose) {
            drawerRef.current?.close?.();
            setRequestClose(false);
        }
    }, [okayToClose, requestClose]);

    useEffect(() => {
        const isXSmall = ['xxs', 'xs'].includes(breakpoint);
        setNotificationIconSize(isXSmall ? '18' : '24');
        setNotificationButtonSize(isXSmall ? 'xs' : 'sm');
    }, [breakpoint]);

    useEffect(() => {
        if (showCloseWarning) {
            closeWarningButtonRef.current?.focus?.();
            closeWarningRef.current?.scrollIntoView?.();
        }

    }, [showCloseWarning]);

    const closeDrawer = () => {
        setOkToClose(true);
        setRequestClose(true);
    };

    const loadCloseWarning = () => (
        <NotificationBubble ref={closeWarningRef} variant={'warning'} alignItem={'flex-start'} isCustomIcon maxWidth>
            <CloseWarningPanel>
                <CloseWarningContent>
                    <Icon name={'warning-triangle'} color={'warning'} size={notificationIconSize} />
                    <span>Your chosen categories haven&apos;t been saved.</span></CloseWarningContent>
                <CloseWarningButtons>
                    <Button ref={closeWarningButtonRef} size={notificationButtonSize} onClickHandler={onSubmit}>Save & exit</Button>
                    <Button size={notificationButtonSize} variant={'secondary'} onClickHandler={closeDrawer}>Exit without saving</Button>
                </CloseWarningButtons>
            </CloseWarningPanel>
        </NotificationBubble>
    );

    return (
        <FavoritesContext.Provider value={{ setSelectionChanged, showDetails, setShowDetails }}>
            {showDrawer && (
                <Drawer
                    ref={drawerRef}
                    onClose={onDrawerClose}
                    backCallback={() => setShowDetails(false)}
                    backText={showDetails ? 'back' : null}
                    scrollBackToTop={scrollToTop}
                    preventClose={!okayToClose}
                    preventCloseCallback={warnOnClose}
                >
                    <Drawer.Trigger>
                        <React.Fragment />
                    </Drawer.Trigger>
                    <Drawer.Content>
                        <Drawer.Title>
                            Your bonus points categories
                            <Drawer.Close />
                        </Drawer.Title>
                        {showDetails && <Drawer.StickyHeader />}
                        <SubmittableDrawerBody isSubmitting={isSubmitting}>
                            {showCloseWarning && loadCloseWarning()}
                            <FavoritesPanel apiProxy={apiProxy} ref={favoritesRef} onLoadSuccess={() => setInitialLoaded(true)} />
                        </SubmittableDrawerBody>
                        {!showDetails && (
                            <Drawer.Footer customCSS={'align-items: center; z-index: 110;'}>
                                <Link color="black" customCSS={'width: 100%;text-align:center'} disabled={isSubmitting} size={'lg'} onClick={() => {
                                    closeDrawer();
                                    SLPInvokeAnalytics({
                                        type: 'LINK_TRACK',
                                        payload: {
                                            linkTo: '#',
                                            text: 'Loyaltycenter: Bonus points categories drawer : Cancel'
                                        }
                                    });
                                }}>Cancel</Link>
                                <Button customCSS={'width: 100%;'} onClick={onSubmit} disabled={isSubmitting || !initialLoaded || !selectionChanged}>Save</Button>
                            </Drawer.Footer>
                        )}
                    </Drawer.Content>
                </Drawer>
            )}
        </FavoritesContext.Provider>
    );
};

export default FavoritesDrawer;

FavoritesDrawer.propTypes = {
    showDrawer: PropTypes.bool,
    onClose: PropTypes.func,
    onSuccess: PropTypes.func,
    apiProxy: PropTypes.string
};