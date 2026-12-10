import React from 'react';
import styled from "styled-components";
import { Link, Icon } from 'staples-ui';
import { typography } from "staples-ui/dist/styles/fonts";
import { mixinBreakpoint } from "staples-ui/dist/styles/spacing";
import { withRouter } from '@ecuf/common/src/router';

const ErrorMessage = ({ router }) => {

    return (
        <ErrorMessagePanel>
            <Icon
                size={60}
                block
                color="brand"
                name="warning-triangle"
            />
      
            <Title>
                We can't display this information right now.
            </Title>

            <Subtitle>
                Try<Link onClick={() => {router.reload()}}>refreshing the page</Link>or try again later.
            </Subtitle>

        </ErrorMessagePanel>
    );
};

export default withRouter(ErrorMessage);


const ErrorMessagePanel = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 60px 0;
`

const Title = styled.div` 
    font-family: ${typography.type.motiva_bold};
    font-size: 18px;
    font-style: normal;
    line-height: 28px; 
    text-align:center;
    margin: 20px 15px 0;

    ${mixinBreakpoint('sm',`
        font-size: 16px;
        line-height: 24px;
    `)}
`

const Subtitle = styled.div` 
    font-size: 14px;
    align-items: center;
`