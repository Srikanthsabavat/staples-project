import React from 'react';
import PropTypes from 'prop-types';
import { Button } from 'staples-ui/dist/components/Button/Button';
import { useBreakpoint } from 'staples-ui/dist/utility/CustomHooks';
import { colors } from 'staples-ui/dist/styles/colors';
import { typography } from 'staples-ui/dist/styles/fonts';
import { mixinBreakpoint } from 'staples-ui/dist/styles/spacing';
import constants from './setup-complete-panel-constants';
import styled from 'styled-components';
import { useRouter } from '@ecuf/common/src/router';
import { SLPInvokeAnalytics } from '../../redux/actions';

const SetupComplete = ({ onRedirect }) => {
    const router = useRouter();
    const breakpoint = useBreakpoint();

    return (
        <Container>
            <constants.Picture small={['xxs', 'xs'].includes(breakpoint)} />
            <Header>{constants.header}</Header>
            <Description>
                <p>{constants.description}</p>
            </Description>
            <Button
                size={['xxs', 'xs'].includes(breakpoint) ? 'sm' : 'md'}
                variant={'outlined'}
                text-color={'easy_rewards'}
                onClickHandler={() => {
                    SLPInvokeAnalytics({
                        type: 'LINK_TRACK',
                        payload: {
                            linkTo: '/grs/rewards/sr/loyaltycenter',
                            text: 'EnrollmentDrawer: Learn More'
                        }
                    });
                    router.pushRoute('/grs/rewards/sr/loyaltycenter');
                    onRedirect?.();
                }}
                customCSS={`border-color: ${colors.easy_rewards}; span { color: ${colors.easy_rewards}; }`}
            >
                {constants.link_label}
            </Button>
        </Container>
    );
};

SetupComplete.propTypes = {
    onRedirect: PropTypes.func
};

export default SetupComplete;

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 68px 24px;
    text-align: center;
`;

const Header = styled.h2`
    margin: 0;
    color: ${colors.staples_red};
    font-family:${typography.type.motiva_bold};
    padding-top: 64px;
    font-size: 32px;
    line-height: 48px; 

    ${mixinBreakpoint('xs', `
        padding-top: 40px;
        font-size: 26px;
        line-height: 36px; 
    `)}
`;

const Description = styled.div`
    font-size: 16px;
    font-family: ${typography.type.motiva_light};
    line-height: 24px; 

    ${mixinBreakpoint('xs', `
        font-size: 14px;
        line-height: 20px; 
    `)}
`;
