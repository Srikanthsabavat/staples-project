import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
    Drawer,
    Button,
    Spinner,
    NotificationBubble,
    Link
} from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import {
    DrawerTitle,
    OfferContainer,
    ButtonContainer,
    OfferDescription,
    ImageSkeleton,
    Title,
    OfferChannel,
    ExpiredDate,
    OfferChannelHeader,
    OfferChannelInfo,
    OfferDisclaimer,
    LoadingErrorPanel,
    DestinationContainer
} from './slp-offer-details-drawer.styles';
import {
    ActivatedStatus
} from './slp-offers.styles';
import { ActivateCheck } from './slp-offers-card-template';
import Utilities from '../../services/common/utilities';
import { constructBadge, calculateDaysToExpire } from '../../helpers/slp-helpers';
import SLPBadges from './3days-badge';
import Retail from '../../assets/Retail.svg';
import deliveryTruck from '../../assets/DeliveryTruck.svg';
import CountdownButton from '../common/countdown-button';
import { useRouter } from '@ecuf/common/src/router';
import { useCloseOnNav } from '../common/drawer-comps';
import { useOffersContext } from './offers-context';
import ImportedImage from '../common/imported-image';
import OfferImage from './offer-image';

const OfferDetailsDrawer = ({
    title,
    onOpen,
    onClose,
    offerDetails: offer,
    onActivate,
    detailDrawerRef,
    destinationUrl
}) => {
    const utilities = new Utilities();
    const [activationError, setActivationError] = useState(false);
    const [isActivating, setActivating] = useState(false);
    const router = useRouter();
    const { guestStatus, guestAction } = useOffersContext();

    const drawerCloseHandler = () => {
        setActivationError(false);
        onClose();
    };

    const onActivationClick = async (e) => {
        e.stopPropagation();

        if (guestStatus) {
            guestAction?.();
            detailDrawerRef.current?.close?.();
            return;
        }

        setActivating(true);
        setActivationError(false);
        const result = await onActivate?.();
        if (result && !result.success) {
            setActivationError(true);
        }
        setActivating(false);
    };

    const redirect = (destUrl) => {
        router.pushRoute(destUrl);
    };

    useCloseOnNav(detailDrawerRef);

    return (
        <Drawer
            id="slp-offer-detail-drawer"
            side={'right'}
            onClose={drawerCloseHandler}
            onOpen={onOpen}
            ref={detailDrawerRef}
            centerTitle={true}
        >
            <Drawer.Content>
                <Drawer.Title>
                    <DrawerTitle>{title}</DrawerTitle>
                    <Drawer.Close />
                </Drawer.Title>

                <Drawer.Body>
                    {activationError && (
                        <NotificationBubble variant="failure" alignItem={'center'}>Oops! There was a problem while activating offers.</NotificationBubble>
                    )}
                    {offer && offer.details ? (
                        <>
                            <OfferContainer>
                                <ImageSkeleton>
                                    <SLPBadges
                                        badgetText={constructBadge(
                                            calculateDaysToExpire(
                                                offer?.details?.endDate || offer?.offerExpirationDate
                                            )
                                        )}
                                    />
                                    <OfferImage
                                        image={offer?.details?.digitalViewImage}
                                        altText={offer?.details?.digitalDescription}
                                        fullSize
                                    />
                                </ImageSkeleton>
                                <OfferDescription>
                                    <Title isHeader>{offer.details.name}</Title>
                                    <Title >{offer.details.offerDescription}</Title>
                                </OfferDescription>
                            </OfferContainer>

                            <ButtonContainer>
                                {isActivating ? (
                                    <Spinner />
                                ) : offer?.activated || offer?.details?.mode === 'OPEN' ? (
                                    <ActivatedStatus>
                                        {/* <CircleIcon color={'easy_rewards'} iconColor={'white'} name={'check'} size={10} /> */}
                                        <ActivateCheck aria-hidden="true" />
                                        <span>Activated</span></ActivatedStatus>
                                ) : (
                                    <Button
                                        variant="outlined"
                                        onClickHandler={onActivationClick}
                                        textColor={'easy_rewards'}
                                        customCSS={`border-color: ${colors.easy_rewards}; margin: 0;&:hover {
                                            text-decoration: none !important};`}
                                        size="sm"
                                        width="240px">
                                        {guestStatus === 'GUEST' ? 'Sign in to activate' : guestStatus === 'NONMEMBER' ? 'Join now to activate' : 'Activate'}
                                    </Button>
                                )}
                            </ButtonContainer>

                            {(destinationUrl || offer?.details?.destinationUrl)?.length > 0 && (
                                <DestinationContainer>
                                    {destinationUrl && offer?.activated ? (
                                        <CountdownButton bgColor={'white'} color={'easy_rewards'} onClick={() => redirect(destinationUrl)}>Shop now</CountdownButton>
                                    ) : (
                                        <Link color={'black'} underline onClick={() => redirect(destinationUrl || offer.details.destinationUrl)}>Shop now</Link>
                                    )}
                                </DestinationContainer>
                            )}

                            {/* offerExpirationDate - Only for Targetted offers, endDate - using for all other offertypes*/}
                            {offer.details.endDate && (
                                <ExpiredDate>
                                    {`Expires ${utilities.dateFormatMMDDYY(new Date(offer.details.endDate))}`}
                                </ExpiredDate>
                            )}

                            {offer?.offerExpirationDate && (
                                <ExpiredDate>
                                    {`Expires ${utilities.dateFormatMMDDYY(new Date(offer.offerExpirationDate))}`}
                                </ExpiredDate>
                            )}

                            <OfferChannel>
                                <OfferChannelHeader isHeader>
                                    Valid when shopping
                                </OfferChannelHeader>

                                {offer.details.channel === 'Retail and Dotcom' && (
                                    <OfferChannelInfo>
                                        {/* <Icon name="retail" block size={40} color={'brand'} />
                                        <Icon name="delivery-truck" block size={40} color={'brand'} /> */}
                                        <ImportedImage loadedImage={Retail} width="32px" height="28px" />
                                        <ImportedImage loadedImage={deliveryTruck} width="46px" height="25px" />
                                        <OfferChannelHeader>
                                            In store
                                        </OfferChannelHeader>
                                        <OfferChannelHeader>
                                            Online
                                        </OfferChannelHeader>
                                    </OfferChannelInfo>
                                )}

                                {offer.details.channel === 'Retail' && (
                                    <OfferChannelInfo isRetailOnly>
                                        {/* <Icon name="retail" block size={40} color={'brand'} /> */}
                                        <ImportedImage loadedImage={Retail} width="32px" height="28px" />
                                        <OfferChannelHeader>In store only</OfferChannelHeader>
                                    </OfferChannelInfo>
                                )}

                                {offer.details.channel === 'Dotcom' && (
                                    <OfferChannelInfo>
                                        {/* <Icon name="delivery-truck" block size={40} color={'brand'} /> */}
                                        <ImportedImage loadedImage={deliveryTruck} width="46px" height="25px" />
                                        <OfferChannelHeader>
                                            Online!
                                        </OfferChannelHeader>
                                    </OfferChannelInfo>
                                )}

                                <OfferDisclaimer>
                                    <strong>Disclaimer: </strong>{offer.details.offerDisclaimer}
                                </OfferDisclaimer>

                            </OfferChannel>
                        </>
                    ) : (
                        <LoadingErrorPanel>
                            <h2>Oops! There was a problem loading offer details.</h2>
                        </LoadingErrorPanel>
                    )}
                </Drawer.Body>
            </Drawer.Content>
        </Drawer>
    );
};

OfferDetailsDrawer.defaultProps = {
    title: 'Offer Details',
    apiProxy: 'rewards',
    onOpen: () => { },
    onClose: () => { },
};

OfferDetailsDrawer.propTypes = {
    title: PropTypes.string,
    apiProxy: PropTypes.string,
    onOpen: PropTypes.func,
    onClose: PropTypes.func,
    offerDetails: PropTypes.object,
    onActivate: PropTypes.func,
    isActivating: PropTypes.bool,
    detailDrawerRef: PropTypes.object,
    destinationUrl: PropTypes.string
};

export default OfferDetailsDrawer;
