import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {
    Button,
    LinearThermometer,
    Spinner
} from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import Utilities from '../../services/common/utilities';
import { calculateDaysToExpire, constructBadge } from '../../helpers/slp-helpers';
import SLPBadges from './3days-badge';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { useOffersContext } from './offers-context';
import ActivatedIcon from './activated-icon';
import { useEasyRewardsTheme } from '../common/themes';
import OfferImage from './offer-image';


const utilities = new Utilities();

const ProgressBar = ({ details, continuity, balances, barColor }) => {
    const { totalTransactionCount, totalTransactionUnits, totalTransactionSpend } = continuity?.qualification ?? {};
    const minVal =
        totalTransactionCount > 0 ? (balances?.currentTransactions ?? 0) :
            totalTransactionUnits > 0 ? (balances?.currentUnits ?? 0) :
                totalTransactionSpend > 0 ? (balances?.currentSpend ?? 0) : 0;

    const maxVal =
        totalTransactionCount > 0 ? totalTransactionCount :
            totalTransactionUnits > 0 ? totalTransactionUnits :
                totalTransactionSpend > 0 ? totalTransactionSpend : 0;
    const dollarChar = totalTransactionSpend ? '$' : '';

    return (
        <ProgressBarLayout>
            <LinearThermometer size={'sm'} amount={minVal} total={maxVal} customCSS={{ 'margin': '3px 0' }} color={barColor}>
                <LinearThermometer.MainLabel />
            </LinearThermometer>
            <LeftAlignedContainer>
                <strong>{`${dollarChar}${minVal}`} of {`${dollarChar}${maxVal}`}</strong> {details?.continuityTrackerTreatment}
            </LeftAlignedContainer>
        </ProgressBarLayout>
    );
};

ProgressBar.propTypes = {
    details: PropTypes.object,
    continuity: PropTypes.object,
    balances: PropTypes.object,
    barColor: PropTypes.string,
};

const OfferOnlyText = {
    Retail: 'In store only',
    Dotcom: 'Online only'
};

const SLPOfferCard = ({ id, details, continuity, balances, type, activated, offerExpirationDate, isFeaturedOffers, onActivate, isUpdating }) => {
    const [isBusy, setBusy] = useState(false);
    const isContinuityOffers = type === 'CONTINUITY';
    const { showDetails, activate, guestStatus, guestAction } = useOffersContext();
    const { themeProps, themeTokens } = useEasyRewardsTheme();

    const handleKeyDown = (event) => {
        if (event.keyCode === 13) {
            showDetails?.(id);
        }
    };

    const loadCardOfferOnly = () => {
        const text = OfferOnlyText[details?.channel];
        return text && <CardOfferOnly><strong>{text}</strong> | </CardOfferOnly>;
    };

    const loadExpiresOn = () => {
        /* offerExpirationDate - Only for Targetted offers, endDate - using for all other offertypes*/
        const expDate = details?.endDate || offerExpirationDate;
        return expDate && `Exp ${utilities.dateFormatMMDDYY(new Date(expDate))}`;
    };

    const handleActivate = async (e) => {
        e.stopPropagation();

        if (guestStatus) {
            guestAction?.();
            return;
        }

        setBusy(true);
        try {
            const { success } = await activate(id);
            onActivate?.({ id, success });
        }
        finally {
            setBusy(false);
        }
    };

    const checkBusy = () => isBusy || isUpdating;

    const buttonLabel = isContinuityOffers ? 'Start challenge' : 'Activate';

    return (
        <OfferCard featured={isFeaturedOffers} tabIndex={0} onClick={() => showDetails(id)} onKeyDown={handleKeyDown} themeTokens={themeTokens}>
            {checkBusy() && <CardSpinner><Spinner size={'sm'} /></CardSpinner>}
            <CardGrid>
                <ImageSkeleton>
                    <OfferImage
                        image={details?.digitalViewImage}
                        altText={details?.digitalDescription}
                        fullSize
                    />
                    <SLPBadges
                        badgetText={constructBadge(
                            calculateDaysToExpire(
                                details?.endDate || offerExpirationDate
                            )
                        )}
                    />
                </ImageSkeleton>
                <CardTitle>{details?.name}</CardTitle>
                <CardDetails>{details?.offerDescription}</CardDetails>
            </CardGrid>

            <CardBottom>
                <ExpiryDateLayout>
                    {loadCardOfferOnly()}
                    {loadExpiresOn()}
                </ExpiryDateLayout>

                {activated || details?.mode === 'OPEN' ? (
                    isContinuityOffers ? <ProgressBar details={details} continuity={continuity} balances={balances} barColor={themeProps.color_icon} /> : (
                        <ActivatedStatus>
                            <ActivatedIcon />
                            <span>Activated</span>
                        </ActivatedStatus>
                    )
                ) : (
                    <Button
                        variant="outlined"
                        onClickHandler={handleActivate}
                        textColor={themeProps.color_text}
                        customCSS={`pointer-events: auto;border-color: ${themeTokens.color_button_secondary}; margin: 0;&:hover {
                            text-decoration: none !important;
                          }`}
                        size="sm"
                        disabled={checkBusy()}>
                        {buttonLabel}
                    </Button>

                )}
            </CardBottom>
        </OfferCard>
    );
};

SLPOfferCard.propTypes = {
    id: PropTypes.string,
    details: PropTypes.object,
    continuity: PropTypes.object,
    balances: PropTypes.object,
    type: PropTypes.string,
    activated: PropTypes.bool,
    offerExpirationDate: PropTypes.string,
    onActivate: PropTypes.func,
    isFeaturedOffers: PropTypes.bool,
    isUpdating: PropTypes.bool
};

export default SLPOfferCard;

const ProgressBarLayout = styled.div`
    width: 160px;

    ${mixinBreakpoint('sm', `
      padding: 5px 0;
  `)}

    ${mixinBreakpoint('sm', `
      width: auto;
      padding: 0;
  `)}
`;

const OfferCard = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    padding: 16px;
    cursor: pointer;
    border-radius: 12px;
    border: 1px solid ${colors.light_gray_1};
    background-color: ${colors.white}; 
    --theme-color-text: ${({ themeTokens }) => themeTokens.color_text};

    ${({ featured }) => (`
        ::before {
            content: '${featured ? 'FEATURED' : ''}';
            height: 14px;
            width: 100%;
            font-family: ${typography.type.motiva_bold};
            font-size: 10px;
            line-height: 14px;
            margin-bottom: 4px;
        }
    `)}
`;

const ImageSkeleton = styled.div`
    --image-size: 120px;
    position: relative;
    width: var(--image-size);
    height: var(--image-size);
    overflow: hidden;
    background-color: transparent;
    grid-area: image;

    ${mixinBreakpoint('sm', `
        --image-size: 100px;
    `)}

    img {
        max-width: 100%;
        max-height: 100%;
    }
`;

const CardTitle = styled.div`
    font-family: ${typography.type.motiva_bold};
    font-size: 20px;
    line-height: 28px;
    color: ${colors.black};
    overflow: hidden;
    white-space: nowrap;
    max-width: 100%;
    text-overflow: ellipsis;
    grid-area: title;
    align-self: flex-end;
    

    ${mixinBreakpoint('sm', `
        font-size: 18px;
        line-height: 24px;
    `)}
`;

const CardDetails = styled.div`
    font-family: ${typography.type.motiva_light};
    font-size: 16px;
    --line-height: 24px;
    --max-lines: 2;
    line-height: var(--line-height);
    color: ${colors.black};
    overflow: hidden;
    height: calc(var(--max-lines) * var(--line-height));
    grid-area: details;
    align-self: flex-start;

    text-overflow: ellipsis;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;

    ${mixinBreakpoint('sm', `
        font-size: 14px;
        --line-height: 20px;
        -webkit-line-clamp: 4;  
    `)}
`;

export const CardGrid = styled.div`
  display: grid;
  grid-template-areas: 
    'image title'
    'image details';
  column-gap: 20px;
  &:hover {
    text-decoration: underline;
  }

  ${mixinBreakpoint('sm', `
      grid-template-columns: 1fr;
  `)}
`;

const CardSpinner = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  opacity: 50%;
`;

const CardBottom = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;


const ExpiryDateLayout = styled.div`
    font-size: 12px;
    color: ${colors.dark_gray_1};
    font-family: ${typography.type.motiva_light};

    strong {
        font-family: ${typography.type.motiva_medium};
    }
`;

const CardOfferOnly = styled.span``;

const LeftAlignedContainer = styled.div`
    font-size: 12px;
    font-family: ${typography.type.motiva_light};

    ${mixinBreakpoint('xs', `
      font-size: 11px;
      text-align: center;
    `)}
`;

const ActivatedStatus = styled.div`
    display: flex;
    gap: 6px;
    font-family: ${typography.type.motiva_medium};
    color: var(--theme-color-text);
    font-size: 14px;
    line-height: 20px;
    align-items: center;
    height: 38px;
`;
