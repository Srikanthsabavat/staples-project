import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Icon, Logo, useBreakpoint } from 'staples-ui';
import {
    DigitalCardModal,
    DigitalCard,
    DigitalCardLink,
    DigitalCardModalBody,
    DigitalCardHeaderText,
    DigitalCardHeaderDigits,
    DigitalCardErrorMessage
} from './digital-loyalty-card.styles';
import ReactHtmlParser from 'react-html-parser';
import GenerateBarcode_API from '../../apis/slpProfile_API';


const DigitalLoyaltyCard = ({ responsiveBreakPoints, label, apiProxy }) => {
    const [barcode, setBarcode] = useState(null);
    const [showDigitalCardModal, setshowDigitalCardModal] = useState(false);
    const [isGenerateError, setGenerateError] = useState(false);
    const breakpoint = useBreakpoint();

    const onOpenDigitalCard = async () => {

        try {
            await generateBarCode();
            setshowDigitalCardModal(true);
        }
        catch (error) {
            console.error('Error: Failed to load digita card modal - ', error);
        }
    };

    const generateBarCode = async () => {
        try {
            const barcodeResult = await GenerateBarcode_API.generateBarcode(apiProxy);
            if (barcodeResult) {
                setBarcode(barcodeResult?.data);
            }
        } catch (error) {
            console.error('Error: Failed to load genrateBarcode - ', error);
            setGenerateError(true);
        }
    };

    return (
        <>
            {[...responsiveBreakPoints].includes(breakpoint) && <DigitalCard>
                <Logo
                    name="easy-rewards-card"
                    height="14"
                    onClick={onOpenDigitalCard}
                />

                <DigitalCardLink
                    onClick={onOpenDigitalCard}>
                    {label}
                </DigitalCardLink>

                <DigitalCardModal customCSS={{
                    'bottom': '0',
                    'position': 'absolute',
                    'border-radius': '15px 15px 0 0',
                    'width': 'auto'
                }} showModal={showDigitalCardModal} onClose={() => setshowDigitalCardModal(false)} hasCloseButton>
                    <DigitalCardModalBody>
                        {isGenerateError ? (
                            <DigitalCardErrorMessage role="alert">Oops! There was a problem retrieving your barcode. Please try again later.</DigitalCardErrorMessage>
                        ) : (
                            <>
                                <Icon
                                    block={false}
                                    color="brand"
                                    name="logo-staple-only"
                                    size={46}
                                />
                                <DigitalCardHeaderText>
                                    Easy Rewards
                                </DigitalCardHeaderText>

                                <DigitalCardHeaderDigits>
                                    {barcode?.barcodeNumber && `Member #${barcode?.barcodeNumber}`}
                                </DigitalCardHeaderDigits>

                                {barcode?.barcodeSVGText && ReactHtmlParser(barcode?.barcodeSVGText)}
                            </>
                        )}

                    </DigitalCardModalBody>
                </DigitalCardModal>
            </DigitalCard>}
        </>);
};


export default DigitalLoyaltyCard;

DigitalLoyaltyCard.defaultProps = {
    responsiveBreakPoints: ['sm', 'xs', 'xxs'],
    label: 'Show card',
    apiProxy: 'rewards'
};

DigitalLoyaltyCard.propTypes = {
    responsiveBreakPoints: PropTypes.array,
    label: PropTypes.string,
    apiProxy: PropTypes.string
};

