import styled from 'styled-components';
import  { NotificationBubble } from 'staples-ui/dist/components/NotificationBubble/NotificationBubble';
import  { Button } from 'staples-ui/dist/components/Button/Button';
import  { Link } from 'staples-ui/dist/components/Link/Link';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';


const NotificationLayout = styled.div`
    display: flex;
    padding: 24px 24px 0px 24px;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    align-self: stretch; 
`;

const NotificationBubbleLayout = styled(NotificationBubble)`
    display: flex;
    height: 56px;
    padding: 16px 24px 16px 12px;
    align-items: center;
    gap: 24px;
    ${mixinBreakpoint('md', `
        height: 80px;
        align-self: stretch;
	`)}
    ${mixinBreakpoint('sm', `
        padding: 12px 16px 12px 8px;
        gap: 16px;
        flex: 1 0 0;
	`)}
`;

const NotificationBubbleBody = styled(NotificationBubble)`
    display: flex;
    height: auto;
    padding: 16px 24px 16px 12px;
    align-items: center;
    justify-content: center;
`;

const NotificationTextFirstPart = styled.span`
    color: ${colors.black};
    font-family: ${typography.type.motiva_medium};
    font-size: 16px;
    line-height: 24px;
`;

const NotificationTextSecondPart = styled.span`
    color: ${colors.black};
    font-family: ${typography.type.motiva};
    font-size: 16px;
    line-height: 24px; 
`;

const NotificationTextLink = styled(Link)`
    color: ${colors.link_blue};
    font-family: ${typography.type.motiva};
    font-size: 16px;
    line-height: 24px; 
`;

const NotificationAcceptanceButton = styled(Button)`
    text-align: center;
    font-family: ${typography.type.motiva_medium};
    font-size: 14px;
    line-height: 20px;
`;

export {
    NotificationLayout,
    NotificationBubbleLayout,
    NotificationBubbleBody,
    NotificationTextFirstPart,
    NotificationTextSecondPart,
    NotificationTextLink,
    NotificationAcceptanceButton
};