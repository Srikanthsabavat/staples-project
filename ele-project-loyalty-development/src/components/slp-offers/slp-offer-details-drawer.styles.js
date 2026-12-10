import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

export const ImageSkeleton = styled.div`
    position: relative;
    border-radius: 50%;
    background: transparent;
    width: var(--img-size);
    min-width: var(--img-size);
    height: var(--img-size);
    flex: 0 0 var(--img-size);
    box-sizing: border-box;
`;

export const DrawerTitle = styled.div`  
    text-align: center;
    width: 100%;    
`;

export const OfferContainer = styled.div`  
    display: flex;
    align-items:center;
    margin: 24px;
    gap: 20px;
    --img-size: 128px;
    position: relative;

    img {
        width: var(--img-size);
        height: auto;
        flex-shrink: 0;
    }

    > div[role="figure"] {
        top: 0;
    }

    ${mixinBreakpoint('xs', `
        gap: 10px;
        margin: 24px 0;
        --img-size: 96px;
    `)}
`;

export const ButtonContainer = styled.div`
    display: flex;
    width: 100%;
    justify-content: center;
`;

export const DestinationContainer = styled.div`
    display: flex;
    width: 100%;
    justify-content: center;
    padding-top: 8px;
`;

export const OfferDescription = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const Title = styled.div`
    font-size: ${(props) => (props.isHeader ? '26px' : '18px')};
    font-weight: ${(props) => (props.isHeader ? '700' : '400')};
    font-family:${(props) => props.isHeader && typography.type.motiva_bold};
    line-height: ${(props) => (props.isHeader ? '36px' : '24px')};
    text-align: left;
`;

export const ExpiredDate = styled.div`
    margin-top: 40px;
    margin-bottom: 24px;
    text-align: center;
    font-size: ${typography.size.default};
    font-weight: normal;
`;

export const OfferChannel = styled.div`
    display: grid;
    place-content: center;
`;

export const OfferChannelHeader = styled.div`
    text-align: center;
    font-size: ${(props) => (props.isHeader ? typography.size.lg : typography.size.md)};
    line-height:${(props) => (props.isHeader ? '24px' : '20px')};
    font-family:${typography.type.motiva_medium};
    padding: ${(props) => (props.isHeader ? '16px' : '0')};
`;

export const OfferChannelInfo = styled.div`
    display: grid;
    grid-template-columns: ${(props) => (props.isRetailOnly ? '100%' : '50% 50%')};
    place-items: center;
    justify-self: center;
    align-self: center;
    gap: 10px;
`;

export const OfferDisclaimer = styled.div`
    padding: 24px 0;
    font-weight: 300;
    line-height: 20px;
    font-style: normal;
    text-align: justify;
    font-family:${typography.type.motiva_light}
`;

export const LoadingErrorPanel = styled.div`
    color: ${colors.staples_red};
    padding: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
`;
