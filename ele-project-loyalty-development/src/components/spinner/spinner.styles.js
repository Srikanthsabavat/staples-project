// spinnerStyles.js
import styled, { css } from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';

const spinnerLoyaltyStyles = css`
  position: fixed;
  left: 50%;
  top: 50%;
  z-index: 75538;
  margin: -25px 0 0 -25px;

  &.position_absolute {
    position: absolute;
  }
`;

export const SpinnerLoyalty = styled.div`
  ${spinnerLoyaltyStyles}
`;

const backdropStyle = css`
  z-index: 75537 !important;
  opacity: 1;
  text-align: center;
  vertical-align: middle;
`;

export const SpinnerLoyaltyBackdrop = styled.div`
  ${backdropStyle}
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: ${colors.color_light_gray_1};
  opacity: 0.5; // Adjust for alpha
`;

export const SpinnerLoyaltyOverlay = styled.div`
  ${backdropStyle}
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.25);
`;
