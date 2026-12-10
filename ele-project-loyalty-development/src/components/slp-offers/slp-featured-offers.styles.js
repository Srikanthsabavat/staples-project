import styled from 'styled-components';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import { typography } from 'staples-ui/dist/styles/fonts';

const HeaderInfo = styled.div` 
    padding: 20px 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-family: ${typography.type.motiva_light};
    font-size: 16px;
    line-height: 24px;
    align-items: center;
    text-align: center;

    ${mixinBreakpoint('sm', `
        font-size: 14px;
        line-height: 20px;
    `)}
`;

const ActivateAllLink = styled.div`
    position: absolute;
    right: 40px;
`;

const Title = styled.h2`
    margin: auto;
    font-size: 26px;
    line-height:36px;
    font-family:${typography.type.motiva_bold};
    ${mixinBreakpoint('sm', `
        font-size:22px;
        line-height:32px;
    `)}
`;

const PanelLayout = styled.div`
    height: auto;
    padding: 0 0 22px 0;
`;

export {
    HeaderInfo,
    PanelLayout,
    ActivateAllLink,
    Title
};