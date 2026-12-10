import PropTypes from 'prop-types';
import React, { useCallback, useState } from 'react';
import styled from 'styled-components';
import { LoadingPanel } from '../common/drawer-comps';
import SLPOffersCard from './slp-offer-card';
import { useOffersContext } from './offers-context';
import { NotificationBubble } from 'staples-ui';
import { typography } from 'staples-ui/dist/styles/fonts';
import mixinBreakpoint from '../common/drawer-spacing';

const SlpOffersGrid = ({ title, isLoading, isUpdating, loadError, offerIds, isFeaturedOffers }) => {
    const { offerById } = useOffersContext();
    const [activateErrorId, setActivateErrorId] = useState(null);

    // lastActivated is just used as a mechanism to trigger vdom refresh:
    // eslint-disable-next-line no-unused-vars
    const [lastActivated, setLastActivated] = useState(null);

    const onActivate = useCallback(({ id, success }) => {
        setActivateErrorId(success ? null : id);
        // success && setLastActivated(id);
    }, []);

    const loadActivateErrorNotification = (id) => (
        <NotificationBubble variant={'failure'}>There was a problem activating the offer &quot;{offerById(id)?.details?.name} {offerById(id)?.details?.offerDescription}&quot;. Please try again later.</NotificationBubble>
    );

    const loadLoadErrorNotification = () => {
        if (!loadError) {
            return null;
        }
        let variant = 'failure';
        let message = `There was an issue loading "${title}".`;
        if (loadError === 'OFFERS_NOT_AVAILABLE') {
            variant = 'info';
            message = 'No offers available right now. Please try again later.';
        }

        return (
            <NotificationBubble variant={variant}>{message}</NotificationBubble>
        );
    };

    return (
        <Layout>
            <Title>{title}</Title>
            { activateErrorId && loadActivateErrorNotification(activateErrorId)}
            { loadError && loadLoadErrorNotification() }
            <Grid>
                { isLoading && <LoadingPanel /> }
                { offerIds?.map((offerId) => (
                    <SLPOffersCard key={offerId} isFeaturedOffers={isFeaturedOffers} {...offerById(offerId)} onActivate={onActivate} isUpdating={isUpdating} />
                ))}
            </Grid>
        </Layout>
    );
};

SlpOffersGrid.propTypes = {
    title: PropTypes.string,
    isLoading: PropTypes.bool,
    isUpdating: PropTypes.bool,
    loadError: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
    offerIds: PropTypes.arrayOf(PropTypes.string),
    reloadCallback: PropTypes.func,
    isFeaturedOffers: PropTypes.bool
};

export default SlpOffersGrid;

const Layout = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;

    > [role="alert"] {
        align-self: center;
    }
`;

const Title = styled.h2`
    margin: 0;
    font-family: ${typography.type.motiva_bold};
    font-size: 22px;
    line-height: 28px;

    ${mixinBreakpoint('sm', `
        font-size: 18px;
        line-height: 24px;
    `)}
`;

const Grid = styled.div`
    position: relative;
    width: 100%;
    min-height: 200px;
    display: grid;
    --cols: 3;
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
    gap: 12px;

    ${mixinBreakpoint('md', `
        --cols: 2;
    `)}

    ${mixinBreakpoint('xs', `
        --cols: 1;
    `)}
`;