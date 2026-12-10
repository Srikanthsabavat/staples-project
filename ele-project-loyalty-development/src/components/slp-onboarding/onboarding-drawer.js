import styled from 'styled-components';
import { Drawer, Link, Button, Spinner } from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import WelcomePanel from './welcome-panel';
import FavoritesPanel, { FavoritesContext } from '../slp-favorites/favorites-panel';
import SetupCompletePanel from './setup-complete-panel';
import { SLPInvokeAnalytics } from '../../redux/actions';
import { useRouter } from '@ecuf/common/src/router';
import { useCloseOnNav } from '../common/drawer-comps';

const [PAGE_WELCOME, PAGE_FAVORITES, PAGE_COMPLETE] = Array(3)
    .fill()
    .map((val, index) => index);
const pageComps = Array(3);
pageComps[PAGE_WELCOME] = () => <WelcomePanel />;
// eslint-disable-next-line react/prop-types
pageComps[PAGE_FAVORITES] = forwardRef(({ apiProxy, onShowDetail, showDetail }, ref) => <FavoritesPanel apiProxy={apiProxy} onShowDetail={onShowDetail} showDetail={showDetail} ref={ref} />);
pageComps[PAGE_COMPLETE] = () => <SetupCompletePanel />;

const OnboardingDrawer = ({ apiProxy = 'rewards', showDrawer = false, onOpen, onClose, includeWelcome = true, reloadOnClose = true }) => {
    const drawerRef = useRef();
    const [page, setPage] = useState(includeWelcome ? PAGE_WELCOME : PAGE_FAVORITES);
    const favoritesRef = useRef();
    const [showDetails, setShowDetails] = useState();
    const [scrollToTop, setScrollToTop] = useState(false);
    const [isSubmitting, setSubmitting] = useState(false);
    const [isLoading, setLoading] = useState(true);
    const [selectionChanged, setSelectionChanged] = useState(false);
    const router = useRouter();

    useCloseOnNav(drawerRef);

    const Panel = useMemo(() => (
        page === PAGE_WELCOME ? WelcomePanel :
            page === PAGE_FAVORITES ? FavoritesPanel :
                SetupCompletePanel
    ), [page]);

    const getPanelProps = () => (
        page === PAGE_FAVORITES
            ? { apiProxy, ref: favoritesRef, onLoadSuccess: () => setLoading(false) }
            : page === PAGE_COMPLETE
                ? { onRedirect: () => drawerRef.current?.close?.() }
                : {}
    );

    const renderFooter = (ctaText, cancelText, disabled=false) => (
        <Drawer.Footer customCSS={'align-items: center;'}>
            <Link onClick={() => {
                drawerRef.current?.close?.();
                SLPInvokeAnalytics({
                    type: 'LINK_TRACK',
                    payload: {
                        linkTo: '#',
                        text: `EnrollmentDrawer: ${cancelText}`
                    }
                });
            }} size={'lg'}>{cancelText}</Link>
            <Button onClickHandler={() => onNext(ctaText)} disabled={disabled}>{ctaText}</Button>
        </Drawer.Footer>
    );

    const loadFooter = () => (
        page === PAGE_WELCOME ? renderFooter('Let’s get started', 'I’ll do this later') :
            page === PAGE_FAVORITES && !showDetails ? renderFooter('Save', 'Skip', isLoading || isSubmitting || !selectionChanged) :
                null
    );

    useEffect(() => {
        showDrawer ? drawerRef.current?.open?.() : drawerRef.current?.close?.();
    }, [showDrawer]);

    const onNext = async (ctaText) => {
        if (page === PAGE_WELCOME) {
            setPage(page + 1);
        } else if (page === PAGE_FAVORITES && favoritesRef.current?.submit) {
            setSubmitting(true);
            favoritesRef.current.submit()
                .then((response) => (response.success && setPage(page + 1)))
                .finally(() => setSubmitting(false));
        }
        SLPInvokeAnalytics({
            type: 'LINK_TRACK',
            payload: {
                linkTo: '#',
                text: `EnrollmentDrawer: ${ctaText}`
            }
        });
    };

    const onBackCallback = () => {
        setShowDetails(false);
    };

    useEffect(() => {
        setScrollToTop(!!showDetails);
    }, [showDetails]);

    const onCloseCheck = () => {
        if (reloadOnClose) {
            router.reload();
        }
        else {
            onClose?.();
        }
    };

    return (
        <FavoritesContext.Provider value={{ setSelectionChanged, showDetails, setShowDetails }}>
            <Drawer ref={drawerRef} onClose={onCloseCheck} onOpen={onOpen} backCallback={onBackCallback} backText={'back'} scrollBackToTop={scrollToTop}>
                <Drawer.Trigger>
                    <React.Fragment />
                </Drawer.Trigger>
                <Drawer.Content>
                    <Drawer.Title>
                        Welcome to Easy Rewards
                        <Drawer.Close />
                    </Drawer.Title>
                    { showDetails && <Drawer.StickyHeader />}
                    <Drawer.Body customCSS={bodyCSS}>
                        <Panel {...getPanelProps()} />
                        {isSubmitting && (
                            <SubmittingPanel>
                                <Spinner size="lg" />
                            </SubmittingPanel>
                        )}
                    </Drawer.Body>
                    { loadFooter() }
                </Drawer.Content>
            </Drawer>
        </FavoritesContext.Provider>
    );
};

OnboardingDrawer.propTypes = {
    apiProxy: PropTypes.string,
    showDrawer: PropTypes.bool,
    onOpen: PropTypes.func,
    onClose: PropTypes.func,
    includeWelcome: PropTypes.bool,
    reloadOnClose: PropTypes.bool,
};

export default OnboardingDrawer;

const bodyCSS = `
    position: relative;
    padding-left: 12px;
    padding-right: 12px;
`;

const SubmittingPanel = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 70%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${colors.dark_gray_2};
`;