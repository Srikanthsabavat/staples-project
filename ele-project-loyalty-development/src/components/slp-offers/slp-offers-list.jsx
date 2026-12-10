import React, { useState, useEffect, forwardRef, useImperativeHandle, useRef } from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    NotificationBubble,
    Spinner,
} from 'staples-ui';
import {
    OfferListContainer,
    FeaturedOfferListContainer,
    CenteredContainer,
    NoticeContainer
} from './slp-offers.styles';
import slpOffers_API from '../../apis/slpOffers_API';
import SLPOffersCard from './slp-offers-card-template';
import OfferDetailsDrawer from './slp-offer-details-drawer';
import { SLPInvokeAnalytics } from '../../redux/actions';
import { offerActivationFailed } from '../../helpers/slp-helpers';

const SLPOffersList = forwardRef(({
    offerType,
    apiProxy,
    onAllActivated,
    isFeaturedOffers,
    simulate_xs,
    onLoadSuccess,
    totalOffers }, ref) => {

    const [isLoading, setLoading] = useState(false);
    const [isLoadError, setLoadError] = useState(false);
    const [offersList, setOffersList] = useState([]);
    const [detailOffer, setDetailOffer] = useState();
    const [reloadNeeded, setReloadNeeded] = useState(true);
    const [offsetLimit, setOffsetLimit] = useState(0);
    const [activating, setActivating] = useState(null);
    const [activationError, setActivationError] = useState();
    const ListContainer = isFeaturedOffers ? FeaturedOfferListContainer : OfferListContainer;
    const detailDrawerRef = useRef();
    const analyticsAction = offerType === 'TARGETED' ? 'For You' : offerType === 'MASS' ? 'More Offers' : 'Featured Offers';
    const defaultOffsetLimit = 100;

    useImperativeHandle(ref, () => ({ activateAllOffers }));

    useEffect(() => {
        if (!reloadNeeded) {
            return;
        }
        setLoadError(false);
        setLoading(true);
        slpOffers_API.getOffers(apiProxy, offerType, isFeaturedOffers, undefined, offsetLimit)
            .then((results) => {
                if (offsetLimit === 0) {
                    getTargetedListOffers(results?.data?.total);
                }
                setOffersList((prevOffersArray) => [...prevOffersArray, ...(results?.data?.results ?? [])]);
                onLoadSuccess(true);
                totalOffers(results?.data?.results?.length);
            })
            .catch((error) => {
                console.error(`Failed to retreive Offers by ${offerType} `, error);
                setLoadError(true);
                onLoadSuccess(false);
            })
            .finally(() => {
                setLoading(false);
                setReloadNeeded(false);
            });
    }, [reloadNeeded, offsetLimit]);

    useEffect(() => {
        offersList.length > 0 && offersList.every((offer) => offer.activated) && onAllActivated?.();
    }, [offersList]);

    useEffect(() => {
        detailOffer && detailDrawerRef.current?.open?.();
    }, [detailOffer]);

    const getTargetedListOffers = async (totalRecords) => {
        if (totalRecords > defaultOffsetLimit) {
            const apiReloadWithLimitRecords = Math.floor(totalRecords / defaultOffsetLimit);
            Array.from({ length: apiReloadWithLimitRecords }, (_, index) => {
                setOffsetLimit(defaultOffsetLimit * (index + 1));
                setReloadNeeded(true);
            });
        }

    };

    const changeActivate = (id) => {
        changeActivateAll({ [id]: true });
    };

    const changeActivateAll = (activatedIds = {}) => {
        setOffersList(offersList.map((offer) => {
            offer.activated = offer.activated || activatedIds[offer.id];
            return offer;
        }));
    };

    const getOffersActivationListById = () => (
        offersList.filter((offer) => !offer.activated).map((offer) => offer.id)
    );

    const chunkOfferIDsArray = (OfferIDsArray, chunkSize) => {
        const result = [];

        for (let i = 0; i < OfferIDsArray.length; i += chunkSize) {
            result.push(OfferIDsArray.slice(i, i + chunkSize));
        }

        return result;
    };

    const activateAllOffers = async () => {
        setActivationError(null);
        setActivating('ALL');
        const activatedOffersIds = getOffersActivationListById();
        const activatedChunkedOffersIDArray = chunkOfferIDsArray(activatedOffersIds, 4);
        let partialFailure = false;
        const serverErrors = [];
        const successfullyActivatedIds = {};
        const allActivationResults = [];

        const activateChunk = async (activatedOffersId) => {
            try {
                const activatedOffers = await slpOffers_API.manageOffers(apiProxy, activatedOffersId);

                const activationResults = activatedOffers?.data?.activateOffersResult ?? [];
                if (offerActivationFailed(activatedOffers)) {
                    partialFailure = true;
                }
                activationResults.filter((result) => result.success).reduce((ids, result) => { ids[result.message.match(/\d+/)[0]] = true; return ids; }, successfullyActivatedIds);
                allActivationResults.push(...activationResults);
                serverErrors.push(null);
            } catch (err) {
                serverErrors.push(err);
            }
        };

        while (activatedChunkedOffersIDArray.length > 0) {
            await activateChunk(activatedChunkedOffersIDArray.shift());
        }

        const allServerErrors = serverErrors.every((error) => error);
        const serverError = serverErrors.find((error) => error);

        if (allServerErrors) {
            console.error('Unable to activate offers', serverError);
            setActivationError('Oops! There was a problem activating your offers. Please try again later.');
            SLPInvokeAnalytics({
                type: 'REWARDS_TRACKING_ERROR',
                offerActionType: `ACTIVATE-ALL`,
                payload: analyticsAction
            });
        } else if (partialFailure || serverError) {
            serverError ? console.warn('Activate all offers partial failure') : console.warn('Activate all offers partial failure');
            setActivationError('Oops! There was a problem activating some of the offers. Please try again later.');

            SLPInvokeAnalytics({
                type: 'REWARDS_TRACKING_ERROR',
                offerActionType: `ACTIVATE-ALL`,
                payload: analyticsAction
            });
        } else /* Completely successful */ {
            //ONLY FOR ANALYTICS
            const consolidateActivatedOffers = allActivationResults.map((offerResult) => {
                const offerId = offerResult?.message.match(/\d+/)[0];
                const offer = offersList.find(({ id }) => id === offerId) ?? {};
                return { ...offerResult, ...offer };
            });

            SLPInvokeAnalytics({
                type: 'REWARDS_TRACKING_SUCCESS',
                offerActionType: `ACTIVATE-ALL`,
                payload: consolidateActivatedOffers
            });
        }

        changeActivateAll(successfullyActivatedIds);
        setActivating(null);
    };

    const onActivate = (offer) => (
        async () => {
            if (!offer || !offer.id) {
                return;
            }
            setActivationError(null);
            setActivating(offer.id);
            try {
                const activateOffers = await slpOffers_API.manageOffers(apiProxy, [offer.id]);
                if (offerActivationFailed(activateOffers)) {
                    throw activateOffers?.msg;
                }
                else {
                    changeActivate(offer.id);
                    SLPInvokeAnalytics({
                        type: 'REWARDS_TRACKING_SUCCESS',
                        offerActionType: `ACTIVATE`,
                        payload: {
                            ...offer,
                            activationId: activateOffers?.data?.activateOffersResult[0]?.activationId
                        }
                    });
                    return { success: true };
                }
            } catch (err) {
                console.error('Unable to activate offers', err);
                setActivationError(`Oops! There was a problem activating the offer${offer.details ? ` "${offer.details.name} ${offer.details.offerDescription}"` : ''}. Please try again later.`);
                SLPInvokeAnalytics({
                    type: 'REWARDS_TRACKING_ERROR',
                    offerActionType: `ACTIVATE`,
                    payload: analyticsAction
                });
                return { success: false };
            } finally {
                setActivating(null);
            }
        }
    );

    const isOfferActivating = (offer) => !offer.activated && (activating === 'ALL' || activating === offer.id);

    const hasDetailDrawerOpen = (offer) => {
        setDetailOffer(offer);
        SLPInvokeAnalytics({
            type: 'LINK_TRACK',
            payload: {
                linkTo: '#',
                text: `${offer?.details?.name} : ${offer?.details?.offerDescription}`
            }
        });
    };

    return (
        <>
            {!isLoading
                && <>
                    {activationError && (
                        <OfferErrorNotice>
                            {activationError}
                        </OfferErrorNotice>
                    )}
                    <ListContainer className={simulate_xs ? 'simulate_xs' : ''} totalOfferRecords={offersList?.results?.length}>
                        {offersList.map((offer) => {
                            if (!offer?.details?.name) {
                                return;
                            }

                            return (<SLPOffersCard
                                key={offer.id}
                                offer={offer}
                                onShowDetails={() => hasDetailDrawerOpen(offer)}
                                isFeaturedOffers={isFeaturedOffers}
                                onActivate={onActivate(offer)}
                                isBusy={isOfferActivating(offer)} />);

                        })}
                    </ListContainer>
                </>}

            <CenteredContainer>
                {isLoading && <Spinner
                    color="brand_text"
                    size="sm"
                />}

                {isLoadError && <OfferErrorNotice>
                    <span>Oops! There was a problem loading offer details.</span>
                    <Button size={'sm'} onClickHandler={() => setReloadNeeded(true)}>Try again</Button>
                </OfferErrorNotice>}

                {offersList?.length === 0 && !isLoadError && !isLoading && <NoOfferNotice>
                    <span>New offers are on the way</span>
                </NoOfferNotice>}
            </CenteredContainer>

            <OfferDetailsDrawer showDrawer={!!detailOffer} detailDrawerRef={detailDrawerRef} onActivate={onActivate(detailOffer)} apiProxy={apiProxy} offerDetails={detailOffer} onClose={() => setDetailOffer(null)} />
        </>
    );
});

SLPOffersList.defaultProps = {
    apiProxy: 'rewards',
    offerType: 'MASS/TARGETED',
    isFeaturedOffers: false,
    onAllActivated: () => { },
    simulate_xs: false,
    onLoadSuccess: () => { },
    totalOffers: () => {}
};

SLPOffersList.propTypes = {
    apiProxy: PropTypes.string,
    offerType: PropTypes.string,
    isFeaturedOffers: PropTypes.bool,
    onAllActivated: PropTypes.func,
    simulate_xs: PropTypes.bool,
    onLoadSuccess: PropTypes.func,
    totalOffers: PropTypes.func
};

export default SLPOffersList;

// eslint-disable-next-line react/prop-types
const OfferErrorNotice = ({ children }) => (
    <NoticeContainer>
        <NotificationBubble
            isAnimate
            variant="failure"
        // alignItem='center'
        >{children}</NotificationBubble>
    </NoticeContainer>
);

// eslint-disable-next-line react/prop-types
const NoOfferNotice = ({ children }) => (
    <NoticeContainer>
        <NotificationBubble
            isAnimate
            variant="success"
        >{children}</NotificationBubble>
    </NoticeContainer>
);