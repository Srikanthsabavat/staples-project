import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { Icon, CircleIcon, useBreakpoint } from 'staples-ui';
import styled from 'styled-components';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { colors } from 'staples-ui/dist/styles/colors';
import { tokens } from 'staples-ui/dist/styles/tokens';
import { typography } from 'staples-ui/dist/styles/fonts';

const DisplayNameText = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: ${typography.type.motiva_medium};
    font-size: 14px;
    line-height: 20px;
    white-space: nowrap;
    width: 100%;
    justify-content: center;

    span {
        overflow-x: hidden;
        overflow-y: hidden;
        text-overflow: ellipsis;
    }
`;

const OfferText = styled.div`
    font-family: ${typography.type.motiva_light};
    font-size: 14px;
    line-height: 20px;

    ${mixinBreakpoint('xs', `
        font-size: 12px;
        line-height: 16px;
    `)};
`;

const CardBody = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;
    --rightLeft: 6px;
    --padding-top: 13px;
    padding: var(--padding-top) var(--rightLeft) 17px var(--rightLeft);
    background-color: ${colors.white};
    border-style: solid;
    border-width: ${({ isSubscribed }) => `${isSubscribed ? 2 : 1}px`};
    border-color: ${({ isSubscribed }) => (isSubscribed ? tokens.color_border_brand : colors.light_gray_1)};
    border-radius: 12px;
    cursor: ${({ isSubscribed, isAvailable }) => (isSubscribed || isAvailable ? 'pointer' : 'default')};

    ${DisplayNameText}, ${OfferText} {
        color: ${colors.black};
    }

    ${mixinBreakpoint('xs', `
        gap: 6px;
        --rightLeft: 9px;
        padding-bottom: 13px;
    `)}
`;

const TextContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
`;

const IconContainer = styled.div`
    margin-top: 8px;
    position: relative;
    --size: 64px;
    width: var(--size);
    height: var(--size);

    ${mixinBreakpoint('xs', `
        margin-top: 4px;
        --size: 56px;
    `)}

    svg {
        position: absolute;
        top: 0;
        left: 0;
    }
`;

const subscribedMarkCSS = `
    position: absolute;
    top: var(--padding-top);
    right: var(--rightLeft);
`;

const FavoriteTile = ({
    displayName,
    offerText,
    isSubscribed,
    isAvailable,
    requestSubscribe,
    requestUnsubscribe,
    onUnavailable,
    iconName = 'wrench',
}) => {

    const breakpoint = useBreakpoint();

    const iconSize = useMemo(() => (['xs', 'xxs'].includes(breakpoint) ? 56 : 64), [breakpoint]);
    const subscribedIconSize = useMemo(() => (['xs', 'xxs'].includes(breakpoint) ? 9 : 10), [breakpoint]);

    // Card Click Method
    const HandleClick = () => {
        if (isSubscribed) {
            requestUnsubscribe?.();
        }
        else if (isAvailable) {
            requestSubscribe?.();
        }
        else {
            onUnavailable?.();
        }
    };

    return (
        <CardBody onClick={HandleClick} isSubscribed={isSubscribed} isAvailable={isAvailable}>
            { isSubscribed &&
                <CircleIcon
                    customCSS={subscribedMarkCSS}
                    color={'color_icon_brand'}
                    iconColor={'white'}
                    name={'check'}
                    size={subscribedIconSize}
                />
            }
            <IconContainer>
                <Icon
                    color={'black'}
                    name={iconName}
                    size={iconSize}
                />
            </IconContainer>
            <TextContainer>
                <DisplayNameText>
                    <span>{displayName}</span>
                </DisplayNameText>
                <OfferText>{offerText}</OfferText>
            </TextContainer>
        </CardBody>
    );
};

export default FavoriteTile;

FavoriteTile.propTypes = {
    displayName: PropTypes.string,
    offerText: PropTypes.string,
    imageUrl: PropTypes.string,
    isSubscribed: PropTypes.bool,
    isAvailable: PropTypes.bool,
    requestSubscribe: PropTypes.func,
    requestUnsubscribe: PropTypes.func,
    iconName: PropTypes.string,
    onUnavailable: PropTypes.func
};

