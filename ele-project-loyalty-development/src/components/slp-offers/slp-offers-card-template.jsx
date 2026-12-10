import React from 'react';
import PropTypes from 'prop-types';
import {
    Button,
    LinearThermometer,
    Spinner
} from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import {
    OfferCard,
    FeaturedOfferCard,
    CardTitle,
    CardDetails,
    CardBottom,
    CardOfferOnly,
    CardSpinner,
    ActivatedStatus,
    ImageSkeleton,
    CardGrid,
    ExpiryDateLayout,
    ProgressBarLayout,
    LeftAlignedContainer,
    CheckMarkElement,
    ActivateCheckLayout
} from './slp-offers.styles';
import Utilities from '../../services/common/utilities';
import { calculateDaysToExpire, constructBadge } from '../../helpers/slp-helpers';
import SLPBadges from './3days-badge';
import OfferImage from './offer-image';


export const ActivateCheck = () => (<ActivateCheckLayout>
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="10" fill="#5B0069" />
    </svg>

    <CheckMarkElement>
        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M8.5242 1.5196C8.80679 1.19354 9.30019 1.1583 9.62625 1.44088C9.92267 1.69778 9.97874 2.1289 9.77417 2.45014L9.70497 2.54293L4.38676 8.67548C4.03003 9.03221 3.46871 9.05965 3.0805 8.7578L2.98728 8.67548L0.228823 5.91702C-0.0762743 5.61193 -0.0762743 5.11727 0.228823 4.81217C0.506184 4.53481 0.940208 4.50959 1.24605 4.73652L1.33368 4.81217L3.65625 7.13439L8.5242 1.5196Z" fill="white" />
        </svg>
    </CheckMarkElement>
</ActivateCheckLayout>);

const SLPOffersCard = ({ offer, onActivate, onShowDetails, isFeaturedOffers, isBusy }) => {
    const { details, continuity, balances, type } = offer;
    const utilities = new Utilities();
    const CardContainer = isFeaturedOffers ? FeaturedOfferCard : OfferCard;

    const getMinQualification = () => {
        const { qualification } = continuity;

        if (qualification?.totalTransactionCount > 0) {
            return balances?.currentTransactions;
        }

        if (qualification?.totalTransactionUnits > 0) {
            return balances?.currentUnits;
        }

        if (qualification?.totalTransactionSpend > 0) {
            return balances?.currentSpend;
        }

        return 0;
    };

    const getMaxQualification = () => {
        const { qualification } = continuity;

        if (qualification?.totalTransactionCount > 0) {
            return qualification?.totalTransactionCount;
        }

        if (qualification?.totalTransactionUnits > 0) {
            return qualification?.totalTransactionUnits;
        }

        if (qualification?.totalTransactionSpend > 0) {
            return qualification?.totalTransactionSpend;
        }

        return 0;
    };
    const isContinuityOffers = type === 'CONTINUITY';

    const ProgressBar = () => {
        const minVal = getMinQualification() || 0;
        const maxVal = getMaxQualification();
        const { qualification } = continuity;
        const displayMinVal = qualification?.totalTransactionSpend ? `$${minVal}` : minVal;
        const displayMaxVal = qualification?.totalTransactionSpend ? `$${maxVal}` : maxVal;
        return (<ProgressBarLayout>
            <LinearThermometer size={'sm'} amount={minVal} total={maxVal} customCSS={{ 'margin': '3px 0' }} color={'easy_rewards'}>
                <LinearThermometer.MainLabel />
            </LinearThermometer>
            <LeftAlignedContainer>
                <strong>{displayMinVal} of {displayMaxVal}</strong> {details?.continuityTrackerTreatment}
            </LeftAlignedContainer>
        </ProgressBarLayout>);
    };

    const handleKeyDown = (event) => {
        if (event.keyCode === 13) {
            onShowDetails?.();
        }
    };

    return (
        <CardContainer tabIndex={0} onClick={() => onShowDetails?.()} onKeyDown={handleKeyDown}>
            {isBusy && <CardSpinner><Spinner size={'sm'} /></CardSpinner>}
            <CardGrid>
                <ImageSkeleton>
                    <SLPBadges badgetText={constructBadge(calculateDaysToExpire(details?.endDate || offer?.offerExpirationDate))} />
                    <OfferImage
                        image={details?.digitalViewImage}
                        altText={details?.digitalDescription}
                        fullSize
                    />
                </ImageSkeleton>
                <CardTitle>{details?.name}</CardTitle>
                <CardDetails>{details?.offerDescription}</CardDetails>
            </CardGrid>

            <CardBottom>
                <ExpiryDateLayout>
                    {details?.channel === 'Retail' ? <CardOfferOnly><strong>In store only</strong> | </CardOfferOnly> :
                        details?.channel === 'Dotcom' ? <CardOfferOnly><strong>Online only</strong> | </CardOfferOnly> : ''}
                    {details?.endDate && `Exp ${utilities.dateFormatMMDDYY(new Date(details?.endDate))}`}

                    {/* offerExpirationDate - Only for Targetted offers, endDate - using for all other offertypes*/}
                    {offer?.offerExpirationDate && `Exp ${utilities.dateFormatMMDDYY(new Date(offer?.offerExpirationDate))}`}

                </ExpiryDateLayout>

                {offer.activated || offer?.details?.mode === 'OPEN' ? (
                    isContinuityOffers ? (
                        <ProgressBar />
                    ) : (
                        <ActivatedStatus>
                            <ActivateCheck />
                            <span>Activated</span>
                        </ActivatedStatus>
                    )
                ) : (
                    <Button
                        variant="outlined"
                        onClickHandler={(e) => { e.stopPropagation(); onActivate?.(); }}
                        textColor={'easy_rewards'}
                        customCSS={`border-color: ${colors.easy_rewards}; margin: 0;&:hover {
                            text-decoration: none !important;
                        }`}
                        size="sm"
                        disabled={isBusy}>
                        Activate
                    </Button>
                )}
            </CardBottom>
        </CardContainer>
    );
};

SLPOffersCard.defaultProps = {
    offer: {},
    isFeaturedOffers: false
};

SLPOffersCard.propTypes = {
    offer: PropTypes.object,
    onActivate: PropTypes.func,
    isFeaturedOffers: PropTypes.bool,
    isBusy: PropTypes.bool,
    onShowDetails: PropTypes.func,
};

export default SLPOffersCard;
