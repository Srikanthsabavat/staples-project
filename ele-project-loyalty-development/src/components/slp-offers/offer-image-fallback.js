import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import SalesEventIcon from 'staples-ui/dist/icons/sales-event';
import { colors } from 'staples-ui/dist/styles/colors';

const OfferImageFallback = ({ fullSize, size, iconColor }) => (
    <FallbackContainer
        fullSize={fullSize}
        size={size}
        aria-hidden="true"
    >
        <SalesEventIcon color={iconColor} />
    </FallbackContainer>
);

OfferImageFallback.propTypes = {
    fullSize: PropTypes.bool,
    size: PropTypes.string,
    iconColor: PropTypes.string
};

OfferImageFallback.defaultProps = {
    fullSize: false,
    size: '128px',
    iconColor: colors.staples_red
};

const FallbackContainer = styled.div`
    position: ${({ fullSize }) => (fullSize ? 'absolute' : 'relative')};
    top: ${({ fullSize }) => (fullSize ? '0' : 'auto')};
    left: ${({ fullSize }) => (fullSize ? '0' : 'auto')};
    width: ${({ fullSize, size }) => (fullSize ? '100%' : size)};
    height: ${({ fullSize, size }) => (fullSize ? '100%' : size)};
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    border: 2px solid ${colors.staples_red};
    border-radius: 50%;
    background: transparent;

    svg {
        width: 52px;
        height: 52px;
        flex-shrink: 0;
    }
`;

export default OfferImageFallback;
