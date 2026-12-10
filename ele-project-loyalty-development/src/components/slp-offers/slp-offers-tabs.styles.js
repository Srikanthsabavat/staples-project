import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

const LinkInfo = styled.div`
    font-size: 14px;
    padding: 10px;
    float: right;
`;

const HeaderInfo = styled.div` 
   font-weight: bold;
   font-size: 18px;

    ${mixinBreakpoint('md', `
        font-size: ${typography.size.md};
    `)} 
`;

const Header = styled.div`
    display: flex;
    justify-content: center;
    padding: 24px;
    gap: 6px;
    color: ${colors.easy_rewards};
    font-size: 14px;
    font-family: ${typography.type.motiva_medium};
`;

export {
    LinkInfo,
    HeaderInfo,
    Header
};