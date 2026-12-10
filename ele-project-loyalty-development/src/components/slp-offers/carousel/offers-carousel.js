import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Carousel } from 'staples-ui/dist/components/OffsetCarousel/Carousel';
import styled from 'styled-components';
import client from '../../../apis/axios-instance';
import { sessionPath, commonPath } from '../../../apis/utils';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { Logo } from 'staples-ui/dist/components/Icon/Logo';
import { Link } from 'staples-ui/dist/components/Link/Link';
import SLPOfferCard from '../slp-offer-card';
import { Spinner } from 'staples-ui/dist/components/Animations/Spinner';
import { OffersProvider } from '../offers-context';
import { analyticsActivated, analyticsActivateError } from '../analytics-helpers';
import OfferDetailsDrawer from '../slp-offer-details-drawer';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import PropTypes from 'prop-types';
import { useRouter } from '@ecuf/common/lib/router';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { useBreakpoint } from 'staples-ui/dist/utility/CustomHooks';

const STATUS_GUEST = 'GUEST';
const STATUS_NONMEMBER = 'NONMEMBER';

const OffersCarousel = ({ initData, apiProxy = 'rewards', dark = false, testGuestMode }) => {
    const isLoggedIn = useSelector((state) => state.headerState?.JWT?.isLoggedIn);
    const rewardsNumber = useSelector((state) => state.headerState?.JWT?.rewardsNumber);
    const [offers, setOffers] = useState((!isLoggedIn || !rewardsNumber) ? (initData?.results ?? []) : []);
    const [reloadNeeded, setReloadNeeded] = useState(!initData?.results || (isLoggedIn && rewardsNumber));
    const [loading, setLoading] = useState(!initData?.results || (isLoggedIn && rewardsNumber));
    const [loadError, setLoadError] = useState(false);
    // const isNew = useSelector((state) => state.headerState?.JWT?.CSEG === '30_LOYALTY_NEW');
    const detailDrawerRef = useRef();
    const [showDrawerForId, setShowDrawerForId] = useState(null);
    const router = useRouter();
    const breakpoint = useBreakpoint();
    const dispatch = useDispatch();

    const asUnloggedIn = !isLoggedIn || testGuestMode === 'GUEST';
    const asNonmember = !rewardsNumber || testGuestMode === 'NONMEMBER';

    const headingCopy = 'ACTIVATE YOUR OFFERS!';

    const getAPIURL = () => `${sessionPath(apiProxy)}/slpOffersProxy/offers?offerType=MASS/TARGETED&featured=true`;

    const fetchGuestOffers = () => (
        client.get(`${commonPath(apiProxy)}/slpOffersProxy/offers`)
            .then((resp) => {
                if (resp.data?.code) {
                    setLoadError(resp.data?.code || true);
                    return;
                }
                const guestOffers = resp.data?.results ?? [];
                setOffers(guestOffers);
            })
            .catch((error) => {
                setLoadError(error);
            })
    );

    useEffect(() => {
        if (reloadNeeded) {
            setReloadNeeded(false);
            setLoadError(false);
            setLoading(true);

            if (asUnloggedIn || asNonmember) {
                fetchGuestOffers()
                    .finally(() => setLoading(false));
                return;
            }

            client.get(getAPIURL())
                .then((response) => {
                    const respOffers = response.data?.results ?? [];
                    if (respOffers.length === 0) {
                        console.error('No MASS/targeted offers found.');
                        setLoadError('No offers available at this time.');
                    } else {
                        setOffers(respOffers);
                    }
                })
                .catch((error) => {
                    setLoadError(error);
                })
                .finally(() => setLoading(false));
        }
    }, [reloadNeeded]);

    useEffect(() => {
        showDrawerForId && detailDrawerRef?.current?.open();
    }, [showDrawerForId]);

    const lookupOffer = (id) => offers.find((offer) => offer.id === id);

    const activate = useCallback((id) => {
        const offer = lookupOffer(id);
        if (!offer) {
            return Promise.resolve({ success: false });
        }

        return client.post(`${sessionPath(apiProxy)}/slpOffersProxy/activateOffer`, {
            campaignIds: [id]
        })
            .then((response) => {
                const result = response.data?.activateOffersResult?.[0] ?? {};
                if (result.success) {
                    Object.assign(offer, { activated: true, activationId: result.activationId });
                    //Trigger a vdom refresh:
                    setOffers([...offers]);
                    analyticsActivated(offer);
                    return { success: true };
                }

                analyticsActivateError(result.code);
                return { success: false };
            })
            .catch(() => {
                analyticsActivateError('500');
                return { success: false };
            });
    }, [offers, apiProxy]);

    const getHrefAction = () => {
        const href = asUnloggedIn
            ? router.asPath
            : asNonmember
                ? '/easy'
                : '/grs/rewards/sr/loyaltycenter#offersSectionID';
        const action = asUnloggedIn
            ? () => {
                const payload = {
                    openDrawer: true,
                    isCreateAccount: false,
                    successRedirection: href,
                    signinRedirection: href
                };
                dispatch({ type: '@euf/ele-hf/OPEN_HEADER_LOGIN', payload });
            }
            : () => router.push(href);
        return { href, action };
    };

    const loadLink = () => {
        const { href, action } = getHrefAction();
        const text = asUnloggedIn
            ? 'Sign In'
            : asNonmember
                ? 'Join for free'
                : 'View all offers';

        const [buttonSize, linkSize] = ['xs', 'sm'].includes(breakpoint) ? ['sm', 'md'] : ['md', 'lg'];

        return asUnloggedIn || asNonmember ? (
            <Button size={buttonSize} variant={'outline'}customCSS={`background-color: ${dark ? colors.white : colors.easy_rewards}; color: ${dark ? colors.easy_rewards : colors.white}; white-space: nowrap;`} onClickHandler={action}>{text}</Button>
        ) : (
            <Link size={linkSize} href={href} color={dark ? 'white' : 'link_blue'} underline customCSS={'white-space: nowrap;'}>{text}</Link>
        );
    };

    return (
        <OffersProvider value={{ activate, showDetails: setShowDrawerForId, guestStatus: (asUnloggedIn ? STATUS_GUEST : (asNonmember ? STATUS_NONMEMBER : null)), guestAction: () => router.push(getHrefAction().href) }}>
            <Layout dark={dark}>
                <Logo name={'easy-rewards'} height={26} color={dark ? 'white' : 'staples_red'} />
                <HeaderRow>
                    <h2>{headingCopy}</h2>
                    {loadLink()}
                </HeaderRow>

                {loading ? (
                    <Placeholder>
                        <Spinner size={'lg'} />
                    </Placeholder>
                ) : loadError ? (
                    <ErrorPane>
                        Sorry, we are unable to load offers at this time. Please try again later.
                    </ErrorPane>
                ) : (
                    <Carousel numTilesByBreakpoint={{ xs: 1, sm: 2, md: 2, lg: 3 }} gap={12} arrowPosition={'half'}>
                        {offers.map((offer) => (
                            <SLPOfferCard
                                key={offer.id}
                                {...offer}
                            />
                        ))}
                    </Carousel>
                )}
                {showDrawerForId && (
                    <OfferDetailsDrawer
                        detailDrawerRef={detailDrawerRef}
                        onActivate={() => activate(showDrawerForId)}
                        apiProxy={apiProxy}
                        offerDetails={lookupOffer(showDrawerForId)}
                        onClose={() => setShowDrawerForId(null)}
                        isGuest={asUnloggedIn || asNonmember}
                    />
                )}
            </Layout>
        </OffersProvider>
    );
};

OffersCarousel.propTypes = {
    initData: PropTypes.object,
    apiProxy: PropTypes.string,
    dark: PropTypes.bool,
    testGuestMode: PropTypes.string
};

export default OffersCarousel;

const HeaderRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 12px;
    flex-wrap: wrap;

    button {
        margin-bottom: 0;
    }

    ${mixinBreakpoint('xs', `
        margin-top: 4px;

        button {
            width: 100%;
            margin: 0;
            margin-top: 12px;
        }
    `)}
`;

const Layout = styled.div`
    --h-margin: 24px;
    width: calc(100% - 2 * var(--h-margin));
    padding: 24px 16px; 
    margin: 13px var(--h-margin);
    border-radius: 16px;
    background-color: ${({ dark }) => (dark ? colors.easy_rewards : colors.light_gray_2)};
    display: flex;
    flex-direction: column;
    gap: 4px;
    --h2-font-size: 40px;
    --link-font-size: 16px
    --logo-height: 26px;
    
    h2 {
        display: inline-block;
        margin: 0;
        font-family: ${typography.type.motiva_extra_bold};
        font-size: var(--h2-font-size);
        color: ${({ dark }) => (dark ? colors.white : colors.easy_rewards)};
        line-height: 100%;
    }

    ${HeaderRow} a {
        font-size: var(--link-font-size);
    }

    > svg {
        height: var(--logo-height);
        width: min-content;
    }

    ${mixinBreakpoint('sm', `
        --h-margin: 16px;
        --h2-font-size: 28px;
    `)}

    ${mixinBreakpoint('xs', `
        --h2-font-size: 28px;
        --link-font-size: 14px;
        --logo-height: 20px;
    `)}
`;

const Placeholder = styled.div`
    width: 100%;
    min-height: 210px; // approx height of tiles
    background-color: ${colors.light_gray_1};
    display: flex;
    align-items: center;
    justify-content: center;
`;

const ErrorPane = styled(Placeholder)`
    background-color: ${colors.white};
    color: ${colors.red};
    font-family: ${typography.type.motiva_bold};
    font-size: 16px;
    text-align: center;
`;
