import styled from 'styled-components';
import { typography } from 'staples-ui/dist/styles/fonts';
import { colors } from 'staples-ui/dist/styles/colors';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

export const BtnLayout = styled.div`
    position: static;
    bottom: 0;
    display: grid;
    place-items: center;
    padding-top: ${(props) => (props.isPadding ? '24px' : 'unset')};
    background-color: ${colors.white};
`;

export const Footer = styled.div`
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 22px 24px;

    button {
        margin: 0;
    }
`;

export const ContentLayout = styled.div`
    height: 356px;
    padding: 0 24px;
    overflow-y: auto;
`;

export const TCProfileLayout = styled.div`
    display: flex;
    flex-direction: column;
    place-items: center;
    margin: 80px 0;
    gap: 8px;
`;

export const Greetings = styled.div`
    text-align: center;
    font-size: 18px;
    line-height: 24px;

    ${mixinBreakpoint('xs', `
        font-size: 16px;
    `)}
`;

export const SmallText = styled.div`
    text-align: center;
    font-family: ${typography.type.motiva_light};
    font-size: 14px;
    line-height: 20px;
    max-width: 432px;

    ${mixinBreakpoint('xs', `
        font-size: 12px;
        line-height: 16px;
    `)}
`;

export const TCHeader = styled.div`
    font-family: ${typography.type.motiva_bold};
    color: ${colors.staples_red};
    text-align: center;
    font-size: 32px;
    line-height: 48px;

    ${mixinBreakpoint('xs', `
        font-size: 26px;
        line-height: 36px;
    `)}
`;

export const TCConfirmationText = styled.div`
    font-family: ${typography.type.motiva_light};
    width: 610px;
    text-align:center;
    font-size: 16px;

    ${mixinBreakpoint('xs', `
        width: auto;
        padding: 6px;
    `)}
`;

export const TCConfirmLayout = styled.div`
    display: grid;
    place-items: center;
    margin: 60px 0;
    gap: 20px;

    ${mixinBreakpoint('xs', `
        gap: 16px;
        margin: 20px 0;
    `)}

    ${mixinBreakpoint('xxs', `
        width: auto;
    `)}
`;

export const ConfirmationMessage = styled.div`
    font-size: 26px;
    text-align: center;
    font-family: ${typography.type.motiva_bold};

    ${mixinBreakpoint('sm', `
        font-size: 22px;
    `)}
`;

export const LoadingPane= styled.div`
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    opacity: 60%;
    background-color: ${colors.dark_gray_1};
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
`;
