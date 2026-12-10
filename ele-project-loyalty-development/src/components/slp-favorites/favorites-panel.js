import React, { createContext, forwardRef, useContext, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Button, NotificationBubble, Link } from 'staples-ui';
import slpFavorites_API from '../../apis/slpFavorites_API';
import FavoriteTile from './favorite-tile';
import FavoritesDetails from './favorites-details';
import { SLPInvokeAnalytics } from '../../redux/actions';
import { LoadingPanel } from '../common/drawer-comps';
import { useUpdateFavorites } from './favorites-redux';
import styled from 'styled-components';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { colors } from 'staples-ui/dist/styles/colors';
import { tokens } from 'staples-ui/dist/styles/tokens';
import { typography } from 'staples-ui/dist/styles/fonts';

const SUBSCRIPTION_LIMIT = 3;

export const FavoritesContext = createContext();

const LoadingErrorPanel = styled.div`
    color: ${colors.staples_red};
    padding: 50px;
    display: grid;
    justify-content: center;
    align-items: center;
    grid-template-areas:
        'message message'
        '. button';

    h2 {
        grid-area: message;
    }

    button {
        grid-area: button;
        white-space: nowrap; 
    }
`;

const InfoPanel = styled.div`
    /* padding: 20px 24px 12px 24px; */
    position: relative;
    padding: 20px 0 12px 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    justify-content: center;
    text-align: left;

    h2 {
        margin: 00;
        font-family: ${typography.type.motiva_bold};
        font-weight: 700;
        font-size: 20px;
        line-height: 28px;
    }

    p {
        margin: 0;
        font-size: 14px;
        line-height: 20px;
        font-family: ${typography.type.motiva_light};
    }

    ${mixinBreakpoint('xs', `
        padding: 20px 0 12px 0;

        h2 {
            margin: 0 0 4px 0;
            font-size: 18px;
            line-height: 24px;
        }

        p {
            line-height: 18px;
            margin-bottom: 20px;
        }
    `)}
`;

const TilePanel = styled.div`
    display: grid;
    --gap: 12px;
    grid-template-columns: calc(50% - var(--gap) / 2) calc(50% - var(--gap) / 2);
    gap: var(--gap);
    width: 100%;
    
    ${FavoriteTile} {
        align-self: center;
    }
`;

const SelectedCount = styled.div`
    margin: 0 0 12px 0;
    font-family: ${typography.type.motiva_bold};
    font-size: 16px;
    line-height: 24px;
    color: ${tokens.color_text_brand};
`;

const Boldable = styled.div`
    font-family: ${typography.type.motiva};
    text-align: left;

    strong {
        font-family: ${typography.type.motiva_bold};
    }
`;

const createErrorResponse = ( { code, desc, error } ) => {
    if (error) {
        console.error(error);
    } else {
        console.error('Unable to select Categories', code, desc);
    }
    return { success: false, code, desc };
};

const FavoritesPanel = forwardRef(({ apiProxy, onLoadSuccess }, ref) => {
    const [isLoading, setLoading] = useState(false);
    const [isLoadError, setLoadError] = useState(false);
    const [isSubmitError, setSubmitError] = useState(false);
    const [selectedFavorites, setSelectedFavorites] = useState([]);
    const [originalSubscribedIds, setOriginalSubscribedIds] = useState([]);
    const [usingRecommended, setUsingRecommended] = useState(false);
    const { setSelectionChanged, showDetails, setShowDetails } = useContext(FavoritesContext);
    const [reloadRequested, setReloadRequested] = useState(true);
    const [clickedUnavailable, setClickedUnavailable] = useState(false);
    const scrollRef = useRef();
    const updateFavorites = useUpdateFavorites();

    const getSelectedFavoritesPromise = () => (
        slpFavorites_API.getSelectedFavorites(apiProxy)
            .then((results) => results.data?.results ?? [])
    );

    const getHeadline = () => (
        usingRecommended
            ? 'Earn double or more points on 3 bonus points categories'
            : 'Choose your 3 bonus points categories'
    );

    const getSubHeadline = () => (
        usingRecommended
            ? 'We’ve set you up with ones that’ll maximize your earnings, you can change them now or at any time.'
            : 'Choose your categories below and save to update your account. You can change your categories as often as you want.'
    );

    useEffect(() => {
        if (!reloadRequested) {
            return;
        }
        setLoading(true);
        setLoadError(false);
        getSelectedFavoritesPromise()
            .then((favorites) => {
                const subscribedIds = favorites.filter((favorite) => favorite.subscribed).map((favorite) => favorite.id);
                setOriginalSubscribedIds(subscribedIds);
                const noneSubscribed = subscribedIds.length === 0;
                setUsingRecommended(noneSubscribed);
                if (noneSubscribed) {
                    favorites.forEach((favorite) => favorite.subscribed = favorite.recommended);
                }
                favorites.sort((favorite1, favorite2) => (favorite1.subscribed ? 0 : 1) - (favorite2.subscribed ? 0 : 1));
                setSelectedFavorites(favorites);
                onLoadSuccess?.();
            })
            .catch((error) => {
                console.error('Failed to retreive favorites', error);
                setLoadError(true);
            })
            .finally(() => {
                setLoading(false);
                setReloadRequested(false);
            });
    }, [reloadRequested]);

    useEffect(() => {
        const currentSubscribedIds = selectedFavorites.filter((favorite) => favorite.subscribed).map((favorite) => favorite.id);
        const combinedSet = new Set([...currentSubscribedIds, ...originalSubscribedIds]);
        setSelectionChanged?.(combinedSet.size !== currentSubscribedIds.length || combinedSet.size !== originalSubscribedIds.length);
    }, [selectedFavorites, originalSubscribedIds]);

    const isPartialFailed = (results) => {
        const { subscribeFavoritesRespone = [], unsubscribeFavoritesRespone = [] } = results?.data || {};
        const isFailed = [...unsubscribeFavoritesRespone, ...subscribeFavoritesRespone].some((response) => !response.success);
        return isFailed;
    };

    const handleFailure = (results) => {
        const { code, msg } = (results.data || {});
        let errorResponse = null;
        if (code) {
            errorResponse = createErrorResponse({ code, desc: msg });
        }

        if (isPartialFailed(results)) {
            errorResponse = createErrorResponse({ code: 'UI_ERROR_MODE', desc: 'Partial subscription/unsubscription Failed' });
        }

        setSubmitError(true);
        setReloadRequested(true);
        SLPInvokeAnalytics({
            type: 'BONUS_CATEGORIES_ERROR',
            message: 'ERROR',
            payload: {
                errors: [errorResponse]
            }
        });

        return { success: false };
    };

    const handleManageFavouitesRequest = async (requestParams) => {
        try {
            return await slpFavorites_API.manageFavorites(apiProxy, requestParams);
        } catch (error) {
            // Handle the error here
            console.error('An error occurred while handling API request:', error);
            // Optionally, you can throw the error again or handle it in a different way
            throw error; // rethrowing the error for the caller to handle if necessary
        }
    };

    const handleUnsubscription = async (changes) => {
        const requestParams = {
            unSubscribeIds: changes?.unSubscribeIds,
            subscribeOfferIds: []
        };
        const resultUnsubscribe = await handleManageFavouitesRequest(requestParams);

        if (isPartialFailed(resultUnsubscribe)) {
            return handleFailure(resultUnsubscribe);
        }

        return resultUnsubscribe;
    };

    const handleSubscription = async (changes) => {
        const requestParams = {
            subscribeOfferIds: changes?.subscribeOfferIds,
            unSubscribeIds: []
        };
        const resultSubscribe = await handleManageFavouitesRequest(requestParams);

        if (isPartialFailed(resultSubscribe)) {
            return handleFailure(resultSubscribe);
        }

        return resultSubscribe;
    };

    const compareCategoryIds = (userSelectedCategory, apiResponseCategory) => userSelectedCategory.every((item1) => apiResponseCategory.some((item2) => item1.id === item2.id));

    const submit = async () => {
        setSubmitError(false);
        const selectedCategory = [];
        const unSelectedCategory = [];

        return await getSelectedFavoritesPromise()
            .then(async (oldFavorites) => {
                const changes = oldFavorites.reduce((changes, oldFavorite) => {
                    const newFavorite = selectedFavorites.find((favorite) => favorite.id === oldFavorite.id);
                    if (oldFavorite.subscribed && !newFavorite.subscribed) {
                        changes.unSubscribeIds.push(oldFavorite.subscriptionId);
                        unSelectedCategory.push(oldFavorite);
                    }
                    if (!oldFavorite.subscribed && newFavorite.subscribed) {
                        changes.subscribeOfferIds.push(oldFavorite.id);
                        selectedCategory.push(oldFavorite);
                    }

                    return changes;
                }, { subscribeOfferIds: [], unSubscribeIds: [] });

                if (changes?.unSubscribeIds.length === 0 && changes?.subscribeOfferIds.length === 0) {
                    return {}; // Should not be reached -- UI does not allow submit unless there are changes
                }

                if (changes?.unSubscribeIds.length > 0) {
                    await handleUnsubscription(changes);
                }

                if (changes?.subscribeOfferIds.length > 0) {
                    await handleSubscription(changes);
                }

                //Refresh Redux
                let isSelectedCategorySync = false;
                let attempts = 0;

                while (attempts < 3 && !isSelectedCategorySync) {

                    const getSelectedCategory = await updateFavorites();
                    isSelectedCategorySync = compareCategoryIds(selectedCategory, getSelectedCategory?.favorites);

                    attempts++;
                    if (!isSelectedCategorySync && attempts < 3) {
                        // Optionally add a short delay between attempts
                        await new Promise((resolve) => setTimeout(resolve, 500));
                    }
                }

                SLPInvokeAnalytics({
                    type: 'BONUS_CATEGORIES_SUCCESS',
                    payload: {
                        categoryList: {
                            selectedCategory,
                            unSelectedCategory
                        }
                    }
                });

                return {
                    success: true
                };
            })
            .catch((error) => {
                setSubmitError(true);
                createErrorResponse({ code: 500, desc: 'Unable to select Categories', error });
                return { success: false };
            });
    };

    useEffect(() => {
        (isSubmitError || clickedUnavailable) && scrollRef.current?.scrollIntoView?.();
    }, [isSubmitError, clickedUnavailable]);

    useImperativeHandle(ref, () => ({ submit }));

    const selectedCount = useMemo(() => (
        selectedFavorites.filter((favorite) => favorite.subscribed).length
    ), [selectedFavorites]);

    const canSubscribe = selectedCount < SUBSCRIPTION_LIMIT;

    const toggleSubscribeCallback = (categoryId) => (
        () => {
            setClickedUnavailable(false);
            const favorites = [...selectedFavorites];
            const subscribedFavorite = favorites.find((favorite) => favorite.id === categoryId) || {};
            subscribedFavorite.subscribed = !subscribedFavorite.subscribed;
            setSelectedFavorites(favorites);
        }
    );

    const onCategoryLink = () => {
        setShowDetails(true);
        setClickedUnavailable(false);
        SLPInvokeAnalytics({
            type: 'LINK_TRACK',
            payload: {
                linkTo: '#',
                text: `Category drawer: What’s included in each category?`
            }
        });
    };


    return isLoading ? (
        <LoadingPanel />
    ) : isLoadError ? (
        <LoadingErrorPanel>
            <h2>Oops! There was a problem loading favorite categories information.</h2>
            <Button size="sm" onClickHandler={() => setReloadRequested(true)}>Try again</Button>
        </LoadingErrorPanel>
    ) : showDetails ? (
        <FavoritesDetails favorites={selectedFavorites} />
    ) : (
        <InfoPanel ref={scrollRef}>
            {isSubmitError && (
                <NotificationBubble variant={'failure'} customCSS={'margin-bottom: 24px;'}>There was a problem submitting your selection. Please try again later.</NotificationBubble>
            )}
            {clickedUnavailable && (
                <NotificationBubble variant={'warning'} customCSS={'margin-bottom: 24px;'}><Boldable><strong>Oops, you can only choose 3 bonus points categories at one time.</strong> <span>To make a different choice, please de-select a category first.</span></Boldable></NotificationBubble>
            )}
            <h2>{getHeadline()}</h2>
            <p>{getSubHeadline()}</p>
            <Link onClick={onCategoryLink} customCSS={'margin: 0; padding-bottom: 16px;'}>What’s included in each category?</Link>
            <SelectedCount aria-live="polite">You have selected {selectedCount} of {SUBSCRIPTION_LIMIT}</SelectedCount>
            <TilePanel>
                {selectedFavorites.map((favorite) => (
                    <FavoriteTile
                        key={favorite.id}
                        displayName={favorite?.details?.name ?? 'n/a'}
                        isAvailable={canSubscribe}
                        isSubscribed={favorite.subscribed}
                        offerText={favorite?.details?.alternativeDescription || 'n/a'}
                        iconName={favorite.details.iconName}
                        requestSubscribe={toggleSubscribeCallback(favorite.id)}
                        requestUnsubscribe={toggleSubscribeCallback(favorite.id)}
                        onUnavailable={() => setClickedUnavailable(true)} />
                ))}
            </TilePanel>
        </InfoPanel>
    );
});

export default FavoritesPanel;

FavoritesPanel.propTypes = {
    apiProxy: PropTypes.string,
    onLoadSuccess: PropTypes.func,
};
