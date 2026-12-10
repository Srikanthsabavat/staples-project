import styled from 'styled-components';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { Link, Modal } from 'staples-ui';

// Using dvh here for iOS, so layout accounts for Safari nav at bottom:
const DigitalCardModal = styled(Modal)`
	&:not([role='dialog']) {
		height: 100dvh;
	}
`;

const DigitalCard = styled.div`
	display: flex;
	align-items: center;
	justify-content: flex-end;
`;

const DigitalCardLink = styled.div`
	text-decoration: underline;
	font-family: ${typography.type.motiva};
	font-weight: 400;
	font-size: 12px;
	line-height: 16px;
	text-align: right;
	padding: 0 6px;
`;

const DigitalCardModalBody = styled.div`
  	width: 100%;
	flex-shrink: 0;
	background: ${colors.white};
	display: flex;
	flex-direction: column;
	text-align: center;
	align-items: center;
  	padding: 0 24px 30px 24px;
`;

const DigitalCardHeaderText = styled.div`
	color: ${colors.black};
	font-family: ${typography.type.motiva};
	font-size: 26px;
	letter-spacing: -0.387px;
	width: auto;
	margin: auto;
  	font-weight: 700;
`;

const DigitalCardHeaderDigits = styled.div`
  	color: ${colors.dark_gray_1};
	font-family: ${typography.type.motiva_light};
	font-size: 16px;
	line-height: 23px;
  	font-weight: 500;
	margin: 8px
`;

const DigitalCardFooter = styled.div`
	text-align: center;
	justify-content: center;
`;

const DigitalCardFooterText = styled.span`
	color: ${colors.black};
	text-align: center;
	font-family: ${typography.type.motiva_light};
	font-size: 14px;
	line-height: 20px;
`;

const DigitalCardFooterLink = styled(Link)`
	font-family: ${typography.type.motiva_light};
	font-size: 13px;
	line-height: 13px;
  display: contents;
`;

const DigitalCardErrorMessage = styled.div`
	font-family: ${typography.type.motiva_medium};
	font-size: ${typography.size.md};
	color: ${colors.staples_red};
    white-space: initial;
    text-align: left;
`;

export {
    DigitalCardModal,
    DigitalCard,
    DigitalCardLink,
    DigitalCardModalBody,
    DigitalCardHeaderText,
    DigitalCardHeaderDigits,
    DigitalCardFooter,
    DigitalCardFooterText,
    DigitalCardFooterLink,
    DigitalCardErrorMessage
};
