/* eslint-disable react/prop-types */
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button, Spinner, Drawer } from 'staples-ui';
import { colors } from 'staples-ui/dist/styles/colors';
import { useRouter } from '@ecuf/common/src/router';

export const useCloseOnNav = (drawerRef) => {
    const router = useRouter();
    const [path] = useState(router.asPath);

    useEffect(() => {
        if (path !== router.asPath) {
            drawerRef?.current?.close?.();
        }
    }, [router.asPath]);
};

export const LoadingPanel = () => <SpinnerPanel Panel={StyledPanel} />;

export const SubmitPanel = () => <SpinnerPanel Panel={StyledSubmitPanel} />;

export const SubmitWrapper = ({ isSubmitting, children }) => (
    <StyledSubmitWrapper>
        <SubmitScrollPane>
            {children}
        </SubmitScrollPane>
        { isSubmitting && <SubmitPanel />}
    </StyledSubmitWrapper>
);

export const SubmittableDrawerBody = ({ isSubmitting, children, DrawerBody=Drawer.Body }) => (
    <DrawerBody customCSS={'padding: 0; overflow: hidden;'}>
        <SubmitWrapper isSubmitting={isSubmitting}>
            {children}
        </SubmitWrapper>
    </DrawerBody>
);

export const LoadErrorPanel = ({ message, onRetry }) => (
    <StyledLoadErrorPanel>
        <h2>{message}</h2>
        {onRetry && <Button size={'sm'} onClickHandler={() => onRetry?.()}>Try again</Button>}
    </StyledLoadErrorPanel>
);

const SpinnerPanel = ({ Panel }) => (
    <Panel>
        <Spinner size={'lg'} />
    </Panel>
);

const StyledPanel = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
`;

const StyledLoadErrorPanel = styled.div`
    color: ${colors.staples_red};
    padding: 50px;
    display: grid;
    justify-content: center;
    align-items: center;
    grid-template-areas:
        'message message'
        '. button';

    h2 {
        grid-area: message;
    }

    button {
        grid-area: button;
        white-space: nowrap; 
    }
`;

const StyledSubmitPanel = styled(StyledPanel)`
    opacity: 60%;
    background-color: ${colors.dark_gray_1};
`;

const StyledSubmitWrapper = styled.div`
    width: 100%;
    height: 100%;
    overflow:  hidden;
    position: relative;
    padding: 12px 0;
`;

const SubmitScrollPane = styled.div`
    width: 100%;
    height: 100%;
    overflow-x: auto;
    padding: 0 12px;
`;
