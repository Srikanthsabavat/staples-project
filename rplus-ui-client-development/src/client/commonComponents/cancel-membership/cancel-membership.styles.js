import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';

export const PanelLayout = styled.div`
    padding:  0 32px;
    overflow: auto;
    font-family: ${typography.type.motiva};
    ${mixinBreakpoint('sm', `
         padding: 0;
    `)}
`

export const PanelHeader = styled.div`
    font-size: ${typography.size.lg};
    line-height: 36px;
    padding-bottom: 8px;
`;

export const PanelInfo = styled.div`
    line-height: 24px;
    font-size: ${typography.size.md};
    font-family: ${typography.type.motiva_light};
    padding-bottom: 8px;
`;

export const PanelSubHeader = styled(PanelHeader)`
    font-size: ${typography.size.lg};
`

export const Item = styled.li`
    font-size: ${typography.size.md};
`;

export const BoldText = styled.span`
    font-weight: bold;
    color: ${colors.black}
`;

export const UnorderedList = styled.ul`
    margin: 0;
    font-size: ${typography.size.md};
    font-family: ${typography.type.motiva_light};
    padding: 0 0 16px 16px;
  ${Item} {
    display: list-item;
        list-style: inside;
        padding: 0;
        line-height: 24px;
        font-size: ${typography.size.md};
        font-family: ${typography.type.motiva_light};
  }
`;

export const TextFieldOther = styled.div`
    margin-left: 32px; 
    margin-bottom: 8px;
`
export const TextFieldFeedback = styled(TextFieldOther)`
    margin-left: 0;
    margin-bottom: 8px;
`
export const PanelFooter = styled.div`
    display: flex;
    float: right;
    width: 60%;
    height: 60px;
    ${mixinBreakpoint('sm', `
        width: 100%;
    `)}
`

export const PanelErrorMessage = styled(PanelInfo)`
    line-height: 24px;
    font-size: ${typography.size.md};
    font-family: ${typography.type.motiva_light};
    color: ${colors.staples_red};
    padding: 8px 0 0 16px;
`;
