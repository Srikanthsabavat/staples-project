import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { tokens } from 'staples-ui/dist/styles/tokens';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { Icon } from 'staples-ui/dist/components/Icon/Icon';
import { Link } from 'staples-ui/dist/components/Link/Link';
import { Tooltip } from 'staples-ui/dist/components/Tooltip/Tooltip';
import SpendSlider from './slider';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from '@ecuf/common/src/router';

const ENROLL_SKU = '24686579';
const DASHBOARD_URL = '/grs/rewards/sr/loyaltycenter';
const CART_URL = '/cc/sparq/cart';

const ER_TERMS_URL = '/hc?id=64ec8cbd-3138-4507-afbb-05ff52762977';
const ER_PLUS_TERMS_URL = '/hc?id=4631f6d4-c9fd-43f1-822c-a14a728af5fe';

const SPEND_MIN = 500;
const SPEND_MAX = 5000;
const SPEND_DEFAULT = 3000;
const SPEND_STEP = 500;
const PURCHASE_SAVINGS_RATE = 0.05;
const PRINT_COUPON = 100;
const ANNUAL_FEE = 99.99;

const PURCHASE_SAVINGS_TOOLTIP =
    'Example savings for a year from Easy Rewards Plus benefits include: 5% product discount savings, 5% services discount savings';
const DELIVERY_SAVINGS_TOOLTIP =
    'Example savings for a year from Easy Rewards Plus benefits include: free shipping';
const TOOLTIP_MAX_WIDTH = 260;

const getShippingSavings = (spend) => {
    if (spend <= 1000) return 10;
    if (spend <= 2000) return 20;
    if (spend <= 3000) return 30;
    if (spend <= 4000) return 40;
    return 50;
};

const formatDollars = (amount) => `$${Math.round(amount).toLocaleString('en-US')}`;

const CTA_LABELS = {
    guest: 'Sign in to enroll',
    nonMember: 'Join now to enroll',
    member: 'Enroll now',
    inCart: 'Continue to cart',
    enrolled: 'View My Dashboard',
};

const selectIsEnrollSkuInCart = (state) =>
    (state.cartState?.res?.cartInfo?.items ?? []).some((item) => (
        String(item?.itemId) === ENROLL_SKU &&
        item?.status !== 'DELETED' &&
        item?.status !== 'INVALID'
    ));

const getCtaLabel = ({ isLoggedIn, isSboMember, isRewardsMember }) => {
    if (!isLoggedIn) return CTA_LABELS.guest;
    if (isSboMember) return CTA_LABELS.enrolled;
    return isRewardsMember ? CTA_LABELS.member : CTA_LABELS.nonMember;
};

const SBOSavingsCalculator = () => {
    const { isLoggedIn, isSboMember, rewardsNumber } = useSelector((state) => (state.headerState?.JWT ?? {}));
    const isEnrollSkuInCart = useSelector(selectIsEnrollSkuInCart);
    const isAwaitingCheckout = Boolean(isLoggedIn) && !isSboMember && isEnrollSkuInCart;
    // The enrollment disclaimer only applies to logged in customers who are not
    // Easy Rewards members yet, since joining Plus also enrolls them in Easy Rewards.
    const isRewardsMember = Boolean(rewardsNumber);
    const showEnrollmentTerms = Boolean(isLoggedIn) && !isSboMember && !isRewardsMember;
    const enrollCtaLabel = getCtaLabel({
        isLoggedIn: Boolean(isLoggedIn),
        isSboMember: Boolean(isSboMember),
        isRewardsMember,
    });
    // The terms keep referencing the enrollment label while the CTA sends the customer to the cart.
    const ctaLabel = isAwaitingCheckout ? CTA_LABELS.inCart : enrollCtaLabel;
    const [spend, setSpend] = useState(SPEND_DEFAULT);
    const router = useRouter();
    const dispatch = useDispatch();

    const purchaseSavings = spend * PURCHASE_SAVINGS_RATE;
    const shippingSavings = getShippingSavings(spend);
    const totalValue = purchaseSavings + PRINT_COUPON + shippingSavings;

    const handleCta = () => {
        if (isAwaitingCheckout) {
            router.push(CART_URL);
            return;
        }
        const href = router.asPath || '/';
        if (!isLoggedIn) {
            const payload = {
                openDrawer: true,
                isCreateAccount: false,
                successRedirection: href,
                signinRedirection: href
            };
            dispatch({ type: '@euf/ele-hf/OPEN_HEADER_LOGIN', payload });
        } else if (!isSboMember) {
            router.push(`/cc/api/directatc?partNumber=${ENROLL_SKU}&quantity=1`);
        } else {
            router.push(DASHBOARD_URL);
        }
    };


    return (
        <Layout>
            <LeftPanel>
                <Heading>See your potential savings</Heading>
                <Subheading>
                    Use the slider below to estimate how much you could save per year with Easy Rewards Plus™.
                </Subheading>

                <SliderBlock>
                    <SpendRow>
                        <SpendLabel>If you spend:</SpendLabel>
                        <SpendValue>{formatDollars(spend)}</SpendValue>
                    </SpendRow>
                    <SpendSlider
                        value={spend}
                        min={SPEND_MIN}
                        max={SPEND_MAX}
                        step={SPEND_STEP}
                        onChange={setSpend}
                    />
                    <SliderBounds>
                        <span>{formatDollars(SPEND_MIN)}</span>
                        <span>{formatDollars(SPEND_MAX)}</span>
                    </SliderBounds>
                </SliderBlock>

                <FeeRow>
                    <FeeText>
                        Annual membership fee: <FeeAmount>${ANNUAL_FEE.toFixed(2)}/year + tax</FeeAmount>
                    </FeeText>
                </FeeRow>
            </LeftPanel>

            <RightPanel>
                <SummaryContent>
                    <SummaryLabel>Your estimated savings per year:</SummaryLabel>
                    <SummaryValue>{formatDollars(totalValue)}</SummaryValue>

                    <BreakdownList>
                        <BreakdownItem>
                            <BreakdownLabel>
                                Extra 5% off discount
                                <Tooltip
                                    id="sboPurchaseSavingsTooltip"
                                    position="top"
                                    maxWidth={TOOLTIP_MAX_WIDTH}
                                    ariaLabel={PURCHASE_SAVINGS_TOOLTIP}
                                    triggerElement={
                                        <HelpTrigger type="button" aria-label="More about Extra 5% off discount">
                                            <Icon name="help" size={16} color="black" />
                                        </HelpTrigger>
                                    }
                                >
                                    {PURCHASE_SAVINGS_TOOLTIP}
                                </Tooltip>
                            </BreakdownLabel>
                            <BreakdownAmount>{formatDollars(purchaseSavings)}</BreakdownAmount>
                        </BreakdownItem>
                        <BreakdownItem>
                            <BreakdownLabel>
                                Free, fast delivery savings
                                <Tooltip
                                    id="sboDeliverySavingsTooltip"
                                    position="top"
                                    maxWidth={TOOLTIP_MAX_WIDTH}
                                    ariaLabel={DELIVERY_SAVINGS_TOOLTIP}
                                    triggerElement={
                                        <HelpTrigger type="button" aria-label="More about Free, fast delivery savings">
                                            <Icon name="help" size={16} color="black" />
                                        </HelpTrigger>
                                    }
                                >
                                    {DELIVERY_SAVINGS_TOOLTIP}
                                </Tooltip>
                            </BreakdownLabel>
                            <BreakdownAmount>{formatDollars(shippingSavings)}</BreakdownAmount>
                        </BreakdownItem>
                        <BreakdownItem>
                            <BreakdownLabel>$100 off custom print coupon</BreakdownLabel>
                            <BreakdownAmount>{formatDollars(PRINT_COUPON)}</BreakdownAmount>
                        </BreakdownItem>
                    </BreakdownList>

                    {!isSboMember && (showEnrollmentTerms ? (
                        <TermsText>
                            By clicking &ldquo;{enrollCtaLabel},&rdquo; you agree to Easy Rewards{' '}
                            <Link color="black" underline href={ER_TERMS_URL} target="_blank" rel="noopener noreferrer">
                                Terms and Conditions
                            </Link>{' '}
                            and Easy Rewards Plus{' '}
                            <Link color="black" underline href={ER_PLUS_TERMS_URL} target="_blank" rel="noopener noreferrer">
                                Terms and Conditions
                            </Link>. You will be enrolled in the free Easy Rewards loyalty program and,
                            upon completion of your purchase, become a member of Easy Rewards Plus.
                        </TermsText>
                    ) : (
                        <TermsText>
                            *By clicking the &lsquo;{enrollCtaLabel}&rsquo; button you agree to the Easy Rewards Plus{' '}
                            <Link color="black" underline href={ER_PLUS_TERMS_URL} target="_blank" rel="noopener noreferrer">
                                Terms and Conditions
                            </Link>.
                        </TermsText>
                    ))}
                </SummaryContent>

                <Button
                    size="md"
                    onClickHandler={handleCta}
                    customCSS="width: 100%;"
                >
                    {ctaLabel}
                </Button>
            </RightPanel>
        </Layout>
    );
};

SBOSavingsCalculator.propTypes = {
    onJoinClick: PropTypes.func,
};

SBOSavingsCalculator.defaultProps = {
    userState: 'prospect',
    onJoinClick: () => { },
};

export default SBOSavingsCalculator;

const Layout = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(320px, 360px);
    gap: 24px;
    padding: 32px;
    background-color: ${colors.white};
    border: 1px solid ${tokens.color_border_EasyRewardsPlus};
    border-radius: 32px;
    overflow: hidden;

    ${mixinBreakpoint('md', `
        grid-template-columns: 1fr;
        gap: 20px;
        padding: 24px 24px 0;
    `)}

    ${mixinBreakpoint('xs', `
        padding: 16px 16px 0;
        gap: 16px;
    `)}
`;

const LeftPanel = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-width: 0;
`;

const Heading = styled.h2`
    font-family: ${typography.type.motiva_bold};
    font-size: 22px;
    line-height: 28px;
    margin: 0;
`;

const Subheading = styled.div`
    font-family: ${typography.type.motiva_light};
    font-size: 14px;
    line-height: 20px;
    color: ${colors.dark_gray_2};
`;

const SliderBlock = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 24px;
`;

const SpendRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    white-space: nowrap;
`;

const SpendLabel = styled.span`
    font-family: ${typography.type.motiva_medium};
    font-size: 14px;
    color: ${colors.dark_gray_1};
`;

const SpendValue = styled.span`
    font-family: ${typography.type.motiva_bold};
    font-size: 20px;
    line-height: 26px;
    text-align: right;
`;

const SliderBounds = styled.div`
    display: flex;
    justify-content: space-between;
    font-family: ${typography.type.motiva_light};
    font-size: 14px;
    color: ${colors.dark_gray_2};
`;

const FeeRow = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
`;

const FeeText = styled.span`
    font-family: ${typography.type.motiva_light};
    font-size: 14px;
    color: ${colors.dark_gray_2};
`;

const FeeAmount = styled.span`
    font-family: ${typography.type.motiva_bold};
    color: ${colors.dark_gray_1};
`;

const RightPanel = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 20px;
    background-color: ${tokens.background_EasyRewardsPlus};
    border-radius: 12px;
    padding: 24px;

    ${mixinBreakpoint('md', `
        margin: 0 -24px;
        border-radius: 0 0 12px 12px;
        padding: 24px;
    `)}

    ${mixinBreakpoint('xs', `
        margin: 0 -16px;
        padding: 16px;
    `)}
`;

const SummaryContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    ${mixinBreakpoint('md', `
        align-items: stretch;
    `)}
`;

const SummaryLabel = styled.div`
    font-family: ${typography.type.motiva_medium};
    font-size: 12px;
    color: ${colors.dark_gray_1};

    ${mixinBreakpoint('md', `
        text-align: right;
    `)}

    ${mixinBreakpoint('xs', `
        text-align: left;
    `)}
`;

const SummaryValue = styled.div`
    font-family: ${typography.type.motiva_bold};
    font-size: 40px;
    line-height: 48px;

    ${mixinBreakpoint('md', `
        text-align: right;
    `)}

    ${mixinBreakpoint('xs', `
        font-size: 24px;
        line-height: 30px;
        text-align: left;
    `)}
`;

const BreakdownList = styled.ul`
    list-style: disc;
    padding-left: 20px;
    margin: 8px 0 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const BreakdownItem = styled.li`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    font-family: ${typography.type.motiva_light};
    font-size: 14px;
    line-height: 20px;
    color: ${colors.dark_gray_1};
`;

const BreakdownLabel = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 6px;
`;

const HelpTrigger = styled.button`
    display: inline-flex;
    align-items: center;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    line-height: 0;
`;

const BreakdownAmount = styled.span`
    font-family: ${typography.type.motiva_bold};
    white-space: nowrap;
`;

const TermsText = styled.div`
    font-family: ${typography.type.motiva_light};
    font-size: 12px;
    line-height: 18px;
    color: ${colors.dark_gray_1};
    margin-top: 4px;
`;