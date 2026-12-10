import client from '../../apis/axios-instance';
import PropTypes from 'prop-types';
import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { sessionPath } from '../../apis/utils';
import SlpOffersGrid from './slp-offers-grid';
import { typography } from 'staples-ui/dist/styles/fonts';
import { colors } from 'staples-ui/dist/styles/colors';
import mixinBreakpoint from '../common/drawer-spacing';
import ActivatedIcon from './activated-icon';
import { Button, NotificationBubble, Spinner } from 'staples-ui';
import OfferDetailsDrawer from './slp-offer-details-drawer';
import { analyticsActivateAllError, analyticsActivateError, analyticsActivated, analyticsActivatedAll } from './analytics-helpers';
import { useRouter } from '@ecuf/common/src/router';
import OffersCarousel from './carousel/offers-carousel';
import { useSelector } from 'react-redux';
import { OffersProvider } from './offers-context';


const [ALL_FAILED, PARTIAL_FAILED, HTTP_ERROR] = ['ALL_FAILED', 'PARTIAL_FAILED', 'HTTP_ERROR'];
const errorMessage = {
    ALL_FAILED: 'Oops! There was a problem activating your offers. Please try again later.',
    HTTP_ERROR: 'Oops! There was a problem activating your offers. Please try again later.',
    PARTIAL_FAILED: 'Oops! There was a problem activating some of the offers. Please try again later.'
};

const SlpOffersAll = ({ apiProxy='rewards', simulate_xs }) => {
    const offersMasterRef = useRef(new Map());
    const [isActivatingAll, setActivatingAll] = useState(false);
    const [isLoading_featured, setLoading_featured] = useState(true);
    const [isLoading_targeted, setLoading_targeted] = useState(true);
    const [isLoading_mass, setLoading_mass] = useState(true);
    const [offers_featured, setOffers_featured] = useState([]);
    const [offers_targeted, setOffers_targeted] = useState([]);
    const [offers_mass, setOffers_mass] = useState([]);
    const [isLoadNeeded_featured, setLoadNeeded_featured] = useState(true);
    const [isLoadNeeded_targeted, setLoadNeeded_targeted] = useState(true);
    const [isLoadNeeded_mass, setLoadNeeded_mass] = useState(true);
    const [loadError_featured, setLoadError_featured] = useState(false);
    const [loadError_mass, setLoadError_mass] = useState(false);
    const [loadError_targeted, setLoadError_targeted] = useState(false);
    const [activateAllError, setActivateAllError] = useState(false);
    const router = useRouter();
    const [showDetailsId, setShowDetailsId] = useState(router.query?.offerid);
    const detailDrawerRef = useRef();
    const testGuestOffers = useSelector((state) => state.loyalty?.offers);

    // temporary: set showCarousel via cookie for testing. Set value to "Guest" to force query as guest
    const [showCarousel, setShowCarousel] = useState(null);
    useEffect(() => {
        setShowCarousel(typeof document !== 'undefined' && `; ${document?.cookie ?? ''}`.split('; showCarousel=')?.[1]?.split(';')?.[0]);
    }, []);

    const getOffers = (offerType, isFeatured, setLoading, setOffers, setLoadError) => {
        setLoading(true);
        setLoadError(false);
        let allActivated = true;
        // NOTE: isFeatured != true -> do not filter on featured
        return client.get(`${sessionPath(apiProxy)}/slpOffersProxy/offers?offerType=${offerType}${isFeatured ? '&featured=true' : ''}`)
            .then((response) => {
                if (response.data?.code) {
                    setLoadError(response.data?.code || true);
                } else {
                    response.data?.results?.forEach?.((offer) => {
                        offersMasterRef.current?.set?.(offer.id, offer);
                        allActivated = allActivated && offer.activated;
                    });
                    setOffers(response.data?.results?.map?.((offer) => offer.id));
                }
                return allActivated;
            })
            .catch(() => {
                setLoadError(true);
            })
            .finally(() => setLoading(false));
    };

    const offerById = (id) => offersMasterRef.current?.get?.(id);

    const activate = (id) => (
        client.post(`${sessionPath(apiProxy)}/slpOffersProxy/activateOffer`, {
            campaignIds: [id]
        })
            .then((response) => {
                const result = response.data?.activateOffersResult?.[0] ?? {};
                if (result.success) {
                    Object.assign(offersMasterRef.current?.get?.(id) ?? {}, { activated: true, activationId: result.activationId });
                    triggerUpdates(id);
                    analyticsActivated(offersMasterRef.current?.get?.(id));
                    return { success: true };
                }

                analyticsActivateError(result.code);
                return { success: false };
            })
            .catch(() => {
                analyticsActivateError('500');
                return { success: false };
            })
    );

    const activateAll = () => {
        setActivateAllError(null);
        setActivatingAll(true);
        let allFailed = true;
        const campaignIds = [...(offersMasterRef.current?.values?.() ?? [])].filter((offer) => !offer.activated).map((offer) => offer.id);
        const changedOffers = [];
        client.post(`${sessionPath(apiProxy)}/slpOffersProxy/activateOffers`, { campaignIds })
            .then((response) => {
                response.data?.activateOffersResult?.map?.((result) => {
                    if (result.success) {
                        allFailed = false;
                        const campaignId = result.message.match(/\d+/)[0];
                        const offer = Object.assign(offersMasterRef.current?.get?.(campaignId) ?? {}, { activated: true, activationId: result.activationId });
                        changedOffers.push(offer);
                    }
                });
                if (allFailed) {
                    setActivateAllError(ALL_FAILED);
                } else if (response.data.code) {
                    setActivateAllError(PARTIAL_FAILED);
                    changedOffers.length > 0 && analyticsActivatedAll(changedOffers);
                } else /* success */ {
                    analyticsActivatedAll(changedOffers);
                }
                triggerUpdates();
            })
            .catch(() => {
                setActivateAllError(HTTP_ERROR);
            })
            .finally(() => {
                setActivatingAll(false);
            });
    };

    const triggerUpdates = (id) => {
        [[offers_featured, setOffers_featured], [offers_targeted, setOffers_targeted], [offers_mass, setOffers_mass]].forEach(([offerIds, setOfferIds]) => {
            const trigger = !id || offerIds.includes(id);
            trigger && setOfferIds([...offerIds]);
        });
    };

    const showDetails = (id) => {
        setShowDetailsId(id);
    };

    useEffect(() => {
        showDetailsId && !isLoading_featured && !isLoading_mass && !isLoading_targeted && detailDrawerRef.current?.open?.();
    }, [showDetailsId, isLoading_featured, isLoading_mass, isLoading_targeted]);

    const areAllActivated = () => [...(offersMasterRef.current?.values?.() ?? [])].every(({ activated }) => activated );

    const loadActivateAllComponent = () => {
        const noOffers = (offersMasterRef.current?.size ?? 0) === 0;

        return !noOffers && areAllActivated() ? (
            <AllActivatedRow><ActivatedIcon large /><span>Activated all offers</span></AllActivatedRow>
        ) : (
            <AllActivateButtonContainer>
                <Button variant={'easyRewards'} disabled={isActivatingAll || noOffers} onClickHandler={activateAll}>Activate all offers</Button>
                {activateAllError && (
                    <NotificationBubble variant={'failure'}>{errorMessage[activateAllError]}</NotificationBubble>
                )}
                {isActivatingAll && <Spinner />}
            </AllActivateButtonContainer>
        );
    };

    useEffect(() => {
        if (isLoadNeeded_featured) {
            getOffers('MASS/TARGETED/RECYCLING', true, setLoading_featured, setOffers_featured, setLoadError_featured)
                .finally(() => setLoadNeeded_featured(false));
        }
    }, [isLoadNeeded_featured]);

    useEffect(() => {
        if (isLoadNeeded_targeted) {
            getOffers('TARGETED/RECYCLING', false, setLoading_targeted, setOffers_targeted, setLoadError_targeted)
                .finally(() => setLoadNeeded_targeted(false));
        }
    }, [isLoadNeeded_targeted]);

    useEffect(() => {
        if (isLoadNeeded_mass) {
            getOffers('MASS/RECYCLING', false, setLoading_mass, setOffers_mass, setLoadError_mass)
                .finally(() => setLoadNeeded_mass(false));
        }
    }, [isLoadNeeded_mass]);

    useEffect(() => {
        if (activateAllError) {
            analyticsActivateAllError(activateAllError);
        }
    }, [activateAllError]);

    return (
        <>
            { showCarousel && (
                <>
                    <span>{showCarousel}</span>
                    <OffersCarousel initData={testGuestOffers} dark testGuestMode={showCarousel} />
                    <OffersCarousel initData={testGuestOffers} testGuestMode={showCarousel} />
                </>
            )}
            <OffersProvider value={{ offerById, activate, showDetails }}>
                <Layout className={simulate_xs ? 'simulate_xs' : ''}>
                    <Header>
                        <Title>Activate Easy Rewards offers</Title>
                        <Subtitle>Earn even more points by activating the latest offers and ones picked just for you.**</Subtitle>
                        {loadActivateAllComponent()}
                    </Header>

                    <SlpOffersGrid
                        title={'Featured'}
                        offerIds={offers_featured}
                        isLoading={isLoading_featured}
                        loadError={loadError_featured}
                        isUpdating={isActivatingAll}
                        isFeaturedOffers
                        reloadCallback={() => setLoadNeeded_featured(true)}
                    />

                    <SlpOffersGrid
                        title={'For you'}
                        offerIds={offers_targeted}
                        isLoading={isLoading_targeted}
                        loadError={loadError_targeted}
                        isUpdating={isActivatingAll}
                        reloadCallback={() => setLoadNeeded_targeted(true)}
                    />

                    <SlpOffersGrid
                        title={'More offers'}
                        offerIds={offers_mass}
                        isLoading={isLoading_mass}
                        loadError={loadError_mass}
                        isUpdating={isActivatingAll}
                        reloadCallback={() => setLoadNeeded_mass(true)}
                    />

                    <OfferDetailsDrawer detailDrawerRef={detailDrawerRef} onActivate={() => activate(showDetailsId)} apiProxy={apiProxy} offerDetails={offerById(showDetailsId)} onClose={() => setShowDetailsId(null)} />
                </Layout>
            </OffersProvider>
        </>
    );
};

SlpOffersAll.propTypes = {
    apiProxy: PropTypes.string,
    simulate_xs: PropTypes.string,
};

export default SlpOffersAll;

const Layout = styled.div`
    display: flex;
    flex-direction: column;
    margin: 64px 24px;
    align-items: center;
    gap: 32px;

    ${mixinBreakpoint('sm', `
        gap: 24px;
        margin: 40px 14px;
    `)}

    ${mixinBreakpoint('xs', `
        margin: 40px 12px;
    `)}
`;

const Header = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 8px;
`;

const Title = styled.h2`
    font-family: ${typography.type.motiva_bold};
    font-size: 26px;
    line-height: 36px;
    margin: 0 0 6px;

    ${mixinBreakpoint('sm', `
        font-size: 22px;
        line-height: 32px;
    `)}
`;

const Subtitle = styled.div`
    font-family: ${typography.type.motiva_light};
    font-size: 16px;
    line-height: 24px;
    margin-bottom: 16px;

    ${mixinBreakpoint('sm', `
        font-size: 14px;
        line-height: 20px;
        margin-bottom: 12px;
    `)}
`;

const AllActivatedRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${colors.easy_rewards};
    font-family: ${typography.type.motiva_medium};
    font-size: 18px;
    line-height: 24px;
`;

const AllActivateButtonContainer = styled.div`
        display: flex;
        flex-direction: column;
        gap: 8px;
        align-items: center;
`;
